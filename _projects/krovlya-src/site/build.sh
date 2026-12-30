cd /home/claude/krov/site
python3 - <<'P'
import json
s=open('src/app.js').read();t={k:[[round(a,3),round(b,3)] for a,b in q] for k,q in json.load(open('/home/claude/krov/tag60.json')).items()}
open('src/app.b.js','w').write(s.replace('__TAG__',json.dumps(t,separators=(',',':'))))
P
/home/claude/ned/node_modules/.bin/esbuild src/app.b.js --bundle --minify --format=esm --target=es2020,safari15 --outfile=out/app.js --log-level=error || (cd /home/claude/ned && npx esbuild /home/claude/krov/site/src/app.b.js --bundle --minify --format=esm --target=es2020,safari15 --outfile=/home/claude/krov/site/out/app.js --log-level=error)
