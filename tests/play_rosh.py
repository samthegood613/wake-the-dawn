import sys,os
from playwright.sync_api import sync_playwright
from meal_steps import Table
from taps import make
# plays Rosh Hashanah: the three sounds, the two days, the night meal and its simanim, the shofar, Musaf and Tashlich, mistakes first. m eats every siman and
# both go to the sea for Tashlich, and with ,home I stay at home. w eats two: python3 tests/play_rosh.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H,far=0):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'rh_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&e.height?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def snap(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'rh_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m)
    T=Table(pg,E,sh,snap)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def nx():pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(200);pg.click('#panel [data-n]')
    H9=make(pg,E,sh);red=lambda m:ok('no' in pg.get_attribute('#cap','class').split(),'no red outline: '+m)
    def till(t,ms=40000):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=ms);pg.wait_for_timeout(450)
    def drag(g,to):
        q=f'#shul .hnd[data-g="{g}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(200);mid="q=>{const e=document.querySelector(q);if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]}"
        x,y,w,h=pg.evaluate(mid,q)
        if min(w,h)<30 or not(0<x<W and 62<y<H-80):E.append(f'{g} small or out of sight {x} {y} {w} {h}')
        pg.mouse.click(x,y);pg.wait_for_timeout(150);p_=pg.evaluate(mid,f'#shul .tp:not(.hnd)[data-g="{to}"]')
        if p_ is None:return
        pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+p_[0])/2,(y+p_[1])/2,steps=4);pg.mouse.move(p_[0],p_[1],steps=4);pg.mouse.up();pg.wait_for_timeout(300)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=rosh]')
    for i in range(9):
        pg.wait_for_selector('.page');sh(f'learn{i}');last='ready' in pg.inner_text('#panel [data-n]');nx();pg.wait_for_timeout(200)
        if last:break
    for k in('tek','shev','ter'):
        H9.tap(k)
        if k=='shev':pg.wait_for_timeout(600);sh('three')
        pg.wait_for_timeout(2600)
    till('Which one was that');sh('which_sound');H9.tap('shev');ok('sobbing' in cap(),'teruah: '+cap());red('teruah');H9.tap('ter');pg.wait_for_timeout(2000);till('Which one was that');H9.tap('tek');ok('doesn’t break' in cap(),'shevarim: '+cap());H9.tap('shev')
    # the two days, in two different years
    till('hang a shofar');sh('two_days');drag('shofar','b1');ok('isn’t blown on Shabbat' in cap(),'Shabbat: '+cap());red('Shabbat');sh('not_shabbat')
    for k in('a1','a2','b2'):drag('shofar',k)
    till('blow on both');sh('hung')
    # the night before: candles, Kiddush, the challah and the apple in honey, the meal and bentshing
    till('eating with me');sh('friends');v('ok')
    T.tap('wine','laid');ok('candles come first' in cap(),'wine before candles: '+cap());T.tap('cand');t=T.say('candles');ok('ner shel Yom Tov' in t,'candles: '+t)
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('Kiddush comes before')",timeout=40000)
    t=T.kiddush('kiddush',by='Ezra' if who=='w' else None);ok('Yom haZikaron' in t and 'melech al kol ha’aretz' in t,'Kiddush of the day: '+t);ok('shehecheyanu' in t and t.find('Zikaron')<t.find('shehecheyanu'),'Shehecheyanu in Kiddush')
    T.tap('honey','after');ok('wash' in cap().lower(),'honey before washing: '+cap());T.tap('cup');T.wash('wash')
    T.tap('bread','cover');T.say();ok('Hamotzi' in T.said[-1],T.said[-1]);T.tap('bread');ok('honey' in cap(),'bread without honey: '+cap());T.tap('honey','dip')
    T.tap('bread','dipped')
    till('simanim');sh('simanim');H9.tap('apple');ok('date comes first' in cap(),'apple first: '+cap());red('apple');H9.tap('date');nx();ok('sheyitamu' in cap(),'date: '+cap());sh('date');H9.tap('apple');H9.tap('apple' if who=='w' else 'leek');
    if who=='m':ok('in my hand' in cap(),'a dry slice: '+cap())
    else:H9.tap('apple')
    H9.tap('honey');t=T.say('yehi');ok('shanah tovah umetukah' in t,'Yehi Ratzon: '+t)
    for k,w_ in(('leek','sheyikartu'),('beet','sheyistalku'),('gourd','sheyikara'),('bean','sheyirbu'),('pom','kerimon'),('head','lerosh')) if who=='m' else ():
        H9.tap(k);ok(w_ in cap(),k+': '+cap())
        if k in('gourd','head'):sh(k)
    sh('eaten');v('ok');T.tap('soup','food');T.tap('chick');till('mayim acharonim');sh('mayim');v('ok');till('nevarech');sh('zimun');v('ok');T.say();v('ok');T.say();ok(T.said.count('I answer')==2,'the zimun: '+str(T.said))
    till('Ya’aleh veYavo');sh('add');v('ok')
    t=T.say('bentsh');ok('Ya’aleh veYavo' in t and 'haZikaron' in t,'bentshing: '+t[-400:])
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('morning of Rosh Hashanah')",timeout=40000);pg.wait_for_selector('[data-v=ok]');ok(pg.query_selector('#shul image[data-lv=hh]'),'not the painting of a full shul');sh('shul');v('ok')
    till('One person blows');sh('stand');H9.tap('sid');ok('for all of us' in cap(),'with him: '+cap());red('with him')
    # everybody sits in the painting, and when we stand for the shofar the drawn crowd takes its place, with every seat taken
    ok(pg.evaluate("()=>!!document.querySelector('#shul [data-stand=hh]')"),'the shul is not the full one')
    ok(pg.evaluate("()=>document.querySelector('#you')&&!document.querySelector('#shul .po-sit')"),'we are not standing')
    H9.tap('him');pg.wait_for_selector('.page');sh('bracha');nx();pg.wait_for_selector('.page');sh('bracha2');nx();till('leans over');sh('neighbour');H9.tap('nb');ok('after Musaf' in cap(),'talk: '+cap());red('talk');H9.tap('sid')
    till('top row');sh('machzor');H9.tap('ter');ok('last row' in cap(),'last row: '+cap());H9.tap('both')
    pg.wait_for_selector('.blast');pg.wait_for_timeout(1500);sh('tekiah');ok('Tekiah' in pg.inner_text('#panel'),'not named');pg.wait_for_timeout(5200);sh('both')
    till('Which row was that',60000);H9.tap('ter');ok('sighing' in cap(),'first middle: '+cap());red('first middle');sh('which');H9.tap('shev')
    pg.wait_for_timeout(1800);till('Which row was that',60000);H9.tap('shev');ok('sobbing' in cap(),'second middle: '+cap());H9.tap('ter');till('thirty sounds');sh('thirty');v('ok')
    till('three parts');sh('musaf');drag('shof','p0');ok('Shofarot is last' in cap(),'musaf: '+cap());red('musaf');drag('zich','p1');drag('mal','p0');drag('shof','p2');till('after each of them');sh('musaf_done')
    till('longest of all');v('ok');pg.wait_for_selector('.blast');pg.wait_for_timeout(4000);sh('gedolah')
    till('in the sound of the shofar');sh('heard_in_it');H9.tap('wake');ok('Rambam' in cap(),'wake: '+cap());sh('said');H9.tap('cry');H9.tap('king');v('ok')
    till('Tashlich');sh('map');ok(('Most women' in cap())==(who=='w'),'who goes: '+cap());H9.tap('home' if far else 'sea')
    if not far:
        till('verses from Michah');sh('sea');H9.tap('near');ok('Shanah tovah' in cap(),'the one beside me: '+cap());H9.tap('book')
        for i in range(3):pg.wait_for_selector('#shul [data-g=turn]') if not i else pg.wait_for_timeout(300);sh(f'verse{i}');t=pg.text_content('#shul svg');ok(['pesha','yerachamenu','Vetashlich'][i] in t,f'verse {i}: '+t[:200]);H9.tap('turn')
        till('shake the hems');sh('read');H9.tap('hem');till('on the outside');sh('hem');pg.wait_for_timeout(1700);pg.click('#panel [data-hb]')
    pg.wait_for_selector('#panel [data-b]');sh('end');ok(('Tashlich by the sea' in pg.inner_text('#panel'))==(not far),'Tashlich in the review');ok('ate the simanim' in pg.inner_text('#panel'),'the end: '+pg.inner_text('#panel'));pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h,*z=a.split(',')
        try:E+=run(b,k,int(w),int(h),'home' in z)
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'rh_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
