"""The games console: python3 tests/play_console.py m,390,780 w,320,568
Opens the Bracha Chicken from its chapter row, plays a round by holding the buttons (the first food goes to a wrong nest on purpose, the second is steered with a finger on the screen),
checks the reason, the score and the best score, and that the television opens it in the flat only after davening. Prints ERRORS [] if all is well"""
import sys,os,shutil,time
from playwright.sync_api import sync_playwright
def run(p,who,W,H):
    b=p.chromium.launch(executable_path=shutil.which('google-chrome') or '/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':W,'height':H});pg.set_default_timeout(12000);E=[];n=[0]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort());ok=lambda x,k:x or E.append(k)
    def sh(k):
        n[0]+=1;pg.screenshot(path=f'hen_{who}{W}_{n[0]:02}_{k}.png');r=pg.evaluate("()=>{const r=document.querySelector('#panel').getBoundingClientRect(),q=document.querySelector('#panel');return[r.bottom,innerHeight,q.scrollHeight-q.clientHeight]}");ok(r[0]<=r[1]-76 and r[2]<3,f'{k} does not fit {r}')
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");who=='w' and pg.evaluate("localStorage.setItem('dawn_learnt_w','[\"order\"]')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]')
    pg.locator('[data-c1=hen]').scroll_into_view_if_needed();pg.click('[data-c1=hen]');pg.wait_for_selector('#panel [data-pl]');pg.wait_for_timeout(500);sh('title');pg.click('#panel [data-pl]')
    st=lambda:pg.evaluate("()=>hen&&(hen.done?{done:1,score:hen.score,first:hen.first}:{i:hen.i,x:hen.x,y:hen.y,mode:hen.mode,b:hen.q.b,k:hen.q.k,why:hen.q.why,nests:hen.nests,off:hen.shut1})")
    far=pg.evaluate("()=>{const w=document.querySelector('#hnw'),q=document.querySelector('#panel'),b=()=>document.querySelector('#panel .hst').getBoundingClientRect().top,o=w.textContent,t=b(),L=[];w.className='hnw no';for(const f of henFoods()){w.textContent=f.why;if(Math.abs(b()-t)>1||q.scrollHeight-q.clientHeight>2)L.push(f.k)}w.textContent=o;w.className='hnw';return L}");wide=pg.evaluate("()=>{const q=document.querySelector('#hnq'),s=document.querySelector('#hns'),x=document.querySelector('#panel [data-cl]'),o=[q.textContent,s.textContent],L=[];s.textContent='8 of 8 · 1150';for(const f of henFoods()){q.textContent=f.n[0].toUpperCase()+f.n.slice(1);const a=q.getBoundingClientRect(),b=s.getBoundingClientRect(),c=x.getBoundingClientRect();if(a.right>b.left||b.right>c.left+2)L.push([f.n,a.right,b.left,b.right,c.left].join(' '))}q.textContent=o[0];s.textContent=o[1];return L}");ok(not wide,f'these names do not fit: {wide}');ok(not far,f'these reasons push the arrows: {far}')
    k=pg.evaluate('henFoods().length');ok(k>=12 if who=='w' else k==6,f'{k} foods');btn={s:pg.locator(f'#panel [data-s="{s}"]').bounding_box() for s in('-1','1')};held=None;seen=set();wrong=0;t0=time.time();shots=set()
    def hold(s):
        nonlocal held
        if s==held:return
        if held:pg.mouse.up()
        if s:r=btn[s];pg.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);pg.mouse.down()
        held=s
    while time.time()-t0<100:
        q=st()
        if q.get('done') or wrong>3:break
        if q['i'] not in seen:
            seen.add(q['i']);ok(q['nests'].count(q['b'])==1 and len(set(q['nests']))==3,f'nests {q}')
        if q['mode']=='daze':
            hold(None);wrong+=1;ok(pg.inner_text('#hnw')==q['why'],'no reason');pg.wait_for_timeout(250);sh('wrong')
            r=btn['1'];pg.mouse.click(r['x']+20,r['y']+20);pg.wait_for_timeout(100);ok(st()['mode']=='fall','did not fall again');continue
        if q['mode']!='fall':hold(None);pg.wait_for_timeout(60);continue
        g=q['nests'].index(q['b'])
        if q['i']==0 and not q['off']:g=(g+1)%3
        x=30+60*g
        if q['i']==1:
            hold(None);c=pg.locator('#henc').bounding_box();pg.mouse.move(c['x']+c['width']*x/180,c['y']+c['height']*.5);pg.mouse.down();pg.wait_for_timeout(90);pg.mouse.up()
            if 'finger' not in shots:shots.add('finger')
        else:hold(None if abs(q['x']-x)<9 else '1' if x>q['x'] else '-1')
        if q['i']==0 and q['y']>70 and 'fall' not in shots:shots.add('fall');sh('fall')
        if q['i']==3 and q['y']>80 and 'more' not in shots:shots.add('more');sh('more')
        pg.wait_for_timeout(45)
    if held:pg.mouse.up()
    q=st();assert q.get('done'),f'ERRORS {E} not finished {q}';print('  ',q,'wrong',wrong,round(time.time()-t0),'seconds');ok(wrong==1 and q.get('first')==7,'the count is wrong');pg.wait_for_timeout(300);sh('end');ok('new best' in pg.inner_text('#panel'),'no best score');ok(str(q['score'])==pg.evaluate("localStorage.dawn_hen_best"),'best not kept')
    pg.click('#panel [data-pl]');pg.wait_for_selector('#panel .hst');pg.click('#panel [data-cl]');pg.wait_for_timeout(300);ok(not pg.is_visible('#panel'),'still on')
    ok(pg.query_selector('.hs[data-h=tv]'),'no television in the flat');pg.locator('.hs[data-h=tv]').dispatch_event('click');pg.wait_for_selector('#panel [data-pl]');ok('Best score' in pg.inner_text('#panel'),'the best score is not shown')
    b.close();print(who,W,H,'ERRORS',E);assert not E
with sync_playwright() as p:
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(p,w,int(x),int(y))
