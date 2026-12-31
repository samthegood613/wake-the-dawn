import sys,os
from playwright.sync_api import sync_playwright
# plays the first morning after the wedding, from both sides: python3 tests/play_married.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'mm_{who}{W}_{n[0]:02d}_{k}.png')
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
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=mar]')
    till('first morning');sh('wake');v('ok')
    if who=='w':v('watch');v('ok')
    else:v('ok')
    v('tef');ok('tallit comes first' in cap(),'tefillin first: '+cap());v('tal');v('sit');ok('said standing' in cap(),'sitting: '+cap());sh('stand');v('stand')
    if who=='m':
        nx();pg.wait_for_selector('[data-wr]');bx=pg.locator('[data-wr]').bounding_box();pg.mouse.move(bx['x']+bx['width']/2,bx['y']+bx['height']/2)
        pg.mouse.down();pg.wait_for_timeout(500);pg.mouse.up();pg.wait_for_timeout(250);ok('only over my head' in pan(),'half wrapped: '+pan());sh('half');pg.mouse.down();pg.wait_for_timeout(1500);pg.mouse.up();till('stand inside it');sh('wrapped');v('ok')
    else:v('ok');till('can’t see his face');sh('wrapped');v('ok')
    v('ok')
    if who=='w':v('sheitel');ok('wig' in cap(),'hair: '+cap());sh('hair');v('ok')
    else:till('hair covered');v('ok')
    v('shul' if who=='m' else 'home')
    if who=='m':till('Mazal tov');sh('shul')
    v('ok');till('Breakfast');sh('kitchen');v('ask');v('ok');pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok(('I davened in shul' if who=='m' else 'side by side') in t,'end: '+t);pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
