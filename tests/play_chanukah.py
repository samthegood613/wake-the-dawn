"""Lighting for Chanukah in my window, by hand: the third night and the eighth, or the first and then the Tenth of Tevet, after the first and the eighth (the shop and the show are in play_chanukahshow.py and play_chagim.py).
python3 tests/play_chanukah.py m,390,780,3 w,320,568,1 m,390,780,8. Prints ERRORS [] if all is well"""
import sys,os
from playwright.sync_api import sync_playwright
from taps import make
def run(b,who,W,H,N,E):
    c=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=True,device_scale_factor=2);pg=c.new_page();pg.set_default_timeout(20000);n=[0];pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    cap=lambda:pg.inner_text('#cap')
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(600);pg.screenshot(path=f'cn_{who}{W}_{N}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&e.height?e.top-c.bottom:9,innerHeight-e.bottom-79,document.documentElement.scrollWidth-innerWidth]}")
        if not(r[0]>-1 and (r[1]>-1 or not pg.inner_text('#panel')) and r[2]<2):E.append(f'{k} does not fit {r}')
    T=make(pg,E,sh);tap=T.tap
    def says(t,red=None):
        try:pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t,timeout=8000)
        except Exception:E.append(f'wanted "{t}", got "{cap()}"');return
        if red is not None and red!=('no' in (pg.get_attribute('#cap','class') or '').split()):E.append(f'red outline wrong at "{t}"')
    def drag(a,z):
        r=pg.evaluate("([a,z])=>[a,z].map(k=>{if(Array.isArray(k)){const q=new DOMPoint(...k).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[q.x,q.y]}const r=document.querySelector(`#shul .tp[data-g='${k}'] rect:last-of-type`).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})",[a,z]);(x,y),(u,v)=r
        pg.mouse.move(x,y);pg.mouse.down()
        for i in range(1,9):pg.mouse.move(x+(u-x)*i/8,y+(v-y)*i/8);pg.wait_for_timeout(25)
        pg.mouse.up();pg.wait_for_timeout(300)
    walk=lambda k:(pg.evaluate("k=>{const s=document.querySelector('#shul svg'),e=s.querySelector(`.tp[data-g=\"${k}\"]`).getBoundingClientRect(),x=parseFloat(s.style.left)+innerWidth/2-(e.left+e.width/2);s.style.transition='none';s.style.left=Math.min(0,Math.max(innerWidth-s.getBoundingClientRect().width,x))+'px'}",k),pg.wait_for_timeout(200),tap(k))
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("w=>{localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_learnt_'+w,'[\"chan\"]');['dawn_jud_','dawn_p_jud_'].forEach(k=>localStorage.setItem(k+w,'{\"chan\":1}'))}",who);pg.reload()
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=chan]');pg.wait_for_selector('.nights');sh('which');pg.evaluate("seenShow.add(showKey('jug'))") if pg.evaluate("typeof seenShow!=='undefined'") else None
    pg.click(f'.nights [data-n="{N}"]');pg.wait_for_timeout(700)
    if 'puppet' in cap():pg.click('#panel [data-v=no]')
    says('put my menorah');tap('men');says('people see it')
    for k,t,r in(('shelf','up there',True),('tab','street could see',True),('door','opposite the mezuzah',False)):walk(k);says(t,r)
    sh('where');walk('win')
    # getting ready, badly and then well
    says('get my menorah ready');tap('match');says('candles in first');tap('c1');says('from a box first');tap('bday');tap('c2');sh('ready0');tap('match');says('wind would blow',True);tap('win');says('no wind');sh('shut')
    tap('match');says('few minutes',True);tap('c2');tap('box');tap('c2');tap('match');says('high place',True);tap('c0');tap('match')
    if N==1:says('no gaps',True);drag('c2','c1')
    elif N==8:
        says('need 8',True)
        for i in(1,3,4,5,6,7,8):tap(f'c{i}')
    else:
        says(f'need {N}',True);tap('c4');N>2 and tap('c3');tap('match');says('no gaps',True);tap('c4');tap('c1')
    tap('match');says('still light',True);sh('dusk');tap('sky');says('stars are out');sh('stars');tap('match')
    says('light first');tap(f'c{N}');says('shamash comes first',True);sh('match');tap('c0');says('may use its light');tap('c1');says('brachot first',True);sh('shamash');tap('sid')
    # the brachot for tonight
    pg.wait_for_selector('[data-b]');says('Which brachot');pg.click('[data-b="0"]');pg.click('[data-ok]');says('every night',True);pg.click('[data-b="1"]')
    if N==1:pg.click('[data-ok]');says('one more',True);pg.click('[data-b="2"]')
    else:pg.click('[data-b="2"]');pg.click('[data-ok]');says('only for the first',True);pg.click('[data-b="2"]')
    sh('brachot');pg.click('[data-ok]');x=T.say()
    if ('hecheyanu' in x)!=(N==1):E.append('Shehecheyanu on the wrong night')
    if N>1:says('light first');tap('c1');says('new one comes first',True)
    tap(f'c{N}');T.go();T.say('Hanerot');done=1
    for i in range(N-1,0,-1):
        pg.wait_for_timeout(1100)
        if i==N-2 and N>2 and N%2:says('gone out');tap(f'c{N}');says('may not use a Chanukah light',True);sh('out');tap('match');says('with a match')
        tap(f'c{i}')
    # the rooms afterwards
    says('half an hour');sh('room');walk('d');says('only look at them',True);walk('lamp');says('lamp is on');sh('lamp');walk('d');pg.wait_for_selector('[data-p=mine]')
    for _ in range(3 if N==3 else 1):
        pg.click('[data-s]');pg.click('[data-p=mine]');pg.click('[data-s]');pg.wait_for_function("()=>document.querySelector('#wt').innerText.includes('stands for')",timeout=9000);w=pg.inner_text('#wt');sh('dreidel')
        if 'Shin' in w:pg.click('[data-p=mine]')
        elif 'Nun' not in w:pg.click('[data-p=mine]');pg.click('[data-p=pot]')
        if 'next spin' not in pg.inner_text('#wt'):E.append('gelt: '+pg.inner_text('#wt'))
    pg.click('[data-x]');says('great miracle');walk('m');T.say('Ma');walk('out');says('from the street');sh('street');tap('win');says('Anyone who' if N>1 else 'One light');tap('in')
    if N!=8:
        walk('k');says('oil is hot');tap('b0');drag('b1',[370,300]);tap('b0');says('All of them');tap('b2');tap('b3');says('turn them');sh('pan')
        for i in range(4):tap(f'b{i}')
        says('lift them')
        for i in range(4):tap(f'b{i}')
        says('Now the jam');sh('plate');pg.wait_for_timeout(100)
        for i in range(3):tap('jam');tap(f'j{i}')
        tap('jam');says('sugar');tap('sugar');says('have one now');sh('doughnuts');tap('b2')
        pg.click('#panel [data-v=hamotzi]');says('fried in oil',True);sh('bracha');pg.click('#panel [data-v=mezonot]');T.say('Mezonot')
        for i in range(3):tap('dn')
        pg.click('#panel [data-v=hamichyah]');T.say('');says('fried in oil')
    sh('night');pg.click('[data-hb]');pg.wait_for_selector('#panel [data-b]');sh('end')
    # a week later: the Tenth of Tevet
    if N!=3:
        go=lambda t:(pg.wait_for_selector(f'#panel .btn:has-text("{t}")'),pg.wait_for_timeout(250),pg.click(f'#panel .btn:has-text("{t}")'),pg.wait_for_timeout(250))
        if N==8:go('Another night');pg.wait_for_selector('.nights');sh('which2');pg.click('[data-tv]')
        else:pg.evaluate("w=>openYear(w,'tevet')",who)
        says('Chanukah was a week ago');sh('tevet_night');go('Get ready')
        if N==8:go('sleep until');go('Sleep');says('04:15');says('while I was asleep');go('Get up')
        else:
            go('wake early')
            for i in range(12):go('Earlier')
            go('Set the alarm');says('04:00');go('Put them');go('Sleep');says('My alarm wakes me');sh('tevet_early');tap('rusk');T.say('Mezonot');tap('glass');T.say('Shehakol');T.say();T.say();go('Morning')
        says('still open');sh('siege0');tap('a');says('with his army');tap('c');says('all round');tap('b');says('Every road is shut');sh('siege');go('Start')
        says('other sad things');sh('table0')
        for k,t in(('gr','Greek'),('ez','Ezra'),('can','Kaddish')):tap(k);says(t)
        sh('table1');go('Carry on');says('sun has set');tap('rusk');says('Not yet',True)
        for i in range(3):tap('star');pg.wait_for_timeout(300)
        says('fast is over');sh('stars');tap('rusk');T.say('Mezonot');pg.wait_for_timeout(500);tap('glass');T.say('Shehakol');pg.wait_for_selector('#panel [data-b]');sh('tevet_end')
    c.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780,3','w,320,568,1','m,390,780,8']:
        k,w,h,*z=a.split(',')
        try:run(b,k,int(w),int(h),int((z or[3])[0]),E)
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:400]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'cn_stop_{k}{w}.png');print(q.inner_text('#cap'),'|',q.inner_text('#panel')[:200])
                c.close()
    print('ERRORS',E);b.close();sys.exit(1 if E else 0)
