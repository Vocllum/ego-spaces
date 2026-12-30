"""Ego Spaces · local, on-demand requests through the host adapter."""

import asyncio
import base64
import binascii
import json
import os
import re
import secrets
import shutil
import stat
import subprocess
import sys
import time
from collections import deque
from contextlib import asynccontextmanager
from functools import lru_cache
from io import BytesIO
from pathlib import Path
from threading import BoundedSemaphore, Lock
from typing import Literal

import psutil
from fastapi import APIRouter, Response, WebSocket, WebSocketDisconnect
from hermes_constants import get_default_hermes_root, get_hermes_home
from pydantic import BaseModel, ConfigDict, Field, StrictBool, field_validator


def host_fault():
    profile = Path(get_hermes_home()).resolve()
    allowed = os.environ.get("EGO_SPACES_ALLOW_PROFILE", "")
    if profile != get_default_hermes_root(home=profile).resolve() and (
        not Path(allowed).is_absolute() or profile != Path(allowed).resolve()
    ):
        return "profile_disabled"
    if sys.platform not in ("linux", "win32", "darwin"):
        return "unsupported"
    return None


@asynccontextmanager
async def worker_listener(accept):
    server = await asyncio.start_server(accept, "127.0.0.1", 0, limit=4000000)
    try:
        yield {"port": server.sockets[0].getsockname()[1]}
    finally:
        # Waiting for the active client here would deadlock the stream.
        server.close()


def client_channel(cast):
    return {"channel": cast.channel}


router = APIRouter()
BRIDGE = Path(__file__).with_name("bridge.js").read_text(encoding="utf-8")
HOME = Path.home()
_slots = BoundedSemaphore(2)
_control = Lock()
_lists = BoundedSemaphore(2)
_actions = BoundedSemaphore(1)


