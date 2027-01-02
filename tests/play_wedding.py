import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
from taps import make
# plays the wedding, from either side: python3 tests/play_wedding.py m,390,780 w,320,568
# As Daniel it leaves halfway and comes back. It makes the mistakes too: the wrong ring, taking it before I've paid, a witness who is family, the wrong finger, leaving the room too soon. Prints ERRORS [] if all is well
er=[]
def run(b,who,w,h):
    t=f'wd_{who}{w}';n=[0];er.clear()
    c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(15000);pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who [data-yr]')
    # a real finger, and not a mouse: on a phone a drag dies if the thing under the finger is drawn again
    cd=c.new_cdp_session(pg);at=[0,0];down=[0]
    def fin(k,x=None,y=None):
        if x is not None:at[:]=[x,y]
        if k=='down':down[0]=1;cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':at[0],'y':at[1]}]})
        elif k=='up':
            if down[0]:cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
            down[0]=0
        elif down[0]:cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':at[0],'y':at[1]}]})
    cap=lambda:pg.inner_text('#cap')+' '+pg.inner_text('#panel')
    def ok(x,k):
        if not x:er.append(k)
    def sh(k,ms=450):
        n[0]+=1;pg.wait_for_timeout(ms);
        ok(not pg.evaluate("[...document.querySelectorAll('#shul image')].some(i=>!i.getAttribute('href').startsWith('blob:'))"),k+': a picture is missing');pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>[...document.querySelectorAll('#panel button,#panel p,#cap')].filter(e=>e.offsetParent&&e.innerText).map(e=>[e.innerText.slice(0,20),e.getBoundingClientRect()]).filter(([,q])=>q.width&&(q.left<-1||q.right>innerWidth+1||q.top<-1||q.bottom>innerHeight-55)).map(q=>q[0])");ok(not r,f'{k} off the screen {r}')
        g=pg.evaluate("()=>{const c=document.querySelector('#cap');return c.innerText&&document.querySelector('#panel').innerHTML?document.querySelector('#panel').getBoundingClientRect().top-c.getBoundingClientRect().bottom:9}");ok(g>=-1,f'{k}: the words overlap {g}')
    # each button is pressed only once
    def v(q,shot=None):
        k=f'#panel [data-v="{q}"]:not([data-hit])';pg.wait_for_selector(k,timeout=25000);pg.wait_for_timeout(120)
        if shot:sh(shot)
        pg.eval_on_selector(k,'e=>e.dataset.hit=1');pg.click(f'#panel [data-v="{q}"]')
    def tp(q,shot=''):T.tap(q,shot)
    def drag(g,to,shot=''):
        # picked up with a finger and carried
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_function("()=>document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(350);C="q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}"
        x0,y0=pg.evaluate(C,f'#shul .tp[data-g="{g}"]');m=pg.evaluate("p=>{const m=document.querySelector('#shul svg').getScreenCTM(),q=new DOMPoint(...p).matrixTransform(m);return[q.x,q.y]}",to)
        fin('down',x0,y0)
        for i in range(1,11):fin('move',x0+(m[0]-x0)*i/10,y0+(m[1]-y0)*i/10);pg.wait_for_timeout(16)
        if shot:sh(shot,60)
        fin('up');pg.wait_for_timeout(280)
    def has(x,k):
        try:pg.wait_for_function("x=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(x)",arg=x,timeout=9000)
        except Exception:er.append(f'{k}: {cap()[:200]}')
    def hb(k=''):
        pg.wait_for_selector('#panel [data-hb]')
        if k:sh(k)
        pg.click('#panel [data-hb]')
    # the evening after is the shared meal, which scrolls its own panels
    def tp2(q):pg.wait_for_selector(f'#shul [data-g="{q}"]');pg.wait_for_timeout(700);pg.dispatch_event(f'#shul [data-g="{q}"]','click');pg.wait_for_timeout(150)
    def pan():return pg.inner_text('#panel')
    def say():
        pg.wait_for_selector('#panel [data-n]');x=pan().split(chr(10))[0];sh('say')
        for _ in range(24):
            q=pg.query_selector('#panel [data-n]')
            if not q:return
            q.dispatch_event('click');pg.wait_for_timeout(180)
    def begin():
        pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=wed]')
    T=make(pg,er,sh);W=who=='w';begin();tp('gate' if W else 'hill','where')
    # the question, and the ring
    if W:tp('box','kneels');v('y','asks');tp('ring','puts_on');pg.wait_for_timeout(900);sh('ring_on',0)
    else:tp('box','box_shut');pg.wait_for_timeout(300);sh('box_open',0);v('r','asks');tp('box')
    tp('bag','phone');pg.wait_for_timeout(600);sh('parents',0)
    if W:
        # seven bunches on the chuppah, then the tallit
        drag('p',(450,520),'bunch')
        for i in range(6):tp('p','flowers' if i==3 else '')
        tp('u','tallit');sh('tallit_in');tp('bag')
    else:
        tp('stone');tp('case');has('Rachel must know','the wrong ring');sh('ring_no');drag('leaf',(695,1110));has('no guessing','the leaf ring');tp('silver');has('Smooth silver','silver');drag('silver',(695,1110),'ring_box')
        tp('box');has('already mine','pay first');sh('pay_first');tp('pay');has('It’s yours','paid');sh('paid');tp('box')
    tp('eyes' if W else 'car','hide');pg.wait_for_timeout(1500);sh('hidden',0);tp('me')
    if W:
        pg.wait_for_selector('#shul [data-g=gran]',state='attached');has('We both fast','the fast');sh('guests');tp('gran');has('lace','Gran');tp('noa');has('left food','Noa');hb('ready')
    else:
        # the ketubah, a line at a time, and the two witnesses
        for k in('day','place','him','her','vow'):tp(k,'ketubah' if k=='him' else '')
        has('honour you','the promise');hb('ketubah_read');tp('dad','witnesses');has('can’t be family','dad');sh('witness_no');tp('bro');has('related','the brother');tp('ezra');sh('witness1');tp('chaz');pg.wait_for_timeout(700);sh('signed',0)
        pg.wait_for_selector('#shul [data-g=door]',state='attached');pg.click('#menu');pg.wait_for_selector('[data-c1=wed]');pg.click('[data-c1=wed]');v('on','resume');has('forefinger','told about the finger');tp('door','door')
    if W:v('tie','groom');tp('him')
    else:tp('her','bride')
    # the veil: as Daniel with a finger
    pg.wait_for_selector('#vlc',state='attached');has('over','the veil');sh('veil0',300)
    if not W:
        r=pg.evaluate("()=>{const r=document.querySelector('#shul [data-g=veil]').getBoundingClientRect();return[r.left+r.width/2,r.top+8]}");fin('move',*r);fin('down',*r)
        for i in range(14):
            fin('move',r[0],r[1]+i*18);pg.wait_for_timeout(16)
            if i==5:sh('veil_half',0)
        fin('up')
    tp('rf' if W else 'df','fathers');has('bless you and keep you','the first bracha');tp('df' if W else 'rf');has('give you peace','the second bracha')
    for i,k in enumerate(('p0','p1','p2','p3')):
        if i==0:drag(k,(205,800),'poles')
        else:
            tp(k)
    tp('go','walk_groom');pg.wait_for_timeout(2300);sh('walking_groom',0);pg.wait_for_timeout(1500);tp('go','walk_bride');pg.wait_for_timeout(2000);sh('walking_bride',0)
    # seven circles
    pg.wait_for_selector('#brw',state='attached',timeout=25000);pg.wait_for_timeout(700)
    if W:
        pg.wait_for_selector('[data-ci]',state='attached');sh('circle0')
        import math
        P=lambda t:pg.evaluate("t=>{const m=document.querySelector('#shul svg').getScreenCTM(),q=new DOMPoint(450+150*Math.cos(t),840+75*Math.sin(t)).matrixTransform(m);return[q.x,q.y]}",t)
        x,y=P(math.pi);fin("move",x,y);fin("down")
        for i in range(1,7*24+30):
            if pg.locator('#lmw .on').count()==7:break
            x,y=P(math.pi+i*math.pi/12);fin("move",x,y);pg.wait_for_timeout(110)
            if i==30:sh('circle_path',0)
        fin("up")
    else:pg.wait_for_timeout(1500);sh('circle0',0);pg.dispatch_event('#brw','click');pg.click('[data-dv="0"]');has('kindness and peace','a tefillah');pg.wait_for_timeout(4200)
    pg.wait_for_function("()=>document.querySelectorAll('#lmw .on').length===7",timeout=70000);sh('circle7',0)
    tp('side','his_right');tp('cup','rabbi_cup')
    for i in range(2):pg.wait_for_selector('[data-am]');sh(f'cup1_{i}');ok(('hagafen','kiddushin')[i] in pan(),'first cup: '+pan());pg.click('[data-am]');pg.wait_for_timeout(200)
    tp('cup','mothers')
    if W:tp('ring','fingers');has('forefinger','the wrong finger');sh('finger');tp('index');tp('index','words')
    else:
        say();pg.wait_for_selector('#rgd image',state='attached');pg.wait_for_timeout(700)
        H=lambda x,y:pg.evaluate("p=>{const m=document.querySelector('#hnw').getScreenCTM(),q=new DOMPoint(p[0],p[1]).matrixTransform(m);return[q.x,q.y]}",[x,y])
        def carry(pts):
            fin("move",*H(*pts[0]));fin("down")
            for a,b in zip(pts,pts[1:]):
                for i in range(1,19):fin("move",*H(a[0]+(b[0]-a[0])*i/18,a[1]+(b[1]-a[1])*i/18));pg.wait_for_timeout(20)
        sh('ring_start',0);carry([(262,268),(170,30)]);fin("up");pg.wait_for_timeout(200);ok('forefinger' in cap(),'the wrong finger: '+cap()[:160]);sh('finger',0)
        carry([(262,268),(66,32)]);pg.wait_for_timeout(150);ok('slide' in cap(),'on the tip: '+cap()[:160]);sh('ring_tip',0);carry([(66,32),(84,152)]);fin("up")
    pg.wait_for_selector('.rdw',state='attached');sh('ring',300)
    tp('e','they_saw');has('I saw it','Ezra');tp('c');has('chazan: “I saw','the chazan');tp('read','reading')
    if W:pg.wait_for_timeout(700);sh('given',0);tp('noa','keep');pg.wait_for_timeout(500);sh('kept',0)
    else:tp('her','give')
    tp('cup')
    for i in range(7):
        if i>1:tp('who',f'next{i}')
        pg.wait_for_selector('[data-am]');sh(f'bracha{i}') if i in(1,2,4) else 0
        pg.click('[data-am]');pg.wait_for_timeout(150)
    tp('cup','fathers_cup')
    if W:tp('him','glass')
    else:tp('glass','glass');say();tp('glass','foot')
    pg.wait_for_selector('#panel [data-v=ok]');v('ok','mazaltov')
    # the room: it can't be left before we eat, nor before the bracha
    tp('door','yichud_in');pg.wait_for_selector('#shul [data-g=pie]',state='attached');tp('door');has('I eat something first','out too soon');tp('sid');has('after we’ve eaten','the siddur too soon');tp('pie','yichud_food');ok('Mezonot' in pan(),'the pies: '+pan()[:60]);say();tp('pie');tp('juice');say();has('I knew','we talk');tp('juice');tp('su');tp('bal');sh('yichud_ate');tp('door');has('a bracha to say','out without a bracha');sh('yichud_no');tp('sid');pg.wait_for_selector('#panel [data-n]');said=''
    while True:
        pg.wait_for_timeout(250);q=pg.query_selector('#panel [data-n]')
        if not q:break
        said+=pan().split(chr(10))[0]+', ';q.dispatch_event('click')
    ok('Hamichyah' in said and 'Nefashot' in said,'the brachot after the food: '+said);has('calling us','the door');tp('door')
    if W:pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok('walked round Daniel seven times' in cap(),'Leah: '+cap());v('ok','leah')
    tp('spin','dance');sh('spin');tp('jump');sh('jump');tp('chair');sh('chair');tp('wave');has('waves back','the wave');sh('wave',0)
    if W:tp('bag','gift');tp('him','gift2');pg.wait_for_timeout(800);sh('gift3',0)
    else:tp('bag','gift');v('ok','gift2')
    v('ok','rabbi');ok('new face' in cap(),'the rule: '+cap());v('ok','newface')
    # the hall. Nobody is tapped by a shortcut: I drag along the table until they are in sight, and then a finger taps them
    def find(k):
        pg.wait_for_selector(f'#shul [data-g="{k}"]',state='attached');pg.wait_for_function("()=>getComputedStyle(document.querySelector('#fade')).opacity<.05");pg.wait_for_timeout(600)
        for _ in range(14):
            r=pg.evaluate("k=>{const r=document.querySelector(`#shul [data-g=${k}]`).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height,c.bottom]}",k)
            if 62<r[0]<w-62 or _>9:break
            d=max(-w*.7,min(w*.7,w/2-r[0]));x0=w/2-d/2;y0=r[4]+60;fin('move',x0,y0);fin('down')
            for i in range(1,9):fin('move',x0+d*i/8,y0);pg.wait_for_timeout(16)
            fin('up');pg.wait_for_timeout(500)
        ok(min(r[2],r[3])>=43,f'{k} too small {r}');ok(r[4]<r[1]<h-80,f'{k} out of sight {r}');return r
    def hand(k,shot=None):
        r=find(k)
        if shot:sh(shot)
        hit=pg.evaluate("([x,y])=>{const t=document.elementFromPoint(x,y)?.closest('.tp');return t?t.dataset.g:''}",r[:2]);ok(hit==k,f'{k} is under {hit or "something else"}')
        fin('move',*r[:2]);fin('down');fin('up');pg.wait_for_timeout(350)
    def seen(t,k):
        pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok(t in cap(),f'{k}: '+cap())
    hand('seat','hall')
    hand('dadd','faces');ok('wasn’t at the wedding' in cap(),'a new guest: '+cap());sh('newface_no');hand('norm');seen('5:25','Norman');v('ok','norman');hand('past','pastries');seen('suitcase','the suitcase');v('ok','dish')
    seen('under a cloud','Norman’s mountain');v('ok','norman_asks');seen('15:4','the Rabbi on the mountain');v('ok','norman_rule');hand('noa');ok('beside the mountain' in cap(),'Noa and the mountain: '+cap());hand('norm');seen('where to stand','Norman');v('ok','norman_yes')
    tp('cup');pg.wait_for_selector('#panel [data-h=R]')
    for x in 'RRLL':pg.click(f'#panel [data-h={x}]');pg.wait_for_timeout(2900)
    say();pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]');pg.wait_for_timeout(1800);tp('bread');say();tp('bread');sh('supper');tp('soup')
    # round the tables: all of them as Daniel, two as Rachel, and then my seat
    G='rb noa ezra mumr dadr mumd dadd bro leah gran chaz bow teal f1 f6 f5'.split()
    for i,k in enumerate(G if not W else G[:1]+['f6']):
        hand(k,'round' if not i else None);pg.wait_for_timeout(250);ok(': “' in cap(),k+' said nothing');sh('visit_'+k,120);(pg.click('#panel [data-v=ok]') if pg.query_selector('#panel [data-v=ok]') else None);pg.wait_for_timeout(300)
    pg.wait_for_timeout(300);(pg.click('#panel [data-v=seat]') if pg.query_selector('#panel [data-v=seat]') else None)
    tp('chick');hand('leah');ok('ten men' in cap(),'a woman: '+cap());sh('count_no');hand('f6');ok('bar mitzvah' in cap(),'the boy: '+cap())
    men='groom norm rb dadd ezra dadr bro chaz moust old'.split() if W else 'f4 f5 teal bow ezra norm f1 old moust bro'.split()
    for i,k in enumerate(men):
        hand(k);ok(('Ten words' if i==9 else ' …' if i else 'Hoshia') in cap(),f'the count {i}: '+cap())
        if i==4:sh('count5')
    seen('Ten words','the count');v('ok','count10');seen('mayim','the water');v('ok','mayim')
    seen('nevarech','zimun');v('ok','zimun');say();seen('Devai haser','devai');v('ok','devai');seen('benei Aharon','devai 2');v('ok');seen('Eloheinu shehasimchah vim’ono','the wedding zimun');v('ok','zimun_wed');pg.wait_for_selector('#panel [data-n]');ok('shehasimchah' in pan() and 'uvetuvo' in pan(),'the answer: '+pan());sh('zimun_answer');say()
    seen('doesn’t drink','two cups');v('ok','cups');seen('second cup','the second cup');v('ok','second')
    N={'norm':'Uncle Norman','ezra':'Ezra','dadd':'Daniel’s dad' if W else 'My dad','dadr':'My dad' if W else 'Rachel’s dad','chaz':'The chazan','bow':'Grandpa'}
    END=['lichvodo','yotzer','yotzer','Tzion bevaneha','chatan vechalah','hechatan im hakalah','hagafen']
    for i,k in enumerate(['dadr','norm','chaz','ezra','bow','dadd','rb']):
        if i==3 and not W:pg.click('#menu');pg.wait_for_selector('[data-c1=wed]');pg.click('[data-c1=wed]');v('on','resume7');pg.wait_for_timeout(2500)   # I leave after three brachot, and come back to the fourth
        if i<6:hand(k,f'who{i}' if i in(0,3) else None)
        v('ok',f'up{i}');pg.wait_for_selector('.sv7');ok(f'{i+1} of 7' in pan() and N.get(k,'The Rabbi') in pan(),'sheva: '+pan());sh(f'sheva{i}');j=0
        while pg.query_selector('#panel [data-nx]'):
            pg.click('#panel [data-nx]');pg.wait_for_timeout(200);j+=1
            if i==5:sh(f'sheva5_{j}')
        ok(END[i] in pan(),'sheva words: '+pan());pg.click('[data-am]');pg.wait_for_timeout(250)
    pg.wait_for_selector('#shul [data-g=ben]');ok('I mix the wine' in cap(),'the two cups: '+cap());sh('mix0');tp('ben');pg.wait_for_timeout(700);sh('mix1',0);pg.wait_for_function("()=>/back again/.test(document.querySelector('#cap').innerText)");tp('ben');pg.wait_for_timeout(300);ok('poured from that one' in cap(),'the same cup twice: '+cap());sh('mix_no');tp('shv');pg.wait_for_function("()=>/The Rabbi drinks first/.test(document.querySelector('#cap').innerText)",timeout=15000)
    pg.wait_for_function("()=>/he cup comes (to me|down to us)/.test(document.querySelector('#cap').innerText)",timeout=15000);pg.wait_for_timeout(500);sh('pass_cup');tp('bride' if who=='m' else 'groom')
    v('ok','lchaim');pg.wait_for_selector('#shul [data-g=mt]',state='attached');pg.wait_for_timeout(600);sh('cloud');tp('mt');ok('under the cloud' in cap(),'the cloud: '+cap());sh('cloud_no')
    pg.wait_for_function("()=>/has lifted/.test(document.querySelector('#cap').innerText)",timeout=15000);sh('clear');tp('mt');pg.wait_for_selector('[data-am]');ok('vereshit' in pan(),'the mountain: '+pan());sh('mountain');pg.click('[data-am]');v('ok','norman_home')
    pg.wait_for_selector('#panel [data-b]');sh('end');pg.click('#panel [data-b]');pg.wait_for_selector('#who [data-yr]');c.close();return er
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')[:3]
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E+=er;E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'wd_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
