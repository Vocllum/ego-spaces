// Appended to bridge.js for a single viewing session in the Ego CLI.
// The CLI buffers stdout until exit. Only this worker and its parent share the socket.
async function stream() {
  const { connect } = await import('node:net')
  const { createInterface } = await import('node:readline')
  const socket = connect(request.socketPath ? { path: request.socketPath } : { host: '127.0.0.1', port: request.port })
  const lines = createInterface({ input: socket })
  const verified = await new Promise((resolve) => {
    const timeout = setTimeout(() => resolve(false), 2500)
    const finish = (ok) => {
      clearTimeout(timeout)
      resolve(ok)
    }
    socket.once('error', () => finish(false))
    socket.once('close', () => finish(false))
    lines.once('line', (line) => finish(line === request.proof))
    // Yield to Ego's embedded Node loop so the pending connect runs immediately.
    setImmediate(() => {
      if (!socket.destroyed) socket.write(request.secret)
    })
  })
  if (!verified) {
    socket.destroy()
    return
  }
  let done = false,
    task,
    owned,
    page,
    target,
    meta,
    lastMeta = '',
    lastFrame = 0,
    started = 0,
    triedWindow = false,
    checkedTray = false,
    pending,
    lastCheck = 0
  const queue = []
  const send = (msg) => {
    if (!socket.destroyed) socket.write(JSON.stringify(msg) + '\n')
  }
  socket.on('error', () => {
    done = true
  })
  socket.on('close', () => {
    done = true
  })
  lines.on('line', (line) => {
    const input = JSON.parse(line)
    if (input.op === 'stop') done = true
    else if (queue.length < 16) queue.push(input)
    else send({ reply: input.n, fault: 'busy' })
  })
  const source = (await listTaskSpaces()).find((s) => s.id === request.id && key(s) === request.key)
  if (!source) {
    send(changed)
    socket.end()
    return
  }
  const personal = source.ownership === 'user',
    delegated = source.ownership === 'agentDelegatedToUser'
  const watch = source.ownership === 'agent' && source.createdBy === 'agent'
  if (
    !request.confirmed ||
    !(personal || watch || (delegated && source.createdBy === 'agent' && source.taskId)) ||
    (request.mode === 'control' && watch)
  ) {
    send({ fault: 'private' })
    socket.end()
    return
  }
  const eligible = (t) => web(t) && (!watch || t.openedBy === 'agent')
  const created = new Set()
  let viewport = request.mode === 'control' ? request.viewport : null,
    overridden = false
  async function fit(size) {
    if (!size || !page) return
    await page.cdp(
      'Emulation.setDeviceMetricsOverride',
      { ...size, deviceScaleFactor: 1, mobile: false },
      { timeout: 1600 },
    )
    overridden = true
  }
  const selectable = (t) => eligible(t) || (emptyTab(t) && (!watch || t.openedBy === 'agent'))
  function describe(t) {
    const info = web(t) ? publicTab(t) : { tab: token(t), title: '新标签页', active: !!t.active }
    return {
      ...info,
      canClose:
        request.mode === 'control' &&
        !watch &&
        !source.pinned &&
        (personal || t.openedBy === 'agent'),
      closable: t.openedBy === 'agent' && (!personal || created.has(t.targetId)),
    }
  }
  async function stopPage() {
    const old = page
    page = target = pending = null
    lastFrame = 0
    const reset = overridden
    overridden = false
    if (old)
      try {
        await old.cdp('Page.stopScreencast', {}, { timeout: 1200 })
      } catch {}
    if (old && reset)
      try {
        await old.cdp('Emulation.clearDeviceMetricsOverride', {}, { timeout: 1300 })
      } catch {}
  }
  async function sync() {
    const now = await current(owned)
    if (!now || key(now) !== key(owned)) throw Error('changed')
    const all = await task.tabs(),
      active = all.find((t) => t.active),
      tabs = all.filter(selectable)
    const tab = active && eligible(active) ? active : null
    const blank = emptyTab(active) && (active.openedBy === 'agent' || !watch) ? token(active) : null
    const next = tab && token(tab)
    const switching = next !== target
    if (switching) await stopPage()
    meta = {
      tabs: tabs.map(describe),
      address: tab && request.mode === 'control' ? addressFor(tab.url) : null,
      blank,
      ...(tab ? publicTab(tab) : { fault: 'no_page' }),
    }
    const signature = JSON.stringify(meta)
    if (switching || signature !== lastMeta)
      send({ state: meta, metadataOnly: !switching && !!page })
    lastMeta = signature
    if (tab && !page) {
      page = tab.page
      target = next
      await page.cdp('Page.enable', {}, { timeout: 2400 })
      if (viewport)
        try {
          await fit(viewport)
        } catch {}
      await page.events()
      await page.cdp(
        'Page.startScreencast',
        { format: 'jpeg', quality: 80, maxWidth: 1920, maxHeight: 1200, everyNthFrame: 1 },
        { timeout: 3000 },
      )
      started = Date.now()
      triedWindow = false
    }
    lastCheck = Date.now()
  }
  // Ego can report a visible page after its native window has been closed to
  // the tray. The Wayland compositor then produces no screencast frames.
  async function restoreWindow() {
    triedWindow = true
    const before = target
    await sync()
    if (done || target !== before || !page || queue.length) return
    const currentPage = page
    const { windowId, bounds } = await currentPage.cdp(
      'Browser.getWindowForTarget',
      {},
      { timeout: 900 },
    )
    const state = bounds?.windowState
    if (
      done ||
      !Number.isInteger(windowId) ||
      !['normal', 'maximized', 'minimized'].includes(state)
    )
      return
    const setState = (windowState) =>
      currentPage.cdp(
        'Browser.setWindowBounds',
        { windowId, bounds: { windowState } },
        { timeout: 900 },
      )
    // Repeating the current state has no effect. Do not change the window's
    // geometry, activate a different tab, or re-minimize a restored window.
    await setState(state === 'normal' ? 'maximized' : 'normal')
    if (state !== 'minimized') await setState(state)
    send({ restored: true })
  }
  async function command(input) {
    if (input.op === 'peek') {
      await stopPage()
      return { ok: true }
    }
    if (request.mode !== 'control' || watch) return { fault: 'private' }
    if (input.op === 'switch') {
      const tab = (await task.tabs()).find((t) => token(t) === input.tab && selectable(t))
      if (!tab) return changed
      await stopPage()
      await tab.page.cdp('Page.bringToFront', {}, { timeout: 2000 })
      return { ok: true }
    }
    if (input.op === 'closeTab') {
      const row = meta.tabs.find((t) => t.tab === input.tab)
      if (!row) return changed
      if (!row.canClose || (!row.closable && input.confirmClose !== true))
        return { fault: 'private' }
      const all = await task.tabs(),
        closing = all.find((t) => selectable(t) && token(t) === input.tab)
      if (!closing || key((await current(owned)) || {}) !== key(owned)) return changed
      // Preserve the space when the last regular tab is closed.
      if (all.length === 1) {
        const blank = await task.newPage()
        const replacement = (await task.tabs()).find((t) => t.label === blank.label && emptyTab(t))
        if (!replacement) return changed
        created.add(replacement.targetId)
      }
      const check = await task.tabs()
      const exact = check.find((t) => token(t) === input.tab)
      if (check.length < 2 || !exact) return changed
      if (closing.active) await stopPage()
      try {
        await exact.page.close()
      } catch {
        return { fault: 'protected' }
      }
      if ((await task.tabs()).some((t) => t.targetId === closing.targetId))
        return { fault: 'protected' }
      if (!closing.active) await stopPage()
      return { ok: true }
    }
    if (input.tab !== (meta.tab || meta.blank) || !input.tab) return changed
    if (input.op === 'resize') {
      if (!input.viewport) return changed
      if (viewport?.width !== input.viewport.width || viewport?.height !== input.viewport.height) {
        await fit(input.viewport)
        viewport = input.viewport
      }
      return { ok: true }
    }
    if (input.op === 'newBlank') {
      await stopPage()
      const next = await task.newPage()
      const made = (await task.tabs()).find((t) => t.label === next.label && t.openedBy === 'agent')
      if (!made) return changed
      if (made.targetId) created.add(made.targetId)
      if (!made.active) await made.page.cdp('Page.bringToFront', {}, { timeout: 2000 })
      return { ok: true }
    }
    if (['goto', 'new', 'back', 'forward', 'reload'].includes(input.op)) await stopPage()
    return handleGesture(owned, task, input)
  }
  let fault
  try {
    task = personal
      ? await claimTaskSpace(source.id)
      : delegated
        ? await takeOverTaskSpace(source.id)
        : await useTaskSpace(source.id)
    owned = await current(source)
    if (!owned || task.spaceId !== source.id || owned.ownership !== 'agent') throw Error('changed')
    send({ ready: true })
    while (!done) {
      if (!lastCheck || queue.length || Date.now() - lastCheck >= 280) await sync()
      if (done) break
      if (queue.length) {
        const input = queue.shift()
        let result
        try {
          result = await command(input)
        } catch {
          result = { fault: 'unknown' }
        }
        await sync()
        send({ reply: input.n, ...result })
        continue
      }
      if (page) {
        const events = await page.events()
        for (const event of events) {
          if (event.method !== 'Page.screencastFrame') continue
          const { sessionId, data } = event.params
          await page.cdp('Page.screencastFrameAck', { sessionId }, { timeout: 1600 })
          pending = data
        }
        if (pending && Date.now() - lastFrame >= 42 && socket.writableLength < 524288) {
          // Revalidate ownership and actual page before publishing, even across redirects.
          const before = target
          await sync()
          if (!done && pending && target === before) {
            if (pending.length > 3000000) throw Error('no_frame')
            send({ state: meta, image: 'data:image/jpeg;base64,' + pending })
            pending = null
            lastFrame = Date.now()
          }
        }
        if (!lastFrame && !pending && !triedWindow && Date.now() - started > 1100) {
          try {
            await restoreWindow()
          } catch (error) {
            if (error.message === 'changed') throw error
            // Some runtimes restrict Browser commands. Keep listening on the same stream.
          }
        }
        if (
          page &&
          triedWindow &&
          !checkedTray &&
          !lastFrame &&
          !pending &&
          Date.now() - started > 2100
        ) {
          checkedTray = true
          send({ tray: true })
        }
        if (page && !lastFrame && !pending && Date.now() - started > 6500) throw Error('no_frame')
      }
      await new Promise((resolve) => setTimeout(resolve, page ? 12 : 60))
    }
  } catch (error) {
    fault = ['changed', 'no_frame'].includes(error.message) ? error.message : 'api'
  } finally {
    await stopPage()
    let returned = false
    try {
      if (task && task.spaceId === source.id && (await current(source))?.ownership === 'agent') {
        if (personal) await task.finish({ keep: 'all' })
        else if (delegated) await task.handOff()
      }
      returned = watch || (await current(source))?.ownership === source.ownership
    } catch {}
    send({ ended: true, returned, fault: returned ? fault : 'return_unknown' })
    socket.end()
  }
}
