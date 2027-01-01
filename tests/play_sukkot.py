import sys,os
from playwright.sync_api import sync_playwright
from meal_steps import Table
from taps import make
# plays Sukkot with taps and drags on the picture. What comes after the size is the way it's played:
#  right   everything right first time, and the sukkah pin with the first photo
#  wrong   every mistake, one after another, each with its photo and its answer, until it's right
#  gate    gives up after the first answer, and eats in a friend's sukkah
# and for Rachel: buy or nobuy (the etrog), and out, no, join or stay (where she eats, and what she says to Josh)
# python3 tests/play_sukkot.py m,390,780,wrong w,320,568,right,nobuy,join w,390,780,right,buy,no w,320,568,right,nobuy,stay m,320,568,gate m,390,780,right w,390,780,gate,nobuy
# 'short' stops after the pin. Prints ERRORS [] if all is well
def run(b,who,W,H,how):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    tag=f"{who}{W}{how[0][0]}{''.join(x[0] for x in how[1:])}"
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k,scrolls=False):
        pg.wait_for_timeout(450);n[0]+=1;pg.screenshot(path=f'sk_{tag}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();if(!e.height)return[9,9,0];const dv=d.querySelector('.dev');return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-e.bottom-60,dv?0:d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or (r[2]>2 and not scrolls):E.append(f'{k} does not fit {r}')
    def snap(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'sk_{tag}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    T=Table(pg,E,sh,snap);K=make(pg,E,snap);tap=K.tap;pal='Noa' if who=='w' else 'Ezra'
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)&&document.querySelector("#fade").style.opacity!=="1"',arg=t,timeout=40000);pg.wait_for_timeout(450)
    def has(t,m):ok(t in cap(),f'{m}: {cap()}')
    def here(k):pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached',timeout=40000);pg.wait_for_function('()=>document.querySelector("#fade").style.opacity!=="1"');pg.wait_for_timeout(450)
    def press(s):pg.wait_for_selector(s);pg.wait_for_timeout(150);pg.click(s);pg.wait_for_timeout(150)
    def put(k,p):tap(k);tap(p)
    def drag(g,x,y):
        q=f'#shul .tp[data-g="{g}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(250)
        a=pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q);z=pg.evaluate("([x,y])=>{const s=document.querySelector('#shul svg'),p=new DOMPoint(x,y).matrixTransform(s.getScreenCTM());return[p.x,p.y]}",[x,y])
        pg.mouse.move(*a);pg.mouse.down()
        for i in range(1,8):pg.mouse.move(a[0]+(z[0]-a[0])*i/7,a[1]+(z[1]-a[1])*i/7)
        pg.mouse.up();pg.wait_for_timeout(250)
    def spot(g):
        'a place on a laid branch that nothing else lies over'
        return pg.evaluate("g=>{const e=document.querySelector(`#shul .hnd[data-g=\"${g}\"]`),r=e.lastElementChild.getBoundingClientRect();for(let j=1;j<12;j++)for(let i=1;i<12;i++){const x=r.left+r.width*i/12,y=r.top+r.height*j/12,t=document.elementFromPoint(x,y);if(t&&t.closest('.hnd')===e)return[x,y]}return null}",g)
    def off(name=''):
        'takes one piece off by dragging it onto the grass: the one of that name, or the last'
        L=pg.evaluate("()=>[...document.querySelectorAll('#shul .hnd')].filter(e=>/^p[0-9]/.test(e.dataset.g)).map(e=>[e.dataset.g,e.getAttribute('aria-label')])");g=[a for a,b in L if name in b][-1];P=spot(g);k=len(L)
        z=pg.evaluate("()=>{const s=document.querySelector('#shul svg'),p=new DOMPoint(460,905).matrixTransform(s.getScreenCTM());return[p.x,p.y]}");pg.mouse.move(*P);pg.mouse.down()
        for i in range(1,9):pg.mouse.move(P[0]+(z[0]-P[0])*i/8,P[1]+(z[1]-P[1])*i/8)
        pg.mouse.up();pg.wait_for_timeout(300);ok(pg.evaluate("()=>[...document.querySelectorAll('#shul .hnd')].filter(e=>/^p[0-9]/.test(e.dataset.g)).length")==k-1,f'{name or g} did not come off')
    def send(words,say='',k=None):
        'the photo, with how I did it, and the answer'
        tap('phone');pg.wait_for_selector('[data-sd]');ok(say in pan(),f'how I did it lacks "{say}": {pan()}')
        if k:sh(k+'_send')
        press('[data-sd]');pg.wait_for_selector('[data-pd]');pg.wait_for_timeout(300);t=pan();ok(words in t,f'the Rabbi should say "{words}": {t}');no=pg.locator('#rp .no').count();ok(no==(0 if 'kosher sukkah.' in words else 1),f'red outline {no} at "{words}"')
        if k:sh(k)
        return press('[data-pd]')
    pin=lambda:pg.evaluate("w=>localStorage.getItem('dawn_badge_sukkah_'+w)",who)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');ok(pg.locator('[data-y=suk]').count()==1,'no Sukkot on the chapter page');pg.click('[data-y=suk]')
    # the frame stands wherever I tap, and the eye shows what hangs over it
    till('I’m going to build');sh('yard')
    first='lawn' if how[0]=='right' else 'tree'
    for k in ('tree','roof','line','wall','bins','lawn') if how[0]=='wrong' else ('wall','lawn') if how[0]=='right' else ('tree',):
        tap(k);ok(not pg.locator('#cap.no').count(),'a correction while I try the spots')
        if how[0]=='wrong':
            sh('spot_'+k);tap('eye');sh('above_'+k);tap('eye')
    tap(first);tap('go');here('wood');sh('front')
    if how[0]=='wrong':
        # the roof first, and under the tree
        tap('palm');here('bamboo');sh('top');drag('palm',450,180);drag('plastic',560,300);tap('bamboo');sh('top_odd');tap('eye');here('wood');sh('roof_first')
        send('a sukkah can’t stand under it','The roof is on','r_tree')
        here('bins');has('open sky','back in the yard');sh('again');tap('bins');tap('go');here('wood');ok(pg.locator('.tp[data-g=heap]').count()==1,'the branches should be on the grass')
        send('Not beside the bins','frame','r_bins');here('lawn');tap('lawn');tap('go');here('wood')
        send('I can’t see any walls');here('wood');has('two walls','no walls');ok(pg.locator('.tp[data-g=gate]').count()==1,'no gate after an answer')
        put('sheet','b');put('sheet','l');sh('half');tap('heap');put('short','r');sh('sheets');send('The bedsheet blows about','The bedsheet hangs from the top','r_sheet')
        here('wood');tap('onb');tap('onl');put('canvas','b');put('canvas','l');sh('canvas');send('only tied at the top','The canvas is tied at the top.','r_canvas');here('wood');tap('rope');sh('tied')
        send('The plastic has to come off','First the branches, then the walls','r_plastic');here('bamboo');off('plastic')
        for w,t,x in(('plank','looks like the ceiling','plank'),('iron','metal never did','iron'),('card','made into something else','Cardboard'),('vine','still growing','vine')):
            tap(w)
            if w in('plank','vine'):sh('odd_'+w)
            send(t);here('bamboo');off(x)
        tap('eye') if pg.locator('.tp[data-g=bamboo]').count() else None;here('wood');send('before the walls stood','First the branches','r_order');here('lift');tap('lift');sh('lifted');tap('heap');sh('laid')
        send('more sun than shade','I laid the branches again','r_thin');here('bamboo')
        for k in('beam','beam','palm','palm','bamboo','palm','palm','palm','bamboo','palm'):tap(k)
        sh('thick');send('rain couldn’t get through','','r_thick');here('bamboo')
        for i in range(5):off()
        sh('thinned');t=None
        for i in range(4):
            tap('phone');press('[data-sd]');pg.wait_for_selector('[data-pd]');t=pan()
            if 'It’s a kosher sukkah' in t:break
            press('[data-pd]');here('bamboo');tap('beam' if i%2 else 'palm')
        ok('The sukkah badge.' in t and 'It’s a kosher sukkah' in t,'no pin after putting it right: '+t);sh('pin');press('[data-pd]')
    elif how[0]=='right':
        put('wood','b');put('wood','l');sh('half')
        if who=='m':put('short','r')
        else:put('wood','r');tap('wood')
        tap('eye');here('palm');sh('top')
        for k in('palm','bamboo','palm','beam','palm') if who=='m' else ('palm','palm','palm','palm','palm'):tap(k)
        tap('p4');sh('roof');tap('p4');tap('palm');tap('eye');here('phone');sh('built');send('It’s a kosher sukkah.','First the walls, then the branches','pin');
    else:
        put('wood','b');send('can’t stand under it','The walls are up','r_tree');here('lawn');tap('lawn');tap('go');here('gate')
        sh('gate');tap('gate')
    if how[0]!='gate':
        ok(pin()=='1',f'the pin is not kept: {pin()}');till('Decorating');sh('hang')
        if 'short' in how:pg.close();return E
        for k in('chain','pics','lights','fruit'):tap(k)
    else:ok(not pin(),'a pin after giving up')
    till('Judaica shop');sh('shop')
    for k in('broken','spot','small','scab','never','fine'):
        tap('e_'+k);here('turn');sh('see_'+k) if k in('broken','spot','scab') else None;tap('turn')
        if k in('spot','scab'):snap('turned_'+k)
        tap('lens');snap('close_'+k) if k in('broken','spot','never') else None;ok(not pg.locator('#cap.no').count(),'a correction while I look');tap('back');here('e_fine')
    if who=='m' or 'buy' in how:
        for k,w in(('broken','completely'),('spot','glance'),('small','big as an egg')):tap('e_'+k);here('give');tap('give');has('Not that one',k);ok(w in cap(),k+': '+cap());sh('no_'+k);tap('back');here('e_fine')
        tap('e_never' if who=='m' else 'e_fine');here('give');tap('give');till('without a tip' if who=='m' else 'third more');sh('chosen')
        till('I bind the lulav');sh('bind');tap('etr');has('isn’t tied in','tying the etrog');tap('h1');drag('a1',450,500);tap('tie');has('three hadassim and two aravot','tied too soon')
        for k in('h2','h3','a2'):tap(k)
        tap('tie');sh('bound')
    else:tap('door')
    if how[0]=='gate':till(f'{pal}’s sukkah');sh('friend');tap('up')
    else:till('Chag sameach');sh('night');tap('go');till('Leah and Josh');sh('friends');tap('up')
    def order():till('two more brachot');tap('shehe');has('Leishev comes first','order');tap('leish')
    t=T.kiddush('kiddush',order);ok('Chag haSukkot' in t,'Kiddush of the day: '+t);ok(0<t.find('leishev basukkah')<t.find('shehecheyanu'),'Leishev comes before Shehecheyanu: '+t[-500:])
    till('How much');tap('crumb');has('size of an olive','crumb');tap('olive')
    t=T.meal(dict(bread='challot',food=['soup','chick'],day=['yt'],men=1 if who=='w' else 2),who,'meal');ok('Chag haSukkot' in t,'Ya’aleh veYavo for Sukkot: '+t[-400:])
    till('still hungry');sh('apple');tap('apple');has('stays on its string','apple')
    if who=='m':tap('pal');has('muktzeh','pal');sh('tell');tap('bowl')
    else:tap('bowl');has('muktzeh','bowl')
    snap('given')
    def crowd(k):
        r=pg.evaluate("()=>{const c=w=>[document.querySelectorAll(`#cong [data-lul=${w}]`).length,document.querySelectorAll(`#cong [data-man=${w}]`).length];return[c('m'),c('w')]}");print('  lulavim: men %d of %d, women %d of %d'%(*r[0],*r[1]))
        ok(r[0][1]>20 and .85<=r[0][0]/r[0][1]<=.95,f'men with a lulav {r[0]}');ok(r[1][1]>8 and .05<=r[1][0]/r[1][1]<=.16,f'women with a lulav {r[1]}');sh(k)
    if who=='w' and 'buy' not in how:till('on condition');crowd('offer');v('take')
    till('just before Hallel');sh('hands');tap('sid');has('one in each hand','siddur first');tap('bun');tap('lh');has('right hand','lulav in the left');drag('bun',390,260);drag('etr',110,260);tap('sid');has('isn’t towards me','spine');tap('bun');has('towards me','turned');tap('sid');has('upside down','etrog');tap('etr');sh('ready');tap('sid')
    t=K.say('lulav');ok('al netilat lulav' in t and 'shehecheyanu' in t,'the brachot: '+t)
    till('bring the two together');tap('etr');till('I face north');sh('wave');tap('n');has('East comes next','order')
    for k in 'eswnud':
        tap(k)
        if k=='s':snap('tilt')
        pg.wait_for_timeout(1100)
    till('We sing all of Hallel');crowd('hallel');tap('hatz');has('Not at that one','hatzlicha');tap('hosh');sh('waving');tap('hodu')
    if who=='w' and 'buy' not in how:till('give her set back');sh('give');tap('give')
    eat=how[2] if len(how)>2 else 'out'
    if who=='w' and how[0]!='gate':
        till('I carry my plate');sh('plate');drag('plate',190,800) if eat!='out' else put('plate','out')
        if eat!='out':
            till('It’s Josh');sh('josh');v(eat)
            if eat=='join':till('sit down with Josh');sh('joined');till('The hachnasat orchim badge.');sh('pin2')
            elif eat=='stay':till('I eat at my table');sh('alone')
            else:pg.wait_for_timeout(2600);snap('leaving')
        ok(pg.evaluate("localStorage.getItem('dawn_badge_orchim_w')")==('1' if eat=='join' else None),'the orchim pin')
    inn=eat in('no','stay');here('cup');sh('lunch');tap('bread');has('wash my hands','bread first');tap('cup');K.wash()
    if not inn:tap('card');has('bracha on the food','Leishev first')
    tap('bread');K.say('Hamotzi')
    if not inn:tap('bread');has('Before I eat','eating first');sh('leishev');tap('card');t=K.say('sukkah');ok('leishev basukkah' in t,'Leishev: '+t)
    tap('bread');t=K.say('Birkat');ok('Chag haSukkot' in t,'Ya’aleh veYavo at lunch: '+t)
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    L=[f'{pal}’s sukkah'] if how[0]=='gate' else ['on the open lawn','two walls and part of a third' if who=='m' else 'four walls']
    L+=['I chose the etrog'] if who=='m' or 'buy' in how else []
    L+=['waved my own lulav' if who=='m' or 'buy' in how else 'gave me her set']
    if who=='w' and how[0]!='gate':L+=[{'no':'somewhere else','join':'together','stay':'I ate inside','out':'lunch in the sukkah'}[eat]]
    for w in L:ok(w in t,f'end lacks {w}: {t}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*how=a.split(',')
        if not how:how=['wrong'] if who=='m' else ['right','nobuy','join']
        try:E+=run(b,who,int(W),int(H),how)
        except Exception as x:E.append(f'{a} stopped: {str(x)[:600]}')
    b.close();print('ERRORS',E)
