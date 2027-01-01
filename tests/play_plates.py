import sys,os
from playwright.sync_api import sync_playwright
from taps import make
# plays pizza, a cone and a cake: python3 tests/play_plates.py m,390,780 w,320,568
# Mistakes first. Daniel has the crisp cone and one slice of cake; Rachel has the plain wafer and cake for supper. Prints ERRORS [] if all is well
def play(b,who,W,H,E):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True,is_mobile=True);pg.set_default_timeout(20000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];m=who=='m'
    cap=lambda:pg.inner_text('#cap')
    def sh(k):pg.wait_for_timeout(330);n[0]+=1;pg.screenshot(path=f'tp_{who}{W}_{n[0]:02d}_{k}.png')
    def has(t,red=None):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=8000)
        except Exception:E.append(f'wanted "{t}": {cap()}')
        if red is not None and pg.evaluate("document.querySelector('#cap').classList.contains('no')")!=red:E.append(f'red outline: {cap()}')
    T=make(pg,E,sh);tap=lambda *g:[T.tap(k) for k in g]
    def page(t):has(t);pg.wait_for_timeout(200);pg.click('#panel [data-nx]')
    def drag(k,p):
        tap(k);a=pg.evaluate("k=>{const r=[...document.querySelector(`#shul .hnd[data-g=${k}]`).querySelectorAll('rect')].pop().getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",k);z=pg.evaluate("k=>{const r=document.querySelector(`#shul .tp:not(.hnd)[data-g=${k}]`).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",p)
        pg.mouse.move(*a);pg.mouse.down();pg.mouse.move((a[0]+z[0])/2,(a[1]+z[1])/2,steps=4);pg.mouse.move(*z,steps=4);pg.mouse.up();pg.wait_for_timeout(300)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);pg.evaluate(f"openYear('{who}','plates')")
    # the book, and the pizza
    T.tap('pizza','lunch');has('First I look');tap('book');sh('book1');page('even one slice is bread');sh('book2');page('like bread');sh('book3');page('Shehakol on the ice cream')
    tap('pizza');has('one slice');sh('open');tap('pizza');has('in a hurry',False);sh('slice');tap('slice');has('Even one slice is bread',True);sh('slice_no');tap('natla');T.wash();tap('slice');T.say('Hamotzi');tap('slice');sh('bitten');tap('slice','slice');T.say('Birkat')
    # the cone
    T.tap('like' if m else 'hold','cones');drag('scoop','cone') if 0 else None
    for i in(1,2):tap('scoop');sh(f'scoop{i}');tap('scoop')
    pg.wait_for_selector('#shul .hnd[data-g=ice]',state='attached');sh('cone')
    if m:tap('cone');T.say('Mezonot');tap('ice');T.say('Shehakol');sh('both');tap('cone','ice','cone')
    else:tap('cone');has('only holds the ice cream',True);sh('cone_no');tap('ice');T.say('Shehakol');tap('cone');sh('both');tap('ice','cone','cone')
    T.say('Nefashot')
    # the cake
    T.tap('fork','cake');has('First I take');tap('cake');has('One slice');sh('one');tap('natla');has('isn’t a meal',True);tap('cake','cake');sh('three');tap('fork');has('more than a snack',True);tap('natla');has('more than a snack',True);sh('cake_no')
    if m:tap('mine','mine');has('One slice',False);tap('fork');T.say('Mezonot');sh('eat_slice');tap('mine');T.say('Al Hamichyah')
    else:tap('cake');has('my supper');sh('supper');tap('fork');has('whole supper',True);tap('natla');T.wash();tap('mine');T.say('Hamotzi');sh('eat_supper');tap('mine','mine','mine','mine');T.say('Birkat')
    pg.wait_for_selector('#panel [data-b]');has('its own Mezonot' if m else 'Shehakol covered it');sh('end');pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',')
        try:play(b,who,int(W),int(H),E)
        except Exception as e:pg=b.contexts[-1].pages[-1];pg.screenshot(path=f'tp_{who}{W}_stopped.png');E.append(f'stopped: {str(e)[:300]} | {pg.inner_text("#cap")} | {pg.inner_text("#panel")[:160]}')
    b.close();print('ERRORS',E)