class Request(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    id: int = Field(ge=0, le=9007199254740991)
    key: str = Field(pattern=r"^[0-9a-f]{24}$")


class Frame(Request):
    tab: str | None = Field(default=None, pattern=r"^[0-9a-f]{24}$")
    size: Literal["small", "large"] = "small"


class Confirmed(Request):
    confirmed: StrictBool

    @field_validator("confirmed")
    @classmethod
    def must_confirm(cls, value):
        if not value:
            raise ValueError("confirmation required")
        return value


class Snapshot(Confirmed):
    tab: str | None = Field(default=None, pattern=r"^[0-9a-f]{24}$")


class Transfer(Confirmed):
    action: Literal["handoff", "resume"]


def locate_cli(home, platform, env):
    """Resolve a local executable without launching it or searching the working directory."""
    name = "ego-browser.exe" if platform == "win32" else "ego-browser"

    def candidates():
        if env.get("EGO_SPACES_CLI"):
            yield Path(env["EGO_SPACES_CLI"])
            return
        yield home / ".local/share/ego/active_version_dir" / name
        for directory in env.get("PATH", "").split(os.pathsep):
            if Path(directory).is_absolute():
                yield Path(directory) / name
        yield home / ".local/bin" / name
        if platform == "win32":
            for key in ("LOCALAPPDATA", "PROGRAMFILES", "PROGRAMFILES(X86)"):
                if env.get(key):
                    yield (
                        Path(env[key])
                        / "Citro Labs/ego lite/Application/Current"
                        / name
                    )
        else:
            for root in ("/usr/local/bin", "/usr/bin", "/opt/homebrew/bin"):
                yield Path(root) / name
            if platform == "darwin":
                for root in (home / "Applications", Path("/Applications")):
                    bundle = root / "ego lite.app/Contents"
                    yield bundle / "MacOS" / name
                    yield from bundle.glob(
                        "Frameworks/*.framework/Versions/Current/Helpers/ego-browser"
                    )

    for path in candidates():
        if path.is_absolute() and path.is_file() and os.access(path, os.X_OK):
            if platform == "win32" and path.suffix.lower() != ".exe":
                continue
            return path
    return None


def cli_env():
    # Keep the browser's per-user service location, never forward agent credentials.
    keys = (
        "XDG_RUNTIME_DIR",
        "XDG_CONFIG_HOME",
        "XDG_DATA_HOME",
        "XDG_CACHE_HOME",
        "LANG",
        "TMPDIR",
        "TEMP",
        "TMP",
        "SYSTEMROOT",
        "WINDIR",
        "USERPROFILE",
        "APPDATA",
        "LOCALAPPDATA",
        "PROGRAMFILES",
        "PROGRAMFILES(X86)",
        "SYSTEMDRIVE",
        "COMSPEC",
        "HOMEDRIVE",
        "HOMEPATH",
    )
    env = {k: os.environ[k] for k in keys if k in os.environ}
    env.update(HOME=str(HOME), PATH=os.defpath)
    return env


def matches_service(argv, service):
    """Never infer a named or nonstandard service from the first running browser."""
    flags = argv[1:]
    if not argv or any(arg.startswith("--type=") for arg in flags):
        return False
    names = [
        arg.split("=", 1)[1] for arg in flags if arg.startswith("--ego-server-name=")
    ]
    if service:
        return names == [service]
    return not names and not any(
        arg.startswith(("--user-data-dir=", "--ego-server-name", "--user-data-dir"))
        for arg in flags
    )


def cli_command(cli):
    service = os.environ.get("EGO_SPACES_SERVER", "")
    options = ["--ego-server-name=" + service] if service else []
    return [str(cli), *options, "nodejs"]


def running_browser(home, platform, env):
    """Identify the same-user browser process. Calling nodejs as a probe can launch Ego."""
    service = env.get("EGO_SPACES_SERVER", "")
    if platform == "linux" and not service:
        root = (
            Path(env.get("XDG_CONFIG_HOME") or home / ".config") / "CitroLabs/ego-lite"
        )
        if not (root / "ego-browser/ego-browser.sk").is_socket():
            return None
        pid = int(os.readlink(root / "SingletonLock").rsplit("-", 1)[1])
        candidates = [psutil.Process(pid)]
    else:
        candidates = psutil.process_iter(["name"])
    user = psutil.Process().username()
    found = None
    for proc in candidates:
        try:
            if proc.name().casefold() not in {
                "ego",
                "ego.exe",
                "ego lite",
                "ego lite.exe",
            }:
                continue
            if proc.username() != user or not matches_service(proc.cmdline(), service):
                continue
            if found is not None:
                return None
            if platform == "linux":
                # psutil adds wall-clock boot time, which can jump within a session.
                # Field 22 is stable boot-relative ticks. comm may include ')' or spaces.
                stat = Path(f"/proc/{proc.pid}/stat").read_bytes()
                fields = stat.rpartition(b")")[2].split()
                if len(fields) < 20 or not fields[19].isdigit():
                    return None
                started = int(fields[19])
            else:
                started = round(proc.create_time() * 1000000)
            found = f"{proc.pid}-{started}"
        except (psutil.Error, OSError):
            continue
    return found


def discover():
    if fault := host_fault():
        return None, None, fault
    if not re.fullmatch(
        r"[a-zA-Z0-9_.-]{0,64}", os.environ.get("EGO_SPACES_SERVER", "")
    ):
        return None, None, "incompatible"
    cli = locate_cli(HOME, sys.platform, os.environ)
    if not cli:
        return None, None, "missing_cli"
    try:
        boot = running_browser(HOME, sys.platform, os.environ)
    except (ValueError, IndexError, OSError, psutil.Error):
        boot = None
    return cli, boot, None if boot else "offline"


def browser():
    return discover()[1]


async def accept_worker(reader, writer, joined, secret):
    # No control messages until the worker proves it received the private stdin payload.
    try:
        hello = await asyncio.wait_for(reader.readexactly(64), 1.5)
        if not joined.done() and secrets.compare_digest(hello, secret.encode("ascii")):
            joined.set_result((reader, writer))
            return
    except (asyncio.IncompleteReadError, TimeoutError, OSError):
        pass
    writer.close()


def invoke(action, **params):
    cli, boot, fault = discover()
    if fault:
        return {"fault": fault}
    if action != "list" and params.get("id") in _live:
        return {"fault": "busy"}
    slots = _lists if action == "list" else _slots if action == "view" else _actions
    if not slots.acquire(timeout=1):
        return {"fault": "busy"}
    try:
        request = dict(params, action=action, boot=boot)
        source = (
            "const request=" + json.dumps(request, allow_nan=False) + ";\n" + BRIDGE
        )
        env = cli_env()
        result = subprocess.run(
            cli_command(cli),
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
            input=source.encode("utf-8"),
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE if action == "list" else subprocess.DEVNULL,
            timeout=37 if action in ("snapshot", "interact") else 26,
            env=env,
            cwd=HOME,
            check=True,
        )
        if browser() != boot:
            return {"fault": "changed"}
        for line in result.stdout.split(b"\n"):
            if line.startswith(b"EGO_SPACES_REPLY "):
                return json.loads(line.partition(b" ")[2])
    except subprocess.CalledProcessError as exc:
        if exc.returncode == 9 and b"ego-browser is running as administrator" in (
            exc.stderr or b""
        ):
            return {"fault": "elevated"}
    except (OSError, ValueError, subprocess.SubprocessError):
        pass
    finally:
        slots.release()
    if action == "list":
        return {"fault": "incompatible"}
    return {"fault": "return_unknown" if action in ("snapshot", "interact") else "busy"}


def no_store(response):
    response.headers["Cache-Control"] = "private, no-store"


# Only reuse the last listing as a hint. The worker checks live ownership,
# identity and key again before it can claim or emit any page.
_recent = (None, 0.0, {})


def avatar(profile_id):
    if sys.platform != "linux" or os.environ.get("EGO_SPACES_SERVER") or not isinstance(profile_id, str):
        return None
    try:
        from PIL import Image
    except ImportError:
        return None
    if not re.fullmatch(r"Default|Profile [0-9]+", profile_id):
        return None
    root = Path(os.environ.get("XDG_CONFIG_HOME") or Path.home() / ".config")
    directory = root / "CitroLabs/ego-lite" / profile_id
    picture = directory / "Google Profile Picture.png"
    try:
        if directory.is_symlink():
            return None
        info = picture.lstat()
        if not stat.S_ISREG(info.st_mode) or info.st_size > 2_000_000:
            return None
        return _thumbnail(picture, info.st_ino, info.st_mtime_ns)
    except (OSError, ValueError, Image.DecompressionBombError):
        return None


@lru_cache(maxsize=32)
def _thumbnail(picture, inode, modified):
    from PIL import Image

    with os.fdopen(os.open(picture, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), "rb") as file:
        info = os.fstat(file.fileno())
        if (info.st_ino, info.st_mtime_ns) != (inode, modified):
            return None
        with Image.open(file, formats=["PNG", "JPEG", "WEBP"]) as image:
            if max(image.size) > 2048:
                return None
            image.thumbnail((64, 64), Image.Resampling.LANCZOS)
            icon = image.convert("RGBA")
            icon.info.clear()
            output = BytesIO()
            icon.save(output, format="PNG")
            return "data:image/png;base64," + base64.b64encode(output.getvalue()).decode("ascii")


@router.get("/spaces")
def spaces(response: Response):
    global _recent
    no_store(response)
    if _control.locked():
        return {"fault": "busy"}
    boot = browser()
    result = invoke("list")
    # A temporary personal claim must never turn into a public agent thumbnail.
    for i, row in enumerate(result.get("spaces", [])):
        cast = _live.get(row["id"])
        if cast and cast.boot == boot and row["profileId"] == cast.original["profileId"]:
            result["spaces"][i] = dict(
                cast.original, titles=row["titles"], title=row["title"]
            )
    for profile in result.get("profiles", []):
        if icon := avatar(profile["id"]):
            profile["avatar"] = icon
    if boot and "spaces" in result:
        _recent = (
            boot,
            time.monotonic(),
            {(s["id"], s["key"]): s for s in result["spaces"]},
        )
    return result


@router.post("/frame")
def frame(body: Frame, response: Response):
    no_store(response)
    if _control.locked():
        return {"fault": "busy"}
    value = invoke(
        "view",
        id=body.id,
        key=body.key,
        tab=body.tab,
        small=body.size == "small",
        paper=bool(shutil.which("pdftocairo")),
    )
    return render(value, body.size)


@router.post("/snapshot")
def snapshot(body: Snapshot, response: Response):
    no_store(response)
    if not _control.acquire(blocking=False):
        return {"fault": "busy"}
    try:
        value = invoke("snapshot", **body.model_dump())
    finally:
        _control.release()
    return render(value, "large")


def render(value, size):
    if "data" not in value:
        return value
    try:
        data = base64.b64decode(value.pop("data"), validate=True)
        limit = 1920 if size == "large" else 720
        if value["kind"] == "paper":
            if not data.startswith(b"%PDF-"):
                return {"fault": "no_frame"}
            data = subprocess.run(
                [
                    shutil.which("pdftocairo") or "pdftocairo",
                    "-jpeg",
                    "-singlefile",
                    "-scale-to",
                    str(limit),
                    "-jpegopt",
                    "quality=86",
                    "-",
                    "-",
                ],
                input=data,
                stdout=subprocess.PIPE,
                stderr=subprocess.DEVNULL,
                timeout=4,
                check=True,
            ).stdout
        else:
            import io

            from PIL import Image

            with Image.open(io.BytesIO(data), formats=["JPEG"]) as im:
                if im.width * im.height > 24000000:
                    return {"fault": "no_frame"}
                im.thumbnail((limit, limit))
                buf = io.BytesIO()
                im.save(buf, format="JPEG", quality=86)
                data = buf.getvalue()
        if not data.startswith(b"\xff\xd8") or len(data) > 1400000:
            return {"fault": "no_frame"}
        value["image"] = "data:image/jpeg;base64," + base64.b64encode(data).decode(
            "ascii"
        )
        return value
    except (
        OSError,
        ValueError,
        binascii.Error,
        ImportError,
        subprocess.SubprocessError,
    ):
        return {"fault": "no_frame"}


@router.post("/control")
def control(body: Transfer, response: Response):
    global _recent
    no_store(response)
    if not _control.acquire(blocking=False):
        return {"fault": "busy"}
    try:
        boot = browser()
        result = invoke(body.action, id=body.id, key=body.key)
        target = result.get("space")
        if result.get("ok") and target and boot and browser() == boot:
            _recent = (boot, time.monotonic(), {(body.id, target["key"]): target})
        return result
    finally:
        _control.release()


class Create(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True, str_strip_whitespace=True)
    name: str = Field(min_length=1, max_length=64, pattern=r"^[^\x00-\x1f\x7f]+$")
    profileId: str = Field(min_length=1, max_length=100)
    personal: StrictBool = False


class Close(Confirmed):
    review: str = Field(pattern=r"^[0-9a-f]{24}$")


def change(action, body, response):
    no_store(response)
    if not _control.acquire(blocking=False):
        return {"fault": "busy"}
    try:
        return invoke(action, **body.model_dump())
    finally:
        _control.release()


@router.post("/create")
def create(body: Create, response: Response):
    return change("create", body, response)


@router.post("/review")
def review(body: Request, response: Response):
    return change("review", body, response)


@router.post("/close")
def close(body: Close, response: Response):
    return change("close", body, response)


class Operation(BaseModel):
    op: Literal[
        "peek",
        "switch",
        "click",
        "wheel",
        "key",
        "type",
        "back",
        "forward",
        "reload",
        "goto",
        "new",
        "closeTab",
        "newBlank",
        "hover",
        "resize",
    ]
    tab: str | None = Field(default=None, pattern=r"^[0-9a-f]{24}$")
    x: float | None = Field(default=None, ge=0, le=1, allow_inf_nan=False)
    y: float | None = Field(default=None, ge=0, le=1, allow_inf_nan=False)
    delta: int | None = Field(default=None, ge=-3000, le=3000)
    text: str | None = Field(default=None, min_length=1, max_length=1500)
    button: (
        Literal[
            "Enter",
            "Tab",
            "Backspace",
            "Escape",
            "ArrowDown",
            "ArrowUp",
            "ArrowLeft",
            "ArrowRight",
            "Delete",
            "Home",
            "End",
            "Control+a",
            "Control+z",
            "Control+y",
            "Shift+Tab",
        ]
        | None
    ) = None
    address: str | None = Field(default=None, min_length=1, max_length=2048)


class Gesture(Confirmed, Operation):
    pass


@router.post("/interact")
def interact(body: Gesture, response: Response):
    return render(change("interact", body, response), "large")


class Viewport(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    width: int = Field(ge=120, le=3840)
    height: int = Field(ge=100, le=2400)


class Start(Confirmed):
    viewport: Viewport | None = None
    mode: Literal["view", "control"]


class Session(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    session: str = Field(pattern=r"^[0-9a-f]{48}$")


class Cursor(Session):
    after: int = Field(ge=0)


class Input(Session, Operation):
    viewport: Viewport | None = None
    confirmClose: StrictBool = False


LIVE = Path(__file__).with_name("live.js").read_text(encoding="utf-8")
_live = {}  # One independent worker per Space, shared by REST and WebSocket.
MAX_STREAMS = 4
LEASE = 12


# Numeric, transient latency samples only. No page, account or session identifiers.
_timings = deque(maxlen=20)
# A REST poll can race the socket teardown. Retain only a short-lived failure
# for the same session, never the frame, task details, or a Cast reference.
_failures = deque(maxlen=MAX_STREAMS)


def disconnected(body):
    for token, until, reason in _failures:
        if time.monotonic() < until and secrets.compare_digest(body.session, token):
            return {"fault": reason}
    return {"fault": "expired"}


@router.get("/live/timings")
async def timings(response: Response):
    no_store(response)
    return {"samples": list(_timings)}


class Receipt(Session):
    wait: int = Field(ge=0, le=86400000)
    start: int = Field(ge=0, le=86400000)
    receive: int = Field(ge=0, le=86400000)
    decode: int = Field(ge=0, le=86400000)
    listing: int = Field(ge=0, le=86400000)


@router.post("/live/painted")
async def painted(body: Receipt, response: Response):
    no_store(response)
    cast = resolve(body)
    if cast and not cast.reported and cast.first_ms is not None:
        cast.reported = True
        _timings.append(
            dict(
                body.model_dump(exclude={"session"}),
                server=cast.first_ms,
                restored=int(cast.restored),
            )
        )
    return {"ok": True}


def _window_absent(boot):
    """A native activation opens another space if Ego already has a window."""
    pid = int(boot.split("-", 1)[0])

    def query(*args):
        return subprocess.check_output(
            args, timeout=0.7, stderr=subprocess.DEVNULL, text=True
        )

    if os.environ.get("WAYLAND_DISPLAY") and os.environ.get(
        "HYPRLAND_INSTANCE_SIGNATURE"
    ):
        instances = json.loads(query("/usr/bin/hyprctl", "instances", "-j"))
        if (
            len(instances) != 1
            or instances[0].get("wl_socket") != os.environ["WAYLAND_DISPLAY"]
        ):
            return False
        clients = json.loads(query("/usr/bin/hyprctl", "-j", "clients"))
        return isinstance(clients, list) and all(c["pid"] != pid for c in clients)
    if os.environ.get("DISPLAY") and not os.environ.get("WAYLAND_DISPLAY"):
        # Only an empty, managed X11 desktop is unambiguous.
        root = query(
            "/usr/bin/xprop", "-root", "_NET_SUPPORTING_WM_CHECK", "_NET_CLIENT_LIST"
        )
        return (
            "_NET_SUPPORTING_WM_CHECK(WINDOW): window id # 0x" in root
            and "_NET_CLIENT_LIST:  not found." in root
        )
    return False


def _restore_tray(cast):
    try:
        if (
            sys.platform != "linux"
            or os.environ.get("EGO_SPACES_SERVER")
            or not _window_absent(cast.boot)
        ):
            return
        if cast.stopping or cast.first_ms is not None or browser() != cast.boot:
            return
        env = cli_env()
        for key in (
            "DISPLAY",
            "WAYLAND_DISPLAY",
            "XAUTHORITY",
            "DBUS_SESSION_BUS_ADDRESS",
        ):
            if key in os.environ:
                env[key] = os.environ[key]
        subprocess.run(
            [
                psutil.Process(int(cast.boot.split("-", 1)[0])).exe(),
                "--no-first-run",
                "--no-default-browser-check",
            ],
            env=env,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=2,
            check=True,
        )
    except (
        OSError,
        subprocess.SubprocessError,
        ValueError,
        TypeError,
        KeyError,
        AttributeError,
        psutil.Error,
    ):
        # An unknown window state must never trigger another launch attempt.
        return


class Cast:
    def __init__(self, body, boot, original):
        self.body, self.boot, self.original = body, boot, original
        self.opened = time.monotonic()
        self.first_ms = None
        self.reported = False
        self.restored = False
        self.tray_attempted = False
        self.token = secrets.token_hex(24)
        self.channel = secrets.token_hex(24)
        self.changed = asyncio.Event()
        self.ready = asyncio.Event()
        self.painted = asyncio.Event()
        self.closed = asyncio.Event()
        self.touch = time.monotonic()
        self.seq = self.number = 0
        self.latest = {}
        self.result = {"fault": "return_unknown"}
        self.waiting = {}
        self.writer = None
        self.stopping = False

    def stop(self):
        self.stopping = True
        if self.writer and not self.writer.is_closing():
            self.writer.write(b'{"op":"stop"}\n')
        self.changed.set()

    def publish(self, msg, *, metadata_only=False):
        # A static page may never repaint after a title change. Keep the image
        # for late subscribers too, but never across navigation or a stream reset.
        if (
            metadata_only
            and not msg.get("fault")
            and msg.get("tab")
            and msg["tab"] == self.latest.get("tab")
        ):
            msg = dict(msg, image=self.latest.get("image"))
        self.seq += 1
        self.latest = dict(msg, seq=self.seq)
        if msg.get("image") and self.first_ms is None:
            self.first_ms = round((time.monotonic() - self.opened) * 1000)
        if msg.get("image") or msg.get("fault"):
            self.painted.set()
        self.changed.set()
        self.changed = asyncio.Event()

    async def next(self, after):
        if after >= self.seq and not self.stopping:
            try:
                await asyncio.wait_for(self.changed.wait(), 2)
            except TimeoutError:
                pass
        if self.stopping:
            return {"fault": self.result.get("fault") or "expired"}
        if after >= self.seq:
            return {"seq": self.seq, "idle": True}
        return self.latest

    async def read(self, reader):
        deadline = None
        while True:
            if not self.stopping and time.monotonic() - self.touch > LEASE:
                self.stop()
            if self.stopping:
                if deadline is None:
                    deadline = time.monotonic() + 10
                if time.monotonic() > deadline:
                    break
            try:
                line = await asyncio.wait_for(reader.readline(), 0.5)
            except TimeoutError:
                continue
            if not line:
                break
            msg = json.loads(line)
            if "reply" in msg:
                waiter = self.waiting.get(msg.pop("reply"))
                if waiter and not waiter.done():
                    waiter.set_result(msg)
            elif msg.get("restored"):
                self.restored = True
            elif msg.get("tray") and not self.tray_attempted:
                self.tray_attempted = True
                await asyncio.to_thread(_restore_tray, self)
            elif "ready" in msg:
                self.ready.set()
            elif "state" in msg:
                if not self.stopping:
                    self.publish(
                        {**msg["state"], "image": msg.get("image")},
                        metadata_only=msg.get("metadataOnly") is True,
                    )
            elif "ended" in msg or "fault" in msg:
                self.result = msg
                break

    async def run(self):
        proc = None
        try:
            cli, current, fault = discover()
            if current != self.boot or fault:
                self.result = {"fault": fault or "changed"}
                return
            joined = asyncio.get_running_loop().create_future()
            secret = secrets.token_hex(32)
            proof = secrets.token_hex(32)

            async def accept(reader, writer):
                await accept_worker(reader, writer, joined, secret)

            async with worker_listener(accept) as endpoint:
                config = dict(
                    self.body.model_dump(),
                    boot=self.boot,
                    action="live",
                    **endpoint,
                    secret=secret,
                    proof=proof,
                )
                code = (
                    "const request=" + json.dumps(config) + ";\n" + BRIDGE + "\n" + LIVE
                )
                # The Windows selector event loop cannot create subprocess transports.
                proc = await asyncio.to_thread(
                    subprocess.Popen,
                    cli_command(cli),
                    stdin=subprocess.PIPE,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    cwd=HOME,
                    env=cli_env(),
                    creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
                )

                def feed():
                    with proc.stdin as pipe:
                        pipe.write(code.encode())

                await asyncio.wait_for(asyncio.to_thread(feed), 4)
                reader, self.writer = await asyncio.wait_for(joined, 6)
                self.writer.write(proof.encode("ascii") + b"\n")
            if self.stopping:
                self.stop()
            await self.read(reader)
        except (OSError, ValueError, TimeoutError, asyncio.IncompleteReadError):
            pass
        finally:
            reason = self.result.get("fault")
            if reason and not self.stopping:
                _failures.append((self.token, time.monotonic() + LEASE, reason))
                if reason == "no_frame":
                    _timings.append(
                        {
                            "no_frame": 1,
                            "restored": int(self.restored),
                            "server": round((time.monotonic() - self.opened) * 1000),
                        }
                    )
            self.stopping = True
            self.changed.set()
            if self.writer:
                self.writer.close()
            if proc and proc.returncode is None:
                try:
                    await asyncio.to_thread(proc.wait, timeout=3)
                except subprocess.TimeoutExpired:
                    proc.kill()
                    await asyncio.to_thread(proc.wait)
            for waiter in self.waiting.values():
                if not waiter.done():
                    waiter.set_result({"fault": "expired"})
            self.latest = {}
            if _live.get(self.body.id) is self:
                del _live[self.body.id]
            self.closed.set()
            self.painted.set()
            self.ready.set()


@router.post("/live/start")
async def start(body: Start, response: Response):
    no_store(response)
    if body.id in _live or len(_live) >= MAX_STREAMS or not _control.acquire(False):
        return {"fault": "busy"}
    held = True
    try:
        boot = browser()
        if not boot:
            return {"fault": "offline"}
        listed_boot, when, rows = _recent
        original = (
            rows.get((body.id, body.key))
            if boot == listed_boot and time.monotonic() - when < 3
            else None
        )
        if not original:
            listed = await asyncio.to_thread(invoke, "list")
            original = next(
                (
                    s
                    for s in listed.get("spaces", [])
                    if s["id"] == body.id and s["key"] == body.key
                ),
                None,
            )
            if not original:
                return {"fault": listed.get("fault", "changed")}
        if body.mode == "control" and not (
            original["personal"] or original["delegated"]
        ):
            return {"fault": "private"}
        cast = _live[body.id] = Cast(body, boot, original)
        cast.worker = asyncio.create_task(cast.run())
        try:
            await asyncio.wait_for(cast.ready.wait(), 9)
        except TimeoutError:
            cast.stop()
            return {"fault": "return_unknown"}
        _control.release()
        held = False
        try:
            await asyncio.wait_for(cast.painted.wait(), 0.28)
        except TimeoutError:
            pass
        if cast.closed.is_set():
            return cast.result
        return {"session": cast.token, "first": cast.latest, **client_channel(cast)}
    finally:
        if held:
            _control.release()


def resolve(body):
    for cast in tuple(_live.values()):
        if secrets.compare_digest(body.session, cast.token) and browser() == cast.boot:
            return cast


@router.post("/live/next")
async def next_frame(body: Cursor, response: Response):
    no_store(response)
    cast = resolve(body)
    if not cast:
        return disconnected(body)
    cast.touch = time.monotonic()
    return await cast.next(body.after)


@router.post("/live/keep")
async def keep(body: Session, response: Response):
    no_store(response)
    cast = resolve(body)
    if not cast or cast.stopping:
        return disconnected(body)
    cast.touch = time.monotonic()
    return {"ok": True}


@router.post("/live/input")
async def live_input(body: Input, response: Response):
    no_store(response)
    cast = resolve(body)
    if not cast or cast.stopping:
        return {"fault": "expired"}
    if cast.body.mode != "control" and body.op != "peek":
        return {"fault": "private"}
    if len(cast.waiting) >= 8:
        return {"fault": "busy"}
    cast.touch = time.monotonic()
    cast.number += 1
    n = cast.number
    waiter = cast.waiting[n] = asyncio.get_running_loop().create_future()
    try:
        data = body.model_dump(exclude={"session"})
        cast.writer.write((json.dumps(dict(data, n=n)) + "\n").encode())
        return await asyncio.wait_for(waiter, 10)
    except (TimeoutError, OSError):
        cast.stop()
        return {"fault": "unknown"}
    finally:
        cast.waiting.pop(n, None)


@router.post("/live/stop")
async def stop(body: Session, response: Response):
    no_store(response)
    cast = resolve(body)
    if not cast:
        return {"fault": "expired"}
    cast.stop()
    try:
        await asyncio.wait_for(cast.closed.wait(), 14)
    except TimeoutError:
        return {"fault": "return_unknown"}
    return cast.result

@router.websocket("/live/events")
async def events(ws: WebSocket, channel: str, after: int = 0):
    from hermes_cli import web_server_chat as auth

    cast = next((c for c in tuple(_live.values()) if c.channel == channel), None)
    if not (
        auth._ws_auth_ok(ws)
        and auth._ws_request_is_allowed(ws)
        and cast
        and browser() == cast.boot
    ):
        await ws.close(code=4403)
        return
    await ws.accept(subprotocol=getattr(ws, "_hermes_ws_subprotocol", None))
    after = max(0, min(after, cast.seq))
    try:
        while not cast.stopping:
            msg = await cast.next(after)
            if cast.stopping:
                break
            await asyncio.wait_for(ws.send_json(msg), 3)
            after = msg["seq"]
        await ws.send_json({"fault": cast.result.get("fault") or "expired"})
        await ws.close()
    except (TimeoutError, OSError, WebSocketDisconnect, RuntimeError):
        pass