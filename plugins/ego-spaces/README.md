![Ego Spaces for Hermes Desktop](docs/hero.png)

# Ego Spaces

[简体中文](README.zh-CN.md)

Open Ego Lite inside Hermes Desktop. Select a personal space to use it, or watch an agent browse and take control when needed. Press **Alt+S** to switch spaces. Reopening a personal space requires an explicit selection. The profile picker on the new space card applies only to new spaces. Local Linux profiles can show a small avatar.

Each backend allows up to four distinct live spaces, with one stream per space. A busy start retries briefly without evicting an existing viewer. Inputs are never replayed. Previews of visited personal spaces stay in panel memory and are cleared when hidden.

![Watching an agent browse in Hermes Desktop](docs/screenshots/03-watch.png)

The space switcher shows a rotating arc while an agent controls a space. With reduced motion enabled, the arc stays still.

While visible, the overview checks the space list and active agent previews every 15 seconds and on return. Personal spaces show a thumbnail from this panel or a placeholder until visited. Open pages stream live. Reload beside the address bar reloads the website.

## Install

Requires Hermes Agent 1.1.1 or newer, Hermes Desktop and [Ego Lite](https://lite.ego.app/). Finish browser setup first. This plugin can display and change signed-in pages. Read [Access and privacy](#access-and-privacy) before enabling it on a remote host.

```sh
hermes plugins install Vocllum/ego-spaces/plugins/ego-spaces --no-enable
hermes plugins enable ego-spaces --no-allow-tool-override
```

Restart the backend, reopen Desktop and click **Ego Spaces** in the sidebar. Use **Alt+S** for the overview, **Take over** to operate a task and **Return to Agent** when you are done. Closing the last tab in a personal space or a task you took over closes that space and returns to the overview. Use the × on the card to close a blank task left by an earlier build. Pinned spaces and protected tabs are preserved.

## Compatibility

The browser runs under the **same OS account on the same machine as the Hermes backend**. A Windows or Mac client connected to a Linux backend sees that Linux browser. It never scans other machines for browsers.

| Backend | Tested with | Verified | Still to check |
| --- | --- | --- | --- |
| Linux | Ego Lite 0.6.6.20, Hermes Agent 1.1.1 | 0.1.0 installed from its subdirectory. Default CLI discovery, listing, live JPEGs, authenticated WebSocket, control, handback, expiry X11 tray recovery and a native Electron session | Wayland tray recovery |
| Windows | Ego Lite 0.6.6.28 | 0.7.4 backend under a standard account. Named instance discovery, live frames, tab switch, click, handoff and resume | Default service, Desktop session and tray |
| macOS arm64 | Ego Lite 0.6.6.28 | 0.1.0 with a temporary signed app. Default discovery, live frames, tab switch, click, handoff and resume | Installed app, Desktop session and tray |

Windows and macOS are experimental. The native checks used the actual FastAPI router, a disposable headless browser and local HTTP pages. Each run decoded distinct JPEGs before and after switching tabs and checked the page title after clicking and resuming control. Both used long polling. The temporary macOS instance ran with the inner Chromium sandbox disabled inside an isolated OS sandbox. Keep browser sandboxing enabled for normal use. Desktop reconnects and authenticated WebSockets on Windows and macOS still need testing.

## Setup and discovery

Install [Ego Lite](https://lite.ego.app/) on the backend, complete the initial setup, and leave it running. Use a private, trusted Hermes backend with the Desktop plugin SDK. This repository includes the built `desktop/plugin.js` and the backend in `dashboard/`.

1. An optional `EGO_SPACES_CLI` overrides discovery. Use an absolute path to a trusted official executable. An invalid override stops discovery.
2. The plugin checks the current user's `.local/share/ego/active_version_dir`, absolute directories in `PATH`, then standard locations including the Windows `Application/Current` folder and macOS `ego lite.app` under `/Applications` or `~/Applications`. No version number is embedded in these paths.
3. The backend checks for a running browser before calling `ego-browser nodejs`, which can itself start a browser. Linux also checks the default service socket and lock under the XDG config directory. Other platforms look for one same-user main process. By default, the plugin ignores custom data directories and named services. For an isolated instance launched with `--ego-server-name=NAME`, set `EGO_SPACES_SERVER` on the backend to the same name. Use one to 64 ASCII letters, digits, dots, underscores or hyphens. On Windows, run Hermes as a standard user. Ego Lite rejects an elevated CLI.
4. The bridge checks its SDK functions and compares its parent PID with the selected browser before calling `listTaskSpaces()`. The backend binds space identity to the PID and creation time. A browser restart invalidates old controls. A difference in the native worker process tree may prevent connection on an untested platform.

Named Hermes profiles are disabled unless `EGO_SPACES_ALLOW_PROFILE` is set on the backend to the absolute path of that profile. The browser belongs to the OS user and can include all of that user's Ego Lite profiles.

## Access and privacy

Only enable this on a trusted private backend. A client with access to the plugin API can see space and tab titles, see logged-in sites and operate them. Opening the panel can immediately show a personal tab. Closing tabs or spaces takes effect directly and can discard unsaved changes. Enter passwords and one-time codes in native Ego Lite.

- The plugin runs the local Ego CLI with bundled scripts, checks process metadata through `psutil`, and uses the browser SDK for page access. It does not read browser credential files. Web navigation contacts the requested sites. Search terms submitted from the address bar go to Google.
- A visible personal space is borrowed temporarily. Watch mode follows the agent’s active tab. You can see tab titles and hosts, but switching tabs requires taking control. Take over explicitly to act on a task and hand it back explicitly to resume the agent. Check the native app if return cannot be confirmed.
- A single live worker uses `Page.startScreencast` and a short-lived, mutually authenticated connection on `127.0.0.1` with an OS-assigned port. No public CDP port is opened. Hermes transports frames through authenticated WebSocket or long polling. The worker starts releasing control after 12 seconds without a renewed lease. A static page can legitimately stop producing frames.
- Browser images stay in memory. The panel remembers the selected space identifier. A native window may appear during recovery. Linux can use `hyprctl` or `xprop` to check for a hidden window and reactivate the running browser. The optional snapshot path can use `pdftocairo` for a PDF preview. No telemetry, updater, or separately installed Node runtime is required for normal use.

## Development

Use the Hermes Python environment with FastAPI, psutil and Pillow. Run `sh build.sh` with esbuild on PATH or set `ESBUILD` to its executable. Run `python -m unittest discover -s tests -p test_discovery.py` and `hermes plugins validate . --json`. The WebSocket route currently relies on private Hermes authorization helpers and triggers a compatibility warning. Keep the authentication checks intact when migrating to a public SDK equivalent.

The live tests manipulate tabs and close test spaces. Use only a disposable OS home, display and browser. See [test setup](README.zh-CN.md#回归测试).

[Apache 2.0](LICENSE) · [Trademark notice](NOTICE)