import sys,os
from taps import make
from seder_steps import seder
from playwright.sync_api import sync_playwright
# plays the chagim: how Chanukah opens (the lighting itself is in play_chanukah.py), the night before Pesach and the seder. Purim is in play_purim.py.
# python3 tests/play_chagim.py m,390,780 w,360,640
def run(b,who,w,h):# the puppet show has its own test, play_television.py
    t=f'c_{who}{w}';er=[];n=[0]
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
    old=pg.evaluate("localStorage.getItem('dawn_save5')")
    # from the first day there are two doors: a story for each of them, and every chapter
    ok(not pg.query_selector('[data-go]'),'carry on before anything has begun');sh('first')
    r=pg.evaluate("()=>{const a=document.querySelector('[data-yr]').getBoundingClientRect(),h=document.querySelector('#title h1');return[a.bottom,innerHeight,h.scrollWidth-h.clientWidth]}");ok(r[0]<=r[1]-20 and r[2]<=0,f'the opening page does not fit {r}')
    pg.click('[data-yr]');sh('daily');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');sh('chagim')
    L=pg.eval_on_selector_all('[data-y]','b=>b.map(q=>q.dataset.y)');ok([k for k in L if k in('shab','rosh','kip','chan','purim','cham','seder','omer','shav','av')]==['shab','rosh','kip','chan','purim','cham','seder','omer','shav','av'],'not in the order of the year')
    # ---- Chanukah
    K=make(pg,E,sh)
    pg.click('[data-y=chan]');learn();sh('which')
    pg.click('.nights [data-n="1"]');v('ok');v('go');pg.wait_for_timeout(200);ok('came for Chanukah' in cap(),'leaves without candles: '+cap());K.tap('chan');K.tap('bag');K.tap('drei');K.tap('bag');v('go');v('no');g('men');pg.wait_for_timeout(300);ok('see it' in cap(),'first night: '+cap());sh('where');pg.evaluate("w=>localStorage.setItem('dawn_p_chan_'+w,'1')",who);pg.click('#menu');pg.wait_for_timeout(500)
    def fits():
        r=pg.evaluate("()=>{const b=document.querySelector('#who [data-bk]').getBoundingClientRect();return[b.top,b.bottom,innerHeight]}");ok(r[1]<=r[2]-20 or w>h,f'the menu runs off the screen {r}')
    def again(k):
        if pg.query_selector('[data-yr]'):pg.click('[data-yr]')
        fits();pg.click(f'[data-y={k}]')
    again('chan');pg.wait_for_selector('.nights');ok(not pg.query_selector('.page'),'learns twice');ok('alt' not in pg.get_attribute('.nights [data-n="2"]','class'),'next night not offered');pg.click('#menu');pg.wait_for_timeout(500)
    # Purim has its own test, play_purim.py
    K=make(pg,E,sh)
    # ---- the night before Pesach
    again('cham');learn();v('no');pg.wait_for_selector('#shul [data-g=bot]');pg.wait_for_timeout(500);sh('sell');K.tap('bot');K.tap('h');ok('own' in cap(),'hide: '+cap());K.tap('bot');K.tap('p' if who=='w' else 's');sh('whisky')
    K.tap('door');ok('too dark' in cap(),'the door without a light: '+cap());sh('with');K.tap('candle' if who=='w' else 'torch');K.tap('door');ok('bracha' in cap(),'the door without a bracha: '+cap());sh('light');K.tap('sid');say('biur')
    IT={'kit':[(672,462),(352,662),(946,284),(1075,478)],'living':[(150,500),(566,684),(885,470)],'bed':[(252,524),(738,372)]}
    for r,its in IT.items():
        pg.wait_for_selector('#shul #th',state='attached');pg.wait_for_timeout(400);sh(r)
        for i,(x,y) in enumerate(its):
            if i==1:pg.click('#panel [data-nx]');pg.wait_for_timeout(150);ok('Have I looked' in cap(),'left some: '+cap())
            if r=='bed' and i==1:  # still can't find it: the light goes there, and the keys work
                pg.click('#panel [data-nx]');pg.wait_for_timeout(150);ok('There it is' in cap(),'shown: '+cap());sh('shown');pg.focus('#shul svg');pg.keyboard.press('ArrowLeft');pg.keyboard.press('ArrowRight');pg.keyboard.press('Enter');pg.wait_for_timeout(200);ok('found' in cap(),'by keyboard: '+cap());continue
            for _ in range(200):  # hold the torch at the edge until the room has moved along
                q=pg.evaluate("([x,y])=>{const m=document.querySelector('#shul svg').getScreenCTM(),p=new DOMPoint(x,y).matrixTransform(m);return[p.x,p.y]}",[x,y])
                if w*.17<q[0]<w*.83:break
                pg.mouse.move(3 if q[0]<w/2 else w-3,q[1]);pg.mouse.down();pg.wait_for_timeout(60);pg.mouse.up()
            else:
                # some things sit at the very edge of the room
                pass
            c0=pg.evaluate("()=>[document.querySelector('#cap').getBoundingClientRect().bottom,document.querySelector('#panel button').getBoundingClientRect().top]");ok(c0[0]<q[1]<c0[1] and 0<q[0]<w,f'{r} {i} covered {q} {c0}')
            pg.mouse.move(q[0]+30,q[1]+10);pg.mouse.down();pg.mouse.move(q[0],q[1]);pg.mouse.up();pg.wait_for_timeout(150)
            if i==0:
                pg.mouse.move(q[0],q[1]);pg.mouse.down();pg.wait_for_timeout(500);sh(r+'_see');pg.mouse.up()
            else:pg.mouse.move(q[0],q[1]);pg.mouse.down();pg.mouse.up()
            pg.wait_for_timeout(200);ok('found' in cap() or 'bread' in cap(),f'{r} {i} not found: '+cap())
        ok(not pg.query_selector('#panel [data-nx].alt'),f'{r}: '+pan());pg.click('#panel [data-nx]')
    pg.wait_for_selector('#shul [data-g=look]');pg.wait_for_timeout(300);sh('bathroom')
    if who=='w':K.tap('look');pg.wait_for_selector('#shul #th',state='attached');pg.wait_for_timeout(300);sh('bath_look');ok('nothing here' in cap(),'bath: '+cap());pg.click('#panel [data-nx]')
    else:K.tap('bag');sh('tied')
    v('ok');say('chamira');pg.wait_for_selector('#shul [data-g=cal]');pg.wait_for_timeout(900);sh('morning');K.tap('bag');ok('too late' in cap(),'late: '+cap());K.tap('cal');sh('calendar');K.tap('bag');pg.wait_for_timeout(1050);pg.screenshot(path=f'{t}_burning.png');pg.wait_for_selector('[data-v=ok]');pg.wait_for_timeout(700);sh('fire');v('ok');say();pg.wait_for_selector('#panel [data-b]');ok('8 pieces' in pan(),'end: '+pan());sh('ready');ok(('poured' if who=='w' else 'sold') in pan(),'whisky: '+pan());pg.click('#panel [data-b]');pg.wait_for_timeout(400)
    # ---- the seder, with the hands: seder_steps.py, which play_seder.py also uses
    again('seder');pg.click('[data-tbl=seder]');learn();seder(pg,er,sh,who);pg.wait_for_selector('#panel [data-b]');sh('seder_end');pg.click('#panel [data-b]');pg.wait_for_timeout(400)
    # the Omer has its own test, play_omer.py
    ok(pg.evaluate("localStorage.getItem('dawn_save5')")==old,'the morning save changed')
    c.close();return er
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or['m,390,780','w,360,640']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:600]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'c_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
