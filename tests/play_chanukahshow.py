"""The Chanukah show, from the shop to the first candle: python3 tests/play_chanukahshow.py m,390,780 w,320,568. Prints ERRORS [] if all is well"""
import sys,os
from playwright.sync_api import sync_playwright
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];n=[0];pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    cap=lambda:pg.inner_text('#cap');ok=lambda x,m:x or E.append(m)
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(700);pg.screenshot(path=f'cs_{who}{W}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&e.height?e.top-c.bottom:9,innerHeight-e.bottom-79,d.scrollHeight-d.clientHeight]}");ok(r[0]>-1 and r[1]>-1 and r[2]<3,f'{k} does not fit {r}')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(200);pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150)
    def till(t):pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t)
    def T(k):
        pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached');pg.wait_for_timeout(450);r=pg.evaluate("""k=>{const r=document.querySelector(`#shul .tp[data-g="${k}"] rect`).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect(),e=document.querySelector('#panel').getBoundingClientRect();return[Math.max(r.left,0),Math.min(r.right,innerWidth),Math.max(r.top,c.bottom),Math.min(r.bottom,e.height?e.top:innerHeight-80)]}""",k)
        ok(r[1]-r[0]>=43.5 and r[3]-r[2]>=43.5,f'{k} is too small, or out of reach {[round(x) for x in r]}');pg.mouse.click((r[0]+r[1])/2,(r[2]+r[3])/2)
    def start(night):
        pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=chan]');pg.wait_for_selector(f'.nights [data-n="{night}"]');pg.click(f'.nights [data-n="{night}"]')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("w=>{localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_learnt_'+w,'[\"chan\"]')}",who)
    for i,pick in enumerate(('wait','now')):
        s=sh if not i else (lambda k:0)
        start(1 if not i else 2)
        if not i:
            # the first night: to the shop, where I can't leave without candles
            till('no candles');sh('none');v('ok');v('go');till('I came for Chanukah candles');sh('shop_why');T('chan');T('shelf');till('for tonight');T('chan');till('forty-four');sh('box');T('bag');T('drei');T('item');till('great miracle');sh('dreidel');T('bag');v('go')
        till('puppet show');s('lit');v('tv');T('cord');T('greek');v('ok');T('mat');s('mat');v('ok')
        till('small army');s('many')
        for k in('sol2','sol','sol3'):T(k);pg.wait_for_timeout(700)
        till('The few win');s('few');v('ok')
        till('One jug');s('jugs');right=pg.evaluate("()=>{const g=[...document.querySelectorAll('#shul .pp')],h=e=>e.querySelector('image').getAttribute('href');return g.find(e=>g.filter(q=>h(q)===h(e)).length===1).dataset.p}");bad=[f'jug{j}' for j in range(1,5) if f'jug{j}'!=right]
        for k in bad:T(k);till('broken, so');ok('no' in pg.evaluate("document.querySelector('#cap').className"),'no red outline')
        s('broken');T(right);till('only enough for one day');s('choose');T(pick);till('safer' if pick=='wait' else 'Yes.');v('ok');T('men');till('eight days');s('eight');v('ok');till('praise and thank');s('praise');v('ok')
        for j in range(4):
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(200);s(f'hanis{j+1}') if j in(0,1,3) else None;pg.query_selector('#panel [data-n]').dispatch_event('click')
        till('dark soon');s('curtain');T('off');till('put my menorah')
    s=sh;s('menorah');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:400]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'cs_stop_{k}{w}.png');print(q.inner_text('#cap'),'|',q.inner_text('#panel')[:200]);q.close()
    print('ERRORS',E);b.close();sys.exit(1 if E else 0)
