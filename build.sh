#!/bin/sh
set -eu
mkdir -p dist
if [ -f study-atelier-v5-original.zip ]; then
  unzip -oq study-atelier-v5-original.zip -d dist
fi
if [ -f study-atelier-v7-media.zip ]; then
  unzip -oq study-atelier-v7-media.zip -d dist
  cp index.html dist/index.html
else
  cp index-v6-stable.html dist/index.html
fi
cp multi-subject-v11.js dist/multi-subject-v11.js
cp study-social-v12.js dist/study-social-v12.js

cp study-design-v13.css dist/study-design-v13.css
