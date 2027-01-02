import sys,os
from playwright.sync_api import sync_playwright
# plays a few days by the sea: python3 tests/play_honeymoon.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H,x):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    # every picture: whatever can be tapped is 40 across or more, between the words and the last 80, and nothing in the panel is cut off
    def fits(k):
        r=pg.evaluate("""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();
          if(d.innerHTML){if(p.bottom>H-76)o.push('panel low '+p.bottom);if(d.scrollHeight-d.clientHeight>2)o.push('panel scrolls '+d.scrollHeight+'/'+d.clientHeight);if(cb&&p.top<cb-1)o.push('panel over the words');d.querySelectorAll('button').forEach(e=>{const r=e.getBoundingClientRect();if(r.height<44||r.width<44)o.push('small button '+e.innerText)})}
          else document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect();if(r.width<40||r.height<40)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-3||r.bottom>H-79||r.left<-3||r.right>innerWidth+3)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb].map(Math.round))});
          return o}""")
        for e in r:ok(0,f'{k}: {e}')
    def sh(k,fit=1):
        pg.wait_for_timeout(380);n[0]+=1;pg.screenshot(path=f'honeymoon_{who}{W}_{n[0]:02d}_{k}.png')
        if fit:fits(k)
    def tap(g):
        q=f'#shul .tp[data-g={g}]';pg.wait_for_selector(q,state='attached');pg.wait_for_function("()=>!document.querySelector('#panel button')&&getComputedStyle(document.querySelector('#fade')).opacity<.05");pg.wait_for_timeout(250)
        r=pg.evaluate("q=>{const e=document.querySelector(q),t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return[x,y,!!h&&e.contains(h)]}",q)
        ok(r[2],f'{g} is covered by something');pg.mouse.click(r[0],r[1]);pg.wait_for_timeout(260)
    def no(g,t):
        tap(g);ok(t in cap(),f'{g}: '+cap());ok(pg.evaluate("document.querySelector('#cap').classList.contains('no')"),f'{g} has no red outline')
    def go(t):
        pg.wait_for_selector('#panel [data-v]');ok(t in cap(),f'not "{t}": '+cap());ok(not pg.evaluate("document.querySelector('#cap').classList.contains('no')"),'red on a right answer: '+cap());pg.click('#panel [data-v]');pg.wait_for_timeout(260)
    def till(t):
        pg.wait_for_function("t=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(t)&&getComputedStyle(document.querySelector('#fade')).opacity<.05",arg=t,timeout=30000);pg.wait_for_timeout(350)
    def pages(k):
        pg.wait_for_selector('#panel .pg7');i=0
        while pg.query_selector('#panel .pg7'):i+=1;sh(f'{k}{i}');pg.click('#panel [data-nx]');pg.wait_for_timeout(250)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=honey]')
    # packing
    till('going to the sea');sh('kitchen');no('meat','Leah’s list');tap('note');pages('list');till('cool box?');sh('pack');no('apple','buy fruit');no('spoon','Blue is for milk');sh('pack_no')
    for k in ['juice','loaf','meat','pot','plate','knife','chal','cand']:
        tap(k)
        if k=='meat':sh('seal')
    sh('packed');till('everything on Leah');tap('ok')
    # the road
    till('goes in the boot');sh('street');no('car','First I put');tap('box');till('so do I');sh('in');tap('car');till('open my siddur');sh('seat');no('wheel','Not yet');tap('siddur');pages('derech')
    till('Which one needs');sh('roads');no('shops','inside the city');sh('roads_no');tap('cot');till('Where do we say it');sh('where');no('side','dangerous');no('cot','journey is over');sh('where_no');tap('home')
    till('We say it together');sh('parked');pg.click('#panel [data-v=ok]');i=0
    while True:
        pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(200);last=pg.inner_text('#panel [data-n]')=='Finish';i+=1;sh(f'derech_say{i}',0);ok(pg.evaluate("document.querySelector('#panel').getBoundingClientRect().bottom<innerHeight-76"),'the words are low');pg.click('#panel [data-n]')
        if last:break
    till('Now we can drive');no('siddur','We’ve said it');tap('wheel');till('On the road');sh('road',0);till('stopped for petrol');sh('petrol');no('siddur','Once a day');sh('petrol_no');tap('wheel');till('our cottage.');sh('sea',0)
    # the kitchen in the cottage
    till('isn’t kosher');sh('cottage');no('kettle','First I read');tap('book');pages('book');till('before anything else');no('kettle','First I clean');sh('dirty_no');tap('soap');go('soap and water');till('Which thing')
    sh('clean');tap('fire');ok('choose something' in cap(),cap())
    def thing(k,bad,why,good,after=''):
        tap(k);ok('What does it need' in cap(),k+': '+cap());sh(k);no(bad,why);sh(k+'_no');tap(good)
        if good=='kettle':pg.wait_for_timeout(200);sh(k+'_pour',0)
        if after:till(after);sh(k+'_done');go(after)
    thing('hob','kettle','need fire','fire','quarter of an hour');thing('oven','kettle','not water','fire','half an hour');thing('sink','cloth','boiling water','kettle','pour over the bottom')
    thing('plate','big','if we can help it','cup','stays in the cupboard');thing('glass','kettle','cold drinks','soap','Washed well')
    thing('pan','kettle','Pouring is weaker','big');till('goes right under');sh('pot');tap('pan');pg.wait_for_timeout(300);sh('under',0);till('rinse it');sh('rinse');tap('ok')
    thing('counter','fire','boiling water, or a cover','cloth' if who=='w' else 'kettle','cover stays' if who=='w' else 'starting beside');till('kitchen is ready');sh('ready');go('kitchen is ready')
    # supper
    till('Supper is chicken');sh('supper');no('meat','First the pot');tap('pot');till('Now the chicken');sh('hob_pot');tap('meat');till('is cooking');sh('cooking');go('is cooking')
    tap('cup');pg.wait_for_selector('#panel [data-h=L]')
    for h in 'RRLL':
        c=pg.locator('#panel circle[fill="#ffc75e"]').count();pg.click(f'#panel [data-h={h}]');pg.wait_for_function("c=>{const n=document.querySelectorAll('#panel circle[fill=\"#ffc75e\"]').length;return n>c||!document.querySelector('.mlh')}",arg=c);pg.wait_for_timeout(120)
    def say():
        pg.wait_for_selector('#panel .lines');h0=pg.inner_text('#panel h2').split('\n')[0][:8]
        while pg.query_selector('#panel .lines') and pg.inner_text('#panel h2')[:8]==h0:
            a=pg.query_selector('#panel [data-all]')
            if a:a.click()
            pg.click('#panel [data-n]');pg.wait_for_timeout(120)
    say();pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]');pg.wait_for_timeout(1700);shot=0
    # the rest of the meal: whatever it asks for
    for turn in range(80):
        pg.wait_for_timeout(350)
        if 'Go to the sea again' in pan():break
        if pg.query_selector('#panel .lines'):say();continue
        b1=pg.query_selector('#panel [data-v]')
        if b1:
            if 'Shabbat' in cap():sh('talk')
            b1.click();continue
        g=pg.evaluate("()=>{const l=[...document.querySelectorAll('#shul .tp')].map(e=>e.dataset.g);return l}")
        if g:
            g=g[turn%len(g)]
            if not shot:sh('table',0);shot=1
            pg.evaluate("g=>document.querySelector(`#shul .tp[data-g=${g}]`).dispatchEvent(new MouseEvent('click',{bubbles:true}))",g)
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('8 of 8' in t and '6 of 6' in t and 'once, in the parked car' in t,'end: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*x=a.split(',');E+=run(b,who,int(W),int(H),x[0] if x else '')
    b.close();print('ERRORS',E)
