"""Integration tests. Use only the isolated Ego Lite profile and moving test page."""

import base64
import io
import os
import subprocess
import unittest
from pathlib import Path

from fastapi import FastAPI
from fastapi.testclient import TestClient
from PIL import Image

from dashboard import plugin_api as api

app = FastAPI()
app.include_router(api.router)


@unittest.skipUnless(
    os.getenv("EGO_DISPOSABLE") == "yes"
    and Path.home()
    .resolve()
    .is_relative_to(Path(os.environ.get("TMPDIR", "/dev/null")).resolve())
    and (Path.home() / ".hermes").resolve() == Path(api.get_hermes_home()).resolve(),
    "isolated home only",
)
class Live(unittest.TestCase):
    def setUp(self):
        self.client = self.enterContext(
            TestClient(app, base_url="http://127.0.0.1", client=("127.0.0.1", 51234))
        )

    def entry(self, name):
        return next(
            s for s in self.client.get("/spaces").json()["spaces"] if s["name"] == name
        )

    def post(self, route, **params):
        r = self.client.post("/live/" + route, json=params)
        self.assertEqual(r.status_code, 200, r.text[:100])
        return r.json()

    def start(self, space, mode):
        body = {"id": space["id"], "key": space["key"], "mode": mode}
        self.assertEqual(self.client.post("/live/start", json=body).status_code, 422)
        v = self.post("start", **body, confirmed=True)
        self.assertIn("session", v, v.get("fault"))
        return v["session"]

    def test_agent_watch_does_not_activate_another_tab(self):
        space = self.entry("按钮验证")
        self.assertTrue(space["agent"])
        sid = self.start(space, "view")
        try:
            first = self.post("next", session=sid, after=0)
            other = next(t["tab"] for t in first["tabs"] if not t["active"])
            denied = self.post("input", session=sid, op="switch", tab=other)
            self.assertEqual(denied.get("fault"), "private")
            self.assertEqual(
                self.post("next", session=sid, after=0)["tab"], first["tab"]
            )
        finally:
            self.assertTrue(self.post("stop", session=sid).get("returned"))
        refused = self.client.post(
            "/frame", json={"id": space["id"], "key": space["key"], "tab": other}
        ).json()
        self.assertEqual(refused.get("fault"), "private")
        fresh = self.client.post(
            "/frame", json={"id": space["id"], "key": space["key"]}
        ).json()
        self.assertEqual(fresh.get("tab"), first["tab"])

    def test_changing_title(self):
        s = self.entry("直播测试")
        self.assertTrue(s["personal"])
        self.assertEqual(s["key"], self.entry("直播测试")["key"])
        session = self.start(s, "view")
        try:
            self.assertTrue(self.entry("直播测试")["personal"])
            self.assertEqual(
                self.post(
                    "input", session=session, op="click", tab="0" * 24, x=0.1, y=0.1
                ).get("fault"),
                "private",
            )
            seq = 0
            images = set()
            for _ in range(14):
                v = self.post("next", session=session, after=seq)
                self.assertGreater(v["seq"], seq)
                seq = v["seq"]
                if v.get("image"):
                    data = base64.b64decode(v["image"].split(",")[1])
                    Image.open(io.BytesIO(data)).verify()
                    images.add(data)
                if len(images) >= 5:
                    break
            self.assertGreaterEqual(len(images), 5)
            other = next(t for t in v["tabs"] if t["tab"] != v["tab"])
            denied = self.post("input", session=session, op="switch", tab=other["tab"])
            self.assertEqual(denied.get("fault"), "private")
        finally:
            self.assertTrue(self.post("stop", session=session).get("returned"))
        self.assertTrue(self.entry("直播测试")["personal"])
        self.assertEqual(len(self.entry("直播测试")["titles"]), 2)
        self.assertEqual(
            self.post("next", session=session, after=0).get("fault"), "expired"
        )

    def test_close_delegated_last_tab(self):
        name = "Close delegated blank"
        created = self.client.post("/create", json={"name": name, "profileId": "Default"}).json()
        self.assertTrue(created.get("ok"))
        s = self.entry(name)
        handoff = self.client.post("/control", json={
            "id": s["id"], "key": s["key"], "action": "handoff", "confirmed": True,
        }).json()
        self.assertTrue(handoff.get("ok"))
        s = self.entry(name)
        self.assertTrue(s["delegated"])
        self.assertTrue(s["canEnd"], "an unpinned delegated task needs a close action")
        sid = self.start(s, "control")
        try:
            v = self.post("next", session=sid, after=0)
            self.assertEqual(len(v["tabs"]), 1)
            self.assertTrue(v["tabs"][0]["canClose"])
            tab = v["blank"]
            # A stale multi-tab click must never manufacture another tab.
            reply = self.post("input", session=sid, op="closeTab", tab=tab, confirmClose=True)
            self.assertEqual(reply.get("fault"), "changed")
        finally:
            self.assertTrue(self.post("stop", session=sid)["returned"])
        ref = {"id": s["id"], "key": s["key"]}
        review = self.client.post("/review", json=ref).json()
        self.assertEqual(review.get("onlyTab"), tab)
        self.assertEqual(self.entry(name), s)
        wrong = self.client.post("/close", json={**ref, "review": "0" * 24, "confirmed": True}).json()
        self.assertEqual(wrong.get("fault"), "changed")
        self.assertEqual(self.entry(name), s)
        result = self.client.post("/close", json={**ref, "review": review["review"], "confirmed": True}).json()
        self.assertTrue(result.get("ok"), result.get("fault"))
        self.assertNotIn(s["id"], [row["id"] for row in self.client.get("/spaces").json()["spaces"]])

    def test_blank_control(self):
        name = "新建空白测试"
        r = self.client.post(
            "/create", json={"name": name, "profileId": "Default"}
        ).json()
        self.assertTrue(r.get("ok"), r)

        def body():
            s = self.entry(name)
            return {"id": s["id"], "key": s["key"], "confirmed": True}

        self.assertTrue(
            self.client.post("/control", json={**body(), "action": "handoff"}).json()[
                "ok"
            ]
        )
        sid = self.start(self.entry(name), "control")
        try:
            v = self.post("next", session=sid, after=0)
            self.assertTrue(v.get("blank"))
            self.assertEqual(
                self.post(
                    "input", session=sid, tab=v["blank"], op="goto", address="file:///"
                )["fault"],
                "address",
            )
            ack = self.post(
                "input",
                session=sid,
                tab=v["blank"],
                op="goto",
                address="http://127.0.0.1:38742/",
            )
            self.assertTrue(ack.get("ok"), ack)
            for _ in range(4):
                v = self.post("next", session=sid, after=v["seq"])
                if v.get("image"):
                    break
            self.assertTrue(v.get("image"))
        finally:
            self.assertTrue(self.post("stop", session=sid)["returned"])
            self.assertTrue(self.entry(name)["delegated"])
            self.assertTrue(
                self.client.post(
                    "/control", json={**body(), "action": "resume"}
                ).json()["ok"]
            )
            params = body()
            review = self.client.post(
                "/review", json={"id": params["id"], "key": params["key"]}
            ).json()
            self.assertTrue(
                self.client.post(
                    "/close", json={**params, "review": review["review"]}
                ).json()["ok"]
            )

    def test_static_title_on_poll_and_socket(self):
        from hermes_cli import web_server

        s = self.entry("按钮验证")
        cli, boot, fault = api.discover()
        self.assertIsNone(fault)

        def rename(title):
            script = (
                f"if (process.ppid !== {int(boot.split('-')[0])}) throw Error();"
                f"const task = await useTaskSpace({s['id']});"
                "const t = (await task.tabs()).find(t => t.active);"
                "if (!/^http:\\/\\/127[.]0[.]0[.]1:/.test(t.url)) throw Error();"
                f"await t.page.evaluate(() => document.title = '{title}')"
            )
            subprocess.run(
                api.cli_command(cli),
                input=script.encode(),
                env=api.cli_env(),
                cwd=api.HOME,
                timeout=8,
                check=True,
                capture_output=True,
            )

        rename("before")
        data = self.post("start", id=s["id"], key=s["key"], mode="view", confirmed=True)
        sid = data["session"]
        try:
            frame = self.post("next", session=sid, after=0)
            for _ in range(4):
                if frame.get("image"):
                    break
                frame = self.post("next", session=sid, after=frame["seq"])
            self.assertTrue(frame.get("image"))
            self.assertEqual(frame.get("title"), "before")
            rename("after")
            latest = frame
            for _ in range(4):
                latest = self.post("next", session=sid, after=latest["seq"])
                if latest.get("idle") or latest.get("title") == "after":
                    break
            self.assertEqual(latest.get("title"), "after")
            self.assertTrue(latest.get("image"))
            path = "ws://127.0.0.1/live/events?channel=" + data["channel"]
            with self.client.websocket_connect(
                path + "&token=" + web_server._SESSION_TOKEN + f"&after={latest['seq']}"
            ) as ws:
                rename("socket")
                for _ in range(4):
                    update = ws.receive_json()
                    if update.get("idle") or update.get("title") == "socket":
                        break
                self.assertEqual(update.get("title"), "socket")
                self.assertEqual(update.get("tab"), frame["tab"])
                self.assertTrue(update.get("image"))
        finally:
            self.assertTrue(self.post("stop", session=sid)["returned"])

    def test_socket(self):
        from hermes_cli import web_server
        from starlette.websockets import WebSocketDisconnect

        local = self.client
        s = self.entry("直播测试")
        data = self.post("start", id=s["id"], key=s["key"], mode="view", confirmed=True)
        try:
            path = "ws://127.0.0.1/live/events?channel=" + data["channel"]
            with self.assertRaises(WebSocketDisconnect), local.websocket_connect(path):
                pass
            with local.websocket_connect(
                path + "&token=" + web_server._SESSION_TOKEN
            ) as ws:
                images = set()
                for _ in range(8):
                    v = ws.receive_json()
                    if v.get("image"):
                        images.add(v["image"])
                    if len(images) >= 4:
                        break
                self.assertGreaterEqual(len(images), 4)
        finally:
            self.assertTrue(self.post("stop", session=data["session"])["returned"])

    def test_disconnect(self):
        import time

        session = self.start(self.entry("直播测试"), "view")
        self.assertTrue(self.post("next", session=session, after=0).get("seq"))
        time.sleep(api.LEASE + 1)
        self.assertEqual(self.post("keep", session=session).get("fault"), "expired")
        self.assertFalse(api._live)
        self.assertTrue(self.entry("直播测试")["personal"])

    def test_personal_new_tab_round_trip(self):
        sid = self.start(self.entry("直播测试"), "control")
        seq = 0

        def wait_for(predicate):
            nonlocal seq
            for _ in range(10):
                v = self.post("next", session=sid, after=seq)
                seq = v["seq"]
                if predicate(v):
                    return v
            self.fail("Waiting for browser state timed out")

        try:
            initial = wait_for(lambda v: v.get("image"))
            self.assertTrue(initial["address"].startswith("http://127.0.0.1:38742/"))
            old = initial["tab"]
            self.assertFalse(
                next(t for t in initial["tabs"] if t["active"])["closable"]
            )
            self.assertEqual(
                self.post("input", session=sid, tab=old, op="closeTab")["fault"],
                "private",
            )
            self.assertTrue(
                self.post("input", session=sid, tab=old, op="newBlank")["ok"]
            )
            blank = wait_for(lambda v: v.get("blank"))
            self.assertEqual(len(blank["tabs"]), len(initial["tabs"]) + 1)
            self.assertTrue(
                self.post(
                    "input",
                    session=sid,
                    tab=blank["blank"],
                    op="goto",
                    address="http://127.0.0.1:38742/?tabtest",
                )["ok"]
            )
            new = wait_for(
                lambda v: v.get("image") and v.get("address", "").endswith("?tabtest")
            )
            self.assertTrue(next(t for t in new["tabs"] if t["active"])["closable"])
            self.assertTrue(
                self.post("input", session=sid, tab=new["tab"], op="closeTab")["ok"]
            )
            wait_for(
                lambda v: v.get("image") and len(v["tabs"]) == len(initial["tabs"])
            )
        finally:
            self.assertTrue(self.post("stop", session=sid)["returned"])

    def test_start_includes_first_image(self):
        space = self.entry("直播测试")
        response = self.post(
            "start", id=space["id"], key=space["key"], confirmed=True, mode="control"
        )
        try:
            first = response["first"]
            self.assertTrue(first["image"].startswith("data:image/jpeg;base64,/9j/"))
            self.assertGreater(first["seq"], 0)
            with Image.open(
                io.BytesIO(base64.b64decode(first["image"].split(",")[1]))
            ) as im:
                im.verify()
            following = self.post(
                "next", session=response["session"], after=first["seq"]
            )
            self.assertGreater(following["seq"], first["seq"])
        finally:
            self.assertTrue(self.post("stop", session=response["session"])["returned"])

    @unittest.skipUnless(
        os.environ.get("EGO_HIDDEN_WINDOW") == "yes",
        "close only the disposable Ego window to tray before this test",
    )
    def test_tray_first_frame(self):
        def inventory():
            return {
                s["id"]: len(s["titles"])
                for s in self.client.get("/spaces").json()["spaces"]
            }

        before = inventory()
        space = self.entry("直播测试")
        self.assertTrue(space["personal"])
        session = self.start(space, "control")
        seq = 0
        images = set()
        try:
            for _ in range(14):
                msg = self.post("next", session=session, after=seq)
                self.assertNotIn("fault", msg)
                seq = msg["seq"]
                if not msg.get("image"):
                    continue
                raw = base64.b64decode(msg["image"].split(",")[1])
                Image.open(io.BytesIO(raw)).verify()
                images.add(raw)
                if len(images) >= 5:
                    break
            self.assertGreaterEqual(len(images), 5)
            self.assertTrue(self.post("keep", session=session)["ok"])
        finally:
            self.post("stop", session=session)
        self.assertTrue(self.entry("直播测试")["personal"])
        self.assertEqual(before, inventory())

    def test_viewport_and_existing_tabs(self):
        create = self.client.post(
            "/create",
            json={"name": "自适应回归", "profileId": "Default", "personal": True},
        ).json()
        self.assertTrue(create.get("ok"), create)
        s = self.entry("自适应回归")
        self.assertTrue(s["personal"])
        session = self.start(s, "control")

        def send(op, tab, **kw):
            return self.post("input", session=session, op=op, tab=tab, **kw)

        def wait(predicate):
            nonlocal seq
            for i in range(18):
                m = self.post("next", session=session, after=seq)
                seq = m["seq"]
                if predicate(m):
                    return m
            self.fail("no matching frame")

        def size(m):
            return (
                Image.open(io.BytesIO(base64.b64decode(m["image"].split(",")[1]))).size
                if m.get("image")
                else None
            )

        seq = 0
        try:
            blank = wait(lambda m: m.get("blank"))["blank"]
            self.assertTrue(
                send("goto", blank, address="http://127.0.0.1:38742/?fit")["ok"]
            )
            tab = wait(lambda m: m.get("image"))["tab"]
            self.assertTrue(send("newBlank", tab)["ok"])
            wait(lambda m: m.get("blank"))
        finally:
            self.post("stop", session=session)
        s = self.entry("自适应回归")
        seq = 0
        session = self.start(s, "control")
        try:
            m = wait(lambda m: m.get("blank"))
            old = next(t for t in m["tabs"] if not t["active"])
            new = m["blank"]
            self.assertTrue(old["canClose"])
            self.assertTrue(send("switch", old["tab"])["ok"])
            tab = wait(lambda m: m.get("image"))["tab"]
            for w, h in [(1790, 916), (643, 842)]:
                self.assertTrue(
                    send("resize", tab, viewport={"width": w, "height": h})["ok"]
                )
                wait(
                    lambda m, ratio=w / h: (
                        (dims := size(m)) and abs(dims[0] / dims[1] - ratio) < 0.004
                    )
                )
            self.assertEqual(
                send("closeTab", "0" * 24, confirmClose=True)["fault"], "changed"
            )
            self.assertTrue(send("closeTab", new, confirmClose=True)["ok"])
            m = wait(lambda m: len(m.get("tabs", [])) == 1 and m.get("image"))
            self.assertEqual(m["tab"], tab)
            self.assertEqual(send("closeTab", tab, confirmClose=True).get("fault"), "changed")
        finally:
            self.post("stop", session=session)
        payload = {"id": s["id"], "key": s["key"]}
        review = self.client.post("/review", json=payload).json()
        self.assertEqual(review["count"], 1)
        self.assertEqual(review["onlyTab"], tab)
        self.assertTrue(
            self.client.post(
                "/close", json=dict(payload, review=review["review"], confirmed=True)
            ).json()["ok"]
        )
