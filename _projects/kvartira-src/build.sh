cd /home/claude/ned
python3 - <<'P'
import json,os,re
k=sorted(int(f[:3]) for f in os.listdir('out/k'));t=json.load(open('/home/claude/kino/tag.json'))
s=open('src/app.js').read().replace('__FRAMES__',json.dumps(k,separators=(',',':'))).replace('__TAG__',json.dumps({f:q for f,q in t.items() if int(f)>=143 and int(f) in k},separators=(',',':')))
open('src/app.b.js','w').write(s);print(len(k),'frames')
P
rm -f out/app.js out/scene-*.js && npx esbuild src/app.b.js --bundle --minify --format=esm --target=es2020,safari15 --outfile=out/app.js --log-level=error
