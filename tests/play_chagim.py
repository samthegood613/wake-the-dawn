import sys,os
from playwright.sync_api import sync_playwright
# plays the chagim: Chanukah on the first, third and eighth nights, Purim, the night before Pesach, the seder and the Omer.
# python3 tests/play_chagim.py m,390,780 w,360,640
def run(b,who,w,h):# the puppet show has its own test, play_television.py
    t=f'c_{who}{w}';er=[];n=[0]
    c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(9000);pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_selector('#who [data-w]')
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
        for _ in range(9):
            q=pg.query_selector('#panel [data-n]')
            if not q:return
            q.dispatch_event('click');pg.wait_for_timeout(180)
    def learn():
        for i in range(3):pg.wait_for_selector('.page');sh('learn') if i==1 else 0;pg.click('#panel [data-n]');pg.wait_for_timeout(200)
    old=pg.evaluate("localStorage.getItem('dawn_save5')")
    # from the first day there are two doors: a story for each of them, and every chapter
    ok(not pg.query_selector('[data-go]'),'carry on before anything has begun');sh('first')
    r=pg.evaluate("()=>{const a=document.querySelector('[data-yr]').getBoundingClientRect(),h=document.querySelector('#title h1');return[a.bottom,innerHeight,h.scrollWidth-h.clientWidth]}");ok(r[0]<=r[1]-20 and r[2]<=0,f'the opening page does not fit {r}')
    pg.click('[data-yr]');sh('daily');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');sh('chagim')
    ok(pg.eval_on_selector_all('[data-y]','b=>b.map(q=>q.dataset.y).join()')=='rosh,kip,chan,purim,cham,seder,omer,shav','not in the order of the year')
    # ---- Chanukah
    pg.click('[data-y=chan]');learn();sh('which')
    def night(k,shots=False):
        s=sh if shots else (lambda _:0)
        for a,q in(('shelf','miracle'),('tab','street'),('door','window')):g(a);pg.wait_for_timeout(250);ok(q in cap(),f'{a}: {cap()}')
        s('where');g('win');pg.wait_for_timeout(300)
        if k<8:g(8);pg.wait_for_timeout(200);ok('far right' in cap(),'first place: '+cap())
        for i in range(1,k+1):g(i);pg.wait_for_timeout(120)
        pg.wait_for_timeout(300);r=pg.evaluate("()=>{const s=document.querySelector('#shul svg').getScreenCTM();return[206,774].map(x=>new DOMPoint(x-80,1000).matrixTransform(s).x)}");ok(w>h or(r[0]>0 and r[1]+18<w),f'menorah off the screen {r}');s('placed');g('s');v('ok');v('l');pg.wait_for_timeout(200);ok('brachot first' in cap(),'light first: '+cap());v('b');v('2' if k==1 else '3');pg.wait_for_timeout(200);ok('first night' in cap(),'how many: '+cap());v('3' if k==1 else '2')
        pg.wait_for_selector('#panel [data-n]');ok(pg.locator('#panel h2').inner_text().endswith('of 3' if k==1 else 'of 2'),'pages');say('brachot' if shots else '')
        if k>1:g(1);pg.wait_for_timeout(200);ok('new one first' in cap(),'oldest first: '+cap());s('first')
        g(k);v('ok');say('neirot' if shots else '')
        for i in range(k-1,0,-1):g(i);pg.wait_for_timeout(120)
        s('lit')
        if k>1:v('ok')
        v('r');pg.wait_for_timeout(200);ok('only for looking' in cap(),'read: '+cap());v('k');v('d');pg.click('#panel [data-s]');s('spin');pg.wait_for_timeout(3700);ok('stands for' in pan(),'dreidel');ok(pg.evaluate("()=>{const c=document.querySelector('.drd').getBoundingClientRect();return[...document.querySelectorAll('.d3s')].filter(e=>e.innerText.trim()&&!document.querySelector('#wt b').innerText.startsWith('?')).length}")==4,'four sides');s('dreidel');pg.click('#panel [data-x]');v('m');say('maoz' if shots else '');v('x');s('look');v('ok');pg.wait_for_selector('#panel [data-b]');s('end')
    pg.click('.nights [data-n="1"]');v('no');night(1);pg.click('#panel [data-a]');pg.wait_for_timeout(400);ok('second' in cap() or 'nightfall' in cap(),'next night: '+cap());pg.click('#menu');pg.wait_for_timeout(500)
    def fits():
        r=pg.evaluate("()=>{const b=document.querySelector('#who [data-bk]').getBoundingClientRect();return[b.top,b.bottom,innerHeight]}");ok(r[1]<=r[2]-20 or w>h,f'the menu runs off the screen {r}')
    def again(k):
        if pg.query_selector('[data-yr]'):pg.click('[data-yr]')
        fits();pg.click(f'[data-y={k}]')
    again('chan');pg.wait_for_selector('.nights');ok(not pg.query_selector('.page'),'learns twice');ok('alt' not in pg.get_attribute('.nights [data-n="2"]','class'),'next night not offered');pg.click('.nights [data-n="3"]');night(3,True);pg.click('#panel [data-b]');pg.wait_for_timeout(500)
    again('chan');pg.click('.nights [data-n="8"]');night(8);sh('eighth');pg.click('#panel [data-b]');pg.wait_for_timeout(500)
    # ---- Purim
    again('purim');learn();v('no');v('ok');v('ok');sh('megillah');ok('Lavery' in pan() and not pg.query_selector('[data-sl]'),'the reader: '+pan())
    def read(ls,early=False):
        for k,hs in enumerate(ls):
            pg.wait_for_selector('#panel .grg',state='visible');
            if early and k==0:pg.wait_for_timeout(300);pg.click('#panel .grg',force=True);pg.wait_for_timeout(150);ok('Not yet' in cap(),'early: '+cap())
            for j in range(hs):
                pg.wait_for_selector('#panel .grg.now',timeout=15000)
                if j==0 and k==1 and early:pg.wait_for_timeout(2800);ok('Haman’s name' in cap(),'no nudge: '+cap());sh('haman')
                pg.click('#panel .grg',force=True)
                if j==0 and k==1:pg.wait_for_timeout(200);pg.screenshot(path=f'{t}_shake.png')
            pg.click('#panel [data-n]',timeout=15000)
    read([0,2,1,1,0],True);v('y');pg.wait_for_timeout(200);ok('again by day' in cap(),'once: '+cap());v('n');read([1,0]);sh('what_next');v('meal');pg.wait_for_timeout(200);ok('this afternoon' in cap(),'meal first: '+cap())
    v('food');pg.wait_for_selector('.prc');z=lambda k:pg.click(f'.prc [data-k={k}]');go=lambda:(pg.click('#panel [data-go]'),pg.wait_for_timeout(200));z('ham');go();ok('two kinds' in cap(),'one food: '+cap());z('spud');go();ok('cook' in cap(),'raw: '+cap());z('spud');z('scarf');go();ok('food' in cap(),'scarf: '+cap());z('scarf');z('apple');sh('parcel');go()
    sh('noa');v('ok');sh('noa_glad');v('ok');v('poor');v('one');pg.wait_for_timeout(200);ok('two people' in cap(),'one gift: '+cap());v('wk');v('two');sh('gifts');v('ok');pg.wait_for_timeout(1500);v('ok');sh('table');v('eat');v('wash');say();T=lambda k:(pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached'),pg.wait_for_timeout(200),pg.locator(f'#shul .tp[data-g="{k}"]').dispatch_event('click'));pg.wait_for_selector('.plt');sh('empty_plate');T('chick');T('ham');T('beet');pg.wait_for_timeout(300);ok('beetroot' in pg.get_attribute('.plt','aria-label'),'my plate');T('carrot');pg.wait_for_timeout(300);sh('plate');v('x');v('h');pg.wait_for_timeout(200);ok('our Hallel' in cap(),'hallel: '+cap());v('a');say('hanissim');pg.wait_for_selector('#panel [data-b]');ok('hamantaschen and an apple' in pan() and 'chicken, beetroot and carrots' in pan(),'end: '+pan());sh('purim_end');pg.click('#panel [data-b]');pg.wait_for_timeout(400)
    # ---- the night before Pesach
    again('cham');learn();v('no');sh('sell');v('h');pg.wait_for_timeout(200);ok('own' in cap(),'hide: '+cap());v('p' if who=='w' else 's');pg.wait_for_selector('[data-v=ok]');sh('whisky');v('ok');pg.wait_for_selector('[data-v=candle]');sh('with');v('candle' if who=='w' else 'torch');v('l');v('b');say('biur')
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
    pg.wait_for_selector('[data-v=look]');sh('bathroom')
    if who=='w':v('look');pg.wait_for_selector('#shul #th',state='attached');pg.wait_for_timeout(300);sh('bath_look');ok('nothing here' in cap(),'bath: '+cap());pg.click('#panel [data-nx]')
    else:v('no')
    v('ok');say('chamira');pg.wait_for_timeout(1500);sh('morning');v('l');pg.wait_for_timeout(200);ok('too late' in cap(),'late: '+cap());v('n');v('ok');pg.wait_for_timeout(1050);pg.screenshot(path=f'{t}_burning.png');pg.wait_for_selector('[data-v=ok]');pg.wait_for_timeout(700);sh('fire');v('ok');say();pg.wait_for_selector('#panel [data-b]');ok('8 pieces' in pan(),'end: '+pan());sh('ready');ok(('poured' if who=='w' else 'sold') in pan(),'whisky: '+pan());pg.click('#panel [data-b]');pg.wait_for_timeout(400)
    # ---- the seder. The invitations come first: what I shouldn't send is never sent
    def inv():
        def say1(i,wrong=None):
            pg.wait_for_selector('#panel [data-r]');pg.wait_for_timeout(1700)
            if wrong is not None:
                k=pg.locator('#panel .bub').count();pg.click(f'#panel [data-r="{wrong}"]');pg.wait_for_timeout(250);ok(pg.locator('#panel .bub').count()==k and len(pg.inner_text('#why'))>20,'invitation');sh('invite_no')
            pg.click(f'#panel [data-r="{i}"]')
        say1(0);say1(1,0);say1(1,0);pg.wait_for_timeout(1700);sh('invite');pg.click('#panel [data-r=x]');say1(1,0);say1(0);pg.wait_for_timeout(1700);sh('invite_noa');pg.click('#panel [data-r=x]')
    def hold(k):
        # carry what's in my hand to a place, or pull the matzah apart
        pg.wait_for_selector('#shul #hold');pg.wait_for_timeout(350);a=pg.locator('#shul #hold').bounding_box();x,y=a['x']+a['width']/2,a['y']+a['height']/2
        if k:b1=pg.locator(f'#shul [data-g="{k}"] rect').bounding_box();X,Y=b1['x']+b1['width']/2,b1['y']+b1['height']/2
        else:X,Y=x+15,y
        pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+X)/2,(y+Y)/2,steps=4);pg.mouse.move(X,Y,steps=4)
        if k=='s':sh('carrying')
        pg.mouse.up()
    again('seder');learn();sh('invited');v('ok');inv();sh('seder');v('ok');v('ok');v('u');pg.wait_for_timeout(200);ok('free person' in cap(),'upright: '+cap());v('l');pg.wait_for_timeout(1000);sh('lean');pg.wait_for_timeout(2800);v('ok');v('y');pg.wait_for_timeout(200);ok('Not this time' in cap(),'urchatz: '+cap());v('n')
    hold('c');pg.wait_for_timeout(300);ok('maror' in cap(),'charoset: '+cap());sh('karpas');hold('s');say();v('ok');pg.wait_for_timeout(300);g('1');pg.wait_for_timeout(200);ok('middle' in cap(),'top matzah: '+cap());sh('yachatz');g('2');sh('snap');hold('');v('s');v('b');sh('afikoman');v('ok');v('ok');sh('hungry');v('ok');say('nishtanah');v('c');v('h');v('ok');pg.wait_for_timeout(2800);v('ok');say();v('ok');v('ok');v('u');pg.wait_for_timeout(200);ok('freedom' in cap(),'matzah: '+cap());v('l');pg.wait_for_timeout(2800)
    g('s');pg.wait_for_timeout(300);ok('karpas' in cap(),'maror: '+cap());sh('maror');hold('c');v('m');v('s');say();v('y');pg.wait_for_timeout(200);ok('slavery' in cap(),'maror: '+cap());v('n');v('ok');sh('korech');v('ok');say();pg.wait_for_timeout(2800)
    pg.wait_for_selector('[data-v=ask]');pg.wait_for_timeout(300);g('rice');pg.wait_for_timeout(250);ok('Ashkenazi custom' in cap(),'rice: '+cap());sh('rice');r=pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].map(e=>e.getBoundingClientRect()).concat(document.querySelector('#cap').getBoundingClientRect(),document.querySelector('#panel').getBoundingClientRect()).map(b=>[b.left,b.right,b.top,b.bottom])");d,c0,p0=r[:-2],r[-2],r[-1]
    ok(all(b[0]>-8 and b[1]<w+8 for b in d) or w>h,f'dishes off the side {d}');ok(all((b[2]+b[3])/2>c0[3] and (b[2]+b[3])/2<p0[2] for b in d) or w>h,f'a dish is covered {r}')
    g('fish');pg.wait_for_timeout(250);g('salad');pg.wait_for_timeout(250);ok(pg.locator('[data-v=x]').count()==0 and pg.locator('#shul [data-g=fish]').count()==0,'meal');v('ask');v('ok');sh('ask');v('ok');v('ok');pg.wait_for_timeout(300);g('beans');pg.wait_for_timeout(250);ok('something else' in cap(),'beans: '+cap());sh('meal');v('x');v('ok');pg.wait_for_timeout(2800);v('y');pg.wait_for_timeout(200);ok('taste of the matzah' in cap(),'sweet: '+cap());v('n');v('ok');pg.wait_for_timeout(2800);v('ok');pg.wait_for_timeout(2800);sh('nirtzah');v('ok');sh('nextyear');say();pg.wait_for_selector('#panel [data-b]');sh('seder_end');pg.click('#panel [data-b]');pg.wait_for_timeout(400)
    # ---- the Omer
    again('omer');learn();v('sit');pg.wait_for_timeout(200);ok('stand' in cap(),'sitting: '+cap());sh('omer');v('st');v('c');pg.wait_for_timeout(200);ok('bracha first' in cap(),'count first: '+cap());v('b');say('omer_bracha')
    def cnt(n,br):
        if n>6:
            pg.wait_for_selector('[data-u=w]');pg.wait_for_timeout(400)
            if n==8:
                for _ in range(8):pg.click('[data-u=d]')
                pg.click('[data-ok]');pg.wait_for_timeout(200);ok('another week' in cap(),'eight days: '+cap());sh('weeks')
                for _ in range(8):pg.click('[data-m=d]')
            if n==18:pg.click('[data-u=w]');ok(pg.evaluate("document.activeElement.dataset.u")=='w' and 'missed day 17' in pg.get_attribute('.omg','aria-label'),'focus lost')
            if n==18:pass;pg.click('[data-ok]');pg.wait_for_timeout(200);ok('makes 7' in cap(),'sum: '+cap())
            for _ in range(n//7-(n==18)):pg.click('[data-u=w]')
            for _ in range(n%7):pg.click('[data-u=d]')
            r=pg.evaluate("()=>{const a=document.querySelector('[data-ok]').getBoundingClientRect(),b=document.querySelector('#panel .pscr').getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel').getBoundingClientRect();return[b.bottom-a.bottom,d.top-c.bottom]}");ok(min(r)>=-1,f'night {n} weeks do not fit {r}')
            pg.click('[data-ok]')
        if br:pg.wait_for_timeout(200);ok('bracha for the Omer' in pan(),f'night {n}, no bracha: '+pan()[:40]);say()
        elif n>1:pg.wait_for_timeout(200);ok('I’ve counted' in pan(),f'night {n}: '+pan()[:40])
        pg.wait_for_selector('.omc');sh(f'count{n}');r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel').getBoundingClientRect();return[d.top-c.bottom,innerHeight-d.bottom-60]}");ok(min(r)>=-1,f'count {n} does not fit {r}');pg.click('#panel [data-ct]')
    cnt(1,0);v('ok');cnt(8,1);v('ok');v('b');pg.wait_for_timeout(200);ok('without it' in cap(),'by day: '+cap());v('x');v('n');cnt(9,0);v('ok');v('n');v('y');cnt(10,1);v('ok');v('x');v('b');sh('missed');v('n');cnt(18,0);v('ok');cnt(33,0);pg.wait_for_selector('#panel [data-v=ok]');pg.wait_for_timeout(700);sh('bonfire');v('ok');cnt(49,0);pg.wait_for_selector('#panel [data-b]');sh('omer_end');pg.click('#panel [data-b]');pg.wait_for_timeout(400)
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
