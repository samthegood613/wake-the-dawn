import sys,os,json
from playwright.sync_api import sync_playwright
# plays Friday twice: m forgets things and meets them later, w gets everything ready. python3 tests/play_friday.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'fr_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&d.innerHTML?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(200);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    import re
    C=[0]
    def hm(s):return int(s[:2])*60+int(s[3:])
    def clock():
        # wherever minutes are shown, candle lighting less the clock at the top is that many minutes
        t=pan()+' '+cap();m=re.search(r'(\d+) minutes? until candles at (\d\d:\d\d)',t)
        if m:
            C[0]+=1;now=hm(pg.inner_text('#clk'))
            if hm(m.group(2))-now!=int(m.group(1)):E.append(f'the clock disagrees: {pg.inner_text("#clk")} and {m.group(0)}')
            if LIGHT[0] and m.group(2)!=LIGHT[0]:E.append(f'candle lighting moved: {LIGHT[0]} then {m.group(2)}')
    LIGHT=['']
    v0,tap0=v,tap
    def v(k):clock();v0(k)
    def tap(k):clock();tap0(k)
    def wash():
        pg.wait_for_selector('[data-hd]');pg.click('[data-hd=L]');ok('right hand' in pan(),'left first: '+pan());ok(pg.locator('#pour').count()==1,'no water to pour')
        pg.click('[data-hd=R]');pg.wait_for_timeout(600);ok(pg.get_attribute('#pour','data-s')!='0','the water does not pour');sh('pouring');pg.wait_for_timeout(2300);pg.click('[data-hd=R]');pg.wait_for_timeout(2900)
        pg.click('[data-hd=R]');ok('then do the left' in pan(),'three on the right: '+pan());sh('wash');pg.click('[data-hd=L]');pg.wait_for_timeout(3300);pg.click('[data-hd=L]');pg.wait_for_timeout(3000)
        nx();pg.wait_for_selector('[data-t]');sh('towel');pg.click('[data-t]');pg.wait_for_timeout(600);ok(pg.locator('#panel img.pic').count()==1,'my hands are not dried')
    def has(sel,m):ok(pg.locator('#shul '+sel).count()>0,m)
    def hasnt(sel,m):ok(pg.locator('#shul '+sel).count()==0,m)
    # the paintings are told apart by the size they are drawn at
    img=lambda k:{'sh_candles0':'image[width="100"][height="127"]','sh_candles1':'image[width="100"][height="134.4"]','sh_tissues':'image[width="54"]','sh_noroll':'image[width="40"][height="52"]','o_keys':'image[width="12"]','sh_belt0':'image[width="72"]','sh_belt':'image[width="72"]','sh_beltw':'image[data-belt]'}[k]
    shelf=lambda:pg.evaluate("(document.querySelector('#shul image[width=\"72\"]')||{getAttribute(){return''}}).getAttribute('href')")
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');sh('list');pg.click('[data-y=shab]')
    pg.wait_for_selector('[data-v=ok]');m=re.search(r'Candle lighting is at (\d\d:\d\d)',cap());ok(m,'no time at the start: '+cap())
    if m:LIGHT[0]=m.group(1);ok(hm(m.group(1))>hm(pg.inner_text('#clk')),f'candle lighting is at {m.group(1)} and the clock says {pg.inner_text("#clk")}')
    has('#tvon','the television is not on');sh('tv_on')
    v('ok');pg.wait_for_selector('#shul .tp');sh('front');ok('until candles' in pan(),'no clock: '+pan())
    # dragging the room moves it, and a drag is not a tap
    x0=pg.evaluate("parseFloat(document.querySelector('#shul svg').style.left)");pg.mouse.move(W*.7,H*.17);pg.mouse.down();pg.mouse.move(W*.2,H*.17,steps=6);pg.mouse.up();pg.wait_for_timeout(200)
    x1=pg.evaluate("parseFloat(document.querySelector('#shul svg').style.left)");ok(x1<x0-40,f'the room does not drag {x0} {x1}');ok('until candles' in pan(),'a drag was taken as a tap');sh('dragged')
    # every place to tap is at least 44 pixels each way
    def big():
        for r in pg.evaluate("[...document.querySelectorAll('#shul .tp rect')].map(e=>{const b=e.getBoundingClientRect();return[e.parentNode.dataset.g,Math.round(b.width),Math.round(b.height)]})"):
            if r[1]<44 or r[2]<44:E.append(f'too small to tap: {r}')
    big()
    def belt():
        v('hang');ok('has to be the buckle' in cap(),'dangling key: '+cap());sh('dangle');v('pocket');ok('is carried' in cap(),'key in pocket: '+cap());v('clasp')
        has(img('sh_belt0'),'the belt is not on the shelf');big();b0=shelf();tap('belt');ok(shelf() and shelf()!=b0,'the key is not in the belt');sh('key_in');tap('belt');has(img('sh_beltw'),'the belt is not worn');sh('belt');v('ok')
    def table(first):
        tap('table');pg.wait_for_selector('[data-it]')
        if first:
            pg.click('[data-it=one]');pg.wait_for_timeout(300);ok('two whole loaves' in cap(),'sliced: '+cap());sh('sliced');pg.click('[data-it=two]');pg.wait_for_timeout(300);ok('cloth goes on first' in cap(),'no cloth: '+cap())
        pg.click('[data-it=cloth]');pg.wait_for_timeout(300);has('#tcl','no cloth on the table')
        if first:
            pg.click('[data-go]');pg.wait_for_timeout(300);ok('double portion' in cap(),'missing: '+cap());pg.click('[data-it=cover]');pg.wait_for_timeout(300);ok('challot go on first' in cap(),'cover first: '+cap())
        for k in('two','cover','cup','salt'):pg.wait_for_selector(f'[data-it={k}]');pg.click(f'[data-it={k}]');pg.wait_for_timeout(250)
        pg.wait_for_selector('[data-v=ok]');has('image[data-p=challot_cover]','the challot are not under their cover');sh('table_laid');v('ok')
    if who=='m':
        tap('door');pg.wait_for_selector('[data-pk]');sh('pockets');pg.click('[data-pk=key]');pg.click('[data-pk=tissue]');pg.click('[data-pk=phone]');has(img('o_keys'),'the key is not in the dish');pg.click('[data-go]')
        belt();tap('books');pg.wait_for_selector('#panel .pg7');ok('Shabbat 119b' in pan() and 'מַלְאֲכֵי' in pan(),'what I read: '+pan());sh('reading');pg.click('#panel [data-n]');pg.wait_for_timeout(200)
        table(1);v('r_bed');sh('bed');tap('clothes');v('_g');sh('dressed');v('light');v('go');till('What do I do first')
        big();sh('candles');tap('light');ok('bracha comes first' in cap(),'man lights first: '+cap());has(img('sh_candles0'),'no candlesticks');v('bracha');nx();has('image[width="1116"]','I am not seen lighting the candles');sh('lit');v('thanks');has(img('sh_candles1'),'the candles are not lit');v('ok')
        ok('still lying out' in cap(),'phone: '+cap());v('ok');ok('television is still on' in cap(),'the television: '+cap());has('#tvon','the television went off by itself');sh('tv_left');v('ok')
    else:
        table(0);tap('tv');hasnt('#tvon','the television is still on');ok('television goes off' in cap(),'tv: '+cap());sh('tv_off');v('ok')
        v('r_kit');sh('kitchen');big();tap('fridge');big();has('.gl7','the fridge is not lit');sh('fridge_lit');tap('bulb');hasnt('.gl7','the fridge light is still on');has('[data-dim="1"]','the fridge is not dimmer');sh('fridge_dark');tap('shut')
        tap('urn');has('animate[attributeName="height"]','the urn is not seen filling');big();sh('urn_fill');tap('urn');tap('urn');ok('I can’t boil water on Shabbat. That falls under cooking' in cap(),'urn on: '+cap());has('circle[fill="#ff3b2f"]','no red light');sh('urn_on');v('ok')
        v('r_bath');has('rect[fill="#10163c"]','the bathroom is lit before I switch it on');sh('bath_dark');big();tap('lamp');hasnt('rect[fill="#10163c"]','the bathroom is still dark');sh('bath_lit');v('ok')
        tap('paper');v('box');tap('drawer');sh('drawer');big();tap('box');has(img('sh_tissues'),'no tissues');tap('roll');has(img('sh_noroll'),'the roll is still there');sh('tissues')
        tap('shower');ok('hot shower' in cap(),'shower: '+cap());v('ok');has(img('sh_tissues'),'the tissues went away');hasnt('rect[fill="#10163c"]','the light went off')
        v('r_bed');sh('lamp_on');big();tap('bedlamp');ok('dark when I sleep' in cap(),'my lamp: '+cap());sh('lamp_off');v('ok');tap('clothes');v('_t');tap('phone');v('mom');v('ok');sh('phone_off');v('ok');v('r_living');hasnt('#tvon','the television came back on')
        tap('door');pg.wait_for_selector('[data-pk]');ok(pg.locator('[data-pk=phone]').count()==0,'the phone is in the drawer and in my pocket')
        for k in('key','tissue','coins'):pg.click(f'[data-pk={k}]')
        sh('pockets');pg.click('[data-go]');v('clasp');tap('belt');tap('belt');sh('belt');v('ok');sh('ready');ok('alt' not in pg.get_attribute('[data-v=light]','class'),'the candles are not offered first: '+pan());v('light');till('What do I do first')
        v('bracha');ok('light first' in cap(),'woman says first: '+cap());big();sh('candles');tap('light');v('bracha');ok('cover my eyes' in cap(),'eyes: '+cap());v('eyes');pg.wait_for_selector('#panel [data-n]');has('image[height="412"]','my eyes are not covered');nx();sh('eyes');v('fam');sh('lit');v('ok');v('home')
    ok(C[0]>=(5 if who=='m' else 14),f'the clock was checked only {C[0]} times')
    if who=='m':
        till('finds some coins');sh('atdoor');v('take');ok('carried' in cap(),'coins taken: '+cap());v('home')
        v('lift');ok('muktzeh' in cap(),'lifted: '+cap());ok('no' in pg.get_attribute('#cap','class'),'no red outline');sh('lift');v('shake');ok('by the door until after Shabbat' in cap(),'shaken: '+cap());sh('shaken');v('ok')
    till('Lecha Dodi');v('ok');v('sit');ok('turn to the door' in cap(),'sit: '+cap());v('turn');sh('turned');v('ok')
    if who=='m':sh('greet');v('gs')
    pg.evaluate(f'localStorage.setItem("dawn_learnt_{who}",JSON.stringify({["kinds","bless","say","shop"] if who=="w" else []}))')# what I have read on my shelf. The shop's page has no quotation
    till('Shalom Aleichem');has(img('sh_beltw'),'I am not wearing the belt at the table');has('#tcl','the table is not laid');sh('guest');v('ok')
    # the cup: a short pour is not enough
    pg.wait_for_selector('[data-pr]');bx=pg.locator('[data-pr]').bounding_box();cx,cy=bx['x']+bx['width']/2,bx['y']+bx['height']/2
    pg.mouse.move(cx,cy);pg.mouse.down();pg.wait_for_timeout(500);pg.mouse.up();pg.wait_for_timeout(200);ok('filled right up' in pan(),'half a cup passed: '+pan());sh('half')
    pg.mouse.down();pg.wait_for_timeout(2400);pg.mouse.up()
    pg.wait_for_selector('[data-v=un]');has('image[data-p=challot_cover]','the challot are not covered');sh('covered');v('un');ok('stay covered' in cap(),'uncover: '+cap());v('cov');pg.wait_for_selector('#panel [data-n]');nx();v('ok')
    wash()
    pg.wait_for_selector('#shul .tp[data-g=half]',state='attached');pg.wait_for_timeout(800);big();sh('two_challot');tap('half');ok('must be whole' in cap(),'half: '+cap());tap('up');ok(pg.get_attribute('#shul .tp[data-g=up]','aria-pressed')=='true','not in my hand');pg.click('[data-hm]');pg.wait_for_timeout(250);ok('two whole loaves' in cap(),'one loaf: '+cap());sh('one_loaf')
    tap('low');sh('both');big();pg.click('[data-hm]');nx()
    pg.wait_for_selector('[data-v=ok]');has('image[data-p=challot_cut]','the challah is not cut');sh('cut');v('ok');v('honey');ok('Rosh Hashanah' in cap(),'honey: '+cap());v('plain');ok('at its best' in cap(),'plain: '+cap());v('dip' if who=='m' else 'on')
    ok('like an altar' in cap(),'salt not explained: '+cap());ok(('dip each' if who=='m' else 'sprinkle') in cap(),'salt: '+cap());has('image[data-p=challot_cut]','no challah when it is spoken of');sh('salt');v('ok')
    pg.wait_for_function("document.querySelector('#panel [data-v=ok]')&&document.querySelector('#panel [data-v=ok]').innerText=='Fetch the salad'");v('ok')
    if who=='m':
        till('hand is on the fridge');v('open');ok('stays shut' in cap(),'fridge: '+cap());sh('fridge');v('shut');v('ok')
        till('buzzes');v('ok');till('bathroom light is off');has('rect[fill="#10163c"]','the bathroom is lit');sh('bath_night');v('ok');till('I use tissues');tap('drawer');tap('box');has(img('sh_tissues'),'no tissues at night');sh('paper');v('ok')
    else:
        pg.wait_for_selector('#shul .tp[data-g=fridge]',state='attached');big();tap('fridge');ok('light stays off' in cap(),'fridge dim: '+cap());hasnt('.gl7','the fridge is lit on Shabbat');big();sh('fridge_shabbat');tap('f_salad');sh('salad_out');v('ok')
        till('share some Torah');has('image[data-p=salad]','the salad is not on the table');sh('salad_table')
    till('share some Torah');sh('dvar');vs=[e.get_attribute('data-v') for e in pg.query_selector_all('#panel [data-v]')] if pg.query_selector('#panel [data-v=hear]') else []
    if who=='m':ok(vs==['angels','hear'],'what I can share: '+str(vs));v('angels');pg.wait_for_selector('#panel .pg7');ok(('I tell it' in cap() or H<620) and '119b' in pan(),'my page: '+pan());sh('dvar_page');pg.click('#panel [data-n]')
    else:
        ok(vs==['kinds','bless','say','hear'],'what I can share: '+str(vs));v('say');pg.wait_for_selector('#panel .pg7');ok('Pirkei Avot 2:16' in pan() and 'finish the work' in pan(),'my page: '+pan());sh('dvar_page');pg.click('#panel [data-n]');v('"0"');sh('dvar_take');v('ok')
    till('zemirot');v('tzur' if who=='m' else 'menuchah');ok(('Tzur mishelo' if who=='m' else 'Menuchah vesimchah') in cap(),'zemer: '+cap());sh('zemer');v('ok')
    ok('zimun' in cap() and 'two of us' in cap(),'why there is no zimun: '+cap());sh('no_zimun');v('ok');pg.wait_for_timeout(200)
    ok('Retzei' in cap(),'bentching: '+cap());v('ok');pg.wait_for_selector('#panel [data-n]');sh('retzei');ok('רְצֵה' in pan(),'Retzei is not shown: '+pan()[:80]);nx()
    if who=='m':
        till('bedside lamp is still on');has('.gl7','the lamp is not lit');sh('lamp_night');v('ok');till('Shabbat morning');has('rect[fill="#10163c"]','the bathroom is lit in the morning');sh('bath_morning');v('ok')
    else:till('My room is dark');hasnt('.gl7','the lamp is lit');sh('dark_night');v('ok')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok(('I took care of 2 of the 11' if who=='m' else 'I took care of 11 of the 11') in t,'count: '+t);ok('Shabbat 119b' in t and 'bathroom light stayed off' in t if who=='m' else 'Pirkei Avot 2:16' in t and 'bathroom' not in t,'the review: '+t)
    s=json.loads(pg.evaluate(f'localStorage.dawn_shab_door_{who}'));ok(s['urn']==s['bath']==(0 if who=='m' else 1) and s['belt']==1,f'saved: {s}');pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
