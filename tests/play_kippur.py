"""Yom Kippur, wrong answers first: python3 tests/play_kippur.py m,390,780 w,320,568. Prints ERRORS [] if all is well.
Daniel eats before the fast at Ezra's table, with a zimun; Rachel eats at her own. Both eat after Havdalah, with the brachot before and after"""
import sys,os
from playwright.sync_api import sync_playwright
from meal_steps import Table
from taps import make
from yizkor_steps import yizkor
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap')
    def ok(x,m):
        if not x:E.append(m)
    def sh(k):
        pg.wait_for_timeout(800);n[0]+=1;pg.screenshot(path=f'y_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&e.height?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def snap(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'y_{who}{W}_{n[0]:02d}_{k}.png')
    T=Table(pg,E,sh,snap);X=make(pg,E,sh)
    def drag(a,k):
        """a real drag, from the thing to where it goes: k is a place's middle in the painting"""
        q=f'#shul .tp[data-g="{a}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(350);r=pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q);t=pg.evaluate("([x,y])=>{const m=document.querySelector('#shul svg').getScreenCTM();return[m.a*x+m.e,m.d*y+m.f]}",list(k))
        pg.mouse.move(*r);pg.mouse.down();pg.mouse.move(r[0]+14,r[1]+4);pg.mouse.move(*t,steps=5);pg.mouse.up();pg.wait_for_timeout(260)
    def no(g,t):X.tap(g);ok(t in cap(),f'{g}: '+cap())
    bar=lambda:(pg.wait_for_selector('#panel [data-hb]'),pg.wait_for_timeout(200),pg.click('#panel [data-hb]'),pg.wait_for_timeout(250))
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]');pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(250)
    def till(t):pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t)
    def tap(k):
        pg.wait_for_timeout(900);r=pg.evaluate("k=>{const r=[...document.querySelectorAll(`#shul .tp[data-g=${k}] rect`)].pop().getBoundingClientRect();return[Math.max(r.left,0),Math.min(r.right,innerWidth),r.top,r.bottom,innerHeight]}",k);ok(r[1]-r[0]>43 and r[3]-r[2]>43 and r[3]<r[4]-79,f'{k} is out of reach {r}');pg.mouse.click((r[0]+r[1])/2,(r[2]+r[3])/2)
    def nx():pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(200);pg.click('#panel [data-n]')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.wait_for_selector('[data-y=kip]');pg.locator('[data-y=kip]').scroll_into_view_if_needed();sh('year');pg.click('[data-y=kip]')
    for i in range(9):
        pg.wait_for_selector('.page');sh(f'learn{i}');last='ready' in pg.inner_text('#panel [data-n]');nx();pg.wait_for_timeout(200)
        if last:break
    pg.wait_for_selector('#shul .tp[data-g=door]',state='attached');sh('before');no('sid','make peace');no('phone','sorry for');sh('why');X.tap('door');X.tap('knock','knock')
    pg.wait_for_selector('[data-v=ok]');sh('noa');v('ok');sh('thinks');v('ask' if who=='m' else 'help');sh('told');v('ok');sh('glad');v('ok')
    v('ok');pg.wait_for_selector('#shul .tp[data-g=curry]',state='attached');sh('meal');bar();ok('mitzvah' in cap(),cap());drag('curry',(450,1080));ok('thirsty' in cap(),cap());no('coffee','thirsty');drag('bread',(300,1080));X.tap('soup');bar();ok('water' in cap(),cap());X.tap('jug');X.tap('chick');sh('laid');bar();pg.wait_for_selector('#panel [data-v=go]');sh('invited')
    if who=='m':v('go');t=T.meal(dict(bread='loaf',food=['soup','chick'],men=3,motzi='Ezra',mayim='Ezra',talk=1),who,'before')
    else:v('home');t=T.meal(dict(bread='loaf',food=['soup','chick']),who,'before')
    ok('veYavo' not in t and 'Retzei' not in t,'a weekday bentshing has nothing added')
    pg.wait_for_selector('#shul .tp[data-g=lea]',state='attached');sh('hall');no('cands','First my shoes');no('lea','leather');sh('shoes');drag('slip',(400,880));no('cands','match')
    if who=='m':X.tap('coin');X.tap('glass');no('glass','last drink')
    else:X.tap('glass');drag('coin',(325,500))
    X.tap('match');sh('ready');X.tap('cands');snap('lit');pg.wait_for_selector('.page');sh('candles');nx()
    if who=='w':pg.wait_for_timeout(200);sh('shehecheyanu');nx()
    X.tap('me','kolnidrei');till('third time');snap('third');pg.wait_for_selector('.page');sh('answer');nx()
    if who=='m':pg.wait_for_timeout(300);sh('shehecheyanu');nx()
    pg.wait_for_selector('#shul .tp[data-g=mine]',state='attached');sh('lost')
    if who=='m':
        for i in range(3):X.tap('turn')
    else:X.tap('mine')
    snap('found');pg.wait_for_selector('[data-v=ok]');sh('beside');v('ok')
    pg.wait_for_selector('#shul .tp[data-g=natla]',state='attached');sh('washing');drag('natla',(462,260));ok('only on my fingers' in cap(),'the whole hand: '+cap())
    for i in range(6):drag('natla',((462,130),(138,130))[i%2]);pg.wait_for_timeout(200)
    X.say('etilat');X.say('');X.tap('me','morning');no('v3','From the top');sh('vidui')
    for i in range(6):X.tap(f'v{i}');pg.wait_for_timeout(1500);i==3 and snap('vidui4')
    yizkor(pg,sh,E,None,who=='w')
    pg.wait_for_selector('#shul .tp[data-g=cloth]',state='attached');sh('mussaf')
    if who=='m':drag('cloth',(400,620));sh('kneel');X.tap('cloth');sh('down');X.tap('up');till('three more times')
    else:bar();till('bows four times')
    v('ok');pg.wait_for_selector('#shul .tp[data-g=old]',state='attached');sh('break');X.tap('seat');sh('sit')
    if who=='m':X.tap('seat')
    X.tap('door');pg.wait_for_function("document.querySelector('#shul .tp[data-g=old]')==null");X.tap('door','outside');X.tap('old');sh('gave');bar()
    pg.wait_for_selector('#shul .tp[data-g=ship]',state='attached');sh('yonah');no('city','didn’t go');X.tap('ship');sh('storm');no('city','Not yet');X.tap('ship');sh('sea');X.tap('fish');sh('land');X.tap('city');snap('road');pg.wait_for_selector('.page');sh('nineveh');nx()
    X.tap('ark','neilah');X.tap('me','open');pg.wait_for_selector('.page');sh('shema');nx()
    for c in(3,7):
        pg.wait_for_function(f"document.querySelectorAll('.dots7 i').length=={c}")
        for i in range(c):
            X.tap('all',f'say{c}' if i==c//2 else '');pg.wait_for_function(f"document.querySelectorAll('.dots7 i.on').length=={i+1}||!document.querySelector('.dots7')");pg.wait_for_timeout(750)
    X.tap('star1','window');X.tap('star0');X.tap('star2');sh('three')
    pg.wait_for_selector('.blast');pg.wait_for_timeout(3500);sh('shofar');v('ok')
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('Havdalah')",timeout=40000);ok('I don’t eat.' in cap() and 'drink' not in cap() and '7:20' in cap(),'Havdalah: '+cap());ok('No spices' in cap(),cap());sh('havdalah');v('ok')
    # the flame before the wine gets a reason; then the wine, the flame with my fingers at it, and Hamavdil, each with Amen
    T.tap('candle','hav_table');ok('wine comes first' in cap(),'flame first: '+cap())
    T.tap('cup');t=T.say('hav_wine');ok('hagafen' in t and 'Amen' in t and 'LaYehudim' not in t,'the wine: '+t)
    T.tap('cup');ok('no spices' in cap(),'cup again: '+cap())
    T.tap('candle');pg.wait_for_function("document.querySelector('#cap').innerText.includes('fingers')");snap('hav_hands');t=T.say('hav_flame');ok('ha’esh' in t and 'vesamim' not in t,'the flame: '+t)
    T.tap('candle');ok('Hamavdil comes last' in cap(),'candle again: '+cap())
    T.tap('cup');t=T.say('hav_mavdil');ok('bein kodesh lechol' in t,'Hamavdil: '+t)
    T.tap('water','drink_first');T.say();ok('hehakol' in T.said[-1],'a drink first: '+T.said[-1]);t=T.meal(dict(food=['rusk','apple']),who,'after');ok('Hamichyah' in T.said[-2] and 'Nefashot' in T.said[-1],'after the food: '+str(T.said[-2:]))
    pg.wait_for_selector('#panel [data-b]');sh('end');pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'y_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
    sys.exit(1 if E else 0)
