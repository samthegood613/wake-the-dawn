import sys,os
from kaddish_steps import kaddish
from door_map import door_map,go,AT,END
from playwright.sync_api import sync_playwright
from tef import put_on,take_off
# plays what Sam's testers asked for: the phone, all the breakfast foods, Noa's door, the car, the yad, and looking round the shul.
# python3 tests/play_out.py m,390,780 w,360,640
def run(b,who,w,h):
    t=f'o_{who}{w}';er=[];n=[0]
    c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(9000);pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload()
    def sh(k):n[0]+=1;pg.wait_for_timeout(550);pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')
    def ok(x,k):
        if not x:er.append(k)
    def begin(day,x,**f):
        F={**{k:1 for k in'modeh washed netilat wc rinsed asher dressed shoes boker torah davened tz corners made'.split()},'kippah':1,**f}
        pg.evaluate("([w,d,f,x])=>{localStorage.clear();localStorage.setItem('dawn_learnt_'+w,JSON.stringify(['mez','kel','order']));localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f,x,pose:'up',log:{},help:[],got:[],L:1,t:480}))}",[who,day,F,x]);pg.reload();pg.wait_for_selector('#who [data-go]');pg.wait_for_timeout(500);pg.click('#who [data-go]');pg.wait_for_timeout(1100)
    cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def g(q):pg.wait_for_selector(f'#shul [data-g={q}]',timeout=20000);pg.wait_for_timeout(250);pg.eval_on_selector(f'#shul [data-g={q}]','e=>e.dispatchEvent(new MouseEvent("click",{bubbles:true}))')
    def v(q):
        # the nail is a thing in the picture, and it has the same name as a button to go on
        pg.wait_for_selector(f'#panel [data-v="{q}"],#shul .tp[data-g="{q}"]',state='attached',timeout=20000);pg.wait_for_timeout(120);b=pg.query_selector(f'#panel [data-v="{q}"]')
        b.click() if b else pg.eval_on_selector(f'#shul .tp[data-g="{q}"]','e=>e.dispatchEvent(new MouseEvent("click"))')
    def clear(k,sel):  # the words and the buttons must not cover this
        pg.wait_for_timeout(550);r=pg.evaluate("s=>{const a=document.querySelector(s).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect(),p=document.querySelector('#panel').getBoundingClientRect();return[a.top-c.bottom,(p.height?p.top:innerHeight)-a.bottom,a.left,innerWidth-a.right]}",sel);ok(min(r)>=-1,f'{k} covered {[round(q) for q in r]}')
    # the phone waits on the bedside table, then comes with me
    begin(1,430,davened=0,boker=0,torah=0);sh('table');ok(not pg.is_visible('#phb'),'phone button too early');pg.click('.hs[data-h=phone]');pg.wait_for_selector('#panel .dev',timeout=9000);pg.click('#panel [data-x]');pg.wait_for_timeout(500);ok(pg.is_visible('#phb') and not pg.query_selector('.hs[data-h=phone]'),'phone not carried');sh('carried')
    # all the foods, whichever is tapped first
    begin(1,3300,chat={'friend':0});sh('kitchen');ok(pg.is_visible('#nxt.on'),'no next note');pg.click('#nxt [data-no1]');pg.wait_for_timeout(400);ok(not pg.is_visible('#nxt'),'next note stays');ok('now' not in pg.get_attribute('#say','class').split() if pg.get_attribute('#say','class') else True,'say is lit')
    home=lambda:pg.evaluate("document.querySelector('#shul').style.display==='none'&&!document.body.classList.contains('sh')")
    def eat(k):  # it stands on my table: I tap it, say its bracha, and tap it until it is eaten
        pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached',timeout=20000);pg.wait_for_timeout(400)
        for _ in range(40):
            if home():return
            q=pg.query_selector('#panel [data-n]') or pg.query_selector(f'#shul .tp[data-g={k}]')
            if q:q.dispatch_event('click')
            pg.wait_for_timeout(420)
        ok(0,'still at the table with '+k)
    # a tap that just misses the fruit bowl is meant for it, and the apple goes to my table. Nothing is chosen from a list
    pg.touchscreen.tap(*pg.evaluate("()=>{const r=document.querySelector('.hs[data-h=fruit]').getBoundingClientRect();return[r.left+r.width/2,r.top-14]}"));pg.wait_for_selector('#shul .tp[data-g=apple]',state='attached',timeout=20000);pg.wait_for_timeout(400);ok('apple' in cap().lower(),'near tap: '+cap()[:40]);ok(not pg.query_selector('#panel [data-k]'),'a menu of foods');sh('apple');eat('apple')
    pg.locator('.hs[data-h=bread]').dispatch_event('click');pg.wait_for_selector('#panel [data-b]');ok('smaller' not in pan().lower(),'bread: '+pan()[:80]);pg.click('#panel [data-b]');pg.wait_for_timeout(300);ok(not pan().strip(),'after not now: '+pan()[:60])
    ok(all(pg.query_selector(f'.hs[data-h={q}]') for q in('banana','jar','bread','fridge')) ,'something on the counter cannot be tapped')
    pg.locator('.hs[data-h=fridge]').dispatch_event('click');pg.wait_for_selector('#shul .tp[data-g=f_yog]',state='attached',timeout=20000);pg.wait_for_timeout(500);ok(pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].map(e=>e.dataset.g).join()")=='f_juice,f_yog,f_cheese,shut','in the fridge: '+pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].map(e=>e.dataset.g).join()"));sh('foods');g('f_yog');eat('yoghurt')
    pg.locator('.hs[data-h=fridge]').dispatch_event('click');pg.wait_for_selector('#shul .tp[data-g=f_juice]',state='attached',timeout=20000);pg.wait_for_timeout(500);ok(not pg.query_selector('#shul .tp[data-g=f_yog]'),'yoghurt twice');sh('more');g('shut');pg.wait_for_timeout(500);ok(home(),'the door does not close the fridge')
    # Noa: the car, the doorway, the photo
    begin(1,2300,chat={'friend':0});pg.wait_for_timeout(400);pg.click('#nxt [data-go1]');g('to');pg.wait_for_timeout(1500);sh('drive')
    v('ok');sh('noa');g('scroll');pg.wait_for_selector('#shul [data-g=l]',state='attached',timeout=12000);pg.wait_for_timeout(600);sh('side');g('r');sh('high');g('b');g('turn');g('turn');clear('lean','#shul #mz image');sh('lean');g('fix');v('ok')
    pg.wait_for_selector('#panel .btn');[(pg.locator('#panel .btn:not(.alt)').first.dispatch_event('click'),pg.wait_for_timeout(350)) for _ in range(6) if pg.query_selector('#panel .btn:not(.alt)')]
    pg.wait_for_selector('#shul .tp[data-g=ok]',state='attached');clear('hammer','#shul #mz image');sh('hammer')
    for i in range(4):v('ok');pg.wait_for_timeout(700)
    def ham(a=None,b=None):
        # the nail at the top, and the nail at the bottom
        a=a or g;b=b or v
        pg.wait_for_selector('#shul [data-g=ok]',state='attached');pg.wait_for_timeout(300);clear('room hammer','#shul #mz image');sh('room_hammer');a('ok');pg.wait_for_timeout(700);b('ok');pg.wait_for_selector('#shul [data-g=ok]',state='detached');pg.wait_for_timeout(700)
    clear('up','#shul #mz image');sh('up');v('ok');pg.wait_for_selector('#shul [data-g=r]');pg.wait_for_timeout(600);sh('bedroom');g('l');pg.wait_for_timeout(200);ok('left' in cap(),'bed left: '+cap());g('w');pg.wait_for_timeout(200);ok('too low' in cap(),'bed low: '+cap());g('r');ham();sh('bed_up');v('ok');pg.wait_for_timeout(600);g('r');ham(v,g);sh('kit_up');v('ok');v('ok');sh('noa3')
    v('n');v('ok')
    v('q');pg.wait_for_selector('#panel [data-sd]');sh('photo');pg.click('#panel [data-sd]');pg.wait_for_selector('#panel [data-pd]',timeout=9000);sh('answer');pg.click('#panel [data-pd]');pg.wait_for_selector('#shul #ppl image');sh('rabbi');v('ok');g('l');g('r');g('t');sh('lintel');v('ok');v('y');v('n');ok('without the bracha' in pan(),'ruling: '+pan());sh('ruling');v('ok');g('hall');pg.wait_for_timeout(300);g('r');pg.wait_for_timeout(700);v('ok');pg.wait_for_timeout(600);v('ok');pg.wait_for_timeout(600);ok('what to look for' in pan(),'after: '+pan());ok(pg.locator('#shul #mz image').count()==1,'no mezuzah on the lounge');sh('look_for');v('ok');pg.wait_for_timeout(600);ok('my lounge' in cap(),'Noa: '+cap());v('ok');pg.wait_for_timeout(900);ok('first mezuzot' in cap(),'home: '+cap())
    # shul on another morning, from the front door. Every thing can be tapped, in any order, and none has to be
    dots=lambda:sorted(pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].filter(e=>e.querySelector('circle')).map(e=>e.dataset.g)"))
    def big(k):  # each thing is big enough for a finger, and clear of the badge
        for r in pg.evaluate("()=>[...document.querySelectorAll('#shul .tp rect')].map(e=>{const r=e.getBoundingClientRect();return[e.parentNode.dataset.g,Math.round(Math.min(r.right,innerWidth)-Math.max(r.left,0)),Math.round(r.height)]})"):ok(min(r[1:])>=40,f'{k}: too small to tap {r}')
        ok(pg.evaluate("()=>innerHeight-document.querySelector('#panel').getBoundingClientRect().bottom")>=80,k+': the buttons reach the badge')
    door_map(pg);sh('door');go(pg,'shul');pg.wait_for_selector('#shul [data-g=ark]',timeout=20000);sh('visit');big('visit');ok(dots()==['ark','lamp','loose','mec','seat'],'dots: '+str(dots()));ok(pg.query_selector('#shul [data-g=turn]'),'no way to turn round')
    for q in('seat','mec','lamp'):g(q);pg.wait_for_selector('#panel [data-v=b]');sh('v_'+q);v('b');pg.wait_for_timeout(250)
    ok(dots()==['ark','loose'],'tapped things still glow: '+str(dots()));ok(pg.locator('#shul .tp').count()==6,'a tapped thing has gone');ok(not cap().strip(),'words about looking: '+cap());ok(not any(q in cap()+pan() for q in'0123456789'),'something is counted: '+cap())
    g('turn');pg.wait_for_selector('#shul [data-g=out]');sh('behind');big('behind');g('case')
    for i,wrong in((0,2),(1,0),(2,1)):
        g(f'sh{i}');pg.wait_for_selector('.page.opening');pg.wait_for_timeout(400);sh(f'shulbook{i}');pg.click('#panel [data-n]');pg.wait_for_timeout(300)
        if i==1:sh('putback')
        g(f'sh{wrong}');pg.wait_for_timeout(200);ok('That shelf is for' in cap(),'wrong shelf: '+cap());g(f'sh{i}');pg.wait_for_timeout(300);ok('another one' in cap(),'put back: '+cap())
    sh('bookcase');v('b')
    g('out');pg.wait_for_timeout(600);ok('home from shul' in cap(),'visit: '+cap())
    # the yad
    def daven(by='car'):
        begin(1,2300,davened=0);pg.click('.hs[data-h=door]');
        for _ in range(12):
            pg.wait_for_timeout(500)
            q=pg.query_selector('#panel .btn:has-text("Go to shul")')
            if q:q.click()
            if pg.query_selector('#shul [data-g=car]'):break
        sh('street');ok((pg.query_selector('#shul [data-g=bike]') is not None)==(who=='m'),'whose bicycle');g(by);pg.wait_for_timeout(350);sh('mount');ok(by=='car' or 'rect' in pg.inner_html('#shul') and pg.evaluate("()=>document.querySelectorAll('#bk image').length")==1,'not on the bicycle');pg.wait_for_timeout(950);sh('off');g('shul');pg.wait_for_timeout(900);ok(not pan().strip(),'a button stays while driving');ok(not pg.is_visible('#phb'),'phone button in shul');g('door')
        if who=='m':  # tefillin first
            pg.wait_for_selector('#panel .btn:has-text("Put on my tefillin")',timeout=20000);pg.click('#panel [data-x]')
            put_on(pg,er,first=not pg.evaluate("localStorage.getItem('dawn_tefknew')"),drag=0)
        pg.wait_for_selector('#panel .btn:has-text("Open the siddur")',timeout=20000);pg.click('#panel .btn')
        for _ in range(14):
            pg.wait_for_selector('#panel [data-v]');he=pg.inner_text('.sdr .he');k={'בָּרוּךְ שֶׁאָמַר וְהָיָה הָעוֹלָם':'stand','אַשְׁרֵי יוֹשְׁבֵי בֵיתֶךָ':'sit','בָּרְכוּ אֶת ה׳ הַמְבֹרָךְ':'bow','שְׁמַע יִשְׂרָאֵל':'cover','ה׳ שְׂפָתַי תִּפְתָּח':'steps','בָּרוּךְ אַתָּה ה׳':'bow','קָדוֹשׁ קָדוֹשׁ קָדוֹשׁ':'toes','וַיְהִי בִּנְסֹעַ הָאָרֹן':'stand','קְרִיאַת הַתּוֹרָה':'sit'}[he.strip()]
            pg.click(f'#panel [data-v={k}]')
            if k=='sit' and 'ת' in he and he.startswith('ק'):break
            pg.click('#panel [data-x]')
        pg.wait_for_selector('#yad',timeout=5000);a=pg.get_attribute('#yad','transform');sh('yad');cx=w/2;pg.mouse.move(cx,h*.35);pg.mouse.down();pg.mouse.move(cx-60,h*.42,steps=6);pg.mouse.up();ok(a!=pg.get_attribute('#yad','transform'),'yad did not move');a=pg.get_attribute('#yad','transform');pg.focus('#yad');pg.keyboard.press('ArrowRight');pg.keyboard.press('ArrowUp');ok(a!=pg.get_attribute('#yad','transform'),'yad keys');sh('yad2')
        # the rest of davening, and the drasha
        pg.click('#panel [data-x]')
        for _ in range(30):
            if pg.query_selector('#panel .kdh'):kaddish(pg,er)
            if pg.query_selector('#panel [data-ds]'):break
            if pg.query_selector('#shul .tp[data-g=hand]'):take_off(pg,er,drag=0);continue
            z=pg.query_selector('#panel [data-v=ok]')
            if z:z.click();pg.wait_for_timeout(500);continue  # carrying the Torah, and taking off tefillin
            for k in'stand sit bow'.split():
                if pg.query_selector('#panel [data-x]') or pg.query_selector('#panel [data-ds]'):break
                pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(1000)
            q=pg.query_selector('#panel [data-x]')
            if q:q.click();pg.wait_for_timeout(300)
    daven()
    pg.click('#panel [data-ds]');pg.wait_for_timeout(500);sh('rabbi');pg.click('#panel [data-ls]');pg.wait_for_timeout(500);sh('drasha');ok('Rambam' in pan(),'no drasha')
    # after the drasha I look round: the ark, behind its curtain, the bookcase, one book, and I leave
    pg.click('#panel [data-lk]');pg.wait_for_selector('#shul [data-g=ark]',timeout=20000);sh('round');big('round');ok(cap().strip()=='Davening has finished.','round: '+cap())
    g('ark');pg.wait_for_timeout(700);big('curtain');sh('r_curtain');g('in');pg.wait_for_timeout(300);ok('Torah scrolls' in cap(),'inside: '+cap());sh('r_ark');v('b');pg.wait_for_timeout(250);ok('ark' not in dots() and len(dots())==4,'ark dot: '+str(dots()))
    g('turn');g('case');g('sh0');pg.wait_for_selector('.page.opening');pg.wait_for_timeout(400);sh('r_book');pg.click('#panel [data-n]');pg.wait_for_timeout(300);g('sh0');pg.wait_for_timeout(300);v('b');pg.wait_for_timeout(250);sh('r_back')
    g('out');pg.wait_for_function("()=>document.querySelector('#cap').innerText.trim()",timeout=40000);sh('r_home');ok('home from shul' in cap(),'home after looking: '+cap())
    # another morning: I daven, glance round and leave at once. Nothing is said about it. Daniel goes by bicycle
    daven('bike' if who=='m' else 'car')
    sh('after');ok(all(q in pan() for q in('Stay and listen','Go home for breakfast','Look round the shul')),'the offer: '+pan());ok(pg.evaluate("()=>innerHeight-document.querySelector('#panel').getBoundingClientRect().bottom")>=80,'the offer reaches the badge')
    pg.click('#panel [data-lk]');pg.wait_for_selector('#shul [data-g=ark]',timeout=20000);pg.wait_for_timeout(300);g('turn');g('out');pg.wait_for_function("()=>document.querySelector('#cap').innerText.trim()",timeout=40000);sh('left');ok(cap().strip().startswith('I’m home from shul.'),'left at once: '+cap())
    print(t,'ERRORS',er);c.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for q in sys.argv[1:]:who,w,h=q.split(',');run(b,who,int(w),int(h))
