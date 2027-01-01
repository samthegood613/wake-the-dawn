"""The Rabbi's shiur, from a verse to my kettle: python3 tests/play_shiur.py m,390,780 w,320,568"""
import sys,os
from taps import make
from playwright.sync_api import sync_playwright
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H});E=[];n=[0];pg.set_default_timeout(9000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    ok=lambda x,k:x or E.append(k);cap=lambda:pg.inner_text('#cap')
    def sh(k):n[0]+=1;pg.wait_for_timeout(700);pg.screenshot(path=f'i_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150);pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150)
    store=lambda k:pg.evaluate('k=>JSON.parse(localStorage.getItem(k)||"null")',k)
    # from the story: after Tuesday and tea, the Rabbi's shiur waits
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who button');pg.evaluate("w=>{localStorage.setItem('dawn_done_'+w+1,'true');localStorage.setItem('dawn_done_'+w+2,'true');localStorage.setItem('dawn_story_'+w,'[\"tea\"]');localStorage.setItem('dawn_last',JSON.stringify(w))}",who);pg.reload()
    pg.wait_for_selector('#who button');pg.click(f'#who [data-w={who}]');pg.wait_for_selector('[data-shi]');sh('story');pg.click('[data-shi]')
    T=make(pg,E,sh);T.tap('tea','tea');T.say('Shehakol','shehakol');ok('question' in cap(),cap())
    v('ok');sh('verse');v('ok')
    for i in range(1,6):
        if i<5:
            pg.wait_for_selector(f'#panel [data-v="{i}"]');pg.wait_for_timeout(150);wrong=[x for x in pg.eval_on_selector_all('#panel [data-v]','e=>e.map(q=>q.dataset.v)') if x!=str(i)]
            if i==1:sh('which')
            v(wrong[0]);ok('older one' in cap(),f'{i}: '+cap())
            if i==1:sh('wrong')
            v(i)
        pg.wait_for_selector('#panel [data-v=ok]')
        if i in(1,3,5):sh(f'book{i}')
        v('ok')
        if i==1:pg.wait_for_function("document.querySelector('#cap').innerText.includes('asks that too')");v('ok')
    v('no');ok('what that is' in cap(),cap());v('ask');ok('gets cooked' in cap(),cap());sh('kettle');v('urn');ok('urn' in cap(),cap());sh('urn');v('ok');sh('ask');v('dis' if who=='m' else 'me')
    pg.wait_for_selector('#panel [data-v=ok]');sh('answer');v('ok');pg.wait_for_selector('[data-on]');sh('end')
    ok('road' in store('dawn_learnt_'+who) and 'shiur' in store('dawn_story_'+who),'not remembered')
    # and by choice, without touching the story
    pg.click('[data-on]');pg.wait_for_selector('#who [data-an]');ok(not pg.query_selector('[data-shi]'),'still waiting')
    # now from Choose a chapter, in the middle of a story that has had tea and no shiur: the story stays as it was
    pg.evaluate("w=>{localStorage.setItem('dawn_story_'+w,JSON.stringify(['mon','tue','tea']))}",who);pg.reload();pg.wait_for_selector('[data-yr]')
    whole=lambda:pg.evaluate("()=>JSON.stringify(Object.entries({...localStorage}).filter(([k])=>k.startsWith('dawn_')&&!/^dawn_(p_|ch[wt]$|mute|quiet|slow)/.test(k)).sort())")
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');was=whole();pg.click('[data-c1=shiur]');T.tap('tea');T.say('Shehakol');v('ok');v('ok')
    for i in range(1,6):
        if i<5:v(str(i))
        v('ok')
        if i==1:pg.wait_for_function("document.querySelector('#cap').innerText.includes('asks that too')");v('ok')
    v('urn');v('ok');v('me');v('ok');pg.wait_for_selector('#panel .btn');pg.wait_for_timeout(400);ok(whole()==was,'practice changed the story: '+whole())
    print(who,W,H,'ERRORS',E);pg.close();assert not E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(b,w,int(x),int(y))
