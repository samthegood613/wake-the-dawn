"""Leaving the seder halfway and coming back: python3 tests/play_resume.py m,390,780 w,320,568"""
import sys,os,json
from yizkor_steps import yizkor
from playwright.sync_api import sync_playwright
ALL=["ok","What can we bring?","They’re Sephardi, so some things will be new to me too","ok","ok","ok","ok",1,"u","l","ok","y","n","ok","c","s",1,"ok","1","2","pull","s","b","ok","ok","w","ok",1,"ok","ok","p","ok","m","ok","r","ok","ok","ok",1,"ok","ok","w","ok","ok",1,"ok","ok","ok",1,"u","l","s","c","m","s",1,"y","n","ok","s","c","ok",1,"rice","fish","salad","ask","ok","ok","ok","beans","x","af","pl","y","n","w","ok","ok",1,"ok",1,"ok",1,"w","w","door","ok","door","ok","ok","w",1,"ok",1,"gadya","ok","x"]
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H});E=[];n=[0];pg.set_default_timeout(15000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    ok=lambda x,k:x or E.append(k);cap=lambda:pg.inner_text('#cap').split('\n')[0];key=f'dawn_p_trail_seder_{who}'
    def sh(k):n[0]+=1;pg.wait_for_timeout(500);pg.screenshot(path=f'rs_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(120);pg.click(f'#panel [data-v="{q}"]')
    def opened():
        pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=seder]')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.evaluate("w=>localStorage.setItem('dawn_learnt_'+w,'[\"seder\"]')",who)
    # as far as Kiddush, then away
    pg.evaluate("([k,l])=>localStorage.setItem(k,JSON.stringify({a:0,n:5,l}))",[key,ALL[:8]]);opened();pg.wait_for_selector('#panel [data-v=on]');sh('asked');v('on')
    pg.wait_for_selector('#panel [data-v=l]');ok('first cup' in cap(),'came back to: '+cap());pg.wait_for_timeout(600);ok(pg.evaluate("getComputedStyle(document.querySelector('#fade')).opacity")=='0','still dark');sh('back')
    v('u');v('l');v('ok');pg.wait_for_selector('#panel [data-v=n]');q=cap();pg.click('#menu');pg.wait_for_timeout(500)
    ok(json.loads(pg.evaluate("k=>localStorage[k]",key))['l'][8:]==['u','l','ok'],'the trail is wrong');opened();v('on');pg.wait_for_selector('#panel [data-v=n]');ok(cap()==q,f'{q} became {cap()}');v('n');pg.wait_for_selector('#panel #pour');sh('urchatz')
    # start again
    opened();v('new');pg.wait_for_timeout(300);ok(pg.evaluate("k=>localStorage[k]",key) in('null',None),'start again kept the old trail');pg.wait_for_selector('#panel [data-v=ok]');ok('three weeks' in cap(),'start again: '+cap());sh('again')
    # from the last step to the end, and nothing is left behind
    pg.evaluate("([k,l])=>localStorage.setItem(k,JSON.stringify({a:0,n:5,l}))",[key,ALL]);opened();v('on');pg.wait_for_timeout(300)
    for _ in range(30):  # look and tap in one step, so that a caption can't change in between
        if pg.evaluate("""()=>{if(document.querySelector('#cap').innerText.includes('last day of Pesach'))return 1;const b=document.querySelector('#panel [data-v=ok],#panel [data-n]');if(b)b.click();return 0}"""):break
        pg.wait_for_timeout(600)
    yizkor(pg,sh,E,'last day of Pesach');pg.wait_for_selector('#panel [data-ch]');sh('end');ok(pg.evaluate("k=>localStorage[k]",key) in('null',None),'the trail was kept')
    print(who,W,H,'ERRORS',E);pg.close();assert not E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(b,w,int(x),int(y))
