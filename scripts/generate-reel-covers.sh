#!/usr/bin/env bash
set -euo pipefail

root_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
output_root="$root_dir/public/work/video-covers"
r2_base_url="https://pub-ed73d841635947018c99d6d6e0dc7701.r2.dev"

video_files=(
  "AJUU UNI.mp4"
  "azura draft 1.mp4"
  "azura vid 1.mp4"
  "brookside collab (VID 2).mp4"
  "OINP REVISED.mp4"
  "OINP final 2.mp4"
  "lmia draft 2.mp4"
  "psw job vid 3.mp4"
  "ugec 3 final.mp4"
  "way to canada final.mp4"
)

generate_cover() {
  local source_file="$1"
  local category="$2"
  local output_name="${3:-}"
  local file_name
  local base_name
  local output_dir
  local output_file

  file_name="${output_name:-$(basename "$source_file")}"
  base_name="${file_name%.*}"
  output_dir="$output_root/$category"
  output_file="$output_dir/$base_name.jpg"

  mkdir -p "$output_dir"

  ffmpeg \
    -hide_banner \
    -loglevel error \
    -y \
    -i "$source_file" \
    -vf "select=eq(n\\,29),scale=720:-2,gblur=sigma=20" \
    -frames:v 1 \
    "$output_file"

  printf 'Generated %s\n' "${output_file#$root_dir/}"
}

url_encode() {
  local value="$1"
  local encoded=""
  local index
  local character

  for ((index = 0; index < ${#value}; index++)); do
    character="${value:index:1}"
    case "$character" in
      [a-zA-Z0-9.~_-]) encoded+="$character" ;;
      *) printf -v encoded '%s%%%02X' "$encoded" "'$character" ;;
    esac
  done

  printf '%s' "$encoded"
}

for file_name in "${video_files[@]}"; do
  local_file="$root_dir/public/work/videos/$file_name"

  if [[ -f "$local_file" ]]; then
    generate_cover "$local_file" "videos"
  else
    encoded_file="$(url_encode "$file_name")"
    generate_cover "$r2_base_url/videos/$encoded_file" "videos" "$file_name"
  fi
done
