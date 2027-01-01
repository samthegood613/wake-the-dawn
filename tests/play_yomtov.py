import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Yom Tov in my kitchen: wrong answers first, then right. m sets the eruv and leaves a candle burning,
# w forgets both (so she borrows a flame on Thursday and asks the Rabbi on Friday). python3 tests/play_yomtov.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700)
    cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(550);n[0]+=1;pg.screenshot(path=f'yt_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]');pg.wait_for_timeout(150);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(150)
    def has(t,m):
        pg.wait_for_timeout(150);where=cap()+' '+pan()
        ok(t in where,f'{m}: {where}')
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    def big():
        for g,w,h,x,y in pg.evaluate("()=>[...document.querySelectorAll('#shul .tp rect')].map(e=>{const b=e.getBoundingClientRect();return[e.parentNode.dataset.g,b.width,b.height,b.left+b.width/2,b.top+b.height/2]})"):
            if w<44 or h<44 or x<0 or x>W or y<60 or y>H-80:E.append(f'{g} is {w:.0f} by {h:.0f} at {x:.0f},{y:.0f}')
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached');pg.wait_for_timeout(150);pg.evaluate(f"document.querySelector('#shul .tp[data-g=\"{k}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(200)
    def pick(*k):
        for x in k:pg.click(f'#panel [data-it={x}]')
    def go():pg.click('#panel [data-go]');pg.wait_for_timeout(250)
    def hold(k=None):
        pg.wait_for_selector('#panel [data-pr]');pg.wait_for_timeout(200);el=pg.locator('#panel [data-pr]').element_handle()
        if k:sh(k)
        pg.click('#panel [data-pr]',delay=1900);pg.wait_for_function('e=>!e.isConnected',arg=el);pg.wait_for_timeout(300)
    # a point of the 800 by 600 drawing, on the screen
    def at(x,y):return pg.evaluate(f"(()=>{{const s=document.querySelector('#shul svg'),p=new DOMPoint({x},{y}).matrixTransform(s.getScreenCTM());return[p.x,p.y]}})()")
    def drag(a,*to):
        x,y=at(*a);pg.mouse.move(x,y);pg.mouse.down()
        for t in to:
            x,y=at(*t);pg.mouse.move(x,y,steps=10);pg.wait_for_timeout(120)
        pg.mouse.up();pg.wait_for_timeout(250)
    def taper():pg.wait_for_selector('#shul #tpr',state='attached');pg.wait_for_timeout(350)
    CANDLES=[(250,214),(390,214)];K=make(pg,E,sh)
    pg.evaluate(f"openYear('{who}','yomtov')")
    pg.wait_for_selector('#panel [data-v=ok]');sh('wednesday');v('ok')
    # 1. Wednesday
    pg.wait_for_selector('#shul .tp[data-g=eruv]',state='attached');sh('kitchen')
    if who=='m':
        tap('phone');v('eruv');has('even if you’re not sure','rabbi on the eruv');sh('rabbi');v('ok')
        tap('eruv');v('ok');pg.wait_for_selector('#panel [data-it=rice]');sh('foods')
        pick('rice');go();has('to eat with bread','rice');pick('raw');go();has('has to be cooked','raw egg')
        pick('bread');go();has('Bread alone','only bread');pick('bread','egg');go();has('set bread beside it','no bread');pick('bread');sh('foods_chosen');go()
        hold('hold');nx();pg.wait_for_selector('#panel [data-v=ok]');has('necessary on Yom Tov','declaration');sh('declare');v('ok')
        pg.wait_for_selector('#panel [data-v=bowl]');sh('where');v('bowl');has('olive','snack bowl');v('shelf');sh('shelved');v('ok')
        tap('flame');pg.wait_for_selector('#panel [data-v=tea]');sh('flames');v('tea');has('few hours','tea light');v('none');has('new fire','matches');v('gas');v('ok')
        sh('kitchen_done');v('light')
    else:
        v('light');has('Is there anything else','warned');sh('warned');v('light')
    # 2. candles
    pg.wait_for_selector('#panel [data-v=bracha]');sh('candles_q');big();tap('light');has('bracha comes first','light first');v('bracha');nx()
    taper();sh('match')
    drag((400,540),CANDLES[0]);has('First I strike','match unlit')
    drag(pg.evaluate("(()=>{const m=document.querySelector('#shul #tpr g').transform.baseVal[0].matrix;return[m.e,m.f]})()"),(660,330),CANDLES[0],CANDLES[1])
    pg.wait_for_selector('#panel [data-v=blow]');sh('lit');v('blow');has('not to blow it out','blow');v('down')
    if who=='w':
        v('ask');v('ok');pg.wait_for_selector('#panel [data-v=light]');v('light');nx();v('ok')
    else:v('ok')
    # Kiddush, by tapping the cup. Shehecheyanu is in it unless it was said at the candles
    K.tap('wine');K.tap('cup','kiddush');x=K.say('Kiddush','kiddush_words');ok('mekadesh Yisrael vehazmanim' in x and ('shehecheyanu' in x)==(who=='m'),'kiddush: '+x)
    # 3. Thursday
    pg.wait_for_selector('#panel [data-v=ok]');sh('thursday');v('ok')
    if who=='w':
        v('match');has('new fire','match on yom tov');sh('cold');v('nb');pg.wait_for_selector('#panel [data-v=ok]');sh('neighbour');v('ok')
    pg.wait_for_selector('#panel [data-v=today]');sh('pot_q');v('fri');has('first day for the second','for tomorrow');v('week');has('waits until after','for next week');v('today')
    v('tree');has('Picking fruit','lemon tree');v('bowl');v('after');has('at the start','topping up');v('before')
    taper();sh('burners');pg.click('#panel [data-x=match]');has('No new fire','match at hob')
    tap('src');tap('a');tap('b')
    v('wait');has('allowed','turn up');v('up');hold('turn_up')
    pg.wait_for_selector('#panel [data-v=move]');sh('catching');v('down');has('smaller flame free','turn down');v('blow');has('for nothing','blow flame')
    drag((210,135),(360,135),(500,135))
    pg.wait_for_selector('#panel [data-v=ok]');sh('moved');v('ok')
    pg.wait_for_selector('#panel [data-v=leave]');sh('sauce');v('leave');has('may turn it down','leave it');v('down');hold()
    pg.wait_for_selector('#panel [data-v=off]');sh('after_cooking');v('off');has('stays on','off');v('leave');v('ok')
    K.tap('wine');K.tap('cup','kiddush_day');x=K.say('Kiddush by day');ok('Eleh mo’adei' in x and 'Moshe' not in x,'day kiddush: '+x);K.meal(1,['soup'],add=['Ya’aleh veYavo'],shot='lunch')
    # 4. carrying
    pg.wait_for_selector('#panel [data-v=ok]');sh('door');v('ok');pg.wait_for_selector('#panel [data-it=coins]')
    pick('coins');go();has('coins have no use','coins');pick('work');go();has('weekday','work');pick('phone');go();has('won’t use my phone','phone')
    go();has('cheesecake is why','no dish');pick('dish');go();has('get back in','no key');pick('key','siddur','jersey');sh('basket');go()
    pg.wait_for_selector('#panel [data-v=ok]',timeout=30000);pg.wait_for_timeout(2500);sh('walk');v('ok');K.meal(0,[('yt_cake','Shehakol')],shot='cheesecake')
    # on the way home: the toy comes with me, the purse stays
    pg.wait_for_selector('#shul .tp[data-g=take]',state='attached');has('if it isn’t muktzeh','rule');has('set aside from Shabbat','what muktzeh is');sh('toy');v('leave');has('isn’t muktzeh, so on Yom Tov','leave the toy');sh('toy_why');big();tap('take')
    pg.wait_for_selector('#panel [data-v=ok]');has('safe at shul','toy at shul');sh('toy_shul');v('ok')
    pg.wait_for_selector('#shul .lying[data-k=purse]',state='attached');pg.wait_for_selector('#shul .tp[data-g=take]',state='attached');has('money in it','purse');sh('purse');big();tap('take');has('Money is muktzeh','move the purse');sh('purse_why');v('leave')
    # 5. second night
    pg.wait_for_selector('#panel [data-v=lay]');sh('tempted');v('lay');has('second day ready','lay early');v('sit');K.tap('cup','tea');K.say('Shehakol')
    pg.wait_for_selector('#panel [data-v=light]');sh('sky_day');v('light');has('after nightfall','early');v('wait');v('wait');sh('sky_night');v('light')
    pg.wait_for_selector('#panel [data-v=match]');sh('second_q');v('match');has('No new fire','second match');big();tap('light');has('bracha comes first','light first again');v('bracha');nx()
    taper();sh('second_taper');drag((400,540),(720,300),CANDLES[0],CANDLES[1])
    v('ok')
    if who=='w':v('kid')
    K.tap('tab','lay_now');K.tap('wine');K.tap('cup','kiddush2');x=K.say('Kiddush');ok('shehecheyanu' in x,'second kiddush: '+x);K.meal(1,['chick','salad'],add=['Ya’aleh veYavo'],shot='supper')
    # 6. Friday
    if who=='m':pg.wait_for_selector('#panel [data-v=ok]');has('eruv is on the shelf','eruv there');sh('friday');v('ok')
    else:
        v('cook');has('I ask first','cook without');v('msg');has('don’t use my phone','phone on yom tov');sh('no_eruv');v('go');pg.wait_for_selector('#panel [data-v=ok]');has('rely on it','rabbi');sh('rabbi_street');v('ok')
    pg.wait_for_selector('#panel [data-v=late]');v('late');has('last minute','late stew');v('now')
    taper();tap('src');tap('a')
    pg.wait_for_selector('#panel [data-v=ok]');sh('stew');v('ok')
    if who=='w':
        v('bracha');has('I light first','shabbat order');big();tap('light');taper();tap('src');tap('c0');tap('c1');v('ok');nx()
    else:
        v('ok');nx();taper();tap('src');tap('c0');tap('c1');v('ok')
    pg.wait_for_selector('#panel [data-v=ok]');sh('shabbat_in');v('ok')
    # 7. Shabbat lunch and Havdalah
    pg.wait_for_selector('#panel [data-v=ok]');sh('lunch');v('ok');K.tap('wine');K.tap('cup','shabbat_kiddush');K.say('Kiddush by day');K.meal(1,['yt_stew'],add=['Retzei'],shot='shabbat_lunch')
    pg.wait_for_selector('#panel [data-it=wine]');pick('wine');go();has('smell spices','no spices');pick('spice');go();has('bracha on a flame','no flame');pick('fire');sh('tray');go()
    nx();pg.wait_for_selector('#panel [data-v=ok]');sh('shavua_tov');v('ok')
    # after Shabbat: back for the purse, and both notices
    pg.wait_for_selector('#panel [data-v=ok]');has('purse is still there','purse waits');sh('purse_night');v('ok')
    for k,t in(('toy','a soft toy'),('purse','a purse')):
        pg.wait_for_selector('#shul .lnd',state='attached');pg.wait_for_function('t=>document.querySelector("#shul").textContent.includes(t)',arg=t);sh(k+'_notice');v('ok')
    pg.wait_for_selector('#panel [data-v=ok]');has('notices are on the board','both pinned');v('ok')
    pg.wait_for_selector('#panel [data-a]');sh('end');t=pan()
    ok(('set my eruv' if who=='m' else 'forgot my eruv') in t and ('left burning' if who=='m' else 'next door') in t,'end: '+t)
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
