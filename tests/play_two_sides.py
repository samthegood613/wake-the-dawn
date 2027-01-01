import sys,os
from playwright.sync_api import sync_playwright
# plays two sides of my kitchen with real touches: python3 tests/play_two_sides.py m,390,780 w,320,568
# Every mistake first, then what's right. Daniel: the dishwasher is for milk, the meat side is on the left, he uses the parev board and eats the cone first.
# Rachel: the dishwasher is for meat, the milk side is on the left, she uses the milk board and starts with the ice cream. Prints ERRORS [] if all is well
def run(b,who,W,H):
    E=[]
    try:return play(b,who,W,H,E)
    except Exception as e:
        pg=b.contexts[-1].pages[-1];pg.screenshot(path=f'ts_{who}{W}_stopped.png');return E+[f'stopped: {str(e)[:400]}',pg.inner_text('#cap'),pg.inner_text('#panel')[:200]]
def play(b,who,W,H,E):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True,is_mobile=True);pg.set_default_timeout(20000);pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];m=who=='m'
    cd=pg.context.new_cdp_session(pg);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel');red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    def swipe(a,b,steps=8):
        f=lambda k,*p:cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':p[0],'y':p[1]}] if p else []})
        f('touchStart',*a)
        for i in range(1,steps+1):f('touchMove',a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps);pg.wait_for_timeout(16)
        f('touchEnd');pg.wait_for_timeout(250)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);pg.evaluate(f"openYear('{who}','sides')")
    def sh(k):
        pg.wait_for_timeout(330);n[0]+=1;pg.screenshot(path=f'ts_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def has(t,wrong=None):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=8000)
        except Exception:E.append(f'wanted "{t}": {cap()} | {pan()}')
        if wrong is not None and red()!=wrong:E.append(f'{"no " if wrong else ""}red outline: {cap()}')
    def at(g):
        q=f'#shul .tp[data-g="{g}"]';pg.wait_for_selector(q,state='attached',timeout=25000);pg.wait_for_function("()=>document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(330)
        r=pg.evaluate("q=>{const e=document.querySelector(q),r=([...e.children].filter(c=>c.tagName==='rect').pop()||e).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height,document.querySelector('#cap').innerText?c.bottom:0,d.height?d.top:innerHeight]}",q)
        if not(0<r[0]<W and r[4]<r[1]<min(r[5],H-80)):E.append(f'{g} out of sight {[round(v) for v in r]} {cap()}')
        if min(r[2],r[3])<36:E.append(f'{g} too small {[round(v) for v in r[2:4]]}')
        return r[0],r[1]
    def tap(*gs):
        for g in gs:pg.touchscreen.tap(*at(g));pg.wait_for_timeout(260)
    # by two taps, or with a finger: the places show once it's picked up, so their middle is read after a tap
    def put(k,p,finger=0):
        tap(k)
        if not finger:return tap(p)
        z=at(p);a=at(k);pg.touchscreen.tap(*a);pg.wait_for_timeout(250);swipe(a,z)
    def go(t):pg.wait_for_selector(f'#panel .btn:has-text("{t}")');pg.wait_for_timeout(200);pg.click(f'#panel .btn:has-text("{t}")');pg.wait_for_timeout(250)
    def bless(name):
        pg.wait_for_function('t=>(document.querySelector("#panel h2")||{}).textContent?.startsWith(t)&&!!document.querySelector("#panel .lines")',arg=name,timeout=15000)
        while pg.query_selector('#panel .lines') and pg.inner_text('#panel h2').startswith(name):
            a=pg.query_selector('#panel [data-all]');a and a.click();pg.click('#panel [data-n]');pg.wait_for_timeout(200)
    me,mi='meat','milk';dw=mi if m else me;hd=me if m else mi;left=me if m else mi
    # 1 the ovens
    at('meat');sh('ovens');put('meat','top' if m else 'low',m);has(f"The {'top' if m else 'lower'} oven is for meat");put('milk','top' if m else 'low');has('has its label already',True);put('milk','low' if m else 'top',not m);has('half an hour at its highest',False);sh('ovens_done');go('dishwasher')
    # 2 the dishwasher, and the basin with its sponge and cloth
    at('meat');sh('dishwasher');tap(dw);has(f'The dishwasher is for {dw}');sh('basin');tap('basin');has('its own sponge');sh('sponges')
    put('sp_'+hd,'dw');has('for '+dw+'.',True);sh('sponge_no');put('cl_'+dw,'sink',1);has('for '+hd+'.',True)
    for k in(me,mi):put('sp_'+k,'dw' if k==dw else 'sink',k==me);put('cl_'+k,'dw' if k==dw else 'sink')
    has('never go in one wash',False);sh('sides');go('counter')
    # 3 the counter and the shelf, and the box of things
    at('parev');sh('counter');put('parev','left');has('Parev goes on the shelf',True);put('meat','shelf');has('stays parev',True);put('parev','shelf',1);put('meat','left' if m else 'right');sh('counter_done');go('Unpack')
    sd={me:'left' if left==me else 'right',mi:'left' if left==mi else 'right','parev':'shelf'}
    at('board_meat');sh('boards');put('board_meat',sd[mi]);has('It’s for meat',True);put('board_parev',sd[me]);has('Green is parev',True);put('board_milk','shelf');has('The shelf stays parev',True);sh('boards_no')
    for i,k in enumerate(('board_meat','board_milk','board_parev','pot_milk','bowl_parev','pot_meat','spoon_milk','spoon_meat','salad_parev')):
        if k=='pot_milk':at(k);sh('pots');put(k,sd[me]);has('It’s for milk',True)
        if k=='spoon_milk':at(k);sh('spoons')
        put(k,sd[k.split('_')[1]],i%3==0)
    sh('all_put');go('supper')
    # 4 the book, and the onion for tomorrow
    at('book');sh('book');tap('book');pg.wait_for_selector('#panel .pg7');has('sharp food');sh('page1');pg.click('#panel [data-nx]');pg.wait_for_timeout(300);has('strict with every knife');sh('page2');pg.click('#panel [data-nx]')
    at('knife');sh('onion');tap('onion');tap('knife');tap('knife');has('Half is enough');sh('chopped');tap('bits');has('Where does this half go');sh('half');put('half','pizza',m);has('doesn’t go with cheese',True);sh('half_no');put('half','box');has('I keep it for a meat meal',False);sh('kept');tap('lid')
    # the other onion and the cucumber, on three boards with three knives
    bd='parev' if m else 'milk'
    at('onion');sh('three_boards');tap('k_meat');put('k_meat','none') if pg.query_selector('#shul .hnd.up') else None;put('onion','meat');has('taste of meat',True);sh('board_no');put('onion',bd,1);has('Now a knife')
    tap('k_meat');has('strict with every knife',True);sh('knife_no');tap('k_milk' if m else 'k_parev');has('board I use the');tap('k_'+bd);has('with milk or with meat' if m else 'only for a milky meal',False);sh('cut');tap('bits')
    put('cuc','meat');has('meat board stays out',True);put('cuc','parev');tap('k_meat');has('supper is milky',True);tap('k_parev');sh('cuc');tap('bits');has('are ready',False);sh('ready');go('oven')
    # 5 the milk oven
    at('pizza');sh('bake');put('pizza','top' if m else 'low');has('my meat oven',True);put('pizza','low' if m else 'top',1);pg.wait_for_timeout(900);sh('baking');has('It’s ready');sh('baked');tap('out')
    # 6 supper
    at('natla');sh('supper');tap('pizza');has('so I wash my hands',True);tap('salad');has('bread comes first',True);tap('natla');pg.wait_for_selector('#panel [data-h=R]')
    for h in 'RRLL':
        pg.wait_for_timeout(120);c=pg.locator('#panel circle[fill="#ffc75e"]').count();pg.click(f'#panel [data-h={h}]');pg.wait_for_function("c=>{const n=document.querySelectorAll('#panel circle[fill=\"#ffc75e\"]').length;return n>c||!document.querySelector('.mlh')}",arg=c);pg.wait_for_timeout(120)
    bless('Al Netilat');pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]');pg.wait_for_timeout(1700);tap('salad');has('First Hamotzi',True);tap('pizza');bless('Hamotzi');tap('pizza');sh('eating');tap('salad','pizza');go('Bentsh')
    bless('Birkat')
    # 7 the cone
    at('cone');sh('cone')
    if m:tap('cone');bless('Borei Minei Mezonot');has('Now the ice cream',False);sh('cone_bitten');tap('ice');bless('Shehakol')
    else:tap('ice');bless('Shehakol');has('When I reach the cone');sh('ice_eaten')
    if m:tap('ice','ice','cone','cone')
    else:tap('ice','cone');bless('Borei Minei Mezonot');sh('both');tap('ice','cone','cone')
    bless('Borei Nefashot')
    # 8 the washing up
    at('plate');sh('washing');put('plate','dw' if dw==me else 'sink');has('My plate is for milk',True);put('board','dw' if dw==mi else 'sink',1);has('The meat board is for meat',True);sh('washing_no')
    for k,c in(('tray',mi),('board',me),('plate',mi),('knife',me)):put(k,'dw' if c==dw else 'sink',k=='tray')
    has('Now I start');sh('washing_in');tap(*(('dw','sponge') if m else ('sponge','dw')));has('Both sides are done');sh('washing_done');go('Good night')
    pg.wait_for_selector('#panel [data-b]');has(f'The dishwasher is for {dw}');sh('end')
    # what I chose is kept, and our kitchen looks like it
    v=pg.evaluate(f"JSON.parse(localStorage.getItem('dawn_mem_sides_{who}'))");w=','.join([me if m else mi,dw,left])
    if v!=w:E.append(f'kept {v}, not {w}')
    pg.evaluate("""w=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:2,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{}},x:3000,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",who);pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(1500);pg.screenshot(path=f'ts_{who}{W}_home.png')
    if pg.locator('#objs svg').count()!=4:E.append('the labels are not in our kitchen')
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
