import sys,os
from playwright.sync_api import sync_playwright
from taps import make
# plays the eruv: python3 tests/play_eruv.py m,390,780 w,320,568
# The third word is what the paydays gave: rabbi (nothing was given, and the Rabbi lifts the matzot), lift (nine poles, and I lift them), quiet (I'm asked, and I say no).
# m is rabbi and w is lift unless it says otherwise. Each way draws its own map. m,390,780,lesson stops when the lesson is over, and m,390,780,map when the map is. Prints ERRORS [] if all is well
OUT=os.environ.get('SHOTS','.')
WAY={'rabbi':(0,'',[5,6,7,8,13,18,19,24,23,22,21,16,15,10,5],'Nineteen'),'lift':(2,1,[1,2,3,4,9,14,19,24,23,22,21,16,11,6,1],'Twenty-five'),'quiet':(1,1,[1,2,3,8,13,18,19,24,23,22,21,16,11,6,1],'Eighteen')}
def run(b,who,W,H,way,stop=''):
    give,hon,loop,homes=WAY[way];pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];n=[0]
    pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");give and pg.evaluate("([w,g])=>localStorage.setItem('dawn_gave_'+w,JSON.stringify({1:{eruv:g}}))",[who,give]);pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    def sh(k):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'{OUT}/eruv_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap'),b=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();return d.innerHTML?[p.top,p.bottom,b,innerHeight]:null}")
        if r:ok(r[1]<=r[3]-76,f'{k}: the panel is low {r}');ok(r[0]>=r[2]-2,f'{k}: the panel is over the words {r}')
    T=make(pg,E,lambda k:None);tap=T.tap
    def till(t):pg.wait_for_function("t=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(t)&&getComputedStyle(document.querySelector('#fade')).opacity<.05",arg=t,timeout=30000);pg.wait_for_timeout(350)
    def no(g,t,p=''):
        tap(g)
        if p:tap(p)
        ok(t in cap(),f'{g} {p}: '+cap());ok(red(),f'{g} has no red outline')
    def put(g,p,t=''):
        tap(g)
        if p and pg.query_selector(f'#shul .tp[data-g="{p}"]:not(.hnd)'):tap(p)
        if t:ok(t in cap(),f'{g} {p}: '+cap());ok(not red(),'red on a right answer: '+cap())
    def go(t,v='ok'):till(t);ok(not red(),'red on a right answer: '+cap());pg.click(f'#panel [data-v={v}]');pg.wait_for_timeout(260)
    def chat(t,i,k=''):
        till(t)
        if k:sh(k)
        pg.click(f'#panel [data-r="{i}"]');pg.wait_for_selector('#panel [data-r=x]:visible',timeout=9000);pg.wait_for_timeout(1500);pg.click('#panel [data-r=x]')
    def lesson():
        sh('board');put('a','l','other side');put('b','r','Where does it go');no('str','isn’t a doorway','side');put('str','top','counts as a wall');sh('doorway');put('door','','ten tefachim');sh('wall')
        no('low','lower than ten');put('bank','','within four amot');put('fence','','second is bread');sh('bread');put('bread','in','we may carry')
    # the map: the corners in the page
    at=lambda x,y:pg.evaluate("([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[p.x,p.y]}",[x,y])
    def corner(i):return at(*N[i])
    def drag(l,slow=6):
        pg.mouse.move(*corner(l[0]));pg.mouse.down()
        for i in l[1:]:pg.mouse.move(*corner(i),steps=slow);pg.wait_for_timeout(15)
        pg.mouse.up();pg.wait_for_timeout(200)
    def edge(a,b):x,y=corner(a);X,Y=corner(b);pg.mouse.click((x+X)/2,(y+Y)/2);pg.wait_for_timeout(120)
    N=[[70,150],[262,128],[452,142],[640,160],[828,150],[72,330],[254,322],[450,336],[642,328],[830,344],[68,520],[250,514],[448,526],[650,520],[832,534],[72,706],[260,700],[446,710],[640,704],[830,714],[70,884],[260,898],[450,890],[640,902],[828,890]]
    er=lambda k:(pg.click(f'#panel [data-er={k}]'),pg.wait_for_timeout(250))

    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=eruv]')
    chat('draw the map',0,'rabbi');tap('book');pg.wait_for_selector('#panel .pg7');i=0
    while pg.query_selector('#panel .pg7'):i+=1;sh(f'page{i}');pg.click('#panel [data-nx]');pg.wait_for_timeout(300)
    till('a street between');lesson()
    if stop=='lesson':return E
    # ---- the map
    till('our side of town');sh('town');go('our side of town');till('I draw the line');sh('map');ok(('Seven','Eight','Nine')[give]+' poles' in cap() or (('nine' if give>1 else 'eight')+'' if give else 'seven')+' poles' in cap(),'poles: '+cap())
    er('ok');ok('no line on the map' in cap() and red(),'empty: '+cap())
    pg.mouse.click(*at(N[6][0]+60,N[6][1]+70));pg.wait_for_timeout(250);ok('Our home' in cap(),'our home: '+cap());sh('us')
    edge(21,22);ok('sea wall' in cap(),'the sea wall: '+cap());edge(21,22);ok('rub' in cap(),'rubbed out: '+cap())
    edge(6,7);ok('pole at each end' in cap(),'a road: '+cap());er('ok');ok('come back to where it began' in cap() and red(),'open: '+cap());sh('open');er('un')
    drag([6,7,8,13,12,11,6]);ok('inside' in cap(),'a small one: '+cap());er('ok');ok('shul is outside' in cap() and red(),'no shul: '+cap());sh('no_shul')
    # back along the same way, and it is rubbed out
    for _ in range(6):er('un')
    # round every street there is: not enough poles
    drag([0,1,2,3,4,9,14,19,24,23,22,21,20,15,10,5,0]);er('ok')
    if not give:ok('no pole for it' in cap() and red(),'too long: '+cap());sh('too_long')
    for _ in range(16):er('un')
    if who=='m':drag(loop)
    else:
        for a,c in zip(loop,loop[1:]):edge(a,c)
    ok(homes+' homes are inside' in cap(),'homes: '+cap());sh('mine');er('ok');go(homes+' homes')
    if stop=='map':return E
    # ---- the five places
    def place(k,t,f):
        pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',timeout=25000);tap(k);pg.wait_for_timeout(400)
        if 'My line doesn’t use' in cap():pg.click('#panel [data-v=ok]')
        till(t);sh(k);f();pg.wait_for_timeout(400);sh(k+'_done')
    till('Where do we begin');sh('walk')
    place('sea','Is it high enough',lambda:put('stick','wall','higher than the stick'))
    def W_():
        put('rope','g1','shorter than the rope');pg.wait_for_timeout(1500);put('rope','g3','doesn’t reach');sh('rope');pg.wait_for_timeout(2300);put('rope','g2');pg.wait_for_timeout(1500);put('rope','g4');till('a post at each side');no('post0','small enough already','g1');put('post0','g3');put('post1','g3');put('wire','over','over the top of them')
    place('walls','seen from above',W_)
    def R_():
        tap('side');pg.wait_for_timeout(450);ok('At its side' in cap() and red(),'side: '+cap());pg.wait_for_timeout(1100)
        if who=='m':
            x,y=at(520,690);X,Y=at(700,372);pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+X)/2,Y+20,steps=8);sh('road_up');pg.mouse.move(X,Y,steps=8);pg.mouse.up();pg.wait_for_timeout(600)
        else:tap('top');pg.wait_for_timeout(600)
        ok('Over the top' in cap() and not red(),'over: '+cap())
    place('road','The road is open',R_)
    def T_():no('post','can’t tell by eye','under');put('plumb','wire','straight down');no('post','hangs further out','pole');sh('tel_no');put('post','under','exactly under')
    place('tel','telephone wire',T_)
    def B_():no('tall','First I measure','end');put('long','foot','four amot');no('tall','only beginning','foot');put('tall','end','higher than the stick')
    place('bank','bank is steep',B_)
    # ---- the matzot
    till('bread for two meals');sh('matzot');[put(f'm{i}','box') for i in range(3)];sh('box');till('rented us the streets');sh('hall');go('rented us')
    if hon:till('on behalf of all');sh('asked');go('on behalf','me' if way=='lift' else 'rb')
    if way=='lift':T.say('bracha on the eruv');till('I lift them');sh('lift');tap('box');pg.wait_for_selector('#panel .lines',timeout=15000);sh('lifted');T.say('What the eruv does')
    else:
        if way=='quiet':go('Then I will')
        go('In many communities');till('mitzvat eruv');sh('bracha');pg.click('#panel [data-am]');till('He lifts them');sh('lifted');go('He lifts them')
        for i in range(5):pg.wait_for_selector('#panel [data-am]');i or sh('words');pg.click('#panel [data-am]');pg.wait_for_timeout(200)
    till('There’s an eruv round '+homes.lower());sh('up');go('There’s an eruv')
    # ---- every week
    chat('The eruv is up',0,'friday');till('What comes to shul');sh('shelf')
    for k,t in(('phone','muktzeh'),('wallet','Money is muktzeh'),('umb','putting up a tent')):no(k,t)
    sh('shelf_no')
    for k in('siddur','bottle','nappy','key','bear'):put(k,'pram')
    sh('basket');pg.click('#panel [data-hb]');till('Our gate');sh('gate')
    if who=='m':
        x,y=at(440,736);X,Y=at(840,736);pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+X)/2,y,steps=6);sh('pushing');pg.mouse.move(X,y,steps=8);pg.mouse.up()
    else:tap('go')
    pg.wait_for_timeout(900);ok('out of the gate' in cap(),'the gate: '+cap());till('Mr and Mrs Kaplan');sh('kaplan');tap('door');ok('First I say' in cap(),cap());tap('kap');go('three years');tap('door');ok('ramp' in cap(),cap());tap('pram');ok('bottle' in cap(),cap());sh('open_door');go('bottle')
    till('We daven with everyone');sh('shul');go('We daven');till('A branch has come down');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(200);ok('however small' in pan(),'small things: '+pan());sh('down');chat('A branch',1)
    till('I empty the basket');sh('empty');no('siddur','Only the key','belt');no('key','buckle of my belt','shelf');put('siddur','shelf');put('bottle','shelf');put('nappy','shelf');put('key','belt','stays at home tomorrow');sh('pockets')
    till('nothing in');sh('walk2');go('nothing in');chat('The wire is mended',1)
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok(homes.lower()+' homes' in t and 'pockets were empty' in t and not any(x in t.lower() for x in('score','well done','honour','proud')),'end: '+t)
    ok(not pg.evaluate("document.documentElement.innerText.includes('undefined')"),'undefined on the screen');pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*w=a.split(',');w=w[0] if w else '';E+=run(b,who,int(W),int(H),w if w in WAY else('rabbi' if who=='m' else 'lift'),w)
    b.close();print('ERRORS',E)
