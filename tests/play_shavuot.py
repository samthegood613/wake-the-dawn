import sys,os
from yizkor_steps import yizkor
from taps import make
from playwright.sync_api import sync_playwright
# plays the night of Shavuot: python3 tests/play_shavuot.py m,390,780 w,320,568
# four nights: the shiur, tea and the dawn; the table, a nap and the dawn; the steps and the Ten Commandments; and bed after one sitting. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700)
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'v_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&e.height?e.top-c.bottom:9,innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    cap=lambda:pg.inner_text('#cap')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'[data-v={k}]');pg.wait_for_timeout(200);pg.click(f'[data-v={k}]')
    def nx():pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(200);pg.click('#panel [data-n]')
    def tap(t):pg.click(f'#panel [data-t="{t}"]');pg.wait_for_timeout(200)
    def ok_(t):pg.wait_for_selector('[data-v=ok]');pg.wait_for_timeout(150);ok(t in cap(),f'{t}: '+cap());sh('said');v('ok')
    def word(k):pg.wait_for_selector(f'[data-w={k}]');pg.wait_for_timeout(200);sh('word_'+k);pg.click(f'[data-w={k}]')
    C='Leah' if who=='w' else 'Ezra';O='Daniel' if who=='w' else 'Rachel'
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.wait_for_selector('[data-y=shav]');sh('list');pg.click('[data-y=shav]')
    for i in range(9):
        pg.wait_for_selector('.page');sh(f'learn{i}');last='ready' in pg.inner_text('#panel [data-n]');nx();pg.wait_for_timeout(200)
        if last:break
    # the first night: every word, the shiur, tea with the other one, and the dawn
    pg.wait_for_selector('[data-v=ok]');sh('shul');v('ok');ok_(C);ok(not pg.query_selector('[data-v=bed]'),'bed before learning')
    word('sinai');ok_('Bartenura');pg.wait_for_selector('[data-v=n]');sh('asked');v('n');ok_('last year')
    pg.wait_for_selector('[data-v=shiur]');ok('quarter to one' in cap(),'one: '+cap());sh('two_things');v('shiur');ok_('why was it written');ok_('kindness');ok_(O)
    pg.wait_for_selector('[data-v=tea]');ok('three o’clock' in cap(),'three: '+cap());sh('three');v('tea');K=make(pg,E,sh);pg.wait_for_selector('#shul .tp[data-g=urn]',state='attached');pg.wait_for_timeout(400);ok('Yom Tov' in cap(),'urn: '+cap());pg.screenshot(path=f'v_{who}{W}_urn.png');K.tap('urn');pg.wait_for_timeout(1900);K.tap('cup');pg.wait_for_timeout(300);pg.screenshot(path=f'v_{who}{W}_shehakol.png');K.say('Shehakol');ok_(O);pg.wait_for_selector('[data-v=h]');sh('why_stayed');v('h');ok_('hadn’t seen')
    pg.wait_for_selector('[data-v=word]');sh('half_past_four');v('word');ok(not pg.query_selector('[data-w=sinai]'),'the same word twice');word('pass');pg.wait_for_selector('.chn');tap('The prophets');ok('Not yet' in cap(),'order: '+cap());sh('chain')
    for t in('Yehoshua','The elders','The prophets','The Great Assembly'):tap(t)
    sh('chained');nx();ok_('ever since');pg.wait_for_timeout(1300);sh('dawn');ok('getting light' in cap() and 'awake before' not in cap(),'dawn: '+cap());v('ok');ok_('brachot on Torah')
    yizkor(pg,sh,E,'second day of Shavuot');pg.wait_for_selector('#panel [data-b]');sh('end');t=pg.inner_text('#panel');ok('Megillat Ruth' in t and 'until the morning' in t and 'over tea' in t and 'shiur' in t,'end: '+t)
    # again: stay at the table, shut my eyes at three, and still see the dawn
    pg.click('#panel [data-a]');v('ok');v('ok');word('yeho');ok_('tent');pg.wait_for_selector('[data-v=l]');v('l');ok_('next page')
    v('sit');word('sinai');v('ok');v('y');v('ok');v('nap');pg.wait_for_timeout(1200);ok_('half past five');pg.wait_for_timeout(1300);v('ok');v('ok');yizkor(pg,sh,E,'second day of Shavuot');pg.wait_for_selector('#panel [data-b]');sh('napped');t=pg.inner_text('#panel');ok('slept on my book' in t and 'missed the Rabbi’s shiur' in t,'nap end: '+t)
    # a third time: the steps, the Ten Commandments, and then bed after one sitting
    pg.click('#panel [data-a]');v('ok');v('ok');word('pass')
    for t in('Yehoshua','The elders','The prophets','The Great Assembly'):tap(t)
    nx();v('ok');v('shiur');v('ok');v('ok');v('ok');v('air');ok_('stars');v('ten');sh('shabbat');nx();pg.wait_for_selector('.ten');tap('Put up a mezuzah');ok('isn’t one of the ten' in cap(),'wrong: '+cap());tap('Honour your father and mother');nx();pg.wait_for_timeout(200);tap('Don’t steal');nx();ok_('morning');pg.wait_for_timeout(1300);v('ok');v('ok');yizkor(pg,sh,E,'second day of Shavuot');pg.wait_for_selector('#panel [data-b]');ok('Ten Commandments' in pg.inner_text('#panel'),'ten end')
    pg.click('#panel [data-a]');v('ok');v('ok');word('sinai');v('ok');v('m');v('ok');v('bed');yizkor(pg,sh,E,'second day of Shavuot');pg.wait_for_selector('#panel [data-b]');sh('bed');ok('home to bed' in pg.inner_text('#panel'),'bed end');pg.click('#panel [data-b]');pg.wait_for_timeout(500);pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'v_stop_{k}{w}.png')
    print('ERRORS',E);b.close()
