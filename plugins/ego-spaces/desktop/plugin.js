// src/plugin.jsx
import * as React from "react";
import * as sdk from "@hermes/plugin-sdk";

// src/i18n.js
var PLUGIN_ID = "ego-spaces";
var enFaults = {
  elevated: "Ego Lite refused an administrator connection. Restart the Hermes backend as a standard user.",
  expired: "The live session ended. Reconnect to continue.",
  missing_cli: "Install Ego Lite on the Hermes backend or set EGO_SPACES_CLI to the absolute path of the Ego Lite CLI.",
  incompatible: "Update the Ego Lite CLI on the Hermes backend and complete the first-run setup in Ego Lite.",
  profile_disabled: "To use a named Hermes profile, set EGO_SPACES_ALLOW_PROFILE to the absolute path of that profile’s directory.",
  offline: "Start Ego Lite on the backend host as the same user that runs Hermes.",
  unsupported: "Ego Spaces does not support the operating system on this backend.",
  busy: "The browser is busy. Try again.",
  api: "Connection lost. Try again.",
  changed: "The space or tab changed. Refresh to continue.",
  protected: "This tab or space is protected. Manage it in Ego Lite.",
  retained: "Ego Lite kept some tabs open. Check the space.",
  duplicate: "A space with this name already exists. Choose another name.",
  no_page: "No page to preview. Only HTTP and HTTPS pages are supported.",
  no_frame: "No image received. Open the Ego Lite window on the backend host and reconnect.",
  private: "Check who has control in Ego Lite before trying again.",
  return_unknown: "Couldn’t confirm that control was returned. Check Ego Lite.",
  outdated: "Update Ego Spaces on the Hermes backend to enable live view.",
  navigation: "Couldn’t open the page. Check the address or network connection.",
  address: "Enter a full HTTP or HTTPS address.",
  history: "No page available in the browsing history.",
  focus: "Click a text field on the page first.",
  sensitive: "Enter sensitive information directly in Ego Lite.",
  unknown: "Couldn’t confirm the result. The space list has been refreshed."
};
var en = {
  ...enFaults,
  pageInput: "Keyboard input for the page",
  unnamedSpace: (id) => `Space ${id}`,
  spaceName: "Space name",
  optionalName: "Space name (optional)",
  spaceType: "Space type",
  personalSpace: "Personal space",
  taskSpace: "Task space",
  chooseProfile: "Choose a profile",
  cancel: "Cancel",
  create: "Create",
  switchSpaces: "Switch spaces",
  overview: "Spaces overview",
  allProfiles: "All profiles",
  stalePreview: "Previous preview",
  refresh: "Refresh spaces",
  returnToPage: "Back to current page",
  newTab: "New tab",
  printPreview: "Print preview",
  running: "Running",
  needsAction: "Needs attention",
  personal: "Personal",
  closeSpace: "Close space",
  newSpace: "New space",
  newProfile: "Profile for new space",
  newOptions: "New space options",
  fullscreenUnavailable: "Full screen is unavailable in this window.",
  pasteLimit: "Paste up to 1,500 characters at a time.",
  returnToAI: "Return to Agent",
  tabList: "Tab list",
  tabs: "Browser tabs",
  closeCurrentTab: "Close this tab",
  openTab: "Open a new tab",
  exitFullscreen: "Exit full screen",
  fullscreen: "Full screen",
  back: "Back",
  forward: "Forward",
  reload: "Reload page",
  reconnect: "Reconnect live view",
  startLive: "Start live view",
  webAddress: "Web address",
  search: "Enter an address or search Google",
  cancelEntry: "Cancel editing",
  go: "Go to page",
  enterAddress: "Enter an address",
  youControl: "You’re in control",
  transferring: "Switching control",
  gettingFrame: "Loading live view",
  waitingPage: "Waiting for page",
  fit: "Fit to window",
  actualSize: "Actual size",
  stopLive: "Stop live view",
  switchProfile: "Switch profile",
  avatar: "U",
  loading: "Loading spaces…",
  chooseSpace: "Select a space",
  waitingFrame: "Connected. Waiting for the first frame…",
  connecting: "Connecting to Ego Lite…",
  selectTab: "Select a tab above",
  openPage: "Enter an address above to open a page",
  takeOverTab: "Take over to enter an address in this new tab",
  connectLive: "Connect to live view",
  stopped: "Disconnected",
  paused: "Live view paused",
  drag: "Drag to move the controls. Double-click to reset.",
  aiControl: "Agent is in control",
  waitingForYou: "Waiting for you",
  watchTabs: "Following the agent. Take over to switch tabs.",
  takeOver: "Take over",
  endTask: "End task",
  waitingHermes: "Waiting for Hermes to connect…",
  controlGranted: "You now have control",
  defaultName: (n) => `New space ${n}`,
  spaceCount: (n) => `${n} ${n === 1 ? "space" : "spaces"}`,
  tabCount: (n) => `${n} ${n === 1 ? "tab" : "tabs"}`,
  closeNamedSpace: (name) => `Close space ${name}`,
  closeNamedTab: (name) => `Close tab ${name}`
};
var zhFaults = {
  elevated: "Ego Lite 拒绝了管理员连接。请以普通用户身份重新启动 Hermes 后端。",
  expired: "实时连接已结束，请重新连接。",
  missing_cli: "请在 Hermes 后端安装 Ego Lite，或将 EGO_SPACES_CLI 设为 Ego Lite 命令行工具的绝对路径。",
  incompatible: "请更新 Hermes 后端的 Ego Lite 命令行工具，并在 Ego Lite 中完成首次启动设置。",
  profile_disabled: "使用命名的 Hermes 配置时，请将 EGO_SPACES_ALLOW_PROFILE 设为该配置目录的绝对路径。",
  offline: "请在后端主机上用运行 Hermes 的同一用户启动 Ego Lite。",
  unsupported: "Ego Spaces 暂不支持此后端的操作系统。",
  busy: "浏览器繁忙，请重试。",
  api: "连接中断，请重试。",
  changed: "空间或标签页已变化，请刷新。",
  protected: "浏览器保护了此标签页或空间，请在 Ego Lite 中操作。",
  retained: "Ego Lite 保留了部分标签页，请核对空间。",
  duplicate: "已有同名空间，请换个名字。",
  no_page: "暂无可预览的网页，仅支持 HTTP 和 HTTPS。",
  no_frame: "未收到画面。请在后端主机上打开 Ego Lite 窗口后重新连接。",
  private: "当前空间不允许此操作，请在 Ego Lite 中检查控制权。",
  return_unknown: "无法确认控制权已归还，请在 Ego Lite 中核对。",
  outdated: "请更新 Hermes 后端的 Ego Spaces 以启用实时查看。",
  navigation: "网页未能打开，请检查网址或网络。",
  address: "请输入完整的 HTTP 或 HTTPS 网页地址。",
  history: "没有可访问的网页记录。",
  focus: "请先点击网页中的输入框。",
  sensitive: "请在 Ego Lite 中输入敏感信息。",
  unknown: "操作结果未确认，已重新获取空间列表。"
};
var zh = {
  ...zhFaults,
  pageInput: "网页键盘输入",
  unnamedSpace: (id) => `空间 ${id}`,
  spaceName: "空间名称",
  optionalName: "空间名称（可选）",
  spaceType: "空间类型",
  personalSpace: "个人空间",
  taskSpace: "任务空间",
  chooseProfile: "选择浏览器配置",
  cancel: "取消",
  create: "新建",
  switchSpaces: "切换空间",
  overview: "空间总览",
  allProfiles: "全部浏览器配置",
  stalePreview: "上次预览，尚未更新",
  refresh: "刷新空间",
  returnToPage: "返回当前网页",
  newTab: "新标签页",
  printPreview: "打印预览",
  running: "运行中",
  needsAction: "需要处理",
  personal: "个人",
  closeSpace: "关闭空间",
  newSpace: "新建空间",
  newProfile: "新空间的浏览器配置",
  newOptions: "新建空间选项",
  fullscreenUnavailable: "当前窗口无法全屏",
  pasteLimit: "一次最多粘贴 1500 个字符",
  returnToAI: "交还给 Agent",
  tabList: "标签列表",
  tabs: "网页标签",
  closeCurrentTab: "关闭此标签页",
  openTab: "打开新标签页",
  exitFullscreen: "退出全屏",
  fullscreen: "全屏查看",
  back: "后退",
  forward: "前进",
  reload: "重新加载网页",
  reconnect: "重新连接画面",
  startLive: "开始实时查看",
  webAddress: "网页地址",
  search: "输入网址或使用 Google 搜索",
  cancelEntry: "取消输入",
  go: "前往网页",
  enterAddress: "输入网址",
  youControl: "你正在控制",
  transferring: "正在切换控制权",
  gettingFrame: "正在获取画面",
  waitingPage: "等待网页",
  fit: "适应窗口",
  actualSize: "原图大小",
  stopLive: "停止实时查看",
  switchProfile: "切换浏览器配置",
  avatar: "我",
  loading: "正在读取空间…",
  chooseSpace: "请选择一个空间",
  waitingFrame: "已连接，正在等待网页首帧…",
  connecting: "正在连接 Ego Lite…",
  selectTab: "从上方选择一个网页标签",
  openPage: "从上方输入网址打开网页",
  takeOverTab: "新标签页，接管后可以输入网址",
  connectLive: "连接实时画面",
  stopped: "连接已停止",
  paused: "已暂停查看",
  drag: "拖动控制条，双击复位",
  aiControl: "Agent 正在控制",
  waitingForYou: "等待你处理",
  watchTabs: "正在跟随 Agent，接管后可切换标签页",
  takeOver: "接管",
  endTask: "终止任务",
  waitingHermes: "等待 Hermes 连接…",
  controlGranted: "已交给你",
  defaultName: (n) => `新空间 ${n}`,
  spaceCount: (n) => `${n} 个空间`,
  tabCount: (n) => `${n} 个标签页`,
  closeNamedSpace: (name) => `关闭空间 ${name}`,
  closeNamedTab: (name) => `关闭标签页 ${name}`
};
function faultKey(code, fallback = "unknown") {
  return typeof code === "string" && Object.hasOwn(enFaults, code) ? code : fallback;
}
var bundles = { en, zh };
function fallbackTranslator(locale) {
  const messages = /^zh(?:[-_]|$)/i.test(locale) ? zh : en;
  return (key, ...args) => {
    const value = messages[key] ?? en[key];
    return typeof value === "function" ? value(...args) : value ?? key;
  };
}
function registerI18n(ctx, usePluginI18n2) {
  if (ctx.i18n?.register) {
    ctx.i18n.register(bundles);
    if (usePluginI18n2) return () => usePluginI18n2(PLUGIN_ID);
    if (ctx.i18n.t) return () => ctx.i18n.t;
  }
  const translate = fallbackTranslator(
    globalThis.document?.documentElement?.lang || globalThis.navigator?.language
  );
  return () => translate;
}

