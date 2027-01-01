import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
from taps import make
# plays what my hands do at home on Shabbat day (src/items/shabbat-at-home.js), from the bathroom in the morning to the end of the third meal.
# m brings a guest home, makes every mistake in the kitchen once, and forgets Retzei at lunch. w eats alone, makes the salad, leaves the rest, and forgets Retzei at the third meal.
# python3 tests/play_shabbat_home.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    M=who=='m';pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("([w,f])=>{localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_forget',JSON.stringify(f));localStorage.setItem('dawn_shab_door_'+w,JSON.stringify({left:[],found:[],belt:1,urn:1,bath:1,bedlamp:1,tv:1,phone:1,fridge:1,hot:1}))}",[who,'lunch' if M else 'third']);pg.reload();pg.wait_for_timeout(600);cap=lambda:pg.inner_text('#cap')
    def sh(k,chk=1):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'sh_{who}{W}_{n[0]:02d}_{k}.png')
        for g,w,h,x,y in pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].map(e=>{const r=e.getBoundingClientRect();return[e.dataset.g,r.width,r.height,r.left+r.width/2,r.top+r.height/2]})") if chk else []:
            if min(w,h)<(44 if k in('bath','bar','teeth','tidy') else 30):E.append(f'{k}: {g} too small {w:.0f} {h:.0f}')
            if not(0<x<W and 62<y<H-80):E.append(f'{k}: {g} out of sight {x:.0f} {y:.0f}')
    def ok(x,m):
        if not x:E.append(m)
    def till(t):
        try:pg.wait_for_function('t=>document.querySelector("#cap").innerText.includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(350)
        except Exception:pg.screenshot(path=f'sh_{who}{W}_stopped.png');print('WAITED FOR',t,'AND SAW',cap(),'|',pg.inner_text('#panel')[:200]);raise
    red=lambda t:ok(t in cap() and 'no' in pg.get_attribute('#cap','class').split(),f'{t}: {cap()}')
    plain=lambda t:ok(t in cap() and 'no' not in pg.get_attribute('#cap','class').split(),f'{t}: {cap()}')
    T=make(pg,E,sh);tap=T.tap
    def rub(g,turns):
        """my finger goes to and fro on a thing"""
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(300);x,y,w,h=pg.evaluate("g=>{const r=document.querySelector(`#shul .tp[data-g=\"${g}\"]`).getBoundingClientRect();return[r.left,r.top,r.width,r.height]}",g)
        pg.mouse.move(x+6,y+h/2);pg.mouse.down()
        for i in range(turns):pg.mouse.move(x+(6 if i%2 else w-6),y+h/2+i%3*3,steps=8)
        pg.mouse.up();pg.wait_for_timeout(300)
    def hold(g):x,y=pg.evaluate("g=>{const r=document.querySelector(`#shul .tp[data-g=\"${g}\"]`).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",g);pg.mouse.move(x,y);pg.mouse.down();pg.wait_for_timeout(1900);pg.mouse.up();pg.wait_for_timeout(300)
    def bar(t=''):
        q='#panel [data-hb]';pg.wait_for_selector(q);ok(t in pg.inner_text(q),'button: '+pg.inner_text(q));pg.click(q);pg.wait_for_timeout(300)
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=40000);pg.wait_for_timeout(250);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(250)
    def room(k):pg.wait_for_selector(f'#panel [data-rm={k}]');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.click(f'#panel [data-rm={k}]');pg.wait_for_timeout(750)
    def seek(g):
        for _ in range(9):
            pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(250);x=pg.evaluate("g=>{const r=document.querySelector(`#shul .tp[data-g=\"${g}\"]`).getBoundingClientRect();return r.left+r.width/2}",g)
            if 24<x<W-24:break
            d=max(-W*.6,min(W*.6,W/2-x));a=W/2-d/2;pg.mouse.move(a,H*.17);pg.mouse.down();pg.mouse.move(a+d/2,H*.17,steps=3);pg.mouse.move(a+d,H*.17,steps=3);pg.wait_for_timeout(120);pg.mouse.move(a+d,H*.17);pg.mouse.up();pg.wait_for_timeout(450)
        tap(g)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=shday]')
    # ---- the Rabbi at my door on Friday night, and then the bathroom
    for t,s in(('Shabbat shalom','rabbi'),('a bristle breaks',''),('Many don’t use it','opinions'),('Liquid soap is fine','')):till(t);s and sh(s);v('k')
    till('Shabbat morning');room('bath');seek('basin');till('since Friday');sh('bath')
    tap('comb');red('pulls hairs out');tap('bar');red('Rubbing a bar');sh('bar')
    # m takes the toothpaste and w doesn't
    tap('tb');plain('may brush my teeth')
    if M:tap('paste');plain('A little toothpaste')
    rub('teeth',7);plain('With toothpaste or without' if M else 'Without toothpaste or with it');sh('teeth')
    tap('soft');rub('hair',8);tap('liq');plain('from a pump');rub('basin',8)
    if not M:tap('el');plain('plaiting is like building')
    sh('tidy');bar('ready');pg.wait_for_timeout(1300);room('living');seek('go');till('isn’t carried');tap('out');till('soft toy');tap('on')
    # ---- the flats, and the lamp
    till('these flats');sh('flats');tap('glass');red('slides open');sh('glass');tap('cam');plain('films everybody');tap('side');till('lamp that comes on');sh('lane');tap('wall' if M else 'far');plain('lamp came on' if M else 'stays off');sh('lamp');T.go()
    # ---- shul and the kiddush, quickly: the long way is in play_shabbat.py
    till('Seven people are called');v('ok');till('off the board')
    for k in('koh','lev','y0','y1','y2','y3','y4'):tap(k)
    bar('all of them');till('We stand for the Amidah');v('ok');till('seven brachot')
    for k,p in(('first','p0'),('shab','p1'),('last','')):tap(k);p and tap(p) # the last has one place left, and goes there by itself
    till('sit for the Torah');v('ok');till('short drasha');v('y');v('ok');till('build it out of books') # the eruv: the long way is in play_shabbat.py
    for a in 'a l b r str top door bank fence'.split():
        if pg.query_selector(f'#shul .tp[data-g="{a}"]'):tap(a)
    tap('bread');tap('in') if pg.query_selector('#shul .tp[data-g=in]') else 0;till('That’s an eruv');v('ok')
    till('back in the ark');tap('sid');till('Adon Olam');tap('kids')
    ev=lambda k:(pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached'),pg.wait_for_timeout(500),pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))"),pg.wait_for_timeout(300))
    pg.wait_for_timeout(900);ev('rab');v('ok');ev('cake');T.say()
    if M:ev('new');v('ok');v('ask')
    ev('rab');T.say();till('empty chair');tap('sit');till('What would you like to ask');tap('two');v('ok');v('done');till('Tonight, Havdalah')
    for a,p in(('wine','taste'),('spice','smell'),('candle','sight'),('ham','')):tap(a);p and tap(p)
    if not M:ev('ez');till('Come and eat with us');v('ok');till('or at home');tap('home')
    # ---- the kitchen
    till('close to the meal');sh('kitchen')
    if M:
        tap('lem');plain('First there has to be one')
        tap('tin');till('ring back');rub('ring',4);plain('throw away');sh('tin');tap('pour');red('is selecting');rub('corn',8);till('goes in the bin')
        tap('nuts');till('may be torn');tap('word');red('through letters');rub('edge',4);pg.wait_for_selector('#shul .tp[data-g=can]',state='attached')
        tap('can');till('pull the ring');rub('ring',3);till('pour it into a glass');sh('can');hold('can');tap('jui');till('turn the cap')
        for _ in range(4):tap('cap')
        plain('Most rabbis allow');hold('bottle');sh('bottle',0)
        tap('avo');till('right now');tap('other');plain('with a spoon');rub('dish',9);pg.wait_for_selector('#shul .tp[data-g=veg]',state='attached');pg.wait_for_timeout(900);sh('opened')
    tap('veg');till('leave the pieces big');tap('grater');red('like grinding')
    for i in range(2):
        rub('chop',9);tap('bowl')
        if not i:sh('chop')
    rub('chop',5);till('small cut');sh('cut');tap('roll');red('Cutting a bandage');tap('tissue');tap('plaster');plain('only protects');sh('plaster');tap('chop');tap('chop');tap('bowl')
    pg.wait_for_function("!document.querySelector('#shul .tp[data-g=grater]')");tap('lem');till('straight into food');tap('glass');red('empty glass');rub('bowl',8);till('pip');sh('pip');tap('pip');red('only the pip');tap('spoon');plain('a little of the salad');pg.wait_for_selector('#panel [data-v=go]');pg.wait_for_timeout(900);sh('made');v('go')
    # ---- the table
    if M:
        till('haven’t heard Kiddush');hold_wine=pg.evaluate("()=>{const r=document.querySelector('#shul .tp[data-g=wine]').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}");pg.mouse.move(*hold_wine);pg.mouse.down();pg.wait_for_timeout(3200);pg.mouse.up();tap('cup');T.say();tap('cup')
    till('I wash');tap('natla');T.wash();tap('bread');pg.wait_for_timeout(900);tap('up');tap('low');pg.click('[data-hm]');T.say();tap('up');till('baked with salt');tap('bread')
    pg.wait_for_selector('#panel .pln');room('kit');seek('hot');room('living');seek('table');sh('on_table',0);seek('table')
    till('Fish first');sh('fish');tap('b2');red('the whole piece')
    for k in('b0','b1','b2'):rub('fish',5);plain('come to a bone');tap(k)
    rub('fish',4);till('as I came to it');till('Chicken is next');sh('next')
    for k in('clear','drink') if M else('drink','clear'):tap(k)
    plain('a drink after the fish');sh('drank');till('don’t want the onion');sh('plate');tap('o1')
    if M:tap('side');red('is selecting');tap('o1');tap('him');plain('I’ll have it')
    else:red('is selecting')
    for k in('p1','p2','p3','p4'):tap(k)
    plain('stays on my plate');till('three meals');sh('lunch');ok(pg.query_selector('#shul .tp[data-g=salad]') is not None,'my salad isn’t on the table');tap('chick');tap('salad');till('no zimun');v('ok');t=T.say('Birkat')
    ok(('Retzei' in t)!=M,'Retzei at lunch')
    if M:till('turned past Retzei');sh('forgot',0);v('ok');till('Where do I go');sh('small_print');tap('jer');red('only go back');tap('hara');red('third meal');tap('start');t=T.say('Birkat');ok('Retzei' in t and 'Hazan' in t or 'hazan' in t,'from the beginning')
    # ---- a spill, and the washing up
    till('knocked a glass');sh('spill');rub('wet',7);till('with a towel');till('all over the floor');tap('t0');plain('might wring it out');sh('towels');tap('t1');tap('t2');plain('Nobody has to wring')
    for k in('w0','w1','w2'):tap(k)
    till('plates and glasses again');sh('sink')
    if M:
        tap('sponge');red('holds water');tap('pot');red('don’t need the pot');tap('p1');plain('something to wash');tap('scour');rub('sink',5)
        for k in('g1','g2','p2'):tap(k);rub('sink',5)
    else:bar('Leave it all')
    till('enjoying the day');seek('nap');till('I slept');v('ok')
    if M:
        tap('sid');v('ok')
    if M:till('empty chair');tap('seat')
    till('third of Shabbat');tap('natla');T.wash();tap('bread');T.say()
    if M:till('even after dark');v('ok');T.say('Birkat')
    else:till('turned past Retzei');v('ok');till('say it now');tap('start');red('don’t go back');sh('third');tap('hara');T.say('Retzei')
    till('three small stars');pg.close();return E
if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
        for a in sys.argv[1:]:
            who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
        b.close();print('ERRORS',E)
