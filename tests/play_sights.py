import sys,os
from playwright.sync_api import sync_playwright
# things I see that have a bracha: fires each one, answers it rightly, wrongly then rightly, and lets one pass.
# python3 tests/play_sights.py m,390,780 w,320,568
RIGHT={'lightning':'maaseh','thunder':'koach','rainbow':'keshet','blossom':'ilanot'}
SMELL={'buchu':'atzei','narcissus':'isbei','mint':'minei'}
with sync_playwright() as p:
    for a in sys.argv[1:]:
        who,W,H=a.split(',');b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':int(W),'height':int(H)},device_scale_factor=2);E=[];pg.set_default_timeout(9000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort());pg.goto('file://'+os.path.abspath('index.html'))
        ok=lambda x,k:None if x else E.append(k)
        sh=lambda k:(pg.wait_for_timeout(450),pg.screenshot(path=f's_{who}{W}_{k}.png'))
        cap=lambda:pg.inner_text('#cap')
        def begin(day,allof='true',**f):
            F={**{k:1 for k in'modeh washed netilat wc rinsed asher dressed shoes boker torah davened tz corners made'.split()},'kippah':1,**f}
            pg.evaluate("([w,d,f,a])=>{localStorage.clear();localStorage.setItem('dawn_all',a);localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f,x:1900,pose:'up',log:{},help:[],got:[],L:1,t:480}))}",[who,day,F,allof]);pg.reload();pg.click('#who [data-go]');pg.wait_for_timeout(900)
        def card(k):
            ok(pg.evaluate("k=>sight(k)",k),k+' did not fire');pg.wait_for_selector('#sight');pg.wait_for_timeout(700)
            r=pg.eval_on_selector('#sight','e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]}');ok(r[0]>=0 and r[2]<=int(W) and r[1]>=0 and r[3]<=int(H)-80,f'{k} card {r}')
        def lines():
            pg.wait_for_selector('#panel [data-n]');ok(pg.query_selector('#panel .lines .he') and not pg.query_selector('#panel .lines [data-o]'),'lines hidden');ok('ה׳' in pg.inner_text('#panel .lines'),'no Name')
        def finish():
            pg.click('#panel [data-n]');pg.wait_for_timeout(500);ok('I’ve said its bracha' in cap(),'no closing words: '+cap());ok(not pg.is_visible('#panel'),'panel stays')
        # Monday shows which and why
        for k in RIGHT:
            begin(1);card(k);sh(k);pg.click('#sight');pg.wait_for_selector('#panel [data-x]');sh(k+'_why');pg.click('#panel [data-x]');lines();sh(k+'_say');finish()
        # once a day
        begin(1);card('thunder');pg.click('#sight');pg.click('#panel [data-x]');pg.click('#panel [data-n]');pg.wait_for_timeout(400);card('thunder');pg.click('#sight');pg.wait_for_timeout(400);ok('already' in cap() and not pg.is_visible('#panel'),'thunder twice: '+cap())
        # Tuesday asks: right first time, then wrong and right
        for i,k in enumerate(RIGHT):
            begin(2);card(k);pg.click('#sight');pg.wait_for_selector('#panel [data-q]')
            if i%2==0 or k=='thunder':
                for w in pg.eval_on_selector_all('#panel [data-q]','x=>x.map(e=>e.dataset.q)'):
                    if w!=RIGHT[k]:
                        pg.click(f'#panel [data-q={w}]');pg.wait_for_timeout(450);ok(len(pg.inner_text('#wt'))>30,k+' no reason')
                sh(k+'_wrong')
            pg.click(f'#panel [data-q={RIGHT[k]}]');lines();finish()
        # good smells. Monday: I feel the stem, it says which, and I smell it after the bracha. Tuesday asks which, once one has been explained
        sm=lambda k:pg.locator(f'#sniff [data-sm={k}]').dispatch_event('click')
        def smelt():
            pg.click('#panel [data-n]');pg.wait_for_selector('#sniff');ok('Now I smell it' in pg.inner_text('#panel'),'no smelling');sm('leaf');pg.wait_for_timeout(900);sh(k+'_in');pg.wait_for_timeout(1100);ok('I’ve said its bracha' in cap() and not pg.is_visible('#panel'),k+' end: '+cap())
        for k in SMELL:
            begin(1);card(k);sh(k);pg.click('#sight');pg.wait_for_selector('#sniff');sm('leaf');ok('before I smell it' in pg.inner_text('#wt') and pg.eval_on_selector('#panel','e=>e.classList.contains("no")'),k+' no reason');sh(k+'_first');sm('stem');ok(not pg.eval_on_selector('#panel','e=>e.classList.contains("no")'),k+' red after the stem');sh(k+'_why')
            z=pg.evaluate("[...document.querySelectorAll('#sniff [data-sm] rect')].map(e=>{const r=e.getBoundingClientRect();return Math.min(r.width,r.height)})");ok(min(z)>=30,f'small {z}')
            pg.click('#panel [data-x]');lines();sh(k+'_say');smelt()
        for k in SMELL:
            begin(2);pg.evaluate("localStorage.setItem('dawn_sights','{\"nose\":1}')");card(k);pg.click('#sight');pg.wait_for_selector('#sniff');sm('stem');pg.wait_for_selector('#panel [data-q]')
            for w in SMELL.values():
                if w!=SMELL[k]:pg.click(f'#panel [data-q={w}]');pg.wait_for_timeout(450);ok(len(pg.inner_text('#wt'))>30,k+' no reason')
            ok(pg.evaluate("(p=>p.scrollHeight-p.clientHeight)(document.querySelector('#panel'))")<60,k+' choices below the fold');sh(k+'_wrong');pg.click(f'#panel [data-q={SMELL[k]}]');lines();smelt()
        # letting it pass, and "not this time": nothing is said or lost
        begin(2);pg.wait_for_timeout(5600);before=cap();card('rainbow');pg.wait_for_timeout(14500);ok(not pg.query_selector('#sight') and cap()==before and not pg.is_visible('#panel'),'did not pass quietly');ok(pg.evaluate("localStorage.getItem('dawn_sights')") is None,'kept something');sh('passed')
        card('rainbow');pg.click('#sight');pg.click('#panel [data-no]');pg.wait_for_timeout(400);ok(not pg.is_visible('#panel') and cap()==before,'not this time')
        # a free afternoon in town: the buttons there come back
        begin(2);pg.evaluate("w=>wander(w)",who);pg.wait_for_timeout(1500);pg.locator(".hs[data-h=door]").dispatch_event("click");pg.wait_for_selector('#panel [data-v=home]',timeout=20000);pg.wait_for_timeout(600);card('rainbow');sh('town');pg.click('#sight');pg.click('#panel [data-q=keshet]');lines();sh('town_say');pg.click('#panel [data-n]');pg.wait_for_timeout(500);ok(pg.is_visible('#panel [data-v=home]'),'town lost its button');sh('town_after');pg.click('#panel [data-v=home]');pg.wait_for_timeout(2500);ok(not pg.is_visible('#shul'),'not home')
        # by itself: never in a test that has not asked, never during a panel or before davening
        soon="()=>{SKY.wait=0;SKY.had=false;SKY.auto=true}"
        begin(1);pg.evaluate("()=>{SKY.wait=0;SKY.had=false}");pg.wait_for_timeout(1500);ok(not pg.query_selector('#sight'),'fired in a test that did not ask')
        begin(1,'false',davened=0);pg.evaluate(soon);pg.wait_for_timeout(1500);ok(not pg.query_selector('#sight'),'fired before davening')
        begin(2,'false');pg.click('#say');pg.evaluate(soon);pg.wait_for_timeout(1500);ok(not pg.query_selector('#sight'),'fired during a panel');ok(pg.evaluate("sight('thunder')") is False,'sight over a panel')
        pg.click('#panel [data-x]');pg.wait_for_selector('#sight',timeout=4000);sh('byitself')
        pg.click('#say');pg.wait_for_timeout(900);ok(not pg.query_selector('#sight'),'stays over a panel');pg.click('#panel [data-x]');pg.wait_for_timeout(1500);ok(not pg.query_selector('#sight'),'twice in one sitting')
        print(f's_{who}{W}','ERRORS',E);b.close()
