import sys,os
from playwright.sync_api import sync_playwright
# plays Friday twice: m forgets things and meets them later, w gets everything ready. python3 tests/play_friday.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'fr_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(200);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');sh('list');pg.click('[data-y=shab]')
    v('ok');pg.wait_for_selector('#shul .tp');sh('front');ok('minutes until candles' in pan(),'no clock: '+pan())
    # dragging the room moves it, and a drag is not a tap
    x0=pg.evaluate("parseFloat(document.querySelector('#shul svg').style.left)");pg.mouse.move(W*.7,H*.17);pg.mouse.down();pg.mouse.move(W*.2,H*.17,steps=6);pg.mouse.up();pg.wait_for_timeout(200)
    x1=pg.evaluate("parseFloat(document.querySelector('#shul svg').style.left)");ok(x1<x0-40,f'the room does not drag {x0} {x1}');ok('minutes until' in pan(),'a drag was taken as a tap');sh('dragged')
    if who=='m':
        tap('door');pg.wait_for_selector('[data-pk]');sh('pockets');pg.click('[data-pk=key]');pg.click('[data-pk=tissue]');pg.click('[data-pk=phone]');pg.click('[data-go]')
        v('hang');ok('has to be the buckle' in cap(),'dangling key: '+cap());sh('dangle');v('pocket');ok('is carried' in cap(),'key in pocket: '+cap());v('clasp');v('ok');sh('belt');v('ok')
        tap('tv');ok('twenty' in cap(),'tv: '+cap());v('ok');tap('books');v('ok')
        tap('table');pg.wait_for_selector('[data-it]');pg.click('[data-it=one]');pg.click('[data-go]');pg.wait_for_timeout(300);ok('two whole loaves' in cap(),'sliced: '+cap());sh('sliced')
        pg.click('[data-go]');pg.wait_for_timeout(300);ok('double portion' in cap(),'missing: '+cap())
        for k in('two','cover','cup','salt'):pg.click(f'[data-it={k}]')
        pg.click('[data-go]');v('ok');v('r_bed');sh('bed');tap('clothes');v('_g');sh('dressed');v('ok');v('light');till('What do I do first')
        v('light');ok('bracha comes first' in cap(),'man lights first: '+cap());v('bracha');nx();sh('lit');v('thanks');v('ok')
        ok('still lying out' in cap(),'phone: '+cap());v('ok')
    else:
        tap('table');pg.wait_for_selector('[data-it]')
        for k in('two','cover','cup','salt'):pg.click(f'[data-it={k}]')
        sh('table');pg.click('[data-go]');v('ok');v('r_kit');sh('kitchen');tap('fridge');v('off');v('ok');v('r_bath');sh('bath');tap('paper');v('box');v('ok');tap('shower');v('ok')
        v('r_bed');tap('clothes');v('_t');v('ok');tap('phone');v('mom');v('ok');v('r_living')
        tap('door');pg.wait_for_selector('[data-pk]');ok(pg.locator('[data-pk=phone]').count()==0,'the phone is in the drawer and in my pocket')
        for k in('key','tissue','coins'):pg.click(f'[data-pk={k}]')
        sh('pockets');pg.click('[data-go]');v('clasp');v('ok');sh('belt');v('ok');sh('ready');ok('Everything is ready' in pan(),'not ready: '+pan());v('light');till('What do I do first')
        v('bracha');ok('light first' in cap(),'woman says first: '+cap());v('light');v('bracha');ok('cover my eyes' in cap(),'eyes: '+cap());v('eyes');pg.wait_for_selector('#panel [data-n]');nx();v('fam');sh('lit');v('ok');v('home')
    if who=='m':
        till('finds some coins');sh('atdoor');v('take');ok('carried' in cap(),'coins taken: '+cap());v('home')
    till('Lecha Dodi');v('ok');v('sit');ok('turn to the door' in cap(),'sit: '+cap());v('turn');sh('turned');v('ok')
    if who=='m':v('gs');sh('greet');v('ok')
    till('It smells wonderful');sh('guest');v('ok')
    # the cup: a short pour is not enough
    pg.wait_for_selector('[data-pr]');bx=pg.locator('[data-pr]').bounding_box();cx,cy=bx['x']+bx['width']/2,bx['y']+bx['height']/2
    pg.mouse.move(cx,cy);pg.mouse.down();pg.wait_for_timeout(500);pg.mouse.up();pg.wait_for_timeout(200);ok('filled right up' in pan(),'half a cup passed: '+pan());sh('half')
    pg.mouse.down();pg.wait_for_timeout(2400);pg.mouse.up()
    v('un');ok('stay covered' in cap(),'uncover: '+cap());v('cov');pg.wait_for_selector('#panel [data-n]');nx();v('ok')
    pg.wait_for_selector('[data-hd]');pg.click('[data-hd=L]');ok('right hand' in pan(),'left first: '+pan());pg.click('[data-hd=R]');pg.click('[data-hd=R]');pg.click('[data-hd=R]');ok('then do the left' in pan(),'three on the right: '+pan());sh('wash');pg.click('[data-hd=L]');pg.click('[data-hd=L]')
    v('ok');v('one');ok('two whole loaves' in cap(),'one loaf: '+cap());v('two');nx();v('ok');v('honey');ok('Rosh Hashanah' in cap(),'honey: '+cap());v('plain');ok('at its best' in cap(),'plain: '+cap());v('dip' if who=='m' else 'on')
    ok('like an altar' in cap(),'salt not explained: '+cap());ok(('dip each' if who=='m' else 'sprinkle') in cap(),'salt: '+cap());sh('salt');v('ok')
    v('here');sh('talk');v('ok')
    if who=='m':
        v('open');ok('stays shut' in cap(),'fridge: '+cap());sh('fridge');v('shut');v('ok');v('ok');sh('paper');v('ok')
    else:ok('dark inside' in cap(),'fridge dark: '+cap());v('ok')
    till('bentch');v('ok');pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok(('2 of the seven' if who=='m' else '7 of the seven') in t,'count: '+t);pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
