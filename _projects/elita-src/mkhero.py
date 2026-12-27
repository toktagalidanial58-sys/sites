import re,json
s=open('src/gl.js').read();h=open('src/hero.part.js').read();c=json.load(open('mt/c.json'))
for k,v in c.items():h=h.replace('__%s__'%k,v)
a=s.index('/* ---------- first screen');b=s.index('/* ---------- horses: photo');s=s[:a]+h+s[b:];open('src/gl.js','w').write(s)
