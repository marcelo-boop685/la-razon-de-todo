#!/bin/sh
# Archivo final para redes: portada en el primer cuadro (0.05 s) + volumen a -14 LUFS.
# Uso: sh herramientas/final.sh render.mp4 portada.png salida-final.mp4
set -eu
IN="$1"; COVER="$2"; OUT="$3"
T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
ffmpeg -y -v error -i "$IN" -loop 1 -t "$T" -i "$COVER" \
  -filter_complex "[1:v]scale=1080:1920,format=yuv420p[c];[0:v][c]overlay=enable='lt(t,0.05)':shortest=1[v]" \
  -map "[v]" -map 0:a -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$OUT"
