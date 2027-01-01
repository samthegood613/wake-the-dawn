import sys,os
from playwright.sync_api import sync_playwright
from meal_steps import Table
# plays the end of Sukkot as each of them: Hoshanot, Hoshana Rabbah, Shemini Atzeret and Simchat Torah, wrong answers first.
# python3 tests/play_simchat.py m,390,780 w,320,568    Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(700);n[0]+=1;pg.screenshot(path=f'st_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[!e.height?9:c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,!e.height?0:innerHeight-e.bottom-60,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def snap(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'st_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m)
    T=Table(pg,E,sh,snap)
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(200)
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=40000);pg.wait_for_timeout(600)
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(200);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    def box(s):pg.wait_for_selector(s);pg.wait_for_timeout(300);return pg.locator(s).bounding_box()
    def down(s):bx=box(s);pg.mouse.move(bx['x']+bx['width']/2,bx['y']+bx['height']/2);pg.mouse.down()
    def hold(s,ms):down(s);pg.wait_for_timeout(ms);pg.mouse.up();pg.wait_for_timeout(250)
    # a finger dragged round the bimah. way -1 is anticlockwise, as seen from above
    def drag(way,turns):
        import math
        cx,cy,rx,ry=pg.evaluate("()=>{const s=document.querySelector('#shul svg'),m=s.getScreenCTM(),p=new DOMPoint(450,890).matrixTransform(m);return[p.x,p.y,285*m.a,125*m.a]}")
        a=math.pi/2;pg.mouse.move(cx+rx*math.cos(a),cy+ry*math.sin(a));pg.mouse.down()
        for i in range(int(turns*24)):a+=way*math.pi/12;pg.mouse.move(cx+rx*math.cos(a),cy+ry*math.sin(a));pg.wait_for_timeout(30)
        pg.mouse.up();pg.wait_for_timeout(300)
    def circuits(where):
        pg.wait_for_selector('[data-up]');pg.click('[data-dn]');ok('more than that' in pan(),'none yet: '+pan())
        pg.click('[data-up]');pg.click('[data-up]');pg.click('[data-dn]');ok('Twice' in pan() and 'more than that' in pan(),'two only: '+pan())
        for i in range(6):pg.click('[data-up]')
        ok('no more today' in pan(),'an eighth: '+pan());sh(where);pg.click('[data-dn]')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=simt]')
    if who=='m':
        # his tefillin: put on in the big window, left at home in the small one. Both are right
        till('middle days');sh('tefillin');v('ok');till('Both are right');sh('tefillin_why')
        if W>350:tap('tef')
        else:v('leave')
        till('Half the men');ok(('I have mine on' in cap()+pan())==(W>350),'his tefillin: '+cap())
    till('whole of Hallel');ok(pg.query_selector('#shul [data-stand=hm]') is not None,'nobody stands for Hoshanot');sh('shul');v('ok')
    if who=='m':
        till('without a lulav');sh('asks');v('join');ok('Without a lulav' in cap(),'join: '+cap());v('stay');v('ok')
        v('cw');ok('anticlockwise' in cap(),'clockwise: '+cap());v('acw')
        pg.wait_for_selector('[data-wk]');pg.wait_for_timeout(600);sh('circle');drag(1,.4);ok('round anticlockwise' in pan(),'dragged the wrong way: '+pan());sh('wrongway');drag(-1,.5);ok(pg.query_selector('[data-wk]'),'round already')
        for i in range(10):
            pg.evaluate("()=>{const b=document.querySelector('[data-wk]');if(b)b.click()}");pg.wait_for_timeout(400)
        v('ok')
    else:
        till('I watch from');v('ok');till('What do I hold');sh('watch');v('lul')
        for i in range(4):
            pg.click('[data-hn]');pg.wait_for_timeout(500)
            if i==1:sh('hoshana')
        v('ok')
    if who=='m':
        till('Count them');sh('hr');v('ok');circuits('seven')
        till('bundle of willows');v('br');ok('no bracha' in cap(),'br: '+cap());sh('willows');v('no')
        pg.wait_for_selector('[data-bt]')
        for i in range(5):
            pg.click('[data-bt]');pg.wait_for_timeout(300)
            if i==2:sh('beating')
        v('ok')
    else:
        till('men are in shul');sh('hr_home');ok(not pg.query_selector('[data-up],[data-bt]'),'Rachel is in shul on Hoshana Rabbah');v('ok')
    till('Shemini Atzeret');t=T.kiddush('sukkah');ok('haShemini Chag ha’Atzeret' in t and 'shehecheyanu' in t,'Kiddush of the day: '+t);ok('leishev' not in t.lower(),'Leishev in Kiddush on Shemini Atzeret')
    v('say');ok('don’t say Leishev' in cap(),'leishev: '+cap());sh('leishev');v('eat')
    t=T.meal(dict(bread='challot',food=['soup','chick'],day=['yt'],men=0 if who=='w' else 1),who,'meal');ok('Shemini Atzeret' in t,'Ya’aleh veYavo for Shemini Atzeret: '+t[-400:])
    v('take');ok('no lulav today' in cap(),'lulav: '+cap());v('leave')
    till('Next is Yizkor');sh('yizkor');v('ok');v('ok');till('on their way out');tap('seat');till('I go out now');sh('yizkor_why');tap('door');till('We wait outside');sh('outside');tap('door')
    till('asking for rain');v('ok');pg.wait_for_selector('[data-ln=chai]');pg.click('[data-ln=chai]');ok('wind and the rain' in pan(),'line: '+pan());sh('rain');pg.click('[data-ln=rain]');till('hageshem');v('ok')
    till('every scroll');sh('ark');tap('s0');tap('s1');sh('two_out');tap('s2');till('ark is empty');sh('empty');v('ok')
    if who=='m':
        till('into my arms');sh('given');v('copy');v('ok')
        def dance(to,shot=''):
            down('[data-d="1"]')
            if shot:pg.wait_for_timeout(1500);pg.mouse.up();sh(shot);down('[data-d="1"]')
            pg.wait_for_function('()=>!document.querySelector("#panel [data-d]")',timeout=40000);pg.mouse.up()
        pg.wait_for_selector('#panel [data-d="-1"]');hold('#panel [data-d="-1"]',600);ok('hakafot go anticlockwise' in pan() and 'Seven hakafot to dance' not in pan(),'clockwise dance: '+pan());sh('wrongdance')
        dance(3,'dancing');till('Ari is clapping');sh('ari');v('keep');till('from the wall');v('ok');dance(5);till('still by the wall');v('give');pg.wait_for_timeout(900);pg.wait_for_selector('#panel [data-v=ok]');sh('gave');v('ok');dance(7);till('Seven hakafot.');sh('after');v('ok')
    else:
        till('Tali squeezes');sh('women');v('ok')
        def clap(to,shot=''):
            i=0
            while pg.query_selector('#panel [data-cl]'):
                pg.evaluate("()=>{const b=document.querySelector('#panel [data-cl]');b&&b.click()}");pg.wait_for_timeout(600);i+=1
                if i==2 and shot:sh(shot)
                if i>60:E.append('the clapping never ends');break
        clap(2,'clap');till('close to the screen');sh('reach');v('sef');till('kiss them');sh('kiss');v('ok')
        clap(4);till('can’t see');v('lift');till('over everyone');sh('lifted');v('ok');clap(6);till('white scroll');v('clap');clap(7);till('Seven hakafot.');sh('asleep');v('ok')
    till('very end of it');v('ok');till('last words');sh('last');v('week');ok('don’t wait' in pan(),'week: '+pan());v('now');till('second scroll');v('ok')
    pg.wait_for_selector('[data-rb]');pg.wait_for_timeout(500);sh('end_of_scroll')
    bx=box('#shul svg');x,y=W*.8,H*.4;pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x-W*.6,y,steps=8);pg.mouse.up();sh('rolling')
    hold('[data-rb]',4500);till('created the heavens');sh('bereshit');pg.click('#panel [data-n]')
    if who=='m':
        till('called up');sh('aliyah');v('ok');pg.wait_for_selector('[data-th]');sh('tallit_low')
        hold('[data-th]',700);ok('drooping' in pan(),'let go early: '+pan());sh('droop')
        down('[data-th]');pg.wait_for_timeout(900);sh('tallit_up');till('Amen');pg.mouse.up();v('ok')
    else:
        till('Hane’arim');sh('children');v('ok');till('waves');sh('wave');v('wave');till('Amen');sh('waved');v('ok')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok(('Ari held it too' if who=='m' else 'touched a Torah') in t,'end: '+t);ok(('beat the willows' in t)==(who=='m'),'willows at the end: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
