window.__ModuleLoader__.load({id:'dsh-ego-spaces', factory(require) { const module = { exports: {} };
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.jsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var React3 = __toESM(require("react"), 1);

// src/i18n.js
var enFaults = {
  worker: "Check EGO_SPACES_PYTHON and install the dependencies in requirements.txt on the DSH host.",
  elevated: "Ego Lite refused an administrator connection. Restart the DSH backend as a standard user.",
  expired: "The live session ended. Reconnect to continue.",
  missing_cli: "Install Ego Lite on the DSH backend or set EGO_SPACES_CLI to the absolute path of the Ego Lite CLI.",
  incompatible: "Update the Ego Lite CLI on the DSH backend and complete the first-run setup in Ego Lite.",
  offline: "Start Ego Lite on the backend host as the same user that runs DSH.",
  unsupported: "Ego Spaces does not support the operating system on this backend.",
  busy: "The browser is busy. Try again.",
  api: "Connection lost. Try again.",
  changed: "The space or tab has changed.",
  protected: "This tab or space is protected. Manage it in Ego Lite.",
  duplicate: "A space with this name already exists. Choose another name.",
  no_page: "No page to preview. Only HTTP and HTTPS pages are supported.",
  no_frame: "No image received. Open the Ego Lite window on the backend host and reconnect.",
  private: "You don\u2019t have permission to perform this action.",
  return_unknown: "Couldn\u2019t confirm that control was returned. Check Ego Lite.",
  outdated: "Update Ego Spaces on the DSH backend to enable live view.",
  navigation: "Couldn\u2019t open the page. Check the address or network connection.",
  address: "Enter a full HTTP or HTTPS address.",
  history: "No page available in the browsing history.",
  focus: "Click a text field on the page first.",
  sensitive: "Enter sensitive information directly in Ego Lite.",
  unknown: "Couldn\u2019t confirm the result."
};
var en = {
  ...enFaults,
  pageInput: "Keyboard input for the page",
  unnamedSpace: (id2) => `Space ${id2}`,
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
  retry: "Retry",
  noProfiles: "No Ego Lite profile is available to create a space.",
  updateToCreate: "Update Ego Spaces on the DSH backend to create spaces.",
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
  youControl: "You\u2019re in control",
  transferring: "Switching control",
  gettingFrame: "Loading live view",
  waitingPage: "Waiting for page",
  fit: "Fit to window",
  actualSize: "Actual size",
  stopLive: "Stop live view",
  switchProfile: "Switch profile",
  avatar: "U",
  loading: "Loading spaces\u2026",
  chooseSpace: "Select a space",
  waitingFrame: "Loading page\u2026",
  connecting: "Connecting to Ego Lite\u2026",
  selectTab: "Select a tab above",
  openPage: "Enter an address above to open a page",
  takeOverTab: "Take over to enter an address in this new tab",
  connectLive: "Connect to live view",
  stopped: "Disconnected",
  paused: "Live view paused",
  drag: "Drag to move the controls. Double-click to reset.",
  aiControl: "Agent is in control",
  waitingForYou: "Waiting for you",
  watchTabs: "Take over to switch tabs.",
  takeOver: "Take over",
  endTask: "End task",
  notClosed: "Still open",
  defaultName: (n) => `New space ${n}`,
  spaceCount: (n) => `${n} ${n === 1 ? "space" : "spaces"}`,
  tabCount: (n) => `${n} ${n === 1 ? "tab" : "tabs"}`,
  closeNamedSpace: (name) => `Close space ${name}`,
  closeNamedTab: (name) => `Close tab ${name}`
};
var zhFaults = {
  worker: "\u8BF7\u68C0\u67E5 DSH \u540E\u7AEF\u7684 EGO_SPACES_PYTHON \u8DEF\u5F84\uFF0C\u5E76\u5B89\u88C5 requirements.txt \u4E2D\u7684\u4F9D\u8D56\u3002",
  elevated: "Ego Lite \u62D2\u7EDD\u4E86\u7BA1\u7406\u5458\u8FDE\u63A5\u3002\u8BF7\u4EE5\u666E\u901A\u7528\u6237\u8EAB\u4EFD\u91CD\u65B0\u542F\u52A8 DSH \u540E\u7AEF\u3002",
  expired: "\u5B9E\u65F6\u8FDE\u63A5\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002",
  missing_cli: "\u8BF7\u5728 DSH \u540E\u7AEF\u5B89\u88C5 Ego Lite\uFF0C\u6216\u5C06 EGO_SPACES_CLI \u8BBE\u4E3A Ego Lite \u547D\u4EE4\u884C\u5DE5\u5177\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002",
  incompatible: "\u8BF7\u66F4\u65B0 DSH \u540E\u7AEF\u7684 Ego Lite \u547D\u4EE4\u884C\u5DE5\u5177\uFF0C\u5E76\u5728 Ego Lite \u4E2D\u5B8C\u6210\u9996\u6B21\u542F\u52A8\u8BBE\u7F6E\u3002",
  offline: "\u8BF7\u5728\u540E\u7AEF\u4E3B\u673A\u4E0A\u7528\u8FD0\u884C DSH \u7684\u540C\u4E00\u7528\u6237\u542F\u52A8 Ego Lite\u3002",
  unsupported: "Ego Spaces \u6682\u4E0D\u652F\u6301\u6B64\u540E\u7AEF\u7684\u64CD\u4F5C\u7CFB\u7EDF\u3002",
  busy: "\u6D4F\u89C8\u5668\u6682\u65F6\u7E41\u5FD9\u3002",
  api: "\u8FDE\u63A5\u4E2D\u65AD\u3002",
  changed: "\u7A7A\u95F4\u6216\u6807\u7B7E\u9875\u5DF2\u53D8\u5316\u3002",
  protected: "\u6D4F\u89C8\u5668\u4FDD\u62A4\u4E86\u6B64\u6807\u7B7E\u9875\u6216\u7A7A\u95F4\uFF0C\u8BF7\u5728 Ego Lite \u4E2D\u64CD\u4F5C\u3002",
  duplicate: "\u5DF2\u6709\u540C\u540D\u7A7A\u95F4\uFF0C\u8BF7\u6362\u4E2A\u540D\u5B57\u3002",
  no_page: "\u6682\u65E0\u53EF\u9884\u89C8\u7684\u7F51\u9875\uFF0C\u4EC5\u652F\u6301 HTTP \u548C HTTPS\u3002",
  no_frame: "\u672A\u6536\u5230\u753B\u9762\u3002\u8BF7\u5728\u540E\u7AEF\u4E3B\u673A\u4E0A\u6253\u5F00 Ego Lite \u7A97\u53E3\u540E\u91CD\u65B0\u8FDE\u63A5\u3002",
  private: "\u6CA1\u6709\u6B64\u7A7A\u95F4\u7684\u64CD\u4F5C\u6743\u9650\u3002",
  return_unknown: "\u65E0\u6CD5\u786E\u8BA4\u662F\u5426\u5DF2\u4EA4\u8FD8\u63A7\u5236\u6743\u3002\u8BF7\u5728 Ego Lite \u67E5\u770B\u8C01\u5728\u63A7\u5236\u3002",
  outdated: "\u8BF7\u66F4\u65B0 DSH \u540E\u7AEF\u7684 Ego Spaces \u4EE5\u542F\u7528\u5B9E\u65F6\u67E5\u770B\u3002",
  navigation: "\u7F51\u9875\u672A\u80FD\u6253\u5F00\uFF0C\u8BF7\u68C0\u67E5\u7F51\u5740\u6216\u7F51\u7EDC\u3002",
  address: "\u8BF7\u8F93\u5165\u5B8C\u6574\u7684 HTTP \u6216 HTTPS \u7F51\u9875\u5730\u5740\u3002",
  history: "\u6CA1\u6709\u53EF\u8BBF\u95EE\u7684\u7F51\u9875\u8BB0\u5F55\u3002",
  focus: "\u8BF7\u5148\u70B9\u51FB\u7F51\u9875\u4E2D\u7684\u8F93\u5165\u6846\u3002",
  sensitive: "\u8BF7\u5728 Ego Lite \u4E2D\u8F93\u5165\u654F\u611F\u4FE1\u606F\u3002",
  unknown: "\u65E0\u6CD5\u786E\u8BA4\u64CD\u4F5C\u7ED3\u679C\u3002"
};
var zh = {
  ...zhFaults,
  pageInput: "\u7F51\u9875\u952E\u76D8\u8F93\u5165",
  unnamedSpace: (id2) => `\u7A7A\u95F4 ${id2}`,
  spaceName: "\u7A7A\u95F4\u540D\u79F0",
  optionalName: "\u7A7A\u95F4\u540D\u79F0\uFF08\u53EF\u9009\uFF09",
  spaceType: "\u7A7A\u95F4\u7C7B\u578B",
  personalSpace: "\u4E2A\u4EBA\u7A7A\u95F4",
  taskSpace: "\u4EFB\u52A1\u7A7A\u95F4",
  chooseProfile: "\u9009\u62E9\u6D4F\u89C8\u5668\u914D\u7F6E",
  cancel: "\u53D6\u6D88",
  create: "\u65B0\u5EFA",
  switchSpaces: "\u5207\u6362\u7A7A\u95F4",
  overview: "\u7A7A\u95F4\u603B\u89C8",
  allProfiles: "\u5168\u90E8\u6D4F\u89C8\u5668\u914D\u7F6E",
  stalePreview: "\u4E0A\u6B21\u9884\u89C8",
  retry: "\u91CD\u8BD5",
  noProfiles: "\u672A\u627E\u5230\u53EF\u7528\u4E8E\u65B0\u5EFA\u7A7A\u95F4\u7684\u6D4F\u89C8\u5668\u914D\u7F6E\u3002",
  updateToCreate: "\u8BF7\u66F4\u65B0 DSH \u540E\u7AEF\u7684 Ego Spaces \u540E\u518D\u65B0\u5EFA\u7A7A\u95F4\u3002",
  returnToPage: "\u8FD4\u56DE\u5F53\u524D\u7F51\u9875",
  newTab: "\u65B0\u6807\u7B7E\u9875",
  printPreview: "\u6253\u5370\u9884\u89C8",
  running: "\u8FD0\u884C\u4E2D",
  needsAction: "\u9700\u8981\u5904\u7406",
  personal: "\u4E2A\u4EBA",
  closeSpace: "\u5173\u95ED\u7A7A\u95F4",
  newSpace: "\u65B0\u5EFA\u7A7A\u95F4",
  newProfile: "\u65B0\u7A7A\u95F4\u7684\u6D4F\u89C8\u5668\u914D\u7F6E",
  newOptions: "\u65B0\u5EFA\u7A7A\u95F4\u9009\u9879",
  fullscreenUnavailable: "\u5F53\u524D\u7A97\u53E3\u65E0\u6CD5\u5168\u5C4F",
  pasteLimit: "\u4E00\u6B21\u6700\u591A\u7C98\u8D34 1500 \u4E2A\u5B57\u7B26",
  returnToAI: "\u4EA4\u8FD8\u7ED9 Agent",
  tabList: "\u6807\u7B7E\u5217\u8868",
  tabs: "\u7F51\u9875\u6807\u7B7E",
  closeCurrentTab: "\u5173\u95ED\u6B64\u6807\u7B7E\u9875",
  openTab: "\u6253\u5F00\u65B0\u6807\u7B7E\u9875",
  exitFullscreen: "\u9000\u51FA\u5168\u5C4F",
  fullscreen: "\u5168\u5C4F\u67E5\u770B",
  back: "\u540E\u9000",
  forward: "\u524D\u8FDB",
  reload: "\u91CD\u65B0\u52A0\u8F7D\u7F51\u9875",
  reconnect: "\u91CD\u65B0\u8FDE\u63A5\u753B\u9762",
  startLive: "\u5F00\u59CB\u5B9E\u65F6\u67E5\u770B",
  webAddress: "\u7F51\u9875\u5730\u5740",
  search: "\u8F93\u5165\u7F51\u5740\u6216\u4F7F\u7528 Google \u641C\u7D22",
  cancelEntry: "\u53D6\u6D88\u8F93\u5165",
  go: "\u524D\u5F80\u7F51\u9875",
  enterAddress: "\u8F93\u5165\u7F51\u5740",
  youControl: "\u4F60\u6B63\u5728\u63A7\u5236",
  transferring: "\u6B63\u5728\u5207\u6362\u63A7\u5236\u6743",
  gettingFrame: "\u6B63\u5728\u83B7\u53D6\u753B\u9762",
  waitingPage: "\u7B49\u5F85\u7F51\u9875",
  fit: "\u9002\u5E94\u7A97\u53E3",
  actualSize: "\u539F\u56FE\u5927\u5C0F",
  stopLive: "\u505C\u6B62\u5B9E\u65F6\u67E5\u770B",
  switchProfile: "\u5207\u6362\u6D4F\u89C8\u5668\u914D\u7F6E",
  avatar: "\u6211",
  loading: "\u6B63\u5728\u8BFB\u53D6\u7A7A\u95F4\u2026",
  chooseSpace: "\u8BF7\u9009\u62E9\u4E00\u4E2A\u7A7A\u95F4",
  waitingFrame: "\u6B63\u5728\u52A0\u8F7D\u7F51\u9875\u2026",
  connecting: "\u6B63\u5728\u8FDE\u63A5 Ego Lite\u2026",
  selectTab: "\u4ECE\u4E0A\u65B9\u9009\u62E9\u4E00\u4E2A\u7F51\u9875\u6807\u7B7E",
  openPage: "\u4ECE\u4E0A\u65B9\u8F93\u5165\u7F51\u5740\u6253\u5F00\u7F51\u9875",
  takeOverTab: "\u65B0\u6807\u7B7E\u9875\uFF0C\u63A5\u7BA1\u540E\u53EF\u4EE5\u8F93\u5165\u7F51\u5740",
  connectLive: "\u8FDE\u63A5\u5B9E\u65F6\u753B\u9762",
  stopped: "\u8FDE\u63A5\u5DF2\u505C\u6B62",
  paused: "\u5DF2\u6682\u505C\u67E5\u770B",
  drag: "\u62D6\u52A8\u63A7\u5236\u6761\uFF0C\u53CC\u51FB\u590D\u4F4D",
  aiControl: "Agent \u6B63\u5728\u63A7\u5236",
  waitingForYou: "\u7B49\u5F85\u4F60\u5904\u7406",
  watchTabs: "\u63A5\u7BA1\u540E\u53EF\u5207\u6362\u6807\u7B7E\u9875",
  takeOver: "\u63A5\u7BA1",
  endTask: "\u7EC8\u6B62\u4EFB\u52A1",
  notClosed: "\u672A\u5173\u95ED",
  defaultName: (n) => `\u65B0\u7A7A\u95F4 ${n}`,
  spaceCount: (n) => `${n} \u4E2A\u7A7A\u95F4`,
  tabCount: (n) => `${n} \u4E2A\u6807\u7B7E\u9875`,
  closeNamedSpace: (name) => `\u5173\u95ED\u7A7A\u95F4 ${name}`,
  closeNamedTab: (name) => `\u5173\u95ED\u6807\u7B7E\u9875 ${name}`
};
function faultKey(code, fallback = "unknown") {
  return typeof code === "string" && Object.hasOwn(enFaults, code) ? code : fallback;
}
function fallbackTranslator(locale) {
  const messages = /^zh(?:[-_]|$)/i.test(locale) ? zh : en;
  return (key, ...args) => {
    const value = messages[key] ?? en[key];
    return typeof value === "function" ? value(...args) : value ?? key;
  };
}

// src/live.js
var owners = /* @__PURE__ */ new Map();
var releases = /* @__PURE__ */ new Map();
var waitForRelease = () => Promise.all([...releases.values()]);
function connectLive(ctx, valid, space, mode, update, fail, listing = 0, viewport, signal) {
  const requested = performance.now();
  let sent, opened, received, reported = false;
  let ended = false, session, dispose, fallback, cancelRetry, timer, ack = 0, lastPush = 0, polling = false, stopPromise;
  const post = (action, body = {}) => ctx.rest("/live/" + action, {
    method: "POST",
    timeoutMs: action === "stop" ? 16e3 : 12e3,
    body: { session, ...body }
  });
  const active = () => !ended && valid();
  function close() {
    if (stopPromise) return stopPromise;
    ended = true;
    signal?.removeEventListener("abort", close);
    clearInterval(timer);
    clearTimeout(fallback);
    cancelRetry?.();
    dispose?.();
    stopPromise = opening.then(async () => {
      if (!session) return {};
      if (valid()) {
        try {
          const result = await post("stop");
          if (result?.ended === true && result.returned === true) return { ended: true, returned: true };
        } catch {
        }
      }
      return { fault: mode === "control" ? "return_unknown" : "api" };
    });
    if (owners.get(space.key) === close) {
      owners.delete(space.key);
      releases.set(space.key, stopPromise);
      stopPromise.then(() => {
        if (releases.get(space.key) === stopPromise) releases.delete(space.key);
      });
    }
    return stopPromise;
  }
  function lost(fault) {
    if (active()) {
      close();
      fail(mode === "view" && fault === "return_unknown" ? "api" : fault || "api");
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
  const opening = Promise.resolve().then(async () => {
    if (!active()) return;
    if (owners.has(space.key)) return lost("busy");
    owners.set(space.key, close);
    await releases.get(space.key);
    if (!active()) return;
    try {
      sent = performance.now();
      const request = { id: space.id, key: space.key, confirmed: true, mode, viewport };
      let result = await post("start", request);
      for (let retry = 0; retry < 10 && active(); retry++) {
        if (result?.fault !== "busy" || "session" in result || "ended" in result || "returned" in result) break;
        await new Promise((resolve) => {
          const timer2 = setTimeout(resolve, Math.min(150 * 2 ** retry, 2e3));
          cancelRetry = () => {
            clearTimeout(timer2);
            resolve();
          };
        });
        cancelRetry = null;
        if (!active()) return;
        result = await post("start", request);
      }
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
  if (signal?.aborted) close();
  else signal?.addEventListener("abort", close);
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
  "worker",
  "incompatible",
  "elevated",
  "unsupported"
]);
var ref = (s) => ({ id: s.id, key: s.key });
var itemsFor = (items, filter) => items.filter((s) => !filter || s.profileId === filter);
var visible = (state) => itemsFor(state.items, state.filter);
var previewFor = (state, s) => s.agent ? state.frames[s.key] : state.previews[s.key];
var sort = (s) => s.agent ? 0 : s.delegated ? 1 : 2;
var empty = () => ({
  items: [],
  profiles: [],
  frames: {},
  previews: {},
  selected: null,
  filter: "",
  error: "",
  loading: false,
  ready: false,
  modern: false,
  streaming: false,
  sending: false,
  notice: "",
  unclosed: null
});
function createStore(ctx, valid) {
  let state = empty(), live = true, queued = false, overview = false, epoch = 0, queue = [], running = 0, lastSync = -Infinity, closeTimer, refreshTimer;
  const lifetime = new AbortController();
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
  async function refresh(force = false, attempt = 0) {
    clearTimeout(refreshTimer);
    if (!active()) return;
    if (state.loading || state.sending) {
      queued = true;
      return;
    }
    const start = epoch, requested = performance.now();
    lastSync = requested;
    set({ loading: true });
    try {
      let r;
      try {
        r = await call("/spaces");
      } catch {
        r = { fault: "api" };
      }
      if (!active() || start !== epoch) return;
      if (!Array.isArray(r?.spaces)) {
        const fault = faultKey(r?.fault, "api");
        const delay = [400, 900, 1800, 3600][attempt];
        if ((fault === "busy" || fault === "api" || fault === "changed") && delay) {
          refreshTimer = setTimeout(() => refresh(force, attempt + 1), delay);
          return;
        }
        cancel();
        if (setupFaults.has(fault)) set({ ...empty(), ready: true, error: fault });
        else {
          suspend();
          set({ ready: true, frames: {}, previews: {}, error: fault });
        }
        return;
      }
      const items = r.spaces.sort((a, b) => sort(a) - sort(b)), frames = {}, previews = {};
      let selected = null;
      for (const s of items) {
        const prev = state.items.find((x) => x.key === s.key);
        if (!prev || prev.agent !== s.agent || prev.delegated !== s.delegated || prev.profileId !== s.profileId || prev.id !== s.id) {
          jobs.delete(s.key);
          continue;
        }
        if (s.key === state.selected) selected = s.key;
        const preview = state.previews[s.key];
        if (preview && !s.agent && (s.personal || s.delegated) && preview.profileId === s.profileId && preview.delegated === s.delegated && (preview.listTitle === s.title || preview.liveTitle === s.title)) previews[s.key] = preview;
        const f = state.frames[s.key];
        if (s.agent && prev.title !== s.title) jobs.delete(s.key);
        else if (f && (s.agent || (s.personal || s.delegated) && f.returned)) frames[s.key] = f;
      }
      for (const key of jobs.keys())
        if (!items.some((s) => s.key === key && s.agent)) jobs.delete(key);
      const profiles = r.profiles || [];
      for (const s of items)
        if (s.profileId && !profiles.some((p) => p.id === s.profileId))
          profiles.push({ id: s.profileId, name: s.profile, missing: true });
      const filter = profiles.some((p) => p.id === state.filter) ? state.filter : "";
      set({
        items,
        frames,
        previews,
        profiles,
        selected,
        filter,
        ready: true,
        error: "",
        listing: Math.round(performance.now() - requested),
        adaptive: r.version >= 6,
        nativeClose: r.version >= 7,
        modern: r.version >= 3,
        streaming: r.version >= 4
      });
      draw(force);
      return items;
    } finally {
      if (active()) {
        set({ loading: false });
        if (queued && !state.sending) {
          queued = false;
          refresh(overview);
        }
      }
    }
  }
  function clearPrivate() {
    return Object.fromEntries(Object.entries(state.frames).filter(([, f]) => !f.returned));
  }
  function suspend() {
    const selected = state.items.some((s) => s.key === state.selected && s.agent) ? state.selected : null;
    if (selected !== state.selected || Object.keys(state.previews).length)
      set({ selected, previews: {} });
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
    const previews = { ...state.previews };
    if (s) delete previews[s.key];
    clearTimeout(closeTimer);
    set({ sending: true, loading: false, notice: "", unclosed: null, frames, previews });
    let r;
    try {
      await waitForRelease();
      if (path2 === "/close") {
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
    const verifyClose = path2 === "/close" && r?.fault === "retained";
    if (verifyClose) await new Promise((resolve) => setTimeout(resolve, 300));
    if (!active()) return { fault: "changed" };
    set({ sending: false, notice: r?.fault && !verifyClose ? faultKey(r.fault) : "" });
    queued = false;
    const listed = await refresh();
    if (verifyClose && listed && active()) {
      if (!listed.some((row) => row.id === s.id && row.key === s.key)) return r;
      set({ unclosed: s.key });
      closeTimer = setTimeout(() => set({ unclosed: null }), 4e3);
    }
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
    reload: () => refresh(true),
    sync: () => refresh(overview),
    // The switcher needs counts during a live session, never a new selection or a frame.
    async readSpaceStatus() {
      if (!active() || overview || !state.selected || state.loading || state.sending) return;
      const { items, filter, selected } = state;
      const start = epoch;
      let reply;
      try {
        reply = await call("/spaces");
      } catch {
        return;
      }
      if (!active() || start !== epoch || overview || state.sending || state.items !== items || state.selected !== selected || state.filter !== filter || !Array.isArray(reply?.spaces)) return;
      return itemsFor(reply.spaces, filter).map(({ agent, delegated }) => ({ agent, delegated }));
    },
    revisit() {
      if (overview && !state.loading && !state.sending && !jobs.size && (!state.error || ["offline", "api", "busy"].includes(state.error)) && performance.now() - lastSync > 2e3)
        refresh(true);
    },
    overview(value) {
      overview = value;
      if (value) draw();
      else {
        queue = [];
        jobs.clear();
      }
    },
    select,
    restore(key) {
      const watched = visible(state).find((s) => s.agent && s.key === key);
      if (watched) select(watched);
    },
    suspend,
    act,
    frame,
    filter: (id2) => {
      if (!state.sending) {
        cancel();
        set({ filter: id2, frames: {}, previews: {}, loading: false, notice: "" });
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
      state.adaptive ? viewport : void 0,
      lifetime.signal
    ),
    // Visited thumbnails are display-only and never trigger a capture.
    rememberPreview(key, image, title2, count) {
      const s = state.items.find((item) => item.key === key);
      if (!s || key !== state.selected || s.agent || !(s.personal || s.delegated) || state.error) return;
      const previews = { ...state.previews };
      delete previews[key];
      if (image) {
        const keys = Object.keys(previews);
        if (keys.length >= 16) delete previews[keys[0]];
        previews[key] = {
          image,
          count,
          listTitle: s.title,
          liveTitle: title2?.slice(0, 130),
          profileId: s.profileId,
          delegated: s.delegated
        };
      }
      set({ previews });
    },
    clearPreviews() {
      if (Object.keys(state.previews).length) set({ previews: {} });
    },
    thumbnail(s, frame2) {
      if (s.agent && state.selected === s.key && frame2.image)
        set({ frames: { ...state.frames, [s.key]: { ...frame2, big: true } } });
    },
    forget: () => {
      if (!state.sending) set({ frames: clearPrivate(), previews: {}, notice: "" });
    },
    clear: () => set({ selected: null, frames: clearPrivate(), previews: {}, notice: "" }),
    dispose() {
      live = false;
      clearTimeout(closeTimer);
      lifetime.abort();
      cancel();
      listeners.clear();
      state = empty();
    }
  };
}

// src/pixel.js
var path = "M4 3h7v2h-7z M4 19h7v2h-7z M2 5h2v2h-2z M2 17h2v2h-2z M0 7h2v10h-2z M11 5h2v2h-2z M11 17h2v2h-2z M9 7h2v2h-2z M9 15h2v2h-2z M8 9h2v6h-2z M13 7h2v2h-2z M13 15h2v2h-2z M14 9h2v6h-2z M13 3h3v2h-3z M13 19h3v2h-3z M16 5h2v2h-2z M16 17h2v2h-2z M18 7h2v10h-2z M22 5h2v14h-2z";

// src/panel.css
var panel_default = ".ego-spaces-v2 {\n  --ink: var(--ui-text-primary, var(--foreground));\n  --sub: var(--ui-text-secondary, var(--muted-foreground));\n  --edge: color-mix(in srgb, var(--ink) 11%, transparent);\n  --hover: color-mix(in srgb, var(--ink) 7%, transparent);\n  --surface: color-mix(in srgb, var(--ink) 4%, transparent);\n  --blue: var(--ui-info, var(--ui-accent));\n  --accent: var(--ui-accent, var(--accent));\n  height: 100%;\n  min-height: 0;\n  min-width: 0;\n  color: var(--ink);\n  font-family: inherit;\n  font-size: 13px;\n  line-height: 1.45;\n  overflow: hidden;\n  * {\n    box-sizing: border-box;\n  }\n  button,\n  input,\n  select {\n    font: inherit;\n    color: inherit;\n    min-width: 0;\n    border: none;\n    background: none;\n    padding: 0;\n    letter-spacing: inherit;\n  }\n  button,\n  select {\n    cursor: pointer;\n  }\n  button {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    transition:\n      background-color 0.13s,\n      box-shadow 0.13s,\n      color 0.13s;\n  }\n  button:disabled,\n  select:disabled {\n    opacity: 0.58;\n    cursor: default;\n  }\n  button:focus-visible,\n  input:focus-visible,\n  label:focus-within {\n    outline: 2px solid var(--accent);\n    outline-offset: 1px;\n  }\n  svg {\n    flex-shrink: 0;\n    display: block;\n  }\n  h2,\n  h3,\n  p,\n  ul {\n    margin: 0;\n    padding: 0;\n  }\n  h2,\n  h3,\n  strong,\n  b {\n    font-weight: 560;\n    color: var(--ink);\n    line-height: 1.4;\n  }\n  h2 {\n    font-size: 15px;\n    letter-spacing: -0.3px;\n  }\n  h3 {\n    font-size: 14px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    min-width: 0;\n  }\n  small,\n  .es-count {\n    font-size: 12px;\n    color: var(--sub);\n    font-variant-numeric: tabular-nums;\n  }\n  .es-root,\n  .es-page,\n  .es-rail,\n  .es-view {\n    display: flex;\n    min-height: 0;\n    min-width: 0;\n    height: 100%;\n    overflow: hidden;\n  }\n  .es-root {\n    width: 100%;\n  }\n  .es-page {\n    width: 100%;\n    flex: 1;\n  }\n  .es-view,\n  .es-rail {\n    flex-direction: column;\n    flex: 1;\n    container-type: inline-size;\n  }\n  header,\n  .es-tools,\n  .es-step,\n  .es-info,\n  .es-name,\n  .es-create > div,\n  .es-profile,\n  .es-alert {\n    display: flex;\n    align-items: center;\n    min-width: 0;\n  }\n  header {\n    padding: 10px 13px;\n    gap: 6px;\n    flex: none;\n    min-height: 50px;\n  }\n  header small {\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    max-width: 22%;\n  }\n  .es-rail header {\n    padding: 13px 13px 8px 17px;\n    gap: 5px;\n  }\n  .es-rail header h2 {\n    margin: 0 2px 0 4px;\n  }\n  .es-count {\n    font-size: 13px;\n  }\n  .es-fill {\n    flex: 1;\n  }\n  .es-btn {\n    height: 29px;\n    width: 29px;\n    flex-shrink: 0;\n    color: var(--sub);\n    border-radius: 8px;\n  }\n  .es-btn:hover:enabled,\n  .es-profile:hover,\n  .es-secondary:hover:enabled,\n  .es-symbol {\n    background: var(--hover);\n    color: var(--ink);\n  }\n  .es-btn:active:enabled {\n    transform: scale(0.95);\n  }\n  .es-tools {\n    justify-content: space-between;\n    padding: 0 16px 8px;\n    flex: none;\n    font-size: 12px;\n    color: var(--sub);\n  }\n  .es-profile {\n    position: relative;\n    gap: 6px;\n    max-width: 80%;\n    padding: 5px 7px;\n    border-radius: 7px;\n    color: var(--sub);\n    background: var(--surface);\n    cursor: pointer;\n  }\n  .es-profile span,\n  .es-name strong,\n  .es-name span,\n  .es-info span,\n  .es-caption > small,\n  nav button span {\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .es-profile select {\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    opacity: 0;\n  }\n  .es-profile option {\n    background: var(--background);\n    color: var(--ink);\n  }\n  .es-symbol {\n    display: inline-grid;\n    place-items: center;\n    flex: none;\n    width: 33px;\n    height: 33px;\n    border-radius: 10px;\n    color: var(--sub);\n  }\n  .es-empty,\n  .es-private {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    gap: 10px;\n    text-align: center;\n    padding: 24px;\n    flex: 1;\n    min-height: 0;\n    overflow: auto;\n    color: var(--sub);\n    overflow-wrap: anywhere;\n  }\n  .es-empty svg {\n    opacity: 0.7;\n  }\n  .es-empty small {\n    max-width: 26em;\n  }\n  .es-empty button,\n  .es-private button {\n    margin-top: 8px;\n  }\n  .es-private {\n    display: grid;\n    place-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .es-private > div {\n    max-width: 340px;\n    width: 100%;\n  }\n  .es-private h2 {\n    margin: 12px 0 4px;\n    font-size: 18px;\n  }\n  .es-private .es-symbol {\n    height: 46px;\n    width: 46px;\n    border-radius: 15px;\n  }\n  .es-private ul {\n    margin: 20px 0 14px;\n  }\n  .es-private li {\n    display: flex;\n    gap: 10px;\n    text-align: left;\n    color: var(--ink);\n    padding: 10px;\n    align-items: center;\n    background: var(--surface);\n    margin: 4px 0;\n    border-radius: 9px;\n  }\n  .es-private p {\n    margin: 10px 0;\n  }\n  .es-view:fullscreen {\n    background: var(--background);\n    width: 100%;\n    height: 100%;\n    color: var(--ink);\n  }\n  .es-view header {\n    border-bottom: 1px solid var(--edge);\n    gap: 4px;\n  }\n  .es-view header h3 {\n    margin: 0 5px;\n  }\n  .es-step {\n    gap: 1px;\n    flex: none;\n  }\n  .es-step small {\n    max-width: none;\n  }\n  .es-info {\n    justify-content: space-between;\n    gap: 10px;\n    font-size: 11.5px;\n    color: var(--sub);\n    padding: 8px 15px;\n    flex: none;\n    font-variant-numeric: tabular-nums;\n  }\n  .es-info span + span {\n    flex-shrink: 0;\n  }\n  nav {\n    display: flex;\n    flex: none;\n    gap: 5px;\n    padding: 8px 12px 1px;\n    overflow: auto;\n    scrollbar-width: thin;\n  }\n  nav button {\n    max-width: 190px;\n    flex: none;\n    padding: 6px 10px;\n    color: var(--sub);\n    border-radius: 8px;\n    font-size: 12px;\n  }\n  nav button:hover,\n  nav button[aria-pressed='true'] {\n    color: var(--ink);\n    background: var(--hover);\n  }\n  .es-canvas {\n    flex: 1;\n    min-height: 0;\n    display: flex;\n    overflow: auto;\n    overscroll-behavior: contain;\n    padding: 4px 14px 0;\n  }\n  .es-canvas img {\n    display: block;\n    width: 100%;\n    height: 100%;\n    object-fit: contain;\n    cursor: zoom-in;\n    border-radius: 8px;\n    margin: auto;\n  }\n  .es-canvas.zoom img {\n    width: auto;\n    height: auto;\n    max-width: none;\n    max-height: none;\n    cursor: zoom-out;\n    flex: none;\n  }\n  footer {\n    display: flex;\n    align-items: center;\n    flex-direction: column;\n    gap: 10px;\n    flex: none;\n    padding: 12px 16px 17px;\n    text-align: center;\n    max-height: 66%;\n    overflow: auto;\n  }\n  footer:empty {\n    display: none;\n  }\n  .es-hand,\n  .es-secondary,\n  .es-primary {\n    padding: 7px 14px;\n    border-radius: 9px;\n    font-weight: 520;\n  }\n  .es-hand {\n    background: var(--ink);\n    color: var(--background);\n    border-radius: 22px;\n    padding: 9px 23px;\n    font-size: 14px;\n    box-shadow: 0 2px 10px var(--edge);\n  }\n  .es-secondary {\n    background: var(--surface);\n  }\n  .es-primary {\n    background: var(--ink);\n    color: var(--background);\n  }\n  .es-hand:hover,\n  .es-primary:hover {\n    opacity: 0.87;\n  }\n  .es-create {\n    padding: 13px 15px;\n    background: var(--surface);\n    border: 1px solid var(--edge);\n    border-radius: 13px;\n    width: min(100%, 400px);\n    text-align: left;\n    overflow-wrap: anywhere;\n  }\n  .es-create {\n    width: auto;\n    margin: 3px 13px 10px;\n    padding: 10px;\n    flex: none;\n  }\n  .es-create input {\n    display: block;\n    width: 100%;\n    background: var(--background);\n    border-radius: 7px;\n    padding: 7px 10px;\n    margin-bottom: 9px;\n  }\n  .es-create > div {\n    gap: 8px;\n    font-size: 12px;\n  }\n  .es-create label {\n    flex: 1;\n  }\n  .es-create .es-primary {\n    padding: 5px 10px;\n  }\n  .es-create small {\n    display: block;\n    margin-top: 8px;\n  }\n  .es-alert {\n    overflow-wrap: anywhere;\n    margin: 5px 14px 10px;\n    padding: 9px 10px;\n    border-radius: 9px;\n    background: var(--hover);\n    color: var(--sub);\n    font-size: 12px;\n    gap: 6px;\n    justify-content: space-between;\n  }\n  .es-alert button {\n    flex: none;\n    color: var(--ink);\n  }\n  @container (max-width:480px) {\n    .es-step,\n    .es-view header > small {\n      display: none;\n    }\n    .es-view header {\n      padding: 6px;\n      gap: 1px;\n    }\n    .es-info {\n      padding: 6px 9px;\n    }\n    .es-canvas {\n      padding: 4px 6px;\n    }\n    .es-private {\n      padding: 16px;\n    }\n  }\n\n  .es-top,\n  .es-fixes,\n  .es-address,\n  .es-url,\n  .es-actions,\n  .es-tab,\n  .es-type {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    min-width: 0;\n  }\n  .es-top {\n    padding: 6px 9px 0;\n    flex: none;\n    background: var(--surface);\n    gap: 8px;\n  }\n  .es-fixes {\n    flex: none;\n    margin-bottom: 4px;\n    gap: 2px;\n  }\n  .es-top nav {\n    display: flex;\n    flex: 1;\n    gap: 4px;\n    padding: 0;\n    align-items: center;\n    min-width: 0;\n    overflow: auto;\n    scrollbar-width: none;\n  }\n  .es-tab {\n    height: 34px;\n    max-width: min(232px, 85%);\n    min-width: min(128px, 75%);\n    flex: 0 1 192px;\n    color: var(--sub);\n    border-radius: 10px 10px 0 0;\n    position: relative;\n  }\n  .es-tab.current,\n  .es-tab:hover {\n    background: var(--hover);\n    color: var(--ink);\n  }\n  .es-tab > button:first-child,\n  .es-top nav > span {\n    justify-content: flex-start;\n    flex: 1;\n    max-width: 100%;\n    min-width: 0;\n    padding: 6px 12px;\n    gap: 8px;\n    font-size: 12px;\n  }\n  .es-top nav > span {\n    max-width: min(225px, 100%);\n  }\n  .es-tab > button:first-child:hover,\n  .es-tab > button:first-child[aria-pressed='true'] {\n    background: none;\n    color: inherit;\n  }\n  .es-tab span,\n  .es-url span {\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    min-width: 0;\n  }\n  .es-tab .es-btn {\n    width: 24px;\n    height: 24px;\n    margin-right: 5px;\n    padding: 0;\n  }\n  .es-address {\n    flex: none;\n    padding: 6px 10px 7px;\n    border-bottom: 1px solid var(--edge);\n    gap: 3px;\n  }\n  .es-url {\n    background: var(--surface);\n    border-radius: 16px;\n    flex: 1;\n    justify-content: flex-start;\n    gap: 9px;\n    height: 30px;\n    color: var(--sub);\n    padding: 0 12px;\n    margin: 0 4px;\n    font-size: 12px;\n    overflow: hidden;\n  }\n  .es-url input,\n  .es-type input {\n    flex: 1;\n    min-width: 0;\n    outline: none !important;\n  }\n  .es-url:focus-within,\n  .es-type:focus-within {\n    box-shadow: 0 0 0 1px var(--accent);\n  }\n  button.es-url:disabled {\n    opacity: 1;\n  }\n  .es-url small {\n    margin-left: auto;\n    white-space: nowrap;\n    font-size: 11px;\n    opacity: 0.85;\n  }\n  .es-url time {\n    margin-left: 6px;\n  }\n  .es-view:focus {\n    outline: none;\n  }\n  .es-view {\n    background: transparent;\n  }\n  .es-view:fullscreen {\n    background: var(--background);\n  }\n  .es-canvas {\n    padding: 0;\n    position: relative;\n    background: color-mix(in srgb, var(--ink) 2%, transparent);\n  }\n  .es-canvas img {\n    border-radius: 0;\n  }\n  .es-canvas.controlling img {\n    cursor: pointer;\n  }\n  .es-canvas img:focus {\n    outline: none;\n  }\n  .es-canvas[aria-busy='true'] img {\n    cursor: progress;\n  }\n  .es-actions {\n    justify-content: center;\n    flex-wrap: wrap;\n    gap: 8px;\n  }\n  .es-type {\n    background: var(--surface);\n    border-radius: 12px;\n    padding: 5px 6px 5px 14px;\n    gap: 12px;\n    width: min(100%, 560px);\n  }\n  .es-view footer {\n    padding: 10px 12px;\n    gap: 5px;\n  }\n  .es-hand {\n    font-size: 13px;\n    padding: 8px 19px;\n  }\n  .es-actions:empty {\n    display: none;\n  }\n  .es-view footer:has(.es-actions:only-child:empty) {\n    display: none;\n  }\n  @container (max-width:600px) {\n    .es-url time {\n      display: none;\n    }\n    .es-address {\n      padding: 5px 6px;\n      gap: 0;\n    }\n    .es-url {\n      padding: 0 8px;\n      gap: 4px;\n      margin: 0 2px;\n    }\n    .es-top {\n      padding: 4px 5px 0;\n      gap: 2px;\n    }\n    .es-fixes {\n      gap: 0;\n    }\n    .es-tab {\n      flex-shrink: 0;\n    }\n    .es-view .es-tab span {\n      font-size: 12px;\n    }\n  }\n  @container (max-width:410px) {\n    .es-url small {\n      display: none;\n    }\n    .es-view .es-btn {\n      width: 25px;\n    }\n    .es-actions {\n      gap: 3px;\n    }\n    .es-actions button {\n      font-size: 12px;\n      padding: 7px 10px;\n    }\n    .es-view .es-top nav > .es-tab {\n      max-width: calc(100% - 25px);\n    }\n  }\n\n  .es-page:fullscreen {\n    background: var(--background);\n  }\n  .es-task:active {\n    cursor: grabbing;\n  }\n  .es-overview {\n    width: 100%;\n    height: 100%;\n    overflow: auto;\n    container-type: inline-size;\n    background: var(--background);\n  }\n  .es-overview header {\n    display: grid;\n    grid-template-columns: 1fr auto 1fr;\n    position: sticky;\n    top: 0;\n    background: var(--background);\n    z-index: 3;\n    padding: 8px 18px;\n  }\n  .es-overview .es-total {\n    grid-column: 2;\n    font-family: inherit;\n    font-size: 15px;\n    line-height: 22px;\n    font-weight: 500;\n    font-variant-numeric: tabular-nums;\n    letter-spacing: normal;\n    color: var(--sub);\n    white-space: nowrap;\n  }\n  .es-overview .es-overview-actions {\n    grid-column: 3;\n    display: flex;\n    align-items: center;\n    justify-self: end;\n  }\n  .es-overview .es-profile {\n    width: fit-content;\n  }\n  .es-overview .es-create {\n    width: min(460px, 94%);\n    margin: 8px auto;\n  }\n  .es-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(min(100%, 312px), 1fr));\n    gap: clamp(22px, 2.8cqw, 48px);\n    padding: 24px 5.5% 60px;\n    align-items: start;\n    max-width: 1860px;\n    margin: auto;\n  }\n  .es-card {\n    display: flex;\n    flex-direction: column;\n    align-items: stretch;\n    gap: 10px;\n    text-align: left;\n  }\n  .es-shot {\n    width: 100%;\n    aspect-ratio: var(--es-ratio, 16 / 9);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    gap: 12px;\n    position: relative;\n    background: var(--surface);\n    border-radius: 11px;\n    box-shadow: inset 0 0 0 1px var(--edge);\n    color: var(--sub);\n    overflow: hidden;\n  }\n  .es-shot > span {\n    max-width: 84%;\n    display: -webkit-box;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n    overflow: hidden;\n    text-align: center;\n    overflow-wrap: anywhere;\n  }\n  .es-shot img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    object-position: top center;\n    position: absolute;\n    inset: 0;\n  }\n  .es-card[aria-pressed='true'] .es-shot img {\n    object-fit: contain;\n    object-position: center;\n  }\n  .es-shot small {\n    position: absolute;\n    bottom: 6px;\n    left: 8px;\n    color: white;\n    background: #222b;\n    padding: 2px 5px;\n    border-radius: 4px;\n  }\n  .es-card.agent .es-shot:after,\n  .es-card.waiting .es-shot:after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    box-shadow: inset 0 0 22px #238dfeaa;\n    pointer-events: none;\n  }\n  .es-card:hover .es-shot {\n    outline: 2px solid var(--edge);\n    outline-offset: 3px;\n  }\n  .es-card[aria-pressed='true'] .es-shot {\n    outline: 4px solid color-mix(in srgb, var(--ink) 30%, transparent);\n    outline-offset: 3px;\n  }\n  .es-name {\n    padding: 0 10px;\n    gap: 7px;\n    font-size: 15px;\n  }\n  .es-name strong {\n    flex: 1;\n    font-weight: 500;\n  }\n  .es-name > span {\n    max-width: 32%;\n    color: var(--sub);\n  }\n  .es-name small {\n    font-size: 13px;\n    border-radius: 5px;\n    padding: 1px 5px;\n    background: var(--hover);\n    white-space: nowrap;\n  }\n  .agent .es-name small {\n    background: #c6dffb;\n    color: #122a42;\n  }\n  .waiting .es-name small {\n    background: #ffdc08;\n    color: #262100;\n  }\n  .es-add .es-shot {\n    color: color-mix(in srgb, var(--ink) 25%, transparent);\n  }\n  .es-view {\n    position: relative;\n    isolation: isolate;\n    background: var(--background);\n  }\n  .es-view {\n    border-radius: 10px;\n  }\n  /* Let the menu measure the whole viewer, above the address bar. */\n  .es-view .es-top {\n    position: static;\n    z-index: 3;\n  }\n  .es-view .es-address {\n    position: relative;\n    z-index: 2;\n  }\n  .es-aura {\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    z-index: 1;\n    pointer-events: none;\n    overflow: hidden;\n    --fade: 200ms cubic-bezier(0.23, 1, 0.32, 1);\n  }\n  .es-aura::before,\n  .es-aura::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    opacity: 0;\n    transition: opacity var(--fade);\n    box-shadow: inset 0 0 3px #379cff;\n  }\n  .es-aura::before {\n    --falloff: #0886ffc2, #0886ff42 34%, #0886ff0b 70%, transparent;\n    --span: 28px;\n  }\n  .es-aura::after {\n    --falloff: #0886ffa6, #0886ff7a 16%, #0886ff42 41%, #0886ff19 66%, transparent;\n    --span: min(122px, 14cqw);\n  }\n  .es-aura::before,\n  .es-aura::after {\n    background:\n      linear-gradient(to right, var(--falloff)) left / var(--span) 100% no-repeat,\n      linear-gradient(to left, var(--falloff)) right / var(--span) 100% no-repeat,\n      linear-gradient(to bottom, var(--falloff)) top / 100% var(--span) no-repeat,\n      linear-gradient(to top, var(--falloff)) bottom / 100% var(--span) no-repeat;\n  }\n  .es-running .es-aura::after,\n  .es-delegated .es-aura::before {\n    opacity: 1;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .es-aura::before,\n    .es-aura::after {\n      transition: none;\n    }\n  }\n  .es-top {\n    height: 39px;\n    padding: 4px 12px 1px 7px;\n    background: none;\n    gap: 5px;\n  }\n  .es-tab {\n    border-radius: 18px;\n    height: 30px;\n    flex-basis: 232px;\n  }\n  .es-tab > button:first-child,\n  .es-top nav > span {\n    font-size: 14px;\n    padding: 4px 10px;\n  }\n  .es-tab .es-btn {\n    border-radius: 50%;\n  }\n  .es-fixes {\n    margin: 0;\n    gap: 9px;\n  }\n  .es-spaces {\n    height: 30px;\n    min-width: 30px;\n    padding: 0 5px;\n    position: relative;\n    border-radius: 50px;\n    border: 3px solid color-mix(in srgb, var(--ink) 20%, transparent);\n    font-weight: 550;\n    font-size: 16px;\n  }\n  .es-activity {\n    position: absolute;\n    inset: -3px;\n    border-radius: inherit;\n    padding: 3px;\n    pointer-events: none;\n    overflow: hidden;\n    mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n    mask-composite: exclude;\n  }\n  .es-activity::before {\n    content: '';\n    position: absolute;\n    inset: -50%;\n    background: conic-gradient(transparent 15%, rgb(255 255 255 / 15%) 92%, transparent);\n    animation: es-space-orbit 2s linear infinite;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .es-activity::before { animation: none; }\n  }\n  .es-spaces:hover {\n    background: var(--hover);\n  }\n  .es-spaces sup {\n    position: absolute;\n    right: -6px;\n    top: -5px;\n    min-width: 14px;\n    height: 14px;\n    line-height: 14px;\n    border-radius: 12px;\n    background: #ffd326;\n    color: #322500;\n    font-size: 10px;\n  }\n  .es-avatar {\n    border: 1px solid var(--edge);\n    background: var(--surface);\n    font-size: 11px;\n    border-radius: 50%;\n    width: 23px;\n    height: 23px;\n    flex: none;\n    margin: 0 3px;\n  }\n  .es-address {\n    height: 39px;\n    padding: 2px 8px 6px;\n    gap: 4px;\n    border: 0;\n  }\n  .es-url {\n    font-size: 14px;\n  }\n  .es-tabmenu .es-list {\n    position: absolute;\n    z-index: 5;\n    top: 39px;\n    left: 6px;\n    width: min(360px, 95%);\n    max-height: calc(100% - 48px);\n    overflow: auto;\n    background: var(--card, var(--background));\n    padding: 5px;\n    border-radius: 13px;\n    box-shadow:\n      0 12px 40px #0004,\n      0 0 0 1px var(--edge);\n  }\n  .es-list button {\n    display: flex;\n    width: 100%;\n    padding: 9px;\n    justify-content: flex-start;\n    text-align: left;\n    border-radius: 8px;\n  }\n  .es-list > small {\n    display: block;\n    padding: 6px 9px;\n  }\n  .es-list button small {\n    margin-left: auto;\n    max-width: 42%;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .es-list button:disabled,\n  .es-tab.current button:disabled {\n    opacity: 1;\n  }\n  .es-list button:enabled:hover {\n    background: var(--hover);\n  }\n  .es-list button span,\n  .es-task strong {\n    white-space: nowrap;\n    text-overflow: ellipsis;\n    overflow: hidden;\n  }\n  .es-private h3 {\n    margin: 12px auto 4px;\n    font-size: 17px;\n    font-weight: 500;\n    max-width: 440px;\n    white-space: normal;\n    overflow-wrap: anywhere;\n  }\n  .es-view footer {\n    position: absolute;\n    bottom: 24px;\n    left: 50%;\n    transform: translateX(-50%);\n    max-width: calc(100% - 18px);\n    width: max-content;\n    z-index: 2;\n    --action-height: 44px;\n    --bar-inset: 10px;\n    --button-radius: 11px;\n    border-radius: calc(var(--bar-inset) + var(--button-radius));\n    background: var(--card, var(--background));\n    box-shadow:\n      0 4px 24px #0002,\n      0 0 0 1px var(--edge);\n    padding: var(--bar-inset);\n  }\n  .es-view footer:has(.es-task) {\n    background: #18181a;\n    box-shadow: none;\n    color: #fafafa;\n    gap: 5px;\n  }\n  .es-view footer:has(.es-task) small {\n    color: #cfd2da;\n  }\n  .es-view footer:has(.es-task) button {\n    padding: 0 11px;\n    height: var(--action-height);\n    background: transparent;\n    box-shadow: none;\n    border-radius: var(--button-radius);\n    color: inherit;\n    font-size: 14px;\n  }\n  .es-view footer:has(.es-task) button:is(:hover, :focus-visible):enabled {\n    background: #ffffff24;\n  }\n  .es-view footer:has(.es-task) .es-terminate {\n    color: #ff735e;\n  }\n  .es-task {\n    cursor: grab;\n    touch-action: none;\n    user-select: none;\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    text-align: left;\n    padding: 0 8px;\n    min-width: 0;\n  }\n  .es-task > span {\n    display: grid;\n    gap: 2px;\n    min-width: 0;\n  }\n  .es-task strong {\n    color: inherit;\n    display: block;\n    max-width: min(225px, 34cqw);\n    font-size: 16px;\n    font-weight: 500;\n  }\n  .es-view footer .es-task span small {\n    font-size: 14px;\n    color: #60acff;\n  }\n  @container (max-width:500px) {\n    .es-overview header {\n      padding: 7px;\n    }\n    .es-grid {\n      grid-template-columns: 1fr 1fr;\n      gap: 21px 14px;\n      padding: 16px;\n    }\n    .es-name {\n      padding: 0;\n      font-size: 12px;\n      gap: 4px;\n    }\n    .es-name small {\n      font-size: 11px;\n    }\n    .es-name > span {\n      display: none;\n    }\n    .es-address .es-url small {\n      display: none;\n    }\n    .es-task strong {\n      font-size: 14px;\n    }\n    .es-view footer {\n      bottom: 8px;\n    }\n    .es-task {\n      padding: 0;\n      gap: 4px;\n    }\n    .es-task svg {\n      display: none;\n    }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    * {\n      animation: none !important;\n      transition: none !important;\n    }\n  }\n}\n.ego-spaces-v2 {\n  .es-view footer .es-actions {\n    flex-wrap: nowrap;\n    max-width: 100%;\n    gap: 6px;\n  }\n  .es-view footer .es-task {\n    flex: 1 1 auto;\n    min-width: 0;\n  }\n  .es-view footer .es-task > span {\n    height: var(--action-height);\n    align-content: center;\n  }\n  .es-view footer .es-task small {\n    text-overflow: ellipsis;\n    overflow: hidden;\n    white-space: nowrap;\n  }\n  .es-view footer .es-actions button {\n    white-space: nowrap;\n    flex: none;\n  }\n  @container (max-width:410px) {\n    .es-view footer:has(.es-task) button {\n      font-size: 13px;\n      padding: 0 8px;\n    }\n    .es-view footer {\n      --action-height: 40px;\n      --bar-inset: 7px;\n      --button-radius: 9px;\n    }\n  }\n  .es-page {\n    position: relative;\n    isolation: isolate;\n  }\n  .es-overview {\n    position: absolute;\n    inset: 0;\n  }\n  .es-view {\n    position: absolute;\n    inset: 0;\n    transform-origin: 0 0;\n    background: var(--background);\n    z-index: 1;\n  }\n  .es-browsing .es-view {\n    visibility: hidden;\n    pointer-events: none;\n  }\n  .es-canvas .es-ime {\n    position: absolute;\n    opacity: 0;\n    resize: none;\n    width: 1px;\n    height: 1px;\n    min-height: 0;\n    min-width: 0;\n    pointer-events: none;\n    padding: 0;\n    border: none;\n  }\n  .es-stage {\n    display: flex;\n    flex: 1;\n    min-height: 0;\n    min-width: 0;\n    overflow: hidden;\n    flex-direction: column;\n  }\n  .es-tile {\n    position: relative;\n    min-width: 0;\n  }\n  .es-tile .es-card {\n    width: 100%;\n    min-width: 0;\n  }\n  .es-shot .es-count {\n    position: absolute;\n    bottom: 9px;\n    right: 9px;\n    padding: 3px 8px;\n    border-radius: 9px;\n    font-size: 11px;\n    line-height: 16px;\n    color: var(--ink);\n    background: color-mix(in srgb, var(--background) 91%, transparent);\n    box-shadow: 0 0 0 1px var(--edge);\n  }\n  .es-tile .es-end {\n    position: absolute;\n    top: 8px;\n    right: 8px;\n    border-radius: 50%;\n    width: 26px;\n    height: 26px;\n    display: grid;\n    place-items: center;\n    background: var(--background);\n    color: var(--ink);\n    box-shadow: 0 1px 5px var(--edge);\n    opacity: 0;\n  }\n  .es-tile:is(:hover, :focus-within) .es-end {\n    opacity: 1;\n  }\n  .es-end:hover {\n    background: var(--hover);\n  }\n  @media (hover: none) {\n    .es-tile .es-end {\n      opacity: 1;\n    }\n  }\n  .es-feedback {\n    text-align: center;\n    color: var(--sub);\n    font-size: 13px;\n  }\n  .es-tile > .es-profile {\n    position: absolute;\n    bottom: 9px;\n    right: 9px;\n    max-width: 75%;\n    height: 25px;\n    font-size: 12px;\n    padding: 0 8px;\n    border-radius: 14px;\n    background: color-mix(in srgb, var(--ink) 5%, transparent);\n  }\n  .es-tile .es-options {\n    position: absolute;\n    top: 8px;\n    right: 8px;\n    display: grid;\n    place-items: center;\n    width: 30px;\n    height: 30px;\n    border-radius: 50%;\n    color: var(--sub);\n  }\n  .es-tile .es-options:is(:hover, :focus-visible, [aria-expanded='true']) {\n    background: var(--hover);\n    color: var(--ink);\n  }\n  .es-choice {\n    font: inherit;\n    color: var(--ink);\n    background: var(--background);\n    padding: 6px 8px;\n    border-radius: 7px;\n  }\n  .es-create > div {\n    flex-wrap: wrap;\n  }\n  .es-tab .es-btn {\n    flex-shrink: 0;\n  }\n  .es-card:active {\n    transform: scale(0.985);\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .es-overview,\n    .es-card {\n      animation: none;\n      transition: none;\n    }\n    .es-card:active {\n      transform: none;\n    }\n  }\n}\n@keyframes es-space-orbit { to { transform: rotate(1turn); } }\n";

// src/dsh.css
var dsh_default = ".ego-spaces-v2 {\n  width: 100%;\n  --ink: var(--dsw-alias-label-primary, CanvasText);\n  --background: var(--dsw-alias-bg-base, Canvas);\n  --card: var(--dsw-alias-bg-layer-1, var(--background));\n  --sub: var(--dsw-alias-label-secondary, GrayText);\n  --blue: var(--dsw-alias-state-business-primary, #497ad8);\n  --accent: var(--blue);\n}\n\n/* A short DSH sidebar scrolls instead of flattening the preview and add tiles. */\n.ego-spaces-v2 .es-overview .es-grid:has(> :nth-child(2)) .es-shot {\n  max-height: none;\n}";

// src/overview.css
var overview_default = ".ego-spaces-v2 {\n  .es-page { container-type: inline-size; }\n  .es-overview { container-type: size; }\n  .es-overview header {\n    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n    height: 36px;\n    min-height: 36px;\n    padding: 0 12px;\n  }\n  .es-overview .es-total { text-align: center; }\n  .es-overview .es-alert { gap: 12px; justify-content: center; flex-wrap: wrap; }\n  .es-grid {\n    --columns: 1;\n    --inset: 12px;\n    --top: var(--inset);\n    --header: 36px;\n    --row-gap: 12px;\n    --ratio: 16 / 9;\n    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));\n    max-width: none;\n    gap: var(--row-gap) clamp(18px, 4cqw, 48px);\n    padding: var(--top) var(--inset) var(--inset);\n  }\n  .es-shot { aspect-ratio: var(--ratio); min-height: 0; border-radius: 9px; }\n  .es-grid > :only-child .es-shot {\n    max-height: max(64px, 100cqh - var(--header) - var(--top) - var(--inset) - 35px);\n  }\n  @container (min-width: 700px) {\n    .es-grid {\n      --inset: clamp(24px, 10cqw - 60px, 60px);\n      --row-gap: clamp(24px, 4cqw, 48px);\n      --ratio: clamp(1.35, tan(atan2(100cqw, 100cqh)), 2.2);\n    }\n    .es-grid:has(> :nth-child(2)) { --columns: 2; }\n  }\n  /* Measured from the native window's content edge, excluding its shadow. */\n  @container (min-width: 928px) {\n    .es-overview header { height: 58px; min-height: 58px; padding-inline: 18px; }\n    .es-grid {\n      --header: 58px;\n      --inset: 60px;\n      --top: 25px;\n      --row-gap: 48px;\n      --ratio: tan(atan2(100cqw, 100cqh));\n      column-gap: 48px;\n    }\n  }\n  @container (min-width: 1030px) {\n    .es-grid:has(> :nth-child(3)) { --columns: 3; }\n  }\n  @container (min-width: 1340px) {\n    .es-grid:has(> :nth-child(4)) { --columns: 4; }\n  }\n  /* A portrait sidebar gets one track whenever the full set fits. */\n  @container (700px <= width < 928px) {\n    @container (height >= calc(150px + 2 * (100cqw - 24px) * 9 / 16)) {\n      .es-grid:has(> :nth-child(2):last-child) { --columns: 1; --ratio: 16 / 9; --row-gap: 12px; --inset: 12px; }\n    }\n    @container (height >= calc(190px + 3 * (100cqw - 24px) * 9 / 16)) {\n      .es-grid:has(> :nth-child(3):last-child) { --columns: 1; --ratio: 16 / 9; --row-gap: 12px; --inset: 12px; }\n    }\n  }\n  @container (width < 700px) or ((700px <= width < 820px) and (max-aspect-ratio: 4 / 5)) {\n    .es-grid:has(> :nth-child(2)) {\n      --columns: 1;\n      --inset: 12px;\n      --ratio: 16 / 9;\n      --row-gap: 12px;\n      --rows: 2;\n      .es-card { gap: 4px; }\n      .es-name { height: 28px; padding-inline: 0; }\n      .es-picker { margin-top: 4px; }\n      /* The add tile always has the same bounds as a preview. Scroll when needed. */\n      .es-shot {\n        border-radius: 8px;\n        max-height: max((100cqw - 24px) * 0.35, (100cqh - 48px) / var(--rows) - 44px);\n      }\n    }\n    .es-grid:has(> :nth-child(3)) { --rows: 3; }\n    .es-grid:has(> :nth-child(4)) { --rows: 4; }\n  }\n  .es-card { gap: 7px; }\n  .es-card[aria-pressed='true'] .es-shot img { object-fit: cover; object-position: top center; }\n  .es-card[aria-pressed='true'] .es-shot, .es-card:hover .es-shot {\n    outline: none;\n  }\n  .es-card[aria-pressed='true'] .es-shot::before, .es-card:hover .es-shot::before {\n    content: '';\n    position: absolute;\n    inset: 0;\n    z-index: 1;\n    border-radius: inherit;\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 24%, transparent);\n    pointer-events: none;\n  }\n  .es-card[aria-pressed='true'] .es-shot::before {\n    box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--ink) 42%, transparent);\n  }\n  .es-tile .es-end { z-index: 2; }\n  .es-name { height: 28px; padding: 0 3px; font-size: 13px; gap: 6px; }\n  .es-name small { font-size: 11px; }\n  .es-shot .es-count { font-size: 10px; bottom: 8px; right: 8px; padding: 1px 6px; }\n  .es-add .es-shot svg { width: 44px; height: 44px; }\n  .es-card-profile, .es-picker {\n    display: inline-flex;\n    gap: 6px;\n    align-items: center;\n    color: var(--sub);\n    font-size: 12px;\n    height: 28px;\n    border-radius: 8px;\n  }\n  .es-name > .es-card-profile { display: inline-flex; max-width: 39%; }\n  .es-picker {\n    display: flex;\n    margin: 7px 0 0 auto;\n    width: fit-content;\n    max-width: 100%;\n    padding: 0 5px;\n    background: var(--surface);\n    box-shadow: inset 0 0 0 1px var(--edge);\n  }\n  .es-picker:hover, .es-picker[aria-expanded='true'] { background: color-mix(in srgb, var(--ink) 6%, var(--card, var(--ui-bg-elevated, Canvas))); }\n  .es-picker svg { color: var(--sub); }\n  .es-picker[aria-expanded='true'] svg { transform: rotate(180deg); }\n  .es-face {\n    display: inline-grid;\n    place-items: center;\n    width: 19px;\n    height: 19px;\n    flex: none;\n    border-radius: 50%;\n    object-fit: cover;\n    color: white;\n    font: 600 11px/1 system-ui, sans-serif;\n  }\n  .es-avatar .es-face { width: 100%; height: 100%; }\n  .es-profile-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }\n  .es-profile-list {\n    position: fixed;\n    inset: auto;\n    z-index: 5;\n    margin: 0;\n    width: max-content;\n    min-width: 126px;\n    overflow-y: auto;\n    overscroll-behavior: contain;\n    padding: 4px;\n    color: var(--ink);\n    background: var(--card, var(--ui-bg-elevated, Canvas));\n    border: 1px solid color-mix(in srgb, var(--ink) 14%, transparent);\n    border-radius: 10px;\n    box-shadow: 0 6px 24px #0002, 0 2px 5px #0001;\n  }\n  .es-profile-list button {\n    display: flex;\n    width: 100%;\n    height: 32px;\n    padding: 0 6px;\n    justify-content: flex-start;\n    gap: 6px;\n    font-size: 12px;\n    border-radius: 6px;\n  }\n  .es-profile-list .es-profile-name { margin-right: 5px; }\n  .es-profile-list svg { margin-left: auto; color: var(--blue); }\n  .es-profile-list [aria-selected='true'] { background: color-mix(in srgb, var(--blue) 12%, transparent); }\n  .es-profile-list button:hover { background: var(--hover); }\n  .es-profile-list button:focus-visible { outline-offset: -2px; }\n}";

// src/ProfilePicker.jsx
var React = __toESM(require("react"), 1);
function Avatar({ profile }) {
  const [failed, setFailed] = React.useState(null);
  if (profile?.avatar && failed !== profile.avatar) {
    return /* @__PURE__ */ React.createElement(
      "img",
      {
        className: "es-face",
        src: profile.avatar,
        alt: "",
        draggable: false,
        onError: () => setFailed(profile.avatar)
      }
    );
  }
  const name = profile?.name || "?";
  const hue = Array.from(profile?.id || name).reduce((n, c) => (n * 31 + c.codePointAt(0)) % 360, 0);
  return /* @__PURE__ */ React.createElement("span", { className: "es-face", "aria-hidden": "true", style: { background: `hsl(${hue} 48% 39%)` } }, Array.from(name)[0].toUpperCase());
}
function ProfilePicker({ items, value, change, disabled, label }) {
  const trigger = React.useRef(null);
  const popup = React.useRef(null);
  const id2 = React.useId();
  const [open, setOpen] = React.useState(false);
  const current = items.find((p) => p.id === value);
  const close = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };
  React.useLayoutEffect(() => {
    if (!open || !current) return;
    const panel = popup.current;
    const button = trigger.current;
    const container = button.closest(".es-overview");
    function position() {
      const box = button.getBoundingClientRect();
      const bounds = container.getBoundingClientRect();
      const upper = box.top - bounds.top - 16;
      const lower = bounds.bottom - box.bottom - 16;
      const above = upper >= Math.min(234, panel.scrollHeight + 2) || upper >= lower;
      panel.style.maxWidth = `${Math.max(0, Math.min(224, bounds.width - 16))}px`;
      panel.style.maxHeight = `${Math.max(42, Math.min(234, above ? upper : lower))}px`;
      panel.style.left = `${Math.max(bounds.left + 8, Math.min(box.right, bounds.right - 8) - panel.offsetWidth)}px`;
      panel.style.top = `${above ? box.top - panel.offsetHeight - 6 : box.bottom + 6}px`;
    }
    panel.showPopover?.();
    position();
    const selected = panel.querySelector('[aria-selected="true"]') || panel.firstElementChild;
    selected?.focus({ preventScroll: true });
    if (selected) panel.scrollTop = selected.offsetTop - (panel.clientHeight - selected.offsetHeight) / 2;
    const outside = (event) => {
      if (!panel.contains(event.target) && !button.contains(event.target)) dismiss();
    };
    const dismiss = () => setOpen(false);
    const observer = new ResizeObserver(position);
    observer.observe(container);
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    container.addEventListener("scroll", dismiss);
    window.addEventListener("resize", position);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
      container.removeEventListener("scroll", dismiss);
      window.removeEventListener("resize", position);
      if (panel.hidePopover && panel.matches(":popover-open")) panel.hidePopover();
    };
  }, [open, current?.id]);
  function navigate(e) {
    if (e.key === "Tab") {
      close();
      return;
    }
    const options = Array.from(popup.current.children);
    const index = options.indexOf(document.activeElement);
    const next = {
      ArrowDown: (index + 1) % options.length,
      ArrowUp: (index + options.length - 1) % options.length,
      Home: 0,
      End: options.length - 1
    };
    if (e.key !== "Escape" && !Object.hasOwn(next, e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.key === "Escape") close();
    else options[next[e.key]].focus();
  }
  if (!current) return null;
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "es-picker",
      type: "button",
      ref: trigger,
      disabled,
      "aria-label": `${label} \xB7 ${current.name}`,
      title: current.name,
      "aria-haspopup": "listbox",
      "aria-expanded": open,
      "aria-controls": open ? id2 : void 0,
      onClick: () => setOpen(!open),
      onKeyDown: (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          setOpen(true);
        }
      }
    },
    /* @__PURE__ */ React.createElement(Avatar, { profile: current }),
    /* @__PURE__ */ React.createElement("span", { className: "es-profile-name" }, current.name),
    /* @__PURE__ */ React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "m4 6 4 4 4-4", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }))
  ), open && /* @__PURE__ */ React.createElement(
    "div",
    {
      id: id2,
      ref: popup,
      className: "es-profile-list",
      role: "listbox",
      popover: "manual",
      "aria-label": label,
      onKeyDown: navigate
    },
    items.map((p) => /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        role: "option",
        key: p.id,
        tabIndex: -1,
        title: p.name,
        "aria-selected": p.id === value,
        onClick: () => {
          change(p.id);
          close();
        }
      },
      /* @__PURE__ */ React.createElement(Avatar, { profile: p }),
      /* @__PURE__ */ React.createElement("span", { className: "es-profile-name" }, p.name),
      p.id === value && /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "m3 8 3 3 7-7", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }))
    ))
  ));
}

