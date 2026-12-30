// Executed by the official Ego CLI. Only typed operations, never client-supplied code.
import { createHash } from 'node:crypto'
const hash = (fields) =>
  createHash('sha256').update(JSON.stringify(fields)).digest('hex').slice(0, 24)
const identity = (s) => hash([request.boot, s.id, s.profileId, s.taskId, s.createdBy])
const titles = (s) => (Array.isArray(s.recentTabTitles) ? s.recentTabTitles : [])
const clean = (s, n = 100) =>
  String(s || '')
    .replace(/[\x00-\x1f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .slice(0, n)
const key = (s) => hash([identity(s), s.ownership, s.pinned, s.name])
const brief = (s) => ({
  id: s.id,
  key: key(s),
  name: clean(s.name) || `Space ${s.id}`,
  named: !!s.name,
  profile: clean(s.profileName || s.profileId, 56),
  profileId: s.profileId,
  agent: s.ownership === 'agent',
  personal: s.ownership === 'user',
  delegated: s.ownership === 'agentDelegatedToUser',
  pinned: !!s.pinned,
  canEnd:
    !s.pinned &&
    (s.ownership === 'user' ||
      (s.createdBy === 'agent' &&
        (s.ownership === 'agent' || (s.ownership === 'agentDelegatedToUser' && !!s.taskId)))),
  title: clean(titles(s)[0], 130),
  titles: titles(s)
    .slice(0, 8)
    .map((t) => clean(t, 130)),
})
const current = async (s) => (await listTaskSpaces()).find((v) => identity(v) === identity(s))
const changed = { fault: 'changed' }
const web = (t) => t.label && /^https?:\/\//i.test(t.url)
const emptyTab = (t) =>
  t?.label && ['about:blank', 'chrome://newtab/', 'chrome://new-tab-page/'].includes(t.url)
const token = (t) => hash([t.targetId, t.label, t.url, t.openedBy])
const publicTab = (t) => ({
  tab: token(t),
  title: clean(t.title, 160),
  host: new URL(t.url).hostname,
  active: !!t.active,
  closable: t.openedBy === 'agent',
})

async function capture(s, task, personal = false) {
  const all = await task.tabs()
  const tabs = all.filter((t) => web(t) && (personal || t.openedBy === 'agent'))
  const tab =
    request.tab && request.action !== 'interact'
      ? tabs.find((t) => token(t) === request.tab)
      : tabs.find((t) => t.active) || (request.action === 'snapshot' ? tabs[0] : undefined)
  if (!tab) {
    const blank = all.find((t) => t.active && emptyTab(t) && t.openedBy === 'agent')
    return request.tab && request.action !== 'interact'
      ? changed
      : { fault: 'no_page', tabs: tabs.map(publicTab), blank: blank ? token(blank) : null }
  }
  // Ego brings a background page forward even for Page.captureScreenshot.
  if (!personal && !tab.active) return { fault: 'private' }
  const meta = { ...publicTab(tab), tabs: tabs.map(publicTab) }
  const valid = async () => {
    if ((await current(s))?.ownership !== 'agent') return false
    const now = (await task.tabs()).find((t) => token(t) === token(tab))
    return (
      !!now &&
      ((personal && request.tab) || !tab.active || now.active) &&
      (await tab.page.url()) === tab.url
    )
  }
  let data,
    kind = 'screen'
  try {
    ;({ data } = await tab.page.cdp(
      'Page.captureScreenshot',
      { format: 'jpeg', quality: request.small ? 66 : 82 },
      { timeout: 9000 },
    ))
  } catch {
    if (!(await valid())) return changed
    if (!request.paper || personal) return { ...meta, fault: 'no_frame' }
    kind = 'paper'
    try {
      ;({ data } = await tab.page.cdp(
        'Page.printToPDF',
        {
          pageRanges: '1',
          paperWidth: 14,
          paperHeight: 8.5,
          marginTop: 0,
          marginBottom: 0,
          marginLeft: 0,
          marginRight: 0,
          printBackground: true,
        },
        { timeout: 5000 },
      ))
    } catch {
      return (await valid()) ? { ...meta, fault: 'no_frame' } : changed
    }
  }
  if (!data || data.length > 12582912) return { ...meta, fault: 'no_frame' }
  if (!(await valid())) return changed
  const after = (await task.tabs()).filter((t) => web(t) && (personal || t.openedBy === 'agent'))
  const shown = after.find((t) => token(t) === token(tab))
  if (!shown) return changed
  return { ...publicTab(shown), tabs: after.map(publicTab), kind, data }
}

// One explicit user gesture per picture. Never called by list, hover, focus or refresh.
async function snapshot(s) {
  if (s.ownership !== 'user' || request.confirmed !== true) return { fault: 'private' }
  let task, owned, result
  try {
    task = await claimTaskSpace(s.id)
    owned = await current(s)
    if (!owned || owned.ownership !== 'agent' || task.spaceId !== s.id) return changed
    result = await capture(owned, task, true)
  } catch {
    result = { fault: 'no_frame' }
  } finally {
    if (task && task.spaceId === s.id && (await current(s))?.ownership === 'agent') {
      await task.finish({ keep: 'all' })
    }
  }
  const after = await current(s)
  if (!after || after.ownership !== 'user') return { fault: 'return_unknown' }
  if (key(after) !== key(s)) return changed
  return { ...result, returned: true, space: brief(after) }
}

// An explicit desktop gesture borrows the delegated space only for that operation.
// No script, selector or raw protocol method can be supplied by the renderer.
function addressFor(value) {
  try {
    const url = new URL(value)
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null
    return url.href
  } catch {
    return null
  }
}
async function handleGesture(s, task, input = request) {
  const { op, tab: target, x, y, delta, text, button, address } = input
  const all = await task.tabs(),
    active = all.find((t) => t.active)
  const choose = all.find((t) => token(t) === target)
  if (op === 'peek') return capture(s, task, true)
  if (op === 'switch') {
    if (!choose || !web(choose)) return changed
    await choose.page.cdp('Page.bringToFront', {}, { timeout: 1800 })
    return input === request ? capture(s, task, true) : { ok: true }
  }
  if (!active || token(active) !== target || !active.label) return changed
  const p = active.page
  if (!web(active) && !emptyTab(active)) return { fault: 'no_page' }
  const pageUrl = await p.url()
  const sameNewTab = active.url === 'chrome://newtab/' && pageUrl === 'chrome://new-tab-page/'
  if ((await current(s))?.ownership !== 'agent' || (pageUrl !== active.url && !sameNewTab))
    return changed
  if (op === 'goto' || op === 'new') {
    const dest = addressFor(address)
    if (!dest) return { fault: 'address' }
    const page = op === 'new' ? await task.newPage() : p
    if (input !== request) {
      // A live view can paint at commit. Waiting for load blocks the frame pump on subresources.
      const nav = await page.cdp('Page.navigate', { url: dest }, { timeout: 6500 })
      if (nav.errorText) return { fault: 'navigation' }
    } else await page.goto(dest, { timeout: 6500 })
  } else if (op === 'closeTab') {
    if (active.openedBy !== 'agent' || all.length < 2 || s.pinned) return { fault: 'protected' }
    await p.close()
  } else if (!web(active)) return { fault: 'no_page' }
  else if (op === 'back' || op === 'forward') {
    const history = await p.cdp('Page.getNavigationHistory')
    const next = history.entries[history.currentIndex + (op === 'back' ? -1 : 1)]
    if (!next || !addressFor(next.url)) return { fault: 'history' }
    await p.cdp('Page.navigateToHistoryEntry', { entryId: next.id })
  } else if (op === 'reload') {
    if (input !== request) await p.cdp('Page.reload', {}, { timeout: 6500 })
    else await p.reload({ timeout: 6500 })
  } else if (op === 'click' || op === 'wheel' || op === 'hover') {
    if (x == null || y == null || (op === 'wheel' && !delta)) return changed
    const [w, h] = await p.evaluate(() => [innerWidth, innerHeight])
    const left = Math.min(w - 1, Math.floor(x * w)),
      top = Math.min(h - 1, Math.floor(y * h))
    if (op === 'hover')
      await p.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: left, y: top })
    else if (op === 'click') await p.mouse.click(left, top, { label: '用户点击网页' })
    else {
      await p.mouse.move(left, top, { label: '用户选择滚动区域' })
      await p.mouse.wheel(0, delta, { label: '用户滚动网页' })
    }
  } else if (op === 'type' || op === 'key') {
    const editable = await p.evaluate(() => {
      let el = document.activeElement
      while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement
      if (
        el?.matches(
          'input[type=password],iframe,[autocomplete*=password],[autocomplete=one-time-code]',
        )
      )
        return 'private'
      return el?.matches('input,textarea') || el?.isContentEditable ? 'yes' : 'no'
    })
    if (editable === 'private') return { fault: 'sensitive' }
    if (op === 'type') {
      if (!text || editable !== 'yes') return { fault: 'focus' }
      await p.keyboard.insertText(text)
    } else if (button && button.startsWith('Control+') && editable !== 'yes')
      return { fault: 'focus' }
    else if (button) await p.keyboard.press(button)
    else return changed
  } else return changed
  if (input !== request) return { ok: true }
  // Wait for a painted frame after the input. Interrupted navigation can detach the old page.
  try {
    await p.cdp(
      'Runtime.evaluate',
      {
        expression:
          'new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))',
        awaitPromise: true,
      },
      { timeout: 400 },
    )
  } catch {}
  return capture(s, task, true)
}
async function interact(s) {
  if (
    request.confirmed !== true ||
    s.ownership !== 'agentDelegatedToUser' ||
    s.createdBy !== 'agent' ||
    !s.taskId
  )
    return { fault: 'private' }
  let task, result
  try {
    task = await takeOverTaskSpace(s.id)
    const owned = await current(s)
    if (!owned || task.spaceId !== s.id || owned.ownership !== 'agent') result = changed
    else result = await handleGesture(owned, task)
  } catch {
    result = { fault: 'unknown' }
  } finally {
    if (task && task.spaceId === s.id && (await current(s))?.ownership === 'agent')
      await task.handOff()
  }
  const after = await current(s)
  if (!after || after.ownership !== 'agentDelegatedToUser') return { fault: 'return_unknown' }
  return { ...result, returned: true, space: brief(after) }
}

