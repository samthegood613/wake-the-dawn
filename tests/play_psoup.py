import sys,os
from playwright.sync_api import sync_playwright
from taps import make
# plays soup with Pieter: python3 tests/play_psoup.py m,390,780 w,320,568
# Mistakes first. Daniel lights the flame and Pieter puts the pot on; Rachel puts the pot on and then lights, and Pieter stirs. Prints ERRORS [] if all is well
def play(b,who,W,H,E):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True,is_mobile=True);pg.set_default_timeout(20000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];m=who=='m'
    cap=lambda:pg.inner_text('#cap')
    def sh(k):pg.wait_for_timeout(330);n[0]+=1;pg.screenshot(path=f'tq_{who}{W}_{n[0]:02d}_{k}.png')
    def has(t,red=None):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=8000)
        except Exception:E.append(f'wanted "{t}": {cap()}')
        if red is not None and pg.evaluate("document.querySelector('#cap').classList.contains('no')")!=red:E.append(f'red outline: {cap()}')
    T=make(pg,E,sh);tap=lambda *g:[T.tap(k) for k in g]
    def page(t):has(t);pg.wait_for_timeout(200);pg.click('#panel [data-nx]')
    mid=lambda q:pg.evaluate("q=>{const e=document.querySelector(q),r=[...e.querySelectorAll('rect')].pop().getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q)
    def drag(k,p,at=''):# at: a thing that is where the place will be. Without it, the place shows after one tap
        pg.wait_for_selector(f'#shul .hnd[data-g={k}]',state='attached');pg.wait_for_timeout(900)
        if not at:tap(k)
        a=mid(f'#shul .hnd[data-g={k}]');z=mid(f'#shul .hnd[data-g={at}]') if at else mid(f'#shul .tp:not(.hnd)[data-g={p}]')
        pg.mouse.move(*a);pg.mouse.down();pg.mouse.move((a[0]+z[0])/2,(a[1]+z[1])/2,steps=4);pg.mouse.move(*z,steps=4);pg.mouse.up();pg.wait_for_timeout(300)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);pg.evaluate(f"openYear('{who}','psoup')")
    # Pieter, and the book
    T.tap('piet','kitchen');has('ouma’s recipe');tap('book');sh('book1');page('one of the steps is mine');sh('book2');page('lighting the flame is enough')
    # the soup
    T.tap('pot','fill');has('First the soup');drag('chicken','pot','pot');tap('piet');has('Pieter puts in the carrots');sh('filling');tap('lentils');has('Now the flame')
    tap('piet');has('Shall I light it',False);sh('offer')
    if m:tap('knob');has('Now anybody can cook');sh('lit');tap('piet');has('Pieter puts the pot on')
    else:tap('pot');has('still off');sh('on_ring');tap('knob')
    has('Somebody stirs');sh('stir');tap('spoon' if m else 'piet');has('I stir' if m else 'Pieter stirs');sh('stirring')
    has('flame is out',False);sh('wind');tap('piet');has('still needs my part',True);sh('wind_no');tap('knob');has('mine again',False);has('It’s ready');sh('ready')
    # two homes
    T.tap('bowl','two');tap('tub');sh('tub')
    tap('tub');has('It smells just right');sh('thanks');pg.click('#panel [data-hb]')
    # supper
    T.tap('bread','supper');has('before Hamotzi',True);tap('soup');has('before it I wash',True);tap('natla');T.wash();tap('soup');has('First Hamotzi',True);tap('bread');T.say('Hamotzi');tap('bread');sh('sliced');tap('slice','slice','soup','slice','slice');has('don’t have to finish',False);sh('enough');pg.click('#panel [data-hb]');T.say('Birkat')
    # what is left
    T.tap('book','left');sh('book3');page('I wrap it first')
    def put(k,p):tap(k);tap(p)
    pg.wait_for_selector('#shul .hnd[data-g=crust]',state='attached');sh('clear');put('crust','bin');has('I wrap bread before',True);sh('crust_no');put('crust','tin');has('spoil the good bread',True);put('loaf','bin');has('I can still eat this',True);put('crumbs','floor');has('People would walk',True);sh('floor_no')
    tap('loaf');sh('places');tap('tin');put('crust','foil');has('Wrapped',False);sh('wrapped');drag('crust','bin');put('slice','tin');pg.wait_for_timeout(600);put('crumbs','bin');sh('done');pg.click('#panel [data-hb]')
    pg.wait_for_selector('#panel [data-b]');has('Pieter put the pot on' if m else 'I put the pot on too');sh('end');pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',')
        try:play(b,who,int(W),int(H),E)
        except Exception as e:pg=b.contexts[-1].pages[-1];pg.screenshot(path=f'tq_{who}{W}_stopped.png');E.append(f'stopped: {str(e)[:300]} | {pg.inner_text("#cap")} | {pg.inner_text("#panel")[:160]}')
    b.close();print('ERRORS',E)
