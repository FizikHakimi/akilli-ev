#!/bin/sh
# Sahne karelerini geçişlerle birleştirir, müziği ekler: kur.sh <kare klasörü> <dil> <ses.wav> <çıktı.mp4>
set -e
G=0.6; F=""; I=""; S="5.2 10 12.4 9.6 8.6 7.2 7 5.4"; n=1; z=0; onceki="[0:v]"
for s in $S; do I="$I -framerate 25 -i $1/$2/$n/%04d.jpg"
  if [ $n -gt 1 ]; then case $n in 2|3|8) t=fade;; 7) t=smoothup;; *) t=smoothleft;; esac
    F="$F$onceki[$((n-1)):v]xfade=transition=$t:duration=$G:offset=$z[v$n];"; onceki="[v$n]"; fi
  z=$(echo "$z + $s - $G" | bc); n=$((n+1)); done
ffmpeg -y -v error $I -i "$3" -filter_complex "${F}[v8]fade=t=in:d=0.5,fade=t=out:st=$(echo "$z - .1" | bc):d=0.7,format=yuv420p[v]" -map "[v]" -map 8:a -c:v libx264 -preset slow -crf 25 -maxrate 1800k -bufsize 3600k -tune animation -profile:v high -r 25 -c:a aac -b:a 112k -movflags +faststart -shortest "$4"
