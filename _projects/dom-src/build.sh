set -e
cd /home/claude/dom
python3 - <<'P'
import json
s=open('src/app.js').read().replace('__TAG__',json.dumps(json.load(open('kino/tag.json')),separators=(',',':')))
open('src/app.b.js','w').write(s)
P
npx esbuild src/app.b.js --bundle --minify --format=esm --target=es2020,safari15 --outfile=out/app.js --log-level=error
V=$(cat out/app.js out/style.css | md5sum | cut -c1-6); sed -i -E "s/style\.css(\?v=[0-9a-f]+)?\"/style.css?v=$V\"/;s/app\.js(\?v=[0-9a-f]+)?\"/app.js?v=$V\"/" out/index.html
