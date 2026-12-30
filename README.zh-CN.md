![Ego Spaces](docs/hero.png)

[English](README.md)

# Ego Spaces

在 [Ego Lite](https://lite.ego.app/) 里跟着看 Agent 浏览网页。遇到需要你操作的步骤，接管当前标签页，处理完再交还，Agent 就能从你停下的地方继续。

![在 Hermes Desktop 里观看 Agent 的实时页面](plugins/ego-spaces/docs/screenshots/03-watch.png)

## Hermes Desktop

在运行 Hermes 后端的电脑上安装 Ego Lite，用同一系统账号完成首次设置并保持浏览器运行。请只在可信的私人后端启用。能访问插件的客户端可以看到并操作已登录的网页。

```sh
hermes plugins install Vocllum/ego-spaces/plugins/ego-spaces --no-enable
hermes plugins enable ego-spaces --no-allow-tool-override
```

重启后端，重新打开 Hermes Desktop。点击侧栏里的 **Ego Spaces**，按 **Alt+S** 查看所有空间。

[安装、操作与隐私说明](plugins/ego-spaces/README.zh-CN.md) · [English guide](plugins/ego-spaces/README.md) · [下载 Hermes 0.1.0](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/ego-spaces-hermes-0.1.0.zip)

## DeepSeek Harness

在 Linux 上的 DSH Web 会话中，从右侧栏打开 **Ego Spaces**。可以边聊天边看 Agent 浏览网页，也可以切到全屏接管。使用 DSH 后端所在机器上的 Ego Lite，安装前请先阅读访问范围说明。

[下载 DSH 0.1.0](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/dsh-ego-spaces-0.1.0.tgz) · [安装与隐私说明](plugins/dsh-ego-spaces/README.zh.md)

![DSH 右侧栏中的空间总览](plugins/dsh-ego-spaces/docs/screenshots/sidebar.png)

## 开发

`plugins/` 下的两个目录都包含各自的源码、测试和编译好的界面，可单独构建。要同时构建两个插件，请下载[包含共享核心和打包脚本的源码包](https://github.com/Vocllum/ego-spaces/releases/download/v0.1.0/Ego-Spaces-source-0.1.0.zip)。

[Apache 2.0 许可证](LICENSE) · [商标说明](NOTICE)
