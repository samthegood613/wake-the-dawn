import sys,os
from playwright.sync_api import sync_playwright
# plays Shabbat day twice: m brings a guest home and sleeps, w walks to the park and makes Havdalah with Noa. python3 tests/play_shabbat.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'sd_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(200);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    def hold(ms):
        pg.wait_for_selector('[data-pr]');bx=pg.locator('[data-pr]').bounding_box();pg.mouse.move(bx['x']+bx['width']/2,bx['y']+bx['height']/2);pg.mouse.down();pg.wait_for_timeout(ms);pg.mouse.up();pg.wait_for_timeout(250)
    # m: a married Daniel whose Friday left coins behind, and no belt. w: a Friday done with care
    if who=='m':pg.evaluate("""localStorage.setItem('dawn_story_m','["wed"]');localStorage.setItem('dawn_shab_door_m',JSON.stringify({left:['coins'],found:[],belt:0}))""")
    else:pg.evaluate("localStorage.setItem('dawn_shab_door_w',JSON.stringify({left:[],found:[],belt:1}))")
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=shday]')
    v('eggs');ok('glass of water' in cap(),'eggs: '+cap());sh('morning');v('water')
    if who=='m':
        till('some coins');sh('door');v('take');ok('it’s carried' in cap(),'coins: '+cap());v('home')
        v('hang');ok('has to be the buckle' in cap(),'dangling key: '+cap());sh('dangle');v('clasp');v('ok');v('ok')
    till('What comes with me');sh('check');v('book');ok('in my hand would be carried' in cap(),'book: '+cap());v('tissue');ok('Even a tissue' in cap(),'tissue: '+cap());v('worn')
    ok(('my tallit' in cap())==(who=='m'),'tallit: '+cap());sh('wear');v('ok')
    till('soft toy');sh('toy');ok(pg.query_selector('#shul .lying[data-k=toy]') is not None,'no toy');v('carry');ok('don’t carry it in the street' in cap(),'carry: '+cap());sh('toy_why');v('leave')
    till('fuller and slower');sh('shul');v('ok')
    v('ask');ok('seven brachot' in cap(),'ask: '+cap());v('seven');v('ok')
    pg.wait_for_selector('[data-up]');pg.click('[data-dn]');ok('more than that' in pan(),'none called: '+pan())
    for i in range(8):pg.click('[data-up]')
    ok('Seven have been called' in pan(),'eight called: '+pan());sh('seven');pg.click('[data-dn]')
    v('go');ok('Musaf' in cap(),'go: '+cap());v('stay');v('ok')
    till('herring');sh('hall');v('cake');ok('until I’ve heard Kiddush' in cap(),'cake: '+cap());v('wait');v('ok');v('sip');ok('size of an olive' in cap(),'sip: '+cap());v('cake')
    sh('who');
    if who=='m':v('new');v('ok');sh('ari');v('ask');v('ok')
    else:v('pal');v('ok')
    till('One question');sh('shiur');v('two' if who=='m' else 'walk');v('ok')
    if who=='m':
        till('haven’t heard Kiddush');sh('guest');v('ok');hold(500);ok('filled right up' in pan(),'half cup: '+pan());hold(2400);nx()
    else:till('very quiet');sh('alone');v('ok')
    v('low');ok('upper one' in cap(),'low: '+cap());v('up');nx();v('ok')
    till('whole afternoon');sh('afternoon')
    if who=='m':v('nap');till('window open');sh('nap');v('ok');v('ok')
    else:v('park');till('ten-minute walk');ok('Nothing in my hands' in cap(),'hands: '+cap());sh('walk');v('fast');ok('easy pace' in cap(),'fast: '+cap());v('slow');ok('Pretzel' in cap(),'no friend in the park: '+cap());sh('park');v('ok');v('ok')
    if who=='m':till('Mincha');v('ok')
    else:till('Noa walked back');sh('noa');v('ok')
    v('skip');ok('three meals' in cap(),'skip: '+cap());v('fruit');ok('Bread is best' in cap(),'fruit: '+cap());v('bread');sh('third');v('ok')
    for i in range(3):
        pg.wait_for_selector(f'#shul [data-s="{i}"]',state='attached',timeout=20000);pg.wait_for_timeout(300)
        if i==1:sh('stars')
        pg.evaluate(f"document.querySelector('#shul [data-s=\"{i}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))")
    till('light switch');sh('dark');v('on');ok('parted from Shabbat' in cap(),'on: '+cap());v('say');v('ok')
    v('one');ok('two wicks' in cap(),'one wick: '+cap());v('two');sh('spice');v('cinn')
    pg.wait_for_selector('[data-od]');pg.click('[data-od=fire]');ok('wine comes first' in pan(),'order: '+pan());sh('order')
    for k in('wine','spice','fire','part'):pg.click(f'[data-od={k}]')
    hold(1850);ok('runs over' in pan(),'a level cup passed: '+pan());sh('level');hold(900)
    if who=='w':v('ok')
    pg.wait_for_selector('#panel [data-n]');nx();v('look');ok('nails' in cap(),'look: '+cap());sh('nails');v('nails');ok('cinnamon' in cap(),'spice forgotten: '+cap());v('ok')
    v('tv');ok('like a queen' in cap(),'tv: '+cap());v('lay');v('ok');sh('phone');v('ok');v('ok');till('still where I left it');sh('sunday_toy');v('ok');pg.wait_for_selector('#shul .lnd',state='attached');ok('a soft toy' in pg.text_content('#shul'),'board');sh('notice');v('ok');till('on the board');v('ok');till('Judaica shop is open');v('ok');till('I look round');sh('shop');v('go');ok('came for a Havdalah candle' in cap(),'left without it: '+cap());tap('drei');v('spin');ok('falls on' in cap(),'dreidel: '+cap());sh('dreidel');v('n');tap('hav');v('one');ok('single wick' in cap(),'one wick: '+cap());sh('candles');v('blue');tap('bes');v('wood');v('mix');sh('spices');v('go');pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok(('brought Ari home' if who=='m' else 'met Noa in the park') in t,'end: '+t);ok(pg.evaluate(f"localStorage.getItem('dawn_need_hav_{who}')")=='null','the candle is still on my list')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
