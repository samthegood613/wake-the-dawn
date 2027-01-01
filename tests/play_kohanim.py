"""What is new in shul: python3 tests/play_kohanim.py m,390,780 w,320,568. A weekday morning with Kaddish, and the books that somebody left out.
Then Yom Tov: called up, the blessing of the Kohanim, and hagbah. And asking for rain, by the date. A last ,week, ,yt or ,rain plays only one of them."""
import sys,os
from datetime import datetime
from playwright.sync_api import sync_playwright
from taps import make
from kaddish_steps import kaddish
from kohanim_steps import called_up,birkat,hagbah
from tef import put_on,take_off
VERB={'בָּרוּךְ שֶׁאָמַר':'stand','אַשְׁרֵי':'sit','בָּרְכוּ':'bow','שְׁמַע':'cover','ה׳ שְׂפָתַי':'steps','בָּרוּךְ אַתָּה':'bow','קָדוֹשׁ':'toes','וַאֲנַחְנוּ':'bow','וַיְהִי':'stand','קְרִיאַת':'sit','וְזֹאת':'stand'}
BAD=[]
def run(b,who,W,H,only):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=BAD;E.clear();pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def ok(x,m):
        if not x:E.append(m)
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(500);pg.screenshot(path=f'ko_{who}{W}_{n[0]:02}_{k}.png')
        o=pg.evaluate("()=>[...document.querySelectorAll('#cap,#panel')].filter(e=>e.innerHTML&&getComputedStyle(e).display!='none').map(e=>e.getBoundingClientRect()).filter(r=>r.width&&(r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight-79)).length")
        if o:E.append(k+': the words or the buttons are off the screen')
    T=make(pg,E,sh);cap=lambda:pg.inner_text('#cap');red=lambda:'no' in (pg.get_attribute('#cap','class') or '').split()
    till=lambda t:pg.wait_for_function('t=>document.querySelector("#cap").innerText.includes(t)',arg=t)
    def no(g,t):T.tap(g);ok(t in cap() and red(),f'{g}: no reason in a red outline: '+cap())
    def put(k,p,t,bad=0):
        T.tap(k);pg.wait_for_timeout(150);T.tap(p);ok(t in cap() and red()==bool(bad),f'{k} to {p}: '+cap())
    def weekday():
        pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]')
        pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('#who [data-c1=davened]')
        pg.wait_for_selector('#panel [data-x]')
        if who=='m':pg.click('#panel [data-x]');put_on(pg,E,lambda k:None,first=1,careless=0);pg.wait_for_selector('#you',state='attached');pg.wait_for_timeout(500)
        pg.click('#panel [data-x]')
        for _ in range(14):
            pg.wait_for_selector('#panel [data-v]');he=pg.inner_text('#cap .he,.sdr .he').strip();k=next(v for q,v in VERB.items() if he.startswith(q));last=he.startswith('וַאֲנַחְנוּ');pg.click(f'#panel [data-v={k}]');pg.wait_for_selector('#panel [data-x]');pg.wait_for_timeout(150);pg.click('#panel [data-x]');pg.wait_for_timeout(300)
            if last:break
            if he.startswith('קְרִיאַת') or he.startswith('וְזֹאת'):
                z=pg.query_selector('#panel [data-v=ok]')
                if z:z.click()
            if he.startswith('קָדוֹשׁ') or pg.query_selector('#panel .kdh'):
                pg.wait_for_timeout(300)
                if pg.query_selector('#panel .kdh'):kaddish(pg,E,sh,early=1)
        for _ in range(20):
            if pg.query_selector('#panel [data-lk]'):break
            if pg.query_selector('#shul .tp[data-g=hand]'):take_off(pg,E,drag=0);continue
            z=pg.query_selector('#panel [data-v=ok]') or pg.query_selector('#panel [data-x]')
            if z:z.click()
            pg.wait_for_timeout(500)
        pg.click('#panel [data-lk]');pg.wait_for_selector('#shul .tp[data-g=loose]',state='attached');pg.wait_for_timeout(500);sh('round');T.tap('loose');till('left these out');sh('books')
        T.tap('box');ok('bury them' in cap(),'the sign: '+cap());T.tap('fl');ok('kiss it' in cap(),'the floor: '+cap());T.tap('fd');ok('face down' in cap(),'face down: '+cap());sh('kissed')
        put('pg','bin','don’t throw it away',1);sh('bin');put('pg','shelf','Nobody can daven',1);put('fl','box','still whole',1);put('pg','box','Into the genizah');put('fl','shelf','back on the shelf');put('fd','shelf','Every book');sh('tidy')
        pg.click('#panel [data-hb]');pg.wait_for_selector('#shul .tp[data-g=ark]',state='attached');pg.wait_for_timeout(400);ok(not pg.query_selector('#shul image[href*=x]:not([href])'),'');sh('round2');pg.click('#panel [data-v=home]')
    def yomtov():
        pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]')
        pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('#who [data-c1=koh]')
        if who=='m':called_up(pg,T,E,sh)
        birkat(pg,T,E,sh);hagbah(pg,T,E,who,sh);pg.wait_for_selector('#who [data-tb=day]',timeout=9000)
    def rain():
        pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.wait_for_timeout(300)
        # the evenings it begins, the last Mincha before Pesach, and the first evening of Chol Hamoed
        r=pg.evaluate("()=>[[2026,11,4,0],[2026,11,4,1],[2027,11,4,1],[2027,11,5,1],[2027,3,21,0],[2027,3,22,1],[2027,6,1,0],[2026,9,20,0],[2027,0,1,0]].map(([y,m,d,n])=>+rainTime(new Date(y,m,d),n))")
        if r!=[0,1,0,1,1,0,0,0,1]:E.append(f'the dates of tal umatar: {r}')
        cap=lambda:pg.inner_text('#cap')
        for dt,ok,no,ok2,no2 in((datetime(2026,12,5,9),'wet','dry','kol','yrs'),(datetime(2027,6,1,9),'dry','wet','yrs','kol')):
            pg.clock.set_fixed_time(dt);pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('#who [data-c1=rain]');T.tap(no)
            if 'winter in Israel' not in cap():E.append('rain, no reason: '+cap())
            T.tap(ok);sh('rain');T.tap(no2);T.tap(ok2);sh('rain2');pg.click('#panel [data-hb]');pg.wait_for_selector('#who [data-tb=day]',timeout=9000)
    if only in('','week'):weekday()
    if only in('','yt'):yomtov()
    if only in('','rain'):rain()
    print(who,W,H,'ERRORS',E);pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:]:
        w,W,H,*x=a.split(',')
        try:run(b,w,int(W),int(H),x[0] if x else '')
        except Exception as q:print(a,'ERRORS',BAD,'stopped:',str(q)[:400])
    b.close()
