import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bundles, fallbackTranslator, faultKey, registerI18n } from '../src/i18n.js'
import { createStore } from '../src/store.js'

test('the English and Chinese catalogs cover the same strings and placeholders', () => {
  assert.deepEqual(Object.keys(bundles.zh).sort(), Object.keys(bundles.en).sort())
  for (const [key, value] of Object.entries(bundles.en)) {
    assert.equal(typeof bundles.zh[key], typeof value, key)
    const en = fallbackTranslator('en')(key, 42)
    const zh = fallbackTranslator('zh')(key, 42)
    assert.doesNotMatch(en, /\p{Script=Han}/u, key)
    assert.match(zh, /\p{Script=Han}/u, key)
    if (typeof value === 'function') {
      assert.match(en, /42/, key)
      assert.match(zh, /42/, key)
    }
  }
})

test('older hosts fall back to English except for Chinese locales', () => {
  for (const locale of [undefined, '', 'en-US', 'de', 'ja-JP']) {
    const tr = fallbackTranslator(locale)
    assert.equal(tr('spaceCount', 1), '1 space')
    assert.equal(tr('spaceCount', 0), '0 spaces')
    assert.equal(tr('tabCount', 2), '2 tabs')
    assert.equal(tr('defaultName', 2), 'New space 2')
  }
  for (const locale of ['zh', 'zh-CN', 'zh-Hans', 'zh_TW']) {
    assert.equal(fallbackTranslator(locale)('defaultName', 2), '新空间 2')
  }
  assert.equal(typeof registerI18n({})(), 'function')
})

test('SDK registration uses the plugin ID and follows the active locale', () => {
  let registered,
    locale = 'en'
  const useTranslator = registerI18n(
    {
      i18n: {
        register: (data) => {
          registered = data
        },
      },
    },
    (id) => {
      assert.equal(id, 'ego-spaces')
      return (key) => registered[locale][key]
    },
  )
  assert.equal(useTranslator()('takeOver'), 'Take over')
  locale = 'zh'
  assert.equal(useTranslator()('takeOver'), '接管')
})

test('setup faults clear stale spaces and can be translated after a locale switch', async () => {
  const expected = {
    missing_cli: /EGO_SPACES_CLI/,
    incompatible: /first-run/,
    elevated: /administrator/,
    profile_disabled: /EGO_SPACES_ALLOW_PROFILE/,
    offline: /same user/,
    unsupported: /operating system/,
  }
  for (const [fault, pattern] of Object.entries(expected)) {
    let reply = { spaces: [{ key: 'one', personal: true }], version: 7 }
    const store = createStore({ rest: async () => reply }, () => true)
    await store.refresh()
    store.select(store.get().items[0])
    assert.equal(store.get().selected, 'one')
    reply = { fault }
    await store.refresh()
    const state = store.get()
    assert.equal(state.selected, null)
    assert.equal(state.items.length, 0)
    assert.equal(state.ready, true)
    assert.equal(state.error, fault)
    assert.equal(faultKey(fault), fault)
    assert.match(fallbackTranslator('en')(state.error), pattern)
    assert.match(fallbackTranslator('zh')(state.error), /\p{Script=Han}/u)
    store.dispose()
  }
  assert.equal(faultKey('unexpected'), 'unknown')
  assert.equal(faultKey('constructor', 'api'), 'api')
})
