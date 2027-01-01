import sys,os
from yizkor_steps import yizkor
from taps import make
from playwright.sync_api import sync_playwright
# plays the chagim: Chanukah on the first, third and eighth nights, Purim, the night before Pesach and the seder.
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
        s('room');g('r');pg.wait_for_timeout(200);ok('only for looking' in cap(),'read: '+cap());g('k');s('doughpot')
        for _ in range(4):pg.click('#panel [data-pot]')
        for i in range(4):pg.click(f'#panel [data-b="{i}"]')
        pg.click('#panel [data-go]')
        for i in range(4):pg.click(f'#panel [data-b="{i}"]')
        pg.click('#panel [data-go]');s('doughnuts');ok('Four doughnuts.' in pan(),'doughnuts: '+pan()[:80]);pg.click('#panel [data-go]');pg.wait_for_timeout(200)
        g('d');ok('Mine' in pan() and 'The middle' in pan(),'gelt: '+pan()[:80]);pg.click('#panel [data-s]');s('spin');pg.wait_for_timeout(3700);ok('stands for' in pan(),'dreidel');ok(pg.evaluate("()=>{const c=document.querySelector('.drd').getBoundingClientRect();return[...document.querySelectorAll('.d3s')].filter(e=>e.innerText.trim()&&!document.querySelector('#wt b').innerText.startsWith('?')).length}")==4,'four sides');s('dreidel');pg.click('#panel [data-x]');g('m');say('maoz' if shots else '');v('x');s('look');v('ok');pg.wait_for_selector('#panel [data-b]');s('end')
    pg.click('.nights [data-n="1"]');v('ok');v('go');pg.wait_for_timeout(200);ok('came for Chanukah' in cap(),'leaves without candles: '+cap());g('chan');v('y');g('drei');v('y');v('go');v('no');night(1);pg.click('#panel [data-a]');pg.wait_for_timeout(400);ok('second' in cap() or 'nightfall' in cap(),'next night: '+cap());pg.click('#menu');pg.wait_for_timeout(500)
    def fits():
        r=pg.evaluate("()=>{const b=document.querySelector('#who [data-bk]').getBoundingClientRect();return[b.top,b.bottom,innerHeight]}");ok(r[1]<=r[2]-20 or w>h,f'the menu runs off the screen {r}')
    def again(k):
        if pg.query_selector('[data-yr]'):pg.click('[data-yr]')
        fits();pg.click(f'[data-y={k}]')
    again('chan');pg.wait_for_selector('.nights');ok(not pg.query_selector('.page'),'learns twice');ok('alt' not in pg.get_attribute('.nights [data-n="2"]','class'),'next night not offered');pg.click('.nights [data-n="3"]');night(3,True);pg.click('#panel [data-b]');pg.wait_for_timeout(500)
    again('chan');pg.click('.nights [data-n="8"]');night(8);sh('eighth');pg.click('#panel [data-b]');pg.wait_for_timeout(500)
    # ---- Purim
    again('purim');learn()
    # the night before the Fast of Esther: one of us sets the alarm (too late first), the other sleeps until the usual time
    pg.wait_for_selector('#panel [data-v=ok]',timeout=20000);ok('Fast of Esther' in cap(),'the night before: '+cap());sh('fast_night');v('ok');pg.wait_for_selector('#panel [data-v=yes]');ok('05:37' in cap() and '06:00' in pan(),'the fast: '+cap()+pan());sh('fast_decide')
    if who=='m':
        v('yes');pg.wait_for_selector('#panel [data-set]');set1=lambda:(pg.click('#panel [data-set]'),pg.wait_for_timeout(200));earlier=lambda:(pg.click('#panel [data-al="-15"]'),pg.wait_for_timeout(200))
        set1();ok('too late' in pan(),'06:00 accepted: '+pan());sh('fast_toolate');earlier();set1();ok('too late' in pan(),'05:45 accepted: '+pan());earlier();sh('fast_earlier');set1()
        pg.wait_for_selector('#panel [data-v=put]');ok('05:30' in cap() and '7 minutes' in cap(),'time to eat: '+cap());sh('fast_tray')
        for k in('glass','rusk'):pg.focus(f'#shul [data-thing={k}]');pg.keyboard.press('Enter');pg.wait_for_timeout(200)
        v('ok');v('both');sh('fast_ate');v('ok')
    else:
        v('no');v('ok');pg.wait_for_selector('#panel [data-v=ok]');ok('06:00' in cap() and '05:37' in cap(),'slept: '+cap());sh('fast_slept');v('ok')
    # getting ready at home: one of us does all of it, the other goes straight to shul
    pg.wait_for_selector('[data-v=go]');sh('purim_home');full=who=='m'
    if full:
        v('snack');v('now');pg.wait_for_timeout(200);ok('dark' in cap(),'eats on the fast: '+cap());v('bag');v('crown');pg.wait_for_timeout(200);sh('crown');v('book');sh('my_megillah');v('mine');v('noise');v('pasta');v('tv');v('no');sh('ready')
        ok(pg.locator('#panel [data-v]').count()==1,'something is offered twice')
    v('go');v('ok');v('ok');sh('beside_me');ok(('without a book' in cap()) if full else cap().strip()=='','the book: '+cap());v('ok');sh('megillah');ok('Lavery' in pan() and not pg.query_selector('[data-sl]'),'the reader: '+pan())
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
    read([0,2,1,1,0],True);v('y');pg.wait_for_timeout(200);ok('again by day' in cap(),'once: '+cap());v('n')
    K=make(pg,E,sh)
    if full:pg.wait_for_function("()=>document.querySelector('#cap').innerText.includes('fast is over')");K.snack([('rusk','Mezonot'),('apple','etz')],['Michyah','Nefashot'],'steps')
    read([1,0]);sh('what_next');v('meal');pg.wait_for_timeout(200);ok('this afternoon' in cap(),'meal first: '+cap())
    v('food');pg.wait_for_selector('.prc');z=lambda k:pg.click(f'.prc [data-k={k}]');go=lambda:(pg.click('#panel [data-go]'),pg.wait_for_timeout(200));z('ham');go();ok('two kinds' in cap(),'one food: '+cap());z('spud');go();ok('cook' in cap(),'raw: '+cap());z('spud');z('scarf');go();ok('food' in cap(),'scarf: '+cap());z('scarf');z('apple');sh('parcel');go()
    sh('noa');v('ok');sh('noa_glad');v('ok');v('poor');v('one');pg.wait_for_timeout(200);ok('two people' in cap(),'one gift: '+cap());v('wk');v('two');sh('gifts');v('ok');pg.wait_for_timeout(1500);v('ok');K.tap('chal');pg.wait_for_timeout(300);ok('wash my hands' in cap(),'bread before washing: '+cap());K.tap('cup','table');K.wash('purim_wash');K.tap('chal','purim_challah');K.say('Hamotzi');T=lambda k:(pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached'),pg.wait_for_timeout(200),pg.locator(f'#shul .tp[data-g="{k}"]').dispatch_event('click'));T('wine');D='wine' if who=='m' else 'juice';pg.wait_for_selector('#shul .tp[data-g=juice]',state='attached');sh('wine_or_juice');T(D);pg.wait_for_selector('#panel [data-v]');ok('its own bracha' in cap() and not pg.evaluate("document.querySelector('#cap').classList.contains('no')"),'why Hagafen: '+cap());sh('poured');v('ok');K.say('Hagafen');T('glass');T('glass');pg.wait_for_selector('.plt');sh('empty_plate');T('chick');T('ham');T('beet');pg.wait_for_timeout(300);ok('beetroot' in pg.get_attribute('.plt','aria-label'),'my plate');T('carrot');pg.wait_for_timeout(300);sh('plate');v('x');v('h');pg.wait_for_timeout(200);ok('our Hallel' in cap(),'hallel: '+cap());v('a');x=K.say('Birkat','purim_bentsh');ok('Al Hanissim' in x and 'Mordechai' in x and 'Yerushalayim' in x,'bentshing: '+x);pg.wait_for_selector('#panel [data-b]');ok('hamantaschen and an apple' in pan() and 'chicken, beetroot and carrots' in pan(),'end: '+pan());ok(('a little wine' if who=='m' else 'a little grape juice') in pan(),'what I drank: '+pan());sh('purim_end');pg.click('#panel [data-b]');pg.wait_for_timeout(400)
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
    def am():pg.wait_for_selector('#panel [data-am]');pg.wait_for_timeout(150);pg.click('#panel [data-am]')
    def wash(k):
        # the cup and the water: the left hand first is refused, then right, right, left, left
        pg.wait_for_selector('#panel #pour');pg.click('#panel [data-h=L]');pg.wait_for_timeout(200);ok('right hand' in pg.inner_text('#wt'),'washing: '+pg.inner_text('#wt'));sh(k)
        for x in 'RRLL':pg.click(f'#panel [data-h={x}]');pg.wait_for_timeout(2750)
    again('seder');learn();sh('invited');v('ok');inv();sh('seder');v('ok');ok('this is' in cap(),'introduced: '+cap());v('ok');v('ok');ok('Savri maranan' in cap(),'savri: '+cap());v('ok');ok('hagefen' in say('kiddush'),'kiddush says hagafen');v('u');pg.wait_for_timeout(200);ok('free person' in cap(),'upright: '+cap());v('l');pg.wait_for_timeout(1000);sh('lean');pg.wait_for_timeout(2800);v('ok');v('y');pg.wait_for_timeout(200);ok('Not this time' in cap(),'urchatz: '+cap());v('n');wash('urchatz')
    hold('c');pg.wait_for_timeout(300);ok('maror' in cap(),'charoset: '+cap());sh('karpas');hold('s');say();v('ok');pg.wait_for_timeout(300);g('1');pg.wait_for_timeout(200);ok('middle' in cap(),'top matzah: '+cap());sh('yachatz');g('2');sh('snap');hold('');v('s');v('b');sh('afikoman');v('ok');pg.wait_for_selector('#panel [data-am]');sh('hungry');am();g('w');pg.wait_for_timeout(300);ok(pg.evaluate("()=>!!document.querySelector('#shul circle[fill=\"#7c1f34\"]')"),'the second cup is not full');ok('about dipping' in cap(),'the questions: '+cap());v('ok');say('nishtanah');am()
    for i in range(16):
        pg.wait_for_selector('#panel .page');ok(f'{i+1} of 16' in pan(),f'drop {i+1}: '+pan())
        if i==5:sh('plagues')
        g('w');pg.wait_for_timeout(160)
    pg.wait_for_selector('#shul [data-g=p]',state='attached');ok(pg.locator('#shul #drops ellipse').count()==16,'sixteen drops');sh('gamliel')
    for k,x in(('p','Nobody lifts'),('m','holds up the matzah'),('r','holds up the maror')):g(k);pg.wait_for_selector('#panel [data-am]');ok(x in pan(),f'{k}: '+pan());sh('three_'+k) if k=='p' else 0;am()
    am();v('ok');sh('covered');say('geula');ok('covers the second' in cap() and '16:21' in cap(),'second cup: '+cap());sh('cup2');v('ok');ok('first and the third' in cap(),'their custom: '+cap());v('ok');g('w');pg.wait_for_timeout(2800)
    v('ok');wash('rachtzah');say();pg.click('#panel [data-t]');pg.wait_for_timeout(1700);v('ok');v('ok');say();v('u');pg.wait_for_timeout(200);ok('freedom' in cap(),'matzah: '+cap());v('l');pg.wait_for_timeout(2800)
    g('s');pg.wait_for_timeout(300);ok('karpas' in cap(),'maror: '+cap());sh('maror');hold('c');v('m');v('s');say();v('y');pg.wait_for_timeout(200);ok('slavery' in cap(),'maror: '+cap());v('n');v('ok');sh('korech');hold('s');pg.wait_for_timeout(300);ok('korech goes in the charoset' in cap(),'korech: '+cap());hold('c');pg.wait_for_selector('#panel [data-v=ok]');sh('korech_dipped');v('ok');ok('yechudash' in say('hillel'),'korech words');pg.wait_for_timeout(2800)
    pg.wait_for_selector('[data-v=ask]');pg.wait_for_timeout(300);g('rice');pg.wait_for_timeout(250);ok('Ashkenazi custom' in cap(),'rice: '+cap());sh('rice');r=pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].map(e=>e.getBoundingClientRect()).concat(document.querySelector('#cap').getBoundingClientRect(),document.querySelector('#panel').getBoundingClientRect()).map(b=>[b.left,b.right,b.top,b.bottom])");d,c0,p0=r[:-2],r[-2],r[-1]
    ok(all(b[0]>-8 and b[1]<w+8 for b in d) or w>h,f'dishes off the side {d}');ok(all((b[2]+b[3])/2>c0[3] and (b[2]+b[3])/2<p0[2] for b in d) or w>h,f'a dish is covered {r}')
    g('fish');pg.wait_for_timeout(250);g('salad');pg.wait_for_timeout(250);ok(pg.locator('[data-v=x]').count()==0 and pg.locator('#shul [data-g=fish]').count()==0,'meal');v('ask');v('ok');sh('ask');v('ok');v('ok');pg.wait_for_timeout(300);g('beans');pg.wait_for_timeout(250);ok('something else' in cap(),'beans: '+cap());sh('meal');v('x');pg.wait_for_timeout(300);sh('tzafun');g('af');pg.wait_for_timeout(300);g('pl');pg.wait_for_timeout(2800);v('y');pg.wait_for_timeout(200);ok('taste of the matzah' in cap(),'sweet: '+cap());v('n')
    g('w');pg.wait_for_selector('#panel [data-v=ok]');ok('Hav lan venivrich' in cap() and 'Shamayim' in pan(),'zimun: '+cap());sh('zimun');v('ok');ok('Birshut malka' in cap(),'zimun 2: '+cap());sh('zimun2');v('ok');ok('hagadol chayinu' in say('zimun3'),'the answer');ok('Ya’aleh veYavo' in cap(),'bentshing: '+cap());v('ok');say('bentsh');v('ok');say();g('w');pg.wait_for_timeout(2800)
    g('w');pg.wait_for_timeout(300);sh('door0');g('door');pg.wait_for_selector('#panel [data-am]');sh('door1');am();g('door');pg.wait_for_timeout(900);sh('hallel');v('ok');ok('third covers it' in cap(),'fourth cup: '+cap());v('ok');g('w');pg.wait_for_timeout(2800);say('algefen')
    sh('nirtzah');v('ok');sh('nextyear');say();v('gadya');pg.wait_for_selector('#panel [data-am]');sh('song');am();ok(pg.locator('#panel [data-v=gadya]').count()==0,'the song came back');v('x');yizkor(pg,sh,er,'last day of Pesach');pg.wait_for_selector('#panel [data-b]');sh('seder_end');pg.click('#panel [data-b]');pg.wait_for_timeout(400)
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
