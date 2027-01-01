import sys,os
from playwright.sync_api import sync_playwright
# a free afternoon: python3 tests/play_wander.py m,390,780 w,320,568
# out of the door, the Judaica shop, shul, the mikveh and home, and then the new book on my shelf. Prints ERRORS [] if all is well
er=[]
def run(b,who,w,h):
    t=f'wa_{who}{w}';n=[0];c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(15000);pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-wan]')
    cap=lambda:pg.inner_text('#cap')
    def ok(x,k):
        if not x:er.append(f'{t} {k}')
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(500);pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>[...document.querySelectorAll('#panel button,#panel p,#cap,#title.on button')].filter(e=>e.offsetParent&&e.innerText).map(e=>[e.innerText.slice(0,20),e.getBoundingClientRect()]).filter(([,q])=>q.width&&(q.left<-1||q.right>innerWidth+1||q.top<-1||q.bottom>innerHeight+1)).map(q=>q[0])");ok(not r,f'{k}: does not fit {r}')
    def v(q):
        k=f'#panel [data-v="{q}"]:not([data-hit])';pg.wait_for_selector(k,timeout=25000);pg.wait_for_timeout(130);pg.eval_on_selector(k,'e=>e.dataset.hit=1');pg.click(f'#panel [data-v="{q}"]')
    def see(q,k):pg.wait_for_selector(f'#panel [data-v="{q}"]:not([data-hit])',timeout=25000);sh(k)
    def say():
        pg.wait_for_selector('#panel [data-n]')
        for _ in range(12):
            q=pg.query_selector('#panel [data-n]')
            if not q:return
            q.dispatch_event('click');pg.wait_for_timeout(180)
    def shop(q,k):pg.wait_for_selector(f'#shul .tp[data-g={q}]',state='attached');pg.wait_for_timeout(400);sh(k);big()
    def big():
        for g,a,c,x,y in pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].map(e=>{const b=e.getBoundingClientRect();return[e.dataset.g,b.width,b.height,b.left+b.width/2,b.top+b.height/2]})"):
            if a<44 or c<44 or x<0 or x>w or y<60 or y>h-80:er.append(f'{t} {g} is {a:.0f} by {c:.0f} at {x:.0f},{y:.0f}')
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(300);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    door=lambda:(pg.wait_for_timeout(900),pg.locator('#hot [aria-label="Front door"]').first.dispatch_event('click'))
    sh('opening');story=pg.evaluate("()=>JSON.stringify(Object.entries(localStorage).filter(([k])=>!k.startsWith('dawn_p_')&&!k.startsWith('dawn_mzsaid_')))")
    pg.click('[data-wan]');sh('whose');pg.click(f'[data-ww={who}]');pg.wait_for_function("document.querySelector('#cap').innerText.includes('free afternoon')");sh('home');door()
    see('home','map');ok(not pg.query_selector('#shul .tp[data-g=mik] circle'),'the mikveh is offered with nothing to dip');ok(pg.locator('#shul .sign').count()==4 and pg.locator('#shul .sign.dim').count()==1,'the signs');
    # Daniel may go by bicycle: I tap its picture, and it stands on the map at once. Rachel has her car
    ok(pg.locator('#panel [data-rd]').count()==(2 if who=='m' else 0),'the bicycle and the car')
    if who=='m':
        n0=pg.evaluate("()=>document.querySelector('#tcar image').getAttribute('height')")
        ok(pg.get_attribute('#panel [data-rd=car]','aria-pressed')=='true','starts by car')
        r=pg.evaluate("()=>[...document.querySelectorAll('#panel [data-rd]')].map(e=>{const b=e.getBoundingClientRect();return Math.min(b.width,b.height)})");ok(min(r)>=44,f'small tiles {r}')
        pg.click('#panel [data-rd=bike]');pg.wait_for_timeout(200);ok(pg.get_attribute('#panel [data-rd=bike]','aria-pressed')=='true','bicycle not chosen');ok(pg.evaluate("()=>document.querySelector('#tcar image').getAttribute('height')")!=n0,'still the car on the map');sh('bicycle')
    tap('mik');ok('nothing to take' in cap(),'the dim mikveh: '+cap());sh('not_now');tap('shops');pg.wait_for_timeout(900);sh('driving');pg.wait_for_selector('#shul .tp[data-g=jud]',state='attached');sh('which_shop');big();ok(pg.locator('#panel .btn').count()==0,'a list of shops');tap('jud')
    see('go','judaica');tap('cup');shop('bell','cup');tap('bell');sh('mikveh_first');ok('mikveh' in cap(),'the cup: '+cap());tap('bag')
    tap('hav');see('n','havdalah');big();tap('one');ok('single wick' in cap(),'one wick: '+cap());sh('one_wick');tap('blue');ok('blue one is wrapped' in cap(),'the candle: '+cap());tap('bes');see('n','spices');big();tap('wood');pg.wait_for_selector('#shul .tp[data-g=clove]',state='attached');pg.wait_for_timeout(400);sh('bowls');big();tap('clove')
    tap('teh');shop('bag','tehillim');tap('bag');tap('sid');see('gran','siddur');v('gran');tap('drei');shop('item','dreidel');tap('item');sh('spun');ok('great miracle' in cap(),'the dreidel: '+cap());tap('shelf');see('go','all');v('go')
    see('home','where_next')
    if who=='m':
        ok('Ride home' in pg.inner_text('#panel'),'by bicycle: '+pg.inner_text('#panel'));pg.click('#panel [data-rd=car]');ok('Drive home' in pg.inner_text('#panel'),'by car again');pg.click('#panel [data-rd=bike]')
    tap('shul');pg.wait_for_selector('#shul .tp[data-g=sid]',state='attached',timeout=25000);sh('shul');tap('sid');see('ok','my_siddur');ok('Gran' in cap(),'the cover: '+cap());v('ok');tap('turn');tap('out')
    tap('mik');see('br','mikveh');big();tap('dip');pg.wait_for_timeout(250);ok('price' in cap(),'dips with the price on: '+cap());tap('lab');sh('no_price');ok(pg.locator('#shul [data-g=lab]').count()==0,'the label is still on');tap('dip');pg.wait_for_timeout(250);ok('bracha' in cap(),'dips without the bracha: '+cap());v('br');say();tap('dip');sh('dipping');see('ok','ready');v('ok')
    see('home','last');ok(not pg.query_selector('#shul .tp[data-g=mik] circle'),'the mikveh again');v('home');pg.wait_for_function("document.querySelector('#cap').innerText.includes('ome')");sh('back_home')
    pg.wait_for_timeout(700);pg.locator('#hot [aria-label*="ookshel"], #hot [aria-label*="ooks"]').first.dispatch_event('click');pg.wait_for_selector('#panel [data-k=teh]');sh('shelf');pg.click('#panel [data-k=teh]');pg.wait_for_selector('[data-t=dawn]');sh('tehillim_open');pg.click('[data-t=dawn]');pg.wait_for_timeout(300);sh('wake_the_dawn')
    ok('wake the dawn' in pg.inner_text('#panel'),'the verse')
    pg.evaluate("()=>document.querySelector('#menu').click()");pg.wait_for_selector('[data-wan]');ok(pg.evaluate("()=>JSON.stringify(Object.entries(localStorage).filter(([k])=>!k.startsWith('dawn_p_')&&!k.startsWith('dawn_mzsaid_')))")==story,'the story has changed')
    c.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for a in sys.argv[1:]:
        q=a.split(',')
        try:run(b,q[0],int(q[1]),int(q[2]))
        except Exception as e:er.append(f'{a} {str(e)[:400]}');b.contexts and b.contexts[-1].pages and b.contexts[-1].pages[0].screenshot(path=f'wa_stop_{q[0]}{q[1]}.png')
    print('ERRORS',er);b.close()
