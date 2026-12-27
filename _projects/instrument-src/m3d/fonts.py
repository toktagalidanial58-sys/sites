from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
import os,io
F='/home/claude/inst/node_modules/@fontsource-variable/roboto-flex/files/roboto-flex-'
need={'latin':list(range(0x20,0x7f))+[0xa0,0xab,0xbb,0xb0,0xb1,0xb7,0xd7,0x2013,0x2014,0x2018,0x2019,0x201c,0x201d,0x201e,0x2022,0x2026,0x2212],'latin-ext':[0x20b8],'cyrillic':None,'cyrillic-ext':[ord(c) for c in 'ҒғҚқҢңҮүҺһӘәӨөҰұІі']}
for s,u in need.items():
    f=TTFont(F+s+'-full-normal.woff2'); ax=[a.axisTag for a in f['fvar'].axes]
    g=instancer.instantiateVariableFont(f,{**{k:None for k in ax if k not in('wght','wdth','opsz')},'wght':(400,900),'wdth':(75,130),'opsz':(14,96)}); g.flavor=None; b=io.BytesIO(); g.save(b); b.seek(0); g=TTFont(b); cm=g.getBestCmap()
    o=subset.Options(); o.flavor='woff2'; o.layout_features=['kern','liga','calt','ccmp','locl','mark','mkmk','tnum','lnum']; o.notdef_outline=True
    sb=subset.Subsetter(o); sb.populate(unicodes=[c for c in (u or [c for c in cm if 0x400<=c<=0x45f or c in(0x490,0x491,0x4b0,0x4b1,0x2116)]) if c in cm]); sb.subset(g); g.flavor='woff2'; p=f'/home/claude/inst/web/f/rf-{s}.woff2'; g.save(p); print(s,os.path.getsize(p)//1024,'КБ',len(TTFont(p).getBestCmap()))
