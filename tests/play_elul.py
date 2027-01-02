import sys,os
from playwright.sync_api import sync_playwright
from taps import make
# plays Elul by hand: the mistakes first, then what's right. python3 tests/play_elul.py m,390,780 w,320,568
# A real finger taps and drags (touch events). Daniel follows the shofar, goes to Ezra first and comes back to him, and is too slow with HaMelech HaKadosh.
# Rachel goes to work before the shofar, and leaves Noa until after Selichot. Then the Ten Days. With `box` at the end, the money for kapparot goes straight into the box. Prints ERRORS [] if all is well
def run(b,who,W,H,box=0):
    E=[]
    try:return play(b,who,W,H,E,box)
    except Exception as e:return E+[f'stopped: {str(e)[:300]}',*[q.inner_text('#cap') for q in b.contexts[-1].pages[-1:]]]
def play(b,who,W,H,E,box):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True,is_mobile=True);pg.set_default_timeout(20000);pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];m=who=='m'
    cd=pg.context.new_cdp_session(pg);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def swipe(a,b,steps=8):
        f=lambda k,*p:cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':p[0],'y':p[1]}] if p else []})
        f('touchStart',*a)
        for i in range(1,steps+1):f('touchMove',a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps);pg.wait_for_timeout(16)
        f('touchEnd');pg.wait_for_timeout(250)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);pg.evaluate(f"openYear('{who}','elul')")
    def sh(k,says=False):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'el_{who}{W}_{n[0]:02d}_{k}.png')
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
    def say(t,why=None):
        """words I say, on a button"""
        go(t)
        if why:has(why,'said '+t)
    def read(n,turn=True):
        for i in range(n):tap(f'v{i}')
        if turn:tap('turn')
    def mom(night=0):
        if not night:
            at('mom');sh('contacts');tap('sis');has('best to ask myself');tap('all');has('means little');tap('mom')
            reply('anything I’ve done','doesn’t say what I did');reply('bad time','asking about what I did');reply('short with you');done('mom')
        else:at('mum');sh('mom_night');tap('mum');say('anything I’ve done','doesn’t say what I did');say('short with you','Of course I forgive you');go()
    # the friend: the money, the words, and three people
    def friend(night=0):
        at('a');sh('wallet');tap('a');go('Close');has('R100, and I owe');tap('b','c','d');go('Close');has('only owe R200');tap('d');sh('envelope');go('Close')
        at('pal');sh('door');tap('pal');has('paid back first');drag('env',HAND[(who if not night else 'n')]);sh('given');say('for anything I did','name it');say('kept you waiting');has('not ready');say('But I’ve paid','still hurt');say('I’ll come again');three(0)
    def three(second):
        k=[x for x in(['gran','sis','dad','cous'] if who=='w' else ['chaz','dad','josh','norm'])]
        if not second:
            at(k[0]);sh('who_comes');tap(k[0],k[1]);go('We go');has('three people to come');tap(k[2],k[3]);go('We go');has('One can stay');tap(k[3]);sh('three')
        go('We go');tap('pal');has('I forgive you' if second else 'not there');sh('answer');go()
    def talk(night=0):
        at('other');sh('other');tap('other');say('word for word','would only hurt');say('How are you','doesn’t undo it');say('spoke about you');has('I forgive you');go()
        w=who=='w';at('dad');sh('lunch');tap('gran' if w else 'chaz');has('didn’t hear it');tap('sis' if w else 'dad');tap('cous' if w else 'josh');has('what’s good about');sh('lunch_told');go('Sit down')
    HAND=dict(m=(600,830),w=(620,950),n=(690,660))

    # 1 the shofar
    at('page');sh('shofar')
    if who=='m':
        tap('page')
        for i,k in enumerate(['tek','shev','ter','tek']):
            at(k)
            if i==0:sh('which');tap('shev');has('one long sound')
            if i==1:tap('ter');has('like sighs')
            tap(k)
        has('wake us');sh('four');go('Turn')
    else:tap('bag')
    at('page');has('Shemini Atzeret');sh('pages');tap('page');has('from Ashrei');tap('turn');tap('page');has('the earth is Hashem');tap('turn');sh('ori');tap('page');read(4,False);sh('verse');tap('turn')
    # my mezuzot: the front door's is fine and goes straight back, the bedroom's goes to the sofer and another goes up
    def up(fresh):
        put=lambda p:(tap('mez'),tap(p))
        put('left');has('on the right');put('low');has('Higher')
        if fresh:put('right');has('First the bracha');tap('sid');pg.wait_for_selector('#panel .lines');ok=pg.inner_text('#panel');sh('bracha',True)
        else:tap('sid');has('no bracha')
        if fresh:
            while pg.query_selector('#panel .lines'):
                a=pg.query_selector('#panel [data-all]')
                if a:a.click()
                pg.click('#panel [data-n]');pg.wait_for_timeout(200)
        put('right');has('slant it');go('Screw');has('right for both');tap('mez');go('Screw');has('leans in');sh('leans');tap('mez');go('Screw')
    at('driver');sh('mezuzah');tap('driver');tap('top');tap('driver');tap('mez') # one screw left: a tap takes it there
    at('case');sh('case');tap('case');tap('env');has('look at it myself');tap('part0');sh('letters');tap('part1','part2');has('is whole');tap('scroll');tap('env');has('doesn’t need the sofer');tap('scroll');tap('case');up(0)
    at('case');tap('case','part2');has('letter tav');sh('crack');tap('part0','part1');tap('scroll');tap('case');has('The sofer can');tap('scroll');tap('env')
    at('old');has('isn’t kosher any more');sh('sofer');tap('old');tap('case');has('doesn’t go back');tap('new');tap('gen');has('This is the new one');tap('old');tap('gen');tap('new');tap('case');at('sid');sh('bedroom_door');up(1)
    # 2 the notebook
    at('mum');sh('notebook')
    if who=='m':
        tap('pal');friend();at('pal');sh('one_visit');tap('pal');three(1);tap('mum');mom();at('talk');sh('one_left');go('Close')
    else:tap('mum');mom();tap('talk');talk();at('pal');go('Close')
    # 3 Thandi
    at('phone');sh('ringing');tap('phone');reply('too late','shouldn’t be cruel');reply('in a few days' if who=='m' else 'Of course');done('thandi')
    if who=='m':has('let go of the anger');go()
    # 4 the night and the alarm
    at('d06');sh('calendar');tap('d02');has('on a Saturday night');tap('d12');has('fewer than four');tap('d15');has('has come');sh('calendar_no');tap('d06')
    at('lamp');sh('alarm');tap('lamp');has('before midnight');tap('late');tap('lamp');has('quarter to one')
    for _ in range(4 if who=='m' else 1):tap('late')
    sh('alarm_set');tap('lamp');at('clock');sh('ring');tap('clock');has('last part of the night' if who=='m' else 'good time');tap('lamp')
    tap('shoes');has('clothes first');drag('clothes',(560,560));sh('dressing');tap('shoes');sh('dressed');go('Out')
    at('on');sh('street');tap('on','on');sh('walking');tap('on')
    # 5 Selichot
    at('book');sh('dawn');tap('book');at('seat');sh('place');tap('seat')
    at('v0');sh('ashrei');read(2);read(3,False);sh('tehillim65');tap('turn');read(3,False);sh('daniel9');tap('turn');has('Thirteen Attributes');read(4,False);sh('thirteen');tap('turn');read(4,False);sh('thirteen2');tap('turn');has('we confess');read(4,False);sh('confess');tap('turn')
    if who=='m':at('talk');sh('outside');tap('talk');talk(1)
    else:at('pal');sh('outside');tap('pal');friend(1)
    if who=='m':tap('phone');reply('I forgive you');done('thandi_again')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    for want in(('paid Ezra back','asked my mom and Ari') if who=='m' else('paid Noa. I have more','asked my mom and Leah')):
        if want not in t:E.append('end: '+t)
    lines=pg.eval_on_selector_all('#panel p','e=>e.map(x=>x.innerText)')
    if not(len(lines)==3 and all(len(x)<=45 for x in lines)):E.append(f'lines {lines}')
    # the Ten Days, a chapter of their own
    pg.evaluate(f"openYear('{who}','ten')")
    # the Fast of Gedaliah. One sleeps, and the other gets up before daybreak
    has('Rosh Hashanah is over');sh('gedaliah_night');go('Get ready')
    if who=='m':go('sleep until');go('Sleep');has('05:04');has('while I was asleep');sh('slept');go('Get up')
    else:
        go('wake early');go('Set the alarm');has('too late')
        for i in range(9):go('Earlier')
        go('Set the alarm');has('04:45');go('Put them');go('Sleep');has('My alarm wakes me');sh('early');tap('glass');T=make(pg,E,sh);T.say('Shehakol');tap('rusk');T.say('Mezonot');T.say();T.say();go('Morning')
    at('tem');sh('ged0');tap('tem');has('Babylon');tap('vine');has('governor');tap('note');has('warned');sh('ged_note');tap('table');has('Mitzpah');sh('ged_table');go('Start')
    at('mug');sh('coffee');tap('cal');has('another day instead');drag('mug','me');has('any more');drag('mug','sink');has('go on fasting');sh('poured');go('Carry on')
    at('glass');sh('sunset');tap('glass');has('Not yet')
    for i in range(3):tap('star');pg.wait_for_timeout(300)
    has('fast is over');sh('stars');tap('glass');T=make(pg,E,sh);T.say('Shehakol');has('');at('rusk');sh('drunk')
    if who=='m':tap('rusk');T.say('Mezonot')
    else:go('In to supper')
    # 7 the Ten Days
    at('mel');sh('king');drag('kel',(578,400));has('rest of the year');drag('mel',(578,400));sh('king_in');go('Daven');at('mel');sh('quickly')
    if who=='w':tap('mel');has('straight away');sh('caught');go('Finish')
    else:at('ked');has('Too long');sh('start_again');tap('ked');has('back to the first');tap('av')
    at('bag');has('Habit is strong');sh('unsure');tap('bag');has('daven the Amidah again');tap('gev');has('back to the beginning');tap('av')
    # 8 kapparot
    at('chick');sh('kapparot')
    if who=='m':drag('chick',(190,420));has('its meat goes');sh('kapparot_done')
    elif box:tap('money');tap('box');has('proper meal');sh('kapparot_done')
    else:drag('money',(190,420));has('my atonement');sh('kapparot_money');tap('money');has('proper meal');sh('kapparot_done')
    go('Towards');pg.wait_for_selector('#panel [data-b]');sh('end_ten');t=pan()
    if 'HaMelech' not in t or 'kapparot' not in t:E.append('end: '+t)
    lines=pg.eval_on_selector_all('#panel p','e=>e.map(x=>x.innerText)')
    if not(len(lines)==3 and all(len(x)<=45 for x in lines)):E.append(f'lines {lines}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*x=a.split(',');E+=run(b,who,int(W),int(H),x==['box'])
    b.close();print('ERRORS',E)
