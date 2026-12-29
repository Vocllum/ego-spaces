"""Run only against a disposable Ego Lite home, with a personal example.org tab."""

import base64
import io
import os
import unittest
from pathlib import Path

from fastapi import FastAPI
from fastapi.testclient import TestClient
from PIL import Image

from dashboard import plugin_api as api

app = FastAPI()
app.include_router(api.router)
client = TestClient(app)


def listed():
    return client.get("/spaces").json()["spaces"]


def ref(space):
    return {"id": space["id"], "key": space["key"]}


@unittest.skipUnless(
    os.getenv("EGO_DISPOSABLE") == "yes"
    and Path.home()
    .resolve()
    .is_relative_to(Path(os.environ.get("TMPDIR", "/dev/null")).resolve()),
    "isolated home only",
)
class Spaces(unittest.TestCase):
    def test_personal(self):
        s = next(s for s in listed() if s["id"] == 0)
        self.assertFalse(s["agent"])
        self.assertEqual(client.post("/frame", json=ref(s)).json()["fault"], "private")
        self.assertEqual(client.post("/snapshot", json=ref(s)).status_code, 422)
        self.assertEqual(
            client.post("/snapshot", json=dict(**ref(s), confirmed=1)).status_code, 422
        )
        body = dict(**ref(s), confirmed=True)
        self.assertEqual(
            client.post("/snapshot", json={**body, "key": "f" * 24}).json()["fault"],
            "changed",
        )
        r = client.post("/snapshot", json=body)
        self.assertIn("no-store", r.headers["cache-control"])
        v = r.json()
        self.assertEqual(v.get("host"), "example.org", v.get("fault"))
        self.assertTrue(v["returned"])
        self.assertGreater(
            Image.open(io.BytesIO(base64.b64decode(v["image"].split(",")[1]))).width,
            300,
        )
        self.assertEqual(next(i for i in listed() if i["id"] == 0), s)

    def test_available_while_capturing(self):
        with api._slots, api._slots:
            self.assertIn("spaces", client.get("/spaces").json())

    def test_create_close(self):
        profiles = client.get("/spaces").json().get("profiles", [])
        self.assertTrue(any(a["id"] == "Default" for a in profiles))
        r = client.post(
            "/create", json={"name": "浏览器验证 · 创建", "profileId": "Default"}
        )
        self.assertTrue(r.json().get("ok"), r.text)
        s = next(x for x in listed() if x["id"] == r.json()["id"])
        self.assertEqual(s["profileId"], "Default")
        user = next(i for i in listed() if i["id"] == 0)
        self.assertTrue(user["canEnd"])
        reviewed = client.post("/review", json=ref(user)).json()
        self.assertEqual(reviewed["count"], 1)
        self.assertRegex(reviewed["onlyTab"], r"^[0-9a-f]{24}$")
        self.assertEqual(
            client.post(
                "/close", json={**ref(user), "review": "0" * 24, "confirmed": True}
            ).json()["fault"],
            "changed",
        )
        self.assertTrue(any(i["key"] == user["key"] for i in listed()))
        review = client.post("/review", json=ref(s)).json()
        self.assertEqual(review.get("count"), 1, review)
        body = dict(**ref(s), review=review["review"])
        self.assertEqual(client.post("/close", json=body).status_code, 422)
        body["confirmed"] = True
        self.assertEqual(
            client.post("/close", json={**body, "review": "a" * 24}).json()["fault"],
            "changed",
        )
        self.assertTrue(client.post("/close", json=body).json()["ok"])
        self.assertNotIn(s["id"], [x["id"] for x in listed()])

    def test_changed_tab_order_after_snapshot(self):
        s = next(
            (
                s
                for s in listed()
                if s["name"] == "直播测试" and s["personal"] and len(s["titles"]) == 2
            ),
            None,
        )
        if not s:
            self.skipTest("needs disposable two-tab personal space 直播测试")
        a = client.post("/snapshot", json=dict(**ref(s), confirmed=True)).json()
        target = next(t for t in a["tabs"] if not t["active"])
        b = client.post(
            "/snapshot", json=dict(**ref(s), confirmed=True, tab=target["tab"])
        ).json()
        self.assertEqual(b.get("host"), target["host"], b.get("fault"))
        self.assertTrue(b["returned"])
        after = next(i for i in listed() if i["id"] == s["id"])
        self.assertTrue(after["personal"])
        self.assertEqual(after["key"], b["space"]["key"])
        # A live page can change title while keeping its original target and URL.
        self.assertCountEqual(
            [t["tab"] for t in a["tabs"]], [t["tab"] for t in b["tabs"]]
        )
        self.assertEqual(len(s["titles"]), len(after["titles"]))

    def test_control(self):
        s = next(
            (s for s in listed() if s["agent"] and s["name"] == "按钮验证"),
            None,
        )
        if not s:
            self.skipTest("needs disposable task 2")

        def transfer(space, action):
            return client.post(
                "/control", json=dict(**ref(space), action=action, confirmed=True)
            ).json()

        self.assertEqual(transfer(s, "resume").get("fault"), "changed")
        self.assertTrue(transfer(s, "handoff")["ok"])
        after = next(i for i in listed() if i["id"] == s["id"])
        self.assertTrue(after["delegated"])
        self.assertEqual(client.post("/frame", json=ref(s)).json()["fault"], "changed")
        self.assertEqual(
            client.post("/frame", json=ref(after)).json()["fault"], "private"
        )
        self.assertTrue(transfer(after, "resume")["ok"])
        self.assertTrue(next(i for i in listed() if i["id"] == s["id"])["agent"])

    def test_remote_in_delegated_space(self):
        s = next(s for s in listed() if s["name"] == "按钮验证")

        def control(s, action):
            r = client.post(
                "/control", json={**ref(s), "action": action, "confirmed": True}
            ).json()
            self.assertTrue(r.get("ok"), r)
            return next(i for i in listed() if i["id"] == s["id"])

        if s["agent"]:
            s = control(s, "handoff")
        self.assertTrue(s["delegated"])

        def interact(op, **kw):
            r = client.post(
                "/interact", json={**ref(s), "confirmed": True, "op": op, **kw}
            )
            self.assertEqual(r.status_code, 200, r.text[:140])
            self.assertTrue(
                next(i for i in listed() if i["id"] == s["id"])["delegated"]
            )
            return r.json()

        self.assertEqual(
            client.post("/interact", json={**ref(s), "op": "peek"}).status_code, 422
        )
        self.assertEqual(
            client.post(
                "/interact", json={**ref(s), "confirmed": True, "op": "script"}
            ).status_code,
            422,
        )
        self.assertEqual(
            client.post(
                "/interact",
                json={**ref(s), "confirmed": True, "op": "click", "x": -1, "y": 0},
            ).status_code,
            422,
        )
        a = interact("peek")
        self.assertIn("image", a, a.get("fault"))
        self.assertTrue(a["returned"])
        other = next(t for t in a["tabs"] if not t["active"])
        b = interact("switch", tab=other["tab"])
        self.assertEqual(b.get("host"), other["host"], b.get("fault"))
        self.assertEqual(
            interact("click", tab=a["tab"], x=0.5, y=0.5).get("fault"), "changed"
        )
        self.assertEqual(
            interact("goto", tab=b["tab"], address="file:///etc/hosts").get("fault"),
            "address",
        )
        self.assertEqual(
            interact("wheel", tab=b["tab"], x=0.5, y=0.55, delta=150).get("host"),
            b["host"],
        )
        self.assertTrue(interact("switch", tab=a["tab"])["returned"])
        s = control(s, "resume")
        self.assertEqual(
            client.post(
                "/interact", json={**ref(s), "confirmed": True, "op": "peek"}
            ).json()["fault"],
            "private",
        )
