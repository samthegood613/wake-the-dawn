import sys,os,shutil
from playwright.sync_api import sync_playwright
def run(p,who,W,H,part=0):
    on=lambda k:part in(0,k)
    b=p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"));pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:print(e))
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600);t=f'shop_{who}{W}_{part}';n=[0]
    def sh(k):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>[document.querySelector('#panel').getBoundingClientRect().bottom,innerHeight,(document.querySelector('#panel .ms1')||{clientHeight:999}).clientHeight]")
        if o[0]>o[1]-76:E.append(k+' low '+str(o))
        if o[2]<84:E.append(k+' messages squeezed '+str(o))
    def begin(day,f={}):
        pg.evaluate("""([w,d,x])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{},...x},x:1700,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day,f]);pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(700)
    def door():
        if not pg.query_selector('.hs[data-h=door]'):pg.locator('.hs[data-h=x_living2],.hs[data-h=x_living]').first.dispatch_event('click');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300)
    def messages():
        door()
        pg.click('[data-ph]')
        pg.click('[data-ms]')
    def seen(k):
        r=pg.evaluate("()=>{const r=document.querySelector('#shul .tp[data-g=to]').getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect(),p=document.querySelector('#panel').getBoundingClientRect();return [r.top+r.height/2,c.bottom,p.top]}")
        if not r[1]<r[0]<r[2]:E.append(k+' out of sight '+str(r))
    begin(2);messages();click=pg.click
    click('.ln[data-c=shop]');click('#panel [data-r="0"]');sh('message');pg.wait_for_selector('#panel [data-ms2=shop]');click('#panel [data-ms2=shop]')
    pg.wait_for_selector('#panel [data-a]');sh('learn');click('#panel [data-k="0"]');t0=pg.inner_text('#wt');click('#panel [data-k="1"]');sh('puzzle')
    if t0==pg.inner_text('#wt'):E.append('both packets say the same')
    if 'guess' not in pg.inner_text('#panel [data-a]') or pg.locator('#panel [aria-pressed=true]').count()!=1:E.append('my guess is not kept')
    click('#panel [data-a]');pg.wait_for_selector('[data-n]');sh('book');click('[data-n]');pg.wait_for_timeout(300);sh('book2');click('[data-n]');click('#panel [data-a]')
    pg.wait_for_selector('#shul .tp[aria-label="The shops"]',state='attached',timeout=30000);pg.wait_for_timeout(600);sh('map');seen('the shops');pg.locator('#shul .tp[aria-label="The shops"]').dispatch_event('click');pg.wait_for_timeout(2500);sh('drive')
    pg.wait_for_selector('#panel [data-v=ok]',timeout=60000);sh('aisle');click('#panel [data-v=ok]')
    WRONG=[('No mark','equipment'),('No mark','always needs'),('A plain K','reliable'),('A green leaf','find a leaf')]
    for i,(bad,why) in enumerate(WRONG):
        pg.wait_for_selector('.shf [data-k]');sh(f'shelf{i}');click(f'.shf [aria-label$="{bad}"]');click('#panel [data-b]');t1=pg.inner_text('.why1');sh(f'wrong{i}')
        if why not in t1:E.append(f'{bad}: {t1}')
        if i==2:click('#panel [data-g]');pg.wait_for_selector('.gd');sh('guide');click('#panel [data-ok]')
        click('#panel [data-s]');click('.shf [aria-label$="%s"]'%('An orange sun' if i==2 else 'The UOS mark'));sh(f'right{i}');click('#panel [data-b]');pg.wait_for_selector('#panel [data-v=ok]');pg.wait_for_timeout(900);sh(f'in{i}');click('#panel [data-v=ok]')
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('Noa: ')");sh('noa');click('#panel [data-v=ok]');pg.wait_for_timeout(1500);print(pg.inner_text('#cap'));sh('home')
    if not pg.evaluate("JSON.parse(localStorage.dawn_save5).f.shop"):E.append('not saved')
    messages();click('.ln[data-c=shop]')
    if pg.query_selector('#panel [data-ms2=shop]'):E.append('offered twice')
    # leaving halfway keeps the errand
    begin(2,{'chat':{'shop':0}});messages();click('.ln[data-c=shop]');click('#panel [data-ms2=shop]');pg.wait_for_selector('#shul .tp[aria-label="The shops"]',state='attached',timeout=30000);pg.locator('#shul .tp[aria-label="The shops"]').dispatch_event('click');pg.wait_for_selector('#panel [data-v=ok]',timeout=60000);click('#panel [data-v=ok]');pg.wait_for_selector('.shf');click('#menu');pg.wait_for_timeout(900);sh('left')
    if pg.query_selector('.shf'):E.append('still in the shop')
    b.close()
    print(who,W,H,'ERRORS',E)
    assert not E
with sync_playwright() as p:
    for arg in sys.argv[1:] or ['m,390,780','w,360,640','w,320,568']:
        who,w,h=arg.split(',')
        run(p,who,int(w),int(h))
