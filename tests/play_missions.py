import sys
from door_map import door_map,go,AT,END
from playwright.sync_api import sync_playwright
def run(p,who,W,H,day):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H});pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+__import__('os').path.abspath('index.html')+'');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600)
    pg.evaluate("""([w,d])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{}},x:425,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day]);pg.reload();pg.wait_for_timeout(900)
    t=f'n_{who}{W}_{day}';n=[0]
    def sh(k):
        n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>{const sc=e=>{for(let q=e.parentElement;q;q=q.parentElement)if(/auto|scroll/.test(getComputedStyle(q).overflowY)&&q.scrollHeight>q.clientHeight+2)return 1;return 0},/* a list that scrolls may go on below */r=[...document.querySelectorAll('#panel button')].filter(e=>!sc(e)).map(e=>e.getBoundingClientRect().bottom),c=document.querySelector('#cap').getBoundingClientRect(),p=document.querySelector('#panel').getBoundingClientRect();return [Math.max(0,...r),c.bottom,p.top,innerHeight]}")
        if o[0]>o[3]-76:E.append(k+' low '+str(o))
    def v(k):
        # the nail is a thing in the picture, and it has the same name as a button to go on
        pg.wait_for_selector(f'#panel [data-v="{k}"],#shul .tp[data-g="{k}"]',state='attached');b=pg.query_selector(f'#panel [data-v="{k}"]')
        b.click() if b else pg.eval_on_selector(f'#shul .tp[data-g="{k}"]','e=>e.dispatchEvent(new MouseEvent("click"))')
        pg.wait_for_timeout(350)
    g=lambda k:(pg.eval_on_selector(f'#shul [data-g="{k}"]','e=>e.dispatchEvent(new MouseEvent("click"))'),pg.wait_for_timeout(350))
    C=lambda:print('  ',pg.inner_text('#cap').replace(chr(10),' | '))
    def RD():
        while pg.query_selector('#panel .lines'):(pg.query_selector('#panel [data-all]') or pg.query_selector('#panel [data-n]')).click();pg.wait_for_timeout(80)
        pg.wait_for_timeout(300)
    def learn(k):
        # the first time, the character looks it up on the bookshelf before going
        pg.wait_for_selector('#panel [data-a]');sh('first_'+k);pg.click('#panel [data-a]');pg.wait_for_selector('#panel .page',timeout=20000)
        while pg.query_selector('#panel .page'):pg.wait_for_timeout(200);sh('book_'+k);pg.click('#panel [data-n]');pg.wait_for_timeout(200)
        sh('know_'+k);pg.click('#panel [data-a]')
    pg.click('#who [data-go]');pg.wait_for_timeout(700)
    def goto(s):
        pg.wait_for_selector('#shul [data-g=to]',timeout=20000);pg.wait_for_timeout(400);sh('map');g('to');pg.wait_for_timeout(1900);sh('drive');pg.wait_for_selector('#panel [data-v],#panel [data-hb]',timeout=9000);pg.wait_for_timeout(300)
    pg.locator('.hs[data-h=phone],#phb:visible').first.dispatch_event('click');pg.wait_for_selector('#panel [data-ms]');pg.click('#panel [data-ms]');pg.click('#panel [data-c=friend]');sh('noa');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(1700);sh('noa2')
    pg.click('#panel [data-hm]');pg.click('#panel [data-td]');sh('todo');pg.click('#panel [data-ms2=mez]');learn('mez')
    goto('mez');sh('hello');C();v('ok');sh('inside');g('print');C();g('scroll');pg.wait_for_timeout(600);sh('roll');pg.wait_for_selector('#shul [data-g=l]',timeout=9000);pg.wait_for_timeout(600);sh('side');g('l');C();sh('left');g('r');sh('high');g('a');C();g('b');g('fix');C();g('turn');sh('lean22');g('fix');C();g('turn');sh('lean');g('fix');sh('ask');v('ok');sh('likboa');RD();sh('ham')
    for i in range(4):v('ok');pg.wait_for_timeout(300);sh('nail') if i in(1,2) else None
    sh('up');v('ok');pg.wait_for_selector('#shul [data-g=r]');pg.wait_for_timeout(600);sh('bed');g('l');C();g('w');C();g('r');[(v('ok'),pg.wait_for_timeout(700)) for _ in range(2)];v('ok');pg.wait_for_timeout(600);g('r');[(v('ok'),pg.wait_for_timeout(700)) for _ in range(2)];v('ok');sh('up2');v('ok');v('n');v('ok');sh('arch');v('y');C();v('q');pg.wait_for_selector('#panel [data-sd]');sh('arch2');pg.click('#panel [data-sd]');pg.wait_for_selector('#panel [data-pd]',timeout=9000);sh('arch3');pg.click('#panel [data-pd]');pg.wait_for_selector('#shul #ppl image');sh('rabbi');v('ok');g('t');C();g('l');g('r');sh('posts');g('l');sh('lintel_no');g('t');sh('lintel');v('ok');sh('size');v('n');C();v('y');v('y');C();v('n');sh('ruling');v('ok');g('lounge');C();g('hall');g('l');C();g('r');pg.wait_for_timeout(700);sh('hammer');v('ok');pg.wait_for_timeout(600);v('ok');pg.wait_for_timeout(600);sh('look_for');assert pg.locator('#shul #mz image').count()==1;v('ok');pg.wait_for_timeout(600);sh('bye');C();v('ok');pg.wait_for_timeout(1500);sh('home');C()
    if day==2:
        door_map(pg);sh('next');go(pg,'shul');learn('kel');pg.wait_for_timeout(300);sh('pack');pg.click('#panel [data-k=mug]');pg.click('#panel [data-ok]');print('  ',pg.inner_text('#wt'));pg.click('#panel [data-k=mug]');pg.click('#panel [data-k=bowl]');pg.click('#panel [data-ok]');print('  ',pg.inner_text('#wt'));pg.click('#panel [data-k=pot]');sh('pack2');pg.click('#panel [data-ok]')
        goto('kel');sh('mik');C();pg.click('#panel [data-hb]');C();g('bowl');C();g('pot');sh('clean');g('pot');C();pg.click('#panel [data-hb]');sh('ending');v('keli');C();sh('keli');v('kelim');sh('tev');RD();sh('ready');g('bowl');pg.wait_for_selector('#shul [data-g=in]');sh('hold');g('in');pg.wait_for_timeout(1500);sh('under');pg.wait_for_selector('#shul .hnd[data-g=pot]');g('pot');pg.wait_for_selector('#shul [data-g=in]');sh('potabove');C();g('in');pg.wait_for_timeout(1500);sh('potunder');C();pg.wait_for_timeout(2500);sh('lidunder');C();pg.wait_for_function("document.querySelector('#cap').innerText.includes('everything')");pg.wait_for_timeout(500);sh('dry');g('bowl');g('pot');pg.wait_for_selector('#panel [data-hb]');sh('done');pg.click('#panel [data-hb]');pg.wait_for_timeout(1500);C()
        pg.locator('.hs[data-h=x_kit]').dispatch_event('click');pg.wait_for_timeout(5000);sh('kit')
    pg.locator('.hs[data-h=x_living2]').dispatch_event('click') if pg.query_selector('.hs[data-h=x_living2]') else None;pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(2500);door_map(pg);pg.click(END);pg.wait_for_selector('#panel [data-g]');print(pg.inner_text('#panel'));sh('review');print(t,'ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H,d=a.split(',');run(p,w,int(W),int(H),int(d))
