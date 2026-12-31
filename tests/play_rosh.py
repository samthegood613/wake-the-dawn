import sys,os
from playwright.sync_api import sync_playwright
# plays Rosh Hashanah, wrong answers first: python3 tests/play_rosh.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'r_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def nx():pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(200);pg.click('#panel [data-n]')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=rosh]')
    for i in range(4):pg.wait_for_selector('.page');sh(f'learn{i}');nx()
    for k in('tek','shev','ter'):
        pg.click(f'[data-s={k}]')
        if k=='shev':pg.wait_for_timeout(900);sh('three')
        pg.wait_for_selector(f'[data-s={k}].hd')
    sh('known');nx();pg.wait_for_selector('[data-v=ok]');sh('shul');v('ok');v('say');ok('for all of us' in cap(),'say: '+cap());v('wait');ok('for me too' in cap(),'wait: '+cap());sh('stand');v('hear')
    ok(pg.evaluate("()=>{const m=[...document.querySelectorAll('#cong image.es')].map(e=>e.getAttribute('href'));return m.length>9&&new Set(m).size>5}"),'the shul is empty')
    ok(pg.evaluate("()=>document.querySelectorAll('#cong image.es').length>80"),'the shul is not packed')
    pg.wait_for_selector('.page');sh('bracha');nx();pg.wait_for_selector('.page');sh('bracha2');nx();v('talk');ok('Mussaf' in cap(),'talk: '+cap());sh('talk');v('smile')
    pg.wait_for_selector('.blast');pg.wait_for_timeout(1500);sh('tekiah');ok('Tekiah' in pg.inner_text('#panel'),'not named');pg.wait_for_timeout(5200);sh('both')
    pg.wait_for_selector('[data-v=ter]',timeout=60000);v('ter');ok('sighing' in cap(),'first middle: '+cap());sh('which');v('shev')
    pg.wait_for_timeout(1500);v('shev');ok('sobbing' in cap(),'second middle: '+cap());v('ter');v('ok');pg.wait_for_selector('.blast');pg.wait_for_timeout(4000);sh('gedolah')
    pg.wait_for_selector('[data-v=wake]',timeout=30000);sh('felt');v({'m':'wake','w':'cry'}[who]);sh('said');v('ok');v('ok')
    W3={'Hashem':'mel','Mi hu':'mel','Vayizkor':'zik','Zacharti':'zik','Tik':'sho','Yitaka':'sho'}
    for i in range(6):
        pg.wait_for_selector('#hold');pg.wait_for_timeout(350);t=pg.get_attribute('#hold','aria-label');to=next(b for a,b in W3.items() if t.startswith(a))
        if i in(0,3):
            sh(f'mussaf{i}');pg.click(f'#shul .tp[data-v={"zik" if to!="zik" else "sho"}]',force=True);pg.wait_for_timeout(400);ok('The word is' in cap(),'mussaf wrong: '+cap());sh(f'again{i}')
        if i%2:pg.click(f'#shul .tp[data-v={to}]',force=True)
        else:
            P=pg.locator(f'#shul .tp[data-v={to}]').bounding_box();B=pg.locator('#hold').bounding_box();pg.mouse.move(B['x']+B['width']/2,B['y']+B['height']/2);pg.mouse.down();pg.mouse.move(P['x']+P['width']/2,P['y']+P['height']/2,steps=6);pg.mouse.up()
        pg.wait_for_timeout(300)
    sh('three_parts');v('ok');v('kno');ok('accept' in cap(),'kno: '+cap());sh('shema');v('acc');sh('malchuyot');v('ok');v('own') if who=='w' else v('kind')
    sh('zichronot');v('ok');sh('shofarot');v('ok');v('ok');pg.wait_for_selector('#panel [data-b]');sh('end');pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'r_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
