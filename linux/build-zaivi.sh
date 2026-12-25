#!/usr/bin/env bash
set -euo pipefail
root=$(cd -- "$(dirname -- "$0")/.." && pwd -P)
cd "$root"
[[ $(uname -sm) == 'Linux x86_64' ]] || { echo 'ZaiVI requires x86-64 Linux.' >&2; exit 1; }
command -v pnpm >/dev/null || { echo 'Install pnpm to build ZaiVI.' >&2; exit 1; }
source_commit=$(git rev-parse HEAD 2>/dev/null || printf 'local-source')
export ZAIVI_BUILD_ID="${ZAIVI_BUILD_ID:-${VODKA_BUILD_ID:-local-$(date -u +%Y%m%d%H%M%S)}}"
export ZaiVI_BUILD_ID="$ZAIVI_BUILD_ID"
export VODKA_BUILD_ID="${ZAIVI_BUILD_ID}"
export ZAIVI_SOURCE_COMMIT="${ZAIVI_SOURCE_COMMIT:-${VODKA_SOURCE_COMMIT:-$source_commit}}"
export ZaiVI_SOURCE_COMMIT="$ZAIVI_SOURCE_COMMIT"
export VODKA_SOURCE_COMMIT="$ZAIVI_SOURCE_COMMIT"
pnpm --dir launcher install --frozen-lockfile
pnpm --dir launcher build
cargo build --release --manifest-path launcher/src-tauri/Cargo.toml
printf 'ZaiVI launcher: %s\n' "$root/launcher/src-tauri/target/release/zaivi-launcher"
