import sys,os,shutil
from playwright.sync_api import sync_playwright
def run(p,who,W,H,part=0):
    on=lambda k:part in(0,k)
    b=p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"));pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:print(e))
    pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_timeout(600);t=f'shop_{who}{W}_{part}';n=[0]
    def sh(k):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>[document.querySelector('#panel').getBoundingClientRect().bottom,innerHeight,(document.querySelector('#panel .ms1')||{clientHeight:999}).clientHeight]")
        if o[0]>o[1]-76:E.append(k+' low '+str(o))
        if o[2]<84:E.append(k+' messages squeezed '+str(o))
    def begin(day,f={}):
        pg.evaluate("""([w,d,x])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{},...x},x:1700,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day,f]);pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(700)
    def door():
        if not pg.query_selector('.hs[data-h=door]'):pg.click('#go');pg.click('#panel [data-r=living]');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300)
    def messages():
        door()
        pg.click('[data-ph]')
        pg.click('[data-ms]')
    begin(2)
    messages()
    click=pg.click
    click('.ln[data-c=shop]')
    click('[data-shop]')
    click('#panel [data-a]')
    pg.wait_for_selector('[data-n]')
    sh('book')
    click('[data-n]')
    click('[data-n]')
    click('#panel [data-a]')
    pg.wait_for_selector('[data-pack]')
    sh('shelf')
    click('[data-cl]')
    messages()
    click('.ln[data-c=shop]')
    click('[data-shop]')
    for label,why in [('Herb','herbs'),('Bay Mills','weight'),('plain K','reliable'),('Bay Mill, Plain, 200 g, blue kite','')]:
        click(f'[data-pack][aria-label*="{label}"]')
        click('[data-compare]')
        click('[data-compare]')
        click('[data-compare]')
        click('[data-buy]')
        if why:
            assert why in pg.inner_text('#panel')
            sh(why)
            click('[data-shelf]')
    sh('basket')
    click('[data-return]')
    assert 'Thank you!' in pg.inner_text('#panel')
    assert pg.evaluate("JSON.parse(localStorage.dawn_save5).f.shopDone")
    b.close()
    print(who,W,H,'ERRORS',E)
    assert not E
with sync_playwright() as p:
    for arg in sys.argv[1:] or ['m,390,780','w,360,640','w,320,568']:
        who,w,h=arg.split(',')
        run(p,who,int(w),int(h))
