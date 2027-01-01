"""The end of the day: python3 tests/play_evening.py m,390,780 w,320,568. The phone goes on the shelf, the planets don't count, three small stars do.
Daniel davens Ma’ariv in shul and Rachel at home, with a mistake in each. Then Shema in bed, Hamapil and the lamp. A last ,plain goes straight to bed with the phone beside me."""
import sys,os
from playwright.sync_api import sync_playwright
from taps import make
BAD=[]
def run(b,who,W,H,plain):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=BAD;E.clear();pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def ok(x,m):
        if not x:E.append(m)
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(500);pg.screenshot(path=f'ev_{who}{W}_{n[0]:02}_{k}.png')
        o=pg.evaluate("()=>[...document.querySelectorAll('#cap,#panel')].filter(e=>e.innerHTML&&getComputedStyle(e).display!='none').map(e=>e.getBoundingClientRect()).filter(r=>r.width&&(r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight-79)).length")
        if o:pg.wait_for_timeout(700);o=pg.evaluate("()=>[...document.querySelectorAll('#cap,#panel')].filter(e=>e.innerHTML&&getComputedStyle(e).display!='none').map(e=>e.getBoundingClientRect()).filter(r=>r.width&&(r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight-79)).length")
        if o:E.append(k+': the words or the buttons are off the screen')
    T=make(pg,E,sh);cap=lambda:pg.inner_text('#cap');red=lambda:'no' in (pg.get_attribute('#cap','class') or '').split()
    till=lambda t:pg.wait_for_function('t=>document.querySelector("#cap").innerText.includes(t)',arg=t)
    def no(g,t):T.tap(g);ok(t in cap() and red(),f'{g}: no reason in a red outline: '+cap())
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('#who [data-c1=eve]')
    till('going down');sh('home');bed=lambda:(pg.wait_for_selector('#panel [data-hb]'),pg.wait_for_timeout(300),pg.click('#panel [data-hb]'))
    if not plain:
        no('sid','Is it night yet?')
        T.tap('phone')
        for i in range(3):pg.wait_for_selector('#panel [data-say]');pg.wait_for_timeout(250);sh(f'phone{i+1}') if i!=1 else None;pg.click('#panel [data-say]')
        pg.wait_for_timeout(500);T.tap('phone');till('on the shelf');sh('shelf')
        T.tap('win');till('I look out');no('pl0','planet');sh('planet');no('pl1','planet')
        for i in range(3):pg.wait_for_selector('#shul .tp[data-g=star]',timeout=9000);pg.wait_for_timeout(700);T.tap('star')
        till('night');sh('stars');till('It’s night.')
        if who=='m':
            T.tap('keys');pg.wait_for_selector('#shul .tp[data-g=all]');sh('barchu');T.tap('all')
        else:T.tap('sid')
        till('go down the page');sh('siddur');no('so','Two brachot come before');T.tap('ma');T.tap('oh');T.tap('sh');till('right hand');sh('eyes');T.tap('eyes');till('echad');sh('covered');till('Two more');T.tap('ga');T.tap('so')
        T.tap('all','le_olam') if who=='m' else 0;till('Next is the Amidah');no('fwd','First I step back');[T.tap('bck') for i in range(3)];sh('back3');no('bck','That was three');[T.tap('fwd') for i in range(3)];till('feet are together');sh('amidah')
        # asking for rain, or not, by the date of the nearest Tuesday
        till('the bracha for the year');win=pg.evaluate("()=>{const d=evTue();if(d.getDay()!==2||d-new Date()>7*864e5)throw'not the next Tuesday';return rainTime(d,1)}");sh('rain');no('dry' if win else 'wet','winter in Israel');T.tap('wet' if win else 'dry');T.tap('kol' if win else 'yrs');sh('rain2');pg.click('#panel [data-hb]')
        if who=='m':pg.wait_for_selector('#shul .tp[data-g=all]');T.tap('all','aleinu')
        till('I’ve davened Ma’ariv');sh('after')
    bed();till('ready for bed');sh('bedroom');T.tap('lamp');ok('bed first' in cap(),'the lamp before I am in bed: '+cap());T.tap('bed');till('sit up');sh('sit')
    if plain:
        no('lamp','Shema first');bed();T.tap('lamp')
    else:
        no('lamp','Shema first');T.tap('sid');x=T.say('Shema in bed','shema');ok('ne’eman' in x and 'mezuzot' in x,'Shema is not whole');till('next page');no('lamp','Hamapil first')
        T.tap('sid');x=T.say('Hamapil','hamapil');ok('bichvodo' in x,'Hamapil is not whole');till('straight to sleep');sh('said');T.tap('lamp')
    till('put out the lamp');ok(('Modeh Ani' if who=='m' else 'Modah Ani') in cap(),'tomorrow: '+cap());sh('dark')
    pg.wait_for_selector('#who [data-tb=day]',timeout=9000);sh('end')
    ok(pg.evaluate("()=>document.querySelector('#lids').className")=='open','my eyes stay closed')
    print(who,W,H,'ERRORS',E);pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for a in sys.argv[1:]:
        w,W,H,*x=a.split(',')
        try:run(b,w,int(W),int(H),'plain' in x)
        except Exception as q:print(a,'ERRORS',BAD,'stopped:',str(q)[:400])
    b.close()