async function main() {
  const spaces = (await listTaskSpaces()).filter((s) => Number.isSafeInteger(s.id))
  if (request.action === 'list') {
    let accounts = []
    try {
      accounts = (await profiles()).map((p) => ({ id: p.id, name: clean(p.name || p.id, 56) }))
    } catch {}
    return { version: 7, spaces: spaces.map(brief), profiles: accounts }
  }
  if (request.action === 'create') {
    const profile = (await profiles()).find((p) => p.id === request.profileId)
    if (!profile) return changed
    if (spaces.some((v) => v.name === request.name)) return { fault: 'duplicate' }
    const task = await createTaskSpace(request.name, { profileId: profile.id })
    const created = (await listTaskSpaces()).find(
      (v) => v.id === task.spaceId && v.profileId === profile.id && v.ownership === 'agent',
    )
    if (!created) return changed
    if (request.personal) {
      await task.finish({ keep: 'all' })
      if ((await current(created))?.ownership !== 'user') return { fault: 'return_unknown' }
    }
    return { ok: true, id: created.id }
  }
  const s = spaces.find((v) => v.id === request.id && key(v) === request.key)
  if (!s) return changed
  if (request.action === 'snapshot') return snapshot(s)
  if (request.action === 'interact') return interact(s)
  if (request.action === 'review' || request.action === 'close') {
    if (!brief(s).canEnd) return { fault: 'protected' }
    const personal = s.ownership === 'user'
    const delegated = s.ownership === 'agentDelegatedToUser'
    const task = personal
      ? await claimTaskSpace(s.id)
      : delegated
        ? await takeOverTaskSpace(s.id)
        : await useTaskSpace(s.id)
    let closed = false
    try {
      const owned = await current(s)
      if (!owned || owned.pinned || owned.ownership !== 'agent' || task.spaceId !== s.id)
        return changed
      const tabs = await task.tabs()
      if (
        !tabs.length ||
        tabs.some((t) => !t.label || (personal ? !web(t) && !emptyTab(t) : t.openedBy !== 'agent'))
      )
        return { fault: 'protected' }
      const review = hash([key(s), tabs.map(token)])
      if (request.action === 'review')
        return {
          review,
          onlyTab: tabs.length === 1 ? token(tabs[0]) : null,
          count: tabs.length,
          titles: tabs.map((t) => clean(t.title) || t.label),
        }
      const check = await current(s)
      if (
        request.confirmed !== true ||
        request.review !== review ||
        !check ||
        check.ownership !== 'agent' ||
        check.pinned ||
        task.spaceId !== s.id ||
        hash([key(s), (await task.tabs()).map(token)]) !== review
      )
        return changed
      if (personal && tabs.some((t) => t.openedBy !== 'agent')) {
        // finish() keeps native user tabs. Close only the reviewed targets, active last.
        const remaining = new Set(tabs.map(token))
        for (const tab of [...tabs].sort((a, b) => Number(a.active) - Number(b.active))) {
          const latest = await current(s)
          if (!latest || latest.pinned || latest.ownership !== 'agent') return changed
          const rows = await task.tabs()
          const target = rows.find((t) => token(t) === token(tab))
          if (
            !target ||
            rows.length !== remaining.size ||
            rows.some((t) => !remaining.has(token(t)))
          )
            return changed
          await target.page.close()
          remaining.delete(token(tab))
        }
        if (await current(s)) return { fault: 'retained' }
      } else await task.finish({ keep: [] })
      closed = true
      return (await listTaskSpaces()).some((v) => v.id === s.id)
        ? { fault: 'retained' }
        : { ok: true }
    } finally {
      if (!closed && (personal || delegated) && task.spaceId === s.id &&
          (await current(s))?.ownership === 'agent') {
        if (delegated) await task.handOff()
        else await task.finish({ keep: 'all' })
        if ((await current(s))?.ownership !== s.ownership) return { fault: 'return_unknown' }
      }
    }
  }
  if (s.ownership === 'agent' && s.createdBy !== 'agent') return { fault: 'private' }
  if (request.action === 'resume') {
    if (s.ownership !== 'agentDelegatedToUser' || !s.taskId) return changed
    await takeOverTaskSpace(s.id)
    const after = await current(s)
    return after?.ownership === 'agent' ? { ok: true, space: brief(after) } : changed
  }
  if (s.ownership !== 'agent') return { fault: 'private' }
  const task = await useTaskSpace(s.id)
  if (task.spaceId !== s.id || task.ownership !== 'agent') return changed
  if (request.action === 'handoff') {
    await task.handOff()
    const after = await current(s)
    return after?.ownership === 'agentDelegatedToUser' ? { ok: true, space: brief(after) } : changed
  }
  return capture(s, task)
}
if (
  typeof listTaskSpaces !== 'function' ||
  typeof profiles !== 'function' ||
  typeof claimTaskSpace !== 'function' ||
  typeof takeOverTaskSpace !== 'function' ||
  typeof useTaskSpace !== 'function' ||
  typeof createTaskSpace !== 'function'
) {
  console.log('EGO_SPACES_REPLY ' + JSON.stringify({ fault: 'incompatible' }))
} else if (String(process.ppid) !== request.boot.split('-')[0]) {
  console.log('EGO_SPACES_REPLY ' + JSON.stringify({ fault: 'changed' }))
} else if (request.action === 'live') await stream()
else
  try {
    console.log('EGO_SPACES_REPLY ' + JSON.stringify(await main()))
  } catch {
    console.log(
      'EGO_SPACES_REPLY ' +
        JSON.stringify({
          fault: ['snapshot', 'interact'].includes(request.action) ? 'return_unknown' : 'busy',
        }),
    )
  }
