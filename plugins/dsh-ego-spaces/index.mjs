import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

export const inject = ['connection']
const entry = fileURLToPath(new URL('./worker/main.py', import.meta.url))
const routes = {
  GET: ['/spaces', '/live/timings'],
  POST: ['/frame', '/snapshot', '/control', '/create', '/review', '/close', '/interact',
    '/live/start', '/live/next', '/live/keep', '/live/input', '/live/stop', '/live/painted'],
}
const maxBytes = 32768
const json = (status, body) => Response.json(body, { status, headers: { 'cache-control': 'private, no-store' } })

function startWorker() {
  const env = {}
  for (const key of ['HOME', 'PATH', 'LANG', 'TMPDIR', 'XDG_CONFIG_HOME', 'XDG_DATA_HOME',
    'XDG_RUNTIME_DIR', 'XDG_CACHE_HOME', 'DISPLAY', 'XAUTHORITY', 'WAYLAND_DISPLAY',
    'DBUS_SESSION_BUS_ADDRESS', 'HYPRLAND_INSTANCE_SIGNATURE', 'EGO_SPACES_CLI', 'EGO_SPACES_SERVER']) {
    if (process.env[key]) env[key] = process.env[key]
  }
  const proc = spawn(process.env.EGO_SPACES_PYTHON || 'python3', ['-I', '-B', '-u', entry], {
    cwd: import.meta.dirname, env, stdio: ['pipe', 'pipe', 'ignore'],
  })
  const pending = new Map()
  let serial = 0, closed = false
  const lines = createInterface({ input: proc.stdout, crlfDelay: Infinity })
  function close() {
    if (closed) return
    closed = true
    for (const finish of pending.values()) finish(json(503, { fault: 'worker' }))
    proc.stdin.end()
    // Give the worker time to return control to Ego on EOF.
    const timer = setTimeout(() => proc.kill(), 17000).unref()
    proc.once('close', () => clearTimeout(timer))
  }
  proc.on('error', close)
  proc.stdin.on('error', close)
  lines.on('close', close)
  lines.on('line', line => {
    try {
      const [id, status, body] = JSON.parse(line)
      pending.get(id)?.(json(status, body))
    } catch { close() }
  })
  return {
    close,
    get closed() { return closed },
    send(method, path, body) {
      if (pending.size >= 24) return json(429, { fault: 'busy' })
      const id = ++serial
      return new Promise(resolve => {
        const timer = setTimeout(close, 45000).unref()
        pending.set(id, response => {
          clearTimeout(timer)
          pending.delete(id)
          resolve(response)
        })
        proc.stdin.write(JSON.stringify({ id, method, path, body }) + '\n')
      })
    },
  }
}

async function readBody(request) {
  if (!request.body) return ''
  const chunks = []
  let size = 0
  for await (const chunk of request.body) {
    size += chunk.byteLength
    if (size > maxBytes) return null
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

export function apply(ctx) {
  let worker, disposed = false
  ctx.effect(() => () => {
    disposed = true
    worker?.close()
  }, 'ego-spaces: worker')
  for (const [method, paths] of Object.entries(routes)) {
    for (const path of paths) {
      ctx.effect(() => ctx.connection.fetch.register({
        path: '/api/dsh-ego-spaces' + path,
        methods: [method], requestBody: 'streaming',
        async fetch(request) {
          if (request.method !== method) return json(405, { fault: 'invalid' })
          if (request.headers.get('sec-fetch-site') === 'cross-site') return json(403, { fault: 'invalid' })
          if (method === 'POST' && !/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) {
            return json(415, { fault: 'invalid' })
          }
          const body = method === 'POST' ? await readBody(request) : ''
          if (body === null) return json(413, { fault: 'invalid' })
          if (disposed) return json(503, { fault: 'worker' })
          if (!worker || worker.closed) worker = startWorker()
          return worker.send(method, path, body)
        },
      }), 'ego-spaces: ' + path)
    }
  }
}
