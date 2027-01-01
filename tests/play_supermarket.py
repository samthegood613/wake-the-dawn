"""Shopping for Noa and for me: her message, two packets and the book, the shop, and her door. Leaving halfway keeps the errand.
python3 tests/play_supermarket.py m,390,780 w,320,568. Prints ERRORS [] if all is well"""
import sys,os
from playwright.sync_api import sync_playwright
from shop_steps import shopping
def run(b,who,W,H,E):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600);n=[0];click=pg.click
    def sh(k):
        pg.wait_for_timeout(450);n[0]+=1;pg.screenshot(path=f'shop_{who}{W}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>[document.querySelector('#panel').innerHTML?document.querySelector('#panel').getBoundingClientRect().bottom:0,innerHeight,document.documentElement.scrollWidth-innerWidth]")
        if o[0]>o[1]-76 or o[2]>1:E.append(k+' does not fit '+str(o))
    def begin(day,f={}):
        pg.evaluate("""([w,d,x])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{},...x},x:1700,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day,f]);pg.reload();pg.wait_for_timeout(900);click('#who [data-go]');pg.wait_for_timeout(700)
    def messages():
        if not pg.query_selector('.hs[data-h=door]'):pg.locator('.hs[data-h=x_living2],.hs[data-h=x_living]').first.dispatch_event('click');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300);click('[data-ph]');click('[data-ms]')
    begin(2);messages();click('.ln[data-c=shop]');click('#panel [data-r="0"]');sh('message');click('#panel [data-ms2=shop]')
    pg.wait_for_selector('#panel [data-a]');click('#panel [data-k="0"]');t0=pg.inner_text('#wt');click('#panel [data-k="1"]');sh('puzzle')
    if t0==pg.inner_text('#wt'):E.append('both packets say the same')
    click('#panel [data-a]');pg.wait_for_selector('[data-n]');sh('book');click('[data-n]');pg.wait_for_timeout(300);click('[data-n]');click('#panel [data-a]')
    pg.wait_for_selector('#shul .tp[aria-label="The shops"]',state='attached',timeout=30000);pg.wait_for_timeout(600);pg.locator('#shul .tp[aria-label="The shops"]').dispatch_event('click')
    T=shopping(pg,E,sh,('crack','bagel','apple') if who=='m' else ('sweet',))
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('at her door')");sh('door');T.tap('give');pg.wait_for_function("document.querySelector('#cap').innerText.includes('Noa: ')");sh('noa');T.go()
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('everything for her supper')");pg.wait_for_timeout(1200);sh('home')
    f=pg.evaluate("JSON.parse(localStorage.dawn_save5).f")
    if not(f.get('shop') and f.get('mine')):E.append('not saved')
    k='crack' if who=='m' else 'sweet'
    if not pg.query_selector(f'.hs[data-h=my_{k}]'):E.append('my own food is not on the counter')
    messages();click('.ln[data-c=shop]')
    if pg.query_selector('#panel [data-ms2]'):E.append('offered twice')
    # leaving halfway keeps the errand
    begin(2,{'chat':{'shop':0}});messages();click('.ln[data-c=shop]');click('#panel [data-ms2=shop]');pg.wait_for_selector('#shul .tp[aria-label="The shops"]',state='attached',timeout=30000);pg.wait_for_timeout(500);pg.locator('#shul .tp[aria-label="The shops"]').dispatch_event('click');pg.wait_for_selector('#shul .tp[data-g=take]',state='attached',timeout=60000);click('#menu');pg.wait_for_timeout(900)
    if pg.query_selector('#shul .tp[data-g=take]') and pg.evaluate("getComputedStyle(document.querySelector('#shul')).display")!='none':E.append('still in the shop')
    if pg.evaluate("JSON.parse(localStorage.dawn_save5).f.shop"):E.append('the errand is lost')
    pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:run(b,k,int(w),int(h),E)
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:400]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'shop_stop_{k}{w}.png');print(q.inner_text('#cap'),'|',q.inner_text('#panel')[:200]);q.close()
    print('ERRORS',E);b.close();sys.exit(1 if E else 0)
