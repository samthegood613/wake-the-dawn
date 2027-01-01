"""Shared: Daniel's tefillin, on and off, by hand. put_on(pg,E,sh,first=1,careless=0,drag=1) and take_off(pg,E,sh,careless=0).
first: the book comes first. careless: every wrong thing there is. drag: the strap follows the finger; without it, each turn is one tap on the white dot."""
from taps import make
def _kit(pg,E,sh):
    T=make(pg,E,lambda k:None);cap=lambda:pg.inner_text('#cap')
    def has(t,w):
        if t not in cap():E.append(f'{w}: {cap()}')
        if w!='ok' and not pg.evaluate("document.querySelector('#cap').classList.contains('no')"):E.append(f'{w}: no red outline')
    def dot(k):r=pg.locator(f'#shul .tp[data-g="{k}"] circle').last.bounding_box();return r['x']+r['width']/2,r['y']+r['height']/2
    def ring():r=pg.locator('#shul #tf1 circle').bounding_box();return r['x']+r['width']/2,r['y']+r['height']/2
    def to(k,up=1,n=9):
        """the finger takes the end of the strap to a place, along the strap's own path if it's the right one"""
        pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached');pg.wait_for_timeout(60);a=ring();b=dot(k)
        pg.mouse.move(*a);pg.mouse.down()
        for i in range(1,n+1):u=i/n;pg.mouse.move(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u)
        if up:pg.mouse.up()
        pg.wait_for_timeout(90)
    def drop(k,p):
        pg.wait_for_selector(f'#shul .hnd[data-g="{k}"]');pg.wait_for_timeout(200);r=pg.locator(f'#shul .hnd[data-g="{k}"] rect').last.bounding_box();x,y=r['x']+r['width']/2,r['y']+r['height']/2;T.tap(k)
        b=pg.locator(f'#shul .tp[data-g="{p}"] rect').last.bounding_box()
        if min(b['width'],b['height'])<30:E.append(f'{p} is small {b}')
        pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+b['x'])/2,(y+b['y'])/2,steps=4);pg.mouse.move(b['x']+b['width']/2,b['y']+b['height']/2,steps=5);pg.mouse.up();pg.wait_for_timeout(260)
    def bar():pg.wait_for_selector('#panel [data-hb]');pg.click('#panel [data-hb]');pg.wait_for_selector('#panel .lines')
    def said(w):
        if w not in pg.inner_text('#panel'):E.append(f'wanted {w}: '+pg.inner_text('#panel')[:60])
        T.say(w,w.split()[0])
    return T,cap,has,to,drop,bar,said
