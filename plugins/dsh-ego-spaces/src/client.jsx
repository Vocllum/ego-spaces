import * as React from 'react'
import { fallbackTranslator } from './i18n.js'
import { createStore } from './store.js'
import { path } from './pixel.js'
import style from './panel.css'

import theme from './dsh.css'
import overview from './overview.css'
import { Avatar, ProfilePicker } from './ProfilePicker.jsx'
import { thumbnail } from './thumbnail.js'
import { Page, Translation } from './Page.jsx'

const { useEffect, useRef, useState } = React
const sidebar = { Avatar, ProfilePicker, thumbnail }
const id = 'dsh-ego-spaces'
const api = {
  async rest(path, { method = 'GET', body, timeoutMs }) {
    const response = await fetch(`api/${id}${path}`, {
      method, cache: 'no-store', credentials: 'same-origin', mode: 'same-origin', redirect: 'error',
      signal: AbortSignal.timeout(timeoutMs),
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
    if (!response.ok && ![429, 503].includes(response.status)) throw Error('DSH request failed')
    return response.json()
  },
}

// A stop response may arrive after DSH has unmounted the tab.
function notify({ message }) {
  const notice = document.createElement('div')
  notice.setAttribute('role', 'alert')
  notice.textContent = message
  Object.assign(notice.style, {
    position: 'fixed', zIndex: 2147483647, right: '16px', bottom: '16px',
    maxWidth: 'min(420px, 90vw)', padding: '12px 16px', borderRadius: '8px',
    color: 'var(--dsw-alias-label-primary, CanvasText)',
    background: 'var(--dsw-alias-bg-layer-1, Canvas)',
    boxShadow: '0 2px 16px #0003', pointerEvents: 'none',
  })
  document.body.appendChild(notice)
  setTimeout(() => notice.remove(), 10000)
}

function Mark({ size = 16, className }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
    <path fill="currentColor" fillRule="evenodd" d={path} />
  </svg>
}
function Title() { return <><Mark size={14} />Ego Spaces</> }

function Panel({ tab, sessionId, language }) {
  const [store] = useState(() => ({
    ...createStore(api, () => true),
    selectionKey: `dsh-ego-spaces:last:${sessionId}`,
  }))
  const tr = React.useMemo(() => fallbackTranslator(language), [language])
  const attached = useRef(false)
  useEffect(() => tab.actions.bindCommands({ refresh: store.reload }), [tab.actions, store])
  useEffect(() => {
    attached.current = true
    const refresh = () => { if (!document.hidden && !store.get().sending) store.sync() }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      attached.current = false
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
      // React StrictMode immediately remounts effects on the same store.
      queueMicrotask(() => { if (!attached.current) store.dispose() })
    }
  }, [store])
  return <Translation.Provider value={tr}>
    <div className="ego-spaces-v2">
      <style>{style + theme + overview}</style>
      <div className="es-root"><Page sidebar={sidebar} store={store} notify={notify} /></div>
    </div>
  </Translation.Provider>
}

function Body({ useTabInfo, sessionId, t }) {
  const { tab } = useTabInfo()
  return tab.visible ? <Panel key={tab.id} tab={tab} sessionId={sessionId} language={t('language')} /> : null
}

export const inject = ['slots', 'locale', 'sidebarRightTabs']
export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(id, {
    en: { language: 'en', description: 'View and manage spaces in Ego Lite' },
    zh: { language: 'zh', description: '查看和管理 Ego Lite 空间' },
  }), 'ego-spaces: translations')
  const t = ctx.locale.bind(id)
  const title = () => 'Ego Spaces'
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id, kind: 'ego-spaces', title, priority: 'extension', multiple: false, keepMounted: false,
    guide: [{ id: 'open', title, description: () => t('description'), icon: Mark, order: 35 }],
  }), 'ego-spaces: tab')
  const slot = 'sidebar.right.pane.tab'
  ctx.effect(() => ctx.slots.inject(slot, () => ctx.slots.register({
    name: slot, key: id, locale: id,
  }, Body)), 'ego-spaces: body')
  ctx.effect(() => ctx.slots.inject(slot + '.title', () => ctx.slots.register({
    name: slot + '.title', key: id,
  }, Title)), 'ego-spaces: title')
}
