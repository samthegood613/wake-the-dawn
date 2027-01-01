import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays the Omer, a different way each time: python3 tests/play_omer.py m,390,780,miss w,320,568,day m,360,640,together
# miss: I forget a whole day, and am sharp with Josh, then go back and live both again. day: I count by day, and tell Ezra too much. together: I count at supper (Noa's, or Ezra's for Daniel).
# Prints ERRORS [] if all is well
er=[]
def run(b,who,w,h,way):
    t=f'x_{way}_{who}{w}';er.clear();n=[0]
    c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(12000);pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who [data-yr]')
    cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,k):
        if not x:er.append(k)
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(450);pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>[...document.querySelectorAll('#panel button,#panel p:not(.bub),#cap')].filter(e=>e.offsetParent&&e.innerText).map(e=>[e.innerText.slice(0,20),e.getBoundingClientRect()]).filter(([,q])=>q.width&&(q.left<-1||q.right>innerWidth+1||q.top<-1||q.bottom>innerHeight-55)).map(q=>q[0])");ok(not r,f'{k} off the screen {r}')
        g=pg.evaluate("()=>{const c=document.querySelector('#cap');return c.innerText?document.querySelector('#panel').getBoundingClientRect().top-c.getBoundingClientRect().bottom:9}");ok(g>=-1,f'{k}: the words overlap {g}')
    # a button that was pressed is still there while the picture fades, so each one is pressed only once
    def v(q):
        k=f'#panel [data-v="{q}"]:not([data-hit])';pg.wait_for_selector(k,timeout=25000);pg.wait_for_timeout(120);pg.eval_on_selector(k,'e=>e.dataset.hit=1');pg.click(f'#panel [data-v="{q}"]')
    def see(q,k):pg.wait_for_selector(f'#panel [data-v="{q}"]:not([data-hit])',timeout=25000);sh(k)
    def chat(i):
        pg.wait_for_selector('#panel [data-r]');sh('chat');pg.click(f'#panel [data-r="{i}"]');pg.wait_for_selector('#panel [data-r=x]:visible',timeout=9000);pg.wait_for_timeout(300);pg.click('#panel [data-r=x]')
    def has(t):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=6000)
        except Exception:er.append(f'{t}: {cap()} | {pan()}')
    def no(t):
        pg.wait_for_timeout(120);ok(t in cap(),f'wanted {t}: '+cap());ok(pg.evaluate("document.querySelector('#cap').classList.contains('no')"),'no red outline: '+t)
    def snap(k):
        n[0]+=1;pg.wait_for_timeout(450);pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')   # a picture with nothing in the panel: taps.py checks each thing is in sight
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect(),q=d.innerHTML!=='';return[q&&e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,q&&e.height?innerHeight-e.bottom-60:0,document.documentElement.scrollWidth-innerWidth]}");ok(r[0]>=-1 and r[1]>=-1 and r[2]<=0,f'{k} does not fit {r}')
    K=make(pg,er,snap);tap=K.tap
    def hand():
        pg.wait_for_selector('#panel [data-hb]');pg.wait_for_timeout(150);pg.click('#panel [data-hb]')
    # a real drag with a finger's worth of steps
    def drag(g,x,y):
        q=f'#shul .hnd[data-g="{g}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(250);r=pg.eval_on_selector(q,'e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}')
        z=pg.evaluate("([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[p.x,p.y]}",[x,y])
        pg.mouse.move(*r);pg.mouse.down();pg.mouse.move((r[0]+z[0])/2,(r[1]+z[1])/2,steps=5);pg.mouse.move(*z,steps=5);pg.mouse.up();pg.wait_for_timeout(260)
    # my board: the full rows, the days left over, the siddur if there is a bracha, and tonight's card
    def cnt(k,br,wrong='',other=''):
        pg.wait_for_selector('#shul .hnd[data-g=sid]',state='attached',timeout=25000)
        if k>6:
            if wrong:
                tap('sid');no('Each full row is a week')
            for i in range(k//7):tap(f'w{i+1}',f'board{k}' if not i else '')
            if wrong:tap('sid');no('left over are days')
            for i in range(k%7):tap(f'd{i+1}')
            if k==33:ok('Four weeks and five days.' in cap(),'the number: '+cap())
        if other:tap('card' if br else 'sid');no(other)
        snap(f'ready{k}');tap('sid' if br else 'card')
        if br:
            pg.wait_for_selector('#panel .lines');ok('Omer' in pg.inner_text('#panel h2'),f'night {k}: the wrong bracha');K.say()
        tap('count',f'count{k}');pg.wait_for_timeout(300);pass
    def day(k):tap(f'n{k}')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=omer]')
    for i in range(9):   # a small phone has more pages: each quotation has its own
        pg.wait_for_selector('.page');last='ready' in pg.inner_text('#panel [data-n]');pg.click('#panel [data-n]');pg.wait_for_timeout(200)
        if last:break
    miss,byday=way=='miss',way=='day'
    tap('board','first');cnt(1,1,other='The bracha comes first');tap({'miss':'noa','day':'alarm'}.get(way,'card'),'remember')
    tap('phone','eighth');chat(1 if miss else 0 if byday else 2)
    if byday:see('ok','trap');ok('already counted' in cap(),'the trap: '+cap());v('ok')
    else:cnt(8,1,miss)
    chat(0)
    if way=='together':
        # the soup, the count standing up, and then the chicken
        def pause():
            see('ok','between');ok('between the soup and the chicken' in cap(),'the pause: '+cap());v('ok');cnt(9,1);see('ok','fridge');ok('fridge' in cap(),'after the count: '+cap());v('ok')
            pg.wait_for_selector('#shul .tp[data-g=chick]',state='attached',timeout=9000);ok(pg.locator('#shul .tp[data-g=soup]').count()==0,'the soup is back');pg.wait_for_timeout(500);sh('chicken')
        tap('board','choose9');v('ok');K.meal(1,['soup','chick'],shot='supper',mid=pause);see('ok','after_supper');v('ok')
    else:
        tap('door','choose9');v('ok');K.meal(1,['soup','chick'],shot='supper')
        if byday:tap('no','alarm')
        else:see('no','prompt');v('no')
        tap('seat','tired')
        if miss:tap('door','morning');tap('board','missed');cnt(10,0,other='I missed a whole day')
        else:tap('board','morning');cnt(9,0,other='In the day I count');see('ok','by_day');v('ok');tap('board');cnt(10,1,other='haven’t missed any')
    com=way!='day';tap('com' if com else 'sal','two_places')
    if com:
        pg.wait_for_selector('#six6');pg.wait_for_timeout(8500 if miss else 300);ok(cap()=='','words over the ceremony');tap('ok','ceremony');tap('nam' if miss else 'ppl','names');see('ok','read');v('ok')
    else:
        tap('cand','unlit');snap('lit');tap('album','album')
        tap('turn','boy');tap('head','bear');has('dog');tap('bear');has('hiding place');snap('bear2');tap('turn');tap('turn','museum');tap('pass','pass');see('ok','names');v('ok')
    see('ok','other_one');v('ok');tap('phone');chat({'miss':0,'day':1}.get(way,2));tap('board');cnt(18,not miss);tap('phone','ringing')
    pg.wait_for_selector('#panel [data-v=who]');sh('tal')
    if byday:tap('st');see('ok','still')
    else:v('who')
    v('ok');pg.wait_for_selector('#panel [data-n]');sh('three_friends');pg.click('#panel [data-n]')
    tap({'miss':'door','day':'chair'}.get(way,'shelf'),'atz')
    if miss:tap('me','shul');see('ok','sing');ok(('Ezra' if who=='m' else 'Noa') in pan() and '1948' in pan(),'who says 1948: '+pan());v('ok')
    elif byday:v('ok');K.meal(0,[('om_falafel','Shehakol')],shot='falafel');see('ok','sing');v('ok')
    else:tap('close');has('read it first');tap('verse','ramban');has('mitzvah in every generation');tap('close');tap('verse','tehillim');snap('dovi');tap('close')
    chat(0);tap('n3','calendar');no('Pesach');tap('n14');no('Shabbat');tap('n20');no('shining');snap('calendar_help');day(33 if byday else 40)
    has('Dina');day(9);v('ok');has('both communities');day(40);no('one of them');tap('kb');snap('both');day(33 if miss else 47);see('ok','band');v('ok')
    tap('board');cnt(33,not miss);tap('log1','bonfire');snap('sparks');tap('pot1');drag('log2',325,1040)
    if miss:tap('josh');see('sorry','josh');v('nice');v('ok')
    elif byday:tap('josh');see('ok','josh');v('ok')
    else:
        for i in(2,3):tap(f'pot{i}')
        ok('need an hour' in cap(),'the potatoes: '+cap());tap('josh','potatoes');see('true','josh');v('true');v('ok')
    blue=lambda:pg.locator('#shul rect[width="100"][fill="#3d5f96"]').count();pale=lambda:pg.locator('#shul rect[width="100"][fill="#f6e6b0"]').count()
    # the haircut: cut it myself with a finger, or let the hairdresser finish
    see('ok','shaggy');v('ok');see('ok','today');v('ok');see('2','styles');v({'miss':'1','day':'2'}.get(way,'3'))
    if who=='m':see('sc','blade');v('blade');pg.wait_for_timeout(200);v('why');see('sc','verse');v('sc');v('ok')
    pg.wait_for_selector('.hkc',state='attached');sh('mirror')
    if way=='day':v('fin')
    else:
        r=pg.evaluate("()=>{const m=document.querySelector('#shul svg').getScreenCTM();return[m.a,m.e,m.f]}");P=[(q[0]*r[0]+r[1],q[1]*r[0]+r[2]) for q in [(360,330),(330,400),(365,480),(350,560),(330,640),(420,260),(500,270),(580,330),(610,420),(615,500),(600,560),(640,600),(660,650),(560,590),(490,560),(400,290)]]
        pg.mouse.move(*P[0]);pg.mouse.down()
        for i,q in enumerate(P[1:]):
            pg.mouse.move(*q,steps=6)
            if i==6:sh('halfway')
        pg.mouse.up()
    see('ok','movie_star');v('ok')
    tap('board');cnt(49,not miss);pg.wait_for_selector('#shul .hnd[data-g=n49]',state='attached');snap('mine')
    if miss:
        ok(blue()==1 and pale()>30,f'the missed day is not on the board {blue()} {pale()}');day(5);has('Day 5');day(9);chat(0);tap('seat');cnt(9,1);v('ok');K.meal(1,['chick'],shot='kept_plate');see('ok','after_plate');v('ok')
        pg.wait_for_selector('#shul .hnd[data-g=n49]',state='attached');ok(blue()==0 and pale()==0,'the board did not change');snap('changed')
        day(33);tap('josh');v('sorry');see('ok','sorry');v('ok');day(12);tap('sal')
        for z in('cand','album','turn','turn','turn','pass'):tap(z)
        v('ok');v('ok')
    hand();pg.wait_for_selector('#panel [data-b]');sh('end');ok(('talked properly' in pan()),'Josh at the end: '+pan()[:200]);ok('ten people' in pan() if way!='together' else 'whole community' in pan(),'where I was: '+pan()[:200])
    pg.click('#panel [data-b]');pg.wait_for_selector('#who [data-yr]');c.close();return er
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or['m,390,780,miss','w,320,568,day','m,360,640,together']:
        k,w,h,way=a.split(',')
        try:E+=run(b,k,int(w),int(h),way)
        except Exception as x:
            E+=er;E.append(f'{a} stopped: {str(x)[:600]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'x_stop_{way}.png')
    print('ERRORS',E);b.close()
