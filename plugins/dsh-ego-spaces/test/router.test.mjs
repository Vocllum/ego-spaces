import assert from 'node:assert/strict'
import { test } from 'node:test'
import { join } from 'node:path'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { apply } from '../index.mjs'

// Exercise the real worker and router without a browser. Only Cordis is simulated.
function harness(t, missingPython = false) {
  const root = mkdtempSync(join(tmpdir(), 'es-'))
  const previous = process.env
  process.env = {
    HOME: root, TMPDIR: root, PATH: previous.PATH,
    EGO_SPACES_CLI: join(root, 'missing-ego'),
    EGO_SPACES_PYTHON: missingPython ? join(root, 'missing-python') : previous.EGO_SPACES_PYTHON || 'python3',
  }
  const routes = new Map(), cleanup = []
  apply({
    effect: effect => cleanup.push(effect()),
    connection: { fetch: { register(route) {
      routes.set(route.path, route)
      return () => routes.delete(route.path)
    } } },
  })
  t.after(() => {
    cleanup.reverse().forEach(dispose => dispose())
    process.env = previous
    rmSync(root, { recursive: true, force: true })
  })
  return async (path, body, contentType = 'application/json') => {
    const url = '/api/dsh-ego-spaces' + path
    const method = body === undefined ? 'GET' : 'POST'
    const request = new Request('http://test.invalid' + url, {
      method, headers: { 'Content-Type': contentType }, body: JSON.stringify(body),
    })
    const response = await routes.get(url).fetch(request)
    assert.match(response.headers.get('cache-control'), /no-store/)
    return [response.status, await response.json()]
  }
}

test('concurrent requests retain their own response and require a valid live session', async t => {
  const call = harness(t)
  const [spaces, expired, invalid] = await Promise.all([
    call('/spaces'), call('/live/next', { session: 'a'.repeat(48), after: 0 }),
    call('/live/input', { session: 'a'.repeat(48), op: 'type', text: 'private', extra: true }),
  ])
  assert.deepEqual(spaces, [200, { fault: 'missing_cli' }])
  assert.deepEqual(expired, [200, { fault: 'expired' }])
  assert.deepEqual(invalid, [422, { fault: 'invalid' }])
})

test('reject invalid or unconfirmed operations before reaching the browser', async t => {
  const call = harness(t)
  const ref = { id: 1, key: 'a'.repeat(24) }
  for (const [path, data] of [
    ['/control', { ...ref, action: 'handoff', confirmed: false }],
    ['/close', { ...ref, confirmed: true }],
    ['/live/start', { ...ref, mode: 'control' }],
    ['/live/start', { ...ref, mode: 'view', confirmed: true, viewport: { width: 7000, height: 800 } }],
    ['/frame', { ...ref, id: '1' }],
    ['/snapshot', { ...ref, confirmed: 1 }],
    ['/create', { profileId: 'a', name: ' ' }],
    ['/interact', { ...ref, confirmed: true, op: 'click', x: 2 }],
  ]) assert.equal((await call(path, data))[0], 422, path)
  assert.equal((await call('/review', ref, 'text/plain'))[0], 415)
  assert.equal((await call('/review', { text: 'x'.repeat(33000) }))[0], 413)
  assert.equal((await call('/spaces', {}))[0], 405)
})

test('missing Python interpreter yields actionable failure and can retry', async t => {
  const call = harness(t, true)
  for (let i = 0; i < 2; i++) assert.deepEqual(await call('/spaces'), [503, { fault: 'worker' }])
})