def put_on(pg,E,sh=lambda k:None,first=1,careless=0,drag=1,book=0):
    T,cap,has,to,drop,bar,said=_kit(pg,E,sh);go=(lambda k:to(k)) if drag else (lambda k:T.tap(k));V=lambda k:(pg.wait_for_selector(f'#panel [data-v={k}]'),pg.click(f'#panel [data-v={k}]'),pg.wait_for_timeout(300))
    if first:pg.wait_for_selector('#shul .tp[data-g=ezra]',state='attached');pg.wait_for_timeout(900);sh('ezra');T.tap('ezra');pg.wait_for_timeout(300);sh('ezra2');V('ok')
    pg.wait_for_selector('#shul .hnd[data-g=bag]');pg.wait_for_timeout(300);sh('bag');T.tap('bag')
    if first:
        pg.wait_for_timeout(300);sh('bag_open');T.tap('book')
        for i in range(7):pg.wait_for_timeout(250);sh(f'book{i+1}');T.tap('page')
    pg.wait_for_selector('#shul .hnd[data-g=arm]');pg.wait_for_timeout(300);sh('which')
    if book:pg.click('#tfbk');pg.wait_for_selector('#tfbo');pg.wait_for_timeout(200);sh('peek');pg.click('#tfbo .btn')
    if careless:T.tap('head');has('arm comes first','head first')
    T.tap('arm')
    if first:
        pg.wait_for_timeout(600);sh('whicharm')
        if careless:T.tap('right');has('weaker','right arm')
        T.tap('left')
    pg.wait_for_selector('#shul .hnd[data-g=box]');pg.wait_for_timeout(250);sh('box')
    if careless:
        for p,t in(('out','towards my heart'),('sleeve','on my skin'),('low','too low')):drop('box',p);has(t,p)
        T.tap('box');sh('places');T.tap('box')
    drop('box','heart');pg.wait_for_selector('#panel [data-hb]');pg.wait_for_timeout(200);sh('loose')
    if careless:go('pull');has('bracha comes first','pulled before the bracha')
    for _ in range(40):
        if pg.query_selector('#panel [data-hb]') and 'still loose' in cap():break
        pg.wait_for_timeout(150)
    bar();sh('bracha1');said('Lehaniach');pg.wait_for_timeout(250);go('pull');pg.wait_for_timeout(300);sh('over')
    if careless:go('out');has('away from me','outwards')
    go('strap')
    if first:
        if careless:pg.wait_for_timeout(200);go('strap');go('strap');T.tap('palm');has('two so far','palm too early')
        left=5 if careless else 7
        for i in range(left):
            pg.wait_for_timeout(120);go('strap')
            if i==2:sh('winding')
        pg.wait_for_timeout(400)
        if 'Seven' not in cap():E.append('after seven: '+cap())
        sh('seven')
        if careless:T.tap('eight');has('would be eight','eight times')
        for i in range(3):pg.wait_for_timeout(150);go('strap')
    pg.wait_for_selector('#panel [data-v=talk]');pg.wait_for_timeout(300);sh('quiet')
    if careless:V('talk');has('don’t speak','talking')
    V('quiet');pg.wait_for_selector('#shul .hnd[data-g=box]');pg.wait_for_timeout(250);sh('head')
    if careless:
        for p,t in(('brow','too low'),('back','too far back')):drop('box',p);has(t,p)
    drop('box','hair');pg.wait_for_selector('#panel [data-hb]');pg.wait_for_timeout(200);sh('head_loose')
    if careless:
        go('knot');has('bracha comes first','tightened before the bracha');pg.wait_for_function("document.querySelector('#cap').innerText.includes('loose round my head')")
    bar();sh('bracha2');said('Al Mitzvat');pg.wait_for_timeout(300);sh('knot')
    if careless:go('high');has('too high','high knot');T.tap('neck');has('my neck.','knot on my neck')
    go('knot');pg.wait_for_selector('#panel [data-v=ok]');pg.wait_for_timeout(200);sh('head_on');V('ok');said('Baruch Shem');pg.wait_for_timeout(300);sh('hand0')
    for i in range(6):
        if i==1:
            sh('which_finger')
            if careless:T.tap('index');has('middle finger','index finger');T.tap('little');has('middle finger','little finger')
        if i in(2,3,4):sh(f'verse{i}')
        go('strap');pg.wait_for_timeout(150)
    pg.wait_for_selector('#panel [data-v=ok]');pg.wait_for_timeout(200);sh('hand');V('ok')
    if pg.query_selector('#tfbk'):E.append('the book is still there')
def take_off(pg,E,sh=lambda k:None,careless=0,drag=1):
    T,cap,has,to,drop,bar,said=_kit(pg,E,sh);go=(lambda k:to(k)) if drag else (lambda k:T.tap(k))
    pg.wait_for_selector('#shul .tp[data-g=hand]',state='attached');pg.wait_for_timeout(400);sh('off')
    if careless:T.tap('head');has('last thing I put on','head off first')
    T.tap('hand');pg.wait_for_timeout(300);sh('off_hand');go('pull');pg.wait_for_selector('#shul .tp[data-g=head]',state='attached')
    if careless:T.tap('arm');has('comes off last','arm before head')
    T.tap('head');pg.wait_for_selector('#shul .tp[data-g=pull]',state='attached');pg.wait_for_timeout(300);sh('off_arm');go('pull');pg.wait_for_selector('#shul .hnd[data-g=head]');sh('away')
    T.tap('head');T.tap('arm');pg.wait_for_timeout(300)