// src/live.js
var releasing = Promise.resolve();
var waitForRelease = () => releasing;
function connectLive(ctx, valid, space, mode, update, fail, listing = 0, viewport) {
  const requested = performance.now();
  let sent, opened, received, reported = false;
  let ended = false, session, dispose, fallback, timer, ack = 0, lastPush = 0, polling = false, stopPromise;
  const post = (action, body = {}) => ctx.rest("/live/" + action, {
    method: "POST",
    timeoutMs: action === "stop" ? 16e3 : 12e3,
    body: { session, ...body }
  });
  const active = () => !ended && valid();
  function close() {
    if (stopPromise) return stopPromise;
    ended = true;
    clearInterval(timer);
    clearTimeout(fallback);
    dispose?.();
    stopPromise = opening.then(async () => {
      if (!session) return {};
      if (!valid()) return { fault: "return_unknown" };
      try {
        return await post("stop");
      } catch {
        return { fault: "return_unknown" };
      }
    });
    releasing = stopPromise;
    return stopPromise;
  }
  function lost(fault) {
    if (active()) {
      close();
      fail(fault || "api");
    }
  }
  function receive(msg) {
    if (!active()) return;
    if (msg.fault && msg.fault !== "no_page") return lost(msg.fault);
    if (msg.idle || !msg.seq || msg.seq <= ack) return;
    ack = msg.seq;
    if (msg.image && !received) received = performance.now();
    update({ ...msg, stamp: Date.now(), kind: "screen", pending: !msg.image && !msg.fault });
  }
  async function pull() {
    if (polling) return;
    polling = true;
    try {
      while (active() && Date.now() - lastPush > 3400) {
        const msg = await post("next", { after: ack });
        receive(msg);
      }
    } catch {
      if (Date.now() - lastPush > 3400) lost("api");
    } finally {
      polling = false;
    }
  }
  let keeping = false;
  async function heartbeat() {
    if (!active() || keeping) return;
    keeping = true;
    try {
      const v = await post("keep");
      if (!v.ok) lost(v.fault);
      else pull();
    } catch {
      lost("api");
    } finally {
      keeping = false;
    }
  }
  const opening = releasing.then(async () => {
    if (!active()) return;
    try {
      sent = performance.now();
      const result = await post("start", {
        id: space.id,
        key: space.key,
        confirmed: true,
        mode,
        viewport
      });
      if (!result?.session) return lost(result?.fault);
      opened = performance.now();
      session = result.session;
      if (!active()) return;
      if (result.first?.seq) receive(result.first);
      if (!active()) return;
      try {
        dispose = ctx.socket?.(
          "/live/events?channel=" + result.channel + "&after=" + ack,
          (msg) => {
            lastPush = Date.now();
            receive(msg);
          }
        );
      } catch {
      }
      timer = setInterval(heartbeat, 3e3);
      if (dispose && result.first?.image) fallback = setTimeout(pull, 180);
      else pull();
    } catch {
      lost("api");
    }
  });
  const inputs = [];
  let flushing = false;
  async function drain() {
    if (flushing) return;
    flushing = true;
    try {
      while (inputs.length) {
        const { data, listeners } = inputs.shift();
        let reply = { fault: "expired" };
        if (active() && session) {
          try {
            reply = await post("input", data);
          } catch {
            lost("unknown");
            reply = { fault: "unknown" };
          }
        }
        for (const resolve of listeners) resolve(reply);
      }
    } finally {
      flushing = false;
    }
  }
  return {
    close,
    painted() {
      if (!active() || !received || reported) return;
      reported = true;
      const timing = {
        listing,
        wait: Math.round(sent - requested),
        start: Math.round(opened - sent),
        receive: Math.round(received - opened),
        decode: Math.round(performance.now() - received)
      };
      post("painted", timing).catch(() => {
      });
      return Object.values(timing).join(" / ");
    },
    input(op, params) {
      if (!active() || !session) return Promise.resolve({ fault: "expired" });
      return new Promise((resolve) => {
        const prev = inputs.at(-1);
        const adjacent = prev?.data.op === op && prev.data.tab === params.tab;
        if (adjacent && op === "type" && prev.data.text.length + params.text.length <= 1500) {
          prev.data.text += params.text;
          prev.listeners.push(resolve);
        } else if (adjacent && (op === "hover" || op === "resize")) {
          prev.data = { op, ...params };
          prev.listeners.push(resolve);
        } else if (adjacent && op === "wheel" && Math.sign(prev.data.delta) === Math.sign(params.delta) && Math.abs(prev.data.delta + params.delta) <= 3e3) {
          prev.data.delta += params.delta;
          prev.listeners.push(resolve);
        } else inputs.push({ data: { op, ...params }, listeners: [resolve] });
        drain();
      });
    }
  };
}

// src/store.js
var setupFaults = /* @__PURE__ */ new Set([
  "offline",
  "missing_cli",
  "profile_disabled",
  "incompatible",
  "elevated",
  "unsupported"
]);
var ref = (s) => ({ id: s.id, key: s.key });
var itemsFor = (items, filter) => items.filter((s) => !filter || s.profileId === filter);
var visible = (state) => itemsFor(state.items, state.filter);
var sort = (s) => s.agent ? 0 : s.delegated ? 1 : 2;
var empty = () => ({
  items: [],
  profiles: [],
  frames: {},
  selected: null,
  filter: "",
  error: "",
  loading: false,
  ready: false,
  modern: false,
  streaming: false,
  sending: false,
  notice: ""
});
function createStore(ctx, valid) {
  let state = empty(), live = true, queued = false, overview = false, epoch = 0, queue = [], running = 0, refreshTimer;
  const jobs = /* @__PURE__ */ new Map(), listeners = /* @__PURE__ */ new Set();
  const active = () => live && valid();
  function set(change) {
    if (active()) {
      state = { ...state, ...change };
      for (const f of listeners) f();
    }
  }
  const call = (path2, body) => {
    if (!active()) throw Error("disconnected");
    return ctx.rest(path2, {
      timeoutMs: 33e3,
      ...body ? { method: "POST", body } : {}
    });
  };
  function cancel() {
    epoch++;
    queue = [];
    jobs.clear();
    clearTimeout(refreshTimer);
  }
  function drain() {
    while (active() && running < 1 && queue.length) {
      const job = queue.shift();
      if (jobs.get(job.key) !== job) continue;
      running++;
      job.run().finally(() => {
        running--;
        if (jobs.get(job.key) === job) jobs.delete(job.key);
        drain();
      });
    }
  }
  function frame(s, big, tab, force = false) {
    if (!active() || !s?.agent || state.sending || state.error || !state.items.some((x) => x.key === s.key && x.agent))
      return;
    const key = s.key, old = state.frames[key], prior = jobs.get(key);
    if (prior && prior.tab === tab) {
      prior.big ||= big;
      return;
    }
    if (!force && !prior && old?.image && !old.fault && !old.stale && (!big || old.big) && (!tab || old.tab === tab))
      return;
    if (prior && prior.tab && force && !tab) return;
    const job = {
      key,
      big,
      tab,
      async run() {
        const stillValid = () => active() && jobs.get(key) === job && state.items.some((v) => v.key === key && v.agent);
        let out;
        for (let attempt = 0; attempt < 2; attempt++) {
          if (!stillValid()) return;
          try {
            out = await call("/frame", {
              ...ref(s),
              size: job.big ? "large" : "small",
              ...tab ? { tab } : {}
            });
          } catch {
            out = { fault: "api" };
          }
          if (!stillValid()) return;
          if (attempt || tab || !["busy"].includes(out?.fault)) break;
          await new Promise((resolve) => setTimeout(resolve, 420));
        }
        if (!stillValid()) return;
        const stale = old?.image && (out?.fault === "busy" || out?.fault === "no_frame" && old.tab && old.tab === out.tab);
        if (stale)
          set({ frames: { ...state.frames, [key]: { ...old, pending: false, stale: true } } });
        else
          set({
            frames: {
              ...state.frames,
              [key]: { ...out, big: job.big, requested: tab, stamp: Date.now() }
            }
          });
      }
    };
    jobs.set(key, job);
    const keep = !tab || old?.tab === tab;
    set({
      frames: {
        ...state.frames,
        [key]: {
          ...keep ? old : { tabs: old?.tabs },
          pending: true,
          requested: tab,
          fault: null
        }
      }
    });
    if (big) queue.unshift(job);
    else queue.push(job);
    drain();
  }
  function draw(force = false) {
    if (state.streaming && !overview) return;
    const items = visible(state), selected = items.find((s) => s.key === state.selected);
    if (selected && !state.streaming) frame(selected, true, void 0, true);
    for (const s of items) if (s !== selected || overview) frame(s, false, void 0, force);
  }
  async function refresh(retry = true, force = false) {
    if (!active()) return;
    if (state.loading || state.sending) {
      queued = true;
      return;
    }
    clearTimeout(refreshTimer);
    const start = epoch, requested = performance.now();
    set({ loading: true });
    try {
      let r;
      try {
        r = await call("/spaces");
      } catch {
        r = { fault: "api" };
      }
      if (!active() || start !== epoch) return;
      if (r?.fault === "busy" && state.ready && !state.error) {
        if (retry) refreshTimer = setTimeout(() => refresh(false, force), 400);
        else {
          const frames2 = {};
          for (const [key, frame2] of Object.entries(state.frames))
            frames2[key] = { ...frame2, stale: true };
          set({ frames: frames2, notice: "busy" });
        }
        return;
      }
      if (!Array.isArray(r?.spaces)) {
        cancel();
        if (setupFaults.has(r?.fault)) set({ ...empty(), ready: true, error: r.fault });
        else {
          set({ frames: {}, error: faultKey(r?.fault, "api") });
          if (retry) refreshTimer = setTimeout(() => refresh(false), 900);
        }
        return;
      }
      const items = r.spaces.sort((a, b) => sort(a) - sort(b)), frames = {};
      for (const s of items) {
        const prev = state.items.find((x) => x.key === s.key);
        if (!prev || prev.agent !== s.agent) {
          jobs.delete(s.key);
          continue;
        }
        const f = state.frames[s.key];
        if (f && (s.agent || (s.personal || s.delegated) && f.returned)) frames[s.key] = f;
      }
      for (const key of jobs.keys())
        if (!items.some((s) => s.key === key && s.agent)) jobs.delete(key);
      const profiles = r.profiles || [];
      for (const s of items)
        if (s.profileId && !profiles.some((p) => p.id === s.profileId))
          profiles.push({ id: s.profileId, name: s.profile, missing: true });
      const filter = profiles.some((p) => p.id === state.filter) ? state.filter : "";
      const selected = items.some((s) => s.key === state.selected) ? state.selected : null;
      set({
        items,
        frames,
        profiles,
        selected,
        filter,
        notice: state.selected && !selected && overview ? "changed" : state.notice === "busy" ? "" : state.notice,
        ready: true,
        error: "",
        listing: Math.round(performance.now() - requested),
        adaptive: r.version >= 6,
        nativeClose: r.version >= 7,
        modern: r.version >= 3,
        streaming: r.version >= 4
      });
      draw(force);
    } finally {
      if (active()) {
        set({ loading: false });
        if (queued && !state.sending) {
          queued = false;
          refresh();
        }
      }
    }
  }
  function clearPrivate() {
    return Object.fromEntries(Object.entries(state.frames).filter(([, f]) => !f.returned));
  }
  function select(s) {
    if (state.sending || state.error || !state.items.some((x) => x.key === s.key)) return;
    set({
      selected: s.key,
      filter: state.filter && state.filter !== s.profileId ? "" : state.filter,
      frames: s.key === state.selected ? state.frames : clearPrivate(),
      notice: ""
    });
    if (!state.streaming) frame(s, true);
  }
  async function act(path2, s, params = {}) {
    if (state.sending || state.error || !active() || s && !state.items.some((x) => x.key === s.key))
      return { fault: "busy" };
    cancel();
    const frames = clearPrivate();
    if (s) delete frames[s.key];
    set({ sending: true, loading: false, notice: "", frames });
    let r;
    try {
      if (path2 === "/close") {
        await waitForRelease();
        const check = await call("/review", ref(s));
        r = params.onlyTab && check?.review && params.onlyTab !== check.onlyTab ? { fault: "changed" } : check?.review ? await call("/close", { ...ref(s), review: check.review, confirmed: true }) : check || { fault: "unknown" };
      } else r = await call(path2, { ...s ? ref(s) : {}, ...params });
    } catch {
      r = { fault: "unknown" };
    }
    if (!active()) return { fault: "changed" };
    const target = r?.space;
    if (path2 === "/control" && r?.ok && s && target?.id === s.id && target.profileId === s.profileId && target.key && !target.personal && target.agent === (params.action === "resume") && target.delegated === (params.action === "handoff")) {
      const items = state.items.map((x) => x.key === s.key ? target : x).sort((a, b) => sort(a) - sort(b));
      const selected = state.selected === s.key ? target.key : state.selected;
      queued = false;
      set({ items, selected, sending: false, notice: "" });
      if (!state.streaming) frame(target, true);
      return r;
    }
    set({ sending: false, notice: r?.fault ? faultKey(r.fault) : "" });
    queued = false;
    await refresh();
    if (!active()) return { fault: "changed" };
    if (r?.ok && (path2 === "/create" || path2 === "/control")) {
      const target2 = state.items.find((x) => x.id === (r.id ?? s?.id));
      if (target2) {
        set({
          selected: target2.key,
          filter: state.filter && target2.profileId !== state.filter ? "" : state.filter
        });
        if (!state.streaming) frame(target2, true);
      }
    }
    return r;
  }
  return {
    get: () => state,
    subscribe: (f) => {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    refresh,
    reload: () => refresh(true, true),
    overview(value) {
      overview = value;
      if (value) draw();
      else {
        queue = [];
        jobs.clear();
      }
    },
    select,
    act,
    frame,
    filter: (id) => {
      if (!state.sending) {
        cancel();
        set({ filter: id, frames: {}, loading: false, notice: "" });
        draw();
      }
    },
    connect: (s, mode, update, fail, viewport) => connectLive(
      ctx,
      valid,
      s,
      mode,
      update,
      fail,
      state.listing,
      state.adaptive ? viewport : void 0
    ),
    thumbnail(s, frame2) {
      if (s.agent && state.selected === s.key && frame2.image)
        set({ frames: { ...state.frames, [s.key]: { ...frame2, big: true } } });
    },
    forget: () => {
      if (!state.sending) set({ frames: clearPrivate(), notice: "" });
    },
    clear: () => set({ selected: null, frames: clearPrivate(), notice: "" }),
    dispose() {
      live = false;
      cancel();
      listeners.clear();
      state = empty();
    }
  };
}

// src/pixel.js
var path = "M4 3h7v2h-7z M4 19h7v2h-7z M2 5h2v2h-2z M2 17h2v2h-2z M0 7h2v10h-2z M11 5h2v2h-2z M11 17h2v2h-2z M9 7h2v2h-2z M9 15h2v2h-2z M8 9h2v6h-2z M13 7h2v2h-2z M13 15h2v2h-2z M14 9h2v6h-2z M13 3h3v2h-3z M13 19h3v2h-3z M16 5h2v2h-2z M16 17h2v2h-2z M18 7h2v10h-2z M22 5h2v14h-2z";
var mark = "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="${path}"/></svg>`
);
var glyph = "ego-spaces-pixel";
function installMark(ctx) {
  const sheet = document.createElement("style");
  sheet.textContent = `i.codicon.codicon-${glyph}{width:1em;height:1em;display:inline-block;flex:none;background-color:currentColor;mask:url("${mark}") center/contain no-repeat}i.codicon.codicon-${glyph}::before{content:none}`;
  document.head.appendChild(sheet);
  ctx.onDispose(() => sheet.remove());
}

