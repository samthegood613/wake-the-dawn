import sys,os
from playwright.sync_api import sync_playwright
# plays the Three Weeks: wrong answers first, then right. python3 tests/play_threeweeks.py m,390,780 w,320,568
# The brachot scroll inside their own page, as everywhere, so only their place is checked there
# The water and rusk, the stone and the guavas are done by hand (dragged, touched or typed). Daniel wakes early for the fast (too late first) and Rachel sleeps; Daniel prepares worn shirts and buys a jersey; Rachel does neither and drops a top on the floor. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True,is_mobile=True);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];m=who=='m'
    # a real finger, and not a mouse: on a phone a drag dies if the picture lets go of it
    cd=pg.context.new_cdp_session(pg)
    def swipe(a,b,steps=8):
        f=lambda k,*p:cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':p[0],'y':p[1]}] if p else []})
        f('touchStart',*a)
        for i in range(1,steps+1):f('touchMove',a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps);pg.wait_for_timeout(16)
        f('touchEnd')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    pg.evaluate(f"openYear('{who}','weeks')")
    def sh(k,says=False):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'tw_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or(r[2]>2 and not says):E.append(f'{k} does not fit {r}')
    def has(t,msg):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=8000)
        except Exception:E.append(f'{msg}: {cap()} | {pan()}')
    def see(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=60000)
    def v(k):see(k);pg.wait_for_timeout(150);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(150)
    def nxt(t=None):
        see('ok')
        if t:sh(t)
        v('ok')
    def press(q):pg.wait_for_selector(q,state='visible');pg.wait_for_timeout(150);pg.click(q);pg.wait_for_timeout(150)
    def say(k):
        pg.wait_for_selector('#panel .lines');i=0
        while pg.query_selector('#panel .lines'):
            i+=1;sh(f'{k}{i}',True);press('#panel [data-n]')
    def wrong(k,t,right=None,shot=None):
        see(k)
        if shot:sh(shot)
        v(k);has(t,f'wrong {k}')
        if right:v(right)
    def reply(t,why=None):
        pg.wait_for_selector(f'#panel [data-r]:has-text("{t}")');press(f'#panel [data-r]:has-text("{t}")')
        if why:has(why,'phone '+t)
    # what I'm saying, by the name at the top of the page
    def bless(*names):
        for name in names:
            try:pg.wait_for_function('t=>(document.querySelector("#panel h2")||{}).textContent?.startsWith(t)&&!!document.querySelector("#panel .lines")',arg=name,timeout=15000)
            except Exception:E.append(f'no {name}: {pan()}')
            i=0
            while True:
                h=pg.query_selector('#panel .lines') and pg.inner_text('#panel h2')
                if not h or not h.startswith(name):break
                i+=1;sh('bless',True);press('#panel [data-n]')
    def fits():
        bad=pg.evaluate("()=>{const a=document.querySelector('#panel .app'),d=document.querySelector('#panel .dev').getBoundingClientRect(),h=document.querySelector('#hud').getBoundingClientRect();return[a.scrollHeight-a.clientHeight,d.top<h.bottom-8,d.bottom>innerHeight-80]}")
        if bad[0]>2 or bad[1] or bad[2]:E.append(f'music player does not fit {bad}')
    def music(wrongs,right,fine,rav=False):
        pg.wait_for_selector('#panel [data-m=none]');sh('music',True);fits()
        if rav:
            press('#panel [data-m=rav]');reply('Which music','Peninei Halacha');pg.wait_for_selector('#panel [data-r=x]',state='visible');pg.wait_for_timeout(1600);sh('rabbi',True);press('#panel [data-r=x]')
        for k,why in wrongs:
            press(f'#panel [data-m={k}]');has(why,'music '+k);sh('music_wrong',True);fits()
        press(f'#panel [data-m={right}]');has(fine,'music right');sh('music_right',True);fits();press('#panel [data-m=x]')
    def done(shot):
        pg.wait_for_selector('#panel [data-r=x]',state='visible',timeout=30000);sh(shot);press('#panel [data-r=x]')
    def it(k):press(f'#panel [data-it={k}]')
    go=lambda:press('#panel [data-go]')
    # drag by hand, from one point of the drawing to another; both in the drawing's own coordinates
    def drag(a,b):
        r=pg.evaluate("q=>{const m=document.querySelector('#shul svg').getScreenCTM();return q.map(([x,y])=>{const d=new DOMPoint(x,y).matrixTransform(m);return[d.x,d.y]})}",[a,b])
        swipe(r[0],r[1]);pg.wait_for_timeout(200)
    # everything I can touch is on the screen, between the words and the buttons
    def seen(q):
        bad=pg.evaluate("q=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel').getBoundingClientRect();return[...document.querySelectorAll(q)].map(e=>e.getBoundingClientRect()).filter(r=>r.left<0||r.right>innerWidth||r.top<c.bottom-1||r.bottom>d.top+1||r.bottom>innerHeight-80).length+(document.querySelector(q)?0:1)}",q)
        if bad:E.append(f'{q} cut off or hidden')
    # 1 the night before
    nxt('night');wrong('now','begins the evening before',None,'when');wrong('rise','goes by the sky','dawn');see('yes');sh('decide');has('06:28','the time the fast begins')
    # Daniel wakes early: too late twice, then in time; he drags the water and the rusk over (letting go too soon first). Rachel sleeps until her usual time
    if m:
        v('yes');pg.wait_for_selector('#panel [data-set]');sh('alarm');has('07:00','where the alarm stands')
        press('#panel [data-set]');has('too late','07:00 accepted');sh('toolate')
        press('#panel [data-al="-15"]');press('#panel [data-al="-15"]');press('#panel [data-set]');has('too late','06:30 accepted')
        press('#panel [data-al="-15"]');sh('earlier');press('#panel [data-set]')
        see('put');has('13 minutes','time to eat');sh('tray');seen('#shul [data-thing]')
        drag((257,625),(300,560))
        if pg.query_selector('#shul [data-done]'):E.append('put down though I let go too soon')
        drag((257,625),(497,625));sh('one_down');drag((320,640),(560,640))
        nxt('sleep');see('both');has('06:15','the alarm');sh('before_dawn');wrong('water','rusk is allowed','both');nxt('dozed')
    else:
        v('no');nxt('sleep');see('ok');has('had to decide last night','why');has('07:00','usual time');nxt('slept')
    # 2 the fast
    nxt('wall');see('temple');sh('which')
    if not pg.query_selector('#shul image') or pg.query_selector('#shul [data-g=wall]'):E.append('the wall is not painted')
    wrong('temple','three weeks later');wrong('tab','set for the breaking','wall')
    nxt('breached')
    see('five');sh('today');wrong('five','That’s Tisha B’Av','food');nxt('wash_morning');nxt('mincha');see('modim');sh('aneinu');wrong('modim','Shema Koleinu','shema')
    see('sun');sh('evening');wrong('sun','until the stars','stars');nxt('supper_water');bless('Shehakol');nxt('water')
    # 3 and 4 the phone
    nxt('buzz');reply('What time','until after Tisha');reply('sad music','festive night');sh('concert_no');reply('Coffee');done('concert')
    nxt('music_home');music([('dance','from the start')],'classical' if m else 'sad','until Rosh Chodesh' if m else 'all through',True)
    nxt('buzz2')
    if m:reply('I need it','from 17 Tammuz');reply('quick tidy','still a haircut');reply('After Tisha');done('haircut')
    else:reply('dance class','dance classes');reply('up loud','turned down');reply('Quiet music');done('class')
    nxt('after_phone')
    if not m:nxt();reply('I need it','from 17 Tammuz');reply('Just a trim','still a haircut');reply('After Tisha');done('haircut_w')
    nxt();reply('I can','until the end of Tammuz');reply('won’t dance','joy of a mitzvah');reply('love to come');done('wedding')
    # 5 something new
    see('eat');sh('guavas');seen('#shul #tw_fruit, #shul [data-g=keep]');wrong('eat','on a weekday')
    if m:
        drag((220,385),(300,250))
        if 'fridge they go' in cap():E.append('kept though I let go outside the fridge')
        drag((220,385),(600,330))
    else:v('keep')
    nxt('fridge');see('wear');sh('jersey');wrong('wear','that waits','save' if m else 'socks');nxt('bought')
    if m:
        see('trim');sh('beard');wrong('trim','trimming the beard the same way');sh('beard_why');v('leave');nxt('beard_left')
    nxt('shabbat_guava');bless('Borei Pri Ha’etz','Shehecheyanu');nxt('tasted')
    if m:see('today');sh('wear_today');v('today');say('sheh_j');nxt('jersey_on')
    # 6 before Av
    nxt('av_eve');pg.wait_for_selector('#panel [data-it=wash]')
    for k in (['wear','shop'] if m else ['wash']):it(k)
    sh('tonight');go();nxt('tonight_done');see('drawer');sh('clean');wrong('drawer','freshly washed');wrong('wash','No laundry')
    if m:v('worn')
    else:
        if pg.query_selector('#panel [data-v=worn]'):E.append('a worn top she never got ready')
        v('floor')
    nxt('dressed')
    nxt('music_nine');music([('classical','waits from Rosh Chodesh'),('dance','since the Three Weeks')],'sad' if m else 'none','even in the Nine' if m else 'nothing that has to wait')
    # 7 supper
    # the fridge and the table: the chicken is dragged, the rest go there with a tap
    pg.wait_for_selector('#shul .hnd[data-g=fish]');pg.wait_for_timeout(700);sh('supper0')
    at=lambda g:pg.evaluate("g=>{const r=document.querySelector(`#shul .tp[data-g=${g}]`).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",g)
    def lay(k,why=None):
        pg.touchscreen.tap(*at(k));pg.wait_for_timeout(250)
        if why:has(why,k)
    a=at('fish');c=at('chicken');swipe(c,(c[0],c[1]+(pg.evaluate('innerHeight')-170-c[1])));has('chicken is meat','meat');sh('supper_no')
    lay('spud','taken the taste');lay('grape','counts as wine')
    if pg.query_selector('[data-hb]'):E.append('supper ready with nothing on the table')
    for k in ['fish','beer']+([] if m else ['pasta']):lay(k)
    sh('supper_laid');press('#panel [data-hb]');nxt('sit')
    bless(*([] if m else ['Borei Minei Mezonot'])+['Shehakol']);nxt('supper');bless(*([] if m else ['Al Hamichyah'])+['Borei Nefashot'])
    # 8 washing and swimming
    pg.wait_for_selector('#panel input');sh('shower_hot');press('#panel [data-go]');has('hot shower is a pleasure','hot')
    def slide(x):pg.wait_for_selector('#panel input');pg.eval_on_selector('#panel input',f"e=>{{e.value={x};e.dispatchEvent(new Event('input'))}}")
    slide(10);press('#panel [data-go]');has('needn’t be cold','cold');pg.wait_for_selector('#panel input');press('#panel [data-none]');has('stay sticky','none');slide(50);sh('shower');press('#panel [data-go]')
    nxt('washed');nxt('buzz3');reply('sounds fun','for pleasure');reply('as exercise','even to keep healthy');reply('Tisha');done('swim');nxt('doctor')
    # 9 Shabbat Chazon
    nxt('friday')
    if m:see('yes');sh('shave');wrong('yes','don’t shave','no')
    see('old');sh('clothes');wrong('old','no mourning','fresh' if m else 'one');nxt('ready')
    see('fish');sh('shabbat_table');wrong('fish','as on every Shabbat','meat');nxt('haftarah');nxt('tune')
    # 10 Havdalah
    see('skip');sh('cup');wrong('skip','any Saturday night');wrong('pour','who drinks it','me');nxt('poured');say('havdalah');nxt('clothes_off')
    pg.wait_for_selector('#panel [data-b]');sh('end');lines=pg.eval_on_selector_all('#panel p','e=>e.map(x=>x.innerText)')
    if not(len(lines)==4 and all(len(x)<=45 for x in lines)):E.append(f'lines {lines}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
