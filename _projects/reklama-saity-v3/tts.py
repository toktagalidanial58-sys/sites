import asyncio, ssl, sys, json, edge_tts, aiohttp
import edge_tts.communicate as C
C.SSL_CTX=ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
ctx=ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
async def main(text,voice,out,rate='+0%',pitch='+0Hz'):
    c=edge_tts.Communicate(text,voice,rate=rate,pitch=pitch,boundary='WordBoundary')
    words=[]
    with open(out,'wb') as f:
        async for ch in c.stream():
            if ch['type']=='audio': f.write(ch['data'])
            elif ch['type']=='WordBoundary': words.append([ch['offset']/1e7,(ch['offset']+ch['duration'])/1e7,ch['text']])
    json.dump(words,open(out+'.json','w'),ensure_ascii=False)
a=sys.argv; asyncio.run(main(a[1],a[2],a[3],*(a[4:])))
