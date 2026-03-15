#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

export JAVA_HOME="${JAVA_HOME:-/opt/android-studio/jbr}"
export PATH="$JAVA_HOME/bin:$PATH"
export CAPACITOR_ANDROID_STUDIO_PATH="${CAPACITOR_ANDROID_STUDIO_PATH:-/opt/android-studio/bin/studio}"

cd "$ROOT_DIR"
npx cap "$@"
