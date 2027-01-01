import sys,os
from playwright.sync_api import sync_playwright
from meal_steps import Table
# plays Sukkot twice, wrong answers first: m builds by the wall with a roof that is too thick and buys the etrog that grew without a tip,
# w builds on the lawn and borrows a set in shul. python3 tests/play_sukkot.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k,scrolls=False):
        pg.wait_for_timeout(450);n[0]+=1;pg.screenshot(path=f'sk_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();if(!e.height)return[9,9,0];const dv=d.querySelector('.dev');return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,dv?0:d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or (r[2]>2 and not scrolls):E.append(f'{k} does not fit {r}')
        # every place to be tapped is on the screen, and not under the words or the buttons
        bad=pg.evaluate("()=>[...document.querySelectorAll('#shul .tp circle')].filter(c=>{const q=c.getBoundingClientRect(),x=q.x+q.width/2,y=q.y+q.height/2,t=document.elementFromPoint(x,y);return!t||!t.closest('.tp')}).map(c=>c.parentNode.dataset.g)")
        if bad:E.append(f'{k} covered {bad}')
    def snap(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'sk_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m)
    T=Table(pg,E,sh,snap)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(300);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    def press(s):pg.wait_for_selector(s);pg.wait_for_timeout(150);pg.click(s);pg.wait_for_timeout(150)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');ok(pg.locator('[data-y=suk]').count()==1,'no Sukkot on the chapter page');pg.click('[data-y=suk]')
    till('Sukkot is five days');sh('start');v('ok')
    till('Where shall I build');sh('yard');tap('tree');till('open sky');ok('branches' in cap(),'tree: '+cap());sh('tree');v('ok')
    till('else could');tap('roof');till('open sky');ok('house' in cap(),'roof: '+cap());sh('roof');v('ok')
    till('else could');spot='wall' if who=='m' else 'lawn';tap(spot);till('nothing');sh('spot');v('ok')
    till('put up first');sh('first');v('sech');ok('Walls first' in cap(),'roof first: '+cap());v('walls')
    till('How many walls');v('two');till('aren’t enough');sh('two');v('ok')
    v('bit' if who=='m' else 'four');till('made of');sh('walls');v('sheet');till('flaps');sh('sheet');v('ok')
    if who=='m':v('canvas');v('top');till('fastened well');sh('loose');v('ok');v('both')
    else:v('wood')
    till('walls are up');sh('up');v('ok')
    pg.wait_for_selector('[data-it]')
    for k,w in(('plastic','grow from the ground'),('iron','never grew'),('vine','still growing'),('door','Somebody made it'),('card','cardboard')):
        press(f'[data-it={k}]');press('[data-go]');ok(w in cap(),k+': '+cap())
        if k=='vine':sh('vine')
    press('[data-go]');ok('something on top' in cap(),'nothing: '+cap());press('[data-it=palm]');press('[data-it=bamboo]');sh('pile');press('[data-go]')
    pg.wait_for_selector('[data-more]');press('[data-more]');press('[data-done]');ok('more sun than shade' in cap(),'thin: '+cap());sh('thin')
    for i in range(7):press('[data-more]')
    sh('thick');press('[data-done]');ok('Some say' in cap(),'thick: '+cap())
    if who=='m':v('keep')
    else:v('off');pg.wait_for_selector('[data-less]');press('[data-less]');sh('good');press('[data-done]')
    pg.wait_for_selector('[data-dc]')
    for k in(('chain','pics','lights') if who=='m' else ('chain','fruit','lights','pics')):press(f'[data-dc={k}]')
    sh('deco');press('[data-go]');till('step back');sh('decorated');v('ok')
    press('[data-sd]');pg.wait_for_selector('[data-pd]');sh('rabbi');t=pan()
    if who=='m':
        ok('beside the neighbours' in t and 'little of a third' in t and 'very thick' in t and 'Canvas' in t,'rabbi: '+t);press('[data-pd]')
        pg.wait_for_selector('[data-less]');sh('thinning');press('[data-less]');press('[data-done]');ok('still very thick' in cap(),'still thick: '+cap());press('[data-less]');press('[data-done]')
        press('[data-sd]');pg.wait_for_selector('[data-pd]');ok('It’s a kosher sukkah' in pan() and 'fixed it' not in pan(),'fixed: '+pan());press('[data-pd]')
    else:ok('Open lawn' in t and 'Four walls' in t and 'kosher sukkah' in t,'rabbi: '+t);press('[data-pd]')
    till('Judaica shop');sh('shop');v('ok')
    till('tap an etrog');sh('etrogim')
    for k,w in(('broken','completely'),('spot','glance'),('small','big as an egg')):
        tap('e_'+k);pg.wait_for_selector('[data-v=take]');sh(k);v('take');till('Not that one');ok(w in cap(),k+': '+cap());v('ok');till('next')
    for k in('scab','never','fine'):
        tap('e_'+k);pg.wait_for_selector('[data-v=back]');sh(k);v('back');till('next')
    tap('e_never' if who=='m' else 'e_fine');v('take');till('without a tip' if who=='m' else 'third more');sh('bought');v('ok')
    till('Chag sameach');sh('night');ok(('not obliged' in cap())==(who=='w'),'obliged: '+cap());v('ok')
    till('Leah and Josh');sh('friends');v('ok')
    # Kiddush at the table in the sukkah, with Leishev before Shehecheyanu, and then the whole meal
    def order():pg.wait_for_selector('[data-v=shehe]');sh('ask');v('shehe');ok('Leishev comes first' in cap(),'order: '+cap());sh('order');v('leish')
    t=T.kiddush('kiddush',order);ok('Chag haSukkot' in t and 'mekadesh Yisrael vehazmanim' in t,'Kiddush of the day: '+t);ok(0<t.find('leishev basukkah')<t.find('shehecheyanu'),'Leishev comes before Shehecheyanu: '+t[-500:])
    v('before');ok('comes first' in cap(),'before: '+cap());sh('leishev');v('after')
    v('crumb');ok('olive' in cap(),'crumb: '+cap());v('olive')
    t=T.meal(dict(bread='challot',food=['soup','chick'],day=['yt'],men=1 if who=='w' else 2),who,'meal');ok('Chag haSukkot' in t,'Ya’aleh veYavo for Sukkot: '+t[-400:]);ok(T.said.count('The bracha for the sukkah')==0,'Leishev was said twice')
    if who=='m':till('For your sukkah');sh('gift');v('ok')
    till('hanging apple');sh('apple');v('yes');ok('aren’t eaten' in cap(),'yes: '+cap());v('leave');sh('later');v('ok')
    if who=='w':till('people are holding');sh('shul');v('ok');till('on condition');sh('offer');v('take');till('it’s mine');v('ok')
    else:till('brought my etrog');sh('shul');v('ok')
    till('Which hand');sh('hands');v('l');ok('right hand' in cap(),'hand: '+cap());v('r');v('away');ok('towards me' in cap(),'spine: '+cap());v('me')
    till('How do I hold it');sh('held');v('up');ok('upside down' in cap(),'up: '+cap());v('down');sh('down');v('ok');nx();v('ok')
    pg.wait_for_selector('[data-w6]');sh('wave');ok('I face north' in cap(),'facing: '+cap());press('[data-w6=n]');ok('East comes next' in pan(),'order: '+pan())
    for k in'eswnud':
        pg.wait_for_selector(f'[data-w6={k}]:not([disabled])');pg.click(f'[data-w6={k}]')
        pg.wait_for_timeout(100)
        if k=='s':n[0]+=1;pg.screenshot(path=f'sk_{who}{W}_{n[0]:02d}_tilt.png')
        pg.wait_for_timeout(1000)
    till('Hallel, sung in full');sh('hallel');v('ok')
    if who=='w':v('ok')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    for w in(('beside the tall wall','two walls and a bit','grew without a tip','thinned the roof','waved my lulav') if who=='m' else ('on the open lawn','four walls','clean, well-shaped','borrowed a set')):ok(w in t,f'end lacks {w}: {t}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',')
        try:E+=run(b,who,int(W),int(H))
        except Exception as x:E.append(f'{a} stopped: {str(x)[:600]}')
    b.close();print('ERRORS',E)
