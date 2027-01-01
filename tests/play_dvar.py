import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# I pour the tea and say Shehakol, pick up the books I've learnt from, show what each one says with my hands, and finish my tea: python3 tests/play_dvar.py m,390,780 w,320,568
T=['mez','kel','order','rav','say','bless','thanks']
# the book, its page if it has several, what I do with my hands (a tap, a wrong tap with its reason, or a>b dragged from a to b)
DO={'mez':('sa',['scroll','scroll']),'kel':('sa',['mug!China','label','bowl>in','pot']),'order':('mb',['yoghurt!waits','apple>me','yoghurt']),'rav':('avot',['w0>good','w1','w2']),
 'say':('avot',['towel!walk away','m0>sink','m1','towel']),'bless':('chumash',['bent!bread comes','bread','bread','bent']),'thanks':('sacks',['phone!wait','clock','card'])}
def run(p,who,W,H):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(330);pg.wait_for_function("()=>document.querySelector('#panel').getAnimations().every(a=>a.playState==='finished')");pg.screenshot(path=f'd_{who}{W}_{n[0]:02d}_{k}.png');o=pg.evaluate("()=>{const p=document.querySelector('#panel'),r=p.getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect();return[r.top,r.bottom,innerHeight,p.scrollHeight-p.clientHeight,c.height?c.bottom:0]}")
        if pg.inner_text('#panel').strip() and (o[1]>o[2]-76 or o[0]<o[4] or o[3]>2):E.append(k+' does not fit '+str(o))
    def begin(ls):
        pg.evaluate("([w,l])=>{localStorage.setItem('dawn_learnt_'+w,JSON.stringify(l));localStorage.setItem('dawn_mz_'+w,'1');localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:2,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,mz0:1,chat:{friend:0}},x:2200,pose:'up',log:{},help:[],got:[],L:1,t:480}))}",[who,ls]);pg.reload();pg.wait_for_timeout(800);pg.click('#who [data-go]');pg.wait_for_timeout(500)
    def door():pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-ms2=dvar]')
    v=lambda k:(pg.wait_for_selector(f'#panel [data-v="{k}"]'),pg.click(f'#panel [data-v="{k}"]'),pg.wait_for_timeout(200))
    cap=lambda:pg.inner_text('#cap')
    K=make(pg,E,sh)
    def mid(g):
        q=f'#shul .tp[data-g="{g}"]';pg.wait_for_selector(q,state='attached');return pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q)
    def drag(a,g):
        # the place only shows while I hold the thing, so first I pick it up with a tap if there is more than one; here there is one, and its middle is known from the picture
        x,y=mid(a);pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x+12,y+4)
        t=pg.evaluate("g=>{const s=document.querySelector('#shul svg').getScreenCTM(),b=window.__sp&&window.__sp[g];return b?[s.a*b[0]+s.e,s.d*b[1]+s.f]:null}",g)
        pg.mouse.move(*t,steps=6);pg.mouse.up();pg.wait_for_timeout(260)
    SP={'m':lambda x,y:[310+x*.97,668+y*.97],'w':lambda x,y:[138+x*1.03,800+y*1.03]}[who]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();begin([]);door();pg.click('#panel [data-ms2=dvar]');pg.wait_for_selector('#panel [data-a]');sh('nothing');pg.click('#panel [data-a]');pg.wait_for_selector('#panel .case',timeout=15000)
    begin(T);pg.evaluate("s=>{window.__sp=s}",{'in':SP(300,255),'me':SP(300,255),'good':SP(400,190),'sink':SP(450,210)});door();pg.click('#panel [data-ms2=dvar]')
    if who=='w':pg.wait_for_selector('#shul [data-g=to]',timeout=20000);pg.wait_for_timeout(300);pg.eval_on_selector('#shul [data-g=to]','e=>e.dispatchEvent(new MouseEvent("click"))')
    if who=='m':K.tap('kettle','ezra');K.tap('in0');K.tap('mug1');pg.wait_for_timeout(1300)
    else:pg.wait_for_selector('#panel [data-v=ok]');sh('noa');v('ok');pg.wait_for_timeout(700);sh('pour')
    K.tap('cup','tea');K.say('Shehakol','shehakol');pal='Ezra:' if who=='m' else 'Noa:'
    for i,k in enumerate(T):
        bk,do=DO[k];pg.wait_for_selector(f'#shul .tp[data-g=bk_{bk}]',state='attached')
        if pal not in cap():E.append('who is here: '+cap())
        K.tap('bk_'+bk,'books' if i<2 else '');pg.wait_for_timeout(250)
        if pg.query_selector('#shul .tp[data-g^=pg_]'):K.tap('pg_'+k,'page' if not i else '')
        pg.wait_for_selector('#panel [data-v=q]');sh('start_'+k) if i<2 else None;v('me' if not i%2 and pg.query_selector('#panel [data-v=me]') else 'q')
        for j,a in enumerate(do):
            a,_,why=a.partition('!');a,_,to=a.partition('>')
            if j==0:pg.wait_for_selector(f'#shul .tp[data-g={a}]',state='attached');sh('says_'+k)
            drag(a,to) if to else K.tap(a)
            if why and (why not in cap() or not pg.query_selector('#cap.no, .no#cap, #cap .no')):E.append(f'{k}: no reason for {a}: {cap()}')
        sh('did_'+k);v(str(i%2))
    K.go();pg.wait_for_selector('#panel [data-v=ok]');sh('bye');v('ok');pg.wait_for_function("document.querySelector('#cap').innerText.includes('home')");sh('home')
    pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(200)
    if pg.query_selector('#panel [data-ms2=dvar]'):E.append('asked twice')
    pg.click('#panel [data-a]');pg.wait_for_selector('#panel [data-g]')
    if 'sharing a dvar Torah' not in pg.inner_text('#panel'):E.append('not in the review')
    print(f'd_{who}{W}','ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(p,w,int(W),int(H))
