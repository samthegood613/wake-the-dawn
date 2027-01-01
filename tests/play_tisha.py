import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Tisha B'Av with taps and drags on the picture, wrong things first. m packs little, w packs everything. python3 tests/play_tisha.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(450);n[0]+=1;pg.screenshot(path=f'tb_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    K=make(pg,E,sh);tap=K.tap
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)&&document.querySelector("#fade").style.opacity!=="1"',arg=t,timeout=40000);pg.wait_for_timeout(500)
    def has(t,m):ok(t in cap(),f'{m}: {cap()}')
    def drag(g,x,y):
        q=f'#shul .tp[data-g="{g}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(300)
        a=pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q);z=pg.evaluate("([x,y])=>{const s=document.querySelector('#shul svg'),p=new DOMPoint(x,y).matrixTransform(s.getScreenCTM());return[p.x,p.y]}",[x,y])
        pg.mouse.move(*a);pg.mouse.down()
        for i in range(1,8):pg.mouse.move(a[0]+(z[0]-a[0])*i/7,a[1]+(z[1]-a[1])*i/7)
        pg.mouse.up();pg.wait_for_timeout(300)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');sh('list');pg.click('[data-y=av]')
    till('I’m hungry now');sh('hungry');tap('sofa');has('eat properly now','one big meal');tap('table');K.meal(1,['soup','salad'],shot='meal')
    till('seudah mafseket');sh('spread')
    for bad,words in(('chicken','No meat'),('fish','No fish'),('wine','No wine')):drag(bad,420,630);has(words,bad)
    tap('egg');tap('plate');has('at least two','one thing');drag('lentils',420,630);has('Only one cooked dish','two cooked');sh('two_cooked');drag('egg',350,180);tap('egg');tap('bread');sh('plate');tap('plate')
    till('Where do I sit');sh('where');tap('tp');has('Not at the table','table with friend');sh('not_table');tap('fp');has('sits alone','floor with friend');tap('tm');has('sit low','alone at table');tap('fm')
    till('other corner');sh('corners');tap('pl');tap('bread');pg.wait_for_timeout(300);has('wash my hands','bread before washing');tap('cup','floor');K.wash();tap('bread','floor_bread');K.say('Hamotzi');tap('egg','floor_egg');x=K.say('Birkat','floor_bentsh');ok('Yerushalayim' in x,'bentshing: '+x)
    till('walk to shul');sh('bag');drag('water',985,680);has('water stays here','water')
    if who=='w':
        for k in('eichah','cushion','torch'):tap(k)
    tap('bag')
    till('five things wait');sh('five');drag('eichah',400,540);has('isn’t one of the five','Eichah');tap('cushion');has('low seat is fine','cushion')
    for k in('water','cream','soap'):tap(k);pg.wait_for_timeout(300)
    sh('away');drag('leather',400,540);has('The fifth is for married people','the fifth')
    till('in my socks');sh('shoes');tap('leather');has('leather too','leather');tap('canvas' if who=='m' else 'rubber');till('No leather in them');sh('canvas')
    till('turn down the lights');sh('lamps');tap('l1');tap('l4','lamp_one');tap('l2')
    if who=='m':till('curtain comes off');sh('curtain');tap('cur')
    till('Where do I sit');sh('seats');tap('pew');has('We sit low','pew');tap('chair' if who=='m' else 'cushion')
    v('bright');has('don’t greet','bright');v('none');has('answer softly','silent');sh('greet');v('soft')
    till('read Eichah');ok(('torch' if who=='w' else 'didn’t bring a book') in cap(),'eichah: '+cap());sh('eichah');tap('b');has('isn’t there yet','ahead of the reader')
    for i,k in enumerate('abc'):
        tap(k)
        if i==1:sh('eichah_two')
        pg.wait_for_timeout(1700)
    till('from the shelf');sh('shelf');tap('fun');has('only learn sad things','cheerful');tap('git' if who=='m' else 'mel');till('turn over the stones');has('Gittin' if who=='m' else 'Melachim','book');sh('stones')
    for i,k in enumerate(('beitar','wild','one','two','plough')):
        tap(k)
        if i in(0,4):sh('stone_'+k)
    till('cold to someone');sh('kind');v('write' if who=='m' else 'think');till('put out the light');sh('light');tap('can');sh('dark')
    if who=='w':till('Here, or in shul');sh('morning');tap('door' if H>700 else 'home')
    else:till('take for Shacharit');sh('things');tap('tef');has('until Mincha','tefillin in the morning');tap('sid');tap('kin')
    if who=='m' or H>700:pg.wait_for_selector('#shul .tp[data-g=me]',timeout=40000);pg.wait_for_timeout(900);sh('shul_by_day');tap('me')
    till('say kinot');sh('kinot');tap('turn');pg.wait_for_timeout(800);sh('kinot_two');tap('turn');pg.wait_for_timeout(900);tap('turn')
    till('How long do I sit low');sh('midday');tap('chair');has('until midday','too early')
    for i in range(3):tap('clock')
    till('It’s midday');sh('noon');tap('chair');till('From now on I may sit');sh('up')
    if who=='m':till('curtain goes back');sh('curtain_back');tap('ark');till('take up first');sh('mincha');tap('sid');has('waited since this morning','siddur first');tap('tef');till('I put on my tefillin');sh('tefillin_on')
    till('add Nachem');sh('nachem');tap('shom');has('Aneinu','the wrong bracha');tap('yer')
    till('I’m thirsty');sh('dusk');tap('water');has('three stars','too soon')
    for i in range(3):tap('win');pg.wait_for_timeout(250)
    has('The fast is over','stars');sh('stars');tap('chick');has('no meat','chicken after');tap('wine');has('drink no wine','wine after');tap('water');K.snack([('water','Shehakol')],[],'water');K.snack([('apple','etz')],['Nefashot'],'apple');tap('pair');sh('shoes_on')
    if who=='m':till('write to them');sh('phone');tap('send')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok('bread and a hard-boiled egg' in t,'meal: '+t);ok(('canvas' if who=='m' else 'rubber') in t,'shoes: '+t);ok(('wrote to someone' if who=='m' else 'still thinking') in t,'kind: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
