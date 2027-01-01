"""The units of the everyday page: python3 tests/play_units.py m,390,780 w,320,568
Plays "A day at work" (the meeting, then the lunch) and "Learning with the Rabbi" (the shiur, then the five ways) from their rows, end to end.
Each is one chapter: no review and no "Back to the start" between the parts, one review at the end that names every part, and then the tick.
Each is left halfway from the menu and carried on at the part I reached. Prints ERRORS [] if all is well"""
import sys,os,shutil
from playwright.sync_api import sync_playwright
WAYS=[('what',dict(steal='not',matz='do',shm='do'),['steal','matz','shm']),('whom',dict(steal='ppl',matz='hash'),['steal','matz']),('when',dict(steal='all',matz='set',shm='set'),['matz','steal','shm']),
      ('where',dict(steal='every',matz='every',shm='land'),['shm','matz','steal']),('why',dict(steal='mish',matz='eid'),['steal','matz'])]
def run(p,who,W,H):
    b=p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'));pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);pg.set_default_timeout(20000);E=[];n=[0]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort());m=who=='m'
    def ok(x,k):
        if not x:E.append(k)
    def sh(k):n[0]+=1;pg.wait_for_timeout(500);pg.screenshot(path=f'units_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]',timeout=60000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(200)
    # a drink is tapped, and its brachot are said, before and after
    def drink(g):
        q=f'#shul .tp[data-g={g}]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(400);pg.dispatch_event(q,'click')
        for _ in range(12):
            pg.wait_for_selector('#panel [data-n],#panel [data-v]')
            if not pg.query_selector('#panel [data-n]'):break
            pg.click('#panel [data-n]');pg.wait_for_timeout(200)
    ls=lambda k:pg.evaluate('k=>JSON.parse(localStorage.getItem(k)||"null")',k)
    tick=lambda u:pg.locator(f'#who [data-u={u}] .pld').count()
    def page():
        pg.wait_for_selector('[data-tb=day]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.wait_for_selector('#who [data-u]')
    def leave():
        pg.evaluate("document.querySelector('#menu').click()");page()
    def between(k):
        x=pg.inner_text('#panel');ok('Another chapter' not in x and 'Back to the start' not in x,k+': a review between the parts: '+x)
    def review(u,title,parts,words):
        pg.wait_for_selector('#panel [data-ch]',timeout=60000);pg.wait_for_timeout(500);x=pg.inner_text('#panel');sh('review_'+u)
        ok(pg.locator('#panel h2').count()==1 and pg.inner_text('#panel h2')==title,u+': the heading: '+x)
        for t in parts+words:ok(t in x,f'{u}: the review does not say “{t}”: {x}')
        ok(not any(c in x for c in '%✓'),u+': a mark in the review')
        r=pg.evaluate("()=>{const p=document.querySelector('#panel'),r=p.getBoundingClientRect(),b=p.querySelector('[data-b]').getBoundingClientRect();return[r.bottom,innerHeight,r.top,b.bottom,b.height,p.scrollHeight-p.clientHeight]}")
        ok(r[0]<=r[1]-76 and r[2]>=0 and r[4]>=44 and r[3]<=r[1]-76 and r[5]<3,f'{u}: the review does not fit, or its buttons are out of sight {r}')
        ok(ls('dawn_p_unit_'+who) is None,u+': still kept as half done');ok(u in (ls('dawn_played_'+who) or []),u+': not noted as played')
        pg.click('#panel [data-ch]');page();ok(tick(u)==1,u+': no tick');ok(not pg.query_selector('#who [data-on]'),u+': asks to carry on after the end')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.clear();localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');page()
    ok(pg.locator('#who [data-u],#who [data-c1=mon],#who [data-c1=tue]').count()==10,'not ten units');ok(not pg.locator('#who .pld').count(),'a tick before anything was played')
    ok(pg.locator('#who .yr button').count()==12,'rows: '+str(pg.locator('#who .yr button').count()));sh('page')
    small=pg.evaluate("()=>[...document.querySelectorAll('#who .yr button')].filter(b=>b.getBoundingClientRect().height<44||b.scrollWidth>b.clientWidth+1).map(b=>b.innerText)");ok(not small,f'rows too small or too wide: {small}')
    # ---- A day at work: the meeting
    pg.locator('[data-u=u_work]').scroll_into_view_if_needed();pg.click('[data-u=u_work]');pg.wait_for_selector('#panel [data-r]');pg.click('#panel [data-r="0"]');pg.wait_for_selector('#panel [data-wk]');pg.click('#panel [data-wk]')
    pg.wait_for_selector('#shul .tp[aria-label="Work"]',state='attached',timeout=30000);pg.wait_for_timeout(600);pg.locator('#shul .tp[aria-label="Work"]').dispatch_event('click')
    for q in('ok','ok','help','fact','ok'):v(q)
    sh('meeting_end');v('ok')
    # the lunch follows by itself, with no review in between
    pg.wait_for_selector('#panel [data-lu=drink]',timeout=30000);pg.wait_for_timeout(400);between('work');sh('join_lunch')
    u=ls('dawn_p_unit_'+who);ok(u and u['k']=='u_work' and u['i']==1 and u['l'][0][0]=='A meeting at work','kept: '+str(u));ok('u_work' not in (ls('dawn_played_'+who) or []),'ticked halfway')
    # leave halfway, and come back to the lunch
    leave();ok(tick('u_work')==0,'a tick for half a unit');pg.click('[data-u=u_work]');pg.wait_for_selector('#who [data-on]');x=pg.inner_text('#who');ok('A work lunch' in x and 'Start again' in x,'carry on: '+x);sh('carry_on');pg.click('#who [data-on]')
    pg.wait_for_selector('#panel [data-lu=drink]',timeout=30000);pg.wait_for_timeout(300);pg.click('#panel [data-lu=drink]');pg.wait_for_selector('#panel [data-yes]');pg.click('#panel [data-yes]')
    pg.wait_for_selector('#shul .tp[aria-label="Work"]',state='attached',timeout=30000);pg.wait_for_timeout(600);pg.locator('#shul .tp[aria-label="Work"]').dispatch_event('click');pg.wait_for_selector('#panel [data-v=ok]',timeout=60000)
    v('ok');v('cola');v('ok');pg.wait_for_function("document.querySelector('#cap').innerText.includes('Only a drink')",timeout=60000);v('ok');v('ok');pg.wait_for_function("document.querySelector('#cap').innerText.trim()==''")
    drink('cola')
    v('ok')
    review('u_work','A day at work',['A meeting at work','A work lunch'],['only what they needed to know','only a cold drink'])
    # start again is offered too: a unit left at its second part can be begun from the first
    pg.evaluate("w=>localStorage.setItem('dawn_p_unit_'+w,JSON.stringify({k:'u_work',i:1,l:[['A meeting at work',['x']]]}))",who);pg.click('[data-u=u_work]');pg.wait_for_selector('#who [data-new]');pg.click('#who [data-new]');pg.wait_for_selector('#panel [data-r]');ok(ls('dawn_p_unit_'+who)['i']==0,'did not start again');leave()
    # ---- Learning with the Rabbi: the shiur
    pg.locator('[data-u=u_learn]').scroll_into_view_if_needed();pg.click('[data-u=u_learn]');drink('tea');v('ok');v('ok')
    for i in range(1,6):
        if i<5:v(str(i))
        v('ok')
        if i==1:pg.wait_for_function("document.querySelector('#cap').innerText.includes('asks that too')");v('ok')
    v('urn');v('ok');v('me');sh('shiur_end');v('ok')
    # the second shiur follows
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('so we group them')",timeout=30000);between('shiur');sh('join_kinds')
    u=ls('dawn_p_unit_'+who);ok(u and u['k']=='u_learn' and u['i']==1 and 'six books' in ' '.join(u['l'][0][1]),'kept: '+str(u))
    leave();ok(tick('u_learn')==0,'a tick for half a unit');pg.click('[data-u=u_learn]');pg.wait_for_selector('#who [data-on]');ok('What kind of mitzvah is it?' in pg.inner_text('#who'),'carry on: '+pg.inner_text('#who'));pg.click('#who [data-on]')
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('so we group them')",timeout=30000);v('ok');pg.wait_for_selector('.k5t .k5c');v('ok')
    for w,r,mine in WAYS:
        for j in range(2 if w=='why' else 1):v('ok')
        v('ok')
        for c in mine:
            pg.wait_for_selector(f'.k5r.on .k5h.tp[data-w={w}]');pg.wait_for_timeout(200);pg.click(f'.k5r.on .k5h[data-g={r[c]}]');pg.wait_for_timeout(250)
        v('ok')
    v('ok');v('chok');v('ok')
    review('u_learn','Learning with the Rabbi',['A shiur with the Rabbi','What kind of mitzvah is it?'],['six books','five ways to group the mitzvot'])
    ok(tick('u_work')==1,'the first tick has gone')
    # an older save, with a mark for each part and none for the unit, counts the unit as played
    pg.evaluate("w=>{localStorage.setItem('dawn_played_'+w,JSON.stringify(['mez','tea','dvar','stir','kel','shop']))}",who);pg.click(f'[data-pw={who}]');pg.wait_for_timeout(300)
    ok(tick('u_noa')==1 and tick('u_kosher')==0 and tick('u_work')==0,'older marks: '+str([tick('u_noa'),tick('u_kosher'),tick('u_work')]))
    b.close();print(who,W,H,'ERRORS',E);assert not E
with sync_playwright() as p:
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(p,w,int(x),int(y))
