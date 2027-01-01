import sys,os
from playwright.sync_api import sync_playwright
# plays the Three Weeks by hand: every mistake first, then what's right. python3 tests/play_threeweeks.py m,390,780 w,320,568
# A real finger taps and drags (touch events). Daniel wakes early to eat, buys the jersey and wears it, and wears shirts for an hour before Av.
# Rachel sleeps until her usual time, keeps the jersey for after Tisha B'Av, does nothing before Av, and drops a clean top on the floor. Prints ERRORS [] if all is well
def run(b,who,W,H):
    E=[]
    try:return play(b,who,W,H,E)
    except Exception as e:return E+[f'stopped: {str(e)[:300]}',*[q.inner_text('#cap') for q in b.contexts[-1].pages[-1:]]]
def play(b,who,W,H,E):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True,is_mobile=True);pg.set_default_timeout(20000);pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];m=who=='m'
    cd=pg.context.new_cdp_session(pg);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def swipe(a,b,steps=8):
        f=lambda k,*p:cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':p[0],'y':p[1]}] if p else []})
        f('touchStart',*a)
        for i in range(1,steps+1):f('touchMove',a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps);pg.wait_for_timeout(16)
        f('touchEnd');pg.wait_for_timeout(250)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);pg.evaluate(f"openYear('{who}','weeks')")
    def sh(k,says=False):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'tw_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or(r[2]>2 and not says):E.append(f'{k} does not fit {r}')
    def has(t,msg=''):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=8000)
        except Exception:E.append(f'{msg} wanted "{t}": {cap()} | {pan()}')
    # the middle of what my finger can touch: the thing's own clear rectangle. It must be in sight, between the words and the buttons, and big enough
    def at(g):
        q=f'#shul .tp[data-g="{g}"]';pg.wait_for_selector(q,state='attached',timeout=25000);pg.wait_for_function("()=>document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(330)
        r=pg.evaluate("q=>{const e=document.querySelector(q),r=([...e.children].filter(c=>c.tagName==='rect').pop()||e).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height,document.querySelector('#cap').innerText?c.bottom:0,d.height?d.top:innerHeight]}",q)
        if not(0<r[0]<W and r[4]<r[1]<min(r[5],H-80)):E.append(f'{g} out of sight {r} {cap()}')
        if min(r[2],r[3])<30:E.append(f'{g} too small {r}')
        return r[0],r[1]
    def tap(*gs):
        for g in gs:pg.touchscreen.tap(*at(g));pg.wait_for_timeout(260)
    # I pick it up with my finger and let go over the place. The places show only once it's picked up, so their middle is read after a tap.
    # With one place to go a tap is enough, so for those p is the point in the picture's own measures
    def drag(k,p):
        a=at(k)
        if not isinstance(p,str):return swipe(a,pg.evaluate("p=>{const d=new DOMPoint(...p).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[d.x,d.y]}",list(p)))
        a=at(k);pg.touchscreen.tap(*a);pg.wait_for_timeout(250)
        z=at(p);a=at(k);pg.touchscreen.tap(*a);pg.wait_for_timeout(250);swipe(a,z)
    def go(t=''):
        pg.wait_for_selector(f'#panel .btn:has-text("{t}")');pg.wait_for_timeout(200);pg.click(f'#panel .btn:has-text("{t}")');pg.wait_for_timeout(250)
    def reply(t,why=None):
        pg.wait_for_selector(f'#panel [data-r]:has-text("{t}")',state='visible');pg.wait_for_timeout(200);pg.click(f'#panel [data-r]:has-text("{t}")');pg.wait_for_timeout(200)
        if why:has(why,'phone '+t)
    def done(k):pg.wait_for_selector('#panel [data-r=x]',state='visible',timeout=30000);sh(k);pg.click('#panel [data-r=x]');pg.wait_for_timeout(300)
    def bless(*names):
        for name in names:
            try:pg.wait_for_function('t=>(document.querySelector("#panel h2")||{}).textContent?.startsWith(t)&&!!document.querySelector("#panel .lines")',arg=name,timeout=15000)
            except Exception:E.append(f'no {name}: {pan()}');return
            while pg.query_selector('#panel .lines') and pg.inner_text('#panel h2').startswith(name):pg.click('#panel [data-n]');pg.wait_for_timeout(200)
    def music(wrongs,right,fine,rav=False):
        pg.wait_for_selector('#panel [data-m=none]');sh('music',True)
        bad=pg.evaluate("()=>{const a=document.querySelector('#panel .app'),d=document.querySelector('#panel .dev').getBoundingClientRect(),h=document.querySelector('#hud').getBoundingClientRect();return[a.scrollHeight-a.clientHeight,d.top<h.bottom-8,d.bottom>innerHeight-80]}")
        if bad[0]>2 or bad[1] or bad[2]:E.append(f'music does not fit {bad}')
        press=lambda k:(pg.click(f'#panel [data-m={k}]'),pg.wait_for_timeout(250))
        if rav:press('rav');reply('Which music','Peninei Halacha');done('rabbi')
        for k,why in wrongs:press(k);has(why,'music '+k)
        press(right);has(fine,'music right');sh('music_right',True)
        if pg.query_selector('#mv'):
            press('x');has('That’s loud','not turned down');r=pg.evaluate("()=>{const r=document.querySelector('#mv').getBoundingClientRect();return[r.left,r.top,r.width,r.height]}");y=r[1]+r[3]/2;swipe((r[0]+r[2]*.85,y),(r[0]+r[2]*.15,y));sh('music_low',True)
        press('x')
    # 1 the night before, and the early morning
    at('lamp');sh('night')
    if m:
        tap('early');tap('lamp');has('06:45 is too late','too late');tap('early','early');tap('lamp');has('I put water','nothing put out');tap('rusks','jug');sh('night_set');tap('lamp')
        at('clock');sh('alarm');tap('clock');has('06:28');sh('before_dawn');tap('rusk');bless('Borei Minei Mezonot');tap('water');bless('Shehakol','Al Hamichyah','Borei Nefashot')
    else:
        tap('jug');tap('lamp');has('I set it earlier','food and no alarm');pg.reload();pg.wait_for_timeout(700);pg.evaluate("openYear('w','weeks')");tap('lamp');at('clock');has('I had to decide last night');sh('slept');tap('clock')
    # 2 what happened on the day
    at('wall');sh('wall');a=['tab','lamb','idol','scroll','wall'] if m else ['wall','scroll','tab','idol','lamb']
    for k,t in [(k,dict(tab='Tablets',lamb='daily offering',idol='idol',scroll='burnt',wall='set for this')[k]) for k in a]:
        if pg.query_selector('#panel .btn'):E.append('on before I looked at all five')
        tap(k);has(t,k)
    sh('wall_five');go('Start')
    # 3 what waits today
    at('drink');sh('bathroom');tap('drink');has('That’s drinking');tap('basin','soap','shoes');has('only on Tisha');sh('ready');go('Start')
    # 4 Aneinu
    at('slip');sh('aneinu')
    for k,t in [('modim','for thanks'),('sim','ask for peace'),('retzei','accept our davening')]:drag('slip',k);has(t,k)
    drag('slip','shema');has('only at Mincha');sh('aneinu_in');go('Daven')
    # 5 the stars
    tap('glass');has('until three stars');sh('not_yet')
    for _ in range(3):tap('star')
    has('The fast is over');sh('stars');tap('glass');bless('Shehakol');has('Cold water first')
    # 6 the phone, and my calendar
    at('phone');sh('phone');tap('phone');reply('I can’t','until the end of Tammuz');reply('won’t dance','joy of a mitzvah');reply('love to come');pg.wait_for_timeout(1500)
    reply('What time','until after Tisha');reply('sad music','festive night');reply('Coffee');done('chat')
    at('hair');sh('calendar');drag('gym',(400,535));has('fine until Av');drag('wed',(300,535));has('before Av');go('calendar');has('still there')
    drag('hair',(500,535));has('haircut too');tap('dance');has('wait');sh('calendar_no');go('calendar');has('Swim is still there');tap('swim');has('doctor');sh('calendar_done');go('calendar')
    pg.wait_for_timeout(700);music([('dance','from the start')],'classical' if m else 'sad','until Rosh Chodesh' if m else 'all through',True)
    # 7 something new
    at('guavas');sh('guavas');drag('guavas','eat');has('on a weekday');drag('guavas','fridge');has('keep until Shabbat');sh('guavas_in');go('shops')
    at('jersey');sh('shop');tap('till');has('Nothing is on');drag('jersey','me');has('The first time I wear it');drag('jersey','counter');has('Until Av begins');tap('socks');has('no Shehecheyanu');sh('shop_counter');tap('till')
    # 8 his beard
    if m:at('trim');sh('beard');drag('trim',(406,425));has('shaving and trimming');drag('comb',(406,425));has('I comb it');sh('beard_comb');go('candles')
    # 9 Shabbat before Av
    at('guavas');sh('shabbat_guavas');tap('guavas');bless('Borei Pri Ha’etz','Shehecheyanu');tap('guavas');at('jersey');sh('jersey');drag('jersey','me' if m else 'cup')
    if m:bless('Shehecheyanu');has('I wear it');sh('jersey_on')
    # 10 before Av
    at('s0');sh('before_av')
    if m:
        drag('load',(130,540));drag('s0',(430,450));sh('an_hour');pg.wait_for_timeout(1000);tap('shop');pg.wait_for_timeout(1500);tap('s1');pg.wait_for_timeout(1300);sh('later');tap('s2');pg.wait_for_timeout(1400);has('The sun has set');sh('sunset');go('Rosh Chodesh')
    else:go('afternoon')
    # 11 something to wear
    at('fresh');sh('nine_days');tap('load');has('No washing');drag('fresh','me');has('I don’t wear that');tap('socks');has('as usual')
    if m:tap('worn')
    else:
        if pg.query_selector('#shul .tp[data-g=worn]'):E.append('a worn top she never got ready')
        drag('fresh','floor');has('step on it');sh('floor');tap('floor1')
    has('sheets and towels');sh('dressed');go('Start')
    tap('phone');reply('Let me see');done('coming');music([('classical','waits from Rosh Chodesh'),('dance','since the Three Weeks')],'sad' if m else 'none','even in the Nine' if m else 'nothing that has to wait')
    # 12 supper
    at('fish');sh('supper');drag('chicken',(424,1015));has('chicken is meat','meat');sh('supper_no');tap('spud');has('taken the taste');tap('grape');has('counts as wine')
    if pg.query_selector('[data-hb]'):E.append('supper ready with nothing on the table')
    drag('fish',(300,1015));tap('beer')
    if not m:tap('pasta')
    sh('supper_laid');go('sit down')
    if not m:tap('fish');has('Pasta first');tap('pasta');bless('Borei Minei Mezonot')
    tap('fish');bless('Shehakol');at('beer');sh('eating');tap('beer');bless(*([] if m else ['Al Hamichyah'])+['Borei Nefashot'])
    # 13 the water
    at('soap');sh('shower');tap('soap');has('hot shower is a pleasure')
    def turn(to):
        r=pg.evaluate("v=>{const s=document.querySelector('#shul svg').getScreenCTM(),k=document.querySelector('#shul [data-g=tap]>g').getBoundingClientRect(),d=new DOMPoint(262+v*2.76,607).matrixTransform(s);return[k.left+k.width/2,k.top+k.height/2,d.x,d.y]}",to);swipe(r[:2],r[2:])
    turn(8);sh('cold');tap('soap');has('needn’t be cold');tap('towel');has('stay that way');turn(50);sh('lukewarm');tap('soap');has('shampoo');pg.wait_for_timeout(500);sh('soapy')
    # 14 Shabbat Chazon
    at('shab');sh('clothes');tap('old');has('no mourning')
    if m:tap('shaver');has('don’t shave')
    drag('shab',(470,485));has('as on any Shabbat');tap('shoes' if m else 'week')
    if not m:has('leave out one thing')
    sh('laid_out');go('dressed')
    at('chicken');sh('friday_fridge');tap('fish')
    if pg.query_selector('[data-hb]'):E.append('Friday night without meat and wine')
    drag('chicken',(424,1015));has('we eat meat');tap('wine' if m else 'grape');pg.wait_for_timeout(500)
    if 'Kiddush' not in cap():print('the tap after the drag was lost: once more');tap('wine' if m else 'grape')
    has('Kiddush');sh('friday_table');go('sit down')
    # 15 the haftarah. The usual tune is sung twice before it drops
    at('page');pg.wait_for_timeout(1700);sh('haftarah');tap('page');has('still the usual');pg.wait_for_function("()=>document.querySelectorAll('#nt g[fill=\"#3b4a7a\"]').length>2",timeout=20000);sh('haftarah_sad');tap('page');has('The notes go down')
    # 16 Havdalah, with the drawer from Shabbat day
    tap('drawer');sh('drawer');tap('cup','wine','candle','match','clove');tap('wine');pg.wait_for_selector('[data-pr]');pg.evaluate("document.querySelector('[data-pr]').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))")
    pg.wait_for_timeout(3200);pg.evaluate("for(const t of['pointerup','pointercancel','click'])document.querySelector('[data-pr]')?.dispatchEvent(new PointerEvent(t,{bubbles:true}))");pg.wait_for_timeout(1500)
    if pg.query_selector('[data-pr]'):pg.evaluate("document.querySelector('#panel [data-v],#panel [data-ok]')?.click()")
    tap('match')
    for g in('cup','clove','candle','cup'):
        tap(g);pg.wait_for_selector('#panel .lines',timeout=12000)
        while pg.query_selector('#panel .lines'):pg.click('#panel [data-n]');pg.wait_for_timeout(200)
    at('cup');has('child of about six to nine');sh('cup');drag('cup','bowl');has('is drunk');drag('cup','me');at('shab');sh('hang');drag('shab',(745,380))
    pg.wait_for_selector('#panel [data-b]');sh('end');lines=pg.eval_on_selector_all('#panel p','e=>e.map(x=>x.innerText)')
    if not(len(lines)==4 and all(len(x)<=45 for x in lines)):E.append(f'lines {lines}')
    if ('dropped' in lines[1])==m:E.append(f'end {lines}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
