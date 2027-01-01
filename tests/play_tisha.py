import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Tisha B'Av: wrong answers first, then right. m packs little, w packs everything. python3 tests/play_tisha.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'tb_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>document.querySelector("#cap").innerText.includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(500)
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(200);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    def has(t,m):ok(t in cap(),f'{m}: {cap()}')
    def pick(*k):
        for x in k:pg.click(f'[data-it={x}]')
    def go():pg.click('[data-go]');pg.wait_for_timeout(300)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');sh('list');pg.click('[data-y=av]')
    v('ok');v('wait');has('normal meal is eaten earlier','one big meal');v('eat');K=make(pg,E,sh);K.meal(1,['soup','salad'],shot='meal');v('ok')
    pg.wait_for_selector('[data-it=wine]');sh('spread')
    for bad,words in(('chicken','No meat'),('fish','No fish'),('wine','No wine')):
        pick(bad);go();has(words,bad)
    go();has('at least two','empty plate')
    pick('egg','lentils');go();has('Only one cooked dish','two cooked');sh('two_cooked');pick('lentils','bread');sh('plate');go()
    pg.wait_for_selector('[data-v=tp]');sh('where')
    v('tp');has('Not at the table','table with friend');sh('not_table');v('fp');has('sits alone','floor with friend');v('tm');has('sit low','alone at table')
    tap('fm');pg.wait_for_selector('[data-v=ok]');sh('corners');v('ok');K.tap('bread');pg.wait_for_timeout(300);has('wash my hands','bread before washing');K.tap('cup','floor');K.wash();K.tap('bread','floor_bread');K.say('Hamotzi');K.tap('egg','floor_egg');x=K.say('Birkat','floor_bentsh');ok('Yerushalayim' in x,'bentshing: '+x);sh('ate');v('ok')
    pg.wait_for_selector('[data-it=water]');sh('bag');pick('water');go();has('don’t drink','water')
    if who=='w':pick('eichah','cushion','torch')
    go()
    pg.wait_for_selector('#shul .tp');sh('shoes');tap('shoes');v('leather');has('leather too','leather again');v('canvas' if who=='m' else 'rubber');sh('new_shoes');v('ok')
    pg.wait_for_selector('[data-it=close]');sh('five');pick('walk');go();has('walk to shul','walk');pick('eat','wash','shoes','cream');go();has('four of the five','four');pick('close');go();sh('five_ok');v('ok')
    pg.wait_for_selector('[data-v=ok]');sh('shul');v('ok');sh('curtain');v('ok')
    v('seat');has('We sit low','seat');v('stand');has('sit low','stand');v('low');sh('low');ok(('cushion' if who=='w' else 'bare floor') in cap(),'cushion: '+cap());v('ok')
    v('bright');has('don’t greet','bright');v('none');has('meant it kindly','silent');sh('greet');v('soft');v('ok')
    pg.wait_for_selector('.page');ok(('torch' if who=='w' else 'didn’t bring a book') in cap(),'eichah: '+cap());sh('eichah');pg.click('#panel [data-n]')
    v('fun');has('only learn sad things','cheerful');sh('learn');v('git' if who=='m' else 'mel');has('Gittin' if who=='m' else 'Melachim','book');v('ok')
    pg.wait_for_selector('#shul .tp[data-g=beitar]',state='attached');sh('stones')
    for i,k in enumerate(('beitar','wild','one','two','plough')):
        tap(k);pg.wait_for_selector('[data-v=ok]');
        if i in(0,4):sh('stone_'+k)
        v('ok')
    has('Baseless hatred','hatred');v('ok');sh('kind');v('write' if who=='m' else 'think');v('ok')
    if who=='w':sh('morning');v('home');pg.wait_for_selector('[data-v=ok]');sh('kinot');v('ok')
    else:
        pg.wait_for_selector('#shul .tp[data-g=tef]',state='attached');sh('things');tap('tef');has('until Mincha','tefillin in the morning');sh('no_tefillin');tap('sid');tap('kin');pg.wait_for_selector('[data-v=ok]');sh('kinot_shul');v('ok')
    v('sunset');has('until midday','sunset');sh('midday');v('noon');sh('up');v('ok')
    if who=='m':
        pg.wait_for_selector('#shul .tp[data-g=sid]',state='attached');tap('sid');has('waited since this morning','siddur first');sh('mincha');tap('tef');v('ok')
    else:pg.wait_for_selector('[data-v=hallel]');sh('mincha')
    v('hallel');has('Nachem','hallel');v('nachem');v('ok')
    v('now');has('stars come out','too soon');sh('dusk');v('stars')
    v('chicken');has('no meat','chicken after');v('wine');has('no meat and drink no wine','wine after');sh('stars');v('water');K.snack([('water','Shehakol')],[],'water');K.snack([('apple','etz')],['Nefashot'],'apple');sh('after');v('ok')
    if who=='m':v('ok');v('ok')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok('bread and a hard-boiled egg' in t,'meal: '+t);ok(('canvas' if who=='m' else 'rubber') in t,'shoes: '+t);ok(('wrote to someone' if who=='m' else 'still thinking') in t,'kind: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