// src/panel.css
var panel_default = ".ego-spaces-v2 {\n  --ink: var(--ui-text-primary, var(--foreground));\n  --sub: var(--ui-text-secondary, var(--muted-foreground));\n  --edge: color-mix(in srgb, var(--ink) 11%, transparent);\n  --hover: color-mix(in srgb, var(--ink) 7%, transparent);\n  --surface: color-mix(in srgb, var(--ink) 4%, transparent);\n  --blue: var(--ui-info, var(--ui-accent));\n  --accent: var(--ui-accent, var(--accent));\n  height: 100%;\n  min-height: 0;\n  min-width: 0;\n  color: var(--ink);\n  font-family: inherit;\n  font-size: 13px;\n  line-height: 1.45;\n  overflow: hidden;\n  * {\n    box-sizing: border-box;\n  }\n  button,\n  input,\n  select {\n    font: inherit;\n    color: inherit;\n    min-width: 0;\n    border: none;\n    background: none;\n    padding: 0;\n    letter-spacing: inherit;\n  }\n  button,\n  select {\n    cursor: pointer;\n  }\n  button {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    transition:\n      background-color 0.13s,\n      box-shadow 0.13s,\n      color 0.13s;\n  }\n  button:disabled,\n  select:disabled {\n    opacity: 0.58;\n    cursor: default;\n  }\n  button:focus-visible,\n  input:focus-visible,\n  label:focus-within {\n    outline: 2px solid var(--accent);\n    outline-offset: 1px;\n  }\n  svg {\n    flex-shrink: 0;\n    display: block;\n  }\n  h2,\n  h3,\n  p,\n  ul {\n    margin: 0;\n    padding: 0;\n  }\n  h2,\n  h3,\n  strong,\n  b {\n    font-weight: 560;\n    color: var(--ink);\n    line-height: 1.4;\n  }\n  h2 {\n    font-size: 15px;\n    letter-spacing: -0.3px;\n  }\n  h3 {\n    font-size: 14px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    min-width: 0;\n  }\n  small,\n  .es-count {\n    font-size: 12px;\n    color: var(--sub);\n    font-variant-numeric: tabular-nums;\n  }\n  .es-root,\n  .es-page,\n  .es-rail,\n  .es-view {\n    display: flex;\n    min-height: 0;\n    min-width: 0;\n    height: 100%;\n    overflow: hidden;\n  }\n  .es-root {\n    width: 100%;\n  }\n  .es-page {\n    width: 100%;\n    flex: 1;\n  }\n  .es-view,\n  .es-rail {\n    flex-direction: column;\n    flex: 1;\n    container-type: inline-size;\n  }\n  header,\n  .es-tools,\n  .es-step,\n  .es-info,\n  .es-name,\n  .es-create > div,\n  .es-profile,\n  .es-alert {\n    display: flex;\n    align-items: center;\n    min-width: 0;\n  }\n  header {\n    padding: 10px 13px;\n    gap: 6px;\n    flex: none;\n    min-height: 50px;\n  }\n  header small {\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    max-width: 22%;\n  }\n  .es-rail header {\n    padding: 13px 13px 8px 17px;\n    gap: 5px;\n  }\n  .es-rail header h2 {\n    margin: 0 2px 0 4px;\n  }\n  .es-count {\n    font-size: 13px;\n  }\n  .es-fill {\n    flex: 1;\n  }\n  .es-btn {\n    height: 29px;\n    width: 29px;\n    flex-shrink: 0;\n    color: var(--sub);\n    border-radius: 8px;\n  }\n  .es-btn:hover:enabled,\n  .es-profile:hover,\n  .es-secondary:hover:enabled,\n  .es-symbol {\n    background: var(--hover);\n    color: var(--ink);\n  }\n  .es-btn:active:enabled {\n    transform: scale(0.95);\n  }\n  .spinning svg {\n    animation: es-spin 0.9s linear infinite;\n  }\n  .es-tools {\n    justify-content: space-between;\n    padding: 0 16px 8px;\n    flex: none;\n    font-size: 12px;\n    color: var(--sub);\n  }\n  .es-profile {\n    position: relative;\n    gap: 6px;\n    max-width: 80%;\n    padding: 5px 7px;\n    border-radius: 7px;\n    color: var(--sub);\n    background: var(--surface);\n    cursor: pointer;\n  }\n  .es-profile span,\n  .es-name strong,\n  .es-name span,\n  .es-info span,\n  .es-caption > small,\n  nav button span {\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .es-profile select {\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    opacity: 0;\n  }\n  .es-profile option {\n    background: var(--background);\n    color: var(--ink);\n  }\n  .es-symbol {\n    display: inline-grid;\n    place-items: center;\n    flex: none;\n    width: 33px;\n    height: 33px;\n    border-radius: 10px;\n    color: var(--sub);\n  }\n  .es-empty,\n  .es-private {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    gap: 10px;\n    text-align: center;\n    padding: 24px;\n    flex: 1;\n    min-height: 0;\n    overflow: auto;\n    color: var(--sub);\n    overflow-wrap: anywhere;\n  }\n  .es-empty svg {\n    opacity: 0.7;\n  }\n  .es-empty small {\n    max-width: 26em;\n  }\n  .es-empty button,\n  .es-private button {\n    margin-top: 8px;\n  }\n  .es-private {\n    display: grid;\n    place-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .es-private > div {\n    max-width: 340px;\n    width: 100%;\n  }\n  .es-private h2 {\n    margin: 12px 0 4px;\n    font-size: 18px;\n  }\n  .es-private .es-symbol {\n    height: 46px;\n    width: 46px;\n    border-radius: 15px;\n  }\n  .es-private ul {\n    margin: 20px 0 14px;\n  }\n  .es-private li {\n    display: flex;\n    gap: 10px;\n    text-align: left;\n    color: var(--ink);\n    padding: 10px;\n    align-items: center;\n    background: var(--surface);\n    margin: 4px 0;\n    border-radius: 9px;\n  }\n  .es-private p {\n    margin: 10px 0;\n  }\n  .es-view:fullscreen {\n    background: var(--background);\n    width: 100%;\n    height: 100%;\n    color: var(--ink);\n  }\n  .es-view header {\n    border-bottom: 1px solid var(--edge);\n    gap: 4px;\n  }\n  .es-view header h3 {\n    margin: 0 5px;\n  }\n  .es-step {\n    gap: 1px;\n    flex: none;\n  }\n  .es-step small {\n    max-width: none;\n  }\n  .es-info {\n    justify-content: space-between;\n    gap: 10px;\n    font-size: 11.5px;\n    color: var(--sub);\n    padding: 8px 15px;\n    flex: none;\n    font-variant-numeric: tabular-nums;\n  }\n  .es-info span + span {\n    flex-shrink: 0;\n  }\n  nav {\n    display: flex;\n    flex: none;\n    gap: 5px;\n    padding: 8px 12px 1px;\n    overflow: auto;\n    scrollbar-width: thin;\n  }\n  nav button {\n    max-width: 190px;\n    flex: none;\n    padding: 6px 10px;\n    color: var(--sub);\n    border-radius: 8px;\n    font-size: 12px;\n  }\n  nav button:hover,\n  nav button[aria-pressed='true'] {\n    color: var(--ink);\n    background: var(--hover);\n  }\n  .es-canvas {\n    flex: 1;\n    min-height: 0;\n    display: flex;\n    overflow: auto;\n    overscroll-behavior: contain;\n    padding: 4px 14px 0;\n  }\n  .es-canvas img {\n    display: block;\n    width: 100%;\n    height: 100%;\n    object-fit: contain;\n    cursor: zoom-in;\n    border-radius: 8px;\n    margin: auto;\n  }\n  .es-canvas.zoom img {\n    width: auto;\n    height: auto;\n    max-width: none;\n    max-height: none;\n    cursor: zoom-out;\n    flex: none;\n  }\n  footer {\n    display: flex;\n    align-items: center;\n    flex-direction: column;\n    gap: 10px;\n    flex: none;\n    padding: 12px 16px 17px;\n    text-align: center;\n    max-height: 66%;\n    overflow: auto;\n  }\n  footer:empty {\n    display: none;\n  }\n  .es-hand,\n  .es-secondary,\n  .es-primary {\n    padding: 7px 14px;\n    border-radius: 9px;\n    font-weight: 520;\n  }\n  .es-hand {\n    background: var(--ink);\n    color: var(--background);\n    border-radius: 22px;\n    padding: 9px 23px;\n    font-size: 14px;\n    box-shadow: 0 2px 10px var(--edge);\n  }\n  .es-secondary {\n    background: var(--surface);\n  }\n  .es-primary {\n    background: var(--ink);\n    color: var(--background);\n  }\n  .es-hand:hover,\n  .es-primary:hover {\n    opacity: 0.87;\n  }\n  .es-create {\n    padding: 13px 15px;\n    background: var(--surface);\n    border: 1px solid var(--edge);\n    border-radius: 13px;\n    width: min(100%, 400px);\n    text-align: left;\n    overflow-wrap: anywhere;\n  }\n  .es-create {\n    width: auto;\n    margin: 3px 13px 10px;\n    padding: 10px;\n    flex: none;\n  }\n  .es-create input {\n    display: block;\n    width: 100%;\n    background: var(--background);\n    border-radius: 7px;\n    padding: 7px 10px;\n    margin-bottom: 9px;\n  }\n  .es-create > div {\n    gap: 8px;\n    font-size: 12px;\n  }\n  .es-create label {\n    flex: 1;\n  }\n  .es-create .es-primary {\n    padding: 5px 10px;\n  }\n  .es-create small {\n    display: block;\n    margin-top: 8px;\n  }\n  .es-alert {\n    overflow-wrap: anywhere;\n    margin: 5px 14px 10px;\n    padding: 9px 10px;\n    border-radius: 9px;\n    background: var(--hover);\n    color: var(--sub);\n    font-size: 12px;\n    gap: 6px;\n    justify-content: space-between;\n  }\n  .es-alert button {\n    flex: none;\n    color: var(--ink);\n  }\n  @container (max-width:480px) {\n    .es-step,\n    .es-view header > small {\n      display: none;\n    }\n    .es-view header {\n      padding: 6px;\n      gap: 1px;\n    }\n    .es-info {\n      padding: 6px 9px;\n    }\n    .es-canvas {\n      padding: 4px 6px;\n    }\n    .es-private {\n      padding: 16px;\n    }\n  }\n\n  .es-top,\n  .es-fixes,\n  .es-address,\n  .es-url,\n  .es-actions,\n  .es-tab,\n  .es-type {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    min-width: 0;\n  }\n  .es-top {\n    padding: 6px 9px 0;\n    flex: none;\n    background: var(--surface);\n    gap: 8px;\n  }\n  .es-fixes {\n    flex: none;\n    margin-bottom: 4px;\n    gap: 2px;\n  }\n  .es-top nav {\n    display: flex;\n    flex: 1;\n    gap: 4px;\n    padding: 0;\n    align-items: center;\n    min-width: 0;\n    overflow: auto;\n    scrollbar-width: none;\n  }\n  .es-tab {\n    height: 34px;\n    max-width: min(232px, 85%);\n    min-width: min(128px, 75%);\n    flex: 0 1 192px;\n    color: var(--sub);\n    border-radius: 10px 10px 0 0;\n    position: relative;\n  }\n  .es-tab.current,\n  .es-tab:hover {\n    background: var(--hover);\n    color: var(--ink);\n  }\n  .es-tab > button:first-child,\n  .es-top nav > span {\n    justify-content: flex-start;\n    flex: 1;\n    max-width: 100%;\n    min-width: 0;\n    padding: 6px 12px;\n    gap: 8px;\n    font-size: 12px;\n  }\n  .es-top nav > span {\n    max-width: min(225px, 100%);\n  }\n  .es-tab > button:first-child:hover,\n  .es-tab > button:first-child[aria-pressed='true'] {\n    background: none;\n    color: inherit;\n  }\n  .es-tab span,\n  .es-url span {\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    min-width: 0;\n  }\n  .es-tab .es-btn {\n    width: 24px;\n    height: 24px;\n    margin-right: 5px;\n    padding: 0;\n  }\n  .es-address {\n    flex: none;\n    padding: 6px 10px 7px;\n    border-bottom: 1px solid var(--edge);\n    gap: 3px;\n  }\n  .es-url {\n    background: var(--surface);\n    border-radius: 16px;\n    flex: 1;\n    justify-content: flex-start;\n    gap: 9px;\n    height: 30px;\n    color: var(--sub);\n    padding: 0 12px;\n    margin: 0 4px;\n    font-size: 12px;\n    overflow: hidden;\n  }\n  .es-url input,\n  .es-type input {\n    flex: 1;\n    min-width: 0;\n    outline: none !important;\n  }\n  .es-url:focus-within,\n  .es-type:focus-within {\n    box-shadow: 0 0 0 1px var(--accent);\n  }\n  button.es-url:disabled {\n    opacity: 1;\n  }\n  .es-url small {\n    margin-left: auto;\n    white-space: nowrap;\n    font-size: 11px;\n    opacity: 0.85;\n  }\n  .es-url time {\n    margin-left: 6px;\n  }\n  .es-view:focus {\n    outline: none;\n  }\n  .es-view {\n    background: transparent;\n  }\n  .es-view:fullscreen {\n    background: var(--background);\n  }\n  .es-canvas {\n    padding: 0;\n    position: relative;\n    background: color-mix(in srgb, var(--ink) 2%, transparent);\n  }\n  .es-canvas img {\n    border-radius: 0;\n  }\n  .es-canvas.controlling img {\n    cursor: pointer;\n  }\n  .es-canvas img:focus {\n    outline: none;\n  }\n  .es-canvas[aria-busy='true'] img {\n    cursor: progress;\n  }\n  .es-actions {\n    justify-content: center;\n    flex-wrap: wrap;\n    gap: 8px;\n  }\n  .es-type {\n    background: var(--surface);\n    border-radius: 12px;\n    padding: 5px 6px 5px 14px;\n    gap: 12px;\n    width: min(100%, 560px);\n  }\n  .es-view footer {\n    padding: 10px 12px;\n    gap: 5px;\n  }\n  .es-hand {\n    font-size: 13px;\n    padding: 8px 19px;\n  }\n  .es-actions:empty {\n    display: none;\n  }\n  .es-view footer:has(.es-actions:only-child:empty) {\n    display: none;\n  }\n  @container (max-width:600px) {\n    .es-url time {\n      display: none;\n    }\n    .es-address {\n      padding: 5px 6px;\n      gap: 0;\n    }\n    .es-url {\n      padding: 0 8px;\n      gap: 4px;\n      margin: 0 2px;\n    }\n    .es-top {\n      padding: 4px 5px 0;\n      gap: 2px;\n    }\n    .es-fixes {\n      gap: 0;\n    }\n    .es-tab {\n      flex-shrink: 0;\n    }\n    .es-view .es-tab span {\n      font-size: 12px;\n    }\n  }\n  @container (max-width:410px) {\n    .es-url small {\n      display: none;\n    }\n    .es-view .es-btn {\n      width: 25px;\n    }\n    .es-actions {\n      gap: 3px;\n    }\n    .es-actions button {\n      font-size: 12px;\n      padding: 7px 10px;\n    }\n    .es-view .es-top nav > .es-tab {\n      max-width: calc(100% - 25px);\n    }\n  }\n\n  .es-page:fullscreen {\n    background: var(--background);\n  }\n  .es-task:active {\n    cursor: grabbing;\n  }\n  .es-overview {\n    width: 100%;\n    height: 100%;\n    overflow: auto;\n    container-type: inline-size;\n    background: var(--background);\n  }\n  .es-overview header {\n    display: grid;\n    grid-template-columns: 1fr auto 1fr;\n    position: sticky;\n    top: 0;\n    background: var(--background);\n    z-index: 3;\n    padding: 8px 18px;\n  }\n  .es-overview h2 {\n    font-size: 17px;\n    font-weight: 500;\n    color: var(--sub);\n    margin: 0;\n  }\n  .es-overview header > div {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    justify-self: end;\n  }\n  .es-overview .es-profile {\n    width: fit-content;\n  }\n  .es-overview .es-create {\n    width: min(460px, 94%);\n    margin: 8px auto;\n  }\n  .es-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(min(100%, 312px), 1fr));\n    gap: clamp(22px, 2.8cqw, 48px);\n    padding: 24px 5.5% 60px;\n    align-items: start;\n    max-width: 1860px;\n    margin: auto;\n  }\n  .es-card {\n    display: flex;\n    flex-direction: column;\n    align-items: stretch;\n    gap: 10px;\n    text-align: left;\n  }\n  .es-shot {\n    width: 100%;\n    aspect-ratio: var(--es-ratio, 16 / 9);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    gap: 12px;\n    position: relative;\n    background: var(--surface);\n    border-radius: 11px;\n    box-shadow: inset 0 0 0 1px var(--edge);\n    color: var(--sub);\n    overflow: hidden;\n  }\n  .es-shot > span {\n    max-width: 84%;\n    display: -webkit-box;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n    overflow: hidden;\n    text-align: center;\n    overflow-wrap: anywhere;\n  }\n  .es-shot img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    object-position: top center;\n    position: absolute;\n    inset: 0;\n  }\n  .es-card[aria-pressed='true'] .es-shot img {\n    object-fit: contain;\n    object-position: center;\n  }\n  .es-shot small {\n    position: absolute;\n    bottom: 6px;\n    left: 8px;\n    color: white;\n    background: #222b;\n    padding: 2px 5px;\n    border-radius: 4px;\n  }\n  .es-card.agent .es-shot:after,\n  .es-card.waiting .es-shot:after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    box-shadow: inset 0 0 22px #238dfeaa;\n    pointer-events: none;\n  }\n  .es-card:hover .es-shot {\n    outline: 2px solid var(--edge);\n    outline-offset: 3px;\n  }\n  .es-card[aria-pressed='true'] .es-shot {\n    outline: 4px solid color-mix(in srgb, var(--ink) 30%, transparent);\n    outline-offset: 3px;\n  }\n  .es-name {\n    padding: 0 10px;\n    gap: 7px;\n    font-size: 15px;\n  }\n  .es-name strong {\n    flex: 1;\n    font-weight: 500;\n  }\n  .es-name > span {\n    max-width: 32%;\n    color: var(--sub);\n  }\n  .es-name small {\n    font-size: 13px;\n    border-radius: 5px;\n    padding: 1px 5px;\n    background: var(--hover);\n    white-space: nowrap;\n  }\n  .agent .es-name small {\n    background: #c6dffb;\n    color: #122a42;\n  }\n  .waiting .es-name small {\n    background: #ffdc08;\n    color: #262100;\n  }\n  .es-add .es-shot {\n    color: color-mix(in srgb, var(--ink) 25%, transparent);\n  }\n  .es-view {\n    position: relative;\n    isolation: isolate;\n    background: var(--background);\n  }\n  .es-view {\n    border-radius: 10px;\n  }\n  /* Let the menu measure the whole viewer, above the address bar. */\n  .es-view .es-top {\n    position: static;\n    z-index: 3;\n  }\n  .es-view .es-address {\n    position: relative;\n    z-index: 2;\n  }\n  .es-aura {\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    z-index: 1;\n    pointer-events: none;\n    overflow: hidden;\n    --fade: 200ms cubic-bezier(0.23, 1, 0.32, 1);\n  }\n  .es-aura::before,\n  .es-aura::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    opacity: 0;\n    transition: opacity var(--fade);\n    box-shadow: inset 0 0 3px #379cff;\n  }\n  .es-aura::before {\n    --falloff: #0886ffc2, #0886ff42 34%, #0886ff0b 70%, transparent;\n    --span: 28px;\n  }\n  .es-aura::after {\n    --falloff: #0886ffa6, #0886ff7a 16%, #0886ff42 41%, #0886ff19 66%, transparent;\n    --span: min(122px, 14cqw);\n  }\n  .es-aura::before,\n  .es-aura::after {\n    background:\n      linear-gradient(to right, var(--falloff)) left / var(--span) 100% no-repeat,\n      linear-gradient(to left, var(--falloff)) right / var(--span) 100% no-repeat,\n      linear-gradient(to bottom, var(--falloff)) top / 100% var(--span) no-repeat,\n      linear-gradient(to top, var(--falloff)) bottom / 100% var(--span) no-repeat;\n  }\n  .es-running .es-aura::after,\n  .es-delegated .es-aura::before {\n    opacity: 1;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .es-aura::before,\n    .es-aura::after {\n      transition: none;\n    }\n  }\n  .es-top {\n    height: 39px;\n    padding: 4px 12px 1px 7px;\n    background: none;\n    gap: 5px;\n  }\n  .es-tab {\n    border-radius: 18px;\n    height: 30px;\n    flex-basis: 232px;\n  }\n  .es-tab > button:first-child,\n  .es-top nav > span {\n    font-size: 14px;\n    padding: 4px 10px;\n  }\n  .es-tab .es-btn {\n    border-radius: 50%;\n  }\n  .es-fixes {\n    margin: 0;\n    gap: 9px;\n  }\n  .es-spaces {\n    height: 30px;\n    min-width: 30px;\n    padding: 0 5px;\n    position: relative;\n    border-radius: 50px;\n    border: 3px solid color-mix(in srgb, var(--ink) 20%, transparent);\n    font-weight: 550;\n    font-size: 16px;\n  }\n  .es-spaces:hover {\n    background: var(--hover);\n  }\n  .es-spaces sup {\n    position: absolute;\n    right: -6px;\n    top: -5px;\n    min-width: 14px;\n    height: 14px;\n    line-height: 14px;\n    border-radius: 12px;\n    background: #ffd326;\n    color: #322500;\n    font-size: 10px;\n  }\n  .es-avatar {\n    border: 1px solid var(--edge);\n    background: var(--surface);\n    font-size: 11px;\n    border-radius: 50%;\n    width: 23px;\n    height: 23px;\n    flex: none;\n    margin: 0 3px;\n  }\n  .es-address {\n    height: 39px;\n    padding: 2px 8px 6px;\n    gap: 4px;\n    border: 0;\n  }\n  .es-url {\n    font-size: 14px;\n  }\n  .es-tabmenu .es-list {\n    position: absolute;\n    z-index: 5;\n    top: 39px;\n    left: 6px;\n    width: min(360px, 95%);\n    max-height: calc(100% - 48px);\n    overflow: auto;\n    background: var(--card, var(--background));\n    padding: 5px;\n    border-radius: 13px;\n    box-shadow:\n      0 12px 40px #0004,\n      0 0 0 1px var(--edge);\n  }\n  .es-list button {\n    display: flex;\n    width: 100%;\n    padding: 9px;\n    justify-content: flex-start;\n    text-align: left;\n    border-radius: 8px;\n  }\n  .es-list > small {\n    display: block;\n    padding: 6px 9px;\n  }\n  .es-list button small {\n    margin-left: auto;\n    max-width: 42%;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .es-list button:disabled,\n  .es-tab.current button:disabled {\n    opacity: 1;\n  }\n  .es-list button:enabled:hover {\n    background: var(--hover);\n  }\n  .es-list button span,\n  .es-task strong {\n    white-space: nowrap;\n    text-overflow: ellipsis;\n    overflow: hidden;\n  }\n  .es-private h3 {\n    margin: 12px auto 4px;\n    font-size: 17px;\n    font-weight: 500;\n    max-width: 440px;\n    white-space: normal;\n    overflow-wrap: anywhere;\n  }\n  .es-view footer {\n    position: absolute;\n    bottom: 24px;\n    left: 50%;\n    transform: translateX(-50%);\n    max-width: calc(100% - 18px);\n    width: max-content;\n    z-index: 2;\n    --action-height: 44px;\n    --bar-inset: 10px;\n    --button-radius: 11px;\n    border-radius: calc(var(--bar-inset) + var(--button-radius));\n    background: var(--card, var(--background));\n    box-shadow:\n      0 4px 24px #0002,\n      0 0 0 1px var(--edge);\n    padding: var(--bar-inset);\n  }\n  .es-view footer:has(.es-task) {\n    background: #18181a;\n    box-shadow: none;\n    color: #fafafa;\n    gap: 5px;\n  }\n  .es-view footer:has(.es-task) small {\n    color: #cfd2da;\n  }\n  .es-view footer:has(.es-task) button {\n    padding: 0 11px;\n    height: var(--action-height);\n    background: transparent;\n    box-shadow: none;\n    border-radius: var(--button-radius);\n    color: inherit;\n    font-size: 14px;\n  }\n  .es-view footer:has(.es-task) button:is(:hover, :focus-visible):enabled {\n    background: #ffffff24;\n  }\n  .es-view footer:has(.es-task) .es-terminate {\n    color: #ff735e;\n  }\n  .es-task {\n    cursor: grab;\n    touch-action: none;\n    user-select: none;\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    text-align: left;\n    padding: 0 8px;\n    min-width: 0;\n  }\n  .es-task > span {\n    display: grid;\n    gap: 2px;\n    min-width: 0;\n  }\n  .es-task strong {\n    color: inherit;\n    display: block;\n    max-width: min(225px, 34cqw);\n    font-size: 16px;\n    font-weight: 500;\n  }\n  .es-view footer .es-task span small {\n    font-size: 14px;\n    color: #60acff;\n  }\n  @container (max-width:500px) {\n    .es-overview header {\n      padding: 7px;\n    }\n    .es-grid {\n      grid-template-columns: 1fr 1fr;\n      gap: 21px 14px;\n      padding: 16px;\n    }\n    .es-name {\n      padding: 0;\n      font-size: 12px;\n      gap: 4px;\n    }\n    .es-name small {\n      font-size: 11px;\n    }\n    .es-name > span {\n      display: none;\n    }\n    .es-address .es-url small {\n      display: none;\n    }\n    .es-task strong {\n      font-size: 14px;\n    }\n    .es-view footer {\n      bottom: 8px;\n    }\n    .es-task {\n      padding: 0;\n      gap: 4px;\n    }\n    .es-task svg {\n      display: none;\n    }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    * {\n      animation: none !important;\n      transition: none !important;\n    }\n  }\n}\n@keyframes es-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.ego-spaces-v2 {\n  .es-view footer .es-actions {\n    flex-wrap: nowrap;\n    max-width: 100%;\n    gap: 6px;\n  }\n  .es-view footer .es-task {\n    flex: 1 1 auto;\n    min-width: 0;\n  }\n  .es-view footer .es-task > span {\n    height: var(--action-height);\n    align-content: center;\n  }\n  .es-view footer .es-task small {\n    text-overflow: ellipsis;\n    overflow: hidden;\n    white-space: nowrap;\n  }\n  .es-view footer .es-actions button {\n    white-space: nowrap;\n    flex: none;\n  }\n  @container (max-width:410px) {\n    .es-view footer:has(.es-task) button {\n      font-size: 13px;\n      padding: 0 8px;\n    }\n    .es-view footer {\n      --action-height: 40px;\n      --bar-inset: 7px;\n      --button-radius: 9px;\n    }\n  }\n  .es-page {\n    position: relative;\n    isolation: isolate;\n  }\n  .es-overview {\n    position: absolute;\n    inset: 0;\n    animation: es-grid-enter 200ms ease-out both;\n  }\n  .es-view {\n    position: absolute;\n    inset: 0;\n    transform-origin: 0 0;\n    background: var(--background);\n    z-index: 1;\n  }\n  .es-browsing .es-view {\n    visibility: hidden;\n    pointer-events: none;\n  }\n  .es-canvas .es-ime {\n    position: absolute;\n    opacity: 0;\n    resize: none;\n    width: 1px;\n    height: 1px;\n    min-height: 0;\n    min-width: 0;\n    pointer-events: none;\n    padding: 0;\n    border: none;\n  }\n  .es-stage {\n    display: flex;\n    flex: 1;\n    min-height: 0;\n    min-width: 0;\n    overflow: hidden;\n    flex-direction: column;\n  }\n  .es-tile {\n    position: relative;\n    min-width: 0;\n  }\n  .es-tile .es-card {\n    width: 100%;\n    min-width: 0;\n  }\n  .es-shot .es-count {\n    position: absolute;\n    bottom: 9px;\n    right: 9px;\n    padding: 3px 8px;\n    border-radius: 9px;\n    font-size: 11px;\n    line-height: 16px;\n    color: var(--ink);\n    background: color-mix(in srgb, var(--background) 91%, transparent);\n    box-shadow: 0 0 0 1px var(--edge);\n  }\n  .es-tile .es-end {\n    position: absolute;\n    top: 8px;\n    right: 8px;\n    border-radius: 50%;\n    width: 26px;\n    height: 26px;\n    display: grid;\n    place-items: center;\n    background: var(--background);\n    color: var(--ink);\n    box-shadow: 0 1px 5px var(--edge);\n    opacity: 0;\n  }\n  .es-tile:is(:hover, :focus-within) .es-end {\n    opacity: 1;\n  }\n  .es-end:hover {\n    background: var(--hover);\n  }\n  @media (hover: none) {\n    .es-tile .es-end {\n      opacity: 1;\n    }\n  }\n  .es-feedback {\n    text-align: center;\n    color: var(--sub);\n    font-size: 13px;\n  }\n  .es-tile > .es-profile {\n    position: absolute;\n    bottom: 9px;\n    right: 9px;\n    max-width: 75%;\n    height: 25px;\n    font-size: 12px;\n    padding: 0 8px;\n    border-radius: 14px;\n    background: color-mix(in srgb, var(--ink) 5%, transparent);\n  }\n  .es-tile .es-options {\n    position: absolute;\n    top: 8px;\n    right: 8px;\n    display: grid;\n    place-items: center;\n    width: 30px;\n    height: 30px;\n    border-radius: 50%;\n    color: var(--sub);\n  }\n  .es-tile .es-options:is(:hover, :focus-visible, [aria-expanded='true']) {\n    background: var(--hover);\n    color: var(--ink);\n  }\n  .es-choice {\n    font: inherit;\n    color: var(--ink);\n    background: var(--background);\n    padding: 6px 8px;\n    border-radius: 7px;\n  }\n  .es-create > div {\n    flex-wrap: wrap;\n  }\n  .es-tab .es-btn {\n    flex-shrink: 0;\n  }\n  .es-card:active {\n    transform: scale(0.985);\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .es-overview,\n    .es-card {\n      animation: none;\n      transition: none;\n    }\n    .es-card:active {\n      transform: none;\n    }\n  }\n}\n@keyframes es-grid-enter {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n";

