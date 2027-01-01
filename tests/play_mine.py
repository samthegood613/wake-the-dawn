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
            pg.click('#panel [data-s]');pg.click('.shf [aria-label$="The UOS mark"]');pg.click('#panel [data-b]')
        if k=='sweet':sh('three')
    pg.wait_for_selector('#panel [data-v=ok]');sh('full');pg.click('#panel [data-v=ok]');pg.wait_for_function("document.querySelector('#cap').innerText.includes('unpacked')");pg.wait_for_timeout(900);sh('home')
    if pg.evaluate(f"JSON.parse(localStorage.dawn_p_bought_{who}).length")!=5 or pg.evaluate(f"localStorage.dawn_bought_{who}"):E.append('practice reached the story')
    # then I eat what I bought: a doughnut and grape juice from the counter, and the bagel as bread
    def tap(k):
        pg.wait_for_selector(f'.hs[data-h=my_{k}]',state='attached');pg.locator(f'.hs[data-h=my_{k}]').dispatch_event('click')
    def say():
        pg.wait_for_selector('#panel .lines')
        while pg.query_selector('#panel .lines'):pg.click('#panel [data-n]');pg.wait_for_timeout(250)
    def bite():
        pg.wait_for_selector('#panel [data-bt]');sh('bite0')
        for i in (1,2):
            pg.click('#panel [data-bt]');pg.wait_for_timeout(250)
            if i==1:
                if 'scale' not in pg.get_attribute('#panel .food img','style'):E.append('the bite does not show')
                sh('bite1')
    if not pg.query_selector('.hs[data-h=my_sweet]'):E.append('the sweets cannot be tapped')
    # what I bought stands on my table. I tap it for its bracha, and then to eat: it gets smaller with each bite
    cap=lambda:pg.inner_text('#cap')
    def G(g,t=350):pg.wait_for_selector(f'#shul .tp[data-g={g}]',state='attached',timeout=20000);pg.locator(f'#shul .tp[data-g={g}]').dispatch_event('click');pg.wait_for_timeout(t)
    wide=lambda g:pg.evaluate("g=>document.querySelector(`#shul [data-pic=${g}] image`).getBoundingClientRect().width",g)
    for k,g,pic,wrong,b4,aft in (('dnut','dnut','dnut','hamotzi','mezonot','hamichyah'),('juice','gjuice','p_juice','shehakol','hagafen','algefen')):
        tap(k);pg.wait_for_selector(f'#shul .tp[data-g={g}]',state='attached',timeout=20000);pg.wait_for_timeout(500);sh(k+'_table');G(g)
        pg.wait_for_selector(f'#panel [data-v={wrong}]');pg.click(f'#panel [data-v={wrong}]');pg.wait_for_timeout(200)
        if len(cap())<20 or not pg.evaluate("document.querySelector('#cap').classList.contains('no')"):E.append('no reason for '+k+': '+cap())
        sh(k+'_wrong');pg.click(f'#panel [data-v={b4}]');say();pg.wait_for_selector(f'#shul .tp[data-g={g}]',state='attached');w0=wide(pic);G(g)
        if not wide(pic)<w0:E.append('the bite does not show')
        sh(k+'_bite');G(g,900)
        pg.wait_for_selector('#panel [data-v=nefashot]');pg.click('#panel [data-v=nefashot]');sh(k+'_after');pg.click(f'#panel [data-v={aft}]');say()
        pg.wait_for_function("document.querySelector('#shul').style.display==='none'");pg.wait_for_timeout(500)
        if pg.query_selector(f'.hs[data-h=my_{k}]'):E.append(k+' is still on the counter')
    tap('bagel');pg.wait_for_selector('#panel [data-h1]');sh('bagel');pg.click('#panel [data-a]');pg.wait_for_selector('#panel [data-h=R]')
    for h in 'RRLL':pg.click(f'#panel [data-h={h}]');pg.wait_for_timeout(2900)
    say();pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]');say();bite();say()
    pg.wait_for_selector('#panel [data-b]');sh('bagel_done');pg.click('#panel [data-b]');pg.wait_for_timeout(500);sh('counter_after')
    if pg.query_selector('.hs[data-h=my_bagel]'):E.append('bagel is still on the counter')
    b.close();print(who,W,H,'ERRORS',E);assert not E
with sync_playwright() as p:
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(p,w,int(x),int(y))
