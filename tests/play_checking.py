import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
from meal_steps import Table
# plays an omelette and a salad: python3 tests/play_checking.py m,390,780 w,320,568
# m lifts the spot out, looks at the leaves at the window and feeds Pretzel first. w throws the egg away, stops after rinsing and eats first. None of these is a mistake
# A wrong tap at every step. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    # whatever can be tapped is 44 across or more, between the words and the last 80, and nothing in the panel is cut off
    def fits(k):
        for e in pg.evaluate("""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();
          if(d.innerHTML){if(p.bottom>H-76)o.push('panel low '+p.bottom);if(d.scrollHeight-d.clientHeight>2)o.push('panel scrolls '+d.scrollHeight+'/'+d.clientHeight);if(cb&&p.top<cb-1)o.push('panel over the words');d.querySelectorAll('button').forEach(e=>{const r=e.getBoundingClientRect();if(r.height<44||r.width<44)o.push('small button '+e.innerText)})}
          else document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect();if(r.width<44||r.height<44)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-3||r.bottom>H-79||r.left<-3||r.right>innerWidth+3)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb].map(Math.round))});
          return o}"""):ok(0,f'{k}: {e}')
    def sh(k,fit=1):
        pg.wait_for_timeout(380);n[0]+=1;pg.screenshot(path=f'checking_{who}{W}_{n[0]:02d}_{k}.png')
        if fit:fits(k)
    def tap(g):
        q=f'#shul .tp[data-g={g}]';pg.wait_for_selector(q,state='attached');pg.wait_for_function("()=>!document.querySelector('#panel button')&&getComputedStyle(document.querySelector('#fade')).opacity<.05");pg.wait_for_timeout(250)
        r=pg.evaluate("q=>{const e=document.querySelector(q),t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return[x,y,!!h&&e.contains(h)]}",q)
        ok(r[2],f'{g} is covered by something');pg.mouse.click(r[0],r[1]);pg.wait_for_timeout(260)
    red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    def no(g,t):tap(g);ok(t in cap(),f'{g}: '+cap());ok(red(),f'{g} has no red outline')
    def yes(g,t):tap(g);ok(t in cap(),f'{g}: '+cap());ok(not red(),'red on a right answer: '+cap())
    def go(t):pg.wait_for_selector('#panel [data-v]');ok(t in cap(),f'not "{t}": '+cap());ok(not red(),'red on a right answer: '+cap());pg.click('#panel [data-v]');pg.wait_for_timeout(260)
    def till(t):pg.wait_for_function("t=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(t)&&getComputedStyle(document.querySelector('#fade')).opacity<.05",arg=t,timeout=30000);pg.wait_for_timeout(350)
    def pages(k):
        pg.wait_for_selector('#panel .pg7');i=0
        while pg.query_selector('#panel .pg7'):i+=1;sh(f'{k}{i}');pg.click('#panel [data-nx]');pg.wait_for_timeout(250)
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=check]')
    # the eggs
    A1=who=='m'
    till('an omelette and a salad');sh('counter');no('egg','First I read');tap('book');pages('book');till('I need an egg');no('bin','First I need an egg');yes('egg','Where do I break it');sh('held');no('bowl','First into the glass');sh('into_bowl')
    yes('glass','Is there any blood');sh('egg1');no('bin','no blood in this one');no('spoon','no blood in this one');no('egg','One at a time');yes('bowl','No blood');tap('egg');yes('glass','Is there any blood');sh('blood');no('bowl','spot of blood');sh('blood_no')
    if A1:no('glass','with the spoon');yes('spoon','lift the spot out');sh('spoon');no('bowl','spoon is in my hand');yes('glass','the egg is kosher');sh('spot_out');no('bin','I can eat this egg');yes('bowl','The next egg')
    else:yes('bin','Many people do');sh('dirty');no('egg','still blood in the glass');yes('tap','The glass is clean')
    tap('egg');tap('glass');tap('bowl');sh('eggs_done');go('Three eggs' if A1 else 'Two eggs')
    # the leaves. Skipping the soak or the rinse is a mistake, and stopping after them isn't
    till('What do I do first');sh('lettuce');no('dish','First I take');no('tub','every fold');tap('head');till('What goes in the water');sh('apart');no('dish','been washed');no('head','The vinegar first');tap('vin');till('Now the leaves');no('dish','Now I put the leaves');tap('head');till('Four minutes');sh('soaking');no('dish','First I rinse');tap('tap');sh('rinsing',0)
    till('soaked and rinsed');sh('enough_or_look');no('tub','already')
    if A1:
        tap('win');till('against the light');ok(not red(),'red for looking');sh('leaf1');no('rinse','nothing on this leaf');yes('dish','The next leaf');sh('insect');no('dish','There’s an insect');sh('insect_no');yes('rinse','I look again');sh('leaf_clean');tap('dish');tap('dish')
    else:yes('dish','is enough');sh('enough');go('Soaking and rinsing is enough')
    till('pan is hot');sh('pan');no('dish','stays cold');tap('bowl');pg.wait_for_selector('#shul .tp[data-g=ok]',state='attached');sh('omelette');ok('omelette is cooked' in cap(),cap());tap('ok')
    # Pretzel and me, in either order
    till('staying with me tonight');sh('pretzel');go('Supper is ready');till('Who eats first');sh('who_first')
    if A1:tap('food');pg.wait_for_selector('#panel [data-v]');sh('fed');go('Pretzel eats first')
    else:tap('plate');ok(not red(),'eating first has a red outline')
    T=Table(pg,E,lambda k:sh(k,0),lambda k:sh(k,0));T.tap('omel','table');ok('omelette is Shehakol' in cap(),'the wrong food: '+cap());T.tap('salad');T.say();ok('adamah' in T.said[-1],T.said[-1]);T.tap('omel');T.say();ok('Shehakol' in T.said[-1],T.said[-1]);T.say();ok('Nefashot' in T.said[-1],T.said[-1])
    if not A1:till('Now Pretzel');sh('pretzel_after');tap('food');pg.wait_for_selector('#panel [data-v]');sh('fed');go('Pretzel eats his supper')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('three eggs' in t and ('lifted it out' in t and 'one insect' in t and 'Pretzel ate first' in t if A1 else 'threw it away' in t and 'insect' not in t and 'I ate, and then Pretzel' in t),'end: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
