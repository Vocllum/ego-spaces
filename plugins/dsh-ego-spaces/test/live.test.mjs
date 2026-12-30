import assert from 'node:assert/strict'
import test from 'node:test'
import { setImmediate } from 'node:timers/promises'
import { connectLive } from '../src/live.js'

const busy = { fault: 'busy' }
const started = { session: 'mine', first: { seq: 1, image: 'live' } }
const returned = { ended: true, returned: true }
function viewer(t, options = {}) {
  const {
    mode = 'control', start = () => started, stop = () => returned,
    input = () => busy, valid = () => true,
  } = options
  const paths = [], frames = [], faults = []
  const ctx = {
    async rest(path, { body }) {
      paths.push(path)
      if (path === '/live/start') return start(body)
      if (path === '/live/stop') return stop(body)
      if (path === '/live/input') return input(body)
      if (path === '/live/next') return new Promise(() => {})
      throw Error(path)
    },
  }
  const cast = connectLive(ctx, valid, options.space ?? { id: 0, key: 'k' }, mode,
    frame => frames.push(frame.image), fault => faults.push(fault))
  t.after(() => cast.close())
  return { cast, paths, frames, faults }
}

test('only explicit busy starts retry, keeping the original target and mode', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const requests = []
  const { frames, faults, cast, paths } = viewer(t, {
    start(body) {
      requests.push(body)
      return requests.length < 3 ? busy : started
    },
  })
  await setImmediate()
  assert.deepEqual(faults, [])
  assert.equal(requests.length, 1)
  for (let n = 0; n < 2; n++) {
    t.mock.timers.tick(1000)
    await setImmediate()
  }
  assert.deepEqual(frames, ['live'])
  assert.deepEqual(requests.map(({ id, key, mode }) => [id, key, mode]), Array(3).fill([0, 'k', 'control']))
  assert.deepEqual(await cast.input('type', { text: 'once' }), busy)
  await cast.close()
  assert.equal(paths.filter(p => p === '/live/input').length, 1)
  assert.equal(paths.filter(p => p === '/live/stop').length, 1)
})

test('busy starts stop retrying and report a single failure after a bounded wait', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const { paths, faults } = viewer(t, { start: () => busy, mode: 'view' })
  for (let i = 0; i < 20; i++) {
    await setImmediate()
    t.mock.timers.tick(2000)
  }
  assert.ok(paths.length > 1 && paths.length < 20)
  assert.deepEqual(faults, ['busy'])
  assert.ok(paths.every(path => path === '/live/start'))
})

test('closing during backoff immediately releases the next viewer', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const first = viewer(t, { start: () => busy })
  await setImmediate()
  first.cast.close()
  const next = viewer(t)
  await setImmediate()
  assert.deepEqual(next.frames, ['live'])
  t.mock.timers.tick(30000)
  await setImmediate()
  assert.deepEqual(first.paths, ['/live/start'])
  assert.deepEqual(first.faults, [])
})

test('a cancelled start that returns a session is stopped once before the next start', async t => {
  const start = Promise.withResolvers(), stop = Promise.withResolvers()
  const first = viewer(t, { start: () => start.promise, stop: () => stop.promise })
  await setImmediate()
  const closing = first.cast.close()
  assert.equal(first.cast.close(), closing)
  const next = viewer(t)
  start.resolve(started)
  await setImmediate()
  assert.deepEqual(first.paths, ['/live/start', '/live/stop'])
  assert.deepEqual(first.frames, [])
  assert.deepEqual(next.paths, [])
  stop.resolve(returned)
  await setImmediate()
  assert.deepEqual(next.frames, ['live'])
})

const dropped = () => { throw Error('lost response') }
test('ambiguous start results and worker failures are never replayed', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  for (const start of [
    dropped, () => ({}), () => ({ fault: 'worker' }), () => ({ fault: 'return_unknown' }),
    () => ({ fault: 'busy', returned: false }),
  ]) {
    const { paths, faults } = viewer(t, { start })
    await setImmediate()
    t.mock.timers.tick(30000)
    await setImmediate()
    assert.deepEqual(paths, ['/live/start'])
    assert.equal(faults.length, 1)
  }
})

test('only borrowed control needs a confirmed handback', async t => {
  for (const stop of [
    dropped, () => busy, () => ({ fault: 'worker' }), () => ({ fault: 'expired' }),
    () => ({ fault: 'return_unknown' }), () => ({}), () => ({ ended: true, returned: false }),
  ]) {
    const watch = viewer(t, { mode: 'view', stop })
    await setImmediate()
    assert.notEqual((await watch.cast.close()).fault, 'return_unknown')
    const control = viewer(t, { stop })
    await setImmediate()
    assert.equal((await control.cast.close()).fault, 'return_unknown')
    assert.equal(control.paths.filter(p => p === '/live/stop').length, 1)
  }
  const control = viewer(t)
  await setImmediate()
  assert.deepEqual(await control.cast.close(), returned)
})

test('a read-only worker fault cannot claim control was borrowed', async t => {
  const watch = viewer(t, { mode: 'view', start: () => ({ fault: 'return_unknown' }) })
  await setImmediate()
  assert.deepEqual(watch.faults, ['api'])
})

test('simultaneous local viewers cannot start overlapping sessions or evict the owner', async t => {
  const active = viewer(t), other = viewer(t)
  await setImmediate()
  assert.deepEqual(active.frames, ['live'])
  assert.deepEqual(other.paths, [])
  assert.deepEqual(other.faults, ['busy'])
  assert.ok(!active.paths.includes('/live/stop'))
})

test('invalidating the host cancels retries and never sends a session to another host', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  let valid = true
  const first = viewer(t, { valid: () => valid, start: () => busy })
  await setImmediate()
  valid = false
  t.mock.timers.tick(3000)
  await setImmediate()
  await first.cast.close()
  assert.deepEqual(first.paths, ['/live/start'])
  valid = true
  const next = viewer(t, { valid: () => valid })
  await setImmediate()
  valid = false
  assert.equal((await next.cast.close()).fault, 'return_unknown')
  assert.ok(!next.paths.includes('/live/stop'))
})

test('an input with a lost reply stops the session without replaying the gesture', async t => {
  const { cast, paths, faults } = viewer(t, { input: dropped })
  await setImmediate()
  const result = await cast.input('click', { x: 0.4, y: 0.5 })
  assert.equal(result.fault, 'unknown')
  await cast.close()
  assert.deepEqual(faults, ['unknown'])
  assert.equal(paths.filter(path => path === '/live/input').length, 1)
  assert.equal(paths.filter(path => path === '/live/stop').length, 1)
})
test('independent spaces can stream together and stop separately', async t => {
  const first = viewer(t)
  const second = viewer(t, { space: { id: 2, key: 'other' } })
  await setImmediate()
  assert.deepEqual(first.frames, ['live'])
  assert.deepEqual(second.frames, ['live'])
  await first.cast.close()
  assert.equal(second.paths.includes('/live/stop'), false)
  assert.deepEqual(second.faults, [])
})
