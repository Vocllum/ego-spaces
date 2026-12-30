import os
import tempfile
import unittest
from base64 import b64decode
from io import BytesIO
from pathlib import Path
from unittest.mock import patch

from PIL import Image


class Avatars(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        root = Path(temp.name)
        env = patch.dict(os.environ, XDG_CONFIG_HOME=temp.name, EGO_SPACES_SERVER='')
        env.start()
        self.addCleanup(env.stop)
        self.home = root / 'CitroLabs/ego-lite'
        self.profile = self.home / 'Default'
        self.profile.mkdir(parents=True)
        self.file = self.profile / 'Google Profile Picture.png'
        Image.new('RGB', (256, 256), '#327bc2').save(self.file)

    def test_local_thumbnail(self):
        from worker.plugin_api import avatar
        url = avatar('Default')
        self.assertTrue(url.startswith('data:image/png;base64,'))
        image = Image.open(BytesIO(b64decode(url.split(',')[1])))
        self.assertEqual(image.size, (64, 64))
        self.assertEqual(image.getpixel((1, 1))[:3], (50, 123, 194))
        with patch.dict(os.environ, EGO_SPACES_SERVER='other'):
            self.assertIsNone(avatar('Default'))

    def test_missing_invalid_or_redirected(self):
        from worker.plugin_api import avatar
        for key in ('Profile 1', '../Default', '/tmp', 'Default/../Default', '', None):
            self.assertIsNone(avatar(key))
        (self.home / 'Profile 2').symlink_to(self.profile)
        self.assertIsNone(avatar('Profile 2'))
        target = self.file.rename(self.home / 'outside.png')
        self.file.symlink_to(target)
        self.assertIsNone(avatar('Default'))
        self.file.unlink()
        self.file.write_bytes(b'not a picture')
        self.assertIsNone(avatar('Default'))
