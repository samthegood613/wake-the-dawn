import sys,os
from playwright.sync_api import sync_playwright
# A tap just after a drag must not be lost (by-hand.js). Forty times: I drag one thing, and then tap another, from 20 to 600 ms later. Then a button, in the same way.
# Each tap must count once: not missed, and not twice. python3 tests/play_taps.py   Prints ERRORS [] if all is well
GAPS=[20,60,150,250,330,600]
SCENE="""()=>{window.N=0;window.pos={a:0,b:0};$BYHAND({W:800,H:800,say:'x',back:()=>'<rect width="800" height="800" fill="#ddd"/>',
 things:()=>['a','b'].map((k,i)=>({k,x:100+i*350,y:pos[k]?500:100,w:200,h:200,art:`<rect x="${100+i*350}" y="${pos[k]?500:100}" width="200" height="200" fill="red"/>`,name:k})),
 places:k=>pos[k]?{up:[50,50,700,300,'up']}:{dn:[50,450,700,300,'dn']},drop:(k,p,ui)=>{pos[k]=1-pos[k];N++;ui.say('moved '+k+' '+N);return true},bar:()=>['Button',()=>{N++}]})}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[];html=open('index.html',encoding='utf-8').read();a='function byHand(o){return kept('
    assert html.count(a)==1;f=os.path.abspath('taps_page.html');open(f,'w',encoding='utf-8').write(html.replace(a,'window.BYHAND=byHand;'+a))
    for load in(0,60):
        pg=b.new_page(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);cd=pg.context.new_cdp_session(pg);pg.goto('file://'+f);pg.wait_for_timeout(1200)
        pg.evaluate("openYear('m','weeks')");pg.wait_for_timeout(2500);pg.evaluate(SCENE.replace('$BYHAND','BYHAND'))
        if load:pg.evaluate("l=>setInterval(()=>{const t=performance.now();while(performance.now()-t<l);},130)",load)
        at=lambda q:pg.evaluate("q=>{const e=document.querySelector(q),r=(e.querySelector('rect:last-of-type')||e).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q)
        T=lambda k,*q:cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':q[0],'y':q[1]}] if q else []})
        for i in range(40):
            pg.wait_for_timeout(250);x,y=at('#shul .tp[data-g=a]');d=-150 if pg.evaluate('pos.a') else 150
            T('touchStart',x,y)
            for j in range(1,13):T('touchMove',x,y+d*j/12);pg.wait_for_timeout(16)
            T('touchEnd');pg.wait_for_timeout(GAPS[i%6]);n=pg.evaluate('N');what='#panel [data-hb]' if i%4==3 else '#shul .tp[data-g=b]'
            pg.touchscreen.tap(*at(what));pg.wait_for_timeout(450);m=pg.evaluate('N')-n
            if m!=1:E.append(f'load {load}, {GAPS[i%6]} ms after the drag, {what}: counted {m} times')
        pg.close()
    b.close();print('ERRORS',E)
