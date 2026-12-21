import asyncio,json
from playwright.async_api import async_playwright
JS="""()=>[...document.querySelectorAll('img')].filter(i=>i.offsetParent&&i.naturalWidth).map(i=>{const r=i.getBoundingClientRect();const c=getComputedStyle(i);const box=r.width/r.height,nat=i.naturalWidth/i.naturalHeight;return {src:i.currentSrc.split('/').pop(),fit:c.objectFit,box:+box.toFixed(3),nat:+nat.toFixed(3),bad:c.objectFit==='fill'&&Math.abs(box/nat-1)>0.01}})"""
async def m():
    res={}
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h in [(1920,1080),(1440,900),(1024,768),(390,844)]:
            pg=await b.new_page(viewport={'width':w,'height':h})
            for route in ['','#/work','#/work/minglo','#/work/turkombi','#/work/nettvia', '#/work/nline', '#/work/priority', '#/work/rentimo']:
                await pg.goto('http://localhost:8765/index.html'+route);await pg.wait_for_timeout(900)
                await pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}}");await pg.wait_for_timeout(600)
                imgs=await pg.evaluate(JS)
                res[f'{w}{route}']={'n':len(imgs),'bad':[i for i in imgs if i['bad']],'fits':sorted(set(i['fit'] for i in imgs))}
            await pg.close()
        await b.close()
    print(json.dumps(res,indent=0))
asyncio.run(m())
