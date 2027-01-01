import sys,os,json
from playwright.sync_api import sync_playwright
# plays tea at Noa's four times (challah, meat and milk, Mincha for Daniel): python3 tests/play_tea.py m,390,780 w,320,568
# after I helped her and shared something; after I found her food; and with nothing to remember. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True,is_mobile=True);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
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
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-20-e.bottom,d.scrollHeight-d.clientHeight]}");ok(r[0]>=-1 and r[1]>=-1 and r[2]<=2,f'{k} does not fit {r}')
    def v(k):pg.wait_for_selector(f'#panel [data-v="{k}"]',timeout=20000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v="{k}"]');pg.wait_for_timeout(250)
    def has(k):return pg.query_selector(f'#panel [data-v="{k}"]')
    def q(k,say,m):v(k);ok(say in cap(),m+': '+cap())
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
        pg.wait_for_selector('#panel [data-v=ok]');ok(('it’s still there' in cap())==bool(m.get('mez')),'the door: '+cap());sh('door');v('ok')
        if m.get('mez'):sh('touched');v('ok')
        if who=='m':pg.wait_for_selector('#panel [data-v=ok]');ok('Leah and Josh' in cap(),'the friends: '+cap());sh('friends');v('ok')
        # challah
        pg.wait_for_selector('#panel [data-v=ok]');ok('take challah' in cap(),'the dough: '+cap());sh('dough');v('ok')
        pg.wait_for_selector('#panel [data-v=none]');sh('card');q('with','too little','1 kg');q('none','1.00 kg in the bowl','1 kg right')
        for i in range(tips):
            if i==0:pg.click('#shul [data-g=tip]')
            else:v('tip')
            pg.wait_for_timeout(250)
        shots and sh('scale');v('stop')
        if tips==0:v('none');ok('hardly a loaf' in cap(),'too little: '+cap());v('ok');v('tip');v('tip');v('tip');v('stop');v('with')
        elif tips==2:q('with','isn’t certainly','1.5 kg');v('without');shots and sh('more');v('keep')
        elif tips==1:v('without');v('more');v('tip');v('tip');v('stop');v('with')
        else:q('without','certainly enough','1.75 kg');v('with')
        br=tips!=2
        pg.wait_for_selector('#panel [data-v=water]');sh('water');q('take','Dry flour','dry flour');v('ok');v('water')
        v('knead');q('take','all kneaded','too early');v('ok');v('knead');v('knead');shots and sh('knead');v('knead')
        for _ in range(3):
            pg.wait_for_selector('#panel [data-v=ok]')
            if 'Noa' in cap():break
        s=cap();sh('since');v('ok')
        pg.wait_for_selector('#panel [data-v=bless]');sh('smooth')
        if br:q('pull','bracha comes first','order');v('bless');recite('The bracha for challah',f'br')
        else:q('bless','without a bracha','no bracha');v('pull')
        pg.wait_for_selector('#shul #tnbit');sh('piece')
        if drag:
            r=pg.evaluate("()=>{const s=document.querySelector('#shul svg'),m=s.getScreenCTM(),p=(x,y)=>{const d=new DOMPoint(x,y).matrixTransform(m);return[d.x,d.y]};return[p(540,866),p(735,1100)]}")
            swipe(r[0],r[1])
        else:pg.click('#panel [data-n]')
        pg.wait_for_selector('#panel [data-v=say]');sh('onplate');v('say')
        pg.wait_for_selector('#panel [data-v=bin]');sh('dispose');q('eat','isn’t eaten','eating it');q('leave','by mistake','leaving it');v(dispose);sh('gone');v('ok')
        # meat and milk
        may=lunch<2;fam=told or fam;at={3:[720,780,870,885],5:[660,720,780,810],6:[660,675,720,780]}[fam][lunch];free=at+fam*60
        pg.wait_for_selector('#panel [data-v=ok]');ok(('remind you' in cap()+pg.inner_text('#cap'))==(who=='m'),'the reminder: '+cap());sh('offer');v('ok')
        if told:pg.wait_for_selector('#panel [data-v=ok]');ok(f'In my family we wait {fam} hours' in cap(),'said back: '+cap());sh('family_said');v('ok')
        else:
            pg.wait_for_selector('#panel [data-v="5"]');ok('In my family we wait' in cap() and all(has(k) for k in '356'),'the custom: '+cap());sh('family');v(str(fam))
        ok(pg.evaluate(f"localStorage.getItem('dawn_wait_{who}')")==str(fam),'custom not kept')
        pg.wait_for_selector(f'#panel [data-v="{free}"]');ok(f'at {at//60:02d}:{at%60:02d}' in cap(),'lunch: '+cap());sh('clock');q(str(at+60),f'{fam} full hours','one hour');v(str(free))
        q('no' if may else 'yes','I may' if may else 'I wait until','now');v('yes' if may else 'no')
        if not may:pg.wait_for_selector('#panel [data-v=ok]');sh('black');v('ok')
        pg.wait_for_selector(f'[data-v={tea}]');shots and sh('kitchen');v(tea);sh('cups');ok(('last time' in cap())==(m.get('tea')==tea),'the tea: '+cap());ok(('milk' in cap())==(may and tea=='roo'),'the milk: '+cap());v('ok')
        recite('Shehakol')
        if may:
            pg.wait_for_selector('#panel [data-v=ok]');sh('cake');v('ok')
            pg.wait_for_selector('#panel [data-q=nefashot]');sh('after');pg.click('#panel [data-q=x]');pg.wait_for_timeout(300);ok('short bracha' in pg.inner_text('#wt'),'no reason');pg.click('#panel [data-q=nefashot]');pg.wait_for_selector('#panel h2 >> text=Borei Nefashot');pg.wait_for_timeout(300);pg.screenshot(path=f'e_{who}{W}_nefashot.png');recite('Borei Nefashot')
            pg.wait_for_selector('#panel [data-v=ok]');ok('sipped' in cap(),'the tea after: '+cap());sh('sipped');v('ok')
        pg.wait_for_selector('[data-v=few]');sh('friday');v(fri);sh('answer');v('ok')
        if who=='m':
            pg.wait_for_selector('#panel [data-v=ok]');ok('Mincha' in cap(),'mincha: '+cap());sh('remind');v('ok')
            sh('when');q('night','before sunset','at night');v('aft');q('sit','said standing','sitting');sh('stand');v('stand');recite('Mincha','mincha');v('ok')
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
    pg.evaluate("w=>localStorage.setItem('dawn_mem_'+w,'{\"mez\":1}')",who);pg.click('#panel [data-b]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=tea]');pg.wait_for_selector('#panel [data-r]');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(1600);pg.click('#panel [data-r=x]');pg.wait_for_selector('#panel [data-v=ok]');ok('still there' in cap(),'practice forgets: '+cap());v('ok');v('ok');
    if who=='m':v('ok')
    pg.wait_for_selector('#panel [data-v=ok]');v('ok');pg.wait_for_selector('#panel [data-v=none]');pg.wait_for_timeout(300)
    ok(pg.evaluate(f"localStorage.getItem('dawn_mem_{who}')")=='{"mez":1}','practice changed what she remembers')
    print(f'{who} {W} {H} ERRORS',E);pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(b,w,int(W),int(H))
