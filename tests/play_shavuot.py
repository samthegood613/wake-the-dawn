import sys,os
from yizkor_steps import yizkor
from taps import make
from kohanim_steps import called_up,birkat
from playwright.sync_api import sync_playwright
# plays the night of Shavuot with real taps and drags: python3 tests/play_shavuot.py m,390,780 w,320,568
# m: the three books, the shiur, tea and cheesecake, and the dawn. w: the shiur missed, a nap, and the dawn. Then both go home to bed. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700)
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'v_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&d.innerHTML?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel');T=make(pg,E,sh)
    def ok(x,m):
        if not x:E.append(m);print('!',m)
    def no(t):ok(t in cap() and 'no' in (pg.get_attribute('#cap','class') or ''),f'no reason "{t}": '+cap())
    def v(k):pg.wait_for_selector(f'[data-v={k}]');pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def nx():pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(200);pg.click('#panel [data-n]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)&&document.querySelector("#fade").style.opacity!=="1"',arg=t);pg.wait_for_timeout(400)
    def box(q):
        pg.wait_for_selector(q,state='attached');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(150)
        return pg.evaluate("q=>{const e=document.querySelector(q),r=(e.querySelector('rect[fill=\"#0000\"]')||e).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]}",q)
    def hit(g):
        x,y,w,h=box(f'#shul .tp[data-g="{g}"]')
        if min(w,h)<30:E.append(f'{g} too small {w:.0f}x{h:.0f}')
        if not(0<x<W and 50<y<H-80):E.append(f'{g} out of sight {x:.0f} {y:.0f}')
        pg.mouse.click(x,y);pg.wait_for_timeout(260)
    def drag(g,to):
        x,y,w,h=box(f'#shul .hnd[data-g="{g}"]')
        if min(w,h)<30:E.append(f'{g} too small {w:.0f}x{h:.0f}')
        pg.mouse.click(x,y);pg.wait_for_timeout(180);q=f'#shul .tp:not(.hnd)[data-g="{to}"]'
        if not pg.query_selector(q):return # only one place it can go, so the tap took it there
        X,Y,_,_=box(q);pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+X)/2,(y+Y)/2,steps=4);pg.mouse.move(X,Y,steps=4);pg.mouse.up();pg.wait_for_timeout(300)
    def go(k):pg.wait_for_selector(f'#panel [data-rm={k}]');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(250);pg.click(f'#panel [data-rm={k}]');pg.wait_for_timeout(750);hit(k)
    room=lambda:(pg.wait_for_selector('#panel .pln'),pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'"),pg.wait_for_timeout(350))
    C='Leah' if who=='w' else 'Ezra';O='Daniel' if who=='w' else 'Rachel';first=[1]
    def ruth():
        go('table');hit('ruth');nx();pg.wait_for_selector('#shul .hnd[data-g=corner]',state='attached')
        if first[0]:sh('field');hit('corner');no('isn’t mine to cut');sh('corner')
        hit('cut_a');hit('cut_b');ok('Two ears fell' in cap(),'ears: '+cap())
        if first[0]:hit('ears');no('stays for the poor');sh('ears')
        hit('cut_c');drag('sheaf_a','cart');drag('sheaf_b','cart');drag('sheaf_c','cart');till('forgot one sheaf')
        if first[0]:sh('forgot');hit('sheaf_d');no('don’t go back for it')
        hit('home');till('Then Ruth comes')
        if first[0]:sh('ruth');hit('basket');ok('still barley' in cap(),'basket: '+cap())
        drag('ears','into');drag('corner','into');drag('sheaf','into');ok('not shame her' in cap(),'Boaz: '+cap());sh('boaz') if first[0] else 0
        drag('more','into');ok('ephah' in cap(),'ephah: '+cap());sh('full') if first[0] else 0
        hit('basket');v('k');ok('kindness' in cap(),'why: '+cap());v('ok')
    def chain():
        go('table');sh('desk') if first[0] else 0
        hit('avot');(pg.wait_for_selector('.page'),sh('mishnah')) if first[0] else 0
        nx();pg.wait_for_selector('#shul .hnd[data-g=scroll]',state='attached');drag('scroll','proph');no('Who received it from Moshe');sh('chain')
        for k in('yeho','elders','proph','assem'):drag('scroll',k)
        sh('passed');drag('scroll','us');till('Whom did you stay close to');v('t');v('ok')
    def ten():
        go('table');hit('ten');nx();pg.wait_for_selector('#shul .hnd[data-g=mez]',state='attached');sh('tablets');drag('mez','g3');no('isn’t one of the ten');drag('steal','g3');no('The first five');drag('steal','g7');drag('shab','g3');drag('envy','g9')
        drag('par','g4');till('good of other people');sh('ten');till('read from the Torah');v('ok')
    def ask(k):go('table');hit('avot');pg.wait_for_selector(f'[data-w={k}]');pg.wait_for_timeout(200);sh('word_'+k);pg.click(f'[data-w={k}]')
    def dawn():
        room();ok('getting light' in pan(),'dawn: '+pan());sh('blue_windows');go('tea');room();no('not tea');go('door');till('We stand on the steps');pg.wait_for_timeout(5200);sh('dawn');hit('in')
        drag('natla','L');no('right hand')
        for i in range(6):
            drag('natla','RL'[i%2])
            if i==2:sh('washing');drag('natla','R');no('change hands')
        T.say('Netilat');T.say('Asher');till('slept at home');sh('friend');hit('fr');pg.wait_for_selector('.page');sh('amen');nx();v('ok')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.wait_for_selector('[data-y=shav]');pg.click('[data-y=shav]')
    for i in range(9):
        pg.wait_for_selector('.page');last='ready' in pg.inner_text('#panel [data-n]');nx();pg.wait_for_timeout(200)
        if last:break
    room();sh('shul');ok('01:00' in pan(),'the shiur is not announced: '+pan())
    pg.mouse.move(W*.5,H*.45);pg.mouse.down();pg.mouse.move(W*(.1 if who=='m' else .9),H*.45,steps=6);pg.mouse.up();pg.wait_for_timeout(600);sh('dragged');go('tea' if who=='w' else 'door')
    if who=='m':
        till('cold on the steps');sh('steps');hit('in');room();go('hall');room();ok('begins at one' in cap(),'too early: '+cap());sh('hall_early');chain();first[0]=1;room();go('hall')
        till('no laws in it');sh('shiur');hit('basket');ok('so that Naomi could eat' in cap(),'basket: '+cap());hit('sheaf');sh('shiur_sheaf');hit('grain');hit('shoes');pg.click('[data-hb]');till('acts of kindness');v('ok')
        ruth();room();go('table');till('same line three times');sh('tired');pg.click('[data-hb]');room();go('tea');pg.wait_for_selector('#shul .hnd[data-g=cup]',state='attached');sh('tea_table');hit('urn');no('First my cup');hit('bag');hit('cup');hit('cup');no('no water');hit('urn');pg.wait_for_timeout(1500);hit('cake');sh('tea_made');hit('cup');T.say('Shehakol');hit('cake');T.say('Borei')
        till(O+' is at the tea table');sh('over_tea');v('h');ok('hadn’t seen' in cap(),'talk: '+cap());v('ok');first[0]=0;ten();ask('sinai');v('ok');v('n');v('ok');ask('yeho');v('ok');dawn()
    else:
        till('on Yom Tov I may make tea');hit('cup');hit('urn');pg.wait_for_timeout(1500);hit('bag');hit('cup');T.say('Shehakol');room();go('tea');room();ok('had my tea' in cap(),'tea twice: '+cap())
        ruth();ten();room();go('hall');room();ok('chairs are stacked' in cap(),'missed: '+cap());sh('hall_late');chain();room();go('table');till('same line');sh('tired');hit('nap');till('half past five');sh('woke');ask('sinai');till('Bartenura');v('ok');v('n');v('ok');dawn()
    def second():
        if who=='m':called_up(pg,T,E)
        yizkor(pg,sh,E,'second day of Shavuot' if who=='w' else 'back in my seat');birkat(pg,T,E)
    second();pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('Megillat Ruth' in t and ('over tea' in t and 'until the morning' in t and 'went to the Rabbi’s shiur' in t if who=='m' else 'missed the Rabbi’s shiur' in t and 'slept for a while' in t and 'begins at Sinai' in t),'end: '+t)
    # again: out of the door, and home to bed
    pg.click('#panel [data-a]');room();go('door');till('walk home to bed');hit('home');second();pg.wait_for_selector('#panel [data-b]');sh('bed');ok('home to bed' in pan(),'bed end');pg.click('#panel [data-b]');pg.wait_for_timeout(500);pg.close();return E
if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
        for a in sys.argv[1:] or['m,390,780','w,320,568']:
            k,w,h=a.split(',')
            try:E+=run(b,k,int(w),int(h))
            except Exception as x:
                E.append(f'{a} stopped: {str(x)[:500]}')
                for c in b.contexts:
                    for q in c.pages:q.screenshot(path=f'v_zstop_{k}{w}.png')
        print('ERRORS',E);b.close()
