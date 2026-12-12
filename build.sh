#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
root="$PWD"
mode="${1:-film}"
case "$mode" in
    film|silent|finale|snap|grid|folio|passage) ;;
    *) echo '用法  bash build.sh [film | silent | finale | folio | passage 交界编号 | snap 秒数 | grid 场景内秒数]' >&2; exit 2;;
esac
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 PYTHONUTF8=1
mkdir -p out
node -e "require('@napi-rs/canvas')" || { echo '请先在工程目录执行 npm install。' >&2; exit 1; }
cd cine
g++ -std=c++17 -O3 -fPIC -shared -o tone.node tone.cpp
bash -e assemble
if [[ "$mode" = "silent" ]]; then
    bash short22
    mv Silent-22.mp4 ../out/Silent-22.mp4
    echo '带钢琴伴奏的第 22 幕已保存至 out/Silent-22.mp4。'
    exit 0
fi
if [[ "$mode" = "folio" ]]; then
    cat full.js folio > overview.js
    node --expose-gc overview.js folio
    echo '造型图鉴已保存至 out/Silent-designs.jpg'
    exit 0
fi
if [[ "$mode" = "finale" ]]; then
    bash render 8640 9126
    mv 8640.mp4 ../out/finale.mp4
    echo '第 30 幕的 16.2 秒无声预览已保存至 out/finale.mp4。'
    exit 0
fi
if [[ "$mode" = "passage" ]]; then
    which="${2:-5}"
    if ! [[ "$which" =~ ^([1-9]|[12][0-9])$ ]]; then
        echo '请输入 1 到 29 之间的交界编号。' >&2; exit 2
    fi
    center=$(awk -F= -v k="$which" '/^START=/ { if (n++ == k) {print int($2*0.03+0.5); exit} }' ../work/chapters)
    [[ "$center" -gt 90 ]]
    first=$((center - 90))
    bash render "$first" "$((center + 90))"
    mv "$first.mp4" "../out/passage-$which.mp4"
    echo "六秒无声预览已保存至 out/passage-$which.mp4"
    exit 0
fi
if [[ "$mode" != "film" ]]; then
    s="${2:-}"
    if [[ -z "$s" ]]; then
        if [[ "$mode" = "grid" ]]; then s=4.85; else s=56; fi
    fi
    if ! [[ "$s" =~ ^[0-9]+([.][0-9]+)?(,[0-9]+([.][0-9]+)?)*$ ]]; then
        echo '请输入非负秒数。' >&2; exit 2
    fi
    if [[ "$mode" = "grid" && "$s" == *,* ]]; then
        echo '总览模式只接受一个时间点。' >&2; exit 2
    fi
    cd "$root/out"
    node --expose-gc ../cine/full.js "$mode" "$s"
    echo '图片已保存到 out/'
    exit 0
fi
command -v ffmpeg >/dev/null
command -v ffprobe >/dev/null
python3 -c 'import numpy,scipy'
echo '1/3  合成配乐与音效'
pit_wav=$(mktemp "${TMPDIR:-/tmp}/pelican-pit.XXXXXXXX")
trap 'rm -f -- "$pit_wav"' EXIT
python3 pit.py "$pit_wav"
(cd ../work && python3 music.py)
python3 audio_master.py
python3 audio_effects.py
python3 audio_mix.py
python3 reactions.py music.wav
python3 audio_orbit.py music.wav
python3 mix22.py music.wav "$pit_wav" score.wav
echo '2/3  渲染 9126 帧。进度详见 cine/0.log。'
bash render 0 9126
echo '3/3  合并视频、立体声音轨与 30 个章节'
ffmpeg -hide_banner -loglevel error -nostdin -y \
    -i 0.mp4 -i score.wav -f ffmetadata -i ../work/chapters \
    -map 0:v:0 -map 1:a:0 -map_metadata 2 -map_chapters 2 \
    -c:v copy -c:a aac -b:a 256k -movflags +faststart ../out/Ride.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames \
    -of compact ../out/Ride.mp4
echo '已完成 out/Ride.mp4'
