import sys,os
from playwright.sync_api import sync_playwright
# plays wool and linen: python3 tests/play_suit.py m,390,780 w,320,568
# A third word chooses what is bought: wool (if nothing is said), linen (Daniel only) or poly or plain (ordinary wool), which need no check, so my friend's is checked
# Prints ERRORS [] if all is well
def run(b,who,W,H,x):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    # every picture: whatever can be tapped is 44 across or more, between the words and the last 80, and nothing in the panel is cut off
    def fits(k):
        r=pg.evaluate("""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();
          if(d.innerHTML){if(p.bottom>H-76)o.push('panel low '+p.bottom);if(d.scrollHeight-d.clientHeight>2)o.push('panel scrolls '+d.scrollHeight+'/'+d.clientHeight);if(cb&&p.top<cb-1)o.push('panel over the words');d.querySelectorAll('button').forEach(e=>{const r=e.getBoundingClientRect();if(r.height<44||r.width<44)o.push('small button '+e.innerText)})}
          else document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect();if(r.width<44||r.height<44)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-3||r.bottom>H-79||r.left<-3||r.right>innerWidth+3)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb].map(Math.round))});
          return o}""")
        for e in r:ok(0,f'{k}: {e}')
    def sh(k,fit=1):
        pg.wait_for_timeout(380);n[0]+=1;pg.screenshot(path=f'suit_{who}{W}_{n[0]:02d}_{k}.png')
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
    buy=x or 'wool';mine=buy not in('poly','plain')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=suit]')
    till('come to the shop');sh('shop');go('come to the shop');pages('law')
    till('do I look at');sh('rail');tap('mix');till('folded over');sh('folded');no('buy','read the label');tap('label');ok('Wool' in cap() and 'Linen' in cap(),'label: '+cap());sh('label')
    no('buy','shaatnez');sh('no');tap('back');till('do I look at');sh('back')
    if who=='m' and buy!='linen':tap('linen');tap('label');ok('Pure linen' in cap(),cap());sh('linen');tap('back');till('do I look at')
    tap(buy);till('folded over');tap('label');sh('mine');tap('buy');till('Where do I take it');sh('street')
    no('home' if mine else 'lab','checked before I wear' if mine else 'Only a very expensive one' if buy=='plain' else 'nothing to check');sh('street_no')
    if mine:tap('lab')
    else:tap('home');till('I’m home');sh('home');tap('cup');till('ready to wear');sh('cupboard');go('nothing to check');till('goes to the laboratory');sh('friend');go('goes to the laboratory')
    till('At the laboratory');sh('lab');no('pocket','Not the pocket');no('sleeve','That’s the collar');sh('lab_no');tap('collar');till('opens the collar');sh('open');tap('thread')
    till('look through');sh('scope');go('microscope');till('Which one');sh('ask');lin=buy!='linen'
    no('wool','scales');no('cotton' if lin else 'linen','twist' if lin else 'joints');sh('ask_no');tap('linen' if lin else 'cotton')
    if lin:till('it’s shaatnez');sh('found');tap('cloth');till('The linen is out');sh('out');go('The linen is out')
    else:till('no wool in');sh('clean');go('Cotton')
    till('no shaatnez');sh('done');go('no shaatnez')
    if mine:till('I’m home');sh('home');tap('cup');till('ready to wear');sh('cupboard');go('has been checked')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('labels' in t and ('laboratory' in t if mine else 'nothing to check' in t),'end: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*x=a.split(',');E+=run(b,who,int(W),int(H),x[0] if x else '')
    b.close();print('ERRORS',E)
