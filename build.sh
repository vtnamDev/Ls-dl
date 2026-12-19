#!/bin/sh
set -eu
mkdir -p dist
if [ -f study-atelier-v5-original.zip ]; then unzip -oq study-atelier-v5-original.zip -d dist; fi
if [ -f study-atelier-v7-media.zip ]; then
  unzip -oq study-atelier-v7-media.zip -d dist
  cp index.html dist/index.html
  cp multi-subject-v11.js dist/multi-subject-v11.js
else
  cp index-v6-stable.html dist/index.html
fi
