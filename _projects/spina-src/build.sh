#!/bin/bash
set -e; cd "$(dirname "$0")"; O=${1:-../../spina}; rm -rf $O; mkdir -p $O/img $O/fonts
npx esbuild src/app.js --bundle --splitting --format=esm --minify --outdir=$O --log-level=error --legal-comments=none
F=node_modules/@fontsource-variable/geologica/files; for s in cyrillic cyrillic-ext latin latin-ext; do cp $F/geologica-$s-wght-normal.woff2 $O/fonts/g-$s.woff2; done
cp img/*.webp img/spine.bin $O/img/; cp index.html style.css $O/; cp node_modules/three/LICENSE $O/LICENSE-three.txt
(cd $O; node --input-type=module -e "0"; for f in *.js; do sed -i 's/[[:space:]]*$//' $f; done); du -sh $O; ls -la $O | awk '{print $5,$9}'
