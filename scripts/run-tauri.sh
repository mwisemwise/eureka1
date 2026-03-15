#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [[ "$(uname -s)" == "Linux" ]]; then
  COMPAT_DIR="$ROOT_DIR/src-tauri/.linux-lib-compat"
  mkdir -p "$COMPAT_DIR"

  WEBKIT_41="/usr/lib/x86_64-linux-gnu/libwebkit2gtk-4.1.so"
  JSCORE_41="/usr/lib/x86_64-linux-gnu/libjavascriptcoregtk-4.1.so"

  if [[ -f "$WEBKIT_41" && -f "$JSCORE_41" ]]; then
    ln -sfn "$WEBKIT_41" "$COMPAT_DIR/libwebkit2gtk-4.0.so"
    ln -sfn "$JSCORE_41" "$COMPAT_DIR/libjavascriptcoregtk-4.0.so"

    export LIBRARY_PATH="$COMPAT_DIR${LIBRARY_PATH:+:$LIBRARY_PATH}"
    export LD_LIBRARY_PATH="$COMPAT_DIR${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
  fi
fi

cd "$ROOT_DIR/src-tauri"
tauri "$@"
