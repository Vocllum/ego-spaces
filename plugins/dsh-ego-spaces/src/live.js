// Keep one viewer per Space. Another Space may already be visible in a different panel.
const owners = new Map(), releases = new Map()
export const waitForRelease = () => Promise.all([...releases.values()])
export function connectLive(ctx, valid, space, mode, update, fail, listing = 0, viewport, signal) {
  const requested = performance.now()
  let sent,
    opened,
    received,
    reported = false
  let ended = false,
    session,
    dispose,
    fallback,
    cancelRetry,
    timer,
    ack = 0,
    lastPush = 0,
    polling = false,
    stopPromise
  const post = (action, body = {}) =>
    ctx.rest('/live/' + action, {
      method: 'POST',
      timeoutMs: action === 'stop' ? 16000 : 12000,
      body: { session, ...body },
    })
  const active = () => !ended && valid()
  function close() {
    if (stopPromise) return stopPromise
    ended = true
    signal?.removeEventListener('abort', close)
    clearInterval(timer)
    clearTimeout(fallback)
    cancelRetry?.()
    dispose?.()
    stopPromise = opening.then(async () => {
      if (!session) return {}
      if (valid()) {
        try {
          const result = await post('stop')
          if (result?.ended === true && result.returned === true) return { ended: true, returned: true }
        } catch {}
      }
      return { fault: mode === 'control' ? 'return_unknown' : 'api' }
    })
    if (owners.get(space.key) === close) {
      owners.delete(space.key)
      releases.set(space.key, stopPromise)
      stopPromise.then(() => {
        if (releases.get(space.key) === stopPromise) releases.delete(space.key)
      })
    }
    return stopPromise
  }
  function lost(fault) {
    if (active()) {
      close()
      fail(mode === 'view' && fault === 'return_unknown' ? 'api' : fault || 'api')
    }
  }
  function receive(msg) {
    if (!active()) return
    if (msg.fault && msg.fault !== 'no_page') return lost(msg.fault)
    if (msg.idle || !msg.seq || msg.seq <= ack) return
    ack = msg.seq
    if (msg.image && !received) received = performance.now()
    update({ ...msg, stamp: Date.now(), kind: 'screen', pending: !msg.image && !msg.fault })
  }
  async function pull() {
    if (polling) return
    polling = true
    try {
      while (active() && Date.now() - lastPush > 3400) {
        const msg = await post('next', { after: ack })
        receive(msg)
      }
    } catch {
      if (Date.now() - lastPush > 3400) lost('api')
    } finally {
      polling = false
    }
  }
  let keeping = false
  async function heartbeat() {
    if (!active() || keeping) return
    keeping = true
    try {
      const v = await post('keep')
      if (!v.ok) lost(v.fault)
      else pull()
    } catch {
      lost('api')
    } finally {
      keeping = false
    }
  }
  const opening = Promise.resolve().then(async () => {
    if (!active()) return
    if (owners.has(space.key)) return lost('busy')
    owners.set(space.key, close)
    await releases.get(space.key)
    if (!active()) return
    try {
      sent = performance.now()
      const request = { id: space.id, key: space.key, confirmed: true, mode, viewport }
      let result = await post('start', request)
      // Allow a previous viewer's 12s lease to expire without taking it over.
      for (let retry = 0; retry < 10 && active(); retry++) {
        if (
          result?.fault !== 'busy' || 'session' in result || 'ended' in result || 'returned' in result
        ) break
        await new Promise((resolve) => {
          const timer = setTimeout(resolve, Math.min(150 * 2 ** retry, 2000))
          cancelRetry = () => {
            clearTimeout(timer)
            resolve()
          }
        })
        cancelRetry = null
        if (!active()) return
        result = await post('start', request)
      }
      if (!result?.session) return lost(result?.fault)
      opened = performance.now()
      session = result.session
      if (!active()) return
      if (result.first?.seq) receive(result.first)
      if (!active()) return
      try {
        dispose = ctx.socket?.(
          '/live/events?channel=' + result.channel + '&after=' + ack,
          (msg) => {
            lastPush = Date.now()
            receive(msg)
          },
        )
      } catch {}
      timer = setInterval(heartbeat, 3000)
      if (dispose && result.first?.image) fallback = setTimeout(pull, 180)
      else pull()
    } catch {
      lost('api')
    }
  })
  if (signal?.aborted) close()
  else signal?.addEventListener('abort', close)
  // Keep keys and clicks in order even when the transport is slow.
  const inputs = []
  let flushing = false
  async function drain() {
    if (flushing) return
    flushing = true
    try {
      while (inputs.length) {
        const { data, listeners } = inputs.shift()
        let reply = { fault: 'expired' }
        if (active() && session) {
          try {
            reply = await post('input', data)
          } catch {
            lost('unknown')
            reply = { fault: 'unknown' }
          }
        }
        for (const resolve of listeners) resolve(reply)
      }
    } finally {
      flushing = false
    }
  }
  return {
    close,
    painted() {
      if (!active() || !received || reported) return
      reported = true
      const timing = {
        listing,
        wait: Math.round(sent - requested),
        start: Math.round(opened - sent),
        receive: Math.round(received - opened),
        decode: Math.round(performance.now() - received),
      }
      post('painted', timing).catch(() => {})
      return Object.values(timing).join(' / ')
    },
    input(op, params) {
      if (!active() || !session) return Promise.resolve({ fault: 'expired' })
      return new Promise((resolve) => {
        const prev = inputs.at(-1)
        const adjacent = prev?.data.op === op && prev.data.tab === params.tab
        if (adjacent && op === 'type' && prev.data.text.length + params.text.length <= 1500) {
          prev.data.text += params.text
          prev.listeners.push(resolve)
        } else if (adjacent && (op === 'hover' || op === 'resize')) {
          prev.data = { op, ...params }
          prev.listeners.push(resolve)
        } else if (
          adjacent &&
          op === 'wheel' &&
          Math.sign(prev.data.delta) === Math.sign(params.delta) &&
          Math.abs(prev.data.delta + params.delta) <= 3000
        ) {
          prev.data.delta += params.delta
          prev.listeners.push(resolve)
        } else inputs.push({ data: { op, ...params }, listeners: [resolve] })
        drain()
      })
    },
  }
}
