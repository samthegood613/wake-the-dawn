"""Leaving the seder halfway and coming back: python3 tests/play_resume.py m,390,780 w,320,568"""
import sys,os,json
from yizkor_steps import yizkor
from taps import make
from playwright.sync_api import sync_playwright
ALL=["done", "What can we bring?", "They’re Sephardi, so some things will be new to me too", "done", "ok", "done", "done", "ok", 1, "done", "done", "done", "ok", "done", 1, "done", "done", "done", "done", "done", "done", "ok", "done", "done", 1, "done", "ok", "ok", "p", "ok", "m", "ok", "r", "ok", "ok", "done", 1, "ok", "ok", "done", "done", "ok", 1, "ok", "done", "ok", 1, "done", "done", "done", 1, "done", "done", "done", 1, "done", "done", "ok", "ok", "chick,salad,spud", "done", "done", "done", "done", "ok", "ok", 1, "done", 1, "done", 1, "done", "done", "door", "ok", "door", "done", "done", 1, 1, "gadya", "ok", "x"]
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H});E=[];n=[0];pg.set_default_timeout(15000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    ok=lambda x,k:x or E.append(k);cap=lambda:pg.inner_text('#cap').split('\n')[0];key=f'dawn_p_trail_seder_{who}'
    def sh(k):n[0]+=1;pg.wait_for_timeout(500);pg.screenshot(path=f'rs_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(120);pg.click(f'#panel [data-v="{q}"]')
    def opened():
        pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click('[data-y=seder]')
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.evaluate("w=>localStorage.setItem('dawn_learnt_'+w,'[\"seder\"]')",who)
    K=make(pg,E,sh);at=lambda g:pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached')
    # as far as Kiddush, then away
    pg.evaluate("([k,l])=>localStorage.setItem(k,JSON.stringify({a:0,n:6,l}))",[key,ALL[:9]]);opened();pg.wait_for_selector('#panel [data-v=on]');sh('asked');v('on')
    at('cush');ok('cushion go' in cap(),'came back to: '+cap());pg.wait_for_timeout(600);ok(pg.evaluate("getComputedStyle(document.querySelector('#fade')).opacity")=='0','still dark');sh('back')
    K.tap('cush');K.tap('l');pg.wait_for_timeout(500);K.tap('cush');K.tap('cup');at('jug');q=cap();pg.click('#menu');pg.wait_for_timeout(500)
    ok(json.loads(pg.evaluate("k=>localStorage[k]",key))['l'][9:]==['done','done'],'the trail is wrong');opened();v('on');at('jug');ok(cap()==q,f'{q} became {cap()}');K.tap('jug');pg.wait_for_selector('#panel #pour');sh('urchatz')
    # at the questions, at the maror, and looking for the afikoman: the table is as I left it
    m=ALL.index('chick,salad,spud')
    for i,g,see,shot in((23,'sis','starts with questions','maggid'),(m-11,'leaf','Now the maror','maror'),(m+1,'cush','Where did I put it','tzafun')):
        pg.evaluate("([k,l])=>localStorage.setItem(k,JSON.stringify({a:0,n:6,l}))",[key,ALL[:i]]);opened();v('on');at(g);ok(see.lower() in cap().lower(),f'{shot}: '+cap());sh(shot)
    # start again
    opened();v('new');pg.wait_for_timeout(300);ok(pg.evaluate("k=>localStorage[k]",key) in('null',None),'start again kept the old trail');at('phone');ok('three weeks' in cap(),'start again: '+cap());sh('again')
    # from the last step to the end, and nothing is left behind
    pg.evaluate("([k,l])=>localStorage.setItem(k,JSON.stringify({a:0,n:6,l}))",[key,ALL]);opened();v('on');pg.wait_for_timeout(300)
    for _ in range(30):  # look and tap in one step, so that a caption can't change in between
        if pg.evaluate("""()=>{if(document.querySelector('#cap').innerText.includes('last day of Pesach'))return 1;const b=document.querySelector('#panel [data-v=ok],#panel [data-n]');if(b)b.click();return 0}"""):break
        pg.wait_for_timeout(600)
    yizkor(pg,sh,E,'last day of Pesach');pg.wait_for_selector('#panel [data-ch]');sh('end');ok(pg.evaluate("k=>localStorage[k]",key) in('null',None),'the trail was kept')
    print(who,W,H,'ERRORS',E);pg.close();assert not E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(b,w,int(x),int(y))
