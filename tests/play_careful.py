"""The third shiur, careful words: python3 tests/play_careful.py m,390,780 w,320,568. One table: the Rabbi places four cases, and I place six,
in an order of my own. Each of mine goes to a wrong place once, and gets its reason in a red outline. At every step nothing may lie over
a card, and no words may run out of their place. Then the page on my bookshelf, in the Chafetz Chaim."""
import sys,os
from playwright.sync_api import sync_playwright
HIS=[('dan','lh'),('till','sr'),('cake','re'),('plumb','ok')]
MINE=dict(listen='lh',joke='lh',ezra='re')
LAP="""()=>{const R=e=>e.getBoundingClientRect(),hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1,bad=[],g=R(document.querySelector('.k5g')),t=R(document.querySelector('.k5t'));
 const over=[['words',document.querySelector('#cap')],['button',document.querySelector('#panel')]].filter(([n,e])=>e.innerHTML&&R(e).height).map(([n,e])=>[n,R(e)]);
 const parts=[['places',R(document.querySelector('.k5l'))],...[...document.querySelectorAll('.k5c')].map(c=>{const r=R(c);return [c.dataset.c,{left:r.left,right:r.right,top:Math.max(r.top,g.top),bottom:Math.min(r.bottom,g.bottom)}]}).filter(([n,r])=>r.bottom>r.top)];
 for(const [n,r] of over)for(const [m,q] of parts)if(hit(r,q))bad.push('the '+n+' lie over '+m);
 if(t.left<-1||t.right>innerWidth+1||t.top<0)bad.push('the table is off the screen');if(t.bottom>innerHeight-80)bad.push('the table is in the bottom 80px');
 for(const e of document.querySelectorAll('.k5n,.k5h span')){const r=R(e),p=R(e.closest('.k5c,.k5h'));if(e.scrollWidth>e.clientWidth+1||r.left<p.left-1||r.right>p.right+1||r.top<p.top-1||r.bottom>p.bottom+1)bad.push('words run out of their place: '+e.textContent)}
 if([...document.querySelectorAll('.k5c .k5m')].map(R).some(r=>r.width<20||r.height<20))bad.push('a mark is too small');
 for(const b of document.querySelectorAll('.c7h.tp')){const r=R(b);if(r.height<40||r.width<90)bad.push('a place is too small to tap')}
 for(const c of document.querySelectorAll('.k5c')){const k=R(c),n=R(c.querySelector('.k5n')),m=R(c.querySelector('.k5k'));if(n.right>m.left+1||m.right>k.right)bad.push('the name runs into the mark: '+c.dataset.c)}
 const cur=document.querySelector('.k5c.cur');if(cur){const r=R(cur);if(r.top<g.top-1||r.bottom>g.bottom+1)bad.push('the card in my hand is out of sight')}
 if(parts.filter(([n,r])=>r.bottom-r.top>30).length<3)bad.push('no room for the cards');return bad}"""
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def ok(x,m):
        if not x:E.append(m)
    def lap(k):
        pg.wait_for_timeout(420)
        for m in pg.evaluate(LAP):E.append(f'{k}: {m}')
    def sh(k):n[0]+=1;pg.wait_for_timeout(900);pg.screenshot(path=f'cw_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150);pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150)
    cap=lambda:pg.inner_text('#cap');red=lambda:'no' in (pg.get_attribute('#cap','class') or '').split()
    got=lambda c:pg.get_attribute(f'.k5c[data-c={c}] .k5m','data-a')
    st=lambda k:pg.evaluate('k=>JSON.parse(localStorage.getItem(k)||"null")',k)
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]')
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.wait_for_selector('#who [data-c1=careful]')
    ok(pg.evaluate("()=>{const r=[...document.querySelectorAll('#who [data-c1]')].map(b=>b.dataset.c1);return r[r.indexOf('gossip')+1]}")=='careful','the shiur does not follow the message about Leah')
    pg.evaluate("document.querySelector('#who [data-c1=careful]').scrollIntoView({block:'center'})");sh('row');pg.click('#who [data-c1=careful]')
    # the question, answered either way, and neither answer is marked wrong
    pg.wait_for_selector('#panel [data-v=y]');ok('May I say it?' in cap(),'the opening: '+cap());sh('open');v('y' if who=='m' else 'n')
    ok('Not always' in cap() and not red(),'the answer: '+cap());v('ok');ok('carrying tales' in cap() and 'Vayikra 19:16' in cap(),'the verse: '+cap());sh('verse');v('ok')
    pg.wait_for_selector('.k5t .k5c');ok(pg.locator('.k5c').count()==7 and pg.locator('.c7h').count()==4,'not everything is on the table');ok(pg.locator('.k5c .k5m[data-a]').count()==0,'placed too soon')
    ok(pg.locator('.c7h.off').count()==4 and pg.locator('.k5c:not([disabled])').count()==0,'something can be tapped before it is taught');lap('table');sh('table');v('ok')
    # the Rabbi's four: the name and its meaning, then his case, and the card is placed
    for i,(c,a) in enumerate(HIS):
        pg.wait_for_selector('#panel [data-v=ok]');ok(pg.locator('.c7h.off').count()==3-i,f'{c}: its place is not shown');ok(got(c) is None,f'{c}: placed before he says why');ok('Peninei Halacha, Likutim II 1:1' in cap(),f'{c}: no source: '+cap());lap(f'{c} tell')
        if i in(0,3):sh(f'{c}_tell')
        v('ok');pg.wait_for_selector(f'.k5c[data-c={c}] .k5m[data-a={a}]');ok(pg.locator('.k5c .k5m.new').count()==1 and pg.get_attribute('.k5c.cur','data-c')==c,f'{c}: his card is not placed in front of me');lap(f'{c} eg')
        if i in(0,2,3):sh(f'{c}_eg')
        v('ok')
    # mine, in an order that isn't the table's. Each goes to a wrong place once
    order=['ezra','listen','joke'] if who=='m' else ['joke','ezra','listen']
    pg.wait_for_selector('.k5c.tp');ok(pg.locator('.k5c.tp').count()==3 and pg.locator('.c7h.tp').count()==0 and not pg.inner_html('#panel'),'my turn: what can be tapped');ok('any order' in cap(),'my turn: '+cap());lap('mine');sh('mine')
    for j,c in enumerate(order):
        a=MINE[c];pg.click(f'.k5c.tp[data-c={c}]');pg.wait_for_selector('.c7h.tp');pg.wait_for_timeout(200)
        ok(pg.get_attribute('.k5c.cur','data-c')==c and pg.locator('.c7h.tp').count()==4,f'{c}: not in my hand');ok(len(cap())>50 and not red(),f'{c}: the case: '+cap());lap(f'{c} held')
        if j==0:sh(f'{c}_held')
        if j==1:
            # I may change my mind and take another card before I place this one
            other=order[2];pg.click(f'.k5c.tp[data-c={other}]');pg.wait_for_timeout(250);ok(pg.get_attribute('.k5c.cur','data-c')==other,'I could not take another card');pg.click(f'.k5c.tp[data-c={c}]');pg.wait_for_timeout(250)
        wrong=[x for x in ['ok','lh','sr','re'] if x!=a][j%3];pg.click(f'.c7h.tp[data-p={wrong}]');pg.wait_for_timeout(300)
        ok(cap().startswith('No. ') and len(cap())>45 and red(),f'{c} to {wrong}: no reason in a red outline: '+cap());ok(got(c) is None,f'{c}: a wrong place stayed');lap(f'{c} reason')
        if j in(0,2):sh(f'{c}_why')
        pg.click(f'.c7h.tp[data-p={a}]');pg.wait_for_selector('#panel [data-v=ok]');ok(got(c)==a,f'{c}: not placed');ok(not red() and ('Chafetz Chaim' in cap() or 'Peninei Halacha' in cap()),f'{c}: the Rabbi gives no source: '+cap());lap(f'{c} said')
        if j in(0,1,2):sh(f'{c}_said')
        v('ok')
    pg.wait_for_selector('#panel [data-v=ok]');ok(pg.locator('.k5c .k5m[data-a]').count()==7 and all(got(c)==a for c,a in list(MINE.items())+HIS),'the whole table');lap('whole');sh('whole')
    pg.click('.c7h[data-p=lh]');pg.wait_for_timeout(350);ok(sorted(pg.eval_on_selector_all('.k5c.hit','e=>e.map(q=>q.dataset.c)'))==['dan','joke','listen'] and pg.get_attribute('.c7h[data-p=lh]','aria-pressed')=='true','a place does not show its cards');sh('shared')
    pg.click('.c7h[data-p=lh]');pg.wait_for_timeout(150);ok(pg.locator('.k5c.hit').count()==0,'the light stays on')
    pg.click('.k5c[data-c=plumb]');pg.wait_for_timeout(250);ok(cap().strip().endswith('Allowed.') and 'hasn’t asked' in cap(),'a card read out: '+cap());lap('read');sh('read')
    v('ok');v('hear' if who=='m' else 'why');ok(('Rambam' in cap()) if who=='m' else ('Yoma 9b' in cap()),'the answer: '+cap());sh('answer');v('ok')
    pg.wait_for_selector('[data-a]');t=pg.inner_text('#panel');ok('three names' in t and '3 went to the wrong place first' in t and 'Chafetz Chaim' in t,'the review: '+t);ok(not any(w in t.lower() for w in('well done','great','score','streak')),'praise in the review');sh('end')
    ok('careful' in (st('dawn_p_learnt_'+who) or []) and 'careful' in (st('dawn_played_'+who) or []),'not remembered')
    # a chapter from the page of chapters never touches the story
    ok(st('dawn_story_'+who) in(None,[]),'the story changed: '+str(st('dawn_story_'+who)))
    # the page is in the Chafetz Chaim on my shelf, with the words of the books themselves
    pg.evaluate("s=>localStorage.setItem('dawn_save5',s)",pg.evaluate("w=>JSON.stringify({who:w,day:2,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{friend:1}},x:1740,pose:'up',log:{},help:[],got:[],L:1,t:480})",who));pg.reload();pg.wait_for_timeout(800);pg.click('#who [data-go]');pg.wait_for_timeout(900)
    pg.locator('.hs[data-h=shelf]').dispatch_event('click');pg.wait_for_selector('#panel [data-k=cc]');pg.click('#panel [data-k=cc]');pg.wait_for_selector('#panel [data-t=careful]');sh('contents');pg.click('#panel [data-t=careful]')
    pg.wait_for_selector('#panel .page');seen=''
    for i in range(9): # a long page is split in two on a small phone
        pg.wait_for_timeout(350)
        if not pg.query_selector('#panel .page'):break
        seen+=pg.inner_text('#panel .page')+'\n';r=pg.evaluate("()=>{const p=document.querySelector('#panel'),q=p.getBoundingClientRect();return [p.scrollHeight>p.clientHeight+2,q.bottom>innerHeight-79,[...p.querySelectorAll('.he')].some(e=>e.scrollWidth>e.clientWidth+1)]}")
        ok(not r[1],f'page {i+1} is in the bottom 80px');ok(not r[2],f'page {i+1}: the Hebrew runs off the page')
        if i in(1,2,3):sh(f'page{i+1}')
        pg.click('#panel [data-n]')
    for w in('Rambam, Hilchot De’ot 7:2','Chafetz Chaim, Lashon Hara 6:2','Chafetz Chaim, Lashon Hara 3:3','Peninei Halacha, Likutim II 1:13','לֹא תֵלֵךְ רָכִיל','מותר להזהירו'):ok(w in seen,'not on the page: '+w)
    print(who,W,H,'ERRORS',E);pg.close();assert not E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(b,w,int(x),int(y))
