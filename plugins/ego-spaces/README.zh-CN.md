![Ego Spaces for Hermes Desktop](docs/hero.png)

[English](README.md)

# Ego Spaces 0.1.0

先在 Hermes 后端所在的电脑上安装并打开 [Ego Lite](https://lite.ego.app/)。需要 Hermes Agent 1.1.1 或更高版本。插件能访问已登录的页面，请只在可信的私人后端启用。

```sh
hermes plugins install Vocllum/ego-spaces/plugins/ego-spaces --no-enable
hermes plugins enable ego-spaces --no-allow-tool-override
```

重启后端，重新打开 Hermes Desktop。

从 Hermes 左侧栏打开 Ego Spaces 即可使用当前个人空间。插件按 Hermes 连接和配置记住本窗口最近选择的空间标识。首次打开优先选择列表中第一个个人空间。没有个人空间时显示可用的任务。只有当前可见的浏览器视图会自动连接。请仅在信任的 Hermes 客户端上使用，避免在共享屏幕时打开私人内容。

![在 Hermes Desktop 里观看 Agent 的实时页面](docs/screenshots/03-watch.png)

## 浏览网页

- 点击地址栏可输入网址或用 Google 搜索，只有按回车或点前往才会提交。使用加号打开空白标签。在控制模式下，点击标签上的 × 或使用鼠标中键，直接关闭前台或后台标签。Ctrl+W 关闭当前标签。个人空间关闭最后一页时会一并关闭该空间并回到总览。固定空间保留保护。
- 点击网页的普通输入框后直接打字或粘贴。密码、一次性验证码和跨框架输入请在原生窗口完成。网页画面使用 Ego Lite 的 `Page.startScreencast`，静止页面可以没有新帧。
- 点击右上角数字或按 `Alt+S` 打开总览，选择卡片进入空间。左上角可筛选 Profile。即使原空间被筛选掉，按 `Esc` 或点击返回也能回到原页。手动刷新时会重新获取当前列表中的 Agent 缩略图，浏览器繁忙时旧图会显示提示。缩放过渡跟随系统减少动态效果设置。总览仅在面板内存里临时显示刚退出的个人页，其他个人空间只显示标题。不会把私人缩略图写入磁盘。
- 打开个人空间时插件临时取得 Ego Lite 控制权，打开总览后归还。运行中的 Agent 任务默认跟随它的活动页。可展开标签列表查看标题和域名，接管后才能切换标签。控制模式的标签切换会同步到 Ego Lite。
- 「接管」允许在面板中操作任务网页。停止后控制权留给用户。点「交还给 Agent」才恢复助手操作。请在 Ego Lite 中输入密码和验证码。
- 停止、隐藏或离开时结束连接。个人空间保留全部标签并归还。客户端突然失联后，服务端在 12 秒无续期时开始清理。若提示无法确认归还，请在 Ego Lite 中核对。
- 一次可观看一个空间。只显示 HTTP(S) 网页，新标签页可通过地址栏导航。插件使用 Hermes 鉴权的 WebSocket。无法建立时，用长轮询读取同一个串流的最新帧，不触发新的截图。

总览展示当前 Ego Lite 的 `listTaskSpaces()` 结果。点击加号直接打开个人空间，自动命名并聚焦地址栏。优先使用筛选的 Profile，其次沿用当前空间的 Profile。点加号卡片上的「⋯」可自定义名称、类型和 Profile，名称可留空。鼠标悬停在支持关闭的空间卡片上时，右上角会出现关闭按钮。点击即关闭，插件在后台核对空间和标签身份。加号卡片右下角可以直接选 Profile。支持关闭原生个人空间。固定空间及含受保护标签的空间不会整组关闭。页面内有未保存内容时，请先保存。

## 适应窗口

控制模式按插件网页区域的 CSS 尺寸排版，窗口调整结束后通过 `ResizeObserver` 更新 `Emulation.setDeviceMetricsOverride`。切换页面、进入总览或断开时清除覆盖。任务仅观看时保留原视口，避免改变任务排版。总览卡片沿用浏览区比例，非当前空间的缩略图从顶部取景。

## 托盘恢复

Ego Lite 关闭到托盘后仍可能报告网页可见，却不再发送画面。只在用户打开实时视图、收到标签信息并持续 1.1 秒没有首帧时，插件才尝试一次恢复当前网页所属的原生窗口。普通窗口有时无法通过窗口状态切换恢复。等待 2.1 秒仍无首帧时，插件会再次核对浏览器进程，在单一 Hyprland 会话中查不到该进程的窗口或受管理的 X11 桌面没有窗口时，才会通过 Ego Lite 原生入口唤起现有实例一次。恢复可能让该窗口出现在运行后端的 Linux 桌面上。插件不切换标签、不点亮显示器、不重启浏览器，也不会在总览中唤醒窗口。全屏窗口保持原状。如果仍取不到画面，结束借用并显示失败原因。`restored` 表示已发送恢复操作，`no_frame` 标出超时。

在隔离测试环境中将窗口关闭到托盘，设置 `EGO_HIDDEN_WINDOW=yes` 后单独运行 `python -m unittest discover -s tests -k tray_first_frame`，普通窗口和最大化窗口分别验证同一次连接收到五张不同的 JPEG，最后归还个人空间，空间 ID 与标签数不变。

## 首帧诊断

打开空间时，`/live/start` 最多额外等待 280 毫秒以附带首帧，较慢时通过原有串流继续发送。实时导航使用 `Page.navigate`，避免因图片等子资源未加载完而阻塞用户查看网页。总览关闭时不再主动捕获其他空间缩略图。

`GET /live/timings` 在已认证的插件接口返回最近 20 次首帧显示或超时的计时，单位为毫秒。listing 是最近一次空间列表耗时，wait 是前一次连接释放等待，start 是连接请求往返，receive 是连接成功到收到第一张图，decode 是收到图到触发图片加载完成，server 是服务端从创建串流到收到首帧的耗时。server 与前述时间有重叠。只在服务进程内存中保留数字，不记录网页信息。

## 安装与开发

浏览器和 Hermes 后端必须在同一台机器、同一系统用户下运行。桌面客户端可以在其他机器上。先安装官方 Ego Lite，完成首次设置并保持打开。插件会查找当前版本的 `ego-browser`、系统 PATH、常用安装位置及 macOS 应用包。特殊安装可在后端设置 `EGO_SPACES_CLI` 为可执行文件的绝对路径。使用命名 Hermes 配置时，还要将 `EGO_SPACES_ALLOW_PROFILE` 设为对应配置目录的绝对路径。只在可信任的私人后端启用。能访问插件 API 的客户端可以读取和操作已登录的网页。

0.1.0 已在 Linux 隔离环境中验证子目录安装、启用、卸载、默认实例、WebSocket 串流、原生 Electron 界面和 X11 托盘恢复。macOS 使用临时签名应用，0.1.0 已验证默认发现、观看、接管、切页、点击和交还。Windows 使用 0.7.4 后端验证了命名实例，默认实例尚未验证。两端均使用无头浏览器和长轮询，均未验证桌面界面、WebSocket 或托盘恢复。详见[兼容性记录](README.md)。

默认忽略带自定义数据目录或服务名的实例。测试独立实例时，后端的 `EGO_SPACES_SERVER` 需与浏览器的 `--ego-server-name=NAME` 中的 `NAME` 一致。Windows 请以普通用户身份启动 Hermes，Ego Lite 会拒绝管理员权限的命令行连接。

使用 Hermes 自带的 FastAPI、Pillow、系统 Ego Lite 以及可选的 `pdftocairo`。源码入口是 `src/plugin.jsx`，像素图标在 `src/pixel.js`。用 `ESBUILD` 指定 esbuild 可执行文件后运行 `sh build.sh`，再用 `hermes plugins validate . --json` 检查。集成测试仅限临时隔离的 Ego 用户目录。

## 回归测试

在临时 HOME 和独立显示中启动 Ego Lite。为旧版兼容测试准备个人页 example.org、名为「直播测试」的双标签个人空间和名为「按钮验证」的双标签任务。测试页面由 `python -m http.server 38742 --bind 127.0.0.1 --directory tests/site` 提供。「直播测试」用不同查询参数打开两次首页。「按钮验证」用不同查询参数打开两次 `http://127.0.0.1:38742/static.html`，仅修改标题时页面应保持静止。令 HOME 为 TMPDIR 下的测试目录，设置相应 XDG 目录、`HERMES_HOME=$HOME/.hermes` 和 `EGO_DISPOSABLE=yes`，从项目根运行 `python -m unittest discover -s tests -v`。

[Apache 2.0 许可证](LICENSE) · [商标说明](NOTICE)