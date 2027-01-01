import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
from meal_steps import Table
# plays Shabbat day. m makes tea from the urn, in the wrong order first, brings a guest home and sleeps. w walks past the urn, walks to the park and
# makes Havdalah with Noa. At lunch w goes to Ezra's. A fourth word: coffee (coffee, lunch at home, and a visit to Ezra, where it stops), cold (Friday left
# the urn empty, and it stops), ezra (lunch at Ezra's) or home (lunch at home).
# python3 tests/play_shabbat.py m,390,780 w,320,568 m,360,640,coffee w,390,780,cold m,390,780,ezra w,390,780,home
# Prints ERRORS [] if all is well
def run(b,who,W,H,mode=''):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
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
    # m: a married Daniel whose Friday left coins behind, and no belt. w: a Friday done with care. cold: a Friday that forgot the urn
    if mode=='cold':pg.evaluate(f"localStorage.setItem('dawn_shab_door_{who}',JSON.stringify({{left:[],found:[],belt:1,urn:0}}))")
    elif who=='m' and not mode:pg.evaluate("""localStorage.setItem('dawn_story_m','["wed"]');localStorage.setItem('dawn_shab_door_m',JSON.stringify({left:['coins'],found:[],belt:0,urn:1}))""")
    else:pg.evaluate(f"localStorage.setItem('dawn_shab_door_{who}',JSON.stringify({{left:[],found:[],belt:1}}))")
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=shday]')
    # ---- the kitchen, and the urn
    pg.wait_for_selector('#shul .tp[data-g=kettle]',state='attached');pg.wait_for_timeout(900);sz('kitchen');sh('morning')
    if mode=='cold':
        ok(pg.query_selector('#shul circle[fill="#ff4a2e"]') is None,'the cold urn has its light on')
        tap('urn');ok('wasn’t filled' in cap() and 'cooking' in cap(),'cold urn: '+cap());ok('no' in pg.get_attribute('#cap','class'),'no red outline');sh('cold');tap('glass');nx();ok('water before davening' in cap(),'water: '+cap());sh('water');v('go');till('What comes with me');pg.close();return E
    tap('fruit');ok('Kiddush after shul' in cap(),'fruit: '+cap());tap('kettle');ok('cooking' in cap() and 'before Shabbat' in cap(),'kettle: '+cap());sh('kettle')
    if who=='m':
        tap('urn');pg.wait_for_selector('#shul .tp[data-g=c1]',state='attached');pg.wait_for_timeout(500);sz('counter');sh('counter')
        if mode=='coffee':
            # coffee in a dry cup is no mistake: some do it, and my Rabbi said to use the kli sheni
            tap('cof');tap('c1');sh('coffee_dry');tap('urn');ok('Some pour' in cap() and 'kli sheni' in cap(),'straight on to the coffee: '+cap());ok('no' not in pg.get_attribute('#cap','class').split(),'a red outline on the coffee');sh('coffee_straight')
            tap('urn',1700);ok('kli rishon' in cap(),'urn: '+cap());tap('c1',1900);ok('kli sheni' in cap(),'on to the coffee: '+cap());sh('coffee')
            tap('mlk');ok('without milk' in cap(),'milk: '+cap());sh('milk');pg.click('[data-wo=n]');pg.wait_for_timeout(1700);ok('I may have milk' in cap(),'milk, no: '+cap());sh('milk_in');tap('c2');nx()
        else:
            tap('tea');tap('c1');ok('water goes in first' in cap(),'bag in a dry cup: '+cap());ok('no' in pg.get_attribute('#cap','class').split(),'no red outline');sh('bag_first')
            tap('urn',100);sh('pouring');pg.wait_for_timeout(1500);ok('kli rishon' in cap() and 'kli sheni' in cap(),'urn: '+cap());sh('kli_rishon')
            tap('tea');sh('picked');tap('c1');ok('kli shlishi' in cap(),'bag in the first cup: '+cap());sh('kli_sheni')
            tap('tea');tap('c2');ok('Rabbi Melamed' in cap(),'bag before the water: '+cap());ok('no' not in pg.get_attribute('#cap','class').split(),'a red outline on a custom');sh('bag_before_water')
            tap('c1',300);sh('pour_two');pg.wait_for_timeout(1700);ok('kli shlishi' in cap(),'second pour: '+cap())
            tap('tea');tap('c2');ok('may go into a kli shlishi' in cap(),'bag in the second cup: '+cap());sh('tea')
            tap('sug');ok('without sugar' in cap(),'sugar: '+cap());sh('sugar');pg.click('[data-wo=y]');pg.wait_for_timeout(300);ok('plain' in cap(),'sugar, yes: '+cap());ok('no' not in pg.get_attribute('#cap','class').split(),'a red outline on the sugar')
            tap('sp');sh('lifted');tap('c2');ok('drip' in cap(),'drip: '+cap());sh('drip');tap('sp');ok('saucer' in cap(),'saucer: '+cap());sh('saucer');tap('c2');nx()
        till('tea or coffee if I need it');sh('drunk');v('ok');pg.wait_for_selector('#shul .tp[data-g=kettle]',state='attached');ok(pg.query_selector('#shul .tp[data-g=urn]') is None,'a second hot drink')
    v('go')
    if who=='m' and not mode:
        till('some coins');sh('door');v('take');ok('it’s carried' in cap(),'coins: '+cap());v('home')
        v('lift');ok('muktzeh' in cap(),'lifted: '+cap());ok('no' in pg.get_attribute('#cap','class'),'no red outline');sh('lift');v('shake');ok('by the door until after Shabbat' in cap(),'shaken: '+cap());sh('shaken');v('ok')
        v('hang');ok('has to be the buckle' in cap(),'dangling key: '+cap());sh('dangle');v('clasp');v('ok');v('ok')
    till('What comes with me');sh('check');v('book');ok('in my hand would be carried' in cap(),'book: '+cap());v('tissue');ok('Even a tissue' in cap(),'tissue: '+cap());v('worn')
    ok(('my tallit' in cap())==(who=='m' and not mode),'tallit: '+cap());sh('wear');v('ok')
    till('soft toy');sz('toy');sh('toy');ok(pg.query_selector('#shul .lying[data-k=toy]') is not None,'no toy');tap('carry');ok('don’t carry it in the street' in cap(),'carry: '+cap());sh('toy_why');v('leave')
    till('In the Amidah');ok(pg.query_selector('#shul [data-stand=sh]') is not None and pg.query_selector('#shul .po-sit') is None,'the shul sits for the Amidah');sh('shul');v('ask');ok('seven brachot' in cap(),'ask: '+cap());v('seven')
    # the counter for the aliyot
    pg.wait_for_selector('[data-ck]');ok(pg.query_selector('#shul [data-lv=sh]') is not None,'the shul stands for the reading');sh('reading');pg.click('[data-ck]');ok('More than that' in pan(),'three called: '+pan())
    for i in range(5):pg.click('[data-pl]')
    pg.click('[data-ck]');ok('Fewer than that' in pan(),'eight called: '+pan());pg.click('[data-mi]');ok(pg.inner_text('#cn7')=='7','counter: '+pg.inner_text('#cn7'));sh('seven');pg.click('[data-ck]')
    till('back in the ark');sh('sitting');v('go');ok('Musaf' in cap(),'go: '+cap());v('stay');till('Adon Olam');sh('adon_olam');v('ok')
    # ---- the kiddush: the tables and the people
    pg.wait_for_selector('#shul .tp[data-g=rab]',state='attached');pg.wait_for_timeout(900);sz('hall');sh('hall');ok(pg.query_selector('[data-v=go]') is None,'leaving before Kiddush')
    r=pg.evaluate("()=>{const b=document.querySelector('#shul svg').getBoundingClientRect();return[Math.round(b.left),Math.round(b.width)]}");ok(r[0]<=0 and r[1]>=W,f'the hall does not fill the width {r}')
    tap('cake');ok('until I’ve heard Kiddush' in cap(),'cake: '+cap());sh('too_soon');tap('rab');v('ok');sh('my_cup')
    # my own cup: straight away, or after a talk, and then with its own bracha
    if who=='m' and not mode:tap('juice');ok('covers my cup' in cap(),'straight away: '+cap());sh('sip')
    else:tap('pal');sh('pal');v('ok');tap('juice');ok('needs its own bracha' in cap(),'after a talk: '+cap());sh('talked');v('ok');nx();pg.wait_for_timeout(400)
    ok(pg.query_selector('#shul .tp[data-g=juice]') is None,'the cup is still full')
    v('go');ok('First I need bread or cake' in cap(),'left hungry: '+cap());tap('cake' if who=='m' else 'crack');nx();ok('Kiddush counts for me' in cap(),'cake: '+cap());sh('cake');tap('her');nx()
    if who=='m' and not mode:tap('new');sh('ari');v('ok');v('ask');ok('love to' in cap(),'guest: '+cap())
    tap('rab');ok('teaching for ten minutes' in cap(),'rabbi: '+cap());sh('who');v('go');pg.wait_for_timeout(300);ok('Hamichyah' in pg.inner_text('body') or 'המחיה' in pg.inner_text('body'),'no Al Hamichyah');sh('hamichyah',0);nx();nx()
    # ---- the shiur
    till('What would you like to ask');sh('shiur');k='two' if who=='m' and not mode else 'rest' if mode else 'walk';v(k);sh('answer');v('ok');v('y');ok(('no' in pg.get_attribute('#cap','class'))==(k=='two'),'the Rabbi’s answer: '+cap());sh('answer2');v('ok');v('done')
    till('Havdalah goes in this order');ok('Hamavdil' in cap(),'order: '+cap());sh('order_taught');v('ok')
    if who=='m' and not mode:
        till('haven’t heard Kiddush');sh('guest');v('ok');hold(500);ok('filled right up' in pan(),'half cup: '+pan());hold(2400);nx()
        till('I cut the lower one');sz('challot');sh('challot');tap('low');ok('upper one' in cap(),'low: '+cap());tap('both');ok('cut one' in cap(),'both: '+cap());tap('up');nx();till('three meals');v('ok');ok('two of us' in cap() and 'zimun' in cap(),'why there is no zimun: '+cap());sh('no_zimun');v('ok')
    else:
        # Ezra's long table: three men in the picture, so there is a zimun
        # Ezra asks me outside shul, and I choose by the house
        home=mode in('home','coffee');till('Come and eat with us');sh('invited');v('ok');till('or at home');pg.wait_for_timeout(700);sz('which');sh('which');tap('home' if home else 'ezra')
        till('ate there');sh('at_home' if home else 'ezras_table');v('ok');till('I cut the lower one');sz('challot');sh('challot');tap('low');ok('upper one' in cap(),'low: '+cap());ok('no' in pg.get_attribute('#cap','class'),'no red outline');tap('up')
        T=Table(pg,E,lambda k:sh(k,0),lambda k:sh(k,0))
        if home:T.meal(dict(bread='challot',food=['chick','salad'],day=['shab']),who,'alone');ok('I answer' not in T.said,'a zimun at home: '+str(T.said))
        else:T.meal(dict(bread='challot',food=['chick','salad'],day=['shab'],men=3,motzi='Ezra',mayim='Ezra'),who,'lunch');ok(T.said.count('I answer')==2,'the zimun: '+str(T.said))
    # ---- the afternoon: the bed, or the map
    pg.wait_for_selector('#shul .tp[data-g=nap]',state='attached');pg.wait_for_timeout(900);sz('bedroom');sh('afternoon')
    if mode=='coffee':
        v('out');pg.wait_for_selector('#shul .tp[data-g=pal]',state='attached');pg.wait_for_timeout(900);v('home');pg.wait_for_selector('#shul .tp[data-g=nap]',state='attached');v('out')
        pg.wait_for_selector('#shul .tp[data-g=pal]',state='attached');pg.wait_for_timeout(900);sz('map');sh('map');tap('pal');v('slow');pg.wait_for_selector('#shul .tp[data-g=pal]',state='attached');pg.wait_for_timeout(900);sz('ezra');sh('ezra');tap('pal');ok('Come in' in cap(),'Ezra: '+cap());sh('ezra_says');pg.close();return E
    if who=='m':tap('nap');till('I slept until');sh('nap');v('ok')
    else:
        v('out');pg.wait_for_selector('#shul .tp[data-g=park]',state='attached');pg.wait_for_timeout(900);sz('map');ok('no eruv' in cap(),'hands: '+cap());sh('map');tap('park');v('fast');ok('easy pace' in cap(),'fast: '+cap());v('slow')
        pg.wait_for_selector('#shul .tp[data-g=pal]',state='attached');pg.wait_for_timeout(900);sz('park');sh('park');tap('pal');ok('Noa' in cap(),'no friend in the park: '+cap());v('ok')
    if who=='m':till('Mincha');sh('mincha');v('ok')
    v('skip');ok('three meals' in cap(),'skip: '+cap());v('fruit');ok('Bread is best' in cap(),'fruit: '+cap());sh('third');v('bread');nx()
    # ---- three stars: each stays where it came out
    for i in range(3):
        pg.wait_for_selector(f'#shul [data-s="{i}"]',state='attached',timeout=20000);pg.wait_for_timeout(700)
        pg.evaluate(f"document.querySelector('#shul [data-s=\"{i}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))")
        if i==1:sh('stars')
    ok(pg.evaluate("document.querySelectorAll('#shul [data-s][data-got]').length")==3,'a star went out')
    till('light switch');sz('switch');sh('dark');tap('on');ok('parted from Shabbat' in cap(),'on: '+cap());v('say')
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
    v('tv');ok('like a queen' in cap(),'tv: '+cap());v('lay');v('ok');nx();till('candle is finished');sh('list');v('ok');till('take the toy');sh('sunday_toy');v('ok');pg.wait_for_selector('#shul .lnd',state='attached');ok('a soft toy' in pg.text_content('#shul'),'board');sh('notice');v('ok');till('on the board');v('ok');till('Judaica shop is open');v('ok');till('I look round');sh('shop');v('go');ok('came for a Havdalah candle' in cap(),'left without it: '+cap());tap('drei');v('spin');ok('falls on' in cap(),'dreidel: '+cap());sh('dreidel');v('n');tap('hav');sz('candles');tap('one');ok('single wick' in cap(),'one wick: '+cap());sh('candles');tap('blue');tap('bes');sz('spices');tap('wood');v('mix');sh('spices');v('go');pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok(('brought Ari home' if who=='m' and not mode else 'ate lunch at home' if mode=='home' else 'lunch at Ezra’s') in t and ('met Noa in the park' in t)==(who=='w'),'end: '+t);ok(('I made tea in the kli shlishi' in t)==(who=='m'),'the drink in the review: '+t);ok(('with a zimun' in t)==(mode=='ezra' or who=='w' and not mode),'the zimun in the review: '+t);ok(pg.evaluate(f"localStorage.getItem('dawn_need_hav_{who}')")=='null','the candle is still on my list')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        q=a.split(',');E+=run(b,q[0],int(q[1]),int(q[2]),q[3] if len(q)>3 else '')
    b.close();print('ERRORS',E)
