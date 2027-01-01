"""Daniel's tefillin by hand: python3 tests/play_tefillin.py m,390,780,careless m,320,568
The first time there's the book and every step is taught. Then, on a later day, it's quicker: once with a slip and the book, and once by myself.
knewTefillin() is only true after that last one. Pictures go in $OUT, or here."""
import sys,os
from playwright.sync_api import sync_playwright
from tef import put_on,take_off
from kaddish_steps import kaddish
def run(b,who,w,h,how=''):
    er=[];n=[0];tag=f'tef_{who}{w}{how}';out=os.environ.get('OUT','.')
    c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(12000);pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort());pg.goto('file://'+os.path.abspath('index.html'))
    def sh(k):n[0]+=1;pg.wait_for_timeout(200);pg.screenshot(path=f'{out}/{tag}_{n[0]:02}_{k}.png');er.extend(f'{k}: {x}' for x in pg.evaluate("()=>{const o=[];if(document.documentElement.scrollWidth>innerWidth)o.push('wider than the screen');const c=document.querySelector('#cap').getBoundingClientRect();if(c.height&&c.bottom>innerHeight*.45)o.push('a long caption '+Math.round(c.bottom));return o}"))
    def shul(day):
        pg.evaluate("([w,d])=>{const k=localStorage.getItem('dawn_tefknew');localStorage.clear();if(k)localStorage.setItem('dawn_tefknew',k);localStorage.setItem('dawn_learnt_'+w,JSON.stringify(['mez','kel','order']));const f={kippah:1,davened:0};'modeh washed netilat wc rinsed asher dressed shoes boker torah tz corners made'.split(' ').forEach(q=>f[q]=1);localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f,x:2300,pose:'up',log:{},help:[],got:[],L:1,t:480}))}",[who,day])
        pg.reload();pg.wait_for_selector('#who [data-go]');pg.wait_for_timeout(500);pg.click('#who [data-go]');pg.wait_for_timeout(1100);pg.click('.hs[data-h=door]')
        for _ in range(25):
            pg.wait_for_timeout(400)
            for q in('#panel .btn:has-text("Go to shul")','#panel [data-g2]','#panel [data-c]'):
                e=pg.query_selector(q)
                if e:e.click();break
            if pg.query_selector('#panel .btn:has-text("Put on my tefillin")'):break
        pg.click('#panel [data-x]')
    def knows():return pg.evaluate("JSON.parse(localStorage.getItem('dawn_tefknew')||'{}')")
    def quit():pg.wait_for_selector('#panel .btn:has-text("Open the siddur")');pg.click('#panel .btn')
    def daven():
        for _ in range(200):
            pg.wait_for_timeout(200)
            if pg.query_selector('#shul .tp[data-g=hand]'):return
            if pg.query_selector('#panel .kdh'):kaddish(pg,er);continue
            q=pg.query_selector('#panel [data-v=ok]') or pg.query_selector('#panel [data-x]')
            if q:q.click();continue
            for k in'stand sit bow cover steps toes'.split():
                e=pg.query_selector(f'#panel [data-v={k}]')
                if not e:break
                e.click();pg.wait_for_timeout(960)
    care=how=='careless'
    shul(1);put_on(pg,er,sh,first=1,careless=care,drag=1);quit()
    if knows().get('days')!=0:er.append(f'counted on the day I was shown {knows()}')
    daven();take_off(pg,er,sh,careless=care);pg.wait_for_selector('#panel .btn');sh('after')
    shul(2);put_on(pg,er,sh if care else lambda k:None,first=0,careless=care,drag=0,book=1);quit();k=knows()
    if k['all'] or k['days']!=1 or 'first' in k['last'] or (care and k['last']!=['seven']):er.append(f'with the book: {k}')
    shul(2);put_on(pg,er,lambda k:None,first=0,careless=0,drag=1);quit();k=knows()
    if k['all']!=1 or len(k['last'])!=9 or k['days']!=2:er.append(f'by myself: {k}')
    print(tag,'knew',k,'ERRORS',er);c.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:]:
        q=a.split(',');run(b,q[0],int(q[1]),int(q[2]),*(q[3:4]))
