cd /home/claude/ned
python3 - <<'P'
import json
s=open('src/app.js').read().replace('__TAG__',json.dumps(json.load(open('/home/claude/kino/tag3.json')),separators=(',',':')))
open('src/app.b.js','w').write(s)
P
rm -f out/app.js out/scene-*.js && npx esbuild src/app.b.js --bundle --minify --format=esm --target=es2020,safari15 --outfile=out/app.js --log-level=error
