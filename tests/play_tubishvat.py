import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Tu Bishvat: m brings dates, with worms in two of them, and leaves the tree a little crooked, w brings all the fruit, with a worm in one date, and sets it straight.
# m,390,780,bare brings nothing of the seven kinds. python3 tests/play_tubishvat.py m,390,780 w,320,568. Prints ERRORS [] if all is well
def run(b,who,W,H,bare=False):
    dts=not bare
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
    K=make(pg,E,sh)
    def pt(x,y):return pg.evaluate("([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[p.x,p.y]}",[x,y])
    def drag(k,x,y):
        # carried with the finger to a point in the picture
        q=f"#shul .hnd[data-g='{k}']>rect:last-of-type";pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(500);r=pg.evaluate("q=>{const b=document.querySelector(q).getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]}",q);X,Y=pt(x,y)
        pg.mouse.move(*r);pg.mouse.down();pg.mouse.move((r[0]+X)/2,(r[1]+Y)/2,steps=5);pg.mouse.move(X,Y,steps=5);pg.mouse.up();pg.wait_for_timeout(350)
    hb=lambda:(pg.wait_for_timeout(200),pg.click('#panel [data-hb]'))
    def no(m):ok(pg.evaluate("!!document.querySelector('#cap.no,#cap .no')"),'no red outline: '+m);ok(m in cap(),f'{m}: '+cap())
    def slide(until,name):
        # m slides the strip with a finger, w taps it along
        for i in range(30):
            if until():break
            if who=='m' and not bare:
                a,c=pt(700,800),pt(300,800);pg.mouse.move(*a);pg.mouse.down();pg.mouse.move((a[0]+c[0])/2,a[1],steps=6);pg.mouse.move(*c,steps=6);pg.mouse.up();pg.wait_for_timeout(150)
            else:K.tap('strip');pg.wait_for_timeout(520)
            if i==1:sh(name)
        ok(until(),'the strip never got there: '+name);pg.wait_for_timeout(700)
    on=lambda k:lambda:pg.query_selector(f"#shul .hnd[data-g='{k}']") is not None
    # shul
    till('sit down for Tachanun');sh('shul');K.tap('me');till('No Tachanun');sh('lean');K.tap('me');till('look round');sh('round');K.tap('nb');till('new year for trees');sh('why');K.tap('me')
    till('open at Tachanun');sh('siddur');K.tap('words');no('turn past it');sh('siddur_no')
    if who=='m':drag('page',570,340)
    else:K.tap('page')
    till('Tachanun too');sh('siddur_2');K.tap('page');till('where I carry on');sh('ashrei');K.tap('words')
    # the fig tree: two ribbons at Tu Bishvat, and the third one remembered
    till('slide the months');sh('kislev');slide(on('rib0'),'winter');till('two ribbons');sh('ribbons')
    K.tap('rib0');K.tap('on_d');no('hard bud');sh('bud');K.tap('rib0');K.tap('on_a');till('had formed')
    if who=='m':drag('rib1',420,350)
    else:K.tap('rib1');K.tap('on_c')
    till('on to the summer');sh('tied');slide(on('a'),'spring');till('look the same');sh('summer')
    OLD,NEW=(225,800),(675,800);drag('b',*NEW);no('doesn’t move it');sh('fig_wrong');drag('b',*OLD);drag('d',*OLD);no('only a hard bud at Tu Bishvat');drag('g',*OLD);no('wasn’t there yet')
    for k in 'ac':K.tap(k);K.tap('old')
    for k in 'degfh':K.tap(k);K.tap('new')
    till('fruit from two years');sh('sorted');hb()
    # the young tree
    till('plant a young fig tree');sh('young')
    for i,(good,bad,why) in enumerate((('orl','eat','nobody eats'),('orl','rev','still orlah'),('orl','rev','goes with year three'),('rev','orl','redeemed on a coin'),('eat','rev','like any other'))):
        slide(on('fig'),f'years_{i}');sh(f'year_{i}')
        if i in(0,2,3):K.tap('fig');K.tap(bad);no(why);sh(f'year_no_{i}')
        X={'orl':155,'rev':450,'eat':745}[good]
        if i%2:K.tap('fig');K.tap(good)
        else:drag('fig',X,800)
        till(why);sh(f'year_yes_{i}') if i in(2,4) else 0;pg.wait_for_function("t=>!document.querySelector('#cap').innerText.includes(t)",arg=why,timeout=20000)
    # Noa's message, and the stall
    c('#panel [data-r="0"]');c('#panel [data-r="x"]')
    pg.wait_for_selector('#shul .hnd[data-g=grapes]',state='attached');pg.wait_for_timeout(700);sh('stall');ok(not pg.query_selector('#panel [data-hb]'),'leaves with nothing');ok(pg.locator('#shul [data-g=sweets],#shul [data-g=figs],#shul [data-g=naartjie],#shul [data-g=pom]').count()==0,'sweets, figs, naartjies or pomegranates on the stall')
    L6=('apple','banana') if bare else ('apple','dates','banana') if who=='m' else ('grapes','dates','olives','apple','peach','plum','mango','melon','banana')
    drag(L6[0],450,960);K.tap(L6[0]);ok(not pg.query_selector('#panel [data-hb]'),'not put back');K.tap(L6[0])
    for k in L6[1:]:K.tap(k)
    sh('tray');hb();till('Come in');ok(('looks lovely' if bare else 'Dates' if who=='m' else 'Grapes') in cap(),'noa: '+cap());sh('noa');K.tap('plate')
    # at the table: the seven kinds first, so m, who brought none, starts with Noa's figs. Each fig is opened, and the one with an insect is left.
    # Ha'etz, then Shehecheyanu on the first figs of the summer, and Al Ha'etz after
    till('Free Parking');sh('dad');K.tap('dad');till('fruit on each word');sh('order');K.tap('grapes');K.tap('w1');no('Dad is for dates');sh('order_no')
    drag('pom',800,420);K.tap('dates');K.tap('w1');drag('olives',100,420);K.tap('figs');K.tap('w3');K.tap('grapes');K.tap('w2');till('first of these');sh('ordered');hb()
    till('start with');sh('seven')
    def force(l):pg.evaluate("l=>{window.__mr=window.__mr||Math.random;Math.random=()=>l}",l)
    def date(l):
        # l: what Math.random says for each date. A worm below a half, and after two worms always a clean one
        till('before I eat it');sh('dates');first=True
        for i in range(3):
            bad=i<2 and l[i]<.5;force(l[i]);K.tap('date');till('Now the light')
            if first:sh('date_open');K.tap('half');K.tap('me');no('up to the light yet')
            K.tap('half');K.tap('light')
            if bad:
                till('something next to');sh('worm');K.tap('lit');K.tap('me');no('a worm in this one');sh('worm_no') if first else 0
                if first:drag('lit',640,720)
                else:K.tap('lit');K.tap('bin')
                till('take another');sh('another')
            else:
                till('light comes through');sh('clean');K.tap('lit');K.tap('bin');no('only a stone');K.tap('lit');K.tap('me');till('fine to eat');sh('date_plate');break
            first=False
        ok(not bad,'three worms one after the other');pg.evaluate('Math.random=window.__mr');pg.wait_for_timeout(1500)
    def figs():
        K.tap('fig','fig_whole');K.tap('me','fig_insect');pg.wait_for_timeout(300);ok('on the right' in cap(),'ate the insect: '+cap());sh('fig_no');K.tap('bin')
        K.tap('fig');K.tap('bin');pg.wait_for_timeout(300);ok('nothing in this one' in cap(),'threw a good fig away: '+cap());K.tap('me','fig_clean')
    def ground(k,why,full=True):
        K.tap(k)
        if not full:return
        till('from year to year');ok(why in cap(),'why: '+cap());sh('noa_tells');drag('it',207,460);ok('covers fruit from trees' in cap(),'etz: '+cap());sh('which_bracha');K.tap('it');K.tap('ad');K.say('adamah','haadamah')
    if who=='m' and dts:
        K.tap('apple');pg.wait_for_timeout(300);ok('seven kinds comes first' in cap(),'apple first: '+cap());K.tap('dates');date([.1,.1,.1]);K.say('etz','haetz');K.tap('figs');v('n');figs();till('first time I eat it');sh('new_fruit');v('ok');K.say('Shehecheyanu','shehecheyanu');K.tap('apple','figs_gone');ground('banana','dies back')
    elif bare:
        K.tap('banana');pg.wait_for_timeout(300);ok('before Ha’adamah' in cap(),'banana first: '+cap());K.tap('apple','table');pg.wait_for_timeout(300);ok('seven kinds comes first' in cap(),'apple first: '+cap());sh('apple_first')
        K.tap('figs');v('n');figs();K.say('etz','haetz');till('first time I eat it');sh('new_fruit');v('ok');K.say('Shehecheyanu','shehecheyanu');K.tap('apple','figs_gone');ground('banana','dies back')
    else:
        K.tap('grapes','table');pg.wait_for_timeout(300);ok('Olives come before grapes' in cap(),'grapes first: '+cap());sh('grapes_first')
        K.tap('figs');pg.wait_for_timeout(300);ok('Olives come before figs' in cap(),'figs first: '+cap())
        K.tap('olives');K.say('etz','haetz');K.tap('figs','covers');v('y');figs();till('no Shehecheyanu');sh('not_new');v('ok');K.tap('dates');date([.1,.9]);ground('melon','every year');ground('banana','',False);pg.wait_for_timeout(300);ok('covers this one' in cap(),'second from the ground: '+cap());K.tap('mango','six_left')
    (v('x') if who=='w' else 0);till('Al Ha’etz');sh('after');v('ok');K.say('Al Ha’etz','alhaetz');till('Borei Nefashot');ok(('banana has' if who=='m' else 'watermelon and banana have') in cap(),'after the ground: '+cap());sh('nefashot');v('ok');K.say('efashot')
    if who=='w':till('Take the rest');sh('wraps');K.tap('left')
    # the tree
    till('planting');pg.wait_for_timeout(700);sh('garden');drag('tree',450,900);ok('no hole' in cap(),'no hole: '+cap());pg.wait_for_timeout(2100)
    K.tap('dig');K.tap('dig');drag('tree',450,900);ok('roots stick up' in cap(),'shallow: '+cap());sh('shallow');pg.wait_for_timeout(2100)
    for _ in range(3):K.tap('dig')
    sh('dug');drag('tree',450,900) if who=='m' else K.tap('tree')
    till('hold the trunk');sh('leaning')
    def lean(a):
        # I take the trunk and bring it round by a degrees
        import math
        for_=pg.evaluate("()=>{const c=document.querySelector('#shul #ln6');return[+c.getAttribute('cx'),+c.getAttribute('cy')]}");x,y=for_;t=math.atan2(x-450,914-y);r=math.hypot(x-450,914-y);pg.mouse.move(*pt(x,y));pg.mouse.down();n=8
        for i in range(1,n+1):u=t+math.radians(a)*i/n;pg.mouse.move(*pt(450+r*math.sin(u),914-r*math.cos(u)))
        pg.mouse.up();pg.wait_for_timeout(300)
    lean(-8);ok('leaning right over' in cap(),'lean: '+cap());lean(-9 if who=='m' else -16)
    till('soil goes back');sh('straight');drag('soil',450,900);K.tap('soil');K.tap('soil')
    till('last thing is water');pg.wait_for_timeout(300);sh('can');X,Y=pt(730,915);pg.mouse.move(X,Y);pg.mouse.down();pg.wait_for_timeout(300);pg.mouse.up();pg.wait_for_timeout(200);ok('Only the top' in cap(),'little water: '+cap());sh('dry')
    pg.mouse.down();pg.wait_for_timeout(2600);sh('water');pg.mouse.up()
    till('settling the Land');sh('rabbi');tap('ok')
    if who=='m':till('leans a little');sh('stick');K.tap('stick');till('stick to hold it up')
    else:till('quite straight');ok('found my plate' in cap(),'plate: '+cap())
    sh('after');v('ok')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok(('stick to stand' if who=='m' else 'It stands straight') in t,'tree at the end: '+t);ok(('full plate' if who=='w' or dts else 'apple') in t,'plate at the end: '+t);ok(bare or ('Two dates had' if who=='m' else 'One date had') in t,'worms at the end: '+t);pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*x=a.split(',');E+=run(b,who,int(W),int(H),'bare' in x)
    b.close();print('ERRORS',E)
