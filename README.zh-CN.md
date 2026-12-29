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

[安装、操作与隐私说明](plugins/ego-spaces/README.zh-CN.md) · [English guide](plugins/ego-spaces/README.md)

## 开发

[Hermes 插件目录](plugins/ego-spaces/) 包含浏览器桥接代码、界面源码、测试和编译好的桌面入口。请在该目录中运行构建和测试。

[Apache 2.0 许可证](LICENSE) · [商标说明](NOTICE)