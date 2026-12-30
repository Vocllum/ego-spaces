import assert from 'node:assert/strict'
import test from 'node:test'
import { setImmediate, setTimeout } from 'node:timers/promises'
import { createStore, previewFor, visible } from '../src/store.js'

async function overview(t) {
  const profiles = [{ id: 'p' }, { id: 'q' }]
  const spaces = [
    { id: 1, key: 'one', profileId: 'p', agent: true },
    { id: 2, key: 'two', profileId: 'q', agent: true },
    { id: 3, key: 'personal', profileId: 'q', personal: true },
  ]
  const requests = []
  const ctx = {
    async rest(path, { body }) {
      if (path === '/spaces') return { version: 7, profiles, spaces: [...spaces] }
      assert.equal(path, '/frame')
      requests.push(body.key)
      return { tab: body.key, image: `${body.key}-${requests.length}` }
    },
  }
  const store = createStore(ctx, () => true)
  t.after(() => store.dispose())
  await store.refresh()
  store.select(spaces[0])
  store.overview(true)
  await setImmediate()
  return { store, ctx, requests, spaces }
}

test('overview keeps a return target outside the filter across refresh', async (t) => {
  const { store } = await overview(t)
  store.filter('q')
  await store.refresh()
  assert.deepEqual(
    visible(store.get()).map((s) => s.key),
    ['two', 'personal'],
  )
  assert.equal(store.get().selected, 'one')
  store.select(store.get().items.find((s) => s.key === 'one'))
  assert.ok(visible(store.get()).some((s) => s.key === 'one'))
})

test('manual refresh replaces cached agent images without capturing personal pages', async (t) => {
  const { store, requests } = await overview(t)
  const first = store.get().frames.one.image
  await store.refresh()
  await setImmediate()
  assert.equal(requests.length, 2)
  await store.reload()
  await setImmediate()
  assert.notEqual(store.get().frames.one.image, first)
  assert.deepEqual(requests, ['one', 'two', 'one', 'two'])
})

test('two busy replies keep previews stable and recover without user action', async (t) => {
  const { store, ctx } = await overview(t)
  const ok = ctx.rest
  let attempts = 0
  ctx.rest = async () => {
    attempts++
    return { fault: 'busy' }
  }
  await store.refresh()
  await setTimeout(550)
  assert.equal(attempts, 2)
  assert.equal(store.get().notice, '')
  assert.ok(!store.get().frames.one.stale)
  ctx.rest = ok
  await setTimeout(1050)
  await setImmediate()
  assert.equal(store.get().notice, '')
  assert.ok(!store.get().frames.one.stale)
})

test('a closed return target is dropped silently', async (t) => {
  const { store, spaces } = await overview(t)
  store.filter('q')
  spaces.shift()
  await store.refresh()
  assert.equal(store.get().selected, null)
  assert.equal(store.get().notice, '')
})

test('only an existing read-only agent may reopen from history', async t => {
  const { store, spaces } = await overview(t)
  spaces.push({ key: 'waiting', profileId: 'p', delegated: true })
  await store.refresh()
  store.clear()
  for (const key of [null, 'gone', 'personal', 'waiting']) {
    store.restore(key)
    assert.equal(store.get().selected, null)
  }
  store.restore('one')
  assert.equal(store.get().selected, 'one')
  store.select(spaces.find(s => s.personal))
  assert.equal(store.get().selected, 'personal')
  store.suspend()
  assert.equal(store.get().selected, null)
})

test('a selected personal thumbnail is invalidated on title change without capturing it', async t => {
  const { store, spaces, requests } = await overview(t)
  const personal = spaces.find(s => s.personal)
  store.select(personal)
  store.rememberPreview(personal.key, 'blue', 'BLUE', 1)
  assert.equal(previewFor(store.get(), personal).image, 'blue')
  spaces[spaces.indexOf(personal)] = { ...personal, title: 'RED' }
  await store.reload()
  await setImmediate()
  assert.equal(store.get().selected, 'personal')
  assert.equal(previewFor(store.get(), personal), undefined)
  assert.ok(!requests.includes('personal'))
})

