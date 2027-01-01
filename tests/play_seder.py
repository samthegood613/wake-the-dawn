"""The seder alone: python3 tests/play_seder.py m,390,780 w,320,568"""
import sys,os
from seder_steps import seder
from yizkor_steps import yizkor
from playwright.sync_api import sync_playwright
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True);E=[];n=[0];pg.set_default_timeout(25000);pg.on('pageerror',lambda e:(E.append(str(e)[:300]),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700)
    def sh(k):
        pg.wait_for_timeout(600);n[0]+=1;pg.screenshot(path=f'sd_{who}{W}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,document.documentElement.scrollWidth-innerWidth]}")
        if r[0]<-1 or r[1]<-1 or r[2]>0:E.append(f'{k} does not fit {r}')
    try:
        pg.evaluate("w=>localStorage.setItem('dawn_learnt_'+w,'[\"seder\"]')",who);pg.evaluate(f"void openYear('{who}','seder')")
        pg.wait_for_timeout(500)
        while pg.query_selector('#panel [data-n]'):pg.click('#panel [data-n]');pg.wait_for_timeout(200)
        seder(pg,E,sh,who);[open(os.environ['TRAIL'],'w').write(pg.evaluate("localStorage[Object.keys(localStorage).find(k=>k.includes('trail_seder'))]")) for _ in [0] if os.environ.get('TRAIL')];yizkor(pg,sh,E,'last day of Pesach');pg.wait_for_selector('#panel [data-ch]');sh('end')
    except Exception as x:
        E.append(f'stopped: {str(x)[:500]} | {pg.inner_text("#cap")}');pg.screenshot(path=f'sd_stop_{who}{W}.png')
    print(who,W,H,'ERRORS',E);pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');E+=run(b,w,int(x),int(y))
    print('ERRORS',E)
