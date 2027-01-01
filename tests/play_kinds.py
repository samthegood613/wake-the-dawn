"""The second shiur: python3 tests/play_kinds.py m,390,780 w,320,568. One table: the Rabbi marks tefillin and pork, and I mark the rest.
The first card of each way gets a wrong mark once. At every step nothing may lie over a card, and no card's words may run out of it."""
import sys,os
from playwright.sync_api import sync_playwright
WAYS=[('what',dict(tef='do',pork='not',steal='not',matz='do',shm='do'),['steal','matz','shm']),('whom',dict(tef='hash',pork='hash',steal='ppl',matz='hash'),['steal','matz']),
      ('when',dict(tef='set',pork='all',steal='all',matz='set',shm='set'),['matz','steal','shm']),('where',dict(tef='every',pork='every',steal='every',matz='every',shm='land'),['shm','matz','steal']),
      ('why',dict(tef='eid',pork='chok',steal='mish',matz='eid',shm='eid'),['steal','matz','shm'])]
LAP="""()=>{const R=e=>e.getBoundingClientRect(),hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1,bad=[],g=R(document.querySelector('.k5g')),t=R(document.querySelector('.k5t'));
 const over=[['words',document.querySelector('#cap')],['button',document.querySelector('#panel')]].filter(([n,e])=>e.innerHTML&&R(e).height).map(([n,e])=>[n,R(e)]);
 const parts=[['list',R(document.querySelector('.k5l'))],...[...document.querySelectorAll('.k5c')].map(c=>{const r=R(c);return [c.dataset.c,{left:r.left,right:r.right,top:Math.max(r.top,g.top),bottom:Math.min(r.bottom,g.bottom)}]}).filter(([n,r])=>r.bottom>r.top)];
 for(const [n,r] of over)for(const [m,q] of parts)if(hit(r,q))bad.push('the '+n+' lie over '+m);
 if(t.left<-1||t.right>innerWidth+1||t.top<0)bad.push('the table is off the screen');if(t.bottom>innerHeight-80)bad.push('the table is in the bottom 80px');
 for(const e of document.querySelectorAll('.k5n,.k5h span,.k5r>b')){const r=R(e),p=R(e.closest('.k5c,.k5h,.k5r'));if(e.scrollWidth>e.clientWidth+1||r.left<p.left-1||r.right>p.right+1||r.top<p.top-1||r.bottom>p.bottom+1)bad.push('words run out of their place: '+e.textContent)}
 const ms=[...document.querySelectorAll('.k5c .k5m')].map(R);if(ms.some(r=>r.width<20||r.height<20))bad.push('a mark is too small');
 for(const c of document.querySelectorAll('.k5c')){const k=R(c),n=R(c.querySelector('.k5n')),m=R(c.querySelector('.k5k'));if(n.right>m.left+1||m.right>k.right)bad.push('the name runs into the marks: '+c.dataset.c)}
 const cur=document.querySelector('.k5c.cur');if(cur){const r=R(cur);if(r.top<g.top-1||r.bottom>g.bottom+1)bad.push('the card I am marking is out of sight')}
 if(parts.filter(([n,r])=>r.bottom-r.top>30).length<2)bad.push('no room for the cards');return bad}"""
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def ok(x,m):
        if not x:E.append(m)
    def lap(k):
        pg.wait_for_timeout(420)
        for m in pg.evaluate(LAP):E.append(f'{k}: {m}')
    def sh(k):n[0]+=1;pg.wait_for_timeout(900);pg.screenshot(path=f'k_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150);pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150)
    cap=lambda:pg.inner_text('#cap')
    got=lambda c,w:pg.get_attribute(f'.k5c[data-c={c}] .k5m[data-w={w}]','data-a')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who button')
    pg.evaluate("w=>{localStorage.setItem('dawn_done_'+w+1,'true');localStorage.setItem('dawn_done_'+w+2,'true');localStorage.setItem('dawn_story_'+w,'[\"tea\",\"shiur\"]');localStorage.setItem('dawn_last',JSON.stringify(w))}",who);pg.reload()
    pg.wait_for_selector('#who button');pg.click(f'#who [data-w={who}]');pg.wait_for_selector('[data-kin]');pg.click('[data-kin]')
    ok('so we group them' in cap() and 'question' not in cap(),'the opening: '+cap());sh('open');v('ok')
    pg.wait_for_selector('.k5t .k5c');ok(pg.locator('.k5c').count()==5 and pg.locator('.k5r').count()==5 and pg.locator('.k5l .k5h').count()==11,'not everything is on the table');ok(pg.locator('.k5c .k5m[data-a]').count()==0,'marked too soon');lap('table');sh('table');v('ok')
    for i,(w,r,mine) in enumerate(WAYS):
        for j in range(3 if w=='why' else 1):
            ok(pg.locator(f'.k5r.now .k5h[data-w={w}]').count()>0,f'{w}: its row is not shown');lap(f'{w} tell');
            if j==0:sh(f'{w}_tell')
            v('ok')
        ok(got('tef',w)==r['tef'] and got('pork',w)==r['pork'],f'{w}: the Rabbi did not mark his two');ok(pg.locator('.k5c .k5m.new').count()==2,f'{w}: his marks do not arrive one by one');lap(f'{w} eg')
        if i in(0,3):sh(f'{w}_eg')
        v('ok')
        for j,c in enumerate(mine):
            pg.wait_for_selector(f'.k5r.on .k5h.tp[data-w={w}]');pg.wait_for_timeout(200);ok(pg.get_attribute('.k5c.cur','data-c')==c,f'{w}: the wrong card is lit');ok(not pg.inner_html('#panel'),f'{w}: a button under the table');lap(f'{w} {c}')
            if j==0:
                if i in(0,4):sh(f'{w}_mark')
                bad=next(x for x in pg.eval_on_selector_all('.k5r.on .k5h','e=>e.map(q=>q.dataset.g)') if x!=r[c]);pg.click(f'.k5r.on .k5h[data-g={bad}]');pg.wait_for_timeout(250)
                ok('No. ' in cap() and len(cap())>40,f'{w} {c}: no reason given: '+cap());ok(got(c,w) is None,f'{w} {c}: a wrong mark stayed');lap(f'{w} {c} reason')
                if i in(1,2,4):sh(f'{w}_why')
            pg.click(f'.k5r.on .k5h[data-g={r[c]}]');pg.wait_for_timeout(250);ok(got(c,w)==r[c],f'{w} {c}: not marked')
        pg.wait_for_selector('#panel [data-v=ok]');ok(all(got(c,w)==r.get(c) for c in 'tef pork steal matz shm'.split()),f'{w}: the marks are wrong');ok(all(got(c,x)==q.get(c) for x,q,_ in WAYS[:i] for c in q),f'{w}: an earlier mark has gone')
        ok(('isn’t placed here yet' in cap())==('shm' not in r),f'{w}: the empty place: '+cap());lap(f'{w} end');sh(f'{w}_end')
        if i==2:
            pg.click('.k5r.done .k5h[data-g=not]');pg.wait_for_timeout(350);ok(sorted(pg.eval_on_selector_all('.k5c.hit','e=>e.map(q=>q.dataset.c)'))==['pork','steal'] and pg.get_attribute('.k5h[data-g=not]','aria-pressed')=='true','the list does not show which cards share a mark');sh('shared')
            pg.click('.k5r.done .k5h[data-g=not]');pg.wait_for_timeout(150);ok(pg.locator('.k5c.hit').count()==0 and not pg.query_selector('.k5t.lit'),'the light stays on')
        v('ok')
    pg.wait_for_selector('#panel [data-v=ok]');ok(pg.locator('.k5c .k5m[data-a]').count()==24,'the whole table: '+str(pg.locator('.k5c .k5m[data-a]').count()));lap('whole');sh('whole')
    for c,t in(('pork','Don’t eat pork: a don’t, between me and Hashem, at any time, everywhere and a chok (a decree).'),('tef','Put on tefillin: a do, between me and Hashem, at set times, everywhere and eidut (to remember).'),('shm','Rest the land in the Shmitta year: a do, at set times, only in the Land of Israel and eidut (to remember). It isn’t placed yet for “towards whom”.')):
        pg.click(f'.k5c[data-c={c}]');pg.wait_for_timeout(200);ok(cap().strip()==t,'a card read out: '+cap());lap('read '+c)
    sh('read');pg.click('.k5h[data-g=eid]');pg.wait_for_timeout(300);ok(sorted(pg.eval_on_selector_all('.k5c.hit','e=>e.map(q=>q.dataset.c)'))==['matz','shm','tef'],'eidut');lap('eidut');sh('eidut')
    v('ok');v('chok');ok('chok' in cap(),'the answer: '+cap());sh('answer');v('ok');pg.wait_for_selector('[data-on]');ok('five ways to group' in pg.inner_text('#panel'),'the review');sh('end')
    st=lambda k:pg.evaluate('k=>JSON.parse(localStorage.getItem(k)||"null")',k)
    ok('kinds' in st('dawn_learnt_'+who) and 'kinds' in st('dawn_story_'+who),'not remembered');pg.click('[data-on]');pg.wait_for_selector('#who [data-an]');ok(not pg.query_selector('[data-kin]'),'still waiting')
    print(who,W,H,'ERRORS',E);pg.close();assert not E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(b,w,int(x),int(y))
