"""My own shopping: python3 tests/play_mine.py m,390,780 w,320,568"""
import sys,os,shutil
from playwright.sync_api import sync_playwright
def run(p,who,W,H):
    b=p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"));pg=b.new_page(viewport={'width':W,'height':H});pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def sh(k):
        pg.wait_for_timeout(500);n[0]+=1;pg.screenshot(path=f'mine_{who}{W}_{n[0]:02d}_{k}.png');o=pg.evaluate("()=>[document.querySelector('#panel').getBoundingClientRect().bottom,innerHeight,document.querySelector('#panel').getBoundingClientRect().top,document.querySelector('#cap').getBoundingClientRect().bottom]")
        if pg.query_selector('#panel > *') and (o[0]>o[1]-76 or o[2]<o[3]-2):E.append(k+' does not fit '+str(o))
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.evaluate(f"localStorage.setItem('dawn_learnt_{who}','[\"shop\"]');localStorage.setItem('dawn_chw','\"{who}\"')");pg.reload();pg.wait_for_timeout(900);pg.click('[data-yr]');pg.click('[data-c1=mine]')
    pg.wait_for_selector('#shul .tp[aria-label="The shops"]',state='attached',timeout=30000);pg.wait_for_timeout(500);pg.locator('#shul .tp[aria-label="The shops"]').dispatch_event('click')
    pg.wait_for_selector('.mys',timeout=60000);sh('list')
    if pg.query_selector('[data-pay]'):E.append('can pay for nothing')
    for k in ('dnut','crack','sweet','bagel','juice'):
        pg.click(f'.mys [data-k={k}]')
        if k in('crack','sweet','juice'):
            pg.click('.shf [aria-label$="No mark"]');pg.click('#panel [data-b]')
            if not pg.inner_text('.why1'):E.append('no reason for '+k)
            pg.click('#panel [data-s]');pg.click('.shf [aria-label$="A blue kite"]');pg.click('#panel [data-b]')
        if k=='sweet':sh('three')
    pg.wait_for_selector('#panel [data-v=ok]');sh('full');pg.click('#panel [data-v=ok]');pg.wait_for_function("document.querySelector('#cap').innerText.includes('unpacked')");pg.wait_for_timeout(900);sh('home')
    if pg.evaluate(f"JSON.parse(localStorage.dawn_p_bought_{who}).length")!=5 or pg.evaluate(f"localStorage.dawn_bought_{who}"):E.append('practice reached the story')
    b.close();print(who,W,H,'ERRORS',E);assert not E
with sync_playwright() as p:
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(p,w,int(x),int(y))
