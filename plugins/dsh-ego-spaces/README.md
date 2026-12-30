![Ego Spaces for DSH](docs/hero.png)

# Ego Spaces for DeepSeek Harness

[简体中文](README.zh.md) · [Source map](SHARING.md)

Open the right sidebar in a DSH session and choose **Ego Spaces** on a new tab. The first time you open the panel, the overview lists all spaces. Reopening the panel can resume watching a running agent. Select a personal or delegated space to take control. It keeps up to 16 thumbnails of visited personal or delegated spaces in memory until the panel is hidden or closed. Unvisited private pages and blank tabs show placeholders. Choose a profile from the avatar on the plus card, then press plus to create a personal space. Use the DSH sidebar for fullscreen or the magnifier for actual image size. Use **Alt+S** to switch spaces. Watch an agent task, take control or return it. Closing the DSH tab ends the preview. Closing a space inside the panel can close its browser tabs.

Each backend supports up to four live spaces and one stream per space. If the previous stream is closing, the new viewer retries briefly. Inputs are never replayed.

The space switcher shows a rotating arc while an agent controls a space. With reduced motion enabled, the arc stays still.

While visible, the overview checks the space list and active agent previews every 15 seconds and on return. Personal spaces show a thumbnail from this panel or a placeholder until visited. Open pages stream live. Reload beside the address bar reloads the website.

## Sidebar and fullscreen

The right sidebar keeps the conversation in view. Previews and the add card stay at 16:9 when displayed side by side. Here the first card follows the agent’s active page. The second shows a personal page visited in this panel. The avatar under the plus sets the profile for the next space.

![Space overview in the DSH conversation sidebar](docs/screenshots/sidebar.png)

Open an agent card to watch it, then use the fullscreen button in the DSH tab bar. Exit fullscreen to return to the conversation. Watching leaves the agent in control until you choose **Take over**.

![An Ego Lite task in the DSH fullscreen viewer](docs/screenshots/view-full.png)

[Fullscreen overview](docs/screenshots/fullscreen.png) · [Sidebar viewer](docs/screenshots/view-side.png)

Captured in DSH Web 0.4.0-rc.1 on Linux with a disposable Ego Lite instance and two local travel demo pages.

## Install on a trusted Linux host

Tested with DSH Web `0.4.0-rc.1` and `0.3.0-rc.5`. Use Node `^24.22.3 || >=26.13.1` and Python 3.11 or newer. Install pnpm for DSH plugin management. Complete Ego Lite setup and keep it running under the same OS account as DSH. `pdftocairo` from Poppler is optional for print previews.

From the directory containing the tarball, run the following commands with DSH stopped. Keep the tarball in place for subsequent pnpm installs.

```sh
pkg="$PWD/dsh-ego-spaces-0.1.0.tgz"
venv="$HOME/.local/share/dsh-ego-spaces/venv"
python3 -m venv "$venv"
tar -xOzf "$pkg" package/requirements.txt | "$venv/bin/python" -m pip install -r /dev/stdin
dsh plugin --profile web add "$pkg"
export EGO_SPACES_PYTHON="$venv/bin/python"
dsh web
```

Set `EGO_SPACES_PYTHON` in the DSH launch environment on future starts. The fallback is `python3` in isolated mode. Set `EGO_SPACES_CLI` to the absolute `ego-browser` path if discovery fails. For a named service, `EGO_SPACES_SERVER` must match the running browser’s `--ego-server-name`. Refresh the list after starting the browser. Restart DSH after changing environment variables. To remove the plugin, stop DSH and run `dsh plugin --profile web remove dsh-ego-spaces`.

## Access and privacy

Use a private DSH instance. All authenticated clients with access to these routes can interact with the same host browser. The panel can expose page images, titles and authenticated browser sessions. Type credentials directly in Ego Lite. The profile selects the browser session for a new space. The default Linux instance sends local profile thumbnails up to 64 pixels across to authenticated DSH clients with the space list. Named instances and profiles without pictures use initials. The plugin adds no model tools. It remembers the last selected opaque space key in browser session storage.

The DSH host registers fixed paths under `/api/dsh-ego-spaces/`. A lazy Python worker handles requests through stdin/stdout and an in-process FastAPI router. Live frames use long polling and a short-lived, mutually authenticated Unix socket between Python and the Ego CLI. The plugin starts no HTTP or TCP listener. A lost session expires after 12 seconds of inactivity. Check control in Ego Lite if the panel cannot confirm its return.

## Rebuild and test

The archive includes the compiled client, original source and tests. Extract it into a clean directory, install `requirements.txt` in a virtual environment and set `EGO_SPACES_PYTHON` as above. The client uses DSH’s React runtime.

```sh
npm install
npm run build
npm test
npm pack
CHROME_BIN=/usr/bin/google-chrome-stable npm run test:web
```

The last test needs `dsh`, `pnpm`, `xdg-user-dir` and Chrome or a Playwright Chromium installation. It creates a temporary home and a new headless browser, installs the local archive offline, checks access control and opens the real DSH panel with an intentionally absent CLI. It uses simulated space lists to check the initial overview, profile picker, sidebar layout and fullscreen mode. A separate isolated Linux run with Ego Lite verified default discovery, live frames, read-only viewing, a click after takeover and the page state after handback. The desktop shell and non-Linux hosts are unverified.

## License and brands

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). This independent project has no affiliation with or endorsement from DeepSeek, Ego Lite, Citro Labs or Nous Research. Product names and trademarks belong to their respective owners.