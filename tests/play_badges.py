import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
# plays the pins: no board at home without one, the board by the front door with them, what each says, and each pinned on once at the last page of a chapter
# python3 tests/play_badges.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];D=os.environ.get('SHOTS','.')
    def sh(k):pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'{D}/bd_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m);print('!!',m)
    def home(pins):
        # a morning at home, standing in the living room
        pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("([w,l])=>{localStorage.clear();l.forEach(([k,v])=>localStorage.setItem('dawn_'+k,JSON.stringify(v)))}",[who,pins]);pg.reload();pg.wait_for_timeout(700)
        pg.evaluate("w=>PINTEST.home(w)",who);pg.wait_for_timeout(900)
    home([]);ok(pg.query_selector('[data-h=pins]') is None,'a board with no pins');sh('no_board')
    P=[['badge_torah_'+who,1],['badge_sukkah_'+who,1],['badge_orchim_'+who,1],['badge_aveidah_'+who,1],['badge_honest_'+who,1],['herPrayer',True],['tefknew',{'shown':1,'days':1,'last':[],'best':9,'all':1}]]
    home(P[:1]);sh('one');ok(pg.query_selector('[data-h=pins]') is not None,'no board');home(P);sh('board');pg.click('[data-h=pins]');pg.wait_for_selector('#panel .pbd');sh('open')
    L=pg.evaluate("()=>[...document.querySelectorAll('#panel [data-pin]')].map(e=>e.dataset.pin)");ok(len(L)==6 and ('tefillin' in L)==(who=='m') and ('prayer' in L)==(who=='w'),'pins: '+str(L));t=pg.inner_text('#panel');ok(not any(c.isdigit() for c in t),'something is counted: '+t)
    for k in L:
        pg.click(f'#panel [data-pin={k}]');t=pg.inner_text('#panel .pbt');ok(len(t)>40,k+': '+t)
        r=pg.evaluate("k=>{const r=document.querySelector(`#panel [data-pin=${k}]`).getBoundingClientRect();return Math.min(r.width,r.height)}",k);ok(r>=44,f'{k} is {r}')
    sh('tapped');r=pg.evaluate("()=>{const p=document.querySelector('#panel');return[p.scrollHeight-p.clientHeight,p.getBoundingClientRect().top,innerHeight-p.getBoundingClientRect().bottom]}");ok(r[0]<3 and r[1]>0 and r[2]>70,'the board does not fit '+str(r));pg.click('#panel [data-x]')
    # a last page pins on what is new, once
    pg.evaluate("w=>PINTEST.end(w)",who);pg.wait_for_selector('#panel .pins');pg.wait_for_timeout(900);sh('last');ok(len(pg.query_selector_all('#panel .pins figure'))==6,'not all pinned on')
    pg.evaluate("w=>PINTEST.end(w)",who);pg.wait_for_timeout(500);ok(pg.query_selector('#panel .pins') is None,'pinned on twice')
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        q=a.split(',');E+=run(b,q[0],int(q[1]),int(q[2]))
    b.close();print('ERRORS',E)
