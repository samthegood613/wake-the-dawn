import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Yom Tov in my kitchen with the hands: mistakes first, then right. m sets the eruv and leaves a candle burning,
# g is Daniel again with a gas ring left on low, w forgets both (so she borrows a flame on Thursday and asks the Rabbi on Friday).
# python3 tests/play_yomtov.py m,390,780 w,320,568 g,390,780      Prints ERRORS [] if all is well
def run(b,how,W,H):
    who='m' if how=='g' else how;pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True);pg.set_default_timeout(30000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700)
    cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(550);n[0]+=1;pg.screenshot(path=f'yt_{how}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]');pg.wait_for_timeout(150);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(150)
    def has(t,m):
        try:pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t,timeout=9000)
        except Exception:E.append(f'{m}: {cap()} {pan()}')
    K=make(pg,E,sh)
    def put(*k):# one tap picks it up, and a second puts it down where there are two places or more
        for x in k:K.tap(x)
    def no(t,*k):# a mistake: a reason with a red outline, and another try
        put(*k);has(t,'-'.join(k));ok(pg.evaluate("document.querySelector('#cap').classList.contains('no')"),f'no red outline: {k}')
    def box(g):return pg.evaluate("g=>{const r=document.querySelector(`#shul .tp[data-g=\"${g}\"]`).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",g)
    # a point of the 900 wide drawing, on the screen
    def at(x,y):return pg.evaluate("([x,y])=>{const s=document.querySelector('#shul svg'),p=new DOMPoint(x,y).matrixTransform(s.getScreenCTM());return[p.x,p.y]}",[x,y])
    def go_(a,*to):
        pg.mouse.move(*a);pg.mouse.down()
        for t in to:pg.mouse.move(*t,steps=10);pg.wait_for_timeout(100)
        pg.mouse.up();pg.wait_for_timeout(300)
    def drag(g,x,y):pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_timeout(350);go_(box(g),at(x,y))
    def taper():pg.wait_for_selector('#shul #tpr',state='attached');pg.wait_for_timeout(700)
    def turn(t='',*wrong):
        pg.wait_for_selector('#shul .tp[data-g=knob]',state='attached')
        for w,g in wrong:no(w,g)
        if t:sh(t)
        for _ in range(3):K.tap('knob')
    pg.evaluate(f"openYear('{who}','yomtov')")
    # 1. Wednesday
    pg.wait_for_selector('#shul .tp[data-g=eruv]',state='attached');has('Wednesday','start');sh('kitchen')
    def fire(k):
        put('flame');pg.wait_for_selector('#shul .tp[data-g=match]',state='attached');sh('flames');no('few hours','match','tea');put('match',k)
        if k=='gas':turn('low')
    def eruv():
        put('eruv');has('cooked food and some bread','eruv');no('to eat with bread','rice');sh('rice_no');no('has to be cooked','raw');no('has to be cooked','carrot')
        put('bread');no('Bread alone','plate');drag('egg',424,1070);sh('plate');put('plate')
        K.say('bracha on the eruv');has('necessary on Yom Tov','declaration');sh('declare');v('ok')
        no('olive','eruv','bowl');sh('where');no('has to stay','eruv','tray');put('eruv','top');has('a note','top shelf');put('note');sh('shelved')
    if how=='m':put('phone');v('eruv');pg.wait_for_selector('#panel [data-v=ok]');ok('even if you’re not sure' in pan(),'rabbi on the eruv');sh('rabbi');v('ok');eruv();fire('candle');has('Now my candles','both done');sh('kitchen_done')
    elif how=='g':put('phone');v('no');v('ok');fire('gas');eruv()
    else:put('light');has('Is there anything else','warned');sh('warned')
    put('light')
    # 2. candles
    has('What do I do first','candles');no('bracha comes first','light');sh('candles_q');no('no need','eyes');no('bracha comes first','light');put('bracha');K.say('Yom Tov candles')
    taper();go_(at(620,1110),at(431,820));has('First I strike','match unlit')
    sh('match');go_(at(445,850),at(250,1140),at(431,820),at(507,820))
    has('Both are burning','lit');no('put it out','match','water');sh('match_down');put('match','dish')
    if who=='w':v('ask');v('ok');v('light');K.say('Shehecheyanu')
    K.tap('wine');K.tap('cup','kiddush');x=K.say('Kiddush','kiddush_words');ok('mekadesh Yisrael vehazmanim' in x and ('shehecheyanu' in x)==(who=='m'),'kiddush: '+x)
    # 3. Thursday
    if who=='w':
        has('stove is cold','cold');no('new fire','match');sh('cold');no('new fire','spark');put('jar');has('Take a light from mine','neighbour');sh('neighbour');put('jar');has('carry it home','home');sh('lit_jar')
    has('What goes in my pot','pot');sh('pot_q');no('Picking fruit','tree');no('first day for the second','fri');no('waits until after','week');no('vegetables are in','pot')
    drag('carrot',455,930);put('spud','onion','bowl');no('needs water','pot')
    if how=='g':put('extra')
    put('water');sh('pot_full');put('pot')
    taper();no('No new fire','match');sh('burners');go_(at(586,1146),at(*((225,952) if how=='g' else (215,838))),at(440,962),at(655,962))
    turn('turn_up',*([] if how=='g' else [('don’t add more','extra')]))
    has('catching','catching');no('smaller flame free','knob');sh('catching');drag('soup',655,920)
    turn('sauce',('small ring is taken','sauce'))
    has('Lunch is ready','ready');no('stays on','off_a');sh('after_cooking');put('sauce','cloth','soup');has('gas stays on','stays on');sh('served')
    K.tap('wine');K.tap('cup','kiddush_day');x=K.say('Kiddush by day');ok('Eleh mo’adei' in x and 'Moshe' not in x,'day kiddush: '+x);K.meal(1,['soup'],add=['Ya’aleh veYavo'],shot='lunch')
    # 4. carrying
    has('cheesecake','basket');no('coins have no use','coins');no('weekday','work');no('won’t use my phone','phone')
    put('tissue');no('cheesecake is why','basket');sh('basket_no');put('dish');no('get back in','basket');drag('key',455,880);put('siddur','jersey');sh('basket');put('basket')
    pg.wait_for_selector('#shul .tp[data-g=dish]',state='attached');sh('walk');put('dish');pg.wait_for_selector('#panel [data-v=ok]');sh('handed');v('ok');K.meal(0,[('yt_cake','Shehakol')],shot='cheesecake')
    # on the way home: the toy comes with me, the purse stays
    has('if it isn’t muktzeh','rule');has('set aside from Shabbat','what muktzeh is');sh('toy');no('isn’t muktzeh, so on Yom','on');put('it')
    has('safe at shul','toy at shul');sh('toy_shul');put('toy')
    has('money in it','purse');sh('purse');no('Money is muktzeh','it');sh('purse_why');put('on')
    # 5. second night
    has('Late afternoon','tempted');sh('tempted');no('second day ready','bread');no('getting ready for tomorrow','wine');put('tea');K.say('Shehakol')
    has('When do I light','sky');sh('sky_day');no('after nightfall','light');put('sky');sh('sky_dusk');put('sky');no('Three stars first','light');sh('sky_night');put('star0','star1','star2');has('Three stars','stars');put('light')
    has('What first','second night');sh('second_q');no('bracha comes first','light');put('bracha');K.say('Yom Tov candles')
    taper();sh('second_taper');go_(at(626,1136),at(215,1012) if how=='g' else at(215,904),at(431,820),at(507,820));has('taper','lit again');sh('second_lit');put('match','dish')
    if who=='w':v('kid')
    has('lay the table','lay');sh('lay');put('cover');has('challot first','challot first');put('bread','cover','wine','cup');sh('laid')
    K.tap('wine');K.tap('cup','kiddush2');x=K.say('Kiddush');ok('shehecheyanu' in x,'second kiddush: '+x);K.meal(1,['chick','salad'],add=['Ya’aleh veYavo'],shot='supper')
    # 6. Friday
    if who=='m':has('still there','eruv there');sh('friday');put('eruv')
    else:
        has('never set an eruv','no eruv');no('I ask first','cook');no('don’t use my phone','msg');sh('no_eruv');put('go');pg.wait_for_selector('#shul .tp[data-g=rav]',state='attached');sh('rabbi_street');put('rav');has('rely on it','rabbi');sh('rabbi_says');v('ok')
    has('Shabbat stew','stew');no('last minute','late');sh('stew');put('meat','spud','beans','water','pot')
    taper();K.tap('src');K.tap('a')
    has('metal sheet','blech');no('puts the fire out','off_a');no('lift the pot off','sheet');put('pot');sh('blech_open');no('still open','pot');put('sheet');sh('blech_on');put('pot');has('are covered','covered');sh('blech')
    has('Shabbat candles','shabbat candles');sh('shabbat_q')
    if who=='w':no('I light first','bracha');put('light')
    else:no('I say the bracha','light');put('bracha');K.say('Lighting')
    taper();K.tap('src');K.tap('c0');K.tap('c1');put('match','dish')
    if who=='w':has('cover my eyes','eyes');sh('eyes');put('eyes');K.say('Lighting')
    pg.wait_for_selector('#panel [data-v=ok]');sh('shabbat_in');v('ok')
    # 7. Shabbat lunch and Havdalah
    has('has come for','lunch');sh('pal');put('pal');has('bring out the stew','serve');sh('serve');put('stew')
    if who=='m':put('eruv')
    K.tap('wine');K.tap('cup','shabbat_kiddush');K.say('Kiddush by day');K.meal(1,['yt_stew'],add=['Retzei'],shot='shabbat_lunch')
    has('What do I need','havdalah');sh('drawer');no('One wick','stick');put('cup','wine','candle','match','box');has('fill the cup','fill')
    no('First the wine','candle');put('wine','match');sh('havdalah')
    for k in('cup','box','candle','cup'):K.tap(k);K.say('')
    pg.wait_for_selector('#panel [data-v=ok]');sh('shavua_tov');v('ok')
    # after Shabbat: back for the purse, and both notices
    has('purse is still there','purse waits');sh('purse_night');put('it');has('number','notices');sh('notices');put('toy','purse');has('owners can find me','both pinned');sh('pinned')
    pg.wait_for_selector('#panel [data-a]');sh('end');t=pan()
    ok(('set my eruv' if who=='m' else 'forgot my eruv') in t and ('left burning' if who=='m' else 'next door') in t,'end: '+t)
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',')
        try:E+=run(b,who,int(W),int(H))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'yt_stop_{who}{W}.png');q.close()
    b.close();print('ERRORS',E)
