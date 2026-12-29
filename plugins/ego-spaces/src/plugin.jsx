import * as React from 'react'
import * as sdk from '@hermes/plugin-sdk'
import { faultKey, PLUGIN_ID, registerI18n } from './i18n.js'
import { createStore, visible } from './store.js'
import { glyph, installMark } from './pixel.js'
import style from './panel.css'

const { host, useValue, PALETTE_AREA, SIDEBAR_NAV_AREA, ROUTES_AREA } = sdk
const Translation = React.createContext(null)
const { useEffect, useRef, useState, useSyncExternalStore } = React
const icons = {
  sidebar: 'M3 4h18v16H3zM15 4v16',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  globe: 'M22 12a10 10 0 11-20 0 10 10 0 1120 0M2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z',
  observe: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12ZM15 12a3 3 0 11-6 0 3 3 0 116 0',
  pause: 'M8 5v14M16 5v14',
  more: 'M5 12h.5M12 12h.5M19 12h.5',
  pointer: 'm5 3 15 10-7 1-3 7z',
  check: 'm4 12 5 5L20 6',

  reload: 'M20 10a8 8 0 1 0-1.6 7M20 4v6h-6',
  plus: 'M12 5v14M5 12h14',
  close: 'm6 6 12 12M6 18 18 6',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5h5v-5',
  reduce: 'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
  prev: 'm14 5-7 7 7 7',
  next: 'm10 5 7 7-7 7',
  down: 'm6 9 6 6 6-6',
  zoom: 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0M15 15l5 5M7.5 10h5M10 7.5v5',
  lock: 'M7 10V8a5 5 0 0 1 10 0v2M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2M12 14v3',
  tab: 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M3 9h18M7 6.5h.5',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
  hand: 'M8 13V5a1.5 1.5 0 013 0v6V3.5a1.5 1.5 0 013 0V11 5a1.5 1.5 0 013 0v6-3a1.5 1.5 0 013 0v7a7 7 0 01-7 7c-3 0-4-1-6-4l-4-6c-1-2 1-3 3-1z',
  back: 'M9 5 3 11l6 6M3 11h12a5 5 0 0 1 5 5v3',
  person: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
}
const useModel = (store) => useSyncExternalStore(store.subscribe, store.get, store.get)
const spaceTitle = (s, tr) => (s.named === false ? s.title || tr('unnamedSpace', s.id) : s.name)
const title = (s, tr) => spaceTitle(s, tr).replace(/\s+·\s+/g, ' ')
function Icon({ n, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[n]} />
    </svg>
  )
}
function Btn({ n, label, run, disabled, spin }) {
  return (
    <button
      type="button"
      className={'es-btn' + (spin ? ' spinning' : '')}
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={run}
    >
      <Icon n={n} />
    </button>
  )
}
function Empty({ children, icon = 'grid', action }) {
  return (
    <div className="es-empty">
      <Icon n={icon} size={25} />
      {children}
      {action}
    </div>
  )
}
function Profiles({ items, value, change, disabled, label, required }) {
  return (
    <label className="es-profile">
      <Icon n="person" size={14} />
      <span>{items.find((p) => p.id === value)?.name || label}</span>
      <Icon n="down" size={13} />
      <select
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(e) => change(e.target.value)}
      >
        {!required && <option value="">{label}</option>}
        {items.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
    </label>
  )
}
function defaultProfile({ filter, items, selected, profiles }) {
  const current = filter || items.find((s) => s.key === selected)?.profileId
  const available = profiles.filter((p) => !p.missing)
  return available.find((p) => p.id === current)?.id || available[0]?.id || ''
}
function nextName(items, tr) {
  const names = new Set(items.map((s) => s.name))
  let n = 1
  while (names.has(tr('defaultName', n))) n++
  return tr('defaultName', n)
}
function Create({ store, done, create, nextProfile }) {
  const tr = React.useContext(Translation)
  const state = useModel(store),
    { profiles, sending, error } = state,
    [name, edit] = useState(''),
    [profile, choose] = useState(nextProfile),
    [personal, setPersonal] = useState(true)
  function submit(e) {
    e.preventDefault()
    if (profile && !sending) create(profile, personal, name)
  }
  return (
    <form
      className="es-create"
      onSubmit={submit}
      onKeyDown={(e) => {
        if (e.key === 'Escape') done()
      }}
    >
      <input
        autoFocus
        aria-label={tr('spaceName')}
        maxLength={64}
        placeholder={tr('optionalName')}
        value={name}
        onChange={(e) => edit(e.target.value)}
      />
      <div>
        {store.get().adaptive && (
          <select
            className="es-choice"
            aria-label={tr('spaceType')}
            value={personal ? 'personal' : 'task'}
            onChange={(e) => setPersonal(e.target.value === 'personal')}
          >
            <option value="personal">{tr('personalSpace')}</option>
            <option value="task">{tr('taskSpace')}</option>
          </select>
        )}
        <Profiles
          label={tr('chooseProfile')}
          value={profile}
          items={profiles.filter((p) => !p.missing)}
          change={choose}
        />
        <button type="button" disabled={sending} onClick={done}>
          {tr('cancel')}
        </button>
        <button className="es-primary" disabled={!profile || sending || !!error}>
          {tr('create')}
        </button>
      </div>
    </form>
  )
}
function SpaceButton({ items, run, label }) {
  const waiting = items.filter((s) => s.delegated).length
  return (
    <button
      type="button"
      className="es-spaces"
      title={label + ' (Alt+S)'}
      aria-label={label}
      onClick={run}
    >
      {items.length}
      {waiting > 0 && <sup>{waiting}</sup>}
    </button>
  )
}
function Overview({ store, open, dismiss, still }) {
  const tr = React.useContext(Translation)
  const state = useModel(store),
    rows = visible(state)
  const { profiles, loading, sending, error, modern, filter, selected, frames } = state
  const [adding, add] = useState(false)
  const [chosen, choose] = useState(null)
  const available = profiles.filter((p) => !p.missing)
  const nextProfile =
    chosen?.filter === filter && available.some((p) => p.id === chosen.id)
      ? chosen.id
      : defaultProfile(state)
  async function create(profileId, personal = true, name = '') {
    const current = store.get()
    if (!profileId || current.sending) return
    const result = await store.act('/create', null, {
      name: name.trim() || nextName(current.items, tr),
      profileId,
      ...(current.adaptive ? { personal } : {}),
    })
    if (result?.ok && list.current) {
      const created = store.get().items.find((s) => s.id === result.id)
      if (created) open(created)
    }
  }
  const list = useRef(null)
  React.useLayoutEffect(() => {
    const page = list.current.parentElement,
      stage = page.querySelector('.es-stage')
    if (!stage) return
    const measure = () => {
      if (stage.clientHeight && stage.clientWidth)
        page.style.setProperty('--es-ratio', `${stage.clientWidth} / ${stage.clientHeight}`)
    }
    const watcher = new ResizeObserver(measure)
    watcher.observe(stage)
    measure()
    return () => watcher.disconnect()
  }, [])
  useEffect(() => {
    const update = () => {
      if (!document.hidden && !store.get().sending) store.refresh()
    }
    window.addEventListener('focus', update)
    return () => window.removeEventListener('focus', update)
  }, [store])
  return (
    <section className="es-overview" ref={list} aria-label={tr('overview')}>
      <header>
        <Profiles
          items={profiles}
          value={filter}
          disabled={loading || sending}
          label={tr('allProfiles')}
          change={store.filter}
        />
        <h2>{tr('spaceCount', rows.length)}</h2>
        <div>
          <Btn
            n="reload"
            label={tr('refresh')}
            run={store.reload}
            disabled={loading || sending}
            spin={loading}
          />
          {selected && <SpaceButton items={rows} label={tr('returnToPage')} run={dismiss} />}
        </div>
      </header>
      {error && (
        <div role="alert" className="es-alert">
          {tr(error)}
        </div>
      )}
      {adding && (
        <Create store={store} done={() => add(false)} create={create} nextProfile={nextProfile} />
      )}
      {state.notice && (
        <div className="es-feedback" role="status">
          {tr(state.notice)}
        </div>
      )}
      <div className="es-grid">
        {rows.map((s) => {
          const cached = frames[s.key],
            f =
              !error &&
              s.key === selected &&
              still &&
              (!s.agent || !cached || cached.stamp < still.stamp)
                ? still
                : cached,
            kind = s.agent ? 'agent' : s.delegated ? 'waiting' : 'private'
          return (
            <div className="es-tile" key={s.key}>
              <button
                className={'es-card ' + kind}
                data-space={s.key}
                title={title(s, tr) + ' · ' + s.profile}
                disabled={sending || !!error}
                aria-pressed={s.key === selected}
                onClick={() => open(s)}
              >
                <span className="es-shot">
                  {f?.image && (s.agent || (s.key === selected && still)) ? (
                    <img src={f.image} alt="" />
                  ) : (
                    <>
                      <Icon n={s.personal ? 'globe' : s.delegated ? 'hand' : 'tab'} size={24} />
                      <span>{s.title || tr('newTab')}</span>
                    </>
                  )}
                  {f?.tabs?.length > 0 && (
                    <span className="es-count">{tr('tabCount', f.tabs.length)}</span>
                  )}
                  {cached?.stale || f?.fault === 'busy' ? (
                    <small>{tr(f?.image ? 'stalePreview' : 'busy')}</small>
                  ) : (
                    f?.kind === 'paper' && <small>{tr('printPreview')}</small>
                  )}
                </span>
                <span className="es-name">
                  <small>
                    {s.agent ? tr('running') : s.delegated ? tr('needsAction') : tr('personal')}
                  </small>
                  <strong>{spaceTitle(s, tr)}</strong>
                  <span>{s.profile}</span>
                </span>
              </button>
              {s.canEnd && (
                <button
                  className="es-end"
                  title={tr('closeSpace')}
                  aria-label={tr('closeNamedSpace', spaceTitle(s, tr))}
                  disabled={sending || !!error}
                  onClick={() => store.act('/close', s)}
                >
                  <Icon n="close" size={15} />
                </button>
              )}
            </div>
          )
        })}
        {modern && !error && (
          <div className="es-tile">
            <button
              className="es-card es-add"
              disabled={sending || !nextProfile}
              title={tr('newSpace')}
              aria-label={tr('newSpace')}
              onClick={() => create(nextProfile)}
            >
              <span className="es-shot">
                <Icon n="plus" size={44} />
              </span>
            </button>
            <Profiles
              items={available}
              value={nextProfile}
              change={(id) => choose({ filter, id })}
              label={tr('newProfile')}
              disabled={sending}
              required
            />
            <button
              className="es-options"
              title={tr('newOptions')}
              aria-label={tr('newOptions')}
              aria-expanded={adding}
              disabled={sending}
              onClick={() => {
                add(!adding)
                list.current?.scrollTo({ top: 0 })
              }}
            >
              <Icon n="more" size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function destination(value) {
  if (/^https?:\/\//i.test(value)) return value
  if (/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?([/?#]|$)/i.test(value)) return 'http://' + value
  if (/^[^\s/@:]+\.[^\s/@:]+(:\d+)?([/?#]|$)/.test(value)) return 'https://' + value
  if (/^[a-z][\w+.-]*:|^[\\/]|@/i.test(value)) return value
  return 'https://www.google.com/search?q=' + encodeURIComponent(value)
}
function viewportFor(stage) {
  if (!stage || stage.clientWidth < 120 || stage.clientHeight < 100) return undefined
  const scale = Math.min(1, 3840 / stage.clientWidth, 2400 / stage.clientHeight)
  return {
    width: Math.round(stage.clientWidth * scale),
    height: Math.round(stage.clientHeight * scale),
  }
}
function Viewer({ store, overview, grid, still, releaseStill }) {
  const tr = React.useContext(Translation)
  const state = useModel(store),
    { items, selected, loading, sending, error, notice, modern } = state
  const s = items.find((x) => x.key === selected),
    personal = s?.personal
  const [zoom, Z] = useState(false),
    [full, F] = useState(false),
    [transfer, hold] = useState(null),
    [paused, W] = useState(null)
  const [address, B] = useState(null)
  const stage = useRef(null),
    lastSize = useRef(null)
  const typing = useRef(null),
    composing = useRef(false),
    lastMove = useRef(0),
    newTabPending = useRef(false)
  const root = useRef(null),
    img = useRef(null),
    timer = useRef(null),
    wheel = useRef(0),
    strip = useRef(null),
    cast = useRef(null)
  const [stream, setStream] = useState(null),
    [shown, show] = useState(false),
    [issue, warn] = useState(''),
    [pending, working] = useState(false)
  const mode =
    shown && !grid && state.streaming && s && !error && paused !== selected
      ? s.agent
        ? 'view'
        : 'control'
      : null
  const f = mode && stream?.key === selected && stream.mode === mode ? stream.frame : null
  const changing = useRef(false)
  const handover =
    shown &&
    !grid &&
    !error &&
    !issue &&
    s &&
    transfer?.id === s.id &&
    transfer.profile === s.profileId &&
    (selected === transfer.key ||
      selected === transfer.next ||
      (changing.current && !transfer.next))
      ? transfer
      : null
  const preview =
    handover && !f?.image && !f?.fault && !f?.blank && (!f?.tab || f.tab === handover.frame?.tab)
      ? handover.frame
      : shown &&
          !error &&
          (grid || (mode && !f?.fault && !f?.image && (!f?.tab || f.tab === still?.tab)))
        ? still
        : null
  useEffect(() => {
    if (!grid && still && (f?.image || f?.fault || issue)) releaseStill(null)
  }, [grid, still, f?.tab, !!f?.image, f?.fault, issue])
  useEffect(() => {
    if (
      transfer &&
      (!handover || (transfer.next === selected && (f?.image || f?.fault || f?.blank)))
    )
      hold(null)
  }, [transfer, handover, selected, !!f?.image, f?.fault, f?.blank])
  const locked = !!error || sending || pending || !!handover || (loading && !mode)
  const control = mode === 'control' && !!f,
    interactive = control && f?.kind === 'screen' && !!f.image && !locked
  const tab = f?.tab || f?.blank,
    busy = !!f?.pending || sending || (!!mode && !f),
    tabs = f?.tabs || preview?.tabs || [],
    name = f?.title || s?.title || tr('newTab')
  async function remoteAct(op, args = {}) {
    const current = cast.current
    if (!current || selected !== store.get().selected) return
    const result = await current.input(op, { ...(tab ? { tab } : {}), ...args })
    if (op !== 'hover' && current === cast.current) warn(result.fault ? faultKey(result.fault) : '')
    return result
  }
  const read = () => {
    if (mode) return remoteAct('peek')
    warn('')
    W(null)
  }
  async function end() {
    const current = cast.current
    warn('')
    setStream(null)
    W(selected)
    B(null)
    working(true)
    try {
      const result = await current?.close()
      if (result?.fault) {
        warn(faultKey(result.fault, 'return_unknown'))
        return false
      }
      return true
    } finally {
      working(false)
    }
  }
  useEffect(() => {
    Z(false)
    W(null)
    warn('')
    B(null)
    wheel.current = 0
    clearTimeout(timer.current)
    timer.current = null
  }, [selected])
  useEffect(() => {
    if (grid || error) {
      B(null)
      setMenu(false)
      clearTimeout(timer.current)
      timer.current = null
      wheel.current = 0
      newTabPending.current = false
    }
  }, [grid, error])
  useEffect(() => {
    if (f?.blank && control) {
      newTabPending.current = false
      B({ value: '' })
    }
  }, [f?.blank, control])
  useEffect(() => {
    const on = () => F(document.fullscreenElement === root.current?.parentElement)
    on()
    document.addEventListener('fullscreenchange', on)
    return () => {
      document.removeEventListener('fullscreenchange', on)
      clearTimeout(timer.current)
      timer.current = null
    }
  }, [])
  useEffect(() => {
    strip.current
      ?.querySelector('button[aria-pressed=true]')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [tab])
  useEffect(() => {
    let visible = false
    function check() {
      const ok = visible && !document.hidden
      show(ok)
      if (!ok) {
        clearTimeout(timer.current)
        timer.current = null
        wheel.current = 0
        setStream(null)
        B(null)
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      check()
    })
    io.observe(root.current)
    document.addEventListener('visibilitychange', check)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  useEffect(() => {
    setStream(null)
    if (!mode) return
    warn('')
    let thumb = false
    lastSize.current = mode === 'control' && state.adaptive ? viewportFor(stage.current) : undefined
    const current = store.connect(
      s,
      mode,
      (frame) => {
        if (cast.current !== current) return
        setStream({ key: selected, mode, frame })
        if (thumb !== frame.tab && frame.image) {
          thumb = frame.tab
          store.thumbnail(s, frame)
        }
      },
      (fault) => {
        if (cast.current !== current) return
        W(selected)
        setStream(null)
        warn(faultKey(fault, 'api'))
      },
      lastSize.current,
    )
    cast.current = current
    return () => {
      cast.current = null
      current.close().then((r) => {
        if (r?.fault === 'return_unknown')
          host.notify({ kind: 'error', message: tr('return_unknown') })
      })
    }
  }, [selected, mode, store])
  useEffect(() => {
    if (!state.adaptive || !control || !tab || !stage.current) return
    const node = stage.current,
      current = cast.current
    let timer
    const observer = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(async () => {
        const v = viewportFor(node),
          prev = lastSize.current
        if (
          !v ||
          current !== cast.current ||
          (prev?.width === v.width && prev?.height === v.height)
        )
          return
        const result = await current.input('resize', { tab, viewport: v })
        if (current === cast.current && result?.ok) lastSize.current = v
      }, 100)
    })
    observer.observe(node)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [control, tab, state.adaptive])
  function toggle() {
    if (full) document.exitFullscreen()
    else
      root.current?.parentElement
        ?.requestFullscreen?.()
        .catch(() => host.notify({ kind: 'info', message: tr('fullscreenUnavailable') }))
  }
  async function finishSpace(onlyTab) {
    if (locked || !s || (mode && !(await end()))) return
    overview(null, false)
    await store.act('/close', s, { onlyTab })
  }
  async function transferControl() {
    if (locked || changing.current || !s || s.personal) return
    changing.current = true
    const action = s.agent ? 'handoff' : 'resume'
    const still = { id: s.id, profile: s.profileId, key: selected, frame: f }
    hold(still)
    try {
      if (mode && !(await end())) {
        hold(null)
        return
      }
      if (store.get().selected !== selected || document.hidden) {
        hold(null)
        return
      }
      const result = await store.act('/control', s, { action, confirmed: true })
      if (!result?.ok) {
        hold(null)
        warn(faultKey(result?.fault))
        return
      }
      const next = store.get().selected
      hold((prev) => (prev && next ? { ...prev, next } : null))
      W(null)
    } finally {
      changing.current = false
    }
  }
  const canClose = (t) =>
    control &&
    !s.pinned &&
    (state.adaptive ? t.canClose : t.tab === tab && t.closable && tabs.length > 1)
  function closeTab(t) {
    if (!t || !canClose(t) || locked) return
    setMenu(false)
    if (tabs.length === 1 && s.personal && state.nativeClose && s.canEnd) return finishSpace(t.tab)
    if (t.tab === tab) B(null)
    remoteAct('closeTab', { tab: t.tab, ...(state.adaptive ? { confirmClose: true } : {}) })
  }
  function switchTab(t) {
    if (!control || locked || f.pending) return
    newTabPending.current = false
    if (t.tab === tab) return
    B(null)
    remoteAct('switch', { tab: t.tab })
  }
  function editAddress() {
    if (control && tab && !locked) B({ value: f.address || '' })
  }
  async function newTab() {
    if (!control || !tab || newTabPending.current || locked) return
    newTabPending.current = true
    const result = await remoteAct('newBlank')
    if (!result?.ok) newTabPending.current = false
  }
  function keys(e) {
    if (e.isComposing || e.nativeEvent.isComposing || composing.current) return
    if (e.key === 'Escape' && (address || menu || zoom)) {
      if (address) B(null)
      else if (menu) setMenu(false)
      else Z(false)
      return
    }
    if (e.altKey) return
    const mod = e.ctrlKey || e.metaKey
    if (mod && !e.shiftKey && e.key.toLowerCase() === 'w' && control) {
      e.preventDefault()
      e.stopPropagation()
      closeTab(tabs.find((t) => t.tab === tab))
      return
    }
    if (control && mod && e.key === 'Tab' && tabs.length) {
      e.preventDefault()
      e.stopPropagation()
      switchTab(
        tabs[
          (tabs.findIndex((t) => t.tab === tab) + (e.shiftKey ? -1 : 1) + tabs.length) % tabs.length
        ],
      )
      return
    }
    if (control && mod && ['l', 't'].includes(e.key.toLowerCase())) {
      e.preventDefault()
      e.stopPropagation()
      if (e.key.toLowerCase() === 'l') editAddress()
      else newTab()
      return
    }
    if (!interactive || e.target !== typing.current) return
    e.stopPropagation()
    let button = e.key
    if (mod) {
      if (!['a', 'y', 'z'].includes(e.key.toLowerCase())) return
      button = 'Control+' + e.key.toLowerCase()
    } else if (button === 'Tab' && e.shiftKey) button = 'Shift+Tab'
    else if (
      ![
        'Enter',
        'Tab',
        'Escape',
        'ArrowDown',
        'ArrowUp',
        'ArrowRight',
        'ArrowLeft',
        'Backspace',
        'Delete',
        'Home',
        'End',
      ].includes(button)
    )
      return
    e.preventDefault()
    remoteAct('key', { button })
  }
  function commitText(el) {
    const value = el.value
    el.value = ''
    if (!value || !interactive) return
    if (value.length > 1500) {
      warn('pasteLimit')
      return
    }
    remoteAct('type', { text: value })
  }
  function hover(e) {
    if (
      !interactive ||
      e.buttons ||
      e.pointerType !== 'mouse' ||
      performance.now() - lastMove.current < 65
    )
      return
    const p = position(e)
    if (p) {
      lastMove.current = performance.now()
      remoteAct('hover', p)
    }
  }
  function position(e) {
    const image = img.current,
      r = image.getBoundingClientRect(),
      scale = Math.min(r.width / image.naturalWidth, r.height / image.naturalHeight)
    const w = image.naturalWidth * scale,
      h = image.naturalHeight * scale
    const x = (e.clientX - r.left - (r.width - w) / 2) / w,
      y = (e.clientY - r.top - (r.height - h) / 2) / h
    return x >= 0 && y >= 0 && x < 1 && y < 1 ? { x, y } : null
  }
  function click(e) {
    if (!interactive) return
    const point = position(e)
    if (point) {
      const el = typing.current
      if (el) {
        const box = el.parentElement.getBoundingClientRect()
        el.style.left = e.clientX - box.left + 'px'
        el.style.top = e.clientY - box.top + 'px'
        el.focus({ preventScroll: true })
      }
      remoteAct('click', point)
    }
  }
  function scroll(e) {
    if (!interactive || e.ctrlKey || zoom) return
    const point = position(e)
    if (!point) return
    const session = cast.current
    wheel.current = Math.max(
      -2500,
      Math.min(2500, wheel.current + Math.round(e.deltaY * (e.deltaMode === 1 ? 18 : 1))),
    )
    if (timer.current) return
    timer.current = setTimeout(() => {
      timer.current = null
      const delta = wheel.current
      wheel.current = 0
      if (delta && cast.current === session && store.get().selected === s.key)
        remoteAct('wheel', { ...point, delta })
    }, 32)
  }
  async function go(e) {
    e.preventDefault()
    if (!control || locked || !address?.value.trim()) return
    const dest = address.value.trim()
    const r = await remoteAct('goto', { address: destination(dest) })
    if (r?.ok) B(null)
  }
  const [positionBar, moveBar] = useState(null)
  const drag = useRef(null)
  function grab(e) {
    const box = e.currentTarget.closest('footer').getBoundingClientRect()
    drag.current = { x: e.clientX - box.left, y: e.clientY - box.top }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e) {
    if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    const b = root.current.getBoundingClientRect()
    const left = Math.max(
      8,
      Math.min(b.width - bar.current.offsetWidth - 8, e.clientX - b.left - drag.current.x),
    )
    const top = Math.max(
      8,
      Math.min(b.height - bar.current.offsetHeight - 8, e.clientY - b.top - drag.current.y),
    )
    moveBar({ left, top })
  }
  const bar = useRef(null)
  useEffect(() => {
    if (!bar.current) return
    const observer = new ResizeObserver(() =>
      moveBar((p) => {
        if (!p || !bar.current) return p
        const left = Math.max(
          8,
          Math.min(root.current.clientWidth - bar.current.offsetWidth - 8, p.left),
        )
        const top = Math.max(
          8,
          Math.min(root.current.clientHeight - bar.current.offsetHeight - 8, p.top),
        )
        return left === p.left && top === p.top ? p : { left, top }
      }),
    )
    observer.observe(root.current)
    observer.observe(bar.current)
    return () => observer.disconnect()
  }, [selected, personal])
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    setMenu(false)
  }, [selected, mode])
  const showSpaces = () => overview(f?.image || f?.blank ? f : preview)
  const tabTitle = (t) => (t.host ? t.title || t.host : tr('newTab'))
  return (
    <article
      className={
        'es-view' +
        ((mode || handover) && !personal && s ? (s.agent ? ' es-running' : ' es-delegated') : '')
      }
      inert={grid}
      tabIndex={-1}
      onKeyDown={keys}
      ref={root}
      onPointerDown={(e) => {
        if (!e.target.closest('.es-tabmenu')) setMenu(false)
      }}
    >
      <div className="es-aura" aria-hidden="true" />
      <div className="es-top">
        <div className="es-tabmenu">
          <Btn
            n="down"
            label={tr('tabList')}
            run={() => setMenu(!menu)}
            disabled={!f || !tabs.length}
          />
          {menu && (
            <div className="es-list">
              {mode === 'view' && <small>{tr('watchTabs')}</small>}
              {tabs.map((t) => (
                <button
                  key={t.tab}
                  disabled={!control || locked || !!f?.pending}
                  title={t.host || tabTitle(t)}
                  aria-pressed={t.tab === (tab || preview?.tab || preview?.blank)}
                  onClick={() => {
                    setMenu(false)
                    switchTab(t)
                  }}
                >
                  <Icon n={t.tab === (tab || preview?.tab || preview?.blank) ? 'check' : 'globe'} />
                  <span>{tabTitle(t)}</span>
                  {mode === 'view' && t.host && <small>{t.host}</small>}
                </button>
              ))}
            </div>
          )}
        </div>
        <nav ref={strip} aria-label={tr('tabs')}>
          {tabs.length ? (
            tabs.map((t) => (
              <div
                className={
                  'es-tab' + (t.tab === (tab || preview?.tab || preview?.blank) ? ' current' : '')
                }
                key={t.tab}
                onMouseDown={(e) => {
                  if (e.button === 1) e.preventDefault()
                }}
                onAuxClick={(e) => {
                  if (e.button === 1) {
                    e.preventDefault()
                    closeTab(t)
                  }
                }}
              >
                <button
                  disabled={!control || locked || !!f?.pending}
                  aria-pressed={t.tab === (tab || preview?.tab || preview?.blank)}
                  title={mode === 'view' ? `${tabTitle(t)} · ${tr('watchTabs')}` : tabTitle(t)}
                  onClick={() => switchTab(t)}
                >
                  <Icon n="globe" size={14} />
                  <span>{tabTitle(t)}</span>
                </button>
                {canClose(t) && (
                  <Btn
                    n="close"
                    label={t.tab === tab ? tr('closeCurrentTab') : tr('closeNamedTab', tabTitle(t))}
                    run={() => closeTab(t)}
                    disabled={locked}
                  />
                )}
              </div>
            ))
          ) : (
            <span className="es-tab current">
              <Icon n="globe" size={14} />
              <span>{s ? name : 'Ego Lite'}</span>
            </span>
          )}
          {control && tab && <Btn n="plus" label={tr('openTab')} run={newTab} disabled={locked} />}
        </nav>
        <div className="es-fixes">
          <SpaceButton items={visible(state)} label={tr('switchSpaces')} run={showSpaces} />
          {document.fullscreenEnabled && (
            <Btn
              n={full ? 'reduce' : 'expand'}
              label={full ? tr('exitFullscreen') : tr('fullscreen')}
              run={toggle}
            />
          )}
        </div>
      </div>
      {s && (
        <div className="es-address">
          <Btn
            n="prev"
            label={tr('back')}
            run={() => remoteAct('back')}
            disabled={!control || !tab || locked}
          />
          <Btn
            n="next"
            label={tr('forward')}
            run={() => remoteAct('forward')}
            disabled={!control || !tab || locked}
          />
          <Btn
            n="reload"
            label={control ? tr('reload') : mode ? tr('reconnect') : tr('startLive')}
            spin={busy}
            disabled={locked || busy || !state.streaming}
            run={control ? () => remoteAct('reload') : read}
          />
          {address && control ? (
            <form className="es-url" onSubmit={go}>
              <Icon n="globe" size={14} />
              <input
                onFocus={(e) => e.target.select()}
                autoComplete="off"
                spellCheck={false}
                value={address.value}
                onChange={(e) => B({ ...address, value: e.target.value })}
                aria-label={tr('webAddress')}
                placeholder={tr('search')}
                maxLength={2048}
                autoFocus
              />
              <Btn n="close" label={tr('cancelEntry')} run={() => B(null)} />
              <button aria-label={tr('go')} disabled={locked}>
                <Icon n="arrow" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="es-url"
              title={control ? tr('enterAddress') : f?.host || name}
              disabled={!control || !tab || locked}
              onClick={editAddress}
            >
              <Icon n={f?.host ? 'globe' : 'tab'} size={14} />
              <span>
                {f?.address ||
                  f?.host ||
                  preview?.address ||
                  preview?.host ||
                  (control && tab
                    ? tr('enterAddress')
                    : s.delegated
                      ? tr('youControl')
                      : personal
                        ? tr('personalSpace')
                        : busy
                          ? tr('gettingFrame')
                          : tr('waitingPage'))}
              </span>
            </button>
          )}
          {f?.image && (
            <Btn
              n={zoom ? 'reduce' : 'zoom'}
              label={zoom ? tr('fit') : tr('actualSize')}
              run={() => Z(!zoom)}
            />
          )}
          {mode && <Btn n="pause" label={tr('stopLive')} run={end} />}
          <button
            className="es-avatar"
            onClick={showSpaces}
            title={s.profile}
            aria-label={tr('switchProfile')}
          >
            {s.profile?.[0] || tr('avatar')}
          </button>
        </div>
      )}
      <div className="es-stage" ref={stage}>
        {!s ? (
          <Empty>
            {error || notice
              ? tr(error || notice)
              : !state.ready
                ? tr('loading')
                : tr('chooseSpace')}
          </Empty>
        ) : !state.streaming ? (
          <Empty>{tr('outdated')}</Empty>
        ) : f?.image || preview?.image ? (
          <div
            className={'es-canvas' + (zoom ? ' zoom' : '') + (control ? ' controlling' : '')}
            aria-busy={busy}
          >
            <img
              ref={img}
              onLoad={(e) => {
                if (f?.image) {
                  const timing = cast.current?.painted()
                  if (timing) root.current?.setAttribute('data-first-frame-ms', timing)
                }
              }}
              src={f?.image || preview.image}
              draggable={false}
              alt={name}
              tabIndex={control ? 0 : -1}
              onDoubleClick={() => {
                if (!control) Z(!zoom)
              }}
              onPointerMove={hover}
              onClick={click}
              onWheel={scroll}
            />
            {interactive && (
              <textarea
                className="es-ime"
                ref={typing}
                aria-label={tr('pageInput')}
                autoComplete="off"
                spellCheck={false}
                tabIndex={-1}
                onCompositionStart={() => {
                  composing.current = true
                }}
                onCompositionEnd={(e) => {
                  composing.current = false
                  commitText(e.currentTarget)
                }}
                onInput={(e) => {
                  if (!composing.current && !e.nativeEvent.isComposing) commitText(e.currentTarget)
                }}
                onBlur={(e) => {
                  composing.current = false
                  e.currentTarget.value = ''
                }}
              />
            )}
          </div>
        ) : preview?.blank && !f ? (
          <Empty icon="tab">{tr('newTab')}</Empty>
        ) : mode ? (
          <Empty
            icon="tab"
            action={
              f?.blank && control ? (
                <button className="es-primary" onClick={editAddress}>
                  {tr('enterAddress')}
                </button>
              ) : null
            }
          >
            {busy
              ? f?.pending
                ? tr('waitingFrame')
                : tr('connecting')
              : tabs.length
                ? f?.blank
                  ? tr('newTab')
                  : tr('selectTab')
                : f?.blank
                  ? control
                    ? tr('openPage')
                    : tr('takeOverTab')
                  : tr('no_page')}
          </Empty>
        ) : (
          <Empty
            icon="tab"
            action={
              <button className="es-secondary" disabled={locked} onClick={read}>
                {tr('connectLive')}
              </button>
            }
          >
            {issue ? tr('stopped') : tr('paused')}
          </Empty>
        )}
      </div>
      {s && (!personal || error || issue || notice) && (
        <footer
          ref={bar}
          style={positionBar ? { ...positionBar, transform: 'none', bottom: 'auto' } : undefined}
        >
          {(issue || notice || error) && (
            <small role="status">{tr(error || issue || notice)}</small>
          )}
          <div className="es-actions">
            {!personal && (
              <div
                className="es-task"
                title={tr('drag')}
                onPointerDown={grab}
                onPointerMove={move}
                onLostPointerCapture={() => {
                  drag.current = null
                }}
                onDoubleClick={() => moveBar(null)}
              >
                <Icon n={s.agent ? 'pointer' : 'hand'} size={20} />
                <span>
                  <strong>{spaceTitle(s, tr)}</strong>
                  <small>
                    {handover && !f?.image
                      ? tr('transferring')
                      : mode
                        ? s.agent
                          ? tr('aiControl')
                          : tr('youControl')
                        : s.agent
                          ? tr('paused')
                          : tr('waitingForYou')}
                  </small>
                </span>
              </div>
            )}
            {!personal && (
              <button
                className="es-hand"
                disabled={locked || !modern || (!!mode && !f)}
                onClick={transferControl}
              >
                {s.agent ? tr('takeOver') : tr('returnToAI')}
              </button>
            )}
            {s.agent && modern && !s.pinned && (
              <button className="es-terminate" disabled={locked} onClick={() => finishSpace()}>
                {tr('endTask')}
              </button>
            )}
          </div>
        </footer>
      )}
    </article>
  )
}
const scope = () => JSON.stringify([host.state.connectionId.get(), host.state.profile.get()])
function Page({ store }) {
  const state = useModel(store),
    rows = visible(state)
  const [grid, setGrid] = useState(false)
  const [snapshot, save] = useState(null)
  const still = !state.error && snapshot?.key === state.selected ? snapshot?.frame : null
  const browsing = grid || (!state.selected && state.ready && !rows.length)
  useEffect(() => {
    store.overview(browsing)
  }, [browsing, store])
  const last = useRef(false),
    motion = useRef(null),
    origin = useRef(null)
  useEffect(() => {
    const clear = () => {
      if (document.hidden) save(null)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) save(null)
    })
    observer.observe(root.current)
    document.addEventListener('visibilitychange', clear)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', clear)
    }
  }, [])
  React.useLayoutEffect(() => {
    const page = root.current,
      view = page.querySelector('.es-view')
    if (last.current === browsing) return
    last.current = browsing
    const prev = motion.current
    const from = prev && prev.playState === 'running' ? getComputedStyle(view).transform : null
    prev?.cancel()
    motion.current = null
    const card = page.querySelector('.es-card[aria-pressed=true] .es-shot')
    if (browsing && card) card.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    const box = browsing ? card?.getBoundingClientRect() : origin.current
    const full = view.getBoundingClientRect()
    if (
      !box ||
      !full.width ||
      !box.width ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !view.animate
    )
      return
    const small = `translate(${box.left - full.left}px,${box.top - full.top}px) scale(${box.width / full.width},${box.height / full.height})`
    const start = from || (browsing ? 'none' : small),
      end = browsing ? small : 'none'
    const animation = view.animate(
      [
        { transform: start, visibility: 'visible' },
        { transform: end, visibility: 'visible' },
      ],
      { duration: from ? 165 : 285, easing: 'cubic-bezier(.24,.66,.26,1)' },
    )
    motion.current = animation
    animation.onfinish = () => {
      if (motion.current === animation) motion.current = null
    }
  }, [browsing])
  const root = useRef(null)
  const show = (frame, refresh = true) => {
    save(frame ? { key: state.selected, frame } : null)
    setGrid(true)
    if (refresh) store.refresh()
  }
  function open(s) {
    origin.current = root.current
      .querySelector(`[data-space="${s.key}"] .es-shot`)
      ?.getBoundingClientRect()
    if (s.key !== state.selected) save(null)
    store.select(s)
    setGrid(false)
  }
  function dismiss() {
    const target = state.items.find((s) => s.key === state.selected)
    if (target) open(target)
    else setGrid(false)
  }
  useEffect(() => {
    if (state.selected && !state.error) {
      try {
        sessionStorage.setItem(store.selectionKey, state.selected)
      } catch {}
    } else save(null)
  }, [state.selected, state.error])
  useEffect(() => {
    if (!grid && !state.selected && rows.length && !state.error && !state.sending) {
      let recent
      try {
        recent = sessionStorage.getItem(store.selectionKey)
      } catch {}
      store.select(rows.find((s) => s.key === recent) || rows.find((s) => s.personal) || rows[0])
    }
  }, [grid, state.selected, state.items, state.filter, state.error, state.sending])
  useEffect(() => {
    function shortcut(e) {
      if (
        !root.current?.getClientRects().length ||
        e.defaultPrevented ||
        e.isComposing ||
        state.sending
      )
        return
      if (e.altKey && e.code === 'KeyS') {
        e.preventDefault()
        if (!grid) root.current.querySelector('.es-view .es-spaces')?.click()
        else if (rows.length)
          open(rows[(rows.findIndex((s) => s.key === state.selected) + 1) % rows.length])
      } else if (grid && state.selected && e.key === 'Escape' && !e.target.closest('form,dialog'))
        dismiss()
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [grid, state.selected, state.items, state.filter, state.sending])
  return (
    <div className={'es-page' + (browsing ? ' es-browsing' : '')} ref={root}>
      {browsing && <Overview store={store} open={open} dismiss={dismiss} still={still} />}
      <Viewer store={store} overview={show} grid={browsing} still={still} releaseStill={save} />
    </div>
  )
}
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
            <style>{style}</style>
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
          if (shown && !document.hidden) store.refresh()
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
          <Page store={store} />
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
            s.refresh()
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
