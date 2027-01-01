import sys,os
from playwright.sync_api import sync_playwright
from meal_steps import Table
from taps import make
# plays Sukkot with taps and drags on the picture, wrong things first: m builds by the wall with a roof that is too thick and buys the etrog that grew without a tip,
# w builds on the lawn and borrows a set in shul. python3 tests/play_sukkot.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k,scrolls=False):
        pg.wait_for_timeout(450);n[0]+=1;pg.screenshot(path=f'sk_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();if(!e.height)return[9,9,0];const dv=d.querySelector('.dev');return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,dv?0:d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or (r[2]>2 and not scrolls):E.append(f'{k} does not fit {r}')
    def snap(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'sk_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    T=Table(pg,E,sh,snap);K=make(pg,E,snap);tap=K.tap
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)&&document.querySelector("#fade").style.opacity!=="1"',arg=t,timeout=40000);pg.wait_for_timeout(450)
    def has(t,m):ok(t in cap(),f'{m}: {cap()}')
    def press(s):pg.wait_for_selector(s);pg.wait_for_timeout(150);pg.click(s);pg.wait_for_timeout(150)
    spot='wall' if who=='m' else 'lawn';X,Y,Z=(800,1030,.55) if who=='m' else (758,1262,1.06)
    def drag(g,x,y,raw=0):
        if not raw:x,y=X+x*Z,Y+y*Z
        q=f'#shul .tp[data-g="{g}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(300)
        a=pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q);z=pg.evaluate("([x,y])=>{const s=document.querySelector('#shul svg'),p=new DOMPoint(x,y).matrixTransform(s.getScreenCTM());return[p.x,p.y]}",[x,y])
        pg.mouse.move(*a);pg.mouse.down()
        for i in range(1,8):pg.mouse.move(a[0]+(z[0]-a[0])*i/7,a[1]+(z[1]-a[1])*i/7)
        pg.mouse.up();pg.wait_for_timeout(300)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');ok(pg.locator('[data-y=suk]').count()==1,'no Sukkot on the chapter page');pg.click('[data-y=suk]')
    till('Where shall I build');sh('yard');tap('tree');has('branches','tree');sh('tree');tap('roof');has('house','roof');sh('roof');tap(spot)
    till('goes up first');sh('first');drag('palm',0,-250);has('Walls first','roof first')
    drag('sheet',0,-250);has('flaps','sheet');sh('sheet');tap('palm');has('wall that flaps','roof on the sheet')
    if who=='m':
        tap('canvas');has('along the top','canvas');sh('canvas');tap('canvas');tap('palm');has('fastened well','loose canvas');sh('loose');tap('rope')
    else:
        tap('wood');has('80 cm','boards');tap('palm');has('Two walls aren’t enough','two walls');drag('wood',0,-250);tap('wood');drag('wood',0,-250);has('Four walls','four')
    sh('walls');tap('palm')
    till('What goes on the roof');sh('pile');tap('tab');has('something on top','nothing on top')
    for k,w in(('plastic','grow from the ground'),('iron','never grew'),('vine','still growing'),('door','Somebody made it'),('card','cardboard')):
        drag(k,20,-420) if k in('plastic','vine') else tap(k);has(w,k)
        if k=='vine':sh('vine')
    drag('bamboo',20,-420);tap('palm');has('More sun','thin');tap('tab');has('more sun than shade','too thin');sh('thin')
    for i in range(6):tap('palm')
    has('Hardly any light','thick');tap('tab');has('Some say','too thick');sh('thick')
    if who=='w':tap('off');tap('off');sh('good')
    tap('tab')
    till('Decorating');sh('hang')
    for i,k in enumerate(('chain','pics','lights') if who=='m' else ('chain','fruit','lights','pics')):tap(k) if i else drag(k,20,-350)
    sh('decorated');tap('phone')
    press('[data-sd]');pg.wait_for_selector('[data-pd]');sh('rabbi');t=pan()
    if who=='m':
        ok('beside the neighbours' in t and 'little of a third' in t and 'very thick' in t and 'Canvas' in t,'rabbi: '+t);press('[data-pd]')
        till('too thick');sh('thinning');tap('off');tap('phone');has('rain couldn’t','still thick');tap('off');tap('phone')
        press('[data-sd]');pg.wait_for_selector('[data-pd]');ok('It’s a kosher sukkah' in pan(),'fixed: '+pan());press('[data-pd]')
    else:ok('Open lawn' in t and 'Four walls' in t and 'kosher sukkah' in t,'rabbi: '+t);press('[data-pd]')
    till('Judaica shop');sh('shop')
    for k,w in(('broken','completely'),('spot','glance'),('small','big as an egg')):tap('e_'+k);sh(k);tap('give');has('Not that one',k);ok(w in cap(),k+': '+cap())
    for k in('scab','never','fine'):tap('e_'+k);sh(k);tap('back');has('look at next',k)
    tap('e_never' if who=='m' else 'e_fine');tap('give');till('without a tip' if who=='m' else 'third more');sh('chosen')
    if who=='m':
        till('I bind the lulav');sh('bind');tap('etr');has('isn’t tied in','tying the etrog');tap('h1');drag('a1',450,500,1);tap('tie');has('three hadassim and two aravot','tied too soon');sh('binding')
        for k in('h2','h3','a2'):tap(k)
        tap('tie');sh('bound')
    till('Chag sameach');sh('night');ok(('not obliged' in cap())==(who=='w'),'obliged: '+cap());tap('go');till('Leah and Josh');sh('friends');tap('up')
    # Kiddush at the table in the sukkah, with Leishev before Shehecheyanu, and then the whole meal
    def order():till('two more brachot');sh('ask');tap('shehe');has('Leishev comes first','order');tap('leish')
    t=T.kiddush('kiddush',order);ok('Chag haSukkot' in t and 'mekadesh Yisrael vehazmanim' in t,'Kiddush of the day: '+t);ok(0<t.find('leishev basukkah')<t.find('shehecheyanu'),'Leishev comes before Shehecheyanu: '+t[-500:])
    till('How much');sh('olive');tap('crumb');has('size of an olive','crumb');tap('olive')
    t=T.meal(dict(bread='challot',food=['soup','chick'],day=['yt'],men=1 if who=='w' else 2),who,'meal');ok('Chag haSukkot' in t,'Ya’aleh veYavo for Sukkot: '+t[-400:]);ok(T.said.count('The bracha for the sukkah')==0,'Leishev was said twice')
    till('still hungry');sh('apple');v('yes');has('aren’t eaten','yes');v('leave')
    if who=='w':till('on condition');sh('offer');v('take')
    till('just before Hallel');sh('hands');tap('sid');has('one in each hand','siddur first');tap('bun');tap('lh');has('right hand','lulav in the left');drag('bun',390,260,1);sh('away');drag('etr',110,260,1);tap('sid');has('isn’t towards me','spine');tap('bun');has('towards me','turned');tap('sid');has('upside down','etrog');tap('etr');sh('ready');tap('sid')
    t=K.say('lulav');ok('al netilat lulav' in t and 'shehecheyanu' in t,'the brachot: '+t)
    till('bring the two together');tap('etr');till('I face north');sh('wave');tap('n');has('East comes next','order')
    for k in 'eswnud':
        tap(k)
        if k=='s':snap('tilt')
        pg.wait_for_timeout(1100)
    till('We sing all of Hallel');sh('hallel');tap('hatz');has('Not at that one','hatzlicha');tap('hosh');tap('hodu')
    if who=='w':till('give her set back');sh('give');tap('give');sh('given')
    till('one of the middle days');sh('lunch');tap('bread');has('wash my hands','bread first');tap('cup');K.wash();tap('card');has('bracha on the food','Leishev first');tap('bread');K.say('Hamotzi');tap('bread');has('Before I eat','eating first');sh('leishev');tap('card');t=K.say('sukkah');ok('leishev basukkah' in t,'Leishev: '+t);tap('bread');t=K.say('Birkat');ok('Chag haSukkot' in t,'Ya’aleh veYavo at lunch: '+t)
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    for w in(('beside the tall wall','two walls and a bit','grew without a tip','thinned the roof','waved my lulav') if who=='m' else ('on the open lawn','four walls','clean, well-shaped','borrowed a set')):ok(w in t,f'end lacks {w}: {t}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',')
        try:E+=run(b,who,int(W),int(H))
        except Exception as x:E.append(f'{a} stopped: {str(x)[:600]}')
    b.close();print('ERRORS',E)
