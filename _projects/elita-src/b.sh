rm -f out/js/*; node pre.mjs; npx esbuild src/main.js --bundle --splitting --format=esm --minify --target=es2020 --outdir=out/js 2>&1 | grep -A6 -i error
