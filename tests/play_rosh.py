import sys,os
from playwright.sync_api import sync_playwright
from meal_steps import Table
# plays Rosh Hashanah, the night meal and then the shofar, wrong answers first: python3 tests/play_rosh.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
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
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=rosh]')
    for i in range(9):
        pg.wait_for_selector('.page');sh(f'learn{i}');last='ready' in pg.inner_text('#panel [data-n]');nx();pg.wait_for_timeout(200)
        if last:break
    for k in('tek','shev','ter'):
        pg.click(f'[data-s={k}]')
        if k=='shev':pg.wait_for_timeout(900);sh('three')
        pg.wait_for_selector(f'[data-s={k}].hd')
    sh('known');nx()
    # the night before: candles, Kiddush, the challah and the apple in honey, the meal and bentshing
    T.tap('wine','laid');ok('candles come first' in cap(),'wine before candles: '+cap());T.tap('cand');t=T.say('candles');ok('ner shel Yom Tov' in t,'candles: '+t)
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('Kiddush comes before')",timeout=40000)
    t=T.kiddush('kiddush');ok('Yom haZikaron' in t and 'melech al kol ha’aretz' in t,'Kiddush of the day: '+t);ok('shehecheyanu' in t and t.find('Zikaron')<t.find('shehecheyanu'),'Shehecheyanu in Kiddush')
    T.tap('honey','after');ok('wash' in cap(),'honey before washing: '+cap());T.tap('cup');T.wash('wash')
    T.tap('bread','cover');T.say();ok('Hamotzi' in T.said[-1],T.said[-1]);T.tap('bread');ok('honey' in cap(),'bread without honey: '+cap());T.tap('honey','dip')
    T.tap('bread','dipped')
    T.tap('bread','apple');ok('apple' in cap(),'before the apple: '+cap());T.tap('apple');T.tap('apple','slices');ok('honey' in cap(),'a dry slice: '+cap());T.tap('honey')
    T.say();ok('etz' in T.said[-1],'the apple: '+T.said[-1]);T.tap('honey','bite');ok('bite' in cap(),'Yehi Ratzon before a bite: '+cap());T.tap('apple');t=T.say('yehi');ok('shanah tovah umetukah' in t,'Yehi Ratzon: '+t)
    ok(not pg.query_selector('#shul .tp[data-g=salt]'),'the salt can be tapped');T.tap('soup','food');T.tap('apple');T.tap('chick');pg.wait_for_selector('[data-v=ok]');ok('Ya’aleh veYavo' in cap(),'not named: '+cap());sh('add');v('ok')
    t=T.say('bentsh');ok('Ya’aleh veYavo' in t and 'haZikaron' in t,'bentshing: '+t[-400:])
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('morning of Rosh Hashanah')",timeout=40000);pg.wait_for_selector('[data-v=ok]');ok(pg.query_selector('#shul image[data-lv=hh]'),'not the painting of a full shul');sh('shul');v('ok');v('say');ok('for all of us' in cap(),'say: '+cap());v('wait');ok('for me too' in cap(),'wait: '+cap());sh('stand');v('hear')
    # everybody sits in the painting, and when we stand for the shofar the drawn crowd takes its place, with every seat taken
    ok(pg.evaluate("()=>!!document.querySelector('#shul [data-stand=hh]')"),'the shul is not the full one')
    ok(pg.evaluate("()=>document.querySelector('#you')&&!document.querySelector('#shul .po-sit')"),'we are not standing')
    pg.wait_for_selector('.page');sh('bracha');nx();pg.wait_for_selector('.page');sh('bracha2');nx();v('talk');ok('Mussaf' in cap(),'talk: '+cap());sh('talk');v('smile')
    pg.wait_for_selector('.blast');pg.wait_for_timeout(1500);sh('tekiah');ok('Tekiah' in pg.inner_text('#panel'),'not named');pg.wait_for_timeout(5200);sh('both')
    pg.wait_for_selector('[data-v=ter]',timeout=60000);v('ter');ok('sighing' in cap(),'first middle: '+cap());sh('which');v('shev')
    pg.wait_for_timeout(1500);v('shev');ok('sobbing' in cap(),'second middle: '+cap());v('ter');v('ok');pg.wait_for_selector('.blast');pg.wait_for_timeout(4000);sh('gedolah')
    pg.wait_for_selector('[data-v=wake]',timeout=30000);sh('felt');v({'m':'wake','w':'cry'}[who]);sh('said');v('ok');pg.wait_for_selector('#panel [data-b]');sh('end');ok('dipped challah and an apple in honey' in pg.inner_text('#panel'),'the end: '+pg.inner_text('#panel'));pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'rh_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
