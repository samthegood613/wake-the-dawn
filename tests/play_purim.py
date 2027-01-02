import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Purim: the alarm, my bag, the Megillah, the basket, the envelopes, the map and the meal. Daniel takes everything and tries the mistakes; Rachel goes straight to shul
# python3 tests/play_purim.py m,390,780 w,320,568
def run(b,who,w,h):# the puppet show has its own test, play_television.py
    t=f'pu_{who}{w}';er=[];n=[0]
    c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(9000);pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who [data-w]')
    cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,k):
        if not x:er.append(k)
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(500);pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>[...document.querySelectorAll('#panel button,#panel p:not(.bub),#cap')].filter(e=>e.offsetParent).map(e=>[e.innerText.slice(0,20),e.getBoundingClientRect()]).filter(([,q])=>q.width&&(q.left<-1||q.right>innerWidth+1||q.top<-1)).map(q=>q[0])");ok(not r,f'{k} off the screen {r}')
    def g(q):pg.wait_for_selector(f'#shul [data-g="{q}"]',timeout=20000,state='attached');pg.wait_for_timeout(200);pg.eval_on_selector(f'#shul [data-g="{q}"]','e=>e.dispatchEvent(new MouseEvent("click",{bubbles:true}))')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]',timeout=20000);pg.wait_for_timeout(120);pg.click(f'#panel [data-v="{q}"]')
    def say(k=''):
        pg.wait_for_selector('#panel [data-n]')
        if k:sh(k)
        x=''
        for _ in range(9):
            q=pg.query_selector('#panel [data-n]')
            if not q:return x
            x+=pan();q.dispatch_event('click');pg.wait_for_timeout(180)
    def learn():
        for i in range(9):
            pg.wait_for_selector('.page');sh('learn') if i==1 else 0;last='ready' in pg.inner_text('#panel [data-n]');pg.click('#panel [data-n]');pg.wait_for_timeout(200)
            if last:break
    def again(k):
        if pg.query_selector('[data-yr]'):pg.click('[data-yr]')
        fits();pg.click(f'[data-y={k}]')
    # ---- Purim
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=purim]');learn()
    # the Shabbat before: Zachor, with no money. Then, after the fast's morning, the half shekel
    Z=make(pg,er,sh);Z.tap('sid','zachor');ok('follow in a Chumash' in cap(),'siddur: '+cap());Z.tap('box');ok('muktzeh' in cap(),'money on Shabbat: '+cap());sh('no_money');Z.tap('chum');Z.tap('z2');ok('isn’t there yet' in cap(),'ahead: '+cap())
    for i in range(4):Z.tap(f'z{i}');sh(f'zachor{i}') if i in(0,2) else 0
    pg.wait_for_function("()=>document.querySelector('#cap').innerText.includes('Haman came from Amalek')",timeout=20000);sh('zachor_end');pg.click('#panel [data-hb]')
    # the night before the Fast of Esther: one of us sets the alarm (too late first), the other sleeps until the usual time
    pg.wait_for_selector('#panel [data-v=ok]',timeout=20000);ok('Fast of Esther' in cap(),'the night before: '+cap());sh('fast_night');v('ok');pg.wait_for_selector('#panel [data-v=yes]');ok('05:37' in cap() and '06:00' in pan(),'the fast: '+cap()+pan());sh('fast_decide')
    if who=='m':
        v('yes');pg.wait_for_selector('#panel [data-set]');set1=lambda:(pg.click('#panel [data-set]'),pg.wait_for_timeout(200));earlier=lambda:(pg.click('#panel [data-al="-15"]'),pg.wait_for_timeout(200))
        set1();ok('too late' in pan(),'06:00 accepted: '+pan());sh('fast_toolate');earlier();set1();ok('too late' in pan(),'05:45 accepted: '+pan());earlier();sh('fast_earlier');set1()
        pg.wait_for_selector('#panel [data-v=put]');ok('05:30' in cap() and '7 minutes' in cap(),'time to eat: '+cap());sh('fast_tray')
        for k in('glass','rusk'):pg.focus(f'#shul [data-thing={k}]');pg.keyboard.press('Enter');pg.wait_for_timeout(200)
        v('ok');K=make(pg,er,sh);K.tap('rusk','fast_early');K.say('Mezonot');K.tap('glass');K.say('Shehakol');K.say();K.say();sh('fast_ate');v('ok')
    else:
        v('no');v('ok');pg.wait_for_selector('#panel [data-v=ok]');ok('06:00' in cap() and '05:37' in cap(),'slept: '+cap());sh('fast_slept');v('ok')
    K=make(pg,er,sh);K.tap('r5','half');ok('Half of a rand' in cap(),'R5 first: '+cap())
    for k in('h2','h1','h4'):K.tap(k)
    ok('terumah' in cap(),'three halves: '+cap());sh('half_given')
    if who=='m':K.tap('r5');ok('add as much' in cap(),'more: '+cap())
    pg.click('#panel [data-hb]')
    AT=dict(bag=(660,850),shelf=(225,250),bsk=(596,440),later=(130,185),a=(215,500),b=(585,500),shul=(215,1095),noa=(285,760),box=(655,515))
    def drag(k,to):
        # carried with the finger to the middle of a place
        H=f"#shul .hnd[data-g='{k}']>rect:last-of-type";pg.wait_for_selector(H,state='attached',timeout=20000);pg.wait_for_function("()=>document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(450)
        a=pg.evaluate("q=>{const b=document.querySelector(q).getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]}",H);b=pg.evaluate("([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[p.x,p.y]}",AT[to])
        pg.mouse.move(*a);pg.mouse.down();pg.mouse.move((a[0]+b[0])/2,(a[1]+b[1])/2,steps=4);pg.mouse.move(*b,steps=4);pg.mouse.up();pg.wait_for_timeout(350)
    hb=lambda:(pg.wait_for_selector('#panel [data-hb]',timeout=20000),pg.wait_for_timeout(300),pg.click('#panel [data-hb]'),pg.wait_for_timeout(300))
    # getting ready at home: one of us takes all of it, the other goes straight to shul
    pg.wait_for_selector('#shul .hnd[data-g=crown]',state='attached',timeout=20000);pg.wait_for_timeout(700);sh('purim_home');full=who=='m'
    if full:
        K.tap('snack');K.tap('me');ok('dark' in cap(),'eats on the fast: '+cap());sh('not_yet');drag('snack','bag');K.tap('crown');sh('crown');K.tap('book');K.tap('grag');K.tap('pasta');ok('loud enough' in cap(),'pasta: '+cap());sh('bag');ok(pg.locator('#shul .hnd[data-g=grag] rect').count()>0,'the gragger is not back on the table')
        K.tap('tv');v('no');pg.wait_for_timeout(500);ok('another time' in cap(),'tv: '+cap());ok(pg.locator('#shul .hnd[data-g=tv],#shul .hnd[data-g=crown],#shul .hnd[data-g=book],#shul .hnd[data-g=snack]').count()==0,'something is offered twice');sh('ready')
    hb();K.tap('me','my_place')
    for i in range(3):pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=['first','second','third'][i]);sh(f'bracha{i}') if i<2 else None;pg.click('#panel [data-n]')
    pg.wait_for_selector('#shul .tp[data-g=book]',state='attached');sh('beside_me');ok('without a book' in cap() if full else 'from the shelf in shul' in cap(),'the book: '+cap());K.tap('book');pg.wait_for_selector('.grg');sh('megillah');ok('Lavery' in pan() and not pg.query_selector('[data-sl]'),'the reader: '+pan());ok(('box of pasta' if full else 'gragger from shul') in cap(),'what I shake: '+cap())
    def read(ls,early=False):
        for k,hs in enumerate(ls):
            pg.wait_for_selector('#panel .grg',state='visible');
            if early and k==0:pg.wait_for_timeout(300);pg.click('#panel .grg',force=True);pg.wait_for_timeout(150);ok('Not yet' in cap(),'early: '+cap())
            for j in range(hs):
                pg.wait_for_selector('#panel .grg.now',timeout=15000)
                if j==0 and k==1 and early:pg.wait_for_timeout(2800);ok('Haman’s name' in cap(),'no nudge: '+cap());sh('haman')
                pg.click('#panel .grg',force=True)
                if j==0 and k==1:pg.wait_for_timeout(200);pg.screenshot(path=f'{t}_shake.png')
            pg.wait_for_selector('#panel [data-n]',timeout=15000);sh(f'turn{hs}') if k<3 else 0;pg.click('#panel [data-n]')
    read([0,2,1,1,0],True)
    if full:pg.wait_for_function("()=>document.querySelector('#cap').innerText.includes('fast is over')",timeout=20000);K.snack([('rusk','Mezonot'),('apple','etz')],['Michyah','Nefashot'],'steps')
    # home: not on the shelf yet
    drag('it','shelf');ok('again by day' in cap(),'once: '+cap());sh('put_away');K.tap('it');K.tap('bag')
    read([1,0])
    # the basket and the envelopes, in either order
    def basket():
        K.tap('food','my_table');K.tap('ham');hb();ok('two kinds' in cap(),'one food: '+cap());drag('spud','bsk');ok('cook' in cap(),'raw: '+cap());sh('raw');K.tap('scarf');ok('food' in cap(),'scarf: '+cap());K.tap('yo');K.tap('yo');K.tap('apple');sh('basket');hb()
    def envelopes():
        K.tap('poor');drag('n1','later');ok('on Purim itself' in cap(),'next week: '+cap());sh('envelopes');K.tap('n1');K.tap('a');drag('n2','a');hb();ok('two people' in cap(),'one gift: '+cap());K.tap('n2');K.tap('b');drag('n3','b');sh('two_gifts');hb()
    (basket(),envelopes()) if who=='m' else (envelopes(),basket())
    sh('both_ready');hb();pg.wait_for_selector('#shul .hnd[data-g=bask]',state='attached',timeout=20000);pg.wait_for_timeout(700);sh('map');drag('bask','shul');ok('my friend Noa' in cap(),'the basket to shul: '+cap())
    def noa():
        drag('bask','noa');K.tap('give','noa');sh('noa_glad');v('ok')
    def shul():
        K.tap('envs');K.tap('shul');pg.wait_for_selector('#shul .hnd[data-g=e1]',state='attached',timeout=20000);pg.wait_for_timeout(700);sh('shul_box');drag('e1','box');K.tap('pasta') if full else 0;sh('one_in');K.tap('e2')
    (noa(),shul()) if who=='m' else (shul(),noa())
    K.tap('in','come_in')
    K.tap('chal');pg.wait_for_timeout(300);ok('wash my hands' in cap(),'bread before washing: '+cap());K.tap('cup','table');K.wash('purim_wash');K.tap('chal','purim_challah');K.say('Hamotzi');T=lambda k:(pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached'),pg.wait_for_timeout(200),pg.locator(f'#shul .tp[data-g="{k}"]').dispatch_event('click'));T('wine');D='wine' if who=='m' else 'juice';pg.wait_for_selector('#shul .tp[data-g=juice]',state='attached');sh('wine_or_juice');T(D);pg.wait_for_selector('#panel [data-v]');ok('its own bracha' in cap() and not pg.evaluate("document.querySelector('#cap').classList.contains('no')"),'why Hagafen: '+cap());sh('poured');v('ok');K.say('Hagafen');T('glass');T('glass');pg.wait_for_selector('.plt');sh('empty_plate');T('chick');T('ham');T('beet');pg.wait_for_timeout(300);ok('beetroot' in pg.get_attribute('.plt','aria-label'),'my plate');T('carrot');pg.wait_for_timeout(300);sh('plate');v('x');K.tap('start','purim_bentsher');pg.wait_for_timeout(200);ok('about food' in cap(),'bentsher: '+cap());K.tap('land');x=K.say('Birkat','purim_bentsh');ok('Al Hanissim' in x and 'Mordechai' in x and 'Yerushalayim' in x,'bentshing: '+x);pg.wait_for_selector('#panel [data-b]');ok('hamantaschen and apples' in pan() and 'chicken, beetroot and carrots' in pan(),'end: '+pan());ok(('a little wine' if who=='m' else 'a little grape juice') in pan(),'what I drank: '+pan());sh('purim_end');pg.click('#panel [data-b]');pg.wait_for_timeout(400)
    c.close();return er
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:600]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'pu_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
