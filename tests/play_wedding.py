import sys,os
from playwright.sync_api import sync_playwright
# plays the wedding, from either side: python3 tests/play_wedding.py m,390,780 w,320,568
# As Daniel it leaves halfway and comes back. Prints ERRORS [] if all is well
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
    def tp(q):pg.wait_for_selector(f'#shul [data-g="{q}"]');pg.wait_for_timeout(700);pg.dispatch_event(f'#shul [data-g="{q}"]','click');pg.wait_for_timeout(150)
    def pan():return pg.inner_text('#panel')
    def say():
        pg.wait_for_selector('#panel [data-n]');sh('say')
        for _ in range(24):
            q=pg.query_selector('#panel [data-n]')
            if not q:return
            q.dispatch_event('click');pg.wait_for_timeout(180)
    def begin():
        pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=wed]')
    W=who=='w';begin();v('gate' if W else 'hill','where')
    v('noa' if W else 'r','ask');v('ok','yes')
    if W:v('p','flowers');v('ok');v('u','tallit');v('ok')
    else:
        tp('stone');v('take','stone');tp('plain');sh('plain');v('take');v('silver');v('late');pg.wait_for_timeout(200);ok('already mine' in cap(),'pay first: '+cap());v('now')
    v('eyes' if W else 'car','hide');v('ok','hidden')
    if W:pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok('fasting' in cap(),'the fast: '+cap());v('ok','fast');pg.wait_for_selector('#shul [data-g=gran]');sh('guests');tp('gran');v('ok');ok(pg.locator('#shul [data-g=gran]').count()==0,'Gran twice');tp('noa');v('ok','noa');v('tie','groom');v('ok')
    else:
        v('ok','ketubah');ok('fasting' in cap(),'the fast: '+cap());v('ok','fast');tp('dad');pg.wait_for_timeout(200);ok('be family' in cap(),'dad: '+cap());sh('witness_no');tp('bro');ok('related' in cap(),'brother: '+cap());tp('ezra');sh('witness1');tp('chaz');v('ok','signed')
        pg.wait_for_timeout(300);pg.click('#menu');pg.wait_for_selector('[data-c1=wed]');pg.click('[data-c1=wed]');v('on','resume');v('ok','bride')
    # the veil: as Daniel with a finger
    pg.wait_for_selector('#vlc',state='attached');see='#panel [data-v=v]';pg.wait_for_selector(see);sh('veil0')
    if W:pg.click(see)
    else:
        x=w/2;y=h*.3;fin("move",x,y);fin("down")
        for i in range(12):fin("move",x,y+i*18);pg.wait_for_timeout(16)
        fin("up")
    v('ok','veil1');v('ok','walk0');pg.wait_for_timeout(1500);sh('walk1',0);v('ok','walk2')
    # seven circles
    pg.wait_for_selector('#brw',state='attached',timeout=20000)
    if W:
        pg.wait_for_selector('[data-ci]');sh('circle0')
        import math
        P=lambda t:pg.evaluate("t=>{const m=document.querySelector('#shul svg').getScreenCTM(),q=new DOMPoint(450+150*Math.cos(t),840+75*Math.sin(t)).matrixTransform(m);return[q.x,q.y]}",t)
        x,y=P(math.pi);fin("move",x,y);fin("down")
        for i in range(1,7*24+8):
            if pg.query_selector('#panel [data-v=ok]'):break
            x,y=P(math.pi+i*math.pi/12);fin("move",x,y);pg.wait_for_timeout(110)
            if i==30:sh('circle_path',0)
        fin("up")
    else:pg.wait_for_selector('[data-sm]');pg.click('[data-sm]');pg.wait_for_timeout(4200)
    sh('circle1',0);pg.wait_for_selector('#panel [data-v=ok]',timeout=70000);ok(pg.locator('#lmw .on').count()==7,'seven bunches of flowers');v('ok','together')
    for i in range(2):pg.wait_for_selector('[data-am]');sh(f'cup1_{i}');ok(('hagafen','kiddushin')[i] in pan(),'first cup: '+pan());pg.click('[data-am]');pg.wait_for_timeout(200)
    v('ok','sip')
    if W:tp('ring');ok('forefinger' in cap(),'the wrong finger: '+cap());sh('finger');tp('index');v('ok','words')
    else:
        say();pg.wait_for_selector('#rgd image',state='attached');pg.wait_for_timeout(700)
        H=lambda x,y:pg.evaluate("p=>{const m=document.querySelector('#hnw').getScreenCTM(),q=new DOMPoint(p[0],p[1]).matrixTransform(m);return[q.x,q.y]}",[x,y])
        def drag(pts):
            fin("move",*H(*pts[0]));fin("down")
            for a,b in zip(pts,pts[1:]):
                for i in range(1,19):fin("move",*H(a[0]+(b[0]-a[0])*i/18,a[1]+(b[1]-a[1])*i/18));pg.wait_for_timeout(20)
        sh('ring_start',0);drag([(262,268),(170,30)]);fin("up");pg.wait_for_timeout(200);ok('forefinger' in pan(),'the wrong finger: '+pan()[:160]);sh('finger',0)
        drag([(262,268),(66,32)]);pg.wait_for_timeout(150);ok('slide' in pan(),'on the tip: '+pan()[:160]);sh('ring_tip',0);drag([(66,32),(84,152)]);fin("up")
    pg.wait_for_selector('.rdw',state='attached');v('ok','ring')
    if W:v('take','reading');pg.wait_for_timeout(900);v('noa','ketubah');v('ok')
    else:v('ok','give');sh('given',0)
    v('ok')
    for i in range(7):
        pg.wait_for_selector('[data-am]')
        if i in(0,6):sh(f'bracha{i}')
        pg.click('[data-am]');pg.wait_for_timeout(150)
    v('ok','cup')
    if W:v('ok','remember')
    else:say()
    v('ok','stamp');v('ok','mazaltov');pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok('witnesses' in cap(),'yichud: '+cap());v('ok','yichud_in');pg.wait_for_selector('#shul [data-g=rusk]');sh('yichud_food');tp('rusk');say();ok(pg.locator('#shul [data-g=rusk]').count()==0,'the rusk is still there');sh('yichud_ate');tp('juice');say();ok('I knew' in cap(),'yichud: '+cap());v('ok','quiet')
    pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok('Al Hamichyah for the rusk, and Borei Nefashot for the juice' in cap(),'after the food: '+cap());v('ok','yichud_after');said=''
    while True:
        pg.wait_for_selector('#panel [data-n],#panel [data-v=spin],#panel [data-v=ok]:not([data-hit])')
        if not pg.query_selector('#panel [data-n]'):break
        x=pan().split(chr(10))[0]
        if x not in said:said+=x+', ';sh('yichud_bracha')
        q=pg.query_selector('#panel [data-n]');q and q.dispatch_event('click');pg.wait_for_timeout(200)
    if W:ok('walked round Daniel seven times' in cap(),'Leah: '+cap());v('ok','leah')
    ok('Al Hamichyah' in said and 'Borei Nefashot' in said,'the brachot after the food: '+said)
    v('spin','dance');v('chair','spin');v('jump','chair');v('ok','jump')
    v('ok','gift');v('ok','rabbi');ok('new face' in cap(),'the rule: '+cap());v('ok','newface');tp('ez');pg.wait_for_timeout(200);ok('wasn’t at the wedding' in cap(),'a new guest: '+cap());sh('newface_no');tp('un')
    tp('cup');pg.wait_for_selector('#panel [data-h=R]')
    for x in 'RRLL':pg.click(f'#panel [data-h={x}]');pg.wait_for_timeout(2900)
    say();pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]');pg.wait_for_timeout(1800);tp('bread');say();tp('bread');sh('supper');tp('soup');pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok('suitcase' in cap(),'Norman: '+cap());v('ok','norman');tp('chick');v('ok','mayim');v('ok','zimun');say();pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok('Ezra: “Devai haser' in cap() and 'דְּוַי הָסֵר' in cap(),'devai haser: '+cap());v('ok','devai_haser');pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok('Eloheinu shehasimchah vim’ono' in cap(),'the wedding zimun: '+cap());v('ok','zimun_wed');pg.wait_for_selector('#panel [data-n]');ok('shehasimchah' in pan() and 'uvetuvo' in pan(),'the answer: '+pan());sh('zimun_answer');say()
    pg.wait_for_selector('#panel [data-v=ok]:not([data-hit])');ok('sheva brachot' in cap(),'after bentshing: '+cap());v('ok','cup7')
    for i in range(7):
        tp(('un','ez','bro')[i%3]);pg.wait_for_selector('[data-am]');ok(f'{i+1} of 7' in pan() and ('Uncle Norman','Ezra','Rachel’s brother')[i%3] in pan(),'sheva: '+pan())
        if i in(0,6):sh(f'sheva{i}');ok(('lichvodo','hagafen')[i//6] in pan(),'sheva words: '+pan())
        pg.click('[data-am]');pg.wait_for_timeout(200)
    v('ok','lchaim');pg.wait_for_selector('#panel [data-b]');sh('end');pg.click('#panel [data-b]');pg.wait_for_selector('#who [data-yr]');c.close();return er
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
