# Shared code

The monorepo builds both adapters from `packages/core`. Each distribution ships a copy of that source so it can be rebuilt alone. The shared modules are `src/Page.jsx`, `src/live.js`, `src/panel.css`, `src/store.js`, `worker/bridge.js`, `worker/live.js` and the overview and transfer tests. `packages/core/plugin_api.py.in` provides the browser discovery, routes, permissions and lease handling used to assemble each `plugin_api.py`. The Hermes package places the two worker scripts in `dashboard/`.

The DSH adapter supplies the sidebar, locale catalog, worker process and Linux Unix socket. The Hermes adapter supplies the Desktop route, SDK events, profile checks, WebSocket authentication and loopback transport. Both use the same CLI ownership checks and live page controls.
