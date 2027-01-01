"""The Rabbi's shiur, from a verse to my kettle, done with my hands: python3 tests/play_shiur.py m,390,780 w,320,568"""
import sys,os
from taps import make
from playwright.sync_api import sync_playwright
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H});E=[];n=[0];pg.set_default_timeout(20000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    ok=lambda x,k:x or E.append(k);cap=lambda:pg.inner_text('#cap')
    def sh(k):n[0]+=1;pg.wait_for_timeout(500);pg.screenshot(path=f'i_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150);pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150)
    store=lambda k:pg.evaluate('k=>JSON.parse(localStorage.getItem(k)||"null")',k)
    T=make(pg,E,sh)
    def drag(a,x,y):
        """a real drag, to x,y in the painting"""
        q=f'#shul .tp[data-g="{a}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(300);r=pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q);t=pg.evaluate("([x,y])=>{const m=document.querySelector('#shul svg').getScreenCTM();return[m.a*x+m.e,m.d*y+m.f]}",[x,y])
        pg.mouse.move(*r);pg.mouse.down();pg.mouse.move(r[0]+14,r[1]+4);pg.mouse.move(*t,steps=5);pg.mouse.up();pg.wait_for_timeout(260)
    no=lambda g,w:(T.tap(g),ok(w in cap(),f'{g}: '+cap()))
    def play(shots=1):
        s=(lambda k:sh(k)) if shots else (lambda k:None)
        T.tap('tea','tea' if shots else '');T.say('Shehakol');ok('question' in cap(),cap());v('ok')
        pg.wait_for_selector('#shul .tp[data-g=bk1]',state='attached');s('which')
        if shots:no('bk5','older one');s('wrong')
        drag('bk1',300,830)
        pg.wait_for_selector('#shul .tp[data-g=m0]',state='attached');s('list')
        if shots:no('m2','field');no('m8','before the oven')
        T.tap('m10');pg.wait_for_selector('#shul .tp[data-g=hot]',state='attached');s('hand')
        for g in('cold','hot','warm'):T.tap(g)
        s('hand2');v('ok')
        drag('bk2',400,830);pg.wait_for_selector('#shul .tp[data-g=salad]',state='attached');s('fire')
        if shots:no('salad','Nobody cooks')
        drag('loaf',450,1180);T.tap('stew');T.tap('ket');s('fire2');v('ok')
        T.tap('bk3');T.tap('jug','jug' if shots else '')
        if shots:T.tap('near');ok('hot enough' in cap(),cap());T.tap('jug')
        T.tap('far');s('jug2');v('ok')
        T.tap('bk4');T.tap('glass','glass' if shots else '');T.tap('glass');v('ok')
        T.tap('bk5');pg.wait_for_selector('#shul .tp[data-g=cand]',state='attached');s('urn')
        if shots:no('cand','First the water');no('urn','no water')
        drag('jug',452,1080);T.tap('urn');s('boils');T.tap('cand');s('shabbat');pg.wait_for_selector('#panel [data-v=ok]');s('book5');v('ok')
        pg.wait_for_selector('#panel [data-v=dis]');s('ask');v('dis');ok('They do' in cap(),cap())
        if shots:v('me');ok('according' in cap().lower(),cap());s('answer')
        v('ok')
    # from the story: after Tuesday and tea, the Rabbi's shiur waits
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who button');pg.evaluate("w=>{localStorage.setItem('dawn_done_'+w+1,'true');localStorage.setItem('dawn_done_'+w+2,'true');localStorage.setItem('dawn_story_'+w,'[\"tea\"]');localStorage.setItem('dawn_last',JSON.stringify(w))}",who);pg.reload()
    pg.wait_for_selector('#who button');pg.click(f'#who [data-w={who}]');pg.wait_for_selector('[data-shi]');pg.click('[data-shi]')
    play();pg.wait_for_selector('[data-on]');sh('end')
    ok('road' in store('dawn_learnt_'+who) and 'shiur' in store('dawn_story_'+who),'not remembered')
    # and by choice, without touching the story
    pg.click('[data-on]');pg.wait_for_selector('#who [data-an]');ok(not pg.query_selector('[data-shi]'),'still waiting')
    if not os.environ.get('ONCE'):
        # now from Choose a chapter, in the middle of a story that has had tea and no shiur: the story stays as it was
        pg.evaluate("w=>{localStorage.setItem('dawn_story_'+w,JSON.stringify(['mon','tue','tea']))}",who);pg.reload();pg.wait_for_selector('[data-yr]')
        whole=lambda:pg.evaluate("()=>JSON.stringify(Object.entries({...localStorage}).filter(([k])=>k.startsWith('dawn_')&&!/^dawn_(p_|ch[wt]$|mute|quiet|slow)/.test(k)).sort())")
        pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');was=whole();pg.click('[data-c1=shiur]');play(0);pg.wait_for_selector('#panel .btn');pg.wait_for_timeout(400);ok(whole()==was,'practice changed the story: '+whole())
    print(who,W,H,'ERRORS',E);pg.close();assert not E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(b,w,int(x),int(y))
