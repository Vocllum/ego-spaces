import test from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { mark } from '../src/pixel.js'

test('the shipped sidebar entry uses the Ego pixel mark before the page opens', async (t) => {
  const modules = new Map([
    ['react', 'export const createContext = () => ({})'],
    ['@hermes/plugin-sdk', `export const SIDEBAR_NAV_AREA = 'sidebar.nav'`],
  ])
  const hooks = registerHooks({
    resolve(id, ctx, next) {
      if (!modules.has(id)) return next(id, ctx)
      return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(modules.get(id)) }
    },
  })
  t.after(() => hooks.deregister())
  const { default: plugin } = await import('../desktop/plugin.js')
  const styles = new Set(), entries = [], dispose = []
  const previous = globalThis.document
  globalThis.document = {
    head: { appendChild: (el) => styles.add(el) },
    createElement: () => ({ remove() { styles.delete(this) } }),
  }
  globalThis.window = {}
  t.after(() => {
    delete globalThis.window
    if (previous === undefined) delete globalThis.document
    else globalThis.document = previous
  })
  plugin.register({
    register: (item) => entries.push(item),
    onDispose: (fn) => dispose.push(fn),
    onEvent() {},
    addEventListener() {},
  })
  const { data } = entries.find((item) => item.area === 'sidebar.nav')
  assert.equal(data.codicon, 'ego-spaces-pixel')
  assert.ok([...styles].some(({ textContent }) =>
    textContent.includes('.codicon-' + data.codicon) && textContent.includes(mark)))
  for (const fn of dispose) fn()
  assert.equal(styles.size, 0)
})