test('disposing a store cancels a pending retry without changing host scope', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const paths = []
  const store = createStore({ rest: async path => {
    paths.push(path)
    return { fault: 'busy' }
  } }, () => true)
  const cast = store.connect({ id: 1, key: 'one' }, 'view', () => {}, () => {})
  t.after(() => cast.close())
  await setImmediate()
  store.dispose()
  t.mock.timers.tick(3000)
  await setImmediate()
  assert.deepEqual(paths, ['/live/start'])
})

test('a refreshed watch cannot become an automatic control request', async t => {
  const { store, spaces } = await overview(t)
  spaces[0] = { ...spaces[0], agent: false, personal: true }
  await store.refresh()
  assert.equal(store.get().selected, null)
  assert.equal(store.get().frames.one, undefined)
})
test('rechecking the overview updates cached agent frames and skips personal ones', async t => {
  const { store, requests } = await overview(t)
  store.sync()
  await setImmediate()
  assert.deepEqual(requests, ['one', 'two', 'one', 'two'])
  store.overview(false)
  store.sync()
  await setImmediate()
  assert.equal(requests.length, 4)
})

test('a delayed first list recovers without showing an error', async t => {
  let calls = 0
  const store = createStore({ rest: async () => ++calls === 1 ? { fault: 'busy' } : { spaces: [], version: 7 } }, () => true)
  t.after(() => store.dispose())
  await store.refresh()
  assert.equal(store.get().error, '')
  await setTimeout(600)
  assert.equal(store.get().ready, true)
  assert.equal(store.get().error, '')
})
test('switcher follows the other spaces without refreshing frames or changing the session', async t => {
  const { store, ctx, requests, spaces } = await overview(t)
  assert.equal(await store.readSpaceStatus(), undefined)
  store.overview(false)
  const before = store.get(), frames = requests.length
  assert.equal((await store.readSpaceStatus()).filter(s => s.agent).length, 2)
  spaces[1] = { ...spaces[1], agent: false, delegated: true }
  const status = await store.readSpaceStatus()
  assert.equal(status.filter(s => s.agent).length, 1)
  assert.equal(status.filter(s => s.delegated).length, 1)
  assert.equal(requests.length, frames)
  assert.equal(store.get(), before)
  ctx.rest = async () => ({ fault: 'busy' })
  assert.equal(await store.readSpaceStatus(), undefined)
  ctx.rest = async () => ({ spaces })
  const stale = store.readSpaceStatus()
  store.overview(true)
  assert.equal(await stale, undefined)
})
for (const onlyTab of ['shown', 'replaced', null]) {
  test(`last delegated tab must still be the only reviewed target (${onlyTab})`, async t => {
    const { store, ctx, spaces } = await overview(t)
    const task = { id: 4, key: 'waiting', profileId: 'p', delegated: true, canEnd: true }
    spaces.push(task)
    await store.refresh()
    const rest = ctx.rest, closes = []
    ctx.rest = async (path, options) => {
      if (path === '/review') return { review: 'verified', onlyTab }
      if (path === '/close') {
        closes.push(options.body)
        spaces.pop()
        return { ok: true }
      }
      return rest(path, options)
    }
    const result = await store.act('/close', task, { onlyTab: 'shown' })
    const match = onlyTab === 'shown'
    assert.deepEqual(result, match ? { ok: true } : { fault: 'changed' })
    assert.deepEqual(closes, match ? [{ id: 4, key: task.key, review: 'verified', confirmed: true }] : [])
    assert.equal(store.get().items.some(s => s.key === task.key), !match)
  })
}

for (const remains of [false, true]) {
  test(`close rechecks membership without an advisory or a second close (remains=${remains})`, async t => {
    const { store, ctx, spaces } = await overview(t)
    const personal = spaces.at(-1), rest = ctx.rest, actions = []
    ctx.rest = async (path, options) => {
      actions.push(path)
      if (path === '/review') return { review: 'verified' }
      if (path === '/close') {
        if (!remains) spaces.pop()
        return { fault: 'retained' }
      }
      return rest(path, options)
    }
    await store.act('/close', personal)
    assert.deepEqual(actions, ['/review', '/close', '/spaces'])
    assert.equal(store.get().notice, '')
    assert.equal(store.get().unclosed, remains ? personal.key : null)
    assert.equal(store.get().items.some(s => s.key === personal.key), remains)
  })
}
