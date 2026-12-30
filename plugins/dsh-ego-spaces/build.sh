#!/bin/sh
set -eu
cd "$(dirname "$0")"
"${ESBUILD:-esbuild}" src/client.jsx --bundle --format=cjs --platform=browser --target=es2022 \
  --external:react --loader:.css=text --legal-comments=none \
  --banner:js="window.__ModuleLoader__.load({id:'dsh-ego-spaces', factory(require) { const module = { exports: {} };" \
  --footer:js="return module.exports; }});" --outfile=client.mjs
