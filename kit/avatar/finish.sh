#!/bin/sh
# sh kit/avatar/finish.sh episodes/X ../X.mp4   (after A.mp4, B.mp4 and mix.wav exist)
set -e
cd "$(dirname "$0")/.."; E=$1; [ -f $E/A.mp4 ] && [ -f $E/B.mp4 ] && [ -f $E/mix.wav ]
printf "file A.mp4\nfile B.mp4\n" > $E/l.txt
ffmpeg -v error -y -f concat -i $E/l.txt -i $E/mix.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000" -c:a aac -b:a 192k -shortest -movflags +faststart $2
