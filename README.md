![Ego Spaces — Watch · Take over · Hand back](docs/hero.png)

[简体中文](README.zh-CN.md)

# Ego Spaces

Follow an agent’s work in [Ego Lite](https://lite.ego.app/). When a page needs your input, take over the same tab, finish that step and hand it back. The agent can continue with the page exactly where you left it.

![Watching an agent browse in Hermes Desktop](plugins/ego-spaces/docs/screenshots/03-watch.png)

## Hermes Desktop

Install Ego Lite on the machine running your Hermes backend. Finish setup and leave the browser running under the same OS account as Hermes. Use a private backend. Anyone authorized to use the plugin can see and operate browser sessions, including signed-in sites.

```sh
hermes plugins install Vocllum/ego-spaces/plugins/ego-spaces --no-enable
hermes plugins enable ego-spaces --no-allow-tool-override
```

Restart the backend and reopen Hermes Desktop. Choose **Ego Spaces** in the sidebar. Use **Alt+S** to see the spaces in your browser.

[Setup, controls and privacy](plugins/ego-spaces/README.md) · [中文使用说明](plugins/ego-spaces/README.zh-CN.md)

## Development

The [Hermes plugin](plugins/ego-spaces/) is self-contained. Its published directory includes the browser bridge, source, tests and compiled Desktop entry. Run the build and tests from that directory.

[Apache 2.0](LICENSE) · [Trademark notice](NOTICE)