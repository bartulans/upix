import asyncio,json,sys
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html'
async def main():
    out={}
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h in [(1920,1080),(1440,900),(1200,800),(1024,768),(768,1024),(390,844),(320,640)]:
            pg=await b.new_page(viewport={'width':w,'height':h});errs=[];bad=[]
            pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
            pg.on('response',lambda r: bad.append(r.url) if r.status>=400 else None)
            await pg.goto(U+'#/work');await pg.wait_for_timeout(1000)
            # click a Minglo card (list below 1200)
            if w>=1200:
                href=await pg.evaluate("[...document.querySelectorAll('.wk-card')].filter(a=>a.getAttribute('href')).map(a=>a.getAttribute('href'))")
                await pg.evaluate("document.querySelector('a.wk-card').click()")
            else:
                href=await pg.evaluate("[...document.querySelectorAll('.wk-list a')].map(a=>a.getAttribute('href'))")
                await pg.click('.wk-list a')
            await pg.wait_for_timeout(1600)
            r={'cardHrefs':href,'hash':await pg.evaluate('location.hash'),'title':await pg.title(),'focus':await pg.evaluate('document.activeElement.id'),
               'focusOutline':await pg.evaluate("getComputedStyle(document.activeElement).outlineStyle"),
               'navCurrent':await pg.evaluate("[...document.querySelectorAll('[data-route=work]')].map(a=>a.getAttribute('aria-current'))"),
               'sw':await pg.evaluate('document.documentElement.scrollWidth'),'vw':w}
            await pg.screenshot(path=f'/tmp/qa/c{w}-hero.png')
            H=await pg.evaluate('document.documentElement.scrollHeight');r['height']=H
            # scroll through
            y=0
            while y<H:
                y+=h*0.6;await pg.evaluate(f'scrollTo(0,{y})');await pg.wait_for_timeout(250)
            await pg.wait_for_timeout(1200)
            r['revealed']=await pg.evaluate("[document.querySelectorAll('.cs [data-rv]').length,document.querySelectorAll('.cs [data-rv].in').length,document.querySelector('.cs-statement').classList.contains('in')]")
            r['imgsBroken']=await pg.evaluate("[...document.querySelectorAll('.cs img')].filter(i=>!i.complete||!i.naturalWidth).length")
            await pg.screenshot(path=f'/tmp/qa/c{w}-full.png',full_page=True)
            r['sw2']=await pg.evaluate('document.documentElement.scrollWidth')
            # back to top stays on case
            await pg.evaluate("document.querySelector('.foot-totop').click()");await pg.wait_for_timeout(1500)
            r['toTop']=await pg.evaluate("[location.hash,Math.round(scrollY)]")
            await pg.go_back();await pg.wait_for_timeout(1000)
            r['back']=await pg.evaluate("[location.hash,document.querySelector('.view-case').hidden,document.querySelector('.view-work').hidden]")
            # home selected work link
            await pg.goto(U);await pg.wait_for_timeout(800)
            r['homeMinglo']=await pg.evaluate("document.querySelector('.p-link').getAttribute('href')")
            r['externalMinglo']=await pg.evaluate("[...document.querySelectorAll('a')].filter(a=>a.href.includes('minglo.app')).length")
            await pg.goto(U+'#/work/minglo');await pg.wait_for_timeout(800)
            r['direct']=await pg.evaluate("[document.querySelector('.view-case').hidden,document.title,document.querySelectorAll('a[href*=\"minglo.app\"]').length]")
            r['errs']=errs;r['bad']=bad;out[w]=r;await pg.close()
        await b.close()
    print(json.dumps(out,indent=1))
asyncio.run(main())
