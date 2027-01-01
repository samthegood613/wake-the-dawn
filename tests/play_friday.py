import sys,os,json,re
from playwright.sync_api import sync_playwright
from taps import make
# plays Friday twice: m forgets things and meets them later, w gets everything ready, and the power goes off at her supper. python3 tests/play_friday.py m,390,780 w,320,568
# m,390,780,power: it goes off at his supper too
# Everything is done with real taps, drags and holds. Prints ERRORS [] if all is well
def run(b,who,W,H,power=0):
    power=power or who=='w'
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=False);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_power','%s');"%int(bool(power))+"localStorage.setItem('dawn_prayer',JSON.stringify({w:'2026-12-25',ask:['isr'],own:'I ask it for them'}))");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'fr_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&d.innerHTML?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    T=make(pg,E,sh)
    def ok(x,m):
        if not x:E.append(m);print('!',m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]');pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t);pg.wait_for_timeout(450)
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    has=lambda sel,m:ok(pg.locator('#shul '+sel).count()>0,m);hasnt=lambda sel,m:ok(pg.locator('#shul '+sel).count()==0,m)
    def box(g,hnd=0):
        q=f'#shul .tp[data-g="{g}"]'+('.hnd' if hnd else '');pg.wait_for_selector(q,state='attached');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(150)
        return pg.evaluate("q=>{const e=document.querySelector(q),r=(e.querySelector('rect[fill=\"#0000\"]')||e).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]}",q)
    small=set()
    def drag(g,to,at=None):
        """a real drag, from the thing to the place. The places only show while something is picked up, so I ask where by the thing's own list"""
        x,y,w,h=box(g,1)
        if min(w,h)<30:small.add((g,round(w),round(h)))
        if not(0<x<W and 62<y<H-80):E.append(f'{g} out of sight {x} {y}')
        X,Y=to if isinstance(to,tuple) else (None,None)
        if X is None:
            # tap to pick up, read the place, then drag
            pg.mouse.click(x,y);pg.wait_for_timeout(150);p=pg.evaluate("q=>{const e=document.querySelector(q);if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",f'#shul .tp:not(.hnd)[data-g="{to}"]')
            if p is None:return # one place only: the tap took it there
            X,Y=p
        pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+X)/2,(y+Y)/2,steps=4);pg.mouse.move(X,Y,steps=4);pg.mouse.up();pg.wait_for_timeout(300)
    LIGHT=['18:10'];C=[0]
    hm=lambda s:int(s[:2])*60+int(s[3:])
    def clock():
        m=re.search(r'(\d+) minutes? until candles at (\d\d:\d\d)',pan())
        if m:
            C[0]+=1;now=hm(pg.inner_text('#clk'))
            if hm(m.group(2))-now!=int(m.group(1)):E.append(f'the clock disagrees: {pg.inner_text("#clk")} and {m.group(0)}')
            if m.group(2)!=LIGHT[0]:E.append('candle lighting moved')
    def go(k):clock();pg.click(f'#panel [data-rm={k}]');pg.wait_for_timeout(750);clock();ok(pg.get_attribute(f'#panel [data-rm={k}]','aria-current')=='true',f'not in {k}')
    def seek(g):
        """in the house: I drag the picture until the thing is in sight, as a finger would"""
        for _ in range(8):
            x,y,w,h=box(g)
            if 24<x<W-24:break
            d=max(-W*.6,min(W*.6,W/2-x));a=W/2-d/2;pg.mouse.move(a,H*.17);pg.mouse.down();pg.mouse.move(a+d/2,H*.17,steps=3);pg.mouse.move(a+d,H*.17,steps=3);pg.wait_for_timeout(120);pg.mouse.move(a+d,H*.17);pg.mouse.up();pg.wait_for_timeout(450)
        T.tap(g)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=shab]')
    pg.wait_for_selector('#panel .pln');pg.wait_for_timeout(900);has('#tvon','the television is not on');sh('front');ok('70 minutes until candles' in pan(),'no clock: '+pan())
    # dragging moves the whole home, and a drag is not a tap
    L=lambda:pg.evaluate("parseFloat(document.querySelector('#shul svg').style.left)")
    x0=L();pg.mouse.move(W*.8,H*.17);pg.mouse.down();pg.mouse.move(W*.2,H*.17,steps=6);pg.mouse.up();pg.wait_for_timeout(500);ok(L()<x0-40,'the home does not drag');ok('until candles' in pan(),'a drag was a tap');sh('dragged')
    for _ in range(3):pg.mouse.move(W*.9,H*.17);pg.mouse.down();pg.mouse.move(W*.1,H*.17,steps=6);pg.mouse.up();pg.wait_for_timeout(480)
    ok(pg.get_attribute('#panel [data-rm=kit]','aria-current')=='true','I cannot drag from the front room into the kitchen');sh('kitchen')
    seek('list');pg.wait_for_selector('.lst9');sh('list');ok('hot plate' in pan(),'the list');pg.click('#panel [data-n]')
    def door():
        seek('door');pg.wait_for_selector('#shul .hnd[data-g=key]',state='attached');sh('pocket');drag('key','dish');drag('tissue','dish')
        if who=='m':pg.click('[data-hb]')
        else:drag('coins','dish')
        till('Where does it go');sh('belt');drag('key','hang');ok('has to be the buckle' in cap(),'hang: '+cap());sh('hang');drag('key','pocket');ok('is carried' in cap(),'pocket: '+cap());drag('key','clasp');ok('won’t close' in cap(),'clasp: '+cap());sh('buckle');T.tap('belt')
        till('wearing the key');go('living')
        for _ in range(1):pg.mouse.move(W*.3,H*.17);pg.mouse.down();pg.mouse.move(W*.62,H*.17,steps=12);pg.wait_for_timeout(150);pg.mouse.move(W*.62,H*.17);pg.mouse.up();pg.wait_for_timeout(480)
        has('image[data-belt]','the belt is not worn');sh('worn')
    def table(wrong):
        seek('table');pg.wait_for_selector('#shul .hnd[data-g=cloth]',state='attached');sh('tray')
        if wrong:
            drag('two','table');ok('cloth goes on first' in cap(),'no cloth: '+cap());ok('no' in pg.get_attribute('#cap','class'),'no red outline');drag('one','table');ok('two whole loaves' in cap(),'sliced: '+cap());sh('sliced')
        drag('cloth','table')
        if wrong:drag('cover','table');ok('challot go on first' in cap(),'cover: '+cap())
        for k in('two','cover','cup','salt'):drag(k,'table')
        if not pg.query_selector('image[data-c]'):drag('cand','table')
        sh('laid');pg.wait_for_selector('#panel .pln');pg.wait_for_timeout(300);has('image[data-p=challot_cover]','the challot are not covered')
    if who=='m':
        door();seek('books');pg.wait_for_selector('#panel .pg7');ok('Shabbat 119b' in pan(),'what I read');sh('reading');pg.click('#panel [data-n]')
        table(1);go('bed');sh('bed');T.tap('phone');sh('phone');drag('phone','drawer');ok('First I switch it off' in cap(),'phone on in the drawer: '+cap());pg.click('[data-hb]')
        seek('clothes');sh('cupboard');drag('g_wk','me');ok('wear that in the week' in cap(),'weekday: '+cap());drag('g_g','me');sh('dressed');pg.click('[data-hb]');pg.wait_for_selector('#panel .pln')
        pg.click('#panel [data-rm=light]');pg.wait_for_timeout(500);ok('not everything is done' in cap(),'light: '+cap());sh('still_time');T.tap('cand')
    else:
        go('living');table(0);seek('tv');hasnt('#tvon','the television is still on');sh('tv_off');seek('path');ok('comes on when somebody walks up' in cap(),'path: '+cap());sh('path')
        go('kit');seek('fridge');has('.gl7','the fridge is not lit');sh('fridge_lit');T.tap('bulb');hasnt('[data-dim="0"]','the fridge light is still on');has('[data-dim="1"]','not dimmer');sh('fridge_dark');T.tap('f_pot');sh('pot_on_plate');T.tap('plate');till('keeps it hot');sh('plate_on')
        seek('urn');sh('urn_sink');T.tap('tap');pg.wait_for_timeout(600);T.tap('tap');ok('A little more' in cap(),'half an urn: '+cap());T.tap('tap');pg.wait_for_timeout(2300);sh('urn_full');T.tap('tap');T.tap('urn');till('stays on');has('circle[fill="#ff3b2f"]','no red light');sh('urn_on')
        go('bath');has('rect[fill="#10163c"]','the bathroom is lit already');sh('bath_dark');seek('lamp');hasnt('rect[fill="#10163c"]','still dark');sh('bath_lit')
        seek('roll');ok('tear paper along its holes' in cap(),'torn: '+cap());has('[data-sheets="1"]','no sheet')
        if W==320:
            for _ in range(3):seek('roll')
            has('[data-sheets="4"]','four sheets');sh('sheets')
        seek('shower');ok('hot shower' in cap(),'shower: '+cap());sh('steam')
        go('bed');seek('bedlamp');ok('dark when I sleep' in cap(),'my lamp');seek('clothes');sh('cupboard');drag('g_p','me');drag('g_t','me');sh('dressed');pg.click('[data-hb]');pg.wait_for_selector('#panel .pln')
        seek('phone');T.tap('msg');pg.wait_for_timeout(1000);sh('message');T.tap('off');sh('phone_off');drag('phone','drawer');pg.wait_for_selector('#panel .pln');go('living');hasnt('#tvon','the television came back on');door();sh('ready')
        pg.click('#panel [data-rm=light]');pg.wait_for_timeout(500);ok('not everything' not in cap(),'something is missing: '+cap());T.tap('cand')
    ok(C[0]>=(3 if who=='m' else 8),f'the clock was checked only {C[0]} times')
    # the candles
    pg.wait_for_selector('#shul .hnd[data-g=siddur]',state='attached');pg.wait_for_timeout(900);sh('candles')
    if who=='m':
        T.tap('box');ok('bracha comes first' in cap(),'lights first: '+cap());T.tap('siddur');nx();T.tap('box');sh('match');drag('match','c1');has('#hf9','one candle');sh('one_lit');drag('match','c2');pg.wait_for_selector('#shul [data-g=see]',state='attached');sh('lit');ok('stand at my candles' in cap(),'his request: '+cap());ok('finds' not in pg.text_content('#shul svg') and 'ask it for them' not in pg.text_content('#shul svg'),'he sees her words')
        T.tap('fam');ok('my mother and father' in cap(),'asked: '+cap());sh('asked_m');k=pg.evaluate("[localStorage.dawn_prayer_m||localStorage.dawn_p_prayer_m||'',localStorage.dawn_herPrayer||'']");ok('"fam"' in k[0] and not k[1],f'kept: {k}');T.tap('see')
    else:
        T.tap('siddur');ok('light first' in cap(),'bracha first: '+cap());T.tap('me');ok('nothing to see' in cap(),'eyes first: '+cap());T.tap('box');drag('match','c2');drag('match','c1');till('cover my eyes');T.tap('siddur');ok('cover my eyes, say it' in cap(),'eyes: '+cap());T.tap('me');pg.wait_for_selector('#panel [data-n]');has('image[height^="507.8"]','my eyes are not covered');q=len(E);sh('eyes');del E[q:];nx()
        # her own prayer: last week's comes back once, she asks again, takes one away, adds one, says her own words, and looks at the lights
        pg.wait_for_selector('[data-v=again]');ok('Last week I asked for peace in Israel.' in cap() and 'for them' not in cap(),'last week: '+cap());ok('ask it for them' in pg.text_content('#shul svg'),'her words are not shown');sh('last_week');v('again');sh('prayer');T.tap('isr');T.tap('fam');ok('my mother and father' in cap(),'asked: '+cap());sh('prayer_asked')
        T.tap('own');ok(pg.input_value('#pry textarea')=='I ask it for them','her words are gone');pg.fill('#pry textarea','That <b>Noa</b> finds work');sh('prayer_own');pg.click('#pry [data-yes]');till('in my own words');ok('finds' not in cap(),'her words are in the caption')
        k=pg.evaluate("[localStorage.dawn_prayer,localStorage.dawn_herPrayer]");ok('"fam"' in k[0] and 'isr' not in k[0] and 'finds work' in k[0] and k[1]=='true',f'kept: {k}');T.tap('see')
    till('Shabbat has come in');sh('dusk')
    if who=='m':
        seek('tv');ok('too late to switch the television off' in cap(),'tv: '+cap());has('#tvon','it went off');sh('tv_left');go('bed');T.tap('phone');ok('leave it where it is' in cap(),'phone: '+cap());go('living');seek('shul')
        till('hand finds some coins');sh('atdoor');pg.click('[data-hb]');ok('it’s carried' in cap(),'taken: '+cap());drag('coins',(W/2,H*.35));ok('muktzeh' in cap(),'lifted: '+cap());sh('muktzeh');T.tap('lining');ok('coins fall' in cap(),'turned out: '+cap());sh('fallen')
    else:T.tap('sid')
    till('Lecha Dodi');pg.wait_for_timeout(700);sh('six_psalms')
    def turn():
        if who=='m':T.tap('turn')
        else:seek('turn')
    turn();pg.wait_for_timeout(1700);ok('last verse' in cap(),'too early: '+cap());T_sid=(lambda:T.tap('sid')) if who=='m' else (lambda:seek('sid'))
    for i in range(4):T_sid();pg.wait_for_timeout(200);(sh(f'dodi{i}') if i in(0,3) else None)
    T_sid();ok('turn to the door' in cap(),'past the last verse: '+cap());turn();till('Bo’i chalah');pg.wait_for_timeout(600);sh('turned')
    if who=='m':T.tap('turn');till('Amidah');T.tap('sid');pg.wait_for_selector('[data-v=gs]');sh('greet');v('gs');till('light over my door');sh('porch');v('ok')
    else:seek('sid')
    pg.evaluate(f'localStorage.setItem("dawn_learnt_{who}",JSON.stringify({["kinds","bless","say","shop"] if who=="w" else []}))')
    for t in('Shabbat shalom','a bristle breaks','Many don’t use it','Liquid soap is fine'):till(t);sh('rabbi') if t[0]=='M' else None;v('k') # the Rabbi at my door
    till('Shalom Aleichem');pg.wait_for_timeout(500);sh('kiddush')
    T.tap('bread');ok('stay covered' in cap(),'uncover: '+cap());x,y,_,_=box('wine');pg.mouse.move(x,y);pg.mouse.down();pg.wait_for_timeout(700);pg.mouse.up();pg.wait_for_timeout(250);ok('filled right up' in cap(),'half a cup passed: '+cap())
    pg.mouse.move(x,y);pg.mouse.down();pg.wait_for_timeout(500);sh('pouring');pg.wait_for_timeout(2200);pg.mouse.up();pg.wait_for_timeout(300);T.tap('bread');ok('stay covered' in cap(),'uncover: '+cap());sh('full');T.tap('cup');nx();T.tap('cup');till('pour some for');sh('natla');T.tap('natla')
    T.wash('wash');T.tap('bread');pg.wait_for_selector('#shul .tp[data-g=half]',state='attached');pg.wait_for_timeout(600);T.tap('half');ok('must be whole' in cap(),'half: '+cap());T.tap('up');pg.click('[data-hm]');pg.wait_for_timeout(250);ok('two whole loaves' in cap(),'one loaf: '+cap());T.tap('low');sh('both');pg.click('[data-hm]');nx()
    T.tap('up');ok('Tonight it’s the lower' in cap(),'upper: '+cap());T.tap('low');till('baked with salt');sh('salt')
    if who=='w':T.tap('salt');ok('like an altar' in cap(),'salt: '+cap())
    T.tap('bread')
    if power:
        till('power has gone off');has('[data-dark]','it is not dark');sh('power_off');v('ok');pg.wait_for_selector('#panel .pln');pg.wait_for_timeout(700);ok('candles here' in cap(),'dark: '+cap());sh('dark_home')
        seek('cands');ok('muktzeh' in cap(),'candles: '+cap());ok('no' in pg.get_attribute('#cap','class'),'no red outline')
        seek('door');till('whole road is dark');sh('dark_road');T.tap('gas');ok('lit it for themselves' in cap(),'gas lamp: '+cap());sh('dark_gas');T.tap('in');pg.wait_for_selector('#panel .pln')
        go('kit');hasnt('circle[fill="#ff3b2f"]','a red light is on with the power off');seek('torch');ok('electric too' in cap(),'torch: '+cap());sh('dark_kitchen');seek('board');ok('don’t touch' in cap(),'switches: '+cap())
        if who=='w':seek('hot');ok('leave the pot' in cap(),'pot in the dark: '+cap());seek('fridge');T.tap('f_salad');go('living');seek('table')
        else:hasnt('.tp[data-g=fridge]','the fridge can be opened');go('living')
        seek('table');till('light of the candles');sh('dark_meal');T.tap('cands');ok('muktzeh' in cap(),'candles at the table: '+cap());T.tap('salad' if who=='w' else 'bread');till('power is back');hasnt('[data-dark]','it is still dark');sh('power_back');v('ok')
    pg.wait_for_selector('#panel .pln');pg.wait_for_timeout(700);sh('night')
    if who=='m':
        ok('buzzing' in cap(),'the phone does not buzz: '+cap());go('kit');seek('fridge');ok('stays shut' in cap(),'fridge: '+cap());ok('no' in pg.get_attribute('#cap','class'),'no red outline');sh('fridge_shut')
        go('bath');has('rect[fill="#10163c"]','the bathroom is lit');sh('bath_night');seek('lamp');ok('didn’t switch the light on' in cap(),'lamp: '+cap());seek('roll');ok('I use tissues' in cap(),'roll: '+cap());go('living');seek('table')
        T.tap('bread');
    else:
        ok('warming up' in cap(),'the hot plate: '+cap());has('image[data-p=salad]','no salad on the table');go('kit');has('circle[fill="#ff3b2f"]','the hot plate is still off');seek('hot');ok('hot again' in cap(),'pot: '+cap());sh('carry');has('[data-held]','nothing in my hands');go('living');seek('table');sh('brought');seek('table');pg.wait_for_timeout(700);sh('meal');T.tap('salad');T.tap('chick')
    till('share some Torah');sh('dvar');vs=pg.evaluate("[...document.querySelectorAll('#shul .tp')].map(e=>e.dataset.g)")
    if who=='m':ok(vs==['hear','angels'],'what I can share: '+str(vs));T.tap('angels');pg.wait_for_selector('#panel .pg7');ok('119b' in pan(),'my page');sh('dvar_page');pg.click('#panel [data-n]')
    else:ok(vs==['hear','kinds','bless','say'],'what I can share: '+str(vs));T.tap('say');pg.wait_for_selector('#panel .pg7');ok('Pirkei Avot 2:16' in pan(),'my page');pg.click('#panel [data-n]');v('"0"');v('ok')
    till('zemirot');sh('zemirot');T.tap('yomzeh');T.tap('tzur' if who=='m' else 'menuchah');ok(('Tzur mishelo' if who=='m' else 'Menuchah vesimchah') in cap(),'zemer: '+cap());sh('zemer');v('sing');till('zimun');ok('two of us' in cap(),'zimun: '+cap());sh('bentcher')
    T.tap('bent');t=T.say('Birkat','bentsh');ok('Retzei' in t and 'hama’alot' in t and 'menuchatenu' in t,'bentshing')
    till('walks home');pg.wait_for_timeout(500);sh('goodnight')
    if who=='m':
        go('bed');seek('sleep');ok('First the bathroom' in cap(),'bed first: '+cap());go('bath');seek('drawer');T.tap('box');sh('tissues_night');go('bed');seek('bedlamp');ok('stays on all night' in cap(),'bedside: '+cap());seek('sleep');till('lamp is still on');sh('lamp_night')
    else:go('bed');seek('sleep');till('My room is dark');sh('dark_night')
    v('ok');pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok(('I took care of 2 of the 13' if who=='m' else 'I took care of 13 of the 13') in t,'count: '+t);ok('Shabbat 119b' in t and 'bathroom light stayed off' in t if who=='m' else 'Pirkei Avot 2:16' in t and 'bathroom' not in t,'the review: '+t)
    s=json.loads(pg.evaluate(f'localStorage.dawn_shab_door_{who}'));ok(s['urn']==s['bath']==(0 if who=='m' else 1) and s['belt']==1,f'saved: {s}');ok(not small,f'too small: {small}');pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
        for a in sys.argv[1:]:
            who,W,H,*x=a.split(',');E+=run(b,who,int(W),int(H),x)
        b.close();print('ERRORS',E)
