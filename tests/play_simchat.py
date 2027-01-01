import sys,os,math
from playwright.sync_api import sync_playwright
from meal_steps import Table
from taps import make
# plays the end of Sukkot as each of them, with taps and drags on the picture, wrong things first: Hoshanot, Hoshana Rabbah, Shemini Atzeret and Simchat Torah.
# python3 tests/play_simchat.py m,390,780 w,320,568    Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(500);n[0]+=1;pg.screenshot(path=f'st_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[!e.height?9:c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,!e.height?0:innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def snap(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'st_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    T=Table(pg,E,sh,snap);K=make(pg,E,snap);tap=K.tap
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=40000);pg.wait_for_timeout(500)
    def has(t,m):ok(t in cap(),f'{m}: {cap()}')
    mid=lambda g:pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",f'#shul .tp[data-g="{g}"]')
    # pick a thing up and carry it to a place, given in the picture's own units
    def drag(g,x,y):
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_timeout(350);a=mid(g)
        z=pg.evaluate("([x,y])=>{const s=document.querySelector('#shul svg'),p=new DOMPoint(x,y).matrixTransform(s.getScreenCTM());return[p.x,p.y]}",[x,y])
        pg.mouse.move(*a);pg.mouse.down()
        for i in range(1,9):pg.mouse.move(a[0]+(z[0]-a[0])*i/8,a[1]+(z[1]-a[1])*i/8)
        pg.mouse.up();pg.wait_for_timeout(300)
    # a finger dragged round the bimah. way -1 is anticlockwise, as seen from above
    def round_(way,turns,c=(498,566,282,150)):
        cx,cy,rx,ry=pg.evaluate("([a,b,c,d])=>{const s=document.querySelector('#shul svg'),m=s.getScreenCTM(),p=new DOMPoint(a,b-60).matrixTransform(m);return[p.x,p.y,c*m.a,d*m.a]}",list(c))
        a=math.pi/2;pg.mouse.move(cx+rx*math.cos(a),cy+ry*math.sin(a));pg.mouse.down()
        for i in range(int(turns*24)):a+=way*math.pi/12;pg.mouse.move(cx+rx*math.cos(a),cy+ry*math.sin(a));pg.wait_for_timeout(40)
        pg.mouse.up();pg.wait_for_timeout(250)
    still=lambda:pg.wait_for_timeout(900)
    on=lambda:pg.evaluate("()=>{const e=document.querySelector('#shul .tp[data-g=fwd]');if(e)e.dispatchEvent(new MouseEvent('click',{bubbles:true}))}")
    # the picture has stopped moving sideways
    def home(n=0):
        pg.wait_for_selector('#shul .tp[data-g=look]',state='attached',timeout=15000);pg.wait_for_timeout(300)
    def turns(k,shot=''):
        i=0
        while k not in cap() and i<14:tap('fwd');pg.wait_for_timeout(1000);i+=1
        till(k)
        if shot:sh(shot)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=simt]')
    if who=='m':
        till('without a lulav');sh('asks');v('join');has('asked to hold the Torah','join');v('hold')
        till('open the ark');tap('ark','ark_shut');sh('ark_open');drag('sef',500,360);has('Ezra holds it','the Torah to Ezra');sh('bimah');tap('lul');tap('etr')
        till('once round');sh('ring');tap('bwd');has('anticlockwise','to the left');sh('wrongway');round_(-1,.5);sh('halfway')
        i=0
        while 'seven times' not in cap() and i<40:on();pg.wait_for_timeout(700);i+=1
        till('seven times');sh('hoshana_rabbah');tap('pew');has('haven’t started','the pew too soon');round_(1,.3);has('anticlockwise','dragged the wrong way')
        for i in range(2):tap('fwd');still()
        till('Once');tap('pew');has('seven times','the pew after one')
        for i in range(12):tap('fwd');still()
        till('Seven times');sh('seven');tap('fwd');has('last one','an eighth');tap('pew')
        till('the willows');sh('willows');tap('sid');has('no bracha','the siddur before the willows');tap('wil');sh('willow_hand')
        drag('wil',640,800);till('Once')
        for i in range(4):
            tap('wil');pg.wait_for_timeout(450)
            if i==1:sh('beating')
    else:
        till('What do I hold');sh('hold');tap('lul');till('The chazan calls');sh('hosha_page');tap('c');has('first line','the wrong line');pg.wait_for_timeout(900)
        for i,k in enumerate('abcd'):
            tap(k);pg.wait_for_timeout(900)
            if i==1:sh('hosha_two')
    till('Shemini Atzeret');sh('yard')
    drag('chal',120,800);has('Not at the table','in the house')
    drag('wine',760,1050);has('cloth goes on first','wine before the cloth');drag('cloth',760,1050);drag('chal',760,1050);sh('laying');drag('wine',760,1050);sh('laid')
    t=T.kiddush('sukkah');ok('haShemini Chag ha’Atzeret' in t and 'shehecheyanu' in t,'Kiddush of the day: '+t);ok('leishev' not in t.lower(),'Leishev in Kiddush on Shemini Atzeret')
    till('eighth day');sh('leishev');tap('card');has('don’t say Leishev','leishev');tap('bread')
    t=T.meal(dict(bread='challot',food=['soup','chick'],day=['yt'],men=0 if who=='w' else 1),who,'meal');ok('Shemini Atzeret' in t,'Ya’aleh veYavo for Shemini Atzeret: '+t[-400:])
    till('take to shul');sh('hall');drag('lul',1105,330);has('stays at home','lulav');tap('sid');tap('hat')
    till('Next is Yizkor');sh('yizkor');v('ok');v('ok');till('on their way out');pg.wait_for_timeout(700);tap('door');till('We wait outside');pg.wait_for_timeout(700);tap('door')
    till('asking for rain');sh('rain_page');tap('chai');has('feeds the living','the wrong line');tap('rain');till('until Pesach');sh('rain')
    till('clear the floor');sh('pews');tap('a');has('slides','a pew');sh('pushed')
    if who=='m':drag('b',350,250)
    else:tap('b')
    has('room to dance','the second pew');sh('cleared')
    till('every scroll');tap('ark','night_ark');sh('three')
    if who=='m':
        drag('b',592,365);has('right shoulder','the left shoulder');drag('b',705,365);has('Upright','on my shoulder');sh('mine');drag('r',500,330);tap('g')
        till('circles open');sh('hall');tap('in');till('dance round');sh('pan');home();sh('dance');tap('bwd');has('hakafot go anticlockwise','the wrong way')
        round_(-1,1.2);sh('dancing');turns('Two hakafot','ari');tap('ari');has('right shoulder','Ari');sh('ari_in');tap('flags');sh('flags');turns('Four hakafot','boy');tap('kid');sh('kid')
        turns('Six hakafot')
    else:
        for c in 'rbg':tap(c)
        till('circles open');sh('hall');tap('in');till('Come!');sh('pan');home();sh('women');tap('look');home(1);sh('look');tap('look');home()
        turns('One hakafah','scroll');tap('sef');has('kiss my fingers','the scroll');round_(-1,.8,(-335,640,255,135));turns('Two hakafot','tali');tap('tali');has('lift her up','Tali');sh('tali_up');turns('Three hakafot');tap('sef');turns('Six hakafot')
    i=0
    while 'called up' not in cap() and i<30:
        if 'Seven' not in cap():on()
        pg.wait_for_timeout(700);i+=1
    if who=='m':
        till('called up. “Daniel');sh('called');tap('bim');t=T.say();ok('asher bachar' in t,'the bracha of the aliyah: '+t)
        for i in range(3):tap('ln','yad' if i==1 else '')
        t=T.say();ok('asher natan' in t,'the bracha afterwards: '+t)
    till('small children');sh('children')
    for i in range(6):
        if i%2:tap(f'k{i}')
        else:drag(f'k{i}',500,700)
        if i==3:sh('gathering')
    if who=='m':
        till('One corner');sh('corner');a=mid('cor');pg.mouse.move(*a);pg.mouse.down();pg.wait_for_timeout(700);pg.mouse.up();has('drooping','let go early');sh('droop');pg.mouse.move(*a);pg.mouse.down();pg.wait_for_timeout(1300);sh('tallit_up');till('Amen');pg.mouse.up()
    else:till('waves');sh('wave');tap('boy');till('Amen');sh('amen')
    till('last words');sh('last');tap('cov');has('begin again at once','the cover');tap('two');till('wait a week');sh('bereshit');tap('pg')
    till('roll the first');sh('roll')
    a=mid('rol');pg.mouse.move(a[0]+W*.25,a[1]);pg.mouse.down();pg.mouse.move(a[0]-W*.25,a[1],steps=8);pg.mouse.up();pg.wait_for_timeout(600);sh('rolling')
    for i in range(7):
        if 'ready for Shabbat' in cap() or not pg.query_selector('#shul .tp[data-g=rol]'):break
        tap('rol');pg.wait_for_timeout(500)
    till('ready for Shabbat');sh('rolled')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok(('Ari held it too' if who=='m' else 'lifted Tali up') in t,'end: '+t);ok(('beat the willows' in t)==(who=='m'),'willows at the end: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
