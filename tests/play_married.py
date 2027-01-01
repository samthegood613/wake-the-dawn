import sys,os
from playwright.sync_api import sync_playwright
# plays the morning after the wedding, from both sides: python3 tests/play_married.py m,390,780 w,320,568
# A third word chooses how Rachel covers her hair: w,390,780,hat (a sheitel if nothing is said)
# Prints ERRORS [] if all is well
def run(b,who,W,H,hair):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k,fit=1):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'mm_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if fit and(r[0]<-1 or r[1]<-1 or r[2]>2):E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    def nx(k=None):
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish'
            if k:sh(k,0);k=None
            pg.click('#panel [data-n]')
            if last:break
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(200);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    pics=lambda:pg.evaluate("[...document.querySelectorAll('#shul svg image')].map(e=>e.getAttribute('href'))")
    def tea():
        till('Which bracha');v('haetz');ok('fruit that grows on trees' in cap(),'the wrong bracha: '+cap());v('hamotzi');ok('for bread' in cap(),'the wrong bracha: '+cap());sh('bracha');v('shehakol');nx('shehakol');till('sipped');sh('tea');v('ok')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');ok('The morning after the wedding' in pg.inner_text('[data-c1=mar]'),'the row: '+pg.inner_text('[data-c1=mar]'));sh('row',0);pg.click('[data-c1=mar]')
    if who=='m':
        till('Rachel is asleep');sh('wake');tap('bag');pg.wait_for_timeout(500);sh('bag',0)
        till('Which goes on first');sh('shul');v('tef');ok('tallit comes first' in cap(),'tefillin first: '+cap());v('tal');v('sit');ok('said standing' in cap(),'sitting: '+cap());sh('stand');v('stand')
        nx('bracha');pg.wait_for_selector('[data-wr]');bx=pg.locator('[data-wr]').bounding_box();pg.mouse.move(bx['x']+bx['width']/2,bx['y']+bx['height']/2)
        pg.mouse.down();pg.wait_for_timeout(500);pg.mouse.up();pg.wait_for_timeout(250);ok('only over my head' in pan(),'half wrapped: '+pan());sh('half');pg.mouse.down();pg.wait_for_timeout(1500);pg.mouse.up();till('Mazal tov');sh('wrapped');v('ok')
        till('I’m home');ok('a scarf' in cap(),'she has not chosen, so a scarf: '+cap());sh('kitchen');v('ok');tea()
        pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('tallit on in shul' in t and 'Shehakol' in t and 'The morning after the wedding' in t,'end: '+t)
    else:
        till('Daniel is dressed');sh('wake');v('ok');till('cover my hair');sh('choose');v(hair);ok({'hat':'A hat','sheitel':'wig','scarf':'A scarf'}[hair] in cap(),'hair: '+cap());sh('hair');a=pics();v('ok')
        ok(pg.evaluate("localStorage.getItem('dawn_hair')")==f'"{hair}"','the choice was not kept')
        till('hungry');v('eat');ok('then I sit down to eat' in cap(),'eating first: '+cap());sh('first');v('dav');till('my siddur');sh('behind');b2=pics();v('ok');nx('daven');till('comes home');sh('kitchen')
        # the same painting of her, covered, in the bedroom and in the kitchen
        ok(len(set(a)&set(pics()))==1,'she is not the same in the kitchen');v('ok');tea()
        pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok(f'covered my hair with a {hair}' in t and 'before I ate' in t and 'Shehakol' in t,'end: '+t)
    ok(t.count('for the first time')==0,'the review: '+t);pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*x=a.split(',');E+=run(b,who,int(W),int(H),x[0] if x else 'sheitel')
    b.close();print('ERRORS',E)
