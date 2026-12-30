import assert from 'node:assert/strict'
import test from 'node:test'
import { createStore } from '../src/store.js'

async function visit(t) {
  const a = { key: 'a', profileId: 'one', delegated: true, title: 'A' }
  const b = { key: 'b', profileId: 'two', personal: true, title: 'B' }
  const spaces = [a, b]
  const requests = []
  const store = createStore({ rest: async path => {
    requests.push(path)
    return { version: 7, spaces: [...spaces] }
  } }, () => true)
  t.after(() => store.dispose())
  await store.refresh()
  store.select(a)
  store.rememberPreview(a.key, 'thumbnail A', 'A in sidebar', 2)
  store.overview(true)
  store.select(b)
  store.overview(false)
  store.rememberPreview(b.key, 'thumbnail B')
  store.overview(true)
  await store.refresh()
  return { store, spaces, requests }
}

test('leaving B keeps the visited preview for A without fetching private pages', async t => {
  const { store, requests } = await visit(t)
  assert.deepEqual(requests, ['/spaces', '/spaces'])
  assert.equal(store.get().previews.a.image, 'thumbnail A')
  assert.equal(store.get().previews.b.image, 'thumbnail B')
  assert.equal(store.get().previews.a.count, 2)
  assert.deepEqual(store.get().frames, {})
  store.rememberPreview('a', 'late frame')
  assert.equal(store.get().previews.a.image, 'thumbnail A')
  store.rememberPreview('b', null)
  assert.equal(store.get().previews.b, undefined)
  store.clearPreviews()
  assert.deepEqual(store.get().previews, {})
})

test('a different page, profile, ownership or closed space invalidates its thumbnail', async t => {
  for (const change of [{ title: 'other' }, { profileId: 'two' }, { delegated: false, agent: true }, null]) {
    const { store, spaces } = await visit(t)
    store.overview(false)
    if (change) spaces[0] = { ...spaces[0], ...change }
    else spaces.shift()
    await store.refresh()
    assert.equal(store.get().previews.a, undefined)
    assert.equal(store.get().previews.b.image, 'thumbnail B')
  }
})
