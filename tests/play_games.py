import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
from taps import make
# plays the games on Shabbat afternoon: the shelf, with Ella and Micah (m) or alone (w, and only the boxes an adult opens alone), and the park.
# A fourth word plays only one part: shelf, park. Or the name of one box: pairs, muddle, mount, stack, rain, crown.
# python3 tests/play_games.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H,only=''):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');D=os.environ.get('SHOTS','.')
    def sh(k):pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'{D}/gm_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m);print('!!',m)
    T=make(pg,E,sh)
    red=lambda m:ok('no' in pg.get_attribute('#cap','class').split(),'no red outline: '+m)
    has=lambda g:pg.query_selector(f'#shul .tp[data-g="{g}"]') is not None
    def till(t):pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=30000);pg.wait_for_timeout(250)
    def drag(g,to):
        q=lambda g,h:pg.evaluate("q=>{const e=document.querySelector(q);if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]}",f'#shul .tp{h}[data-g="{g}"]')
        x,y,w,h=q(g,'.hnd')
        if min(w,h)<30:E.append(f'{g} too small {w} {h}')
        pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+to[0])/2,(y+to[1])/2,steps=4);pg.mouse.move(*to,steps=4);pg.mouse.up();pg.wait_for_timeout(300)
    def free():pg.wait_for_function("()=>!document.querySelector('#cap').innerText.match(/throws|turns over two/)",timeout=20000);pg.wait_for_timeout(200)
    K=who=='m'
    def shelf(k):
        pg.wait_for_selector('#shul .tp[data-g=beep]',state='attached');T.tap(k)
    def pairs():
        seen={}
        for _ in range(60):
            pg.wait_for_function("()=>/last pair/.test(document.querySelector('#cap').innerText)||document.querySelector('#shul .tp[data-g=again]')||(!/turns over/.test(document.querySelector('#cap').innerText)&&![...document.querySelectorAll('#shul .tp[data-g^=c]')].some(e=>!/face down/.test(e.getAttribute('aria-label'))))",timeout=25000)
            if 'last pair' in cap() or has('again'):return
            L=pg.evaluate("()=>[...document.querySelectorAll('#shul .tp[data-g^=c]')].map(e=>e.dataset.g)")
            p=next(((a,c) for a in L for c in L if a<c and a in seen and seen.get(a)==seen.get(c)),None);a=p[0] if p else next((q for q in L if q not in seen),L[0])
            pg.click(f'#shul .tp[data-g={a}] >> nth=0',force=True);pg.wait_for_timeout(120);seen[a]=pg.get_attribute(f'#shul .tp[data-g={a}]','aria-label')
            c=p[1] if p else next((q for q in L if q!=a and seen.get(q)==seen[a]),None) or next((q for q in L if q!=a and q not in seen),None) or next(q for q in L if q!=a)
            pg.click(f'#shul .tp[data-g={c}] >> nth=0',force=True);pg.wait_for_timeout(120);e=pg.query_selector(f'#shul .tp[data-g={c}]')
            if e:seen[c]=e.get_attribute('aria-label')
            if _==2:sh('pairs')
        E.append('the pairs never end')
    def muddle():
        sh('muddle');g=pg.evaluate("()=>document.querySelector('#shul .tp[data-g^=r]').dataset.g");T.tap(g);ok('sorting' in cap(),'red card: '+cap());red('red card');sh('muddle_why')
        for i in range(8):
            g=pg.evaluate("()=>document.querySelector('#shul .tp.hnd[data-g^=b]').dataset.g")
            if i==1:drag(g,(W/2,pg.evaluate("()=>{const r=document.querySelector('#shul svg').getBoundingClientRect();return r.top+r.height*.33}")))
            else:T.tap(g)
        till('blue set');sh('muddle_done');pg.wait_for_selector('#shul .tp[data-g=c0]',state='attached');pairs()
    def mount():
        sh('mount');T.tap('s3');ok('dice first' in cap(),'no throw: '+cap());pos=0;jump={5:10,9:14,13:10}
        for i in range(12):
            free();T.tap('dice');till('I count the stones');t=cap().split('.')[0].lower();v=['nothing','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'].index(t);to=min(16,pos+v)
            if not i:T.tap('s16');ok('I count' in cap(),'wrong stone: '+cap());sh('thrown')
            T.tap(f's{to}')
            pos=jump.get(to,to)
            pg.wait_for_function("()=>/top|passed|My throw|throws|throw the dice/.test(document.querySelector('#cap').innerText)||document.querySelector('#shul .tp[data-g=again]')",timeout=15000)
            while 'slide a bead along' in cap() or 'one more' in cap():T.tap('bead');pg.wait_for_timeout(200)
            if i==1:sh('mount_way')
            pg.wait_for_function("()=>/the top|My throw/.test(document.querySelector('#cap').innerText)||document.querySelector('#shul .tp[data-g=again]')",timeout=25000)
            if 'the top' in cap() or has('again'):break
        sh('top')
    def stack():
        sh('stack');T.tap('l');T.tap('roof');ok('tent' in cap(),'walls first: '+cap());red('walls first');sh('stack_why');T.tap('car');ok('garage comes first' in cap(),'car: '+cap());T.tap('roof');sh('roof');T.tap('b');T.tap('r');sh('walls');T.tap('l');T.tap('car');till('It fits');sh('garage')
    def rain():
        sh('rain')
        for i in(3,0,5,1,4,2):T.tap(f'b{i}')
        sh('beads');T.tap('tie');ok('a knot stays' in cap(),'knot: '+cap());red('knot');T.tap('L');T.tap('R');sh('loops');T.tap('tie');ok('A bow' in cap(),'bow: '+cap());sh('bow')
        if K:T.tap('ella');sh('ella')
    def crown():
        sh('crown')
        for i in range(30):
            pg.wait_for_function("()=>document.querySelector('#shul .tp[data-g=again]')||/across, and|We’re across|leave it there/.test(document.querySelector('#cap').innerText)||document.querySelector('#shul .tp[data-g^=f] circle[r]')",timeout=20000);pg.wait_for_timeout(1300)
            if has('again') or re.search('across, and|We’re across|leave it',cap()):break
            L=pg.evaluate("()=>[...document.querySelectorAll('#shul .tp.hnd[data-g^=f]')].map(e=>e.dataset.g).sort()")
            for g in L:
                a=cap();h=pg.evaluate("()=>document.querySelector('#shul svg').innerHTML.length");T.tap(g)
                q=pg.evaluate("()=>{const e=document.querySelector('#shul .tp:not(.hnd)[data-g^=q]');return e&&e.dataset.g}")
                if q:
                    if i==0:sh('squares')
                    T.tap(q);break
                if 'can’t move' not in cap():break
            if i==1:sh('crown_play')
        sh('crowned')
    LEARN=dict(mount=4,stack=4,crown=4,rain=4)
    def learn(k):
        T.tap('book');pg.wait_for_timeout(700)
        if k=='pairs':
            sh('learn_match');T.tap('w0');T.tap('p2');ok('ask' in cap(),'match: '+cap());red('match')
            for i in range(3):T.tap(f'w{i}');T.tap(f'p{i}') if i<2 else None
            if has('p2'):T.tap('p2')
        elif k=='muddle':
            sh('learn_order');T.tap('yoghurt');red('order')
            for g in('rusk','apple','banana','yoghurt'):T.tap(g)
        else:
            sh('learn_words');T.tap('w2');ok('comes “' in cap(),'word: '+cap());red('word')
            for i in range(4):T.tap(f'w{i}')
        sh('learnt')
    def play(k,does):
        shelf(k);T.tap('lid');sh('open_'+k);T.tap('in');dict(pairs=pairs,muddle=muddle,mount=mount,stack=stack,rain=rain,crown=crown)[k]()
        pg.wait_for_selector('#shul .tp[data-g=again]',state='attached',timeout=20000);pg.wait_for_timeout(300);ok('Torah now' in cap(),'offer: '+cap());sh('offer')
        if does=='learn':learn(k)
        else:T.tap(does);pg.wait_for_timeout(300)
    if only!='park':
        pg.evaluate(f"void GAMES('{who}','shelf')");till('Ella and Micah');pg.wait_for_timeout(700);sh('door');pg.click(f"[data-v={'in' if K else 'no'}]");pg.wait_for_selector('#shul .tp[data-g=beep]',state='attached');pg.wait_for_timeout(700);sh('shelf')
        if only in('','shelf'):
            T.tap('squish');ok('muktzeh' in cap(),'squish: '+cap());red('squish');sh('squish');T.tap('plink');ok('muktzeh' in cap(),'plink: '+cap());T.tap('beep');ok('battery' in cap(),'beep: '+cap());red('beep')
            T.tap('book');pg.wait_for_selector('#panel .pg7');sh('book');t=pg.inner_text('#panel');ok('Adults' in t and 'strict' in t and 'rely on' in t,'both views: '+t)
            for i in range(3):pg.click('#panel [data-nx]');pg.wait_for_timeout(200);(sh('book2') if i<2 else None)
            for k,w in(('kugel','pencil'),('bay','pretend money'),('light','lock together'))+(() if K else(('stack','lock together'),('crown','two people'))):
                shelf(k);T.tap('lid');ok(w in cap(),k+': '+cap());sh(k);T.tap('in')
                if k=='kugel':red('kugel')
                T.tap('back')
        G=[only] if only and only!='shelf' else ['muddle','pairs','mount','stack','rain','crown'] if K else ['pairs','mount','rain']
        for i,k in enumerate(G):play(k,'learn' if only or k in('pairs','mount','crown','muddle') else 'shelf')
        pg.wait_for_selector('[data-hb]');pg.wait_for_timeout(300);sh('shelf_end');pg.click('[data-hb]')
        if K:till('Shabbat shalom');pg.click('[data-v=ok]')
        pg.wait_for_selector('#panel .pins');pg.wait_for_timeout(900);sh('last');t=pg.inner_text('#panel');ok('I played' in t and 'learnt' in t and 'Torah on Shabbat' in t,'last page: '+t);ok(pg.evaluate(f"localStorage.getItem('dawn_badge_torah_{who}')")=='1','no pin kept')
    if only in('','park'):
        pg.evaluate(f"localStorage.removeItem('dawn_badge_torah_{who}');localStorage.removeItem('dawn_pinned_{who}');void GAMES('{who}','park')");pg.wait_for_selector('#shul .tp[data-g=rope]',state='attached');pg.wait_for_timeout(900);sh('park')
        T.tap('rope');ok('branch' in cap(),'rope: '+cap());red('rope');sh('rope');T.tap('ball');ok('with a stick' in cap(),'ball: '+cap());red('ball');T.tap('swing');pg.wait_for_selector('#shul .tp[data-g=girl]',state='attached');pg.wait_for_timeout(300);sh('swing')
        tp=lambda g:pg.evaluate(f"document.querySelector('#shul .tp[data-g={g}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))")
        pg.wait_for_function("()=>!document.querySelector('#gsw').dataset.near");tp('girl');ok('I wait' in cap(),'too early: '+cap())
        for i in range(5):pg.wait_for_function("()=>document.querySelector('#gsw').dataset.near");tp('girl');pg.wait_for_timeout(150) if i!=3 else sh('pushed');pg.wait_for_function("()=>!document.querySelector('#gsw')||!document.querySelector('#gsw').dataset.near")
        till('by itself');sh('fell');T.tap('ball');ok('paved floor' in cap(),'fallen: '+cap());pg.click('[data-hb]');pg.wait_for_selector('#shul .tp[data-g=foot]',state='attached');pg.wait_for_timeout(700);sh('pond');T.tap('foot');ok('Football' in cap(),'football: '+cap());red('football');sh('football');pg.wait_for_selector('#panel [data-v=ok]');pg.click('#panel [data-v=ok]');till('fetch the ball')
        T.tap('run');pg.wait_for_selector('#shul .tp[data-g=kd3][data-near]',state='attached');sh('catch')
        for g in('kd2','kd3','kd0'):
            pg.wait_for_selector(f'#shul .tp[data-g={g}][data-near="1"]',state='attached',timeout=25000);tp(g);pg.wait_for_timeout(200);sh('caught')
        till('Would you like');sh('park_offer');pg.click(f"[data-v=yes]");pg.wait_for_timeout(400)
        for g in('kd0','kd2','kd3'):T.tap(g)
        sh('park_learnt');pg.wait_for_selector('#shul .tp[data-g=run]',state='attached',timeout=9000);pg.click('[data-hb]');pg.wait_for_selector('#panel .pins');pg.wait_for_timeout(900);sh('park_last')
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        q=a.split(',');E+=run(b,q[0],int(q[1]),int(q[2]),q[3] if len(q)>3 else '')
    b.close();print('ERRORS',E)
