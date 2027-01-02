import sys,os
from playwright.sync_api import sync_playwright
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from taps import make
# plays the food bank: python3 tests/play_foodbank.py m,390,780 w,320,568
# Every rung of the Rambam's ladder is done, each after a mistake where there is one. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'bank_{who}{W}_{n[0]:02d}_{k}.png')
        for e in pg.evaluate("""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();
          if(d.innerHTML){if(p.bottom>H-76)o.push('panel low '+p.bottom);if(d.scrollHeight-d.clientHeight>2)o.push('panel scrolls');if(cb&&p.top<cb-1)o.push('panel over the words')}
          if(!d.querySelector('button:not([data-hb])'))document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-of-type')||e,r=t.getBoundingClientRect();if(r.width<30||r.height<30)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-6||r.bottom>H-76||r.left<-4||r.right>innerWidth+4)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb].map(Math.round))});return o}"""):ok(0,f'{k}: {e}')
    T=make(pg,E,sh)
    def till(t,who=''):
        try:pg.wait_for_function("t=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(t)&&getComputedStyle(document.querySelector('#fade')).opacity<.05",arg=t,timeout=20000)
        except Exception:ok(0,f'never "{t}": {cap()} | {pan()}');raise
        ok(not red(),'red on a right answer: '+cap())
    def put(k,p):
        T.tap(k)
        if pg.evaluate("k=>{const e=document.querySelector(`#shul .tp[data-g='${k}']`);return !!e&&e.getAttribute('aria-pressed')==='true'}",k):T.tap(p)
    def no(t,k,p=''):
        put(k,p) if p else T.tap(k);ok(t in cap(),f'{k} {p}: '+cap());ok(red(),f'{k} {p} has no red outline')
    say=lambda v:(pg.wait_for_selector(f'#panel [data-v={v}]'),pg.wait_for_timeout(200),pg.click(f'#panel [data-v={v}]'),pg.wait_for_timeout(260))
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=bank]')
    till('ringing');sh('phone');T.tap('phone');till('short of two hands');T.go();till('still empty');sh('room');ok(not pg.query_selector('#shul [data-g=door]'),'I can go home before the box is packed')
    T.tap('ladder');till('The higher the rung');sh('ladder');T.tap('r3');ok('doorways' in cap(),cap());T.tap('back');pg.wait_for_timeout(1300)
    T.tap('box');till('I read the card');sh('pack');no('no hechsher','soup');no('can drip','chick','in');no('two bags','chick','blue');no('still empty','red');put('chick','red');till('red bag');no('two bags','chee','red');put('chee','blue');till('blue bag');sh('bags')
    for k in('red','blue','challot','candles','juice','rice','nap','beans','spud','carr','ball'):
        T.tap(k)
        if k=='ball':sh('packed')
    till('What goes on the front');sh('front');no('who packed it','mine');T.tap('num');till('I know who number seven is for');sh('two')
    T.tap('crate');till('I’ve brought a crate');T.tap('crate');till('I turn my back');sh('fold');[T.tap(f'flat{i}') for i in range(3)];till('I turn round');sh('gone');T.tap('crate');till('Seven oranges are gone');sh('four')
    T.tap('hatch');till('any coffee');sh('hatch');no('asked for coffee','tea');T.tap('coffee');till('two bags of flour');no('asked for flour','rice');T.tap('flour');till('What do I say');sh('flour');say('no');ok(red() and 'sour face' in cap(),'sour: '+cap());sh('sour');say('ok');till('said it kindly')
    T.tap('go');till('The first house');sh('door');no('while I’m still holding','bell');no('still holding','corner');T.tap('box');till('on the step');no('I ring first','corner');T.tap('bell');till('It rings');no('who brought it','door');sh('rung');T.tap('corner');till('From round the corner');sh('corner');T.go()
    till('The second house');sh('man');T.tap('box');till('before he says a word');say('no');ok(red(),'no red: '+cap());say('ok');till('My lemon tree');sh('lemons');T.tap('lemons');till('I’m back');sh('back')
    T.tap('note');till('I started work on Monday');sh('note');T.tap('ok');till('front desk');T.tap('ad');sh('job');till('card on the top rung')
    T.tap('ladder');till('The higher the rung');sh('ladder_done');ok(pg.locator('#shul .tp[aria-label^="The "]').count()==0,'a rung is missing');T.tap('r1');ok('stands on his own feet' in cap(),cap());T.tap('back');pg.wait_for_timeout(1300)
    T.tap('door');pg.wait_for_selector('#panel [data-b]');sh('end');ok('a man’s hands' in pan() and 'job' in pan(),pan());ok('bank' in pg.evaluate(f"localStorage.dawn_played_{who}"),'not kept');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:who,W,H=a.split(',')[:3];E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
