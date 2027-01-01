import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
from taps import make
from tef import put_on
# plays the morning after the wedding, from both sides: python3 tests/play_married.py m,390,780 w,320,568
# A third word chooses how Rachel covers her hair: w,390,780,hat (a sheitel if nothing is said)
# It makes the mistakes too, drags as well as taps, and as Daniel leaves halfway and comes back. Prints ERRORS [] if all is well
def run(b,who,W,H,hair):
    pg=b.new_page(viewport={'width':W,'height':H},has_touch=True);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k,fit=1):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'mm_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if fit and(r[0]<-1 or r[1]<-1 or r[2]>2):E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    T=make(pg,E,sh);tap,say=T.tap,T.say;pics=lambda:pg.evaluate("[...document.querySelectorAll('#shul svg image')].map(e=>e.getAttribute('href'))")
    def has(x,k):
        try:pg.wait_for_function("x=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(x)",arg=x,timeout=12000)
        except Exception:E.append(f'{k}: {cap()[:200]}')
    def at(g):return pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",f'#shul .tp[data-g="{g}"]')
    def drag(g,x1,y1):
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_function("()=>document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(350);x,y=at(g);pg.mouse.move(x,y);pg.mouse.down()
        for i in range(1,9):pg.mouse.move(x+(x1-x)*i/8,y+(y1-y)*i/8);pg.wait_for_timeout(16)
        pg.mouse.up();pg.wait_for_timeout(300)
    def pull(g,shot=''):
        # a finger drawn downwards over the picture
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_timeout(400)
        if shot:sh(shot)
        x,y=at(g);pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x,y+30);pg.mouse.move(x+2,y+60);pg.mouse.up();pg.wait_for_timeout(200)
    def tea():
        # one cup by dragging, one by tapping
        pg.wait_for_selector('#shul [data-g=tin]',state='attached');pg.wait_for_timeout(500);sh('making');q=pg.evaluate("()=>{const m=document.querySelector('#shul svg').getScreenCTM(),q=new DOMPoint(430,690).matrixTransform(m);return[q.x,q.y]}");drag('tin',*q);tap('tin');pg.wait_for_timeout(200)
        if pg.query_selector('#shul [data-g=c1]'):tap('c1')
        tap('kettle','bags');tap('c0');tap('kettle')
        if pg.query_selector('#shul [data-g=c1]'):tap('c1')
        till('Which bracha');v('haetz');ok('fruit that grows on trees' in cap(),'the wrong bracha: '+cap());v('hamotzi');ok('for bread' in cap(),'the wrong bracha: '+cap());sh('bracha');v('shehakol');say('Shehakol','shehakol')
        tap('cup','hot');tap('cup');tap('cup');till('sipped');sh('tea');v('ok')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');ok('The morning after the wedding' in pg.inner_text('[data-c1=mar]'),'the row: '+pg.inner_text('[data-c1=mar]'));sh('row',0);pg.click('[data-c1=mar]')
    if who=='m':
        till('Rachel is asleep');tap('bag','wake');sh('bag',0)
        tap('tef','bags');has('tallit comes first','tefillin first');sh('bags_no');tap('tal')
        for i in range(4):tap(f'c{i}','corners' if i==2 else '')
        tap('sit','where');has('said standing','sitting');sh('where_no');tap('stand');tap('open','standing');pg.wait_for_timeout(700);sh('held_open',0);say('tallit','bracha')
        pg.click('#menu');pg.wait_for_selector('[data-c1=mar]');pg.click('[data-c1=mar]');v('on')
        pull('head','head');pg.wait_for_timeout(700);sh('half',0);tap('left','shoulder');sh('across',0);pg.wait_for_timeout(2300);pull('down');till('Mazal tov');sh('wrapped')
        till('for the first time');sh('new');v('ok');say('Shehecheyanu')
        # the same tefillin as in shul, with the book because he hasn't seen it, and a wrong try each time. I leave halfway and come back
        put_on(pg,E,lambda k:sh('tef_'+k,0) if k in('bag_open','over','winding','head_on','hand') else None,first=1,careless=W==390,drag=1)
        ok(pg.evaluate("JSON.parse(localStorage.getItem('dawn_tefknew')).days")==0,'counted on the day he was shown')
        pg.wait_for_selector('#shul [data-g=sid]',state='attached');pg.click('#menu');pg.wait_for_selector('[data-c1=mar]');pg.click('[data-c1=mar]');v('on');tap('sid','siddur')
        till('I’m home');ok('a scarf' in cap(),'she has not chosen, so a scarf: '+cap());tea()
        pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('tallit on in shul' in t and 'Shehakol' in t and 'The morning after the wedding' in t,'end: '+t)
    else:
        till('I’m going to shul');sh('wake');v('ok');tap('cup','cupboard');sh('dressed',0)
        for k in [x for x in('hat','sheitel','scarf') if x!=hair]+[hair]:tap(k,'mirror' if k==hair else '')
        ok({'hat':'A hat','sheitel':'wig','scarf':'A scarf'}[hair] in cap(),'hair: '+cap());sh('mirror_on');pg.click('#panel [data-hb]')
        tap('eat','hungry');has('then I sit down to eat','eating first');sh('first');a=pics();tap('sid');ok(pg.evaluate("localStorage.getItem('dawn_hair')")==f'"{hair}"','the choice was not kept')
        tap('win','window');pg.wait_for_timeout(300);sh('behind',0);say('Shema');till('Daniel is home')
        # the same painting of her, covered, before davening and at breakfast
        pg.wait_for_timeout(700);ok(len(set(a)&set(pics()))>=2,'she is not the same at breakfast');tea()
        pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok(f'covered my hair with a {hair}' in t and 'before I ate' in t and 'Shehakol' in t,'end: '+t)
    ok(t.count('for the first time')==0,'the review: '+t);pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*x=a.split(',');E+=run(b,who,int(W),int(H),x[0] if x else 'sheitel')
    b.close();print('ERRORS',E)
