import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
from meal_steps import Table
from taps import make
# plays Shabbat day. m makes tea from the urn, in the wrong order first, brings a guest home and sleeps. w walks past the urn, walks to the park and
# makes Havdalah with Noa. At lunch w goes to Ezra's. A fourth word: coffee (coffee, lunch at home, and a visit to Ezra, where it stops), cold (Friday left
# the urn empty and the television on, and it stops), ezra (lunch at Ezra's) or home (lunch at home).
# python3 tests/play_shabbat.py m,390,780 w,320,568 m,360,640,coffee w,390,780,cold m,390,780,ezra w,390,780,home
# Prints ERRORS [] if all is well
def run(b,who,W,H,mode=''):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_forget','\"none\"')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k,fit=1):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'sd_{who}{W}{mode}_{n[0]:02d}_{k}.png')
        if not fit:return  # a page of a bracha may scroll on the smallest phone, as everywhere in the game
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&d.innerHTML?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    # every place I can tap is at least 44 pixels each way, and on the screen
    def sz(k):
        r=pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].map(e=>{const b=e.querySelector('rect').getBoundingClientRect();return[e.dataset.g,Math.round(b.width),Math.round(b.height),Math.round(b.left+b.width/2),Math.round(b.top+b.height/2)]})")
        for g,w,h,x,y in r:
            if w<44 or h<44:E.append(f'{k}: {g} is {w} by {h}')
            if x<0 or x>W or y<60 or y>H-80:E.append(f'{k}: {g} is off the screen at {x},{y}')
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
        pg.wait_for_timeout(250)
    def tap(k,w=250):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached',timeout=40000);pg.wait_for_timeout(200);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(w)
    def hold(ms):
        pg.wait_for_selector('[data-pr]');bx=pg.locator('[data-pr]').bounding_box();pg.mouse.move(bx['x']+bx['width']/2,bx['y']+bx['height']/2);pg.mouse.down();pg.wait_for_timeout(ms);pg.mouse.up();pg.wait_for_timeout(250)
    TT=make(pg,E,sh);T=TT
    def box(g,hnd=0):
        q=f'#shul .tp[data-g="{g}"]'+('.hnd' if hnd else '');pg.wait_for_selector(q,state='attached');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(200)
        return pg.evaluate("q=>{const e=document.querySelector(q),r=(e.querySelector('rect[fill=\"#0000\"]')||e).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]}",q)
    def drag(g,to):
        x,y,w,h=box(g,1)
        if min(w,h)<30:E.append(f'{g} too small {w} {h}')
        if not(0<x<W and 62<y<H-80):E.append(f'{g} out of sight {x} {y}')
        if isinstance(to,tuple):X,Y=to
        else:
            pg.mouse.click(x,y);pg.wait_for_timeout(150);p=pg.evaluate("q=>{const e=document.querySelector(q);if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",f'#shul .tp:not(.hnd)[data-g="{to}"]')
            if p is None:return # one place only: the tap took it there
            X,Y=p
        pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+X)/2,(y+Y)/2,steps=4);pg.mouse.move(X,Y,steps=4);pg.mouse.up();pg.wait_for_timeout(300)
    def room(k):pg.wait_for_selector(f'#panel [data-rm={k}]');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.click(f'#panel [data-rm={k}]');pg.wait_for_timeout(750)
    def seek(g):
        for _ in range(9):
            x,y,w,h=box(g)
            if 24<x<W-24:break
            d=max(-W*.6,min(W*.6,W/2-x));a=W/2-d/2;pg.mouse.move(a,H*.17);pg.mouse.down();pg.mouse.move(a+d/2,H*.17,steps=3);pg.mouse.move(a+d,H*.17,steps=3);pg.wait_for_timeout(120);pg.mouse.move(a+d,H*.17);pg.mouse.up();pg.wait_for_timeout(450)
        T.tap(g)
    # what my hands do at home (shabbat-at-home.js), the short way. All of it is in play_shabbat_home.py. One Enter on a thing is one stroke of my finger
    def work(g,n):
        q=f'#shul .tp[data-g="{g}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(300)
        for _ in range(n):pg.evaluate("q=>document.querySelector(q).dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))",q);pg.wait_for_timeout(120)
    def fish():
        till('Fish first')
        for k in('b0','b1','b2'):work('fish',3);T.tap(k)
        work('fish',3);till('Chicken is next');T.tap('clear');T.tap('drink')
    def tidy():
        till('knocked a glass');work('wet',4);till('all over the floor')
        for k in('t0','t1','t2','w0','w1','w2'):T.tap(k)
        till('plates and glasses again');pg.click('[data-hb]')
    red=lambda m:ok('no' in pg.get_attribute('#cap','class').split(),'no red outline: '+m)
    def pour():
        x,y,_,_=box('wine');pg.mouse.move(x,y);pg.mouse.down();pg.wait_for_timeout(700);pg.mouse.up();pg.wait_for_timeout(250);ok('filled right up' in cap(),'half a cup passed: '+cap());pg.mouse.down();pg.wait_for_timeout(2700);pg.mouse.up();pg.wait_for_timeout(300)
    def bread():
        T.wash();T.tap('bread');pg.wait_for_selector('#shul .tp[data-g=half]',state='attached');pg.wait_for_timeout(600);T.tap('up');pg.click('[data-hm]');pg.wait_for_timeout(250);ok('two whole loaves' in cap(),'one loaf: '+cap());T.tap('low');sh('both');pg.click('[data-hm]');nx()
        sh('challot');T.tap('low');ok('By day it’s the upper' in cap(),'lower: '+cap());red('lower');T.tap('up');till('baked with salt');T.tap('bread')
    # m: a married Daniel whose Friday left coins behind, and no belt. w: a Friday done with care. cold: a Friday that forgot the urn
    if mode=='cold':pg.evaluate(f"localStorage.setItem('dawn_shab_door_{who}',JSON.stringify({{left:[],found:[],belt:1,urn:0,tv:0,bath:1}}))")
    elif who=='m' and not mode:pg.evaluate("""localStorage.setItem('dawn_story_m','["wed"]');localStorage.setItem('dawn_shab_door_m',JSON.stringify({left:['coins','tissue'],found:[],belt:0,urn:1,fridge:1,hot:1,tv:1,phone:0}))""")
    else:pg.evaluate(f"localStorage.setItem('dawn_shab_door_{who}',JSON.stringify({{left:[],found:[],belt:1}}))")
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=shday]')
    # ---- my home, as Friday left it, and the urn in the kitchen
    for t in('Shabbat shalom','a bristle breaks','Many don’t use it','Liquid soap is fine'):till(t);v('k') # the Rabbi, on Friday night
    till('Shabbat morning');sh('bedroom')
    if who=='m' and not mode:seek('phone');ok('until tonight' in cap() and 'muktzeh' in cap(),'phone: '+cap());red('phone');sh('phone')
    if mode=='cold':room('living');ok(pg.query_selector('#tvon') is not None,'the television went off');seek('tv');ok('until tonight' in cap(),'tv: '+cap());sh('tv')
    room('kit');sh('kitchen')
    if mode=='cold':
        seek('urn');ok('wasn’t filled' in cap() and 'cooking' in cap(),'cold urn: '+cap());red('urn');sh('cold');seek('glass');nx();till('water before davening');sh('water');room('living');seek('go');till('isn’t carried');pg.close();return E
    seek('fruit');ok('Kiddush after shul' in cap(),'fruit: '+cap());red('fruit');seek('kettle');ok('cooking' in cap() and 'before Shabbat' in cap(),'kettle: '+cap());sh('kettle')
    if who=='m':
        seek('urn');pg.wait_for_selector('#shul .tp[data-g=c1]',state='attached');pg.wait_for_timeout(500);sz('counter');sh('counter')
        if mode=='coffee':
            # coffee in a dry cup is no mistake: some do it, and my Rabbi said to use the kli sheni
            tap('cof');tap('c1');sh('coffee_dry');tap('urn');ok('Some pour' in cap() and 'kli sheni' in cap(),'straight on to the coffee: '+cap());ok('no' not in pg.get_attribute('#cap','class').split(),'a red outline on the coffee');sh('coffee_straight')
            tap('urn',1700);ok('kli rishon' in cap(),'urn: '+cap());tap('c1',1900);ok('kli sheni' in cap(),'on to the coffee: '+cap());sh('coffee')
            tap('mlk');ok('without milk' in cap(),'milk: '+cap());sh('milk');tap('c2',1700);ok('I may have milk' in cap(),'milk, no: '+cap());sh('milk_in');tap('c2');nx()
        else:
            tap('tea');tap('c1');ok('water goes in first' in cap(),'bag in a dry cup: '+cap());ok('no' in pg.get_attribute('#cap','class').split(),'no red outline');sh('bag_first')
            tap('urn',100);sh('pouring');pg.wait_for_timeout(1500);ok('kli rishon' in cap() and 'kli sheni' in cap(),'urn: '+cap());sh('kli_rishon')
            tap('tea');sh('picked');tap('c1');ok('kli shlishi' in cap(),'bag in the first cup: '+cap());sh('kli_sheni')
            tap('tea');tap('c2');ok('Rabbi Melamed' in cap(),'bag before the water: '+cap());ok('no' not in pg.get_attribute('#cap','class').split(),'a red outline on a custom');sh('bag_before_water')
            tap('c1',300);sh('pour_two');pg.wait_for_timeout(1700);ok('kli shlishi' in cap(),'second pour: '+cap())
            tap('tea');tap('c2');ok('may go into a kli shlishi' in cap(),'bag in the second cup: '+cap());sh('tea')
            tap('sug');ok('without sugar' in cap(),'sugar: '+cap());sh('sugar');tap('sug');ok('plain' in cap(),'sugar, yes: '+cap());ok('no' not in pg.get_attribute('#cap','class').split(),'a red outline on the sugar')
            tap('sp');sh('lifted');tap('c2');ok('drip' in cap(),'drip: '+cap());sh('drip');tap('sp');ok('saucer' in cap(),'saucer: '+cap());sh('saucer');tap('c2');nx()
        till('tea or coffee if I need it');sh('drunk');ok(pg.query_selector('#shul .tp[data-g=urn]') is None,'a second hot drink')
    else:seek('glass');nx();till('water before davening')
    room('living');seek('go')
    if who=='m' and not mode:
        till('my hand finds');sh('pocket');pg.click('[data-hb]');ok('it’s carried' in cap(),'taken: '+cap());red('taken');drag('tissue','dish');drag('coins',(W/2,H*.35));ok('muktzeh' in cap(),'lifted: '+cap());red('lifted');sh('muktzeh');T.tap('lining');ok('coins fall' in cap(),'turned out: '+cap());sh('fallen')
        till('Where does it go');drag('key','hang');ok('has to be the buckle' in cap(),'hang: '+cap());sh('hang');drag('key','clasp');T.tap('belt')
    till('isn’t carried');sh('door');ok(('my tallit' in cap())==(who=='m' and not mode),'tallit: '+cap());T.tap('book');ok('in my hand would be carried' in cap(),'book: '+cap());red('book');T.tap('tissue');ok('Even a tissue' in cap(),'tissue: '+cap());T.tap('out')
    till('soft toy');sh('toy');ok(pg.query_selector('#shul .lying[data-k=toy]') is not None,'no toy');T.tap('carry');ok('don’t carry it in the street' in cap(),'carry: '+cap());red('carry');sh('toy_why');T.tap('on')
    till('these flats');T.tap('side');till('lamp that comes on');T.tap('far');v('ok')
    till('Seven people are called');sh('gabbai');v('ok');till('off the board');sh('board');drag('y0','gab');ok('Kohen is called up first' in cap(),'not a Kohen: '+cap());red('Kohen');drag('koh','gab');drag('y1','gab');ok('comes a Levi' in cap(),'Levi: '+cap());drag('lev','gab')
    pg.click('#panel [data-hb]');pg.wait_for_timeout(300);ok('it’s seven' in cap(),'two only: '+cap());red('two')
    for i in range(5):drag(f'y{i}','gab')
    drag('y6','gab');ok('number for Shabbat' in cap(),'an eighth: '+cap());sh('seven');pg.click('#panel [data-hb]');till('one for each day');pg.wait_for_timeout(300)
    till('We stand for the Amidah');ok(pg.query_selector('#shul [data-stand=sh]') is not None and pg.query_selector('#shul .po-sit') is None,'the shul sits for the Amidah');sh('shul');v('ok')
    till('seven brachot');sh('amidah');drag('req','p1');ok('ask tomorrow' in cap(),'requests: '+cap());red('requests');drag('shab','p0');ok('in the middle' in cap(),'first: '+cap());sh('amidah_why');drag('shab','p1');drag('first','p0');drag('last','p2');ok('wait for tomorrow' in cap(),'done: '+cap());sh('amidah_done')
    till('sit for the Torah');ok(pg.query_selector('#shul [data-lv=sh]') is not None,'the shul stands for the reading');sh('reading');v('ok')
    till('short drasha');sh('drasha');v('y');v('ok');till('build it out of books')
    for a in 'a l b r str side str top door bank fence'.split():
        if pg.query_selector(f'#shul .tp[data-g="{a}"]'):T.tap(a)
        if a=='side':ok('isn’t a doorway' in cap(),'the ribbon: '+cap());red('the ribbon')
        if a=='top':sh('drasha_books')
    T.tap('bread');T.tap('in') if pg.query_selector('#shul .tp[data-g=in]') else 0;till('That’s an eruv');v('ok')
    till('back in the ark');sh('musaf');T.tap('out');ok('Musaf' in cap(),'out: '+cap());red('out');T.tap('sid');till('Adon Olam');sh('adon_olam');T.tap('kids')
    # ---- the kiddush: the tables and the people
    pg.wait_for_selector('#shul .tp[data-g=rab]',state='attached');pg.wait_for_timeout(900);sz('hall');sh('hall');
    r=pg.evaluate("()=>{const b=document.querySelector('#shul svg').getBoundingClientRect();return[Math.round(b.left),Math.round(b.width)]}");ok(r[0]<=0 and r[1]>=W,f'the hall does not fill the width {r}')
    tap('cake');ok('until I’ve heard Kiddush' in cap(),'cake: '+cap());sh('too_soon');tap('rab');v('ok');sh('my_cup')
    # my own cup: straight away, or after a talk, and then with its own bracha
    if who=='m' and not mode:tap('juice');ok('covers my cup' in cap(),'straight away: '+cap());sh('sip')
    else:tap('pal');sh('pal');v('ok');tap('juice');ok('needs its own bracha' in cap(),'after a talk: '+cap());sh('talked');v('ok');nx();pg.wait_for_timeout(400)
    ok(pg.query_selector('#shul .tp[data-g=juice]') is None,'the cup is still full')
    tap('rab');ok('need bread or cake' in cap(),'left hungry: '+cap());tap('cake' if who=='m' else 'crack');nx();ok('Kiddush counts for me' in cap() and 'ready to teach' in cap(),'cake: '+cap());sh('cake');tap('her');nx()
    if who=='m' and not mode:tap('new');sh('ari');v('ok');v('ask');ok('love to' in cap(),'guest: '+cap())
    tap('rab');pg.wait_for_timeout(300);ok('Hamichyah' in pg.inner_text('body') or 'המחיה' in pg.inner_text('body'),'no Al Hamichyah');sh('hamichyah',0);nx();nx()
    # ---- the shiur
    till('empty chair');sh('group');T.tap('sit');till('What would you like to ask');sh('shiur')
    def ask(k):
        T.tap(k);v('ok')
        if k=='rest':till('may be warmed');sh('warm');T.tap('raw');ok('cook them' in cap(),'raw: '+cap());red('raw');T.tap('chick');v('ok')
        if k=='walk':till('Where may I run');sh('run');T.tap('park');ok('easy pace' in cap(),'park: '+cap());red('park');T.tap('shul');v('ok')
    for k in(('two','rest','walk') if who=='m' and not mode else ('walk','rest') if who=='w' and not mode else ('two',)):ask(k)
    if not(who=='m' and not mode):v('done')
    till('Tonight, Havdalah');sh('order');drag('candle','smell');ok('for sight' in cap(),'flame: '+cap());red('flame')
    for a,p_ in(('wine','taste'),('spice','smell'),('ham','mind'),('candle','sight')):drag(a,p_)
    ok('and then Hamavdil' in cap(),'order: '+cap());sh('order_done')
    if who=='m' and not mode:
        till('close to the meal');v('go');till('haven’t heard Kiddush');sh('guest');T.tap('bread');ok('stay covered' in cap(),'uncover: '+cap());pour();T.tap('cup');nx();T.tap('cup');till('so I wash');sh('natla');T.tap('natla');bread()
        pg.wait_for_selector('#panel .pln');pg.wait_for_timeout(600);ok('Lunch is in the kitchen' in pan(),'lunch: '+pan());sh('lunch_rooms');seek('table');ok('still in the kitchen' in cap(),'no food: '+cap());room('kit');seek('hot');ok('It’s hot' in cap(),'pot: '+cap());sh('carry');room('living');seek('table');sh('brought');room('kit');seek('fridge');T.tap('f_salad');room('living');seek('table');seek('table');fish()
        till('three meals');sh('lunch');T.tap('chick');T.tap('salad');till('zimun');ok('two of us' in cap(),'why there is no zimun: '+cap());sh('no_zimun');v('ok');t=T.say('Birkat','bentsh');ok('Retzei' in t,'bentshing');tidy()
    else:
        # Ezra's long table: three men in the picture, so there is a zimun
        # Ezra asks me outside shul, and I choose by the house
        home=mode in('home','coffee');pg.wait_for_selector('#shul .tp[data-g=ez]',state='attached');pg.wait_for_timeout(900);sh('outside');T.tap('ez');till('Come and eat with us');sh('invited');v('ok');till('or at home');pg.wait_for_timeout(700);sh('which');T.tap('home' if home else 'ezra')
        if home:
            till('close to the meal');v('go');till('wash for bread');sh('at_home');T.tap('bread');ok('wash my hands' in cap(),'bread: '+cap());T.tap('natla');bread();pg.wait_for_selector('#panel .pln');room('kit');seek('hot');room('living');seek('table');seek('table');fish();till('three meals');sh('lunch');T.tap('chick');till('ate alone');v('ok');T.say('Birkat');tidy()
        else:
            till('ate there');sh('ezras_table');v('ok');till('I cut the lower one');sz('challot');sh('challot');tap('low');ok('upper one' in cap(),'low: '+cap());red('low');tap('up')
            M=Table(pg,E,lambda k:sh(k,0),lambda k:sh(k,0));M.meal(dict(bread='challot',food=['chick','salad'],day=['shab'],men=3,motzi='Ezra',mayim='Ezra'),who,'lunch');ok(M.said.count('I answer')==2,'the zimun: '+str(M.said))
    # ---- the afternoon: the bed, or the map
    till('part of enjoying the day');sh('afternoon')
    clk=lambda:pg.inner_text('#clk')
    def walk():
        till('easy pace');a=clk();sh('walk');T.tap('fast');ok('big strides' in cap(),'fast: '+cap());red('fast');T.tap('slow');T.tap('slow')
    if mode=='coffee':
        room('living');seek('door');till('on foot');T.tap('home');pg.wait_for_selector('#panel .pln');seek('door');till('on foot');sh('map');T.tap('pal');walk();pg.wait_for_selector('#shul .tp[data-g=pal]',state='attached');pg.wait_for_timeout(900);ok(clk()=='15:40','ten minutes: '+clk());sh('ezra');T.tap('pal');ok('Come in' in cap(),'Ezra: '+cap());sh('ezra_says');pg.close();return E
    if who=='m':
        # the games are in play_games.py: here the cupboard opens, and I come home from it again
        room('living');seek('games');v('no');pg.wait_for_selector('#shul .tp[data-g=beep]',state='attached');pg.wait_for_timeout(700);sh('games');pg.click('[data-hb]');till('open the games cupboard');room('bed')
        seek('nap');till('I slept until');sh('nap');v('ok')
    else:
        room('living');seek('door');till('on foot');ok('no eruv' in cap(),'hands: '+cap());sh('map');T.tap('park');walk()
        # the swings and the pond are in play_games.py: here I walk past them
        for g in('rope','foot'):pg.wait_for_selector(f'#shul .tp[data-g={g}]',state='attached');pg.wait_for_timeout(900);pg.click('[data-hb]')
        pg.wait_for_selector('#shul .tp[data-g=pal]',state='attached');pg.wait_for_timeout(900);sh('park');T.tap('dog');ok('isn’t muktzeh' in cap(),'dog: '+cap());sh('stroked');T.tap('pal');ok('Noa' in cap(),'no friend in the park: '+cap());v('ok')
    if who=='m':pg.wait_for_selector('#shul .tp[data-g=sid]',state='attached');pg.wait_for_timeout(900);sh('mincha');T.tap('sid');v('ok');pg.wait_for_selector('#shul .tp[data-g=seat]',state='attached');pg.wait_for_timeout(900);sh('third_hall');T.tap('seat')
    till('third of Shabbat');sh('third');T.tap('apple');ok('Bread is best' in cap(),'fruit: '+cap());red('fruit');T.tap('bread');ok('wash my hands' in cap(),'bread: '+cap());T.tap('natla');T.wash();T.tap('bread');nx();till('even after dark');sh('third_bentsh');v('ok');nx()
    # ---- three stars: each stays where it came out
    for i in range(3):
        pg.wait_for_selector(f'#shul [data-s="{i}"]',state='attached',timeout=20000);pg.wait_for_timeout(700)
        pg.evaluate(f"document.querySelector('#shul [data-s=\"{i}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))")
        if i==1:sh('stars')
    ok(pg.evaluate("document.querySelectorAll('#shul [data-s][data-got]').length")==3,'a star went out')
    till('light switch');sh('dark');T.tap('on');ok('parted from Shabbat' in cap(),'on: '+cap());red('on');v('say');T.tap('on')
    if who=='w':v('ok')
    # ---- Havdalah: the drawer, the table, and each bracha by its thing
    pg.wait_for_selector('#shul .tp[data-g=drawer]',state='attached');pg.wait_for_timeout(500);sz('drawer_shut');ok(pg.query_selector('#shul #hush') is not None,'the music plays on under Havdalah')
    pg.click('[data-hp]');ok('in the drawer' in cap(),'help: '+cap());sh('drawer_shut');tap('drawer');sz('drawer');sh('drawer')
    tap('stick');ok('two wicks' in cap(),'one wick: '+cap());sh('one_wick');tap('cinn');tap('clove');ok('One kind is enough' in cap(),'two spices: '+cap());tap('candle');ok('new one before next week' in cap(),'candle: '+cap());tap('cup');tap('wine');sh('half_out');tap('match')
    ok(pg.query_selector('#shul .tp[data-g=drawer]') is None and pg.query_selector('#shul .tp[data-g=stick]') is None,'the drawer is still open');sz('table');sh('table')
    tap('cup');ok('cup is filled' in cap(),'empty cup: '+cap());tap('wine');hold(1850);ok('runs over' in pan(),'a level cup passed: '+pan());sh('level');hold(900)
    pg.wait_for_selector('[data-hp]');tap('candle');ok('lit before' in cap(),'unlit: '+cap());tap('match');sh('lit')
    tap('candle');ok('wine comes first' in cap(),'order: '+cap());ok('no' in pg.get_attribute('#cap','class'),'no red outline');sh('order')
    pg.click('[data-hp]');ok('wine comes first' in cap(),'help: '+cap())
    tap('cup');nx();pg.wait_for_selector('[data-hp]');tap('candle');ok('come the spices' in cap(),'order 2: '+cap());tap('cinn');nx();pg.wait_for_selector('[data-hp]')
    tap('candle');sh('hands',0);nx();ok('nails' in cap(),'nails: '+cap());sh('nails');tap('cinn');ok('Hamavdil comes last' in cap(),'order 4: '+cap());tap('cup');sh('hamavdil',0);nx()
    till('Shavua tov');sh('shavua_tov');v('ok')
    pg.wait_for_selector('#shul [data-g=table]',state='attached');pg.wait_for_timeout(700);sh('gone');T.tap('tv');ok('like a queen' in cap(),'tv: '+cap());red('tv');T.tap('table');pg.wait_for_selector('#shul [data-g=cloth]',state='attached');pg.wait_for_timeout(500);sh('lay');drag('bread','table');ok('cloth goes on first' in cap(),'no cloth: '+cap());red('cloth')
    for k in('cloth','bread','apple'):drag(k,'table')
    till('fruit would do');sh('melaveh')
    if who=='m':T.tap('apple');nx();nx()
    else:T.tap('natla');T.wash();T.tap('bread');nx();till('no Retzei');v('ok')
    till('candle is finished');sh('list');v('ok');till('come with me to shul');sh('sunday_toy');T.tap('carry');pg.wait_for_selector('#shul .lnd',state='attached');ok('a soft toy' in pg.text_content('#shul'),'board');sh('notice');v('ok');till('on the board');v('ok');till('Judaica shop is open');sh('town');T.tap('shop');till('I look round');sh('shop');v('go');ok('came for a Havdalah candle' in cap(),'left without it: '+cap());tap('drei');pg.wait_for_selector('#shul .tp[data-g=item]',state='attached');pg.wait_for_timeout(500);tap('item');ok('falls on' in cap(),'dreidel: '+cap());sh('dreidel');tap('shelf');tap('hav');sz('candles');tap('one');ok('single wick' in cap(),'one wick: '+cap());sh('candles');tap('blue');tap('bes');sz('spices');tap('wood');pg.wait_for_timeout(500);tap('mix');sh('spices');v('go');pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok(('brought Ari home' if who=='m' and not mode else 'ate lunch at home' if mode=='home' else 'lunch at Ezra’s') in t and ('met Noa in the park' in t)==(who=='w'),'end: '+t);ok(('I made tea in the kli shlishi' in t)==(who=='m'),'the drink in the review: '+t);ok(('with a zimun' in t)==(mode=='ezra' or who=='w' and not mode),'the zimun in the review: '+t);ok(pg.evaluate(f"localStorage.getItem('dawn_need_hav_{who}')")=='null','the candle is still on my list')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        q=a.split(',');E+=run(b,q[0],int(q[1]),int(q[2]),q[3] if len(q)>3 else '')
    b.close();print('ERRORS',E)
