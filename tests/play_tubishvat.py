import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Tu Bishvat: m brings nothing of the seven kinds and leaves the tree a little crooked, w brings them and sets it straight.
# python3 tests/play_tubishvat.py m,390,780 w,320,568. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(600);n[0]+=1;pg.screenshot(path=f'tb_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&e.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:9,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def c(sel):pg.wait_for_selector(sel);pg.wait_for_timeout(200);pg.click(sel);pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>document.querySelector("#cap").innerText.includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(300);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.locator('[data-y=tub]').scroll_into_view_if_needed();pg.wait_for_timeout(300);pg.screenshot(path=f'tb_{who}{W}_00_list.png');pg.click('[data-y=tub]')
    # shul
    till('Amidah');sh('shul');v('ok');till('No Tachanun');sh('lean');v('ok')
    v('quiet');ok('leave it out' in cap(),'quiet: '+cap());sh('quiet')
    if who=='m':v('why');ok('new year for trees' in cap(),'why: '+cap());v('up')
    else:v('up');ok('new year for trees' in cap(),'not told: '+cap());v('ok')
    till('Mincha yesterday');sh('mincha');v('ok')
    # the figs
    till('fig tree');v('ok');v('new') ;ok('year that’s ending' in pan(),'first fig: '+pan());sh('fig_wrong');v('old')
    pg.wait_for_function("document.querySelector('#panel').innerText.includes('two weeks after')");v('old');ok('new year' in pan(),'second: '+pan());v('new')
    pg.wait_for_function("document.querySelector('#panel').innerText.includes('summer')");v('new');ok('doesn’t move it' in pan(),'third: '+pan());sh('fig_third');v('old')
    till('two different years');sh('sorted');v('ok')
    # Noa and the plate
    c('#panel [data-r="0"]');c('#panel [data-r="x"]')
    pg.wait_for_selector('[data-fr]');c('[data-go]');ok('still empty' in pan(),'empty: '+pan());sh('empty');ok(pg.locator('[data-fr=sweets],[data-fr=figs],[data-fr=naartjie],[data-fr=pom]').count()==0,'sweets, figs, naartjies or pomegranates on my counter')
    for k in (('apple','banana') if who=='m' else ('grapes','dates','olives','apple','peach','plum','mango','melon','banana')):c(f'[data-fr={k}]')
    sh('plate');c('[data-go]');till('Come in');ok(('looks lovely' if who=='m' else 'Grapes') in cap(),'noa: '+cap());sh('noa');v('ok')
    # at the table: the seven kinds first, so m, who brought none, starts with Noa's figs. Each fig is opened, and the one with an insect is left.
    # Ha'etz, then Shehecheyanu on the first figs of the summer, and Al Ha'etz after
    K=make(pg,E,sh);till('seven kinds');sh('seven');v('ok');till('comes first');sh('order');v('ok')
    def figs():
        K.tap('fig','fig_whole');K.tap('me','fig_insect');pg.wait_for_timeout(300);ok('on the right' in cap(),'ate the insect: '+cap());sh('fig_no');K.tap('bin')
        K.tap('fig');K.tap('bin');pg.wait_for_timeout(300);ok('nothing in this one' in cap(),'threw a good fig away: '+cap());K.tap('me','fig_clean')
    def ground(k,why,full=True):
        K.tap(k)
        if not full:return
        till('from year to year');sh('noa_tells');v('ok');v('etz');ok('fruit of a tree' in cap() and why in cap(),'etz: '+cap());sh('which_bracha');v('cov');ok('covers fruit from trees' in cap(),'covered: '+cap());v('ad');K.say('adamah','haadamah')
    if who=='m':
        K.tap('banana');pg.wait_for_timeout(300);ok('before Ha’adamah' in cap(),'banana first: '+cap());K.tap('apple','table');pg.wait_for_timeout(300);ok('seven kinds comes first' in cap(),'apple first: '+cap());sh('apple_first')
        K.tap('figs');v('n');figs();K.say('etz','haetz');till('first time I eat it');sh('new_fruit');v('ok');K.say('Shehecheyanu','shehecheyanu');K.tap('apple','figs_gone');ground('banana','dies back')
    else:
        K.tap('grapes','table');pg.wait_for_timeout(300);ok('Olives come before grapes' in cap(),'grapes first: '+cap());sh('grapes_first')
        K.tap('figs');pg.wait_for_timeout(300);ok('Olives come before figs' in cap(),'figs first: '+cap())
        K.tap('olives');K.say('etz','haetz');K.tap('figs','covers');v('y');figs();till('no Shehecheyanu');sh('not_new');v('ok');K.tap('dates');K.tap('date','date_whole');till('Only the stone');sh('date_open');v('ok');ground('melon','every year');ground('banana','',False);pg.wait_for_timeout(300);ok('covers this one' in cap(),'second from the ground: '+cap());K.tap('mango','six_left')
    (v('x') if who=='w' else 0);till('Al Ha’etz');sh('after');v('ok');K.say('Al Ha’etz','alhaetz');till('Borei Nefashot');ok(('banana has' if who=='m' else 'watermelon and banana have') in cap(),'after the ground: '+cap());sh('nefashot');v('ok');K.say('efashot');till('Noa');sh('wraps');v('ok')
    # the tree
    till('planting');sh('garden');v('ok')
    pg.wait_for_selector('[data-dg]');c('[data-dg]');c('[data-en]');ok('roots stick up' in pan(),'shallow: '+pan());sh('shallow');c('[data-bk6]')
    tap('dig');
    for _ in range(3):c('[data-dg]')
    sh('dug');c('[data-en]')
    pg.wait_for_selector('#panel input');c('[data-st]');ok('leaning right over' in pan(),'lean: '+pan());sh('leaning');pg.fill('#panel input','7' if who=='m' else '0');sh('straight');c('[data-st]')
    for _ in range(3):c('[data-fl]')
    pg.wait_for_selector('[data-wt]');bx=pg.locator('[data-wt]').bounding_box();pg.mouse.move(bx['x']+bx['width']/2,bx['y']+bx['height']/2);pg.mouse.down();pg.wait_for_timeout(300);pg.mouse.up();pg.wait_for_timeout(200);ok('Only the top' in pan(),'little water: '+pan());sh('dry')
    pg.mouse.down();pg.wait_for_timeout(2600);sh('water');pg.mouse.up()
    till('settling the Land');sh('rabbi');v('ok')
    till('leans a little' if who=='m' else 'quite straight');v('ok');(till('found my plate') if who=='w' else pg.wait_for_timeout(600));sh('after');v('ok')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok(('stick to stand' if who=='m' else 'It stands straight') in t,'tree at the end: '+t);ok(('apple' if who=='m' else 'full plate') in t,'plate at the end: '+t);pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
