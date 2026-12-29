#!/bin/sh
set -eu
cd "$(dirname "$0")"
"${ESBUILD:-esbuild}" src/plugin.jsx --bundle --format=esm --external:react --external:@hermes/plugin-sdk --target=es2022 --charset=utf8 --loader:.css=text --outfile=desktop/plugin.js
