#!/bin/sh
# run once: sh kit/avatar/setup.sh
set -e
cd "$(dirname "$0")"
pip install --break-system-packages -q kokoro-onnx soundfile scipy onnx playwright
[ -d node_modules/three ] || npm i --prefix . --no-save --silent three@0.188.0
mkdir -p models; cd models
U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f voices-v1.0.bin ] || curl -sfL -o voices-v1.0.bin $U/voices-v1.0.bin
[ -f kokoro-v1.0.int8.onnx ] || curl -sfL -o kokoro-v1.0.int8.onnx $U/kokoro-v1.0.int8.onnx
[ -f kt.onnx ] || python3 -c "
import onnx
m=onnx.load('kokoro-v1.0.int8.onnx');m.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Clip_output_0',onnx.TensorProto.FLOAT,None));onnx.save(m,'kt.onnx')"
echo ready
