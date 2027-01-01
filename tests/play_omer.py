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
    def say():
        pg.wait_for_selector('#panel [data-n]')
        for _ in range(9):
            q=pg.query_selector('#panel [data-n]')
            if not q:return
            q.dispatch_event('click');pg.wait_for_timeout(180)
    def chat(i):
        pg.wait_for_selector('#panel [data-r]');sh('chat');pg.click(f'#panel [data-r="{i}"]');pg.wait_for_selector('#panel [data-r=x]:visible',timeout=9000);pg.wait_for_timeout(300);pg.click('#panel [data-r=x]')
    def cnt(k,br,wrong=0):
        if k>6:
            pg.wait_for_selector('[data-u=w]');pg.wait_for_timeout(250)
            if wrong:
                want=['Each full row','count the full rows','Seven squares'];pg.click('[data-u=w]');pg.click('[data-u=w]');pg.click('[data-u=w]');pg.click('[data-u=w]')
                for i in range(3):
                    pg.click('[data-ok]');pg.wait_for_timeout(200);ok(want[i] in cap(),f'help {i}: '+cap());ok(pg.locator('.hl6').count()==1,'the rows do not light up');sh(f'help{i}')
                pg.click('[data-ok]')
            else:
                for _ in range(k//7):pg.click('[data-u=w]')
                for _ in range(k%7):pg.click('[data-u=d]')
                pg.click('[data-ok]')
        pg.wait_for_timeout(250);ok(('bracha for the Omer' in pan())==bool(br),f'night {k}: the bracha is wrong: '+pan()[:40])
        if br:say()
        pg.wait_for_selector('.omc');sh(f'count{k}');pg.click('#panel [data-ct]')
    def day(k):pg.wait_for_selector(f'[data-n6="{k}"]');pg.wait_for_timeout(150);pg.click(f'[data-n6="{k}"]');pg.wait_for_timeout(200)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=omer]')
    for i in range(9):   # a small phone has more pages: each quotation has its own
        pg.wait_for_selector('.page');last='ready' in pg.inner_text('#panel [data-n]');pg.click('#panel [data-n]');pg.wait_for_timeout(200)
        if last:break
    miss,byday=way=='miss',way=='day'
    see('ok','first');v('ok');say();cnt(1,0);see('alarm','remember');v({'miss':'noa','day':'alarm'}.get(way,'card'))
    chat(1 if miss else 0 if byday else 2)
    if byday:see('ok','trap');ok('already counted' in cap(),'the trap: '+cap());v('ok')
    else:cnt(8,1,miss)
    chat(0);see('stay','choose9')
    def snap(k):n[0]+=1;pg.wait_for_timeout(450);pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')   # the table with nothing in the panel: taps.py checks each thing is in sight
    K=make(pg,er,snap)
    if way=='together':
        # the soup, the count standing up, and then the chicken
        def pause():
            see('ok','between');ok('between the soup and the chicken' in cap(),'the pause: '+cap());v('ok');cnt(9,1);see('ok','fridge');ok('fridge' in cap(),'after the count: '+cap());v('ok')
            pg.wait_for_selector('#shul .tp[data-g=chick]',state='attached',timeout=9000);ok(pg.locator('#shul .tp[data-g=soup]').count()==0,'the soup is back');pg.wait_for_timeout(500);sh('chicken')
        v('bag');v('ok');K.meal(1,['soup','chick'],shot='supper',mid=pause);see('ok','after_supper');v('ok')
    else:
        v('late');v('ok');K.meal(1,['soup','chick'],shot='supper');see('no','prompt');v('no');see('bed','tired');v('bed');see('later','morning')
        if miss:v('later');see('ok','missed');v('ok');cnt(10,0)
        else:v('day');cnt(9,0);v('ok');v('n');pg.wait_for_timeout(200);ok('haven’t missed' in cap(),'the next night: '+cap());v('y');cnt(10,1)
    com=way!='day';v('com' if com else 'sal')
    if com:
        pg.wait_for_selector('#six6');pg.wait_for_timeout(8500 if miss else 300);sh('ceremony');ok(cap()=='','words over the ceremony');v('ok');v('nam' if miss else 'ppl');v('ok')
    else:see('ok','salon');v('ok');v('ok');see('head','bear');v('head');v('now');see('sit','bear2');v('sit');v('ok')
    v('ok');chat({'miss':0,'day':1}.get(way,2));cnt(18,not miss);see('st','tal');v('st' if byday else 'who');v('ok')
    see('shul','atz');v({'miss':'shul','day':'eat'}.get(way,'learn'));see('ok','atz2');v('ok')
    if way=='day':K.meal(0,[('om_falafel','Shehakol')],shot='falafel');see('ok','sing');v('ok')
    if way!='day':see('ok','atz3');v('ok')
    chat(0);pg.wait_for_selector('.omb');sh('calendar');day(3);ok('Pesach' in cap(),'pesach: '+cap());day(14);ok('Shabbat' in cap(),'shabbat: '+cap());day(20);ok('sad' in cap() and 'shining' in cap(),'sad: '+cap());sh('calendar_help');day(33 if byday else 40)
    day(9);v('ok');day(40);ok('one of them' in cap(),'both: '+cap());pg.click('[data-k6=b]');sh('both');day(33 if miss else 47);see('ok','band');v('ok')
    cnt(33,not miss);see('fire','bonfire');ok(cap()=='','words over the bonfire');v('fire');pg.wait_for_timeout(300);sh('sparks');v('fire');pg.wait_for_timeout(300)
    if miss:v('josh');see('sorry','josh');v('nice');v('ok')
    elif byday:v('josh');see('ok','josh');v('ok')
    else:v('fire');v('josh');see('true','josh');v('true');v('ok')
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
    cnt(49,not miss);pg.wait_for_selector('.lg6');sh('mine')
    if miss:
        ok(pg.locator('.omb .gap').count()==1 and pg.locator('.omb .hf').count()>30,'the missed day is not on the calendar');day(5);day(9);chat(0);v('stay');cnt(9,1);v('ok');K.meal(1,['chick'],shot='kept_plate');see('ok','after_plate');v('ok')
        pg.wait_for_selector('.lg6');ok(pg.locator('.omb .gap').count()==0 and pg.locator('.omb .hf').count()==0,'the calendar did not change');sh('changed')
        day(33);v('fire');v('josh');v('sorry');see('ok','sorry');v('ok');day(12);v('sal');v('ok');v('ok');v('head');v('sit');v('ok');v('ok')
    day(0);pg.wait_for_selector('#panel [data-b]');sh('end');ok(('talked properly' in pan()),'Josh at the end: '+pan()[:200]);ok('ten people' in pan() if way!='together' else 'whole community' in pan(),'where I was: '+pan()[:200])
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
