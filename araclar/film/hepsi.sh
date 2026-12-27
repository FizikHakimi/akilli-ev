#!/bin/sh
# Bütün sahneleri iki dilde, dört işlemle paralel çizer: hepsi.sh <kare klasörü>
for d in tr en; do for s in 3 2 4 5 6 7 8 1; do echo "$d $s"; done; done | xargs -P4 -L1 sh -c 'node araclar/film/film.mjs $1 $2 "$0/$1/$2" && echo "$1 $2 bitti"' "$1"
