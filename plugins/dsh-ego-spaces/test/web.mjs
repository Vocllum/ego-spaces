// Run after npm pack. No existing DSH profile, browser data or API key is needed.
import assert from 'node:assert/strict'
import { spawn, execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const { name, version } = require('../package.json')
const tarball = resolve(process.argv[2] || `${name}-${version}.tgz`)
const home = mkdtempSync(join(tmpdir(), 'dsh-test-'))
const env = {
  HOME: home, DSH_HOME: join(home, '.dsh'), TMPDIR: home, LANG: 'C.UTF-8',
  XDG_CONFIG_HOME: join(home, '.config'), XDG_DATA_HOME: join(home, '.local/share'),
  XDG_CACHE_HOME: join(home, '.cache'), PATH: process.env.PATH,
  EGO_SPACES_CLI: join(home, 'absent-cli'),
  EGO_SPACES_PYTHON: process.env.EGO_SPACES_PYTHON || 'python3',
}
const options = { cwd: home, env }
let browser, server
try {
  mkdirSync(env.XDG_CONFIG_HOME)
  mkdirSync(join(home, 'Documents'))
  writeFileSync(join(env.XDG_CONFIG_HOME, 'user-dirs.dirs'), `XDG_DOCUMENTS_DIR="${home}/Documents"\n`)
  execFileSync('dsh', ['plugin', '--profile', 'web', 'add', tarball, '--offline'], options)
  server = spawn('dsh', ['web', '--no-open', '--host', '127.0.0.1', '--port', '0'], {
    ...options, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
  })
  const entry = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('DSH startup timed out')), 20000)
    for (const stream of [server.stdout, server.stderr]) stream.on('data', chunk => {
      const url = chunk.toString().match(/http:\/\/127.0.0.1:\d+\/\?token=\S+/)?.[0]
      if (url) { clearTimeout(timer); resolve(url) }
    })
  })
  const origin = new URL(entry).origin
  const endpoint = origin + '/api/dsh-ego-spaces'
  for (const [path, method] of [['/spaces', 'GET'], ['/control', 'POST'], ['/live/input', 'POST']]) {
    const response = await fetch(endpoint + path, { method, headers: { Origin: origin } })
    assert.equal(response.status, 401, path)
  }
  browser = await chromium.launch({ env: { ...env, TMPDIR: tmpdir() }, executablePath: process.env.CHROME_BIN, headless: true })
  const context = await browser.newContext({ viewport: { width: 1540, height: 920 }, locale: 'zh-CN' })
  await context.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort())
  const page = await context.newPage()
  page.setDefaultTimeout(10000)
  const errors = []
  page.on('pageerror', err => errors.push(err.message))
  await page.goto(entry)
  for (const [path, method, data, status, fault] of [
    ['/spaces', 'GET', undefined, 200, 'missing_cli'],
    ['/live/next', 'POST', { session: 'a'.repeat(48), after: 0 }, 200, 'expired'],
    ['/close', 'POST', {}, 422, 'invalid'],
    ['/live/start', 'POST', {}, 422, 'invalid'],
    ['/live/input', 'POST', { text: 'x'.repeat(32768) }, 413, 'invalid'],
  ]) {
    const response = await context.request.fetch(endpoint + path, { method, data, headers: { Origin: origin } })
    assert.equal(response.status(), status, path)
    assert.match(response.headers()['cache-control'], /no-store/)
    assert.deepEqual(await response.json(), { fault })
  }
  const blocked = await context.request.get(endpoint + '/spaces', { headers: { Origin: 'https://example.invalid' } })
  assert.equal(blocked.status(), 403)
  const button = name => page.getByRole('button', { name, exact: true }).first()
  await button('继续').click()
  await page.getByRole('dialog', { name: '开始使用' }).getByRole('button', { name: '关闭' }).click()
  await button('打开右侧边栏').click()
  await page.getByText('Ego Spaces', { exact: true }).first().click()
  const panel = page.locator('.ego-spaces-v2')
  await panel.getByRole('alert').filter({ hasText: 'EGO_SPACES_CLI' }).waitFor()
  for (const width of [1540, 1060]) {
    await page.setViewportSize({ width, height: 900 })
    const wait = page.waitForResponse(endpoint + '/spaces')
    await button('重试').click()
    assert.equal((await wait).status(), 200)
    assert.ok(await panel.evaluate(el => el.clientWidth > 0 && el.scrollWidth === el.clientWidth))
  }
  // Isolated UI fixture exercises keyboard selection without creating real accounts or tabs.
  const profiles = [{ id: 'Default', name: 'First' }, { id: 'Profile 1', name: 'Second' }]
  let spaces = []
  const starts = []
  page.on('request', request => {
    if (request.url() === endpoint + '/live/start') starts.push(request.postDataJSON())
  })
  await page.route(endpoint + '/spaces', route => route.fulfill({ json: { version: 7, profiles, spaces } }))
  await button('重试').click()
  const picker = panel.locator('[aria-haspopup="listbox"]')
  await picker.waitFor()
  assert.equal(await panel.locator('select,.es-options').count(), 0)
  assert.equal(await panel.locator('[aria-label="全屏查看"]').count(), 0)
  const shot = await panel.locator('.es-add .es-shot').boundingBox()
  assert.ok(shot && Math.abs(shot.width / shot.height - 16 / 9) < 0.04)
  await picker.click()
  await page.keyboard.press('End')
  await page.keyboard.press('Enter')
  await picker.filter({ hasText: 'Second' }).waitFor()
  await picker.click()
  const listbox = panel.getByRole('listbox')
  await listbox.getByRole('option', { selected: true, name: 'Second' }).waitFor()
  assert.ok((await listbox.boundingBox()).width < 180)
  await page.keyboard.press('Escape')
  await listbox.waitFor({ state: 'detached' })
  assert.ok(await picker.evaluate(el => el === document.activeElement))
  await page.setViewportSize({ width: 1920, height: 1080 })
  await button('全屏').click()
  await button('退出全屏').waitFor()
  await page.waitForFunction(() => {
    const view = document.querySelector('.es-overview')
    return view?.clientWidth > 1700 && view.scrollHeight === view.clientHeight
  })
  await button('退出全屏').click()
  await button('全屏').waitFor()
  await layout(1920, 1, 1750, 1080)
  await layout(2279, 1, 2100, 1393)
  await panel.evaluate(el => el.removeAttribute('style'))
  await resizeSet(2)
  await closePanel()
  await button('打开右侧边栏').click()
  await page.getByText('Ego Spaces', { exact: true }).first().click()
  await panel.locator('.es-card.private').first().waitFor()
  await panel.locator('.es-view .es-spaces').waitFor({ state: 'hidden' })
  assert.deepEqual(starts, [], 'opening the overview must not claim a personal space')
  async function closePanel() {
    await page.getByRole('tab', { name: /Ego Spaces/ }).getByRole('button', { name: '关闭' }).click()
    await panel.waitFor({ state: 'detached' })
  }
  async function layout(width, columns, minCard, height = 920) {
    const { boxes, overflowX, overflowY, heading, controls } = await panel.evaluate((el, [w, h]) => {
      el.style.cssText = `width:${w}px;height:${h}px;max-width:none;flex:none`
      const view = el.querySelector('.es-overview')
      const rect = view.getBoundingClientRect()
      const boxes = [...el.querySelectorAll('.es-shot')].map(shot => {
        const r = shot.getBoundingClientRect()
        return { top: r.top, left: r.left - rect.left, width: r.width, height: r.height,
          right: rect.right - r.right, radius: getComputedStyle(shot).borderRadius }
      })
      const total = view.querySelector('.es-total').getBoundingClientRect()
      const picker = view.querySelector('.es-picker').getBoundingClientRect()
      const add = view.querySelector('.es-add .es-shot').getBoundingClientRect()
      const plus = view.querySelector('.es-add svg').getBoundingClientRect()
      const center = (box, axis) => axis === 'x' ? box.left + box.width / 2 : box.top + box.height / 2
      return { boxes, heading: center(total, 'x') - center(rect, 'x'),
        controls: [center(plus, 'x') - center(add, 'x'), center(plus, 'y') - center(add, 'y'),
          picker.right - add.right, picker.top - add.bottom, boxes[0].top - rect.top, center(total, 'y') - rect.top],
        overflowX: view.scrollWidth - view.clientWidth, overflowY: view.scrollHeight - view.clientHeight }
    }, [width, height])
    assert.equal(overflowX, 0, `horizontal overflow at ${width}×${height}`)
    if (columns === 1 && spaces.length) {
      assert.ok(boxes.every(b => Math.abs(b.height - b.width * 9 / 16) < 0.5),
        `single-column previews at ${width}×${height} must stay 16:9, got ${boxes[0].width}×${boxes[0].height}`)
    }
    if (!spaces.length || (spaces.length <= 2 && height === 1393 && width < 932)) {
      assert.equal(overflowY, 0, `profile picker should fit at ${width}×${height}`)
    }
    const row = boxes.filter(b => Math.abs(b.top - boxes[0].top) < 1)
    assert.equal(row.length, columns, `columns at ${width}`)
    assert.ok(Math.abs(heading) < 1, `counter off center at ${width}: ${heading}`)
    assert.ok(controls.slice(0,3).every(d => Math.abs(d) < 1) && controls[3] >= 4,
      `centered plus and separate picker at ${width}: ${controls}`)
    assert.ok(boxes.every(b => b.width >= minCard && b.radius === row[0].radius &&
      Math.abs(b.width - row[0].width) < 1 && Math.abs(b.height - row[0].height) < 1),
      `unequal cards at ${width}: ${JSON.stringify(boxes)}`)
    if (width >= 928) {
      assert.deepEqual(controls.slice(4), [83, 29])
      assert.ok(Math.abs(row[0].left - 60) < 1 && Math.abs(row.at(-1).right - 60) < 1)
    }
    assert.equal(await panel.locator('.es-total').evaluate(x => getComputedStyle(x).fontSize), '15px')
    assert.equal(await panel.locator('.spinning,[aria-label="刷新空间"]').count(), 0)
    assert.ok(row[0].left <= width * 0.075 && row.at(-1).right <= width * 0.075, `gutters at ${width}`)
    return row[0]
  }
  await layout(691, 1, 655, 826)
  for (const size of [[359, 1, 320], [360, 1, 320], [428, 1, 380], [689, 1, 620, 1395],
    [699, 1, 620], [700, 1, 640], [858, 2, 355], [932, 2, 368], [1020, 2, 400],
    [1040, 3, 265], [1280, 3, 340], [2200, 3, 645], [2560, 3, 750]]) await layout(...size)
  await layout(707, 1, 640, 1393)
  const before = await layout(724, 1, 670, 1393)
  const after = await layout(725, 1, 670, 1393)
  assert.ok(after.width > before.width)
  await layout(730, 1, 670, 1393)
  await layout(732, 1, 670, 1393)
  await layout(725, 1, 660, 920)
  await layout(340, 1, 300)
  await layout(680, 1, 620, 950)
  assert.equal(await panel.locator('.es-add-label').count(), 0)
  const portrait = await layout(858, 2, 365, 1393)
  assert.ok(portrait.height >= 270)
  const wide = await layout(2279, 3, 670, 1393)
  assert.ok(Math.abs(wide.width - 688) < 2 && Math.abs(wide.height - 420) < 2)
  async function resizeSet(count) {
    spaces = Array.from({ length: count }, (_, i) => {
      const { id, name } = profiles[i % profiles.length]
      return { key: `fixture${i}`, id: i, name, profile: name, profileId: id, personal: true }
    })
    await page.evaluate(() => window.dispatchEvent(new Event('focus')))
    await page.waitForFunction(count => document.querySelectorAll('.es-card.private').length === count, count)
  }
  profiles.push({id:'long', name: 'A long profile name that must truncate safely'})
  await resizeSet(3)
  await layout(691, 1, 655, 826)
  await layout(299, 1, 275, 736)
  assert.ok(await panel.locator('.es-overview').evaluate(el => el.scrollHeight > el.clientHeight))
  await panel.evaluate(el => { el.style.cssText += ';position:fixed;top:0;right:0;z-index:9999' })
  const rowAdd = panel.getByRole('button', {name:'新建空间', exact:true})
  await picker.scrollIntoViewIfNeeded()
  const addBox = await rowAdd.boundingBox(), pickBox = await picker.boundingBox()
  const creates = []
  await page.route(endpoint + '/create', route => {
    creates.push(route.request().postDataJSON())
    return route.fulfill({ json: { fault: 'busy' } })
  })
  await page.mouse.click(pickBox.x - 4, pickBox.y + 18)
  await picker.click()
  await panel.getByRole('listbox').waitFor()
  await page.keyboard.press('End')
  await page.keyboard.press('Enter')
  assert.ok(await picker.evaluate(el => el === document.activeElement))
  assert.equal(creates.length, 0)
  const picked = await picker.locator('.es-profile-name').textContent()
  assert.equal(picked, profiles.at(-1).name)
  assert.ok(addBox.y + addBox.height <= pickBox.y)
  assert.ok(addBox.width > pickBox.width)
  assert.ok((await picker.boundingBox()).width <= addBox.width)
  await Promise.all([page.waitForResponse(r => r.url() === endpoint + '/spaces'), rowAdd.click()])
  assert.equal(creates.length, 1)
  assert.equal(creates[0].profileId, profiles.at(-1).id)
  spaces[0].canEnd = true
  await page.route(endpoint + '/review', route => route.fulfill({ json: { review: 'verified' } }))
  let closeCalls = 0
  await page.route(endpoint + '/close', route => {
    closeCalls++
    if (closeCalls === 2) spaces.shift()
    return route.fulfill({ json: { fault: 'retained' } })
  })
  await page.evaluate(() => window.dispatchEvent(new Event('focus')))
  const end = panel.locator('.es-end').first()
  await end.click()
  const mark = panel.locator('.es-shot [role=status]')
  await mark.waitFor()
  assert.equal(await mark.textContent(), '未关闭')
  assert.equal(await panel.locator('.es-feedback').count(), 0)
  await mark.waitFor({ state: 'detached', timeout: 6000 })
  assert.equal(closeCalls, 1)
  await end.click()
  await page.waitForFunction(() => document.querySelectorAll('.es-card.private').length === 2)
  assert.equal(await panel.locator('.es-feedback, .es-shot [role=status]').count(), 0)
  assert.equal(closeCalls, 2)
  await resizeSet(7)
  await layout(1280, 3, 340)
  await layout(1360, 4, 265)
  await layout(2279, 4, 490)
  await resizeSet(1)
  await layout(531, 1, 507, 496)
  assert.ok(await panel.locator('.es-overview').evaluate(el => el.scrollHeight > el.clientHeight))
  await picker.scrollIntoViewIfNeeded()
  assert.ok(await picker.evaluate(el => el.getBoundingClientRect().bottom <= el.closest('.es-overview').getBoundingClientRect().bottom + 1))
  const native = await layout(1778, 2, 805, 1050)
  assert.ok(Math.abs(native.height - 475) < 1)
  await layout(1792, 2, 812, 1081)
  await layout(928, 2, 380, 1048)
  await layout(725, 1, 670, 1393)
  await layout(858, 1, 780, 1393)
  await layout(858, 2, 365, 920)
  await layout(2279, 2, 1030)
  await panel.evaluate(el => el.removeAttribute('style'))
  await closePanel()
  assert.deepEqual(starts, [], 'refresh and resize must not claim a personal space')
  assert.deepEqual(errors, [])
  console.log('DSH web passed: offline install, 401/403, authenticated routes, sidebar, missing CLI, overview, fullscreen, silent sync, resize and close')
} finally {
  await browser?.close()
  if (server?.pid && server.exitCode === null && !server.signalCode) {
    process.kill(-server.pid, 'SIGTERM')
    await once(server, 'exit')
  }
  rmSync(home, { recursive: true, force: true })
}