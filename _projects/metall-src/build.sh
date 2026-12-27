set -e
F=node_modules/@fontsource-variable/commissioner/files
for x in latin latin-ext cyrillic cyrillic-ext;do cp $F/commissioner-$x-wght-normal.woff2 site/fonts/c-$x.woff2;done
cp src/index.html src/style.css site/
npx esbuild src/app.js src/engine.js src/foundry.js --bundle --splitting --format=esm --minify --target=es2020,safari15 --outdir=site --log-level=warning
cp node_modules/three/LICENSE site/LICENSE-three.txt
