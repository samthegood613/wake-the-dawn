import sys,os
from playwright.sync_api import sync_playwright
from taps import make
# plays the wedding presents at the kelim mikveh: python3 tests/play_presents.py m,390,780 w,320,568
# Sixteen things on three towels (every kind of mistake is tried), the labels, one bracha and no talking, and then each one is dipped in its own way. m is strict with the jam jar, and w isn't. It's left once and carries on.
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    m=who=='m';pal='Rachel' if m else 'Daniel';cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel');seen=[]
    def ok(x,k):
        if not x:E.append(k);print('  WRONG',k)
    def sh(k,fit=1):
        pg.wait_for_timeout(380);n[0]+=1;pg.screenshot(path=f'pres_{who}{W}_{n[0]:02d}_{k}.png');seen.append(cap()+' '+pan())
        if fit:
            for e in pg.evaluate("""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();
              if(d.innerHTML){if(p.bottom>H-76)o.push('panel low '+p.bottom);if(d.scrollHeight-d.clientHeight>2)o.push('panel scrolls');if(cb&&p.top<cb-1)o.push('panel over the words');d.querySelectorAll('button').forEach(e=>{if(e.getBoundingClientRect().height<44)o.push('small button '+e.innerText)})}
              else document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect();if(r.width<44||r.height<44)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-3||r.bottom>H-79||r.left<-3||r.right>innerWidth+3)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb].map(Math.round))});
              return o}"""):ok(0,f'{k}: {e}')
    T=make(pg,E,lambda k:sh(k,0));tap=T.tap
    def till(t):pg.wait_for_function("t=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(t)&&getComputedStyle(document.querySelector('#fade')).opacity<.05",arg=t,timeout=30000);pg.wait_for_timeout(350)
    def go(t,k=''):
        till(t)
        if k:sh(k)
        pg.wait_for_selector('#panel [data-v]');pg.click('#panel [data-v]');pg.wait_for_timeout(260)
    def start(k):pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click(f'[data-c1={k}]')
    red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    def put(a,b,t='',no=0):
        tap(a);tap(b)
        if t:ok(t in cap(),f'{a} on {b}: '+cap())
        if no is not None:ok(red()==bool(no),f'{a} on {b}: the red outline')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");start('tovel')
    till('the first of our wedding presents');sh('opened');tap('open');till('two boxes of them');sh('home');tap('box');ok('First I look up' in cap() and red(),cap());tap('book')
    for i in range(4):pg.wait_for_selector('#panel .pg7');sh(f'book{i}',0);pg.click('#panel [data-nx]');pg.wait_for_timeout(200)
    till('We take the boxes');tap('box');go('the one with the plates')
    till('I put each thing down');sh('box1')
    put('plates','w','China',1);sh('box1_no');put('plates','d','China');put('board','n','Wood',1);put('board','d');put('knife','d','the blade is metal',1);put('knife','w');put('cup','w');sh('box1_done',0)
    till('The pot is from');sh('box2');put('pot','d','only a coating',1);put('pot','w');put('grater','w');put('cork','w','for the cork',1);put('cork','d');put('foil','w','throw them away',1);put('foil','d')
    till('grandmother’s');sh('box3');put('kettle','w','without a bracha',1);put('kettle','n' if who=='m' else 'd','lenient');put('cand','w','candles and not food',1);put('cand','d');put('bottle','w')
    tap('tray');tap('w')
    till('live in Yerushalayim');sh('box4');put('israel','w','Jews made it',1);put('israel','d');put('jam','w','there’s no bracha',1);put('jam','n' if m else 'd','to be strict' if m else 'as it is');put('pan','w');tap('jar');tap('w');pg.wait_for_timeout(500);sh('sorted',0)
    till('the water has to be able');sh('labels');pg.click('#panel [data-hb]');pg.wait_for_timeout(200);ok('still a price' in cap() and red(),cap())
    tap('pot');ok('maker’s name' in cap() and not red(),cap())
    for k in('grater','bottle','tray','pan'):tap(k);ok('glue is still there' in cap(),cap())
    pg.click('#panel [data-hb]');pg.wait_for_timeout(200);ok('still glue' in cap(),cap());sh('glue')
    for k in('grater','bottle','tray','pan'):tap(k);ok('oil' in cap(),cap())
    pg.click('#panel [data-hb]');pg.wait_for_timeout(200);ok('jar is shut' in cap(),cap());tap('jar');sh('clean');pg.click('#panel [data-hb]')
    till('How does the bracha end');sh('end_of_bracha');pg.click('#panel [data-v=keli]');pg.wait_for_timeout(200);ok(red(),'keli');pg.click('#panel [data-v=kelim]');T.say('');till('Did you lock the car');sh('lock');tap('pal');ok('I don’t talk' in cap() and red(),cap());tap('cup')
    till('goes in first');sh('first');tap('cup');till('covering a part');sh('cup');tap('hand');till('I let go');sh('cup_go');go('I let go');go('Yes, I locked it')
    pg.evaluate("document.querySelector('#menu').click()");pg.wait_for_selector('[data-tb=day]');start('tovel');pg.wait_for_selector('#panel [data-v]');sh('resume');pg.click('#panel [data-v]')
    till('Which one is next');sh('edge');put('knife','pool','sharp',1);tap('basket');ok('go in the basket first' in cap() and red(),cap());put('knife','basket');put('grater','basket');sh('basket');tap('basket')
    till('I shake it');sh('shake');tap('item');till('Once more');tap('item');go('on every side','shaken')
    tap('pot');till('The pot is under');sh('pot');tap('hand');till('Now the lid');sh('pot_lid');tap('lid');go('The lid is under')
    tap('bottle');till('There’s air');sh('bottle');tap('item');till('Some of the air');sh('bottle2');tap('item');till('It’s full');sh('bottle3');tap('hand');go('inside and out')
    tap('tray');till('One end is under');sh('tray');tap('item');till('all of it is under');sh('tray2');tap('hand');go('covered from end')
    tap('jar');till('wet my hands');sh('jar');tap('water');till('My hands are wet');sh('jar2');tap('lid');go('the jar and the lid')
    tap('pan');till('handle is dry');sh('pan');tap('item');till('All of it is under');tap('hand');go('Handle and all')
    if m:till('without a bracha');sh('kettle0');tap('kettle');till('goes right under');sh('kettle');tap('hand');go('until Sunday')
    if m:tap('jam');till('let go of the jar');tap('hand');go('the last one')
    till('Everything is home');sh('back');go('Everything is home');pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('one bracha' in t and ('kettle and the jam jar went in' in t)==m and ('candlesticks, the kettle' in t)==(not m) and 'undefined' not in t,t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
