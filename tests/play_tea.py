import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from taps import make
from playwright.sync_api import sync_playwright
# plays tea at Noa's four times (challah, meat and milk, Mincha for Daniel): python3 tests/play_tea.py m,390,780 w,320,568
# With the mistakes: dry flour, too little flour, a bracha too soon, eating the challah, milk too early.
# after I helped her and shared something; after I found her food; and with nothing to remember. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},has_touch=True,is_mobile=True);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    # a real finger, and not a mouse: on a phone a drag dies if the picture lets go of it
    cd=pg.context.new_cdp_session(pg)
    def swipe(a,b,steps=8):
        f=lambda k,*p:cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':p[0],'y':p[1]}] if p else []})
        f('touchStart',*a)
        for i in range(1,steps+1):f('touchMove',a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps);pg.wait_for_timeout(16)
        f('touchEnd')
    cap=lambda:pg.evaluate("document.querySelector('#cap').innerText+' '+(document.querySelector('#panel .und')||{innerText:''}).innerText")
    def ok(x,m):
        if not x:E.append(m)
    def sh(k):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'e_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-20-e.bottom,d.scrollHeight-d.clientHeight]}");ok(r[0]>=-1 and r[1]>=-1 and r[2]<=2,f'{k} does not fit {r}')
    def v(k):pg.wait_for_selector(f'#panel [data-v="{k}"]',timeout=20000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v="{k}"]');pg.wait_for_timeout(250)
    T=make(pg,E,sh);tap=T.tap;pan=lambda:pg.inner_text('#panel');has_v=lambda k:pg.query_selector(f'#panel [data-v="{k}"]')
    def has(x,k):
        try:pg.wait_for_function("x=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(x)",arg=x,timeout=9000)
        except Exception:E.append(f'{k}: {cap()[:200]}')
    def till(x):
        pg.wait_for_function("x=>document.querySelector('#fade').style.opacity!=='1'&&(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(x)",arg=x,timeout=20000);pg.wait_for_timeout(250)
    def carry(g,to,shot=''):
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_timeout(350);shot and sh(shot)
        r=pg.evaluate("([q,p])=>{const r=document.querySelector(q).getBoundingClientRect(),m=document.querySelector('#shul svg').getScreenCTM(),d=new DOMPoint(...p).matrixTransform(m);return[[r.left+r.width/2,r.top+r.height/2],[d.x,d.y]]}",[f'#shul .tp[data-g="{g}"]',to]);swipe(*r);pg.wait_for_timeout(300)
    def recite(name,shot=None):
        pg.wait_for_selector('#panel h2 >> text='+name)
        for i in range(4):
            if shot:sh(f'{shot}{i}')
            pg.click('#panel [data-n]');pg.wait_for_timeout(300)
            if not pg.query_selector('#panel h2 >> text='+name):return
    def visit(m,rep,tea,fri,shots,lunch=0,tips=3,dispose='bin',drag=False,fam=6,told=0):
        pg.evaluate("([w,m,f])=>{localStorage.clear();if(f)localStorage.setItem('dawn_wait_'+w,f);localStorage.setItem('dawn_done_'+w+1,'true');localStorage.setItem('dawn_done_'+w+2,'true');if(m)localStorage.setItem('dawn_mem_'+w,JSON.stringify(m))}",[who,m,told]);pg.reload();pg.click('#who [data-go]');ok(pg.query_selector('[data-nx1]'),'the story is hidden')
        pg.evaluate("r=>{Math.random=()=>r}",(lunch+.5)/4)
        if shots:sh('invite')
        pg.click('[data-tea]');pg.wait_for_selector('#panel [data-r]');shots and sh('phone');pg.click(f'#panel [data-r="{rep}"]');pg.wait_for_selector('#panel [data-r=x]',state='visible');pg.wait_for_timeout(1500);pg.click('#panel [data-r=x]')
        sit=lambda k:shots and sh(k)
        if m.get('mez'):till('still there');tap('ok','door')
        else:till('boxes');ok('still there' not in cap(),'the door: '+cap());v('ok')
        if who=='m':till('Leah and Josh');tap('josh','friends');till('another pair of hands')
        # challah: the flour and the water, the kneading and the talk
        till('take challah');sh('dough');v('ok');has('Her card says','the card');sh('card')
        if shots:tap('knead');has('Dry flour','dry flour');sh('dry')
        if tips==0:tap('water');has('hardly a loaf','too little');tips=3
        for i in range(tips):
            if drag and i==0:carry('flour',(450,900))
            else:tap('flour')
            has(f'{1.25+i*.25:.2f} kg',f'the scale {i}')
            if i<2:has('isn’t certainly enough','1.25 to 1.5')
            else:has('certainly enough, so challah','1.75')
            if i==1:sit('scale')
        br=tips>2;tap('water','water');tap('knead')
        if drag:carry('bit',(735,1100));has('all kneaded','too early');sh('early')
        else:tap('bit');has('all kneaded','too early')
        tap('knead');pg.wait_for_timeout(200);s=cap();sh('since');tap('knead');tap('knead');till('What comes first')
        if br:tap('bit','smooth');has('bracha comes first','order');sit('order_no');tap('bless');recite('The bracha for challah','br');till('size of an olive')
        else:tap('bless','smooth');has('without a bracha','no bracha')
        if drag:carry('bit',(735,1095),'piece')
        else:tap('bit')
        till('There it is');sit('plate');v('say' if br else 'set')
        till('Where does it go');tap('bit','dispose');tap('tray');has('isn’t eaten','eating it');tap('bit');tap('bowl');has('by mistake','leaving it');sh('dispose_no')
        if drag:carry('bit',(750,720) if dispose=='bin' else (194,600))
        else:tap('bit');tap(dispose)
        till('can be baked');sh('gone')
        # meat and milk
        may=lunch<2;fam=told or fam;at={3:[720,780,870,885],5:[660,720,780,810],6:[660,675,720,780]}[fam][lunch];free=at+fam*60
        till('cheesecake');ok(('remind you' in cap())==(who=='m'),'the reminder: '+cap());sh('offer');v('ok')
        if not told:till('In my family we wait');ok(all(has_v(k) for k in '356'),'the custom: '+cap());sh('family');v(str(fam))
        till('at a time');ok(f'we wait {fam} hours' in cap() and f'at {at//60:02d}:{at%60:02d}' in cap(),'lunch: '+cap());ok(pg.evaluate(f"localStorage.getItem('dawn_wait_{who}')")==str(fam),'custom not kept')
        tap('clock','clock');pg.click('#panel [data-hb]');has(f'{fam} full hours','one hour');sit('clock_no')
        for i in range(fam):tap('clock')
        ok(f'{free//60:02d}:{free%60:02d}' in pan(),'the clock: '+pan());sh('clock_set');pg.click('#panel [data-hb]')
        till('slice of cheesecake');good,bad=('plate','foil') if may else ('foil','plate');tap('cake','slice');tap(bad);has('I may.' if may else 'I wait until','now');sh('slice_no')
        if drag:carry('cake',(420,1110) if may else (700,1110))
        else:tap('cake');tap(good)
        if not may:till('Black for me');sh('black');v('ok')
        till('Which tea');tap(tea,'which');till('I tap my tea');ok(('last time' in cap())==(m.get('tea')==tea),'the tea: '+cap());ok(('of milk' in cap())==(may and tea=='roo'),'the milk: '+cap());tap('cup','poured');recite('Shehakol')
        if may:tap('cake','eat')
        else:tap('cup','sip')
        till('What would you do first');sh('friday');v(fri);tap('cup','answer')
        if may:
            tap('cake');tap('cake','bite3');pg.wait_for_selector('#panel [data-q=nefashot]');sh('after');pg.click('#panel [data-q=x]');pg.wait_for_timeout(300);ok('short bracha' in pg.inner_text('#wt'),'no reason');pg.click('#panel [data-q=nefashot]');recite('Borei Nefashot')
        till('sipped');tap('cup','sipped')
        if who=='m':
            till('remind you');tap('night','when');has('before sunset','at night');sit('when_no');tap('aft');tap('sit','how');has('said standing','sitting');sit('how_no');tap('stand');recite('Ashrei','ashrei')
            for i in range(3):tap('step','steps' if i==1 else '')
            recite('Mincha','amidah');tap('out','bye')
        pg.wait_for_selector('#panel [data-on]');sh('end');t=pg.inner_text('#panel')
        ok(('Mincha' in t)==(who=='m'),'the end, Mincha: '+t);ok(('without a bracha' in t)!=br,'the end, challah: '+t);ok(('cheesecake' in t)==may,'the end, milk: '+t);return s
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who [data-yr]')
    s=visit({'mez':1,'dv':'say','tea':'roo'},1,'roo','few',True,drag=True);ok(('one box every day' in s)==(who=='w'),'what I shared: '+s)
    g=json.loads(pg.evaluate(f"localStorage.getItem('dawn_mem_{who}')"));ok(g=={'mez':1,'dv':'say','tea':'roo','fri':'few'},f'kept {g}')
    pg.click('#panel [data-on]');pg.wait_for_selector('[data-nx1]');ok(not pg.query_selector('[data-tea]'),'she asks twice')
    s=visit({'shop':1},0,'mint','ask',False,lunch=2,tips=2,dispose='burn',fam=3);ok('crackers' in s,'the food: '+s)
    s=visit({},0,'roo','food',False,lunch=3,tips=0,fam=5);ok('neighbours' in s,'nothing to remember: '+s);ok('help you' not in s,'told off')
    pg.click('#panel [data-b]');s=visit({},0,'roo','food',False,lunch=1,tips=1,told=3)
    # practice sees what the story remembers, and never writes there
    pg.evaluate("w=>localStorage.setItem('dawn_mem_'+w,'{\"mez\":1}')",who);pg.click('#panel [data-b]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=tea]');pg.wait_for_selector('#panel [data-r]');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(1600);pg.click('#panel [data-r=x]');till('still there');tap('ok')
    if who=='m':tap('josh')
    till('take challah');v('ok');tap('flour')
    ok(pg.evaluate(f"localStorage.getItem('dawn_mem_{who}')")=='{"mez":1}','practice changed what she remembers')
    print(f'{who} {W} {H} ERRORS',E);pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(b,w,int(W),int(H))
