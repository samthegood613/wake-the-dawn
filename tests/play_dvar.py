import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# the tea is poured and I say Shehakol by tapping my mug, then I share a dvar Torah, for every topic: python3 tests/play_dvar.py m,390,780 w,360,640
T=['mez','kel','order','rav','say','bless','thanks']
def run(p,who,W,H):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(330);pg.wait_for_function("()=>document.querySelector('#panel').getAnimations().every(a=>a.playState==='finished')");pg.screenshot(path=f'd_{who}{W}_{n[0]:02d}_{k}.png');o=pg.evaluate("()=>{const p=document.querySelector('#panel'),r=p.getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect();return[r.top,r.bottom,innerHeight,p.scrollHeight-p.clientHeight,c.height?c.bottom:0]}")
        if o[1] and (o[1]>o[2]-76 or o[0]<o[4] or o[3]>2):E.append(k+' does not fit '+str(o))
    def begin(ls):
        pg.evaluate("([w,l])=>{localStorage.setItem('dawn_learnt_'+w,JSON.stringify(l));localStorage.setItem('dawn_mz_'+w,'1');localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:2,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,mz0:1,chat:{friend:0}},x:2200,pose:'up',log:{},help:[],got:[],L:1,t:480}))}",[who,ls]);pg.reload();pg.wait_for_timeout(800);pg.click('#who [data-go]');pg.wait_for_timeout(500)
    def door():pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-ms2=dvar]')
    v=lambda k:(pg.wait_for_selector(f'#panel [data-v="{k}"]'),pg.click(f'#panel [data-v="{k}"]'),pg.wait_for_timeout(200))
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();begin([]);door();sh('door');pg.click('#panel [data-ms2=dvar]');pg.wait_for_selector('#panel [data-a]');sh('nothing');pg.click('#panel [data-a]');pg.wait_for_selector('#panel .case',timeout=15000)
    begin(T);door();pg.click('#panel [data-ms2=dvar]');
    if who=='w':pg.wait_for_selector('#shul [data-g=to]',timeout=20000);pg.wait_for_timeout(300);pg.eval_on_selector('#shul [data-g=to]','e=>e.dispatchEvent(new MouseEvent("click"))')
    K=make(pg,E,sh)
    if who=='m':K.tap('cup','ezra');pg.wait_for_timeout(300)
    else:pg.wait_for_selector('#panel [data-v=ok]',timeout=12000);sh('noa');v('ok');pg.wait_for_timeout(700);sh('pour')
    K.tap('cup','tea');K.say('Shehakol','shehakol')
    pg.wait_for_selector('#panel [data-v=ok]',timeout=12000);sh('asks');(E.append('who is here: '+pg.inner_text('#cap')) if ('Ezra:' if who=='m' else 'Noa:') not in pg.inner_text('#cap') else 0);v('ok');sh('pick')
    for i,k in enumerate(T):
        v(k);pg.wait_for_selector('#panel [data-v=me]');sh('start_'+k);v('q' if i%2 else 'me');pg.wait_for_selector('#panel [data-v=ok]');sh('says_'+k);v('ok');sh('take_'+k);v(str(i%2));pg.wait_for_selector('#panel .page');sh('all_'+k)
        if i<len(T)-1:pg.click('#panel [data-b]')
    pg.click('#panel [data-a]');pg.wait_for_selector('#panel [data-v=ok]');sh('answer');v('ok');sh('bye');v('ok');pg.wait_for_function("document.querySelector('#cap').innerText.includes('home')");sh('home')
    pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(200)
    if pg.query_selector('#panel [data-ms2=dvar]'):E.append('asked twice')
    pg.click('#panel [data-a]');pg.wait_for_selector('#panel [data-g]')
    if 'sharing a dvar Torah' not in pg.inner_text('#panel'):E.append('not in the review')
    print(f'd_{who}{W}','ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(p,w,int(W),int(H))