// src/plugin.jsx
var { host, useValue, PALETTE_AREA, SIDEBAR_NAV_AREA, ROUTES_AREA } = sdk;
var Translation = React.createContext(null);
var { useEffect, useRef, useState, useSyncExternalStore } = React;
var icons = {
  sidebar: "M3 4h18v16H3zM15 4v16",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  globe: "M22 12a10 10 0 11-20 0 10 10 0 1120 0M2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z",
  observe: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12ZM15 12a3 3 0 11-6 0 3 3 0 116 0",
  pause: "M8 5v14M16 5v14",
  more: "M5 12h.5M12 12h.5M19 12h.5",
  pointer: "m5 3 15 10-7 1-3 7z",
  check: "m4 12 5 5L20 6",
  reload: "M20 10a8 8 0 1 0-1.6 7M20 4v6h-6",
  plus: "M12 5v14M5 12h14",
  close: "m6 6 12 12M6 18 18 6",
  expand: "M9 4H4v5m11-5h5v5M4 15v5h5m11-5h5v-5",
  reduce: "M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",
  prev: "m14 5-7 7 7 7",
  next: "m10 5 7 7-7 7",
  down: "m6 9 6 6 6-6",
  zoom: "M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0M15 15l5 5M7.5 10h5M10 7.5v5",
  lock: "M7 10V8a5 5 0 0 1 10 0v2M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2M12 14v3",
  tab: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M3 9h18M7 6.5h.5",
  trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7",
  hand: "M8 13V5a1.5 1.5 0 013 0v6V3.5a1.5 1.5 0 013 0V11 5a1.5 1.5 0 013 0v6-3a1.5 1.5 0 013 0v7a7 7 0 01-7 7c-3 0-4-1-6-4l-4-6c-1-2 1-3 3-1z",
  back: "M9 5 3 11l6 6M3 11h12a5 5 0 0 1 5 5v3",
  person: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"
};
var useModel = (store) => useSyncExternalStore(store.subscribe, store.get, store.get);
var spaceTitle = (s, tr) => s.named === false ? s.title || tr("unnamedSpace", s.id) : s.name;
var title = (s, tr) => spaceTitle(s, tr).replace(/\s+·\s+/g, " ");
function Icon({ n, size = 16 }) {
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    /* @__PURE__ */ React.createElement("path", { d: icons[n] })
  );
}
function Btn({ n, label, run, disabled, spin }) {
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "es-btn" + (spin ? " spinning" : ""),
      title: label,
      "aria-label": label,
      disabled,
      onClick: run
    },
    /* @__PURE__ */ React.createElement(Icon, { n })
  );
}
function Empty({ children, icon = "grid", action }) {
  return /* @__PURE__ */ React.createElement("div", { className: "es-empty" }, /* @__PURE__ */ React.createElement(Icon, { n: icon, size: 25 }), children, action);
}
function Profiles({ items, value, change, disabled, label, required }) {
  return /* @__PURE__ */ React.createElement("label", { className: "es-profile" }, /* @__PURE__ */ React.createElement(Icon, { n: "person", size: 14 }), /* @__PURE__ */ React.createElement("span", null, items.find((p) => p.id === value)?.name || label), /* @__PURE__ */ React.createElement(Icon, { n: "down", size: 13 }), /* @__PURE__ */ React.createElement(
    "select",
    {
      "aria-label": label,
      value,
      disabled,
      onChange: (e) => change(e.target.value)
    },
    !required && /* @__PURE__ */ React.createElement("option", { value: "" }, label),
    items.map((p) => /* @__PURE__ */ React.createElement("option", { key: p.id, value: p.id }, p.name))
  ));
}
function defaultProfile({ filter, items, selected, profiles }) {
  const current = filter || items.find((s) => s.key === selected)?.profileId;
  const available = profiles.filter((p) => !p.missing);
  return available.find((p) => p.id === current)?.id || available[0]?.id || "";
}
function nextName(items, tr) {
  const names = new Set(items.map((s) => s.name));
  let n = 1;
  while (names.has(tr("defaultName", n))) n++;
  return tr("defaultName", n);
}
function Create({ store, done, create, nextProfile }) {
  const tr = React.useContext(Translation);
  const state = useModel(store), { profiles, sending, error } = state, [name, edit] = useState(""), [profile, choose] = useState(nextProfile), [personal, setPersonal] = useState(true);
  function submit(e) {
    e.preventDefault();
    if (profile && !sending) create(profile, personal, name);
  }
  return /* @__PURE__ */ React.createElement(
    "form",
    {
      className: "es-create",
      onSubmit: submit,
      onKeyDown: (e) => {
        if (e.key === "Escape") done();
      }
    },
    /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        "aria-label": tr("spaceName"),
        maxLength: 64,
        placeholder: tr("optionalName"),
        value: name,
        onChange: (e) => edit(e.target.value)
      }
    ),
    /* @__PURE__ */ React.createElement("div", null, store.get().adaptive && /* @__PURE__ */ React.createElement(
      "select",
      {
        className: "es-choice",
        "aria-label": tr("spaceType"),
        value: personal ? "personal" : "task",
        onChange: (e) => setPersonal(e.target.value === "personal")
      },
      /* @__PURE__ */ React.createElement("option", { value: "personal" }, tr("personalSpace")),
      /* @__PURE__ */ React.createElement("option", { value: "task" }, tr("taskSpace"))
    ), /* @__PURE__ */ React.createElement(
      Profiles,
      {
        label: tr("chooseProfile"),
        value: profile,
        items: profiles.filter((p) => !p.missing),
        change: choose
      }
    ), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: sending, onClick: done }, tr("cancel")), /* @__PURE__ */ React.createElement("button", { className: "es-primary", disabled: !profile || sending || !!error }, tr("create")))
  );
}
function SpaceButton({ items, run, label }) {
  const waiting = items.filter((s) => s.delegated).length;
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "es-spaces",
      title: label + " (Alt+S)",
      "aria-label": label,
      onClick: run
    },
    items.length,
    waiting > 0 && /* @__PURE__ */ React.createElement("sup", null, waiting)
  );
}
function Overview({ store, open, dismiss, still }) {
  const tr = React.useContext(Translation);
  const state = useModel(store), rows = visible(state);
  const { profiles, loading, sending, error, modern, filter, selected, frames } = state;
  const [adding, add] = useState(false);
  const [chosen, choose] = useState(null);
  const available = profiles.filter((p) => !p.missing);
  const nextProfile = chosen?.filter === filter && available.some((p) => p.id === chosen.id) ? chosen.id : defaultProfile(state);
  async function create(profileId, personal = true, name = "") {
    const current = store.get();
    if (!profileId || current.sending) return;
    const result = await store.act("/create", null, {
      name: name.trim() || nextName(current.items, tr),
      profileId,
      ...current.adaptive ? { personal } : {}
    });
    if (result?.ok && list.current) {
      const created = store.get().items.find((s) => s.id === result.id);
      if (created) open(created);
    }
  }
  const list = useRef(null);
  React.useLayoutEffect(() => {
    const page = list.current.parentElement, stage = page.querySelector(".es-stage");
    if (!stage) return;
    const measure = () => {
      if (stage.clientHeight && stage.clientWidth)
        page.style.setProperty("--es-ratio", `${stage.clientWidth} / ${stage.clientHeight}`);
    };
    const watcher = new ResizeObserver(measure);
    watcher.observe(stage);
    measure();
    return () => watcher.disconnect();
  }, []);
  useEffect(() => {
    const update = () => {
      if (!document.hidden && !store.get().sending) store.refresh();
    };
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, [store]);
  return /* @__PURE__ */ React.createElement("section", { className: "es-overview", ref: list, "aria-label": tr("overview") }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement(
    Profiles,
    {
      items: profiles,
      value: filter,
      disabled: loading || sending,
      label: tr("allProfiles"),
      change: store.filter
    }
  ), /* @__PURE__ */ React.createElement("h2", null, tr("spaceCount", rows.length)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
    Btn,
    {
      n: "reload",
      label: tr("refresh"),
      run: store.reload,
      disabled: loading || sending,
      spin: loading
    }
  ), selected && /* @__PURE__ */ React.createElement(SpaceButton, { items: rows, label: tr("returnToPage"), run: dismiss }))), error && /* @__PURE__ */ React.createElement("div", { role: "alert", className: "es-alert" }, tr(error)), adding && /* @__PURE__ */ React.createElement(Create, { store, done: () => add(false), create, nextProfile }), state.notice && /* @__PURE__ */ React.createElement("div", { className: "es-feedback", role: "status" }, tr(state.notice)), /* @__PURE__ */ React.createElement("div", { className: "es-grid" }, rows.map((s) => {
    const cached = frames[s.key], f = !error && s.key === selected && still && (!s.agent || !cached || cached.stamp < still.stamp) ? still : cached, kind = s.agent ? "agent" : s.delegated ? "waiting" : "private";
    return /* @__PURE__ */ React.createElement("div", { className: "es-tile", key: s.key }, /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "es-card " + kind,
        "data-space": s.key,
        title: title(s, tr) + " · " + s.profile,
        disabled: sending || !!error,
        "aria-pressed": s.key === selected,
        onClick: () => open(s)
      },
      /* @__PURE__ */ React.createElement("span", { className: "es-shot" }, f?.image && (s.agent || s.key === selected && still) ? /* @__PURE__ */ React.createElement("img", { src: f.image, alt: "" }) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Icon, { n: s.personal ? "globe" : s.delegated ? "hand" : "tab", size: 24 }), /* @__PURE__ */ React.createElement("span", null, s.title || tr("newTab"))), f?.tabs?.length > 0 && /* @__PURE__ */ React.createElement("span", { className: "es-count" }, tr("tabCount", f.tabs.length)), cached?.stale || f?.fault === "busy" ? /* @__PURE__ */ React.createElement("small", null, tr(f?.image ? "stalePreview" : "busy")) : f?.kind === "paper" && /* @__PURE__ */ React.createElement("small", null, tr("printPreview"))),
      /* @__PURE__ */ React.createElement("span", { className: "es-name" }, /* @__PURE__ */ React.createElement("small", null, s.agent ? tr("running") : s.delegated ? tr("needsAction") : tr("personal")), /* @__PURE__ */ React.createElement("strong", null, spaceTitle(s, tr)), /* @__PURE__ */ React.createElement("span", null, s.profile))
    ), s.canEnd && /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "es-end",
        title: tr("closeSpace"),
        "aria-label": tr("closeNamedSpace", spaceTitle(s, tr)),
        disabled: sending || !!error,
        onClick: () => store.act("/close", s)
      },
      /* @__PURE__ */ React.createElement(Icon, { n: "close", size: 15 })
    ));
  }), modern && !error && /* @__PURE__ */ React.createElement("div", { className: "es-tile" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "es-card es-add",
      disabled: sending || !nextProfile,
      title: tr("newSpace"),
      "aria-label": tr("newSpace"),
      onClick: () => create(nextProfile)
    },
    /* @__PURE__ */ React.createElement("span", { className: "es-shot" }, /* @__PURE__ */ React.createElement(Icon, { n: "plus", size: 44 }))
  ), /* @__PURE__ */ React.createElement(
    Profiles,
    {
      items: available,
      value: nextProfile,
      change: (id) => choose({ filter, id }),
      label: tr("newProfile"),
      disabled: sending,
      required: true
    }
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "es-options",
      title: tr("newOptions"),
      "aria-label": tr("newOptions"),
      "aria-expanded": adding,
      disabled: sending,
      onClick: () => {
        add(!adding);
        list.current?.scrollTo({ top: 0 });
      }
    },
    /* @__PURE__ */ React.createElement(Icon, { n: "more", size: 18 })
  ))));
}
function destination(value) {
  if (/^https?:\/\//i.test(value)) return value;
  if (/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?([/?#]|$)/i.test(value)) return "http://" + value;
  if (/^[^\s/@:]+\.[^\s/@:]+(:\d+)?([/?#]|$)/.test(value)) return "https://" + value;
  if (/^[a-z][\w+.-]*:|^[\\/]|@/i.test(value)) return value;
  return "https://www.google.com/search?q=" + encodeURIComponent(value);
}
function viewportFor(stage) {
  if (!stage || stage.clientWidth < 120 || stage.clientHeight < 100) return void 0;
  const scale = Math.min(1, 3840 / stage.clientWidth, 2400 / stage.clientHeight);
  return {
    width: Math.round(stage.clientWidth * scale),
    height: Math.round(stage.clientHeight * scale)
  };
}
function Viewer({ store, overview, grid, still, releaseStill }) {
  const tr = React.useContext(Translation);
  const state = useModel(store), { items, selected, loading, sending, error, notice, modern } = state;
  const s = items.find((x) => x.key === selected), personal = s?.personal;
  const [zoom, Z] = useState(false), [full, F] = useState(false), [transfer, hold] = useState(null), [paused, W] = useState(null);
  const [address, B] = useState(null);
  const stage = useRef(null), lastSize = useRef(null);
  const typing = useRef(null), composing = useRef(false), lastMove = useRef(0), newTabPending = useRef(false);
  const root = useRef(null), img = useRef(null), timer = useRef(null), wheel = useRef(0), strip = useRef(null), cast = useRef(null);
  const [stream, setStream] = useState(null), [shown, show] = useState(false), [issue, warn] = useState(""), [pending, working] = useState(false);
  const mode = shown && !grid && state.streaming && s && !error && paused !== selected ? s.agent ? "view" : "control" : null;
  const f = mode && stream?.key === selected && stream.mode === mode ? stream.frame : null;
  const changing = useRef(false);
  const handover = shown && !grid && !error && !issue && s && transfer?.id === s.id && transfer.profile === s.profileId && (selected === transfer.key || selected === transfer.next || changing.current && !transfer.next) ? transfer : null;
  const preview = handover && !f?.image && !f?.fault && !f?.blank && (!f?.tab || f.tab === handover.frame?.tab) ? handover.frame : shown && !error && (grid || mode && !f?.fault && !f?.image && (!f?.tab || f.tab === still?.tab)) ? still : null;
  useEffect(() => {
    if (!grid && still && (f?.image || f?.fault || issue)) releaseStill(null);
  }, [grid, still, f?.tab, !!f?.image, f?.fault, issue]);
  useEffect(() => {
    if (transfer && (!handover || transfer.next === selected && (f?.image || f?.fault || f?.blank)))
      hold(null);
  }, [transfer, handover, selected, !!f?.image, f?.fault, f?.blank]);
  const locked = !!error || sending || pending || !!handover || loading && !mode;
  const control = mode === "control" && !!f, interactive = control && f?.kind === "screen" && !!f.image && !locked;
  const tab = f?.tab || f?.blank, busy = !!f?.pending || sending || !!mode && !f, tabs = f?.tabs || preview?.tabs || [], name = f?.title || s?.title || tr("newTab");
  async function remoteAct(op, args = {}) {
    const current = cast.current;
    if (!current || selected !== store.get().selected) return;
    const result = await current.input(op, { ...tab ? { tab } : {}, ...args });
    if (op !== "hover" && current === cast.current) warn(result.fault ? faultKey(result.fault) : "");
    return result;
  }
  const read = () => {
    if (mode) return remoteAct("peek");
    warn("");
    W(null);
  };
  async function end() {
    const current = cast.current;
    warn("");
    setStream(null);
    W(selected);
    B(null);
    working(true);
    try {
      const result = await current?.close();
      if (result?.fault) {
        warn(faultKey(result.fault, "return_unknown"));
        return false;
      }
      return true;
    } finally {
      working(false);
    }
  }
  useEffect(() => {
    Z(false);
    W(null);
    warn("");
    B(null);
    wheel.current = 0;
    clearTimeout(timer.current);
    timer.current = null;
  }, [selected]);
  useEffect(() => {
    if (grid || error) {
      B(null);
      setMenu(false);
      clearTimeout(timer.current);
      timer.current = null;
      wheel.current = 0;
      newTabPending.current = false;
    }
  }, [grid, error]);
  useEffect(() => {
    if (f?.blank && control) {
      newTabPending.current = false;
      B({ value: "" });
    }
  }, [f?.blank, control]);
  useEffect(() => {
    const on = () => F(document.fullscreenElement === root.current?.parentElement);
    on();
    document.addEventListener("fullscreenchange", on);
    return () => {
      document.removeEventListener("fullscreenchange", on);
      clearTimeout(timer.current);
      timer.current = null;
    };
  }, []);
  useEffect(() => {
    strip.current?.querySelector("button[aria-pressed=true]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [tab]);
  useEffect(() => {
    let visible2 = false;
    function check() {
      const ok = visible2 && !document.hidden;
      show(ok);
      if (!ok) {
        clearTimeout(timer.current);
        timer.current = null;
        wheel.current = 0;
        setStream(null);
        B(null);
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      visible2 = entry.isIntersecting;
      check();
    });
    io.observe(root.current);
    document.addEventListener("visibilitychange", check);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  useEffect(() => {
    setStream(null);
    if (!mode) return;
    warn("");
    let thumb = false;
    lastSize.current = mode === "control" && state.adaptive ? viewportFor(stage.current) : void 0;
    const current = store.connect(
      s,
      mode,
      (frame) => {
        if (cast.current !== current) return;
        setStream({ key: selected, mode, frame });
        if (thumb !== frame.tab && frame.image) {
          thumb = frame.tab;
          store.thumbnail(s, frame);
        }
      },
      (fault) => {
        if (cast.current !== current) return;
        W(selected);
        setStream(null);
        warn(faultKey(fault, "api"));
      },
      lastSize.current
    );
    cast.current = current;
    return () => {
      cast.current = null;
      current.close().then((r) => {
        if (r?.fault === "return_unknown")
          host.notify({ kind: "error", message: tr("return_unknown") });
      });
    };
  }, [selected, mode, store]);
  useEffect(() => {
    if (!state.adaptive || !control || !tab || !stage.current) return;
    const node = stage.current, current = cast.current;
    let timer2;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer2);
      timer2 = setTimeout(async () => {
        const v = viewportFor(node), prev = lastSize.current;
        if (!v || current !== cast.current || prev?.width === v.width && prev?.height === v.height)
          return;
        const result = await current.input("resize", { tab, viewport: v });
        if (current === cast.current && result?.ok) lastSize.current = v;
      }, 100);
    });
    observer.observe(node);
    return () => {
      clearTimeout(timer2);
      observer.disconnect();
    };
  }, [control, tab, state.adaptive]);
  function toggle() {
    if (full) document.exitFullscreen();
    else
      root.current?.parentElement?.requestFullscreen?.().catch(() => host.notify({ kind: "info", message: tr("fullscreenUnavailable") }));
  }
  async function finishSpace(onlyTab) {
    if (locked || !s || mode && !await end()) return;
    overview(null, false);
    await store.act("/close", s, { onlyTab });
  }
  async function transferControl() {
    if (locked || changing.current || !s || s.personal) return;
    changing.current = true;
    const action = s.agent ? "handoff" : "resume";
    const still2 = { id: s.id, profile: s.profileId, key: selected, frame: f };
    hold(still2);
    try {
      if (mode && !await end()) {
        hold(null);
        return;
      }
      if (store.get().selected !== selected || document.hidden) {
        hold(null);
        return;
      }
      const result = await store.act("/control", s, { action, confirmed: true });
      if (!result?.ok) {
        hold(null);
        warn(faultKey(result?.fault));
        return;
      }
      const next = store.get().selected;
      hold((prev) => prev && next ? { ...prev, next } : null);
      W(null);
    } finally {
      changing.current = false;
    }
  }
  const canClose = (t) => control && !s.pinned && (state.adaptive ? t.canClose : t.tab === tab && t.closable && tabs.length > 1);
  function closeTab(t) {
    if (!t || !canClose(t) || locked) return;
    setMenu(false);
    if (tabs.length === 1 && s.personal && state.nativeClose && s.canEnd) return finishSpace(t.tab);
    if (t.tab === tab) B(null);
    remoteAct("closeTab", { tab: t.tab, ...state.adaptive ? { confirmClose: true } : {} });
  }
  function switchTab(t) {
    if (!control || locked || f.pending) return;
    newTabPending.current = false;
    if (t.tab === tab) return;
    B(null);
    remoteAct("switch", { tab: t.tab });
  }
  function editAddress() {
    if (control && tab && !locked) B({ value: f.address || "" });
  }
  async function newTab() {
    if (!control || !tab || newTabPending.current || locked) return;
    newTabPending.current = true;
    const result = await remoteAct("newBlank");
    if (!result?.ok) newTabPending.current = false;
  }
  function keys(e) {
    if (e.isComposing || e.nativeEvent.isComposing || composing.current) return;
    if (e.key === "Escape" && (address || menu || zoom)) {
      if (address) B(null);
      else if (menu) setMenu(false);
      else Z(false);
      return;
    }
    if (e.altKey) return;
    const mod = e.ctrlKey || e.metaKey;
    if (mod && !e.shiftKey && e.key.toLowerCase() === "w" && control) {
      e.preventDefault();
      e.stopPropagation();
      closeTab(tabs.find((t) => t.tab === tab));
      return;
    }
    if (control && mod && e.key === "Tab" && tabs.length) {
      e.preventDefault();
      e.stopPropagation();
      switchTab(
        tabs[(tabs.findIndex((t) => t.tab === tab) + (e.shiftKey ? -1 : 1) + tabs.length) % tabs.length]
      );
      return;
    }
    if (control && mod && ["l", "t"].includes(e.key.toLowerCase())) {
      e.preventDefault();
      e.stopPropagation();
      if (e.key.toLowerCase() === "l") editAddress();
      else newTab();
      return;
    }
    if (!interactive || e.target !== typing.current) return;
    e.stopPropagation();
    let button = e.key;
    if (mod) {
      if (!["a", "y", "z"].includes(e.key.toLowerCase())) return;
      button = "Control+" + e.key.toLowerCase();
    } else if (button === "Tab" && e.shiftKey) button = "Shift+Tab";
    else if (![
      "Enter",
      "Tab",
      "Escape",
      "ArrowDown",
      "ArrowUp",
      "ArrowRight",
      "ArrowLeft",
      "Backspace",
      "Delete",
      "Home",
      "End"
    ].includes(button))
      return;
    e.preventDefault();
    remoteAct("key", { button });
  }
  function commitText(el) {
    const value = el.value;
    el.value = "";
    if (!value || !interactive) return;
    if (value.length > 1500) {
      warn("pasteLimit");
      return;
    }
    remoteAct("type", { text: value });
  }
  function hover(e) {
    if (!interactive || e.buttons || e.pointerType !== "mouse" || performance.now() - lastMove.current < 65)
      return;
    const p = position(e);
    if (p) {
      lastMove.current = performance.now();
      remoteAct("hover", p);
    }
  }
  function position(e) {
    const image = img.current, r = image.getBoundingClientRect(), scale = Math.min(r.width / image.naturalWidth, r.height / image.naturalHeight);
    const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
    const x = (e.clientX - r.left - (r.width - w) / 2) / w, y = (e.clientY - r.top - (r.height - h) / 2) / h;
    return x >= 0 && y >= 0 && x < 1 && y < 1 ? { x, y } : null;
  }
  function click(e) {
    if (!interactive) return;
    const point = position(e);
    if (point) {
      const el = typing.current;
      if (el) {
        const box = el.parentElement.getBoundingClientRect();
        el.style.left = e.clientX - box.left + "px";
        el.style.top = e.clientY - box.top + "px";
        el.focus({ preventScroll: true });
      }
      remoteAct("click", point);
    }
  }
  function scroll(e) {
    if (!interactive || e.ctrlKey || zoom) return;
    const point = position(e);
    if (!point) return;
    const session = cast.current;
    wheel.current = Math.max(
      -2500,
      Math.min(2500, wheel.current + Math.round(e.deltaY * (e.deltaMode === 1 ? 18 : 1)))
    );
    if (timer.current) return;
    timer.current = setTimeout(() => {
      timer.current = null;
      const delta = wheel.current;
      wheel.current = 0;
      if (delta && cast.current === session && store.get().selected === s.key)
        remoteAct("wheel", { ...point, delta });
    }, 32);
  }
  async function go(e) {
    e.preventDefault();
    if (!control || locked || !address?.value.trim()) return;
    const dest = address.value.trim();
    const r = await remoteAct("goto", { address: destination(dest) });
    if (r?.ok) B(null);
  }
  const [positionBar, moveBar] = useState(null);
  const drag = useRef(null);
  function grab(e) {
    const box = e.currentTarget.closest("footer").getBoundingClientRect();
    drag.current = { x: e.clientX - box.left, y: e.clientY - box.top };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const b = root.current.getBoundingClientRect();
    const left = Math.max(
      8,
      Math.min(b.width - bar.current.offsetWidth - 8, e.clientX - b.left - drag.current.x)
    );
    const top = Math.max(
      8,
      Math.min(b.height - bar.current.offsetHeight - 8, e.clientY - b.top - drag.current.y)
    );
    moveBar({ left, top });
  }
  const bar = useRef(null);
  useEffect(() => {
    if (!bar.current) return;
    const observer = new ResizeObserver(
      () => moveBar((p) => {
        if (!p || !bar.current) return p;
        const left = Math.max(
          8,
          Math.min(root.current.clientWidth - bar.current.offsetWidth - 8, p.left)
        );
        const top = Math.max(
          8,
          Math.min(root.current.clientHeight - bar.current.offsetHeight - 8, p.top)
        );
        return left === p.left && top === p.top ? p : { left, top };
      })
    );
    observer.observe(root.current);
    observer.observe(bar.current);
    return () => observer.disconnect();
  }, [selected, personal]);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    setMenu(false);
  }, [selected, mode]);
  const showSpaces = () => overview(f?.image || f?.blank ? f : preview);
  const tabTitle = (t) => t.host ? t.title || t.host : tr("newTab");
  return /* @__PURE__ */ React.createElement(
    "article",
    {
      className: "es-view" + ((mode || handover) && !personal && s ? s.agent ? " es-running" : " es-delegated" : ""),
      inert: grid,
      tabIndex: -1,
      onKeyDown: keys,
      ref: root,
      onPointerDown: (e) => {
        if (!e.target.closest(".es-tabmenu")) setMenu(false);
      }
    },
    /* @__PURE__ */ React.createElement("div", { className: "es-aura", "aria-hidden": "true" }),
    /* @__PURE__ */ React.createElement("div", { className: "es-top" }, /* @__PURE__ */ React.createElement("div", { className: "es-tabmenu" }, /* @__PURE__ */ React.createElement(
      Btn,
      {
        n: "down",
        label: tr("tabList"),
        run: () => setMenu(!menu),
        disabled: !f || !tabs.length
      }
    ), menu && /* @__PURE__ */ React.createElement("div", { className: "es-list" }, mode === "view" && /* @__PURE__ */ React.createElement("small", null, tr("watchTabs")), tabs.map((t) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: t.tab,
        disabled: !control || locked || !!f?.pending,
        title: t.host || tabTitle(t),
        "aria-pressed": t.tab === (tab || preview?.tab || preview?.blank),
        onClick: () => {
          setMenu(false);
          switchTab(t);
        }
      },
      /* @__PURE__ */ React.createElement(Icon, { n: t.tab === (tab || preview?.tab || preview?.blank) ? "check" : "globe" }),
      /* @__PURE__ */ React.createElement("span", null, tabTitle(t)),
      mode === "view" && t.host && /* @__PURE__ */ React.createElement("small", null, t.host)
    )))), /* @__PURE__ */ React.createElement("nav", { ref: strip, "aria-label": tr("tabs") }, tabs.length ? tabs.map((t) => /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "es-tab" + (t.tab === (tab || preview?.tab || preview?.blank) ? " current" : ""),
        key: t.tab,
        onMouseDown: (e) => {
          if (e.button === 1) e.preventDefault();
        },
        onAuxClick: (e) => {
          if (e.button === 1) {
            e.preventDefault();
            closeTab(t);
          }
        }
      },
      /* @__PURE__ */ React.createElement(
        "button",
        {
          disabled: !control || locked || !!f?.pending,
          "aria-pressed": t.tab === (tab || preview?.tab || preview?.blank),
          title: mode === "view" ? `${tabTitle(t)} · ${tr("watchTabs")}` : tabTitle(t),
          onClick: () => switchTab(t)
        },
        /* @__PURE__ */ React.createElement(Icon, { n: "globe", size: 14 }),
        /* @__PURE__ */ React.createElement("span", null, tabTitle(t))
      ),
      canClose(t) && /* @__PURE__ */ React.createElement(
        Btn,
        {
          n: "close",
          label: t.tab === tab ? tr("closeCurrentTab") : tr("closeNamedTab", tabTitle(t)),
          run: () => closeTab(t),
          disabled: locked
        }
      )
    )) : /* @__PURE__ */ React.createElement("span", { className: "es-tab current" }, /* @__PURE__ */ React.createElement(Icon, { n: "globe", size: 14 }), /* @__PURE__ */ React.createElement("span", null, s ? name : "Ego Lite")), control && tab && /* @__PURE__ */ React.createElement(Btn, { n: "plus", label: tr("openTab"), run: newTab, disabled: locked })), /* @__PURE__ */ React.createElement("div", { className: "es-fixes" }, /* @__PURE__ */ React.createElement(SpaceButton, { items: visible(state), label: tr("switchSpaces"), run: showSpaces }), document.fullscreenEnabled && /* @__PURE__ */ React.createElement(
      Btn,
      {
        n: full ? "reduce" : "expand",
        label: full ? tr("exitFullscreen") : tr("fullscreen"),
        run: toggle
      }
    ))),
    s && /* @__PURE__ */ React.createElement("div", { className: "es-address" }, /* @__PURE__ */ React.createElement(
      Btn,
      {
        n: "prev",
        label: tr("back"),
        run: () => remoteAct("back"),
        disabled: !control || !tab || locked
      }
    ), /* @__PURE__ */ React.createElement(
      Btn,
      {
        n: "next",
        label: tr("forward"),
        run: () => remoteAct("forward"),
        disabled: !control || !tab || locked
      }
    ), /* @__PURE__ */ React.createElement(
      Btn,
      {
        n: "reload",
        label: control ? tr("reload") : mode ? tr("reconnect") : tr("startLive"),
        spin: busy,
        disabled: locked || busy || !state.streaming,
        run: control ? () => remoteAct("reload") : read
      }
    ), address && control ? /* @__PURE__ */ React.createElement("form", { className: "es-url", onSubmit: go }, /* @__PURE__ */ React.createElement(Icon, { n: "globe", size: 14 }), /* @__PURE__ */ React.createElement(
      "input",
      {
        onFocus: (e) => e.target.select(),
        autoComplete: "off",
        spellCheck: false,
        value: address.value,
        onChange: (e) => B({ ...address, value: e.target.value }),
        "aria-label": tr("webAddress"),
        placeholder: tr("search"),
        maxLength: 2048,
        autoFocus: true
      }
    ), /* @__PURE__ */ React.createElement(Btn, { n: "close", label: tr("cancelEntry"), run: () => B(null) }), /* @__PURE__ */ React.createElement("button", { "aria-label": tr("go"), disabled: locked }, /* @__PURE__ */ React.createElement(Icon, { n: "arrow" }))) : /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "es-url",
        title: control ? tr("enterAddress") : f?.host || name,
        disabled: !control || !tab || locked,
        onClick: editAddress
      },
      /* @__PURE__ */ React.createElement(Icon, { n: f?.host ? "globe" : "tab", size: 14 }),
      /* @__PURE__ */ React.createElement("span", null, f?.address || f?.host || preview?.address || preview?.host || (control && tab ? tr("enterAddress") : s.delegated ? tr("youControl") : personal ? tr("personalSpace") : busy ? tr("gettingFrame") : tr("waitingPage")))
    ), f?.image && /* @__PURE__ */ React.createElement(
      Btn,
      {
        n: zoom ? "reduce" : "zoom",
        label: zoom ? tr("fit") : tr("actualSize"),
        run: () => Z(!zoom)
      }
    ), mode && /* @__PURE__ */ React.createElement(Btn, { n: "pause", label: tr("stopLive"), run: end }), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "es-avatar",
        onClick: showSpaces,
        title: s.profile,
        "aria-label": tr("switchProfile")
      },
      s.profile?.[0] || tr("avatar")
    )),
    /* @__PURE__ */ React.createElement("div", { className: "es-stage", ref: stage }, !s ? /* @__PURE__ */ React.createElement(Empty, null, error || notice ? tr(error || notice) : !state.ready ? tr("loading") : tr("chooseSpace")) : !state.streaming ? /* @__PURE__ */ React.createElement(Empty, null, tr("outdated")) : f?.image || preview?.image ? /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "es-canvas" + (zoom ? " zoom" : "") + (control ? " controlling" : ""),
        "aria-busy": busy
      },
      /* @__PURE__ */ React.createElement(
        "img",
        {
          ref: img,
          onLoad: (e) => {
            if (f?.image) {
              const timing = cast.current?.painted();
              if (timing) root.current?.setAttribute("data-first-frame-ms", timing);
            }
          },
          src: f?.image || preview.image,
          draggable: false,
          alt: name,
          tabIndex: control ? 0 : -1,
          onDoubleClick: () => {
            if (!control) Z(!zoom);
          },
          onPointerMove: hover,
          onClick: click,
          onWheel: scroll
        }
      ),
      interactive && /* @__PURE__ */ React.createElement(
        "textarea",
        {
          className: "es-ime",
          ref: typing,
          "aria-label": tr("pageInput"),
          autoComplete: "off",
          spellCheck: false,
          tabIndex: -1,
          onCompositionStart: () => {
            composing.current = true;
          },
          onCompositionEnd: (e) => {
            composing.current = false;
            commitText(e.currentTarget);
          },
          onInput: (e) => {
            if (!composing.current && !e.nativeEvent.isComposing) commitText(e.currentTarget);
          },
          onBlur: (e) => {
            composing.current = false;
            e.currentTarget.value = "";
          }
        }
      )
    ) : preview?.blank && !f ? /* @__PURE__ */ React.createElement(Empty, { icon: "tab" }, tr("newTab")) : mode ? /* @__PURE__ */ React.createElement(
      Empty,
      {
        icon: "tab",
        action: f?.blank && control ? /* @__PURE__ */ React.createElement("button", { className: "es-primary", onClick: editAddress }, tr("enterAddress")) : null
      },
      busy ? f?.pending ? tr("waitingFrame") : tr("connecting") : tabs.length ? f?.blank ? tr("newTab") : tr("selectTab") : f?.blank ? control ? tr("openPage") : tr("takeOverTab") : tr("no_page")
    ) : /* @__PURE__ */ React.createElement(
      Empty,
      {
        icon: "tab",
        action: /* @__PURE__ */ React.createElement("button", { className: "es-secondary", disabled: locked, onClick: read }, tr("connectLive"))
      },
      issue ? tr("stopped") : tr("paused")
    )),
    s && (!personal || error || issue || notice) && /* @__PURE__ */ React.createElement(
      "footer",
      {
        ref: bar,
        style: positionBar ? { ...positionBar, transform: "none", bottom: "auto" } : void 0
      },
      (issue || notice || error) && /* @__PURE__ */ React.createElement("small", { role: "status" }, tr(error || issue || notice)),
      /* @__PURE__ */ React.createElement("div", { className: "es-actions" }, !personal && /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "es-task",
          title: tr("drag"),
          onPointerDown: grab,
          onPointerMove: move,
          onLostPointerCapture: () => {
            drag.current = null;
          },
          onDoubleClick: () => moveBar(null)
        },
        /* @__PURE__ */ React.createElement(Icon, { n: s.agent ? "pointer" : "hand", size: 20 }),
        /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("strong", null, spaceTitle(s, tr)), /* @__PURE__ */ React.createElement("small", null, handover && !f?.image ? tr("transferring") : mode ? s.agent ? tr("aiControl") : tr("youControl") : s.agent ? tr("paused") : tr("waitingForYou")))
      ), !personal && /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "es-hand",
          disabled: locked || !modern || !!mode && !f,
          onClick: transferControl
        },
        s.agent ? tr("takeOver") : tr("returnToAI")
      ), s.agent && modern && !s.pinned && /* @__PURE__ */ React.createElement("button", { className: "es-terminate", disabled: locked, onClick: () => finishSpace() }, tr("endTask")))
    )
  );
}
var scope = () => JSON.stringify([host.state.connectionId.get(), host.state.profile.get()]);
function Page({ store }) {
  const state = useModel(store), rows = visible(state);
  const [grid, setGrid] = useState(false);
  const [snapshot, save] = useState(null);
  const still = !state.error && snapshot?.key === state.selected ? snapshot?.frame : null;
  const browsing = grid || !state.selected && state.ready && !rows.length;
  useEffect(() => {
    store.overview(browsing);
  }, [browsing, store]);
  const last = useRef(false), motion = useRef(null), origin = useRef(null);
  useEffect(() => {
    const clear = () => {
      if (document.hidden) save(null);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) save(null);
    });
    observer.observe(root.current);
    document.addEventListener("visibilitychange", clear);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", clear);
    };
  }, []);
  React.useLayoutEffect(() => {
    const page = root.current, view = page.querySelector(".es-view");
    if (last.current === browsing) return;
    last.current = browsing;
    const prev = motion.current;
    const from = prev && prev.playState === "running" ? getComputedStyle(view).transform : null;
    prev?.cancel();
    motion.current = null;
    const card = page.querySelector(".es-card[aria-pressed=true] .es-shot");
    if (browsing && card) card.scrollIntoView({ block: "nearest", behavior: "instant" });
    const box = browsing ? card?.getBoundingClientRect() : origin.current;
    const full = view.getBoundingClientRect();
    if (!box || !full.width || !box.width || matchMedia("(prefers-reduced-motion: reduce)").matches || !view.animate)
      return;
    const small = `translate(${box.left - full.left}px,${box.top - full.top}px) scale(${box.width / full.width},${box.height / full.height})`;
    const start = from || (browsing ? "none" : small), end = browsing ? small : "none";
    const animation = view.animate(
      [
        { transform: start, visibility: "visible" },
        { transform: end, visibility: "visible" }
      ],
      { duration: from ? 165 : 285, easing: "cubic-bezier(.24,.66,.26,1)" }
    );
    motion.current = animation;
    animation.onfinish = () => {
      if (motion.current === animation) motion.current = null;
    };
  }, [browsing]);
  const root = useRef(null);
  const show = (frame, refresh = true) => {
    save(frame ? { key: state.selected, frame } : null);
    setGrid(true);
    if (refresh) store.refresh();
  };
  function open(s) {
    origin.current = root.current.querySelector(`[data-space="${s.key}"] .es-shot`)?.getBoundingClientRect();
    if (s.key !== state.selected) save(null);
    store.select(s);
    setGrid(false);
  }
  function dismiss() {
    const target = state.items.find((s) => s.key === state.selected);
    if (target) open(target);
    else setGrid(false);
  }
  useEffect(() => {
    if (state.selected && !state.error) {
      try {
        sessionStorage.setItem(store.selectionKey, state.selected);
      } catch {
      }
    } else save(null);
  }, [state.selected, state.error]);
  useEffect(() => {
    if (!grid && !state.selected && rows.length && !state.error && !state.sending) {
      let recent;
      try {
        recent = sessionStorage.getItem(store.selectionKey);
      } catch {
      }
      store.select(rows.find((s) => s.key === recent) || rows.find((s) => s.personal) || rows[0]);
    }
  }, [grid, state.selected, state.items, state.filter, state.error, state.sending]);
  useEffect(() => {
    function shortcut(e) {
      if (!root.current?.getClientRects().length || e.defaultPrevented || e.isComposing || state.sending)
        return;
      if (e.altKey && e.code === "KeyS") {
        e.preventDefault();
        if (!grid) root.current.querySelector(".es-view .es-spaces")?.click();
        else if (rows.length)
          open(rows[(rows.findIndex((s) => s.key === state.selected) + 1) % rows.length]);
      } else if (grid && state.selected && e.key === "Escape" && !e.target.closest("form,dialog"))
        dismiss();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [grid, state.selected, state.items, state.filter, state.sending]);
  return /* @__PURE__ */ React.createElement("div", { className: "es-page" + (browsing ? " es-browsing" : ""), ref: root }, browsing && /* @__PURE__ */ React.createElement(Overview, { store, open, dismiss, still }), /* @__PURE__ */ React.createElement(Viewer, { store, overview: show, grid: browsing, still, releaseStill: save }));
}
var plugin_default = {
  id: PLUGIN_ID,
  name: "Ego Spaces",
  version: "0.1.0",
  register(ctx) {
    installMark(ctx);
    const useTranslator = registerI18n(ctx, sdk.usePluginI18n);
    let timer;
    const views = /* @__PURE__ */ new Set();
    function Bound() {
      const tr = useTranslator();
      const c = useValue(host.state.connectionId), p = useValue(host.state.profile), id = JSON.stringify([c, p]);
      return /* @__PURE__ */ React.createElement(Translation.Provider, { value: tr }, /* @__PURE__ */ React.createElement("div", { className: "ego-spaces-v2" }, /* @__PURE__ */ React.createElement("style", null, panel_default), c == null ? /* @__PURE__ */ React.createElement(Empty, null, tr("waitingHermes")) : /* @__PURE__ */ React.createElement(Surface, { key: id, id })));
    }
    function Surface({ id }) {
      const [model] = useState(() => {
        return {
          id,
          store: { ...createStore(ctx, () => scope() === id), selectionKey: "ego:last:" + id }
        };
      });
      const { store } = model, root = useRef(null);
      useEffect(() => {
        let shown = false;
        const entry = { store, visible: () => shown };
        views.add(entry);
        const observer = new IntersectionObserver((entries) => {
          shown = entries.some((e) => e.isIntersecting);
          if (shown && !document.hidden) store.refresh();
        });
        observer.observe(root.current);
        return () => {
          views.delete(entry);
          observer.disconnect();
          queueMicrotask(() => {
            if (![...views].some((x) => x.store === store)) store.dispose();
          });
        };
      }, [store]);
      return /* @__PURE__ */ React.createElement("div", { className: "es-root", ref: root }, /* @__PURE__ */ React.createElement(Page, { store }));
    }
    function show() {
      host.navigate("/ego-spaces");
    }
    function changed() {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!document.hidden)
          for (const s of new Set([...views].filter((v) => v.visible()).map((v) => v.store)))
            s.refresh();
      }, 400);
    }
    ctx.register({
      id: "ego-spaces:page",
      area: ROUTES_AREA,
      title: "Ego Spaces",
      data: { path: "/ego-spaces" },
      render: () => /* @__PURE__ */ React.createElement(Bound, null)
    });
    ctx.register({
      id: "ego-spaces:nav",
      area: SIDEBAR_NAV_AREA,
      data: { label: "Ego Spaces", path: "/ego-spaces", codicon: glyph }
    });
    ctx.register({
      id: "open",
      area: PALETTE_AREA,
      data: {
        id: "ego-spaces.open",
        label: "Ego Spaces",
        keywords: ["Spaces", "Browser", "Ego Lite", "空间", "浏览器"],
        run: show
      }
    });
    ctx.onEvent("tool.complete", ({ payload }) => {
      if (/terminal|execute_code|computer_use|ego.browser|browser_exec/i.test(
        payload?.name || payload?.tool || ""
      ))
        changed();
    });
    ctx.onEvent("gateway.ready", changed);
    ctx.addEventListener(window, "focus", changed);
    ctx.addEventListener(document, "visibilitychange", changed);
    ctx.onDispose(() => {
      clearTimeout(timer);
      for (const v of views) v.store.dispose();
      views.clear();
    });
  }
};
export {
  plugin_default as default
};
