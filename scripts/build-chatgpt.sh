#!/bin/sh
# Builds the ChatGPT plugin package: chatgpt/ manifests and icons plus the shared skill from plugin/.
# Usage: scripts/build-chatgpt.sh   -> dist/chatgpt/ and dist/quiet-coaching-chatgpt.zip
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
out="$root/dist/chatgpt"
rm -rf "${out:?}" "$root/dist/quiet-coaching-chatgpt.zip"
mkdir -p "$out"
cp -R "$root/chatgpt/." "$out/"
cp -R "$root/plugin/skills" "$out/skills"
(cd "$out" && zip -qr "$root/dist/quiet-coaching-chatgpt.zip" . -x '.DS_Store' '*/.DS_Store')
echo "built $out and dist/quiet-coaching-chatgpt.zip"
