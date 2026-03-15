#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="$ROOT_DIR/mobile-web"

mkdir -p "$OUT_DIR"

cp "$ROOT_DIR/eureka-hybrid-codex.html" "$OUT_DIR/index.html"
cp "$ROOT_DIR/eureka-hybrid-codex.html" "$OUT_DIR/eureka-hybrid-codex.html"
cp "$ROOT_DIR/manifest.json" "$OUT_DIR/manifest.json"
cp "$ROOT_DIR/service-worker.js" "$OUT_DIR/service-worker.js"
cp "$ROOT_DIR/icon.svg" "$OUT_DIR/icon.svg"

echo "Prepared mobile web assets in $OUT_DIR"
