<div align="center">

![Ego Spaces — Watch · Take over · Hand back](docs/hero.png)

# Ego Spaces

**Watch, take over, and hand back live [Ego Lite](https://lite.ego.app/) browser tasks — right inside DeepSeek Harness & Hermes Desktop.**

[![Release](https://img.shields.io/github/v/release/Vocllum/ego-spaces?style=flat-square&color=2563eb)](https://github.com/Vocllum/ego-spaces/releases/latest)
[![License](https://img.shields.io/badge/license-Apache%202.0-0ea5e9?style=flat-square)](LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-DSH%20Web%20(Linux)-111827?style=flat-square)](plugins/dsh-ego-spaces/README.md)
[![Hermes Desktop](https://img.shields.io/badge/Hermes-Desktop%201.1.1%2B-4f46e5?style=flat-square)](plugins/ego-spaces/README.md)

English · [简体中文](README.zh-CN.md) · [Releases](https://github.com/Vocllum/ego-spaces/releases)

</div>

---

## Overview

Follow an agent’s work in **Ego Lite** without leaving your workspace. When a page needs your input (login, review, or a manual click), take over the exact same tab, finish that step, and hand it back — the agent continues right where you left off.

https://github.com/user-attachments/assets/d0fad04d-08d8-4585-9046-375aded1ad8c

<sub><b>24s Demo (DeepSeek Harness Web)</b> — Live sidebar watch, multi-space overview (<code>Alt+S</code>), one-click takeover, and handback to the agent.</sub>

<table>
  <tr>
    <td width="50%">
      <img src="plugins/dsh-ego-spaces/docs/screenshots/sidebar.png" alt="Space overview in the DSH right sidebar" />
      <div align="center"><sub><b>DeepSeek Harness</b> — Space overview in the right sidebar</sub></div>
    </td>
    <td width="50%">
      <img src="plugins/dsh-ego-spaces/docs/screenshots/view-full.png" alt="Live Ego Lite agent task in DSH fullscreen viewer" />
      <div align="center"><sub><b>DeepSeek Harness</b> — Fullscreen live watch &amp; one-click takeover</sub></div>
    </td>
  </tr>
</table>

---

## Highlights

| Capability | How it works |
| :--- | :--- |
| **Live Side-by-Side Watch** | Stream active Ego Lite spaces directly in the DSH right sidebar or Hermes Desktop panel while keeping your conversation in view. |
| **One-Click Takeover & Handback** | Viewing stays read-only until you click **Take over**. Complete your manual step in the same tab, then return control so the agent resumes seamlessly. |
| **Multi-Space Overview (`Alt+S`)** | Inspect all agent and personal spaces in a 16:9 card grid, pick a browser profile on the `+` card, and open personal spaces on demand. |
| **Zero Extra Ports (DSH)** | Auto-discovers the local `ego-browser` CLI under the same OS account and streams frames over a short-lived, mutually authenticated Unix socket — no extra TCP/HTTP port opened, and no model tools registered. |

---

## DeepSeek Harness (DSH Web)

Tested on **DSH Web `0.4.0-rc.1` and `0.3.0-rc.5` (Linux)** with Node `^24.22.3 || >=26.13.1`, pnpm, Python 3.11+, and Ego Lite running under the same OS account.

1. Download [`dsh-ego-spaces-0.1.0.tgz`](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/dsh-ego-spaces-0.1.0.tgz) from [Releases](https://github.com/Vocllum/ego-spaces/releases/latest).
2. Stop DSH, then run in the directory containing the tarball (keep the `.tgz` in place for future `pnpm` reinstalls):

```sh
pkg="$PWD/dsh-ego-spaces-0.1.0.tgz"
venv="$HOME/.local/share/dsh-ego-spaces/venv"
python3 -m venv "$venv"
tar -xOzf "$pkg" package/requirements.txt | "$venv/bin/python" -m pip install -r /dev/stdin
dsh plugin --profile web add "$pkg"
export EGO_SPACES_PYTHON="$venv/bin/python"
dsh web
```

3. Open the right sidebar in a DSH session and select **Ego Spaces** on a new tab. Press **`Alt+S`** to switch spaces.

> Full setup, environment options (`EGO_SPACES_CLI`, `EGO_SPACES_SERVER`), and privacy notes: [English](plugins/dsh-ego-spaces/README.md) · [简体中文](plugins/dsh-ego-spaces/README.zh.md) · [Fullscreen overview](plugins/dsh-ego-spaces/docs/screenshots/fullscreen.png) · [Sidebar viewer](plugins/dsh-ego-spaces/docs/screenshots/view-side.png)

---

## Hermes Desktop

Requires **Hermes Agent 1.1.1+**, Hermes Desktop, and Ego Lite running under the same OS account as the Hermes backend.

```sh
hermes plugins install Vocllum/ego-spaces/plugins/ego-spaces --no-enable
hermes plugins enable ego-spaces --no-allow-tool-override
```

Restart the backend and reopen Hermes Desktop. Choose **Ego Spaces** in the sidebar and press **`Alt+S`** to view all spaces.

<details>
<summary><b>Preview Hermes Desktop screenshot</b></summary>
<br />

![Watching an agent browse in Hermes Desktop](plugins/ego-spaces/docs/screenshots/03-watch.png)

</details>

> Full guide and direct archive: [Setup, controls & privacy](plugins/ego-spaces/README.md) · [中文使用说明](plugins/ego-spaces/README.zh-CN.md) · [Download Hermes 0.1.0](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/ego-spaces-hermes-0.1.0.zip)

---

## Security & Privacy

Use Ego Spaces only on a **trusted, private backend**. Anyone authorized to access your DSH or Hermes panel can see page frames, titles, URLs, and interact with signed-in tabs in the host Ego Lite instance. Enter passwords and one-time codes directly in native Ego Lite. Neither adapter registers model tools, collects telemetry, or stores credentials.

---

## Development

Each package under `plugins/` ships its own source, tests, and compiled client so either adapter can be rebuilt independently:

- [`plugins/dsh-ego-spaces`](plugins/dsh-ego-spaces) — DeepSeek Harness Web adapter (sidebar, locale catalog, Python worker, Linux Unix socket)
- [`plugins/ego-spaces`](plugins/ego-spaces) — Hermes Desktop adapter (Desktop route, SDK events, WebSocket / long-polling transport)

To build both adapters from the shared core together, download the [source workspace archive](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/Ego-Spaces-source-0.1.0.zip).

---

<div align="center">
  <a href="LICENSE">Apache 2.0 License</a> · <a href="NOTICE">Trademark Notice</a>
  <br />
  <sub>Demo music: “Bossa Antigua” by Kevin MacLeod (<a href="https://incompetech.com/music/royalty-free/index.html?Search=Search&amp;isrc=USUAN1700069">incompetech.com</a>), licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</sub>
</div>
