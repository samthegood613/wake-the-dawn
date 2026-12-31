import sys,os
from playwright.sync_api import sync_playwright
# plays the wedding, from either side: python3 tests/play_wedding.py m,390,780 w,320,568
# As Daniel it leaves halfway and comes back. Prints ERRORS [] if all is well
er=[]
def run(b,who,w,h):
    t=f'wd_{who}{w}';n=[0];er.clear()
    c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(15000);pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_selector('#who [data-yr]')
    cap=lambda:pg.inner_text('#cap')+' '+pg.inner_text('#panel')
    def ok(x,k):
        if not x:er.append(k)
    def sh(k,ms=450):
        n[0]+=1;pg.wait_for_timeout(ms);pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>[...document.querySelectorAll('#panel button,#panel p,#cap')].filter(e=>e.offsetParent&&e.innerText).map(e=>[e.innerText.slice(0,20),e.getBoundingClientRect()]).filter(([,q])=>q.width&&(q.left<-1||q.right>innerWidth+1||q.top<-1||q.bottom>innerHeight-55)).map(q=>q[0])");ok(not r,f'{k} off the screen {r}')
        g=pg.evaluate("()=>{const c=document.querySelector('#cap');return c.innerText&&document.querySelector('#panel').innerHTML?document.querySelector('#panel').getBoundingClientRect().top-c.getBoundingClientRect().bottom:9}");ok(g>=-1,f'{k}: the words overlap {g}')
    # each button is pressed only once
    def v(q,shot=None):
        k=f'#panel [data-v="{q}"]:not([data-hit])';pg.wait_for_selector(k,timeout=25000);pg.wait_for_timeout(120)
        if shot:sh(shot)
        pg.eval_on_selector(k,'e=>e.dataset.hit=1');pg.click(f'#panel [data-v="{q}"]')
    def tp(q):pg.wait_for_selector(f'#shul [data-g="{q}"]');pg.wait_for_timeout(700);pg.dispatch_event(f'#shul [data-g="{q}"]','click');pg.wait_for_timeout(150)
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
    if W:v('p','flowers');v('ok')
    else:
        tp('stone');v('take','stone');tp('plain');sh('plain');v('take');v('late');pg.wait_for_timeout(200);ok('already mine' in cap(),'pay first: '+cap());v('now')
    v('eyes' if W else 'car','hide');v('ok','hidden')
    if W:v('gran','guests');v('ok');v('noa');v('ok','noa');v('tie','groom');v('ok')
    else:
        v('ok','ketubah');pg.click('[data-wt=dad]');pg.wait_for_timeout(200);ok('be family' in cap(),'dad: '+cap());pg.click('[data-wt=ezra]');pg.click('[data-wt=chaz]');v('ok','signed')
        pg.wait_for_timeout(300);pg.click('#menu');pg.wait_for_selector('[data-c1=wed]');pg.click('[data-c1=wed]');v('on','resume');v('ok','bride')
    # the veil: as Daniel with a finger
    pg.wait_for_selector('#vlc',state='attached');see='#panel [data-v=v]';pg.wait_for_selector(see);sh('veil0')
    if W:pg.click(see)
    else:
        x=w/2;y=h*.3;pg.mouse.move(x,y);pg.mouse.down()
        for i in range(12):pg.mouse.move(x,y+i*18);pg.wait_for_timeout(16)
        pg.mouse.up()
    v('ok','veil1');v('ok','walk0');pg.wait_for_timeout(1500);sh('walk1',0);v('ok','walk2')
    # seven circles
    pg.wait_for_selector('#brw',state='attached',timeout=20000)
    if W:
        pg.wait_for_selector('[data-ci]');sh('circle0')
        for _ in range(24):
            q=pg.query_selector('#panel [data-ci]')
            if not q:break
            q.dispatch_event('click');pg.wait_for_timeout(1250)
    else:pg.wait_for_selector('[data-sm]');pg.click('[data-sm]');pg.wait_for_timeout(4200)
    sh('circle1',0);pg.wait_for_selector('#panel [data-v=ok]',timeout=30000);ok(pg.locator('#lmw .on').count()==7,'seven lights');v('ok','together')
    tp('ring');ok('forefinger' in cap(),'the wrong finger: '+cap());sh('finger');tp('index')
    if W:v('ok','words')
    else:say()
    pg.wait_for_selector('.rdw',state='attached');v('ok','ring')
    if W:v('noa','ketubah');v('ok')
    else:v('ok','give')
    v('ok')
    for i in range(7):
        pg.wait_for_selector('[data-am]')
        if i in(0,6):sh(f'bracha{i}')
        pg.click('[data-am]');pg.wait_for_timeout(150)
    v('ok','cup')
    if W:v('ok','remember')
    else:say()
    v('ok','stamp');v('ok','mazaltov');v('talk','yichud');v('ok','quiet')
    v('spin','dance');v('chair','spin');v('jump','chair');v('ok','jump')
    v('ez','home');pg.wait_for_timeout(200);ok('wasn’t at the wedding' in cap(),'a new guest: '+cap());v('un');pg.wait_for_selector('#panel [data-b]');sh('end');pg.click('#panel [data-b]');pg.wait_for_selector('#who [data-yr]');c.close();return er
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
