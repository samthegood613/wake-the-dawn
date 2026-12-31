import sys,os,json
from playwright.sync_api import sync_playwright
# plays breakfast: python3 tests/play_breakfast.py m,390,780 w,360,640
# a fourth part plays only a piece, so that pieces can run side by side: two (both foods together), 1 (Monday) or 2 (Tuesday)
# Two foods on Tuesday, starting with the yoghurt and then with the apple. Then every food on both days, wrong brachot first.
# A food whose picture isn't painted yet is played with the apple's picture in its place
BEFORE={'apple':'haetz','yoghurt':'shehakol','banana':'haadamah','rusk':'mezonot','juice':'shehakol'};AT={'apple':'fruit','banana':'fruit','yoghurt':'fridge','juice':'fridge','rusk':'jar'}
def run(p,who,W,H,part):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    src=open('index.html').read();a='window.PAINT=null;';assert src.count(a)>=1
    full=src.replace(a,a+"for(const k of['ba','ru','oj'])for(const i of[0,1,2])IMG[k+i]=IMG[k+i]||IMG['ap'+i];",1);open(f'bf_{who}{W}{part}.html','w').write(full)
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(250);pg.wait_for_function("()=>document.querySelector('#panel').getAnimations().every(a=>a.playState==='finished')");pg.screenshot(path=f'b_{who}{W}{part}_{n[0]:02d}_{k}.png');o=pg.evaluate("()=>{const p=document.querySelector('#panel'),r=p.getBoundingClientRect();return[r.bottom,innerHeight,p.scrollHeight-p.clientHeight]}")
        if o[0]>o[1]-76 or o[2]>2:E.append(k+' does not fit '+str(o))
    def begin(day):
        pg.evaluate("""([w,d])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{friend:1}},x:3130,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day]);pg.reload();pg.wait_for_timeout(800);pg.click('#who [data-go]');pg.wait_for_timeout(500)
    def tap(h):pg.locator(f'.hs[data-h={h}]').dispatch_event('click')
    def say(name):
        pg.wait_for_selector('#panel .lines');pg.wait_for_timeout(200)
        if name not in pg.inner_text('#panel'):E.append('expected '+name+': '+pg.inner_text('#panel')[:80])
        for _ in range(12):
            for e in pg.query_selector_all('#panel [data-r], #panel .lines button'):
                try:e.click(timeout=500)
                except Exception:pass
            q=pg.query_selector('#panel [data-n]')
            if q and q.is_enabled():q.click();pg.wait_for_timeout(300)
            if not pg.query_selector('#panel .lines'):return
        E.append('stuck in '+name)
    def bracha(right,shot=None):
        pg.wait_for_selector('#panel [data-q]');pg.wait_for_timeout(200);qs=[e.get_attribute('data-q') for e in pg.query_selector_all('#panel [data-q]')]
        for q in qs:
            if q!=right:pg.click(f'#panel [data-q="{q}"]');pg.wait_for_timeout(150);print('  ',q,'>',pg.inner_text('#wt'))
        if shot:sh(shot)
        pg.click(f'#panel [data-q="{right}"]')
    def bite():
        pg.wait_for_selector('#panel [data-bt]');pg.wait_for_timeout(200);pg.click('#panel [data-bt]');pg.wait_for_timeout(200);pg.click('#panel [data-bt]');pg.wait_for_timeout(1200)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload()
    pg.evaluate("w=>localStorage.setItem('dawn_learnt_'+w,'[\"order\"]')",who)
    for first in('yoghurt','apple') if part in('all','two') else():
        begin(2);tap('fruit');pg.click('#panel [data-k=apple]');pg.wait_for_selector('#panel [data-two]');sh('one');pg.click('#panel [data-two]');pg.wait_for_selector('#panel [data-k]');sh('two');pg.click(f'#panel [data-k={first}]');pg.wait_for_timeout(200);sh('first_'+first);print('  ',pg.inner_text('#wt'));pg.click('#panel [data-ok]')
        bracha('haetz','apple');say('Ha’etz');bite();bracha('shehakol','yoghurt');say('Shehakol');bite();bracha('nefashot','after');say('Nefashot');pg.wait_for_selector('#panel [data-a]');sh('end')
        s=pg.evaluate("JSON.parse(localStorage.getItem('dawn_save5'))")
        if set(s['f']['eaten'])!={'apple','yoghurt'}:E.append('not both eaten')
        if (first=='yoghurt')!=('eat' in s['help']) and first=='yoghurt':E.append('help not noted')
    pg.goto('file://'+os.path.abspath(f'bf_{who}{W}{part}.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload()
    for day in{'all':(1,2),'two':(),'1':(1,),'2':(2,)}[part]:
        for k,b0 in BEFORE.items():
            begin(day);tap(AT[k])
            if k!='rusk':pg.wait_for_selector('#panel [data-k]');sh('choose') if k in('apple','juice') and day==1 else None;pg.click(f'#panel [data-k={k}]')
            if day==1:pg.wait_for_selector('#panel .btn[data-x]');pg.wait_for_timeout(300);sh('why_'+k);pg.click('#panel .btn[data-x]')
            else:bracha(b0,'q_'+k)
            say('');bite();a='hamichyah' if k=='rusk' else 'nefashot'
            if day==2:bracha(a,'a_'+k if k=='rusk' else None)
            say('Hamichyah' if k=='rusk' else 'Nefashot');pg.wait_for_selector('#panel [data-a]')
    os.remove(f'bf_{who}{W}{part}.html');print(f'b_{who}{W}_{part}','ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H,*o=a.split(',');run(p,w,int(W),int(H),o[0] if o else 'all')
