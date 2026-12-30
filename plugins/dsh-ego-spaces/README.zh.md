![Ego Spaces for DSH](docs/hero.png)

# DSH 版 Ego Spaces

[English](README.md) · [源码对应关系](SHARING.md)

打开 DSH 会话右侧边栏，在新标签页选择 **Ego Spaces**。首次打开时显示所有空间的总览。重新打开时，可继续观看正在运行的 Agent 任务。主动选择个人空间或待处理空间才会接管。按 **Alt+S** 切换空间。总览中，点加号卡片右下的头像选择新空间的浏览器配置，再点加号创建个人空间。退出已打开的个人或接管空间时，面板会在内存中保留最近 16 个空间的缩略图，隐藏或关闭面板时清除。未访问的个人页与空白标签只显示占位。使用 DSH 侧栏的全屏按钮放大面板，或使用地址栏旁的放大镜查看原图。关闭 DSH 标签页会结束预览。面板内的「关闭空间」会影响 Ego 中的标签页。

每个后端最多同时打开四个不同空间的实时画面，每个空间同一时间只有一个实时连接。上一个连接正在释放时会短暂等待并重试，点击、输入等操作不会自动重复。

总览可见时每 15 秒检查空间列表和 Agent 活动页预览，回到面板时也会同步。个人空间使用当前面板中已访问页面的缩略图，未访问时显示占位图。打开的网页实时串流。有空间由 Agent 控制时，切换空间按钮的外圈会缓慢转动。开启减少动态效果后，外圈保持静止。地址栏旁的重新加载会让浏览器重新请求网页。

## 右侧栏和全屏

在右侧栏看空间总览，左侧会话仍可操作。图中上方是 Agent 当前页面，下方是刚刚访问过的个人页面。选择加号下方的头像可以切换新空间使用的浏览器配置。

![DSH 会话右侧的空间总览](docs/screenshots/sidebar.png)

空间预览与加号卡片并排时保持 16:9。点击 Agent 卡片开始观看，用 DSH 右上角的全屏按钮展开页面。退出全屏后回到原会话。只有点击「接管」才会取得任务控制权。

![DSH 全屏观看 Ego Lite 任务](docs/screenshots/view-full.png)

[全屏总览](docs/screenshots/fullscreen.png) · [侧栏观看](docs/screenshots/view-side.png)

截图来自 Linux 上的 DSH Web 0.4.0-rc.1 和独立的 Ego Lite 实例。两张旅行页面均为本地演示内容。

## 在可信的 Linux 主机上安装

已在 DSH Web `0.4.0-rc.1` 和 `0.3.0-rc.5` 上测试。需要 Node `^24.22.3 || >=26.13.1`、pnpm、Python 3.11 以上，以及同一系统账户下已完成首次设置并正在运行的 Ego Lite。安装 Poppler 的 `pdftocairo` 后可用打印预览。

先停止 DSH，在 tgz 所在目录执行以下命令。请保留原安装包，方便 pnpm 以后重装。

```sh
pkg="$PWD/dsh-ego-spaces-0.1.0.tgz"
venv="$HOME/.local/share/dsh-ego-spaces/venv"
python3 -m venv "$venv"
tar -xOzf "$pkg" package/requirements.txt | "$venv/bin/python" -m pip install -r /dev/stdin
dsh plugin --profile web add "$pkg"
export EGO_SPACES_PYTHON="$venv/bin/python"
dsh web
```

以后启动 DSH 时也要提供 `EGO_SPACES_PYTHON`，未设置时使用隔离模式的 `python3`。找不到命令时，将 `EGO_SPACES_CLI` 设为 `ego-browser` 的绝对路径。如使用命名服务，将 `EGO_SPACES_SERVER` 设成浏览器的 `--ego-server-name` 值。启动 Ego 后可直接刷新列表，修改环境变量后需重启 DSH。卸载时停止 DSH 后执行 `dsh plugin --profile web remove dsh-ego-spaces`。

## 访问范围

只在私人可信的 DSH 实例启用。能通过 DSH 鉴权并调用这些接口的客户端共用后端浏览器，可能看到页面图像和标题，也可能操作已登录的会话。浏览器配置决定新建空间的登录环境。默认 Linux 实例会将本机已有的配置头像缩小至最多 64 像素，随空间列表发送至已认证的 DSH 客户端。缺少图片或使用命名实例时显示首字母。密码等敏感信息请直接在 Ego 里输入。插件不向模型注册工具。浏览器会话存储中会保存上次选择的空间标识。

插件通过 DSH 的 `/api/dsh-ego-spaces/` 路由和标准输入输出访问独立 Python 进程。FastAPI 在进程内校验请求。前端使用长轮询，Python 与 Ego CLI 使用短时、双向校验的 Unix 套接字。插件不另开 TCP 监听端口。实时会话空闲 12 秒后过期。若未能确认交还控制权，请在 Ego 中核对。

## 开发和验证

压缩包内含预构建客户端、源码、构建脚本及测试。解包后在 `package` 目录使用上面的 Python 环境，依次执行 `npm install`、`npm run build`、`npm test`、`npm pack`。执行 `CHROME_BIN=/usr/bin/google-chrome-stable npm run test:web` 可在临时 HOME 和新建的无头浏览器中离线安装并测试 DSH Web。需要 `xdg-user-dir` 和可用的 Chrome，或由 Playwright 安装的 Chromium。该测试将 CLI 指向不存在的路径，检查鉴权和缺失提示，再用模拟空间列表验证首次打开总览、配置选择、侧栏布局和全屏模式。另一次 Linux 隔离联调使用真实 Ego Lite 验证了默认发现、连续画面、观看时禁止点击、接管点击和交还后的页面状态。桌面壳和其他系统尚未验证。

## 许可与品牌

使用 Apache-2.0 许可，详见 [LICENSE](LICENSE) 和 [NOTICE](NOTICE)。这是独立社区项目，与 DeepSeek、Ego Lite、Citro Labs 和 Nous Research 没有隶属或官方背书关系。各品牌及商标归各自权利人所有。