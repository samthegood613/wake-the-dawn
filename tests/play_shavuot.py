import sys,os
from playwright.sync_api import sync_playwright
# plays the night of Shavuot: python3 tests/play_shavuot.py m,390,780 w,320,568
# learns all three until the morning, then again and goes to bed after one. Wrong answers first. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_timeout(700)
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'v_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    cap=lambda:pg.inner_text('#cap')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]');pg.wait_for_timeout(200);pg.click(f'[data-v={k}]')
    def nx():pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(200);pg.click('#panel [data-n]')
    def tap(t):pg.click(f'#panel [data-t="{t}"]');pg.wait_for_timeout(200)
    def ruth():v('ruth');pg.wait_for_selector('.page');sh('ruth');nx();pg.wait_for_selector('[data-v=k]');sh('why');v('k');ok_('kindness')
    def ok_(t):pg.wait_for_selector('[data-v=ok]');pg.wait_for_timeout(150);ok(t in cap(),f'{t}: '+cap());sh('said');v('ok')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.wait_for_selector('[data-y=shav]');sh('list');pg.click('[data-y=shav]')
    for i in range(3):pg.wait_for_selector('.page');sh(f'learn{i}');nx()
    pg.wait_for_selector('[data-v=ok]');sh('shul');v('ok');pg.wait_for_timeout(300);ok_('chavruta');pg.wait_for_selector('[data-v=ten]');ok(not pg.query_selector('[data-v=bed]'),'bed before learning');sh('choose')
    v('ten');sh('shabbat');nx();pg.wait_for_selector('.ten');sh('ten');tap('Put up a mezuzah');ok('isn’t one of the ten' in cap(),'wrong: '+cap());sh('notten');tap('Honour your father and mother');sh('found');nx();pg.wait_for_timeout(200);tap('Don’t steal');nx();ok_('morning')
    pg.wait_for_selector('[data-v=bed]');sh('later');v('avot');sh('avot');nx();pg.wait_for_selector('.chn');tap('The prophets');ok('Not yet' in cap(),'order: '+cap());sh('chain')
    for t in('Yehoshua','The elders','The prophets','The Great Assembly'):tap(t)
    sh('chained');nx();ok_('ever since');ruth();pg.wait_for_timeout(1200);sh('dawn');ok('all night' in cap(),'dawn: '+cap());v('ok');pg.wait_for_selector('#panel [data-b]');sh('end');ok('until the morning' in pg.inner_text('#panel'),'end')
    pg.click('#panel [data-a]');v('ok');pg.wait_for_timeout(300);v('ok');ruth();v('bed');pg.wait_for_selector('#panel [data-b]');sh('bed');ok('home to bed' in pg.inner_text('#panel'),'bed end');pg.click('#panel [data-b]');pg.wait_for_timeout(500);pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'v_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
