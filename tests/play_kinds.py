"""The second shiur: python3 tests/play_kinds.py m,390,780 w,320,568. Every card goes to a wrong place once. One is carried, the others tapped."""
import sys,os
from playwright.sync_api import sync_playwright
R=[dict(tef='do',pork='not'),dict(steal='ppl',pork='hash'),dict(matz='set',pork='all'),dict(shm='land',tef='every'),dict(tef='eid',pork='chok',steal='mish')]
K={'Put on':'tef','Don’t eat':'pork','Don’t steal':'steal','Eat matzah':'matz','Rest the land':'shm'}
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def ok(x,m):
        if not x:E.append(m)
    def sh(k):n[0]+=1;pg.wait_for_timeout(600);pg.screenshot(path=f'k_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150);pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150)
    cap=lambda:pg.inner_text('#cap')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who button')
    pg.evaluate("w=>{localStorage.setItem('dawn_done_'+w+1,'true');localStorage.setItem('dawn_done_'+w+2,'true');localStorage.setItem('dawn_story_'+w,'[\"tea\",\"shiur\"]');localStorage.setItem('dawn_last',JSON.stringify(w))}",who);pg.reload()
    pg.wait_for_selector('#who button');pg.click(f'#who [data-w={who}]');pg.wait_for_selector('[data-kin]');sh('story');pg.click('[data-kin]')
    v('list' if who=='m' else 'ask');v('ok')
    for i,r in enumerate(R):
        if i==4:sh('three');v('ok')
        for j in range(len(r)):
            pg.wait_for_selector('#hold');pg.wait_for_timeout(350);a=pg.get_attribute('#hold','aria-label');c=next(x for t,x in K.items() if a.startswith(t));bad=next(x for x in pg.eval_on_selector_all('#shul .tp','e=>e.map(q=>q.dataset.g)') if x!=r[c])
            if j==0:sh(f'q{i+1}')
            B=pg.locator('#hold').bounding_box();C=pg.locator('#cap').bounding_box();P=pg.locator(f'#shul .tp[data-g={r[c]}]').bounding_box()
            ok(C['y']+C['height']<=P['y']+2,f'{i} {c}: the words cover the place');ok(B['y']+B['height']<=H and P['x']>=-1 and P['x']+P['width']<=W+1 or W>H,f'{i} {c}: off the screen')
            pg.locator(f'#shul .tp[data-g={bad}]').dispatch_event('click');pg.wait_for_timeout(250);ok(len(cap())>22,'no reason given: '+cap())
            if i in(1,4) and j==0:sh(f'why{i+1}')
            C=pg.locator('#cap').bounding_box();ok(C['y']+C['height']<=P['y']+2,f'{i} {c}: the reason covers the place')
            if j==0:
                B=pg.locator('#hold').bounding_box();x,y=B['x']+B['width']/2,B['y']+B['height']/2;pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(P['x']+P['width']/2,P['y']+P['height']/2,steps=6);pg.mouse.up()
            else:pg.locator(f'#shul .tp[data-g={r[c]}]').dispatch_event('click')
            pg.wait_for_timeout(250)
        pg.wait_for_selector('#panel [data-v=ok]');sh(f'done{i+1}')
        A=pg.locator('#panel').bounding_box();ok(P['y']+P['height']<=A['y']+2 or W>H,f'{i}: the button covers the cards');v('ok')
    v('chok');sh('answer');v('ok');pg.wait_for_selector('[data-on]');sh('end')
    st=lambda k:pg.evaluate('k=>JSON.parse(localStorage.getItem(k)||"null")',k)
    ok('kinds' in st('dawn_learnt_'+who) and 'kinds' in st('dawn_story_'+who),'not remembered');pg.click('[data-on]');pg.wait_for_selector('#who [data-an]');ok(not pg.query_selector('[data-kin]'),'still waiting')
    print(who,W,H,'ERRORS',E);pg.close();assert not E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(b,w,int(x),int(y))
