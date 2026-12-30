import * as React from 'react'
import * as sdk from '@hermes/plugin-sdk'
import { PLUGIN_ID, registerI18n } from './i18n.js'
import { createStore } from './store.js'
import { glyph, installMark } from './pixel.js'
import style from './panel.css'
import overview from './overview.css'
import hermes from './hermes.css'
import { Avatar, ProfilePicker } from './ProfilePicker.jsx'
import { thumbnail } from './thumbnail.js'

import { Empty, Page, Translation } from './Page.jsx'

const sidebar = { Avatar, ProfilePicker, thumbnail, fullscreen: true }
const { host, useValue, PALETTE_AREA, SIDEBAR_NAV_AREA, ROUTES_AREA } = sdk
const { useEffect, useRef, useState } = React
const scope = () => JSON.stringify([host.state.connectionId.get(), host.state.profile.get()])
export default {
  id: PLUGIN_ID,
  name: 'Ego Spaces',
  version: '0.1.0',
  register(ctx) {
    installMark(ctx)
    const useTranslator = registerI18n(ctx, sdk.usePluginI18n)
    let timer
    const views = new Set()
    function Bound() {
      const tr = useTranslator()
      const c = useValue(host.state.connectionId),
        p = useValue(host.state.profile),
        id = JSON.stringify([c, p])
      return (
        <Translation.Provider value={tr}>
          <div className="ego-spaces-v2">
            <style>{style + overview + hermes}</style>
            {c == null ? <Empty>{tr('waitingHermes')}</Empty> : <Surface key={id} id={id} />}
          </div>
        </Translation.Provider>
      )
    }
    function Surface({ id }) {
      const [model] = useState(() => {
        return {
          id,
          store: { ...createStore(ctx, () => scope() === id), selectionKey: 'ego:last:' + id },
        }
      })
      const { store } = model,
        root = useRef(null)
      useEffect(() => {
        let shown = false
        const entry = { store, visible: () => shown }
        views.add(entry)
        const observer = new IntersectionObserver((entries) => {
          shown = entries.some((e) => e.isIntersecting)
          if (shown && !document.hidden) store.sync()
        })
        observer.observe(root.current)
        return () => {
          views.delete(entry)
          observer.disconnect()
          queueMicrotask(() => {
            if (![...views].some((x) => x.store === store)) store.dispose()
          })
        }
      }, [store])
      return (
        <div className="es-root" ref={root}>
          <Page sidebar={sidebar} store={store} notify={(event) => host.notify(event)} />
        </div>
      )
    }
    function show() {
      host.navigate('/ego-spaces')
    }
    function changed() {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (!document.hidden)
          for (const s of new Set([...views].filter((v) => v.visible()).map((v) => v.store)))
            s.sync()
      }, 400)
    }
    ctx.register({
      id: 'ego-spaces:page',
      area: ROUTES_AREA,
      title: 'Ego Spaces',
      data: { path: '/ego-spaces' },
      render: () => <Bound />,
    })
    ctx.register({
      id: 'ego-spaces:nav',
      area: SIDEBAR_NAV_AREA,
      data: { label: 'Ego Spaces', path: '/ego-spaces', codicon: glyph },
    })
    ctx.register({
      id: 'open',
      area: PALETTE_AREA,
      data: {
        id: 'ego-spaces.open',
        label: 'Ego Spaces',
        keywords: ['Spaces', 'Browser', 'Ego Lite', '空间', '浏览器'],
        run: show,
      },
    })
    ctx.onEvent('tool.complete', ({ payload }) => {
      if (
        /terminal|execute_code|computer_use|ego.browser|browser_exec/i.test(
          payload?.name || payload?.tool || '',
        )
      )
        changed()
    })
    ctx.onEvent('gateway.ready', changed)
    ctx.addEventListener(window, 'focus', changed)
    ctx.addEventListener(document, 'visibilitychange', changed)
    ctx.onDispose(() => {
      clearTimeout(timer)
      for (const v of views) v.store.dispose()
      views.clear()
    })
  },
}