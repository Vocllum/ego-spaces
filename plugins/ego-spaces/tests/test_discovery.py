"""No running browser or user profile required."""

import asyncio
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from dashboard import plugin_api as api


class Discovery(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.home = Path(t.name)

    def make(self, file):
        file.parent.mkdir(exist_ok=True, parents=True)
        file.touch(mode=0o755)
        return file

    def test_linux_clock_change_and_pid_reuse(self):
        # The wall clock can jump while a screencast is active. Field 22 of
        # /proc/<pid>/stat only changes if this PID is assigned to a new process.
        def stat(ticks):
            return b"73 (ego ) lite) S " + b"0 " * 18 + str(ticks).encode() + b" 0 0"

        env = {"EGO_SPACES_SERVER": "check"}
        with (
            patch.object(api.psutil, "Process") as make,
            patch.object(api.psutil, "process_iter") as processes,
            patch.object(
                Path, "read_bytes", side_effect=[stat(5142), stat(5142), stat(5143)]
            ),
        ):
            proc = make.return_value
            proc.name.return_value = "ego"
            proc.pid = 73
            proc.cmdline.return_value = ["ego", "--ego-server-name=check"]
            proc.create_time.side_effect = [123456.0, 123457.0, 123457.0]
            processes.return_value = [proc]
            first, shifted, reused = [
                api.running_browser(self.home, "linux", env) for _ in range(3)
            ]
            self.assertIsNotNone(first)
            self.assertEqual(first, shifted)
            self.assertNotEqual(shifted, reused)

    def test_active_version_without_path(self):
        for platform, name in [
            ("linux", "ego-browser"),
            ("win32", "ego-browser.exe"),
            ("darwin", "ego-browser"),
        ]:
            home = self.home / platform
            expected = self.make(home / ".local/share/ego/active_version_dir" / name)
            self.assertEqual(api.locate_cli(home, platform, {}), expected)

    def test_absolute_path_and_explicit_override(self):
        cli = self.make(self.home / "version 2/bin/ego-browser")
        env = {"PATH": os.pathsep.join([".", str(cli.parent)])}
        self.assertEqual(api.locate_cli(self.home, "linux", env), cli)
        env["EGO_SPACES_CLI"] = "relative/ego-browser"
        self.assertIsNone(api.locate_cli(self.home, "linux", env))
        env["EGO_SPACES_CLI"] = str(cli)
        self.assertEqual(api.locate_cli(self.home, "linux", env), cli)

    def test_cold_list_never_launches_ego(self):
        with (
            patch.object(api, "HOME", self.home),
            patch.object(
                api, "get_default_hermes_root", return_value=self.home / ".hermes"
            ),
            patch.object(api, "running_browser", return_value=None),
            patch.object(api, "get_hermes_home", return_value=self.home / ".hermes"),
            patch.dict(
                os.environ,
                {"EGO_SPACES_CLI": str(self.make(self.home / "ego-browser"))},
                clear=True,
            ),
            patch("subprocess.run") as run,
        ):
            self.assertEqual(api.invoke("list"), {"fault": "offline"})
            run.assert_not_called()

    def test_admin_rejection_is_actionable(self):
        error = api.subprocess.CalledProcessError(
            9, ["ego-browser"], stderr=b"ego-browser is running as administrator."
        )
        with (
            patch.object(
                api, "discover", return_value=(Path("ego-browser"), "1", None)
            ),
            patch.object(api.subprocess, "run", side_effect=error),
        ):
            self.assertEqual(api.invoke("list"), {"fault": "elevated"})
            error.stderr = b"other error"
            self.assertEqual(api.invoke("list"), {"fault": "incompatible"})

    def test_named_service_is_explicit(self):
        argv = ["ego", "--user-data-dir=/isolated", "--ego-server-name=work"]
        self.assertFalse(api.matches_service(argv, ""))
        self.assertFalse(api.matches_service(argv, "other"))
        self.assertTrue(api.matches_service(argv, "work"))
        self.assertFalse(api.matches_service([*argv, "--type=renderer"], "work"))
        self.assertTrue(api.matches_service(["ego"], ""))
        with patch.dict(os.environ, {"EGO_SPACES_SERVER": "work"}):
            self.assertEqual(
                api.cli_command(Path("/app/ego-browser"))[1:],
                ["--ego-server-name=work", "nodejs"],
            )
        with patch.dict(os.environ, {"EGO_SPACES_SERVER": "bad option"}):
            self.assertEqual(api.discover()[-1], "incompatible")

    def test_private_transport(self):
        self.assertTrue(hasattr(api, "accept_worker"))

        async def run():
            loop = asyncio.get_running_loop()
            authorized = loop.create_future()

            async def accept(r, w):
                await api.accept_worker(r, w, authorized, "a" * 64)

            async with await asyncio.start_server(accept, "127.0.0.1", 0) as server:
                addr = server.sockets[0].getsockname()
                r, w = await asyncio.open_connection(*addr)
                w.write(b"X" * 64)
                self.assertEqual(await asyncio.wait_for(r.read(), 2), b"")
                self.assertFalse(authorized.done())
                w.close()
                r, w = await asyncio.open_connection(*addr)
                w.write(b"a" * 64 + b"frame\n")
                rx, tx = await asyncio.wait_for(authorized, 2)
                self.assertEqual(await rx.readline(), b"frame\n")
                tx.close()
                w.close()

        asyncio.run(run())
