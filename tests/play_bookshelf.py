import sys,os,json
from playwright.sync_api import sync_playwright
# opens every book, then checks that learning opens things up: the two foods, and what the character says later. python3 tests/play_bookshelf.py m,390,780 w,360,640
def run(p,who,W,H):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(10000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(330);pg.wait_for_function("()=>document.querySelector('#panel').getAnimations().every(a=>a.playState==='finished')");pg.screenshot(path=f's_{who}{W}_{n[0]:02d}_{k}.png');o=pg.evaluate("()=>{const p=document.querySelector('#panel'),r=p.getBoundingClientRect();return[r.top,r.bottom,innerHeight,p.scrollHeight-p.clientHeight]}")
        if o[1]>o[2]-76 or o[0]<4 or o[3]>2:E.append(k+' does not fit '+str(o))
    def begin(day,x=1740,more=''):
        pg.evaluate("s=>localStorage.setItem('dawn_save5',s)",pg.evaluate("([w,d,x])=>JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{friend:1}%s},x,pose:'up',log:{},help:[],got:[],L:1,t:480})"%more,[who,day,x]));pg.reload();pg.wait_for_timeout(800);pg.click('#who [data-go]');pg.wait_for_timeout(500)
    tap=lambda h:pg.locator(f'.hs[data-h={h}]').dispatch_event('click')
    # what I do with my hands on the last page: a tap, a wrong tap with its reason (!), or dragged to a place (>x,y in the picture, 600 by 320)
    DO={'mez':['scroll','scroll>430,250','case=left!right as I walk in','case=low!Higher','case=top','slant'],'kel':['mug!China','bowl!label','label','bowl>300,255','pot'],'order':['yoghurt!comes first','rusk>300,255','apple','banana','yoghurt'],
        'rav':['w0>400,190','w1','w2'],'say':['towel!walk away','m0>450,210','m0','m0','m0','m0'],'bless':['bent!bread comes','bread','bread','bent'],'road':['b5!older','b0','b1','b2','b3','b4','b5'],'thanks':['phone!wait','clock','card']}
    def hands(name):
        for a in DO[{'sacks':'thanks','mb':'order'}.get(name,name)]:
            a,_,why=a.partition('!');a,_,to=a.partition('>');a,_,at=a.partition('=');q=f'#panel [data-t1={a}]';r=pg.locator(q).bounding_box()
            if min(r['width'],r['height'])<30:E.append(f'{name}: {a} too small {r}')
            x,y=r['x']+r['width']/2,r['y']+r['height']/2
            if to:
                X,Y=map(int,to.split(','));t=pg.evaluate("([x,y])=>{const m=document.querySelector('#panel .bdh svg').getScreenCTM();return[m.a*x+m.e,m.d*y+m.f]}",[X,Y]);pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x+14,y+4);pg.mouse.move(*t,steps=5);pg.mouse.up()
            else:pg.mouse.click(x,y)
            if at:pg.wait_for_timeout(80);r=pg.locator(f'#panel [data-p1={at}]').bounding_box();pg.mouse.click(r['x']+r['width']/2,r['y']+r['height']/2)
            pg.wait_for_timeout(120);w=pg.inner_text('#panel .bdw')
            if why and (why not in w or not pg.query_selector('#panel .bdw.no')):E.append(f'{name}: no reason for {a}: {w}')
            if not why and pg.query_selector('#panel .bdw.no'):E.append(f'{name}: {a} was refused: {w}')
        if pg.query_selector('#panel [data-t1]'):E.append(name+' is not finished')
    def book(name):
        pg.wait_for_selector('#panel .page');i=0
        while pg.query_selector('#panel .page'):
            i+=1;sh(f'{name}{i}')
            if pg.query_selector('#panel .bdh'):hands(name);sh(f'{name}_done')
            pg.click('#panel [data-n]');pg.wait_for_timeout(200)
    got=lambda:pg.evaluate("w=>JSON.parse(localStorage.getItem('dawn_learnt_'+w)||'[]')",who)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();begin(2)
    # wanting to have two foods sends the character to the shelf, and back again
    # I take an apple and yoghurt out of the fridge together
    def two():
        tap('fridge')
        for g in('f_apples','f_yog'):pg.wait_for_selector(f'#shul .tp[data-g={g}]',state='attached',timeout=15000);pg.wait_for_timeout(400);pg.locator(f'#shul .tp[data-g={g}]').dispatch_event('click')
    begin(2,3300);two();pg.wait_for_selector('#panel [data-a]');sh('first');pg.click('#panel [data-b]');pg.wait_for_timeout(300)
    if got():E.append('learnt without reading')
    two();pg.wait_for_selector('#panel [data-a]');pg.click('#panel [data-a]');book('order');sh('know');pg.click('#panel [data-a]');pg.wait_for_selector('#shul .tp[data-g=apple]',state='attached',timeout=15000);pg.wait_for_selector('#shul .tp[data-g=yoghurt]',state='attached');pg.wait_for_timeout(500);pg.screenshot(path=f's_{who}{W}_two.png')# both stand on my table, and there is no panel to measure
    if got()!=['order']:E.append('order not learnt '+str(got()))
    # every book, from the shelf
    begin(2);tap('shelf');pg.wait_for_selector('#panel .case');sh('shelf')
    for bk,ts in(('chumash',['bless','road','kinds']),('avot',['rav','say']),('sa',['mez','kel','desk']),('mb',[None]),('cc',['work','careful']),('sacks',[None])):
        for t in ts:
            if not pg.query_selector('#panel .case'):tap('shelf');pg.wait_for_selector('#panel .case')
            pg.click(f'#panel [data-k={bk}]')
            if t:pg.wait_for_selector(f'#panel [data-t={t}]');sh('in_'+bk) if t==ts[0] else None;pg.click(f'#panel [data-t={t}]')
            if bk=='chumash':pass
            book(t or bk)
            if pg.query_selector('#panel [data-b]'):pg.click('#panel [data-b]')
            pg.wait_for_timeout(300);print('  ',bk,t,'|',pg.inner_text('#cap').replace('\n',' | '))
    if len(got())!=12:E.append('twelve things to learn, got '+str(got()))
    # a ribbon keeps my place, and the book goes back to the shelf
    if not pg.query_selector('#panel .case'):tap('shelf');pg.wait_for_selector('#panel .case')
    pg.click('#panel [data-k=mb]');pg.wait_for_selector('#panel .page');pg.click('#panel [data-n]');pg.wait_for_timeout(200);t=pg.inner_text('#panel .page');pg.click('#panel [data-cl]');pg.wait_for_selector('#panel .rib');sh('ribbon')
    pg.click('#panel [data-k=mb]');pg.wait_for_selector('#panel .page')
    if pg.inner_text('#panel .page')!=t:E.append('the ribbon lost my place')
    pg.click('#panel [data-cl]');pg.wait_for_selector('#panel .case')
    if pg.evaluate("()=>[...document.querySelectorAll('.case .sf button')].some(b=>{const q=getComputedStyle(b,'::after');return parseFloat(q.width)<44||parseFloat(q.height)<44})"):E.append('a book is too small to tap')
    pg.click('#panel [data-cl]');pg.wait_for_timeout(300)
    if pg.query_selector('#panel .case'):E.append('the shelf does not close')
    # what I learnt comes back later
    begin(2,2200);tap('door');pg.wait_for_selector('#panel [data-ph]');pg.click('#panel [data-ph]');pg.wait_for_selector('#panel [data-ms]');pg.wait_for_timeout(300);pg.click('#panel [data-ms]');pg.click('#panel [data-c=gossip]');pg.wait_for_selector('#why');t=pg.inner_text('#why');print('  ',t);sh('later')
    if 'favourably' not in t:E.append('the friend message forgets what I learnt')
    pg.reload();pg.wait_for_timeout(500)
    if len(got())!=12:E.append('forgotten after a reload')
    print(f's_{who}{W}','ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(p,w,int(W),int(H))
