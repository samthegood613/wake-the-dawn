import sys,os
from playwright.sync_api import sync_playwright
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from taps import make
# plays the Torah school: python3 tests/play_school.py m,390,780 w,320,568
# Daniel has given much, and has learnt everything, so he puts up the mezuzah and teaches every lesson, each after a mistake. Rachel has learnt nothing yet, and reads a page with the class first. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    if who=='m':pg.add_init_script('window.honour=()=>true') # until payday.js is in the game, this says that he gave
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");who=='m' and pg.evaluate("localStorage.setItem('dawn_played_m','[\"mon\",\"u_food\",\"u_noa\",\"shday\",\"seder\",\"rosh\",\"suk\",\"chan\",\"purim\"]');localStorage.setItem('dawn_learnt_m','[\"eruv\"]');localStorage.setItem('dawn_gave_m','{\"1\":{\"school\":1}}')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'school_{who}{W}_{n[0]:02d}_{k}.png')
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
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=school]')
    till('A letter has come');T.tap('letter');till('teach them something');T.go();till('Look into any room');sh('hall')
    T.tap('abc');till('The smallest class');[T.tap(f'l{i}') for i in(0,1,5)];sh('abc');pg.click('#panel [data-hb]');till('close the door')
    T.tap('sing');till('Three cards have fallen');no('comes next','c5');sh('sing');[T.tap(f'c{i}') for i in(3,4,5)];till('close the door')
    T.tap('two');till('acting out a Mishnah');sh('two');no('First each of them','tallit');T.tap('a');T.tap('b');T.tap('tallit');sh('half');till('all three rooms');T.tap('teacher')
    if who=='m':
        till('Will you put up its mezuzah');sh('honour');say('yes');till('Where does it go');no('On the right','mz','left');no('Higher','mz','low');put('mz','top');till('First the bracha');sh('mezuzah');T.go();T.say('Kevi');till('two nails');T.tap('ham');T.tap('ham')
    else:till('puts up its mezuzah');sh('mezuzah');T.go()
    till('What would you like to teach')
    if who=='w':sh('book');T.tap('book');till('Washing in the morning');sh('page');pg.click('#panel [data-nx]')
    todo=dict(wash=[('L','right hand comes first'),'cup>R',('cup>R','take turns'),'cup>L','cup>R','cup>L','cup>R','cup>L'],food=[('banana>mez','stem'),'banana>haad','rusk>mez','apple>haetz','juice>sheh'],
     shema=[('w5','read from the right'),'w0','w1','w2','w3','w4','w5',('hL','My right hand'),'hR'],mez=[('mz>left','on the right'),('mz>very','Lower'),'mz>top','lean'],havd=[('fire','Wine comes first'),'wine',('plain','one wick'),'spice','fire','wine'],
     plate=[('egg','festival'),'charoset','zeroa','egg','chaz','karpas'],shofar=[('t3','one long'),'t1','b','t3','t2'],lulav=[('lul>left','right hand'),'lul>right',('et>right','left hand'),'et>left','et'],sukkah=[('b','come off'),'roof',('roof','walls first'),'b','l','r','roof'],
     drei=[('gimel>half','takes it all'),'shin>one','nun>none','hei>half','gimel>all'],manot=[('apple','scarf comes out'),'scarf',('spud','cook'),'rusk',('rusk2','same food'),'apple'],eruv=[('a>low','over the top'),'a>top','b>top'])
    if who=='w':todo={'wash':todo['wash']}
    else:till('What would you like');sh('table')
    for i,(k,steps) in enumerate(todo.items()):
        pg.wait_for_timeout(300)
        if k!='wash' or 1:T.tap(k)
        pg.wait_for_function("()=>document.querySelector('#fade').style.opacity!=='1'&&document.querySelector('#cap').innerText.includes('put')||document.querySelector('#cap').innerText.length>30");pg.wait_for_timeout(700);sh(k)
        for st in steps:
            if isinstance(st,tuple):
                a,t=st;a='cup>L' if a=='L' else a;no(t,*a.split('>'))
            else:put(*st.split('>')) if '>' in st else T.tap(st)
            pg.wait_for_timeout(120)
        pg.wait_for_selector('#panel [data-v=look]');ok(not red(),k+' ends red');sh(k+'_q')
        if i%3==0:say('look');T.tap('book');pg.wait_for_selector('#panel .pg7');sh(k+'_p');pg.click('#panel [data-nx]')
        elif i%3==1:say('b');T.go()
        else:say('a')
        pg.wait_for_timeout(700)
    T.say('Torah tziva');till('I drew you');sh('drawing');T.tap('draw');till('Where shall I put it');sh('home');put('draw','fridge');sh('fridge');pg.wait_for_selector('#panel [data-b]');sh('end')
    ok('picture' in pan(),pan());ok(pg.evaluate(f"localStorage.dawn_schoolpic_{who}")==('"wash"' if who=='w' else '"eruv"'),'no drawing kept');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:who,W,H=a.split(',')[:3];E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
