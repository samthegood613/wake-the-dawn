import sys,os
from playwright.sync_api import sync_playwright
from taps import make
# plays our first Shabbat: python3 tests/play_first_shabbat.py m,390,780 w,320,568
# The table with the wedding presents, the candles, the bracha and then the prayer (m asks for a girl, w for a boy), Shalom Aleichem, Eshet Chayil, Kiddush (m: Rachel says it, w: I do) and the meal.
# It's left once after the prayer, and it carries on. Nothing in it hints at what is coming. Then the news in the twins: one line goes back to what was asked, and nothing is said if it was never played, or if the save is odd.
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    m=who=='m';pal='Rachel' if m else 'Daniel';cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel');seen=[]
    def ok(x,k):
        if not x:E.append(k);print('  WRONG',k)
    def sh(k,fit=1):
        pg.wait_for_timeout(380);n[0]+=1;pg.screenshot(path=f'fshab_{who}{W}_{n[0]:02d}_{k}.png');seen.append(cap()+' '+pan())
        if fit:
            for e in pg.evaluate("""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();
              if(d.innerHTML){if(p.bottom>H-76)o.push('panel low '+p.bottom);if(d.scrollHeight-d.clientHeight>2)o.push('panel scrolls');if(cb&&p.top<cb-1)o.push('panel over the words');d.querySelectorAll('button').forEach(e=>{if(e.getBoundingClientRect().height<44)o.push('small button '+e.innerText)})}
              else document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect();if(r.width<44||r.height<44)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-3||r.bottom>H-79||r.left<-3||r.right>innerWidth+3)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb].map(Math.round))});
              return o}"""):ok(0,f'{k}: {e}')
    T=make(pg,E,lambda k:sh(k,0));tap=T.tap
    def till(t):pg.wait_for_function("t=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(t)&&getComputedStyle(document.querySelector('#fade')).opacity<.05",arg=t,timeout=30000);pg.wait_for_timeout(350)
    def go(t,k=''):
        till(t)
        if k:sh(k)
        pg.wait_for_selector('#panel [data-v]');pg.click('#panel [data-v]');pg.wait_for_timeout(260)
    def start(k):pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click(f'[data-c1={k}]')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");start('fshab')
    till('we bring our own things');sh('bare')
    for k,w in(('cup','Our names are on the bottom'),('cand','fifty-one'),('wine','For your first Shabbat'),('cover','onion')):tap(k);till(w);sh('put_'+k)
    pg.wait_for_timeout(600);sh('emptybox');tap('box')
    go('Our places are laid','laid');till('Two candles');sh('candles')
    if m:go('Rachel lights')
    else:tap('cand')
    pg.wait_for_timeout(2100);sh('covering',0)
    if m:go('She covers');till('shel Shabbat');ok('שֶׁל שַׁבָּת' in cap()+pan(),'the bracha');sh('bracha');pg.click('#panel button:not([disabled])')
    else:go('I cover my eyes');ok('Shabbat' in T.say('Shabbat candles','bracha'),'the bracha')
    till('Many women pray');ok('4:1' in cap(),'no source');go('Many women pray','prays')
    if m:
        for i,w in enumerate(('Vezakeni legadel','zera kodesh','ume’irim et ha’olam')):till(w);sh(f'zak{i}');pg.click('#panel [data-am]');pg.wait_for_timeout(260)
    else:z=T.say('Her prayer','zak');ok('legadel' in z and 'uvema’asim tovim' in z,'her prayer: '+z)
    till('a boy or a girl');sh('which');ok(pg.locator('#panel [data-v]').count()==2,'not two to choose from');pg.click('#panel [data-v=%s]'%('g' if m else 'b'))
    till('Please give us a '+('daughter' if m else 'son'));sh('prayer');ok(pg.evaluate("k=>localStorage.getItem(k)",'dawn_ask8_'+who)==('"g"' if m else '"b"'),'what was asked is not kept')
    # I leave in the middle of it and come back
    pg.evaluate("document.querySelector('#menu').click()");pg.wait_for_selector('[data-tb=day]');start('fshab');pg.wait_for_selector('#panel [data-v]');sh('resume');pg.click('#panel [data-v]');till('Please give us a '+('daughter' if m else 'son'));go('Please give us')
    go('Shabbat shalom','look');go('Shalom Aleichem','home');T.say('Shalom','shalom');go('Eshet Chayil','eshet0');ok('mi yimtza' in T.say('Eshet','eshet'),'Eshet Chayil')
    till('Who says it');sh('who');tap('bride');tap('wine');tap('cup','kid')
    if m:
        for i,w in enumerate(('Yom hashishi','hagafen','mekadesh haShabbat')):till(w);sh(f'kid{i}');pg.click('#panel [data-am]');pg.wait_for_timeout(260)
        till('holds the cup out');sh('cup_to_me');tap('bride')
    else:ok('mekadesh haShabbat' in T.say('Kiddush','kiddush'),'Kiddush');till('and I drink');sh('cup_on');tap('groom')
    def see(g):
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached')
        for _ in range(9):
            a=pg.evaluate("g=>{const e=document.querySelector(`#shul .tp[data-g=\"${g}\"]`);if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,innerWidth]}",g)
            if a and 24<a[0]<a[1]-24:break
            pg.locator('#shul .svl').nth(0 if a[0]<a[1]/2 else 1).click();pg.wait_for_timeout(900)
        tap(g)
    def mid():
        till('go round the tables');sh('round',0);l=('moust','rb','ezra','noa','mumd','norm','bow')[:7 if m else 2]
        for k in l:see(k);till(':');sh('r_'+k,0);(pg.click('#panel [data-v=ok]') if pg.query_selector('#panel [data-v=ok]') else None);pg.wait_for_timeout(300)
        pg.wait_for_timeout(300);(pg.click('#panel [data-v=seat]') if pg.query_selector('#panel [data-v=seat]') else None)
    T.meal(1,['soup','chick'],add=('Retzei',),motzi=1 if m else 0,zimun=1,mid=mid,shot='meal');go('Shabbat is our new face','sheva')
    for i,k in enumerate(('bow','dadd','ezra','chaz','norm','bro')):
        till('first one' if not i else 'before the wine' if i==5 else 'next one')
        if not i:sh('ask7',0)
        see(k);till(f'{i+1} of 7');sh(f'seven{i}',0);pg.click('#panel [data-am]');pg.wait_for_timeout(260)
    go('for the seventh','seventh');till('7 of 7');pg.click('#panel [data-am]');till('mix the wine');sh('mix0');tap('shv');pg.wait_for_timeout(700);sh('mix1',0);till('back again');tap('ben');till('The Rabbi drinks first')
    if m:till('I give it to Rachel');sh('give',0);tap('bride');go('Rachel drinks')
    else:till('I hand it to Daniel');sh('give',0);tap('groom');go('it comes to')
    go('until Shabbat is out');till('every Friday');sh('every');pg.click('#panel [data-v=%s]'%('torah' if m else 'guest'));till('You choose' if m else 'new in shul');sh('plan');pg.click('#panel [data-v]')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    ok('two candles' in t and ('a daughter' if m else 'a son') in t and ('learn something' if m else 'join us') in t,'end: '+t)
    ok(not any(w in ' '.join(seen).lower() for w in('twin','both of them','pregnan','baby','babies','answered')),'a hint of what is coming')
    # the news: once with what was asked, and without a word if nothing was, or if what is kept is odd
    for v in('"g"','"b"',None,'"<b>"'):
        pg.evaluate("([k,v])=>{Object.keys(localStorage).filter(k=>/trail/.test(k)).forEach(k=>localStorage.removeItem(k));v?localStorage.setItem(k,v):localStorage.removeItem(k)}",['dawn_ask8_'+who,v]);start('twins');till('born this morning');tap('siddur')
        while 'Our twins' not in cap():
            # whichever button is there now. The page may change between looking and tapping
            if not pg.evaluate("()=>{const b=document.querySelector('#panel [data-nx],#panel [data-v]');if(b)b.click();return !!b}") and pg.query_selector('#shul .tp[data-g=phone]') and 'ringing' in cap():tap('phone')
            pg.wait_for_timeout(300)
        tap('boy');tap('girl');pg.click('#panel [data-v=hatov]');till('Who says it');tap('me');T.say();go('Amen');till('first Shabbat' if v and len(v)==3 else 'come home tomorrow');c=cap()
        if v and len(v)==3:
            ok(('asked Hashem for a '+('girl' if 'g' in v else 'boy')) in c and ('a girl, and a boy as well' if 'g' in v else 'a boy, and a girl as well') in c,c);sh('news'+v[1]);pg.click('#panel [data-v]');till('come home tomorrow')
        else:ok('first Shabbat' not in c,'said without being asked: '+c)
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        who,W,H=a.split(',')
        try:E+=run(b,who,int(W),int(H))
        except Exception as x:
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'fshab_stop_{who}{W}.png');E.append(q.inner_text('#cap')[:120])
            E.append(f'{a} stopped: {str(x)[:700]}')
    b.close();print('ERRORS',E)
