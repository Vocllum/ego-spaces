<div align="center">

![Ego Spaces — 观看 · 接管 · 交还](docs/hero.png)

# Ego Spaces

**在 DeepSeek Harness 与 Hermes Desktop 里实时观看、一键接管并交还 [Ego Lite](https://lite.ego.app/) 的 Agent 浏览器任务。**

[![Release](https://img.shields.io/github/v/release/Vocllum/ego-spaces?style=flat-square&color=2563eb)](https://github.com/Vocllum/ego-spaces/releases/latest)
[![License](https://img.shields.io/badge/license-Apache%202.0-0ea5e9?style=flat-square)](LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-DSH%20Web%20(Linux)-111827?style=flat-square)](plugins/dsh-ego-spaces/README.zh.md)
[![Hermes Desktop](https://img.shields.io/badge/Hermes-Desktop%201.1.1%2B-4f46e5?style=flat-square)](plugins/ego-spaces/README.zh-CN.md)

[English](README.md) · 简体中文 · [Releases 下载](https://github.com/Vocllum/ego-spaces/releases)

</div>

---

## 概览

不用来回切窗口，在对话旁边就能跟着看 Agent 在 **Ego Lite** 里浏览网页。遇到需要人工确认、登录或手动点击的步骤，直接接管当前标签页，处理完再点交还，Agent 会从你停下的页面状态接着往下跑。

https://github.com/user-attachments/assets/d0fad04d-08d8-4585-9046-375aded1ad8c

<sub><b>24 秒实录演示（DeepSeek Harness Web）</b>—— 右侧栏实时观看、多空间总览（<code>Alt+S</code>）、一键接管与交还 Agent。</sub>

<table>
  <tr>
    <td width="50%">
      <img src="plugins/dsh-ego-spaces/docs/screenshots/sidebar.png" alt="DSH 右侧栏中的空间总览" />
      <div align="center"><sub><b>DeepSeek Harness</b> —— 右侧栏空间总览</sub></div>
    </td>
    <td width="50%">
      <img src="plugins/dsh-ego-spaces/docs/screenshots/view-full.png" alt="DSH 全屏观看 Ego Lite 任务" />
      <div align="center"><sub><b>DeepSeek Harness</b> —— 全屏实时观看与一键接管</sub></div>
    </td>
  </tr>
</table>

---

## 核心特性

| 能力 | 说明 |
| :--- | :--- |
| **侧栏实时观看** | 在 DSH 右侧边栏或 Hermes Desktop 面板里实时串流 Ego Lite 画面，边聊天边盯 Agent 跑任务。 |
| **一键接管与交还** | 观看模式默认只读，只有点击 **接管** 才取得控制权；操作完点 **交还**，Agent 接着原页面继续执行。 |
| **多空间总览（`Alt+S`）** | 16:9 卡片总览全部 Agent 任务空间与个人空间，可在 `+` 卡片选择浏览器 Profile 随时新建个人空间。 |
| **免另开端口（DSH 版）** | 自动发现同系统账户下的 `ego-browser` CLI，Python Worker 通过短生命周期双向认证 Unix Socket 串流画面，不新增监听端口，不向模型注册任何额外工具。 |

---

## DeepSeek Harness（DSH Web）

已在 **Linux 上的 DSH Web `0.4.0-rc.1` 与 `0.3.0-rc.5`** 测试通过。需要 Node `^24.22.3 || >=26.13.1`、pnpm、Python 3.11+，以及同一系统账户下已完成首次设置并保持运行的 Ego Lite。

1. 从 [Releases](https://github.com/Vocllum/ego-spaces/releases/latest) 下载 [`dsh-ego-spaces-0.1.0.tgz`](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/dsh-ego-spaces-0.1.0.tgz)。
2. 先停止 DSH，在安装包所在目录执行以下命令（请保留原 `.tgz`，方便后续 `pnpm` 重装）：

```sh
pkg="$PWD/dsh-ego-spaces-0.1.0.tgz"
venv="$HOME/.local/share/dsh-ego-spaces/venv"
python3 -m venv "$venv"
tar -xOzf "$pkg" package/requirements.txt | "$venv/bin/python" -m pip install -r /dev/stdin
dsh plugin --profile web add "$pkg"
export EGO_SPACES_PYTHON="$venv/bin/python"
dsh web
```

3. 在 DSH 会话中打开右侧边栏，新建标签页选择 **Ego Spaces**，按 **`Alt+S`** 可随时切换空间。

> 完整安装、环境变量（`EGO_SPACES_CLI`、`EGO_SPACES_SERVER`）与隐私说明：[中文说明](plugins/dsh-ego-spaces/README.zh.md) · [English](plugins/dsh-ego-spaces/README.md) · [全屏总览](plugins/dsh-ego-spaces/docs/screenshots/fullscreen.png) · [侧栏观看](plugins/dsh-ego-spaces/docs/screenshots/view-side.png)

---

## Hermes Desktop

需要 **Hermes Agent 1.1.1+**、Hermes Desktop，并在运行 Hermes 后端的同一系统账户下安装且保持运行 Ego Lite。

```sh
hermes plugins install Vocllum/ego-spaces/plugins/ego-spaces --no-enable
hermes plugins enable ego-spaces --no-allow-tool-override
```

重启后端并重新打开 Hermes Desktop，点击侧栏里的 **Ego Spaces**，按 **`Alt+S`** 查看全部空间。

<details>
<summary><b>展开查看 Hermes Desktop 界面截图</b></summary>
<br />

![在 Hermes Desktop 里观看 Agent 的实时页面](plugins/ego-spaces/docs/screenshots/03-watch.png)

</details>

> 完整文档与离线包：[安装、操作与隐私说明](plugins/ego-spaces/README.zh-CN.md) · [English guide](plugins/ego-spaces/README.md) · [下载 Hermes 0.1.0](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/ego-spaces-hermes-0.1.0.zip)

---

## 安全与隐私说明

请**只在可信的私人后端**启用本插件。任何有权访问该 DSH 或 Hermes 面板的客户端都能看到并操作宿主机 Ego Lite 中的已登录网页。密码和一次性验证码请直接在本地 Ego Lite 原生窗口输入。两个版本均不注册模型工具、不收集遥测，也不保存账号凭据。

---

## 开发与构建

`plugins/` 下的两个目录都包含各自的源码、测试和编译好的前端界面，可单独构建：

- [`plugins/dsh-ego-spaces`](plugins/dsh-ego-spaces) — DeepSeek Harness Web 适配版（右侧栏、多语言包、Python Worker、Linux Unix Socket）
- [`plugins/ego-spaces`](plugins/ego-spaces) — Hermes Desktop 适配版（Desktop 路由、SDK 事件、WebSocket / 长轮询传输）

如需同时构建两个插件，请下载[包含共享核心和打包脚本的源码包](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/Ego-Spaces-source-0.1.0.zip)。

---

<div align="center">
  <a href="LICENSE">Apache 2.0 许可证</a> · <a href="NOTICE">商标说明</a>
  <br />
  <sub>演示视频配乐：“Bossa Antigua” by Kevin MacLeod (<a href="https://incompetech.com/music/royalty-free/index.html?Search=Search&amp;isrc=USUAN1700069">incompetech.com</a>)，基于 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 许可使用。</sub>
</div>
