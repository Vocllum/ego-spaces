import { connectLive, waitForRelease } from './live.js'
import { faultKey } from './i18n.js'

const setupFaults = new Set([
  'offline',
  'missing_cli',
  'profile_disabled',
  'worker',
  'incompatible',
  'elevated',
  'unsupported',
])
const ref = (s) => ({ id: s.id, key: s.key })
const itemsFor = (items, filter) => items.filter((s) => !filter || s.profileId === filter)
export const visible = (state) => itemsFor(state.items, state.filter)
export const previewFor = (state, s) => s.agent ? state.frames[s.key] : state.previews[s.key]
const sort = (s) => (s.agent ? 0 : s.delegated ? 1 : 2)
const empty = () => ({
  items: [],
  profiles: [],
  frames: {},
  previews: {},
  selected: null,
  filter: '',
  error: '',
  loading: false,
  ready: false,
  modern: false,
  streaming: false,
  sending: false,
  notice: '',
  unclosed: null,
})
export function createStore(ctx, valid) {
  let state = empty(),
    live = true,
    queued = false,
    overview = false,
    epoch = 0,
    queue = [],
    running = 0,
    lastSync = -Infinity,
    closeTimer,
    refreshTimer
  const lifetime = new AbortController()
  const jobs = new Map(),
    listeners = new Set()
  const active = () => live && valid()
  function set(change) {
    if (active()) {
      state = { ...state, ...change }
      for (const f of listeners) f()
    }
  }
  const call = (path, body) => {
    if (!active()) throw Error('disconnected')
    return ctx.rest(path, {
      timeoutMs: 33000,
      ...(body ? { method: 'POST', body } : {}),
    })
  }
  function cancel() {
    epoch++
    queue = []
    jobs.clear()
    clearTimeout(refreshTimer)
  }
  function drain() {
    while (active() && running < 1 && queue.length) {
      const job = queue.shift()
      if (jobs.get(job.key) !== job) continue
      running++
      job.run().finally(() => {
        running--
        if (jobs.get(job.key) === job) jobs.delete(job.key)
        drain()
      })
    }
  }
  function frame(s, big, tab, force = false) {
    if (
      !active() ||
      !s?.agent ||
      state.sending ||
      state.error ||
      !state.items.some((x) => x.key === s.key && x.agent)
    )
      return
    const key = s.key,
      old = state.frames[key],
      prior = jobs.get(key)
    if (prior && prior.tab === tab) {
      prior.big ||= big
      return
    }
    if (
      !force &&
      !prior &&
      old?.image &&
      !old.fault &&
      !old.stale &&
      (!big || old.big) &&
      (!tab || old.tab === tab)
    )
      return
    if (prior && prior.tab && force && !tab) return
    const job = {
      key,
      big,
      tab,
      async run() {
        const stillValid = () =>
          active() && jobs.get(key) === job && state.items.some((v) => v.key === key && v.agent)
        let out
        for (let attempt = 0; attempt < 2; attempt++) {
          if (!stillValid()) return
          try {
            out = await call('/frame', {
              ...ref(s),
              size: job.big ? 'large' : 'small',
              ...(tab ? { tab } : {}),
            })
          } catch {
            out = { fault: 'api' }
          }
          if (!stillValid()) return
          if (attempt || tab || !['busy'].includes(out?.fault)) break
          await new Promise((resolve) => setTimeout(resolve, 420))
        }
        if (!stillValid()) return
        const stale =
          old?.image &&
          (out?.fault === 'busy' || (out?.fault === 'no_frame' && old.tab && old.tab === out.tab))
        if (stale)
          set({ frames: { ...state.frames, [key]: { ...old, pending: false, stale: true } } })
        else
          set({
            frames: {
              ...state.frames,
              [key]: { ...out, big: job.big, requested: tab, stamp: Date.now() },
            },
          })
      },
    }
    jobs.set(key, job)
    const keep = !tab || old?.tab === tab
    set({
      frames: {
        ...state.frames,
        [key]: {
          ...(keep ? old : { tabs: old?.tabs }),
          pending: true,
          requested: tab,
          fault: null,
        },
      },
    })
    if (big) queue.unshift(job)
    else queue.push(job)
    drain()
  }
  function draw(force = false) {
    if (state.streaming && !overview) return
    const items = visible(state),
      selected = items.find((s) => s.key === state.selected)
    if (selected && !state.streaming) frame(selected, true, undefined, true)
    for (const s of items) if (s !== selected || overview) frame(s, false, undefined, force)
  }
  async function refresh(force = false, attempt = 0) {
    clearTimeout(refreshTimer)
    if (!active()) return
    if (state.loading || state.sending) {
      queued = true
      return
    }
    const start = epoch,
      requested = performance.now()
    lastSync = requested
    set({ loading: true })
    try {
      let r
      try {
        r = await call('/spaces')
      } catch {
        r = { fault: 'api' }
      }
      if (!active() || start !== epoch) return
      if (!Array.isArray(r?.spaces)) {
        const fault = faultKey(r?.fault, 'api')
        const delay = [400, 900, 1800, 3600][attempt]
        if ((fault === 'busy' || fault === 'api' || fault === 'changed') && delay) {
          refreshTimer = setTimeout(() => refresh(force, attempt + 1), delay)
          return
        }
        cancel()
        if (setupFaults.has(fault)) set({ ...empty(), ready: true, error: fault })
        else {
          suspend()
          set({ ready: true, frames: {}, previews: {}, error: fault })
        }
        return
      }
      const items = r.spaces.sort((a, b) => sort(a) - sort(b)),
        frames = {},
        previews = {}
      let selected = null
      for (const s of items) {
        const prev = state.items.find((x) => x.key === s.key)
        if (
          !prev || prev.agent !== s.agent || prev.delegated !== s.delegated ||
          prev.profileId !== s.profileId || prev.id !== s.id
        ) {
          jobs.delete(s.key)
          continue
        }
        if (s.key === state.selected) selected = s.key
        const preview = state.previews[s.key]
        if (
          preview && !s.agent && (s.personal || s.delegated) &&
          preview.profileId === s.profileId && preview.delegated === s.delegated &&
          (preview.listTitle === s.title || preview.liveTitle === s.title)
        ) previews[s.key] = preview
        const f = state.frames[s.key]
        if (s.agent && prev.title !== s.title) jobs.delete(s.key)
        else if (f && (s.agent || ((s.personal || s.delegated) && f.returned))) frames[s.key] = f
      }
      for (const key of jobs.keys())
        if (!items.some((s) => s.key === key && s.agent)) jobs.delete(key)
      const profiles = r.profiles || []
      for (const s of items)
        if (s.profileId && !profiles.some((p) => p.id === s.profileId))
          profiles.push({ id: s.profileId, name: s.profile, missing: true })
      const filter = profiles.some((p) => p.id === state.filter) ? state.filter : ''
      set({
        items,
        frames,
        previews,
        profiles,
        selected,
        filter,
        ready: true,
        error: '',
        listing: Math.round(performance.now() - requested),
        adaptive: r.version >= 6,
        nativeClose: r.version >= 7,
        modern: r.version >= 3,
        streaming: r.version >= 4,
      })
      draw(force)
      return items
    } finally {
      if (active()) {
        set({ loading: false })
        if (queued && !state.sending) {
          queued = false
          refresh(overview)
        }
      }
    }
  }
  function clearPrivate() {
    return Object.fromEntries(Object.entries(state.frames).filter(([, f]) => !f.returned))
  }
  function suspend() {
    const selected = state.items.some((s) => s.key === state.selected && s.agent) ? state.selected : null
    if (selected !== state.selected || Object.keys(state.previews).length)
      set({ selected, previews: {} })
  }
  function select(s) {
    if (state.sending || state.error || !state.items.some((x) => x.key === s.key)) return
    set({
      selected: s.key,
      filter: state.filter && state.filter !== s.profileId ? '' : state.filter,
      frames: s.key === state.selected ? state.frames : clearPrivate(),
      notice: '',
    })
    if (!state.streaming) frame(s, true)
  }
  async function act(path, s, params = {}) {
    if (
      state.sending ||
      state.error ||
      !active() ||
      (s && !state.items.some((x) => x.key === s.key))
    )
      return { fault: 'busy' }
    cancel()
    const frames = clearPrivate()
    if (s) delete frames[s.key]
    const previews = { ...state.previews }
    if (s) delete previews[s.key]
    clearTimeout(closeTimer)
    set({ sending: true, loading: false, notice: '', unclosed: null, frames, previews })
    let r
    try {
      await waitForRelease()
      if (path === '/close') {
        const check = await call('/review', ref(s))
        r =
          params.onlyTab && check?.review && params.onlyTab !== check.onlyTab
            ? { fault: 'changed' }
            : check?.review
              ? await call('/close', { ...ref(s), review: check.review, confirmed: true })
              : check || { fault: 'unknown' }
      } else r = await call(path, { ...(s ? ref(s) : {}), ...params })
    } catch {
      r = { fault: 'unknown' }
    }
    if (!active()) return { fault: 'changed' }
    const target = r?.space
    if (
      path === '/control' &&
      r?.ok &&
      s &&
      target?.id === s.id &&
      target.profileId === s.profileId &&
      target.key &&
      !target.personal &&
      target.agent === (params.action === 'resume') &&
      target.delegated === (params.action === 'handoff')
    ) {
      const items = state.items
        .map((x) => (x.key === s.key ? target : x))
        .sort((a, b) => sort(a) - sort(b))
      const selected = state.selected === s.key ? target.key : state.selected
      queued = false
      set({ items, selected, sending: false, notice: '' })
      if (!state.streaming) frame(target, true)
      return r
    }
    // A space can still appear in the first listing after the last tab closes.
    // Recheck membership once. Never repeat the close or infer which tabs remain.
    const verifyClose = path === '/close' && r?.fault === 'retained'
    if (verifyClose) await new Promise(resolve => setTimeout(resolve, 300))
    if (!active()) return { fault: 'changed' }
    set({ sending: false, notice: r?.fault && !verifyClose ? faultKey(r.fault) : '' })
    queued = false
    const listed = await refresh()
    if (verifyClose && listed && active()) {
      if (!listed.some(row => row.id === s.id && row.key === s.key)) return r
      set({ unclosed: s.key })
      closeTimer = setTimeout(() => set({ unclosed: null }), 4000)
    }
    if (!active()) return { fault: 'changed' }
    if (r?.ok && (path === '/create' || path === '/control')) {
      const target = state.items.find((x) => x.id === (r.id ?? s?.id))
      if (target) {
        set({
          selected: target.key,
          filter: state.filter && target.profileId !== state.filter ? '' : state.filter,
        })
        if (!state.streaming) frame(target, true)
      }
    }
    return r
  }
  return {
    get: () => state,
    subscribe: (f) => {
      listeners.add(f)
      return () => listeners.delete(f)
    },
    refresh,
    reload: () => refresh(true),
    sync: () => refresh(overview),
    // The switcher needs counts during a live session, never a new selection or a frame.
    async readSpaceStatus() {
      if (!active() || overview || !state.selected || state.loading || state.sending) return
      const { items, filter, selected } = state
      const start = epoch
      let reply
      try { reply = await call('/spaces') } catch { return }
      if (!active() || start !== epoch || overview || state.sending || state.items !== items ||
          state.selected !== selected || state.filter !== filter || !Array.isArray(reply?.spaces)) return
      return itemsFor(reply.spaces, filter).map(({ agent, delegated }) => ({ agent, delegated }))
    },
    revisit() {
      if (overview && !state.loading && !state.sending && !jobs.size &&
          (!state.error || ['offline', 'api', 'busy'].includes(state.error)) &&
          performance.now() - lastSync > 2000)
        refresh(true)
    },
    overview(value) {
      overview = value
      if (value) draw()
      else {
        queue = []
        jobs.clear()
      }
    },
    select,
    restore(key) {
      const watched = visible(state).find((s) => s.agent && s.key === key)
      if (watched) select(watched)
    },
    suspend,
    act,
    frame,
    filter: (id) => {
      if (!state.sending) {
        cancel()
        set({ filter: id, frames: {}, previews: {}, loading: false, notice: '' })
        draw()
      }
    },
    connect: (s, mode, update, fail, viewport) =>
      connectLive(
        ctx,
        valid,
        s,
        mode,
        update,
        fail,
        state.listing,
        state.adaptive ? viewport : undefined,
        lifetime.signal,
      ),
    // Visited thumbnails are display-only and never trigger a capture.
    rememberPreview(key, image, title, count) {
      const s = state.items.find(item => item.key === key)
      if (!s || key !== state.selected || s.agent || !(s.personal || s.delegated) || state.error) return
      const previews = { ...state.previews }
      delete previews[key]
      if (image) {
        const keys = Object.keys(previews)
        if (keys.length >= 16) delete previews[keys[0]]
        // A responsive page may revert to its native title as control ends.
        previews[key] = {
          image, count, listTitle: s.title, liveTitle: title?.slice(0, 130),
          profileId: s.profileId, delegated: s.delegated,
        }
      }
      set({ previews })
    },
    clearPreviews() {
      if (Object.keys(state.previews).length) set({ previews: {} })
    },
    thumbnail(s, frame) {
      if (s.agent && state.selected === s.key && frame.image)
        set({ frames: { ...state.frames, [s.key]: { ...frame, big: true } } })
    },
    forget: () => {
      if (!state.sending) set({ frames: clearPrivate(), previews: {}, notice: '' })
    },
    clear: () => set({ selected: null, frames: clearPrivate(), previews: {}, notice: '' }),
    dispose() {
      live = false
      clearTimeout(closeTimer)
      lifetime.abort()
      cancel()
      listeners.clear()
      state = empty()
    },
  }
}