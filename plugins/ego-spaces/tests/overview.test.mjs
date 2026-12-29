import assert from 'node:assert/strict'
import test from 'node:test'
import { setImmediate, setTimeout } from 'node:timers/promises'
import { createStore, visible } from '../src/store.js'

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
      if (path === '/spaces') return { version: 7, profiles, spaces }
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

test('two busy replies mark cached previews stale until recovery', async (t) => {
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
  assert.equal(store.get().notice, 'busy')
  assert.equal(store.get().frames.one.stale, true)
  ctx.rest = ok
  await store.refresh()
  await setImmediate()
  assert.equal(store.get().notice, '')
  assert.ok(!store.get().frames.one.stale)
})

test('a closed return target is dropped and explained', async (t) => {
  const { store, spaces } = await overview(t)
  store.filter('q')
  spaces.shift()
  await store.refresh()
  assert.equal(store.get().selected, null)
  assert.equal(store.get().notice, 'changed')
})
