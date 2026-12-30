import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createStore } from '../src/store.js'

const agent = { key: 'one', id: 42, profileId: 'main', agent: true, delegated: false }
const mine = { ...agent, key: 'two', agent: false, delegated: true }
for (const [before, after, action] of [
  [agent, mine, 'handoff'],
  [mine, agent, 'resume'],
]) {
  test(
    action + ' installs the verified space without a refresh or an empty selection',
    async () => {
      const paths = []
      const store = createStore(
        {
          rest: async (path, { body }) => {
            paths.push(path)
            if (path === '/spaces') return { version: 7, spaces: [before] }
            assert.deepEqual(body, { id: 42, key: before.key, action, confirmed: true })
            return { ok: true, space: after }
          },
        },
        () => true,
      )
      await store.refresh()
      store.select(before)
      const history = []
      store.subscribe(() => history.push(store.get().selected))
      await store.act('/control', before, { action, confirmed: true })
      assert.equal(store.get().selected, after.key)
      assert.equal(store.get().notice, '')
      assert.ok(!history.includes(null))
      assert.deepEqual(paths, ['/spaces', '/control'])
      store.dispose()
    },
  )
}
