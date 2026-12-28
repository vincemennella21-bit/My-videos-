#!/bin/sh
# run once per fresh workspace, from the kit folder
set -e
cd "$(dirname "$0")"
pip install --break-system-packages -q kokoro-onnx soundfile scipy playwright 2>/dev/null || pip install -q kokoro-onnx soundfile scipy playwright
[ -d node_modules/three ] || npm i --no-save --silent three@$(cat three.version) @fontsource/fredoka
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s k.onnx ] || curl -fsSL -o k.onnx $B/kokoro-v1.0.fp16.onnx
[ -s v.bin ] || curl -fsSL -o v.bin $B/voices-v1.0.bin
echo ready