// src/thumbnail.js
function thumbnail(img) {
  if (!img?.naturalWidth || !img.naturalHeight) return null;
  const scale = Math.min(1, 768 / img.naturalWidth, 768 / img.naturalHeight);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  try {
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.8);
  } catch {
    return null;
  }
}

// src/Page.jsx
var React2 = __toESM(require("react"), 1);
var Translation = React2.createContext(null);
var { useEffect, useRef: useRef2, useState: useState2, useSyncExternalStore } = React2;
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
  return /* @__PURE__ */ React2.createElement(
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
    /* @__PURE__ */ React2.createElement("path", { d: icons[n] })
  );
}
function Btn({ n, label, run, disabled }) {
  return /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      className: "es-btn",
      title: label,
      "aria-label": label,
      disabled,
      onClick: run
    },
    /* @__PURE__ */ React2.createElement(Icon, { n })
  );
}
function Empty({ children, icon = "grid", action }) {
  return /* @__PURE__ */ React2.createElement("div", { className: "es-empty" }, /* @__PURE__ */ React2.createElement(Icon, { n: icon, size: 25 }), children, action);
}
function Profiles({ items, value, change, disabled, label, required }) {
  return /* @__PURE__ */ React2.createElement("label", { className: "es-profile" }, /* @__PURE__ */ React2.createElement(Icon, { n: "person", size: 14 }), /* @__PURE__ */ React2.createElement("span", null, items.find((p) => p.id === value)?.name || label), /* @__PURE__ */ React2.createElement(Icon, { n: "down", size: 13 }), /* @__PURE__ */ React2.createElement(
    "select",
    {
      "aria-label": label,
      value,
      disabled,
      onChange: (e) => change(e.target.value)
    },
    !required && /* @__PURE__ */ React2.createElement("option", { value: "" }, label),
    items.map((p) => /* @__PURE__ */ React2.createElement("option", { key: p.id, value: p.id }, p.name))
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
  const tr = React2.useContext(Translation);
  const state = useModel(store), { profiles, sending, error } = state, [name, edit] = useState2(""), [profile, choose] = useState2(nextProfile), [personal, setPersonal] = useState2(true);
  function submit(e) {
    e.preventDefault();
    if (profile && !sending) create(profile, personal, name);
  }
  return /* @__PURE__ */ React2.createElement(
    "form",
    {
      className: "es-create",
      onSubmit: submit,
      onKeyDown: (e) => {
        if (e.key === "Escape") done();
      }
    },
    /* @__PURE__ */ React2.createElement(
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
    /* @__PURE__ */ React2.createElement("div", null, store.get().adaptive && /* @__PURE__ */ React2.createElement(
      "select",
      {
        className: "es-choice",
        "aria-label": tr("spaceType"),
        value: personal ? "personal" : "task",
        onChange: (e) => setPersonal(e.target.value === "personal")
      },
      /* @__PURE__ */ React2.createElement("option", { value: "personal" }, tr("personalSpace")),
      /* @__PURE__ */ React2.createElement("option", { value: "task" }, tr("taskSpace"))
    ), /* @__PURE__ */ React2.createElement(
      Profiles,
      {
        label: tr("chooseProfile"),
        value: profile,
        items: profiles.filter((p) => !p.missing),
        change: choose
      }
    ), /* @__PURE__ */ React2.createElement("button", { type: "button", disabled: sending, onClick: done }, tr("cancel")), /* @__PURE__ */ React2.createElement("button", { className: "es-primary", disabled: !profile || sending || !!error }, tr("create")))
  );
}
function SpaceButton({ items, run, label }) {
  const waiting = items.filter((s) => s.delegated).length;
  return /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      className: "es-spaces",
      title: label + " (Alt+S)",
      "aria-label": label,
      onClick: run
    },
    items.some((s) => s.agent) && /* @__PURE__ */ React2.createElement("span", { className: "es-activity", "aria-hidden": "true" }),
    items.length,
    waiting > 0 && /* @__PURE__ */ React2.createElement("sup", null, waiting)
  );
}
function Overview({ store, open, dismiss, sidebar: sidebar2 }) {
  const Picker = sidebar2?.ProfilePicker || Profiles;
  const tr = React2.useContext(Translation);
  const state = useModel(store), rows = visible(state);
  const { profiles, loading, sending, error, modern, filter, selected } = state;
  const list = useRef2(null);
  useEffect(() => {
    const panel = list.current;
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        if (!document.hidden && !panel.querySelector('dialog[open], [aria-expanded="true"]'))
          store.revisit();
      }, 15e3);
    });
    observer.observe(panel);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [store]);
  const [adding, add] = useState2(false);
  const [chosen, choose] = useState2(null);
  const available = profiles.filter((p) => !p.missing);
  const problem = error || (!modern ? "updateToCreate" : !available.length ? "noProfiles" : "");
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
  React2.useLayoutEffect(() => {
    if (sidebar2) return;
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
  }, [sidebar2]);
  return /* @__PURE__ */ React2.createElement(
    "section",
    {
      className: "es-overview",
      ref: list,
      "aria-label": tr("overview"),
      "aria-busy": loading,
      onPointerEnter: store.revisit,
      onFocus: (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) store.revisit();
      }
    },
    /* @__PURE__ */ React2.createElement("header", null, !sidebar2 && /* @__PURE__ */ React2.createElement(
      Profiles,
      {
        items: profiles,
        value: filter,
        disabled: loading || sending,
        label: tr("allProfiles"),
        change: store.filter
      }
    ), (!error || rows.length > 0) && /* @__PURE__ */ React2.createElement("div", { className: "es-total", role: "heading", "aria-level": 2 }, tr("spaceCount", rows.length)), /* @__PURE__ */ React2.createElement("div", { className: "es-overview-actions" }, selected && /* @__PURE__ */ React2.createElement(SpaceButton, { items: rows, label: tr("returnToPage"), run: dismiss }))),
    problem && /* @__PURE__ */ React2.createElement("div", { role: "alert", className: "es-alert" }, tr(problem), /* @__PURE__ */ React2.createElement("button", { className: "es-secondary", onClick: store.reload, disabled: loading }, tr("retry"))),
    adding && /* @__PURE__ */ React2.createElement(Create, { store, done: () => add(false), create, nextProfile }),
    state.notice && !error && /* @__PURE__ */ React2.createElement("div", { className: "es-feedback", role: "status" }, tr(state.notice)),
    /* @__PURE__ */ React2.createElement("div", { className: "es-grid" }, rows.map((s) => {
      const f = previewFor(state, s), count = f?.count ?? f?.tabs?.length, kind = s.agent ? "agent" : s.delegated ? "waiting" : "private";
      return /* @__PURE__ */ React2.createElement("div", { className: "es-tile", key: s.key }, /* @__PURE__ */ React2.createElement(
        "button",
        {
          className: "es-card " + kind,
          "data-space": s.key,
          title: title(s, tr) + " \xB7 " + s.profile,
          disabled: sending || !!error,
          "aria-pressed": s.key === selected,
          onClick: () => open(s)
        },
        /* @__PURE__ */ React2.createElement("span", { className: "es-shot" }, f?.image ? /* @__PURE__ */ React2.createElement("img", { src: f.image, alt: "" }) : /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(Icon, { n: s.personal ? "globe" : s.delegated ? "hand" : "tab", size: 24 }), /* @__PURE__ */ React2.createElement("span", null, s.title || tr("newTab"))), count > 0 && /* @__PURE__ */ React2.createElement("span", { className: "es-count" }, tr("tabCount", count)), state.unclosed === s.key ? /* @__PURE__ */ React2.createElement("small", { role: "status" }, tr("notClosed")) : f?.stale && f.image ? /* @__PURE__ */ React2.createElement("small", null, tr("stalePreview")) : f?.kind === "paper" && /* @__PURE__ */ React2.createElement("small", null, tr("printPreview"))),
        /* @__PURE__ */ React2.createElement("span", { className: "es-name" }, /* @__PURE__ */ React2.createElement("small", null, s.agent ? tr("running") : s.delegated ? tr("needsAction") : tr("personal")), /* @__PURE__ */ React2.createElement("strong", null, spaceTitle(s, tr)), sidebar2 ? /* @__PURE__ */ React2.createElement("span", { className: "es-card-profile" }, /* @__PURE__ */ React2.createElement(sidebar2.Avatar, { profile: profiles.find((p) => p.id === s.profileId) || { name: s.profile } }), /* @__PURE__ */ React2.createElement("span", { className: "es-profile-name" }, s.profile)) : /* @__PURE__ */ React2.createElement("span", null, s.profile))
      ), s.canEnd && /* @__PURE__ */ React2.createElement(
        "button",
        {
          className: "es-end",
          title: tr("closeSpace"),
          "aria-label": tr("closeNamedSpace", spaceTitle(s, tr)),
          disabled: sending || !!error,
          onClick: () => store.act("/close", s)
        },
        /* @__PURE__ */ React2.createElement(Icon, { n: "close", size: 15 })
      ));
    }), !problem && /* @__PURE__ */ React2.createElement("div", { className: "es-tile" }, /* @__PURE__ */ React2.createElement(
      "button",
      {
        className: "es-card es-add",
        disabled: sending || !nextProfile,
        title: tr("newSpace"),
        "aria-label": tr("newSpace"),
        onClick: () => create(nextProfile)
      },
      /* @__PURE__ */ React2.createElement("span", { className: "es-shot" }, /* @__PURE__ */ React2.createElement(Icon, { n: "plus", size: 44 }))
    ), /* @__PURE__ */ React2.createElement(
      Picker,
      {
        items: available,
        value: nextProfile,
        change: (id2) => choose({ filter, id: id2 }),
        label: tr("newProfile"),
        disabled: sending,
        required: true
      }
    ), !sidebar2 && /* @__PURE__ */ React2.createElement(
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
      /* @__PURE__ */ React2.createElement(Icon, { n: "more", size: 18 })
    )))
  );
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
function Viewer({ store, overview, grid, still, notify: notify2, sidebar: sidebar2 }) {
  const tr = React2.useContext(Translation);
  const state = useModel(store), { items, selected, loading, sending, error, notice, modern } = state;
  const s = items.find((x) => x.key === selected), personal = s?.personal;
  const [zoom, Z] = useState2(false), [full, F] = useState2(false), [transfer, hold] = useState2(null), [paused, W] = useState2(null);
  const [address, B] = useState2(null);
  const stage = useRef2(null), lastSize = useRef2(null);
  const typing = useRef2(null), composing = useRef2(false), lastMove = useRef2(0), newTabPending = useRef2(false);
  const root = useRef2(null), img = useRef2(null), timer = useRef2(null), wheel = useRef2(0), strip = useRef2(null), cast = useRef2(null);
  const [stream, setStream] = useState2(null), [shown, show] = useState2(false), [issue, warn] = useState2(""), [pending, working] = useState2(false);
  const mode = shown && !grid && state.streaming && s && !error && paused !== selected ? s.agent ? "view" : "control" : null;
  const [status, setStatus] = useState2(null);
  useEffect(() => {
    if (!mode) return;
    let stopped = false, pending2 = false;
    const timer2 = setInterval(async () => {
      if (pending2 || document.hidden) return;
      pending2 = true;
      const items2 = await store.readSpaceStatus();
      pending2 = false;
      if (!stopped && items2) setStatus({ source: state.items, selected, filter: state.filter, items: items2 });
    }, 15e3);
    return () => {
      stopped = true;
      clearInterval(timer2);
    };
  }, [mode, store, state.items, state.filter, selected]);
  const f = mode && stream?.key === selected && stream.mode === mode ? stream.frame : null;
  const changing = useRef2(false);
  const handover = shown && !grid && !error && !issue && s && transfer?.id === s.id && transfer.profile === s.profileId && (selected === transfer.key || selected === transfer.next || changing.current && !transfer.next) ? transfer : null;
  const preview = handover && !f?.image && !f?.fault && !f?.blank && (!f?.tab || f.tab === handover.frame?.tab) ? handover.frame : shown && grid && !error ? still : null;
  const connectingImage = mode && !f && !preview ? previewFor(state, s)?.image : null;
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
        if (cast.current) store.suspend();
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
          notify2({ kind: "error", message: tr("return_unknown") });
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
      root.current?.parentElement?.requestFullscreen?.().catch(() => notify2({ kind: "info", message: tr("fullscreenUnavailable") }));
  }
  async function finishSpace(onlyTab) {
    if (locked || !s || mode && !await end()) return;
    overview(null);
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
  const [positionBar, moveBar] = useState2(null);
  const drag = useRef2(null);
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
  const bar = useRef2(null);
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
  const [menu, setMenu] = useState2(false);
  useEffect(() => {
    setMenu(false);
  }, [selected, mode]);
  const showSpaces = async () => {
    const frame = f?.image || f?.blank ? f : preview;
    if (s?.agent && frame?.image) store.thumbnail(s, frame);
    if (sidebar2 && s && !s.agent && !document.hidden && !connectingImage) {
      const image = frame?.image && !frame.fault ? sidebar2.thumbnail(img.current) : null;
      store.rememberPreview(selected, image, frame?.title, frame?.tabs?.length);
    }
    const closing = cast.current?.close();
    overview(frame);
    await closing;
    if (store.get().selected === selected) store.sync();
  };
  const tabTitle = (t) => t.host ? t.title || t.host : tr("newTab");
  return /* @__PURE__ */ React2.createElement(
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
    /* @__PURE__ */ React2.createElement("div", { className: "es-aura", "aria-hidden": "true" }),
    /* @__PURE__ */ React2.createElement("div", { className: "es-top" }, /* @__PURE__ */ React2.createElement("div", { className: "es-tabmenu" }, /* @__PURE__ */ React2.createElement(
      Btn,
      {
        n: "down",
        label: tr("tabList"),
        run: () => setMenu(!menu),
        disabled: !f || !tabs.length
      }
    ), menu && /* @__PURE__ */ React2.createElement("div", { className: "es-list" }, mode === "view" && /* @__PURE__ */ React2.createElement("small", null, tr("watchTabs")), tabs.map((t) => /* @__PURE__ */ React2.createElement(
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
      /* @__PURE__ */ React2.createElement(Icon, { n: t.tab === (tab || preview?.tab || preview?.blank) ? "check" : "globe" }),
      /* @__PURE__ */ React2.createElement("span", null, tabTitle(t)),
      mode === "view" && t.host && /* @__PURE__ */ React2.createElement("small", null, t.host)
    )))), /* @__PURE__ */ React2.createElement("nav", { ref: strip, "aria-label": tr("tabs") }, tabs.length ? tabs.map((t) => /* @__PURE__ */ React2.createElement(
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
      /* @__PURE__ */ React2.createElement(
        "button",
        {
          disabled: !control || locked || !!f?.pending,
          "aria-pressed": t.tab === (tab || preview?.tab || preview?.blank),
          title: mode === "view" ? `${tabTitle(t)} \xB7 ${tr("watchTabs")}` : tabTitle(t),
          onClick: () => switchTab(t)
        },
        /* @__PURE__ */ React2.createElement(Icon, { n: "globe", size: 14 }),
        /* @__PURE__ */ React2.createElement("span", null, tabTitle(t))
      ),
      canClose(t) && /* @__PURE__ */ React2.createElement(
        Btn,
        {
          n: "close",
          label: t.tab === tab ? tr("closeCurrentTab") : tr("closeNamedTab", tabTitle(t)),
          run: () => closeTab(t),
          disabled: locked
        }
      )
    )) : /* @__PURE__ */ React2.createElement("span", { className: "es-tab current" }, /* @__PURE__ */ React2.createElement(Icon, { n: "globe", size: 14 }), /* @__PURE__ */ React2.createElement("span", null, s ? name : "Ego Lite")), control && tab && /* @__PURE__ */ React2.createElement(Btn, { n: "plus", label: tr("openTab"), run: newTab, disabled: locked })), /* @__PURE__ */ React2.createElement("div", { className: "es-fixes" }, /* @__PURE__ */ React2.createElement(
      SpaceButton,
      {
        items: mode && status?.source === state.items && status.selected === selected && status.filter === state.filter ? status.items : visible(state),
        label: tr("switchSpaces"),
        run: showSpaces
      }
    ), (!sidebar2 || sidebar2.fullscreen) && document.fullscreenEnabled && /* @__PURE__ */ React2.createElement(
      Btn,
      {
        n: full ? "reduce" : "expand",
        label: full ? tr("exitFullscreen") : tr("fullscreen"),
        run: toggle
      }
    ))),
    s && /* @__PURE__ */ React2.createElement("div", { className: "es-address" }, /* @__PURE__ */ React2.createElement(
      Btn,
      {
        n: "prev",
        label: tr("back"),
        run: () => remoteAct("back"),
        disabled: !control || !tab || locked
      }
    ), /* @__PURE__ */ React2.createElement(
      Btn,
      {
        n: "next",
        label: tr("forward"),
        run: () => remoteAct("forward"),
        disabled: !control || !tab || locked
      }
    ), control && /* @__PURE__ */ React2.createElement(
      Btn,
      {
        n: "reload",
        label: tr("reload"),
        disabled: locked || busy || !tab,
        run: () => remoteAct("reload")
      }
    ), address && control ? /* @__PURE__ */ React2.createElement("form", { className: "es-url", onSubmit: go }, /* @__PURE__ */ React2.createElement(Icon, { n: "globe", size: 14 }), /* @__PURE__ */ React2.createElement(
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
    ), /* @__PURE__ */ React2.createElement(Btn, { n: "close", label: tr("cancelEntry"), run: () => B(null) }), /* @__PURE__ */ React2.createElement("button", { "aria-label": tr("go"), disabled: locked }, /* @__PURE__ */ React2.createElement(Icon, { n: "arrow" }))) : /* @__PURE__ */ React2.createElement(
      "button",
      {
        type: "button",
        className: "es-url",
        title: control ? tr("enterAddress") : f?.host || name,
        disabled: !control || !tab || locked,
        onClick: editAddress
      },
      /* @__PURE__ */ React2.createElement(Icon, { n: f?.host ? "globe" : "tab", size: 14 }),
      /* @__PURE__ */ React2.createElement("span", null, f?.address || f?.host || preview?.address || preview?.host || (control && tab ? tr("enterAddress") : s.delegated ? tr("youControl") : personal ? tr("personalSpace") : busy ? tr("gettingFrame") : tr("waitingPage")))
    ), f?.image && /* @__PURE__ */ React2.createElement(
      Btn,
      {
        n: zoom ? "reduce" : "zoom",
        label: zoom ? tr("fit") : tr("actualSize"),
        run: () => Z(!zoom)
      }
    ), mode && /* @__PURE__ */ React2.createElement(Btn, { n: "pause", label: tr("stopLive"), run: end }), /* @__PURE__ */ React2.createElement(
      "button",
      {
        className: "es-avatar",
        onClick: showSpaces,
        title: s.profile,
        "aria-label": tr("switchProfile")
      },
      sidebar2 ? /* @__PURE__ */ React2.createElement(sidebar2.Avatar, { profile: state.profiles.find((p) => p.id === s.profileId) || { name: s.profile } }) : s.profile?.[0] || tr("avatar")
    )),
    /* @__PURE__ */ React2.createElement("div", { className: "es-stage", ref: stage }, !s ? /* @__PURE__ */ React2.createElement(Empty, null, tr(error || notice || "chooseSpace")) : !state.streaming ? /* @__PURE__ */ React2.createElement(Empty, null, tr("outdated")) : connectingImage ? /* @__PURE__ */ React2.createElement("div", { className: "es-canvas", "aria-busy": "true" }, /* @__PURE__ */ React2.createElement("img", { src: connectingImage, draggable: false, alt: tr("connecting") })) : f?.image || preview?.image ? /* @__PURE__ */ React2.createElement(
      "div",
      {
        className: "es-canvas" + (zoom ? " zoom" : "") + (control ? " controlling" : ""),
        "aria-busy": busy
      },
      /* @__PURE__ */ React2.createElement(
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
      interactive && /* @__PURE__ */ React2.createElement(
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
    ) : preview?.blank && !f ? /* @__PURE__ */ React2.createElement(Empty, { icon: "tab" }, tr("newTab")) : mode ? /* @__PURE__ */ React2.createElement(
      Empty,
      {
        icon: "tab",
        action: f?.blank && control ? /* @__PURE__ */ React2.createElement("button", { className: "es-primary", onClick: editAddress }, tr("enterAddress")) : null
      },
      busy ? f?.pending ? tr("waitingFrame") : tr("connecting") : tabs.length ? f?.blank ? tr("newTab") : tr("selectTab") : f?.blank ? control ? tr("openPage") : tr("takeOverTab") : tr("no_page")
    ) : /* @__PURE__ */ React2.createElement(
      Empty,
      {
        icon: "tab",
        action: /* @__PURE__ */ React2.createElement("button", { className: "es-secondary", disabled: locked, onClick: read }, tr("connectLive"))
      },
      issue ? tr("stopped") : tr("paused")
    )),
    s && (!personal || error || issue || notice) && /* @__PURE__ */ React2.createElement(
      "footer",
      {
        ref: bar,
        style: positionBar ? { ...positionBar, transform: "none", bottom: "auto" } : void 0
      },
      (issue || notice || error) && /* @__PURE__ */ React2.createElement("small", { role: "status" }, tr(error || issue || notice)),
      /* @__PURE__ */ React2.createElement("div", { className: "es-actions" }, !personal && /* @__PURE__ */ React2.createElement(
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
        /* @__PURE__ */ React2.createElement(Icon, { n: s.agent ? "pointer" : "hand", size: 20 }),
        /* @__PURE__ */ React2.createElement("span", null, /* @__PURE__ */ React2.createElement("strong", null, spaceTitle(s, tr)), /* @__PURE__ */ React2.createElement("small", null, handover && !f?.image ? tr("transferring") : mode ? s.agent ? tr("aiControl") : tr("youControl") : s.agent ? tr("paused") : tr("waitingForYou")))
      ), !personal && /* @__PURE__ */ React2.createElement(
        "button",
        {
          className: "es-hand",
          disabled: locked || !modern || !!mode && !f,
          onClick: transferControl
        },
        s.agent ? tr("takeOver") : tr("returnToAI")
      ), s.agent && modern && !s.pinned && /* @__PURE__ */ React2.createElement("button", { className: "es-terminate", disabled: locked, onClick: () => finishSpace() }, tr("endTask")))
    )
  );
}
function Page({ store, notify: notify2, sidebar: sidebar2 }) {
  const tr = React2.useContext(Translation);
  const state = useModel(store), rows = visible(state);
  const [grid, setGrid] = useState2(false);
  const [snapshot, save] = useState2(null);
  const still = !state.error && snapshot?.key === state.selected ? snapshot?.frame : null;
  const browsing = grid || !state.selected && state.ready && (!rows.length || !!state.error);
  useEffect(() => {
    store.overview(browsing);
  }, [browsing, store]);
  const last = useRef2(false), motion = useRef2(null), origin = useRef2(null);
  useEffect(() => {
    const forget = () => {
      save(null);
      store.suspend();
    };
    const clear = () => {
      if (document.hidden) forget();
    };
    const online = () => {
      if (!document.hidden && root.current?.getClientRects().length) store.sync();
    };
    window.addEventListener("online", online);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) forget();
    });
    observer.observe(root.current);
    document.addEventListener("visibilitychange", clear);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", clear);
      window.removeEventListener("online", online);
    };
  }, []);
  React2.useLayoutEffect(() => {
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
    if (!box || !full.width || !box.width || matchMedia("(prefers-reduced-motion: reduce)").matches || !view.animate) {
      if (browsing) save(null);
      return;
    }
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
      if (motion.current !== animation) return;
      motion.current = null;
      if (browsing) save(null);
    };
  }, [browsing]);
  const root = useRef2(null);
  const show = (frame) => {
    save(frame ? { key: state.selected, frame } : null);
    setGrid(true);
  };
  function open(s) {
    origin.current = root.current.querySelector(`[data-space="${s.key}"] .es-shot`)?.getBoundingClientRect();
    save(null);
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
  const restored = useRef2(false);
  useEffect(() => {
    if (grid || !state.ready || state.sending || state.error) return;
    if (!restored.current && !state.selected) {
      try {
        store.restore(sessionStorage.getItem(store.selectionKey));
      } catch {
      }
    }
    restored.current = true;
    if (!store.get().selected) setGrid(true);
  }, [grid, state.ready, state.selected, state.error, state.sending, store]);
  useEffect(() => {
    function shortcut(e) {
      if (!state.ready || !root.current?.getClientRects().length || e.defaultPrevented || e.isComposing || state.sending)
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
  }, [grid, state.ready, state.selected, state.items, state.filter, state.sending]);
  return /* @__PURE__ */ React2.createElement("div", { className: "es-page" + (browsing ? " es-browsing" : ""), ref: root }, browsing && /* @__PURE__ */ React2.createElement(Overview, { sidebar: sidebar2, store, open, dismiss }), state.ready ? /* @__PURE__ */ React2.createElement(Viewer, { sidebar: sidebar2, notify: notify2, store, overview: show, grid: browsing, still }) : /* @__PURE__ */ React2.createElement(Empty, null, /* @__PURE__ */ React2.createElement("span", { role: "status" }, tr("loading"))));
}

// src/client.jsx
var { useEffect: useEffect2, useRef: useRef3, useState: useState3 } = React3;
var sidebar = { Avatar, ProfilePicker, thumbnail };
var id = "dsh-ego-spaces";
var api = {
  async rest(path2, { method = "GET", body, timeoutMs }) {
    const response = await fetch(`api/${id}${path2}`, {
      method,
      cache: "no-store",
      credentials: "same-origin",
      mode: "same-origin",
      redirect: "error",
      signal: AbortSignal.timeout(timeoutMs),
      headers: body ? { "Content-Type": "application/json" } : void 0,
      body: body ? JSON.stringify(body) : void 0
    });
    if (!response.ok && ![429, 503].includes(response.status)) throw Error("DSH request failed");
    return response.json();
  }
};
function notify({ message }) {
  const notice = document.createElement("div");
  notice.setAttribute("role", "alert");
  notice.textContent = message;
  Object.assign(notice.style, {
    position: "fixed",
    zIndex: 2147483647,
    right: "16px",
    bottom: "16px",
    maxWidth: "min(420px, 90vw)",
    padding: "12px 16px",
    borderRadius: "8px",
    color: "var(--dsw-alias-label-primary, CanvasText)",
    background: "var(--dsw-alias-bg-layer-1, Canvas)",
    boxShadow: "0 2px 16px #0003",
    pointerEvents: "none"
  });
  document.body.appendChild(notice);
  setTimeout(() => notice.remove(), 1e4);
}
function Mark({ size = 16, className }) {
  return /* @__PURE__ */ React3.createElement("svg", { viewBox: "0 0 24 24", width: size, height: size, className, "aria-hidden": "true" }, /* @__PURE__ */ React3.createElement("path", { fill: "currentColor", fillRule: "evenodd", d: path }));
}
function Title() {
  return /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement(Mark, { size: 14 }), "Ego Spaces");
}
function Panel({ tab, sessionId, language }) {
  const [store] = useState3(() => ({
    ...createStore(api, () => true),
    selectionKey: `dsh-ego-spaces:last:${sessionId}`
  }));
  const tr = React3.useMemo(() => fallbackTranslator(language), [language]);
  const attached = useRef3(false);
  useEffect2(() => tab.actions.bindCommands({ refresh: store.reload }), [tab.actions, store]);
  useEffect2(() => {
    attached.current = true;
    const refresh = () => {
      if (!document.hidden && !store.get().sending) store.sync();
    };
    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      attached.current = false;
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      queueMicrotask(() => {
        if (!attached.current) store.dispose();
      });
    };
  }, [store]);
  return /* @__PURE__ */ React3.createElement(Translation.Provider, { value: tr }, /* @__PURE__ */ React3.createElement("div", { className: "ego-spaces-v2" }, /* @__PURE__ */ React3.createElement("style", null, panel_default + dsh_default + overview_default), /* @__PURE__ */ React3.createElement("div", { className: "es-root" }, /* @__PURE__ */ React3.createElement(Page, { sidebar, store, notify }))));
}
function Body({ useTabInfo, sessionId, t }) {
  const { tab } = useTabInfo();
  return tab.visible ? /* @__PURE__ */ React3.createElement(Panel, { key: tab.id, tab, sessionId, language: t("language") }) : null;
}
var inject = ["slots", "locale", "sidebarRightTabs"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(id, {
    en: { language: "en", description: "View and manage spaces in Ego Lite" },
    zh: { language: "zh", description: "\u67E5\u770B\u548C\u7BA1\u7406 Ego Lite \u7A7A\u95F4" }
  }), "ego-spaces: translations");
  const t = ctx.locale.bind(id);
  const title2 = () => "Ego Spaces";
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id,
    kind: "ego-spaces",
    title: title2,
    priority: "extension",
    multiple: false,
    keepMounted: false,
    guide: [{ id: "open", title: title2, description: () => t("description"), icon: Mark, order: 35 }]
  }), "ego-spaces: tab");
  const slot = "sidebar.right.pane.tab";
  ctx.effect(() => ctx.slots.inject(slot, () => ctx.slots.register({
    name: slot,
    key: id,
    locale: id
  }, Body)), "ego-spaces: body");
  ctx.effect(() => ctx.slots.inject(slot + ".title", () => ctx.slots.register({
    name: slot + ".title",
    key: id
  }, Title)), "ego-spaces: title");
}
return module.exports; }});
