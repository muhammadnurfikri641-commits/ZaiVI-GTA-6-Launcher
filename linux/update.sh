#!/usr/bin/env bash
set -euo pipefail

repo='muhammadnurfikri641-commits/ZaiVI-GTA-6-Launcher'
asset='zaivi-linux-x86_64.tar.gz'
base="https://github.com/$repo/releases/latest/download"
root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)
command -v curl >/dev/null || { echo 'Install curl first.' >&2; exit 1; }
command -v tar >/dev/null || { echo 'Install tar first.' >&2; exit 1; }
command -v sha256sum >/dev/null || { echo 'Install coreutils first.' >&2; exit 1; }

work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
curl --fail --location --retry 2 --output "$work/$asset" "$base/$asset"
curl --fail --location --retry 2 --output "$work/SHA256SUMS.txt" "$base/SHA256SUMS.txt"
expected=$(awk -v name="$asset" 'NF >= 2 && $NF ~ ("/" name "$|^" name "$") { print tolower($1); exit }' "$work/SHA256SUMS.txt")
[[ $expected =~ ^[0-9a-f]{64}$ ]] || { echo "No valid checksum for $asset in the latest release." >&2; exit 1; }
printf '%s  %s\n' "$expected" "$work/$asset" | sha256sum --check --status || {
    echo 'Release archive checksum mismatch; nothing was installed.' >&2
    exit 1
}
mkdir "$work/unpacked"
tar --extract --gzip --file "$work/$asset" --directory "$work/unpacked" --no-same-owner --no-same-permissions
payload=$(find "$work/unpacked" -mindepth 1 -maxdepth 1 -type d -print -quit)
[[ -n $payload && -x $payload/linux/run.sh ]] || { echo 'The release archive layout is invalid.' >&2; exit 1; }
[[ -w $root ]] || { echo "Cannot write installation folder: $root" >&2; exit 1; }
cp -a -- "$payload/." "$root/"
if [[ -x $root/zaivi.exe ]]; then
    rm -f -- "$root/vodka.exe" "$root/vodka-launcher"
fi
printf 'Updated ZaiVI from the latest GitHub release in %s\n' "$root"
