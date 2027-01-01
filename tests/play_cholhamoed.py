"""Chol Hamoed, a wrong choice first at every step: python3 tests/play_cholhamoed.py m,390,780 w,320,568. Prints ERRORS [] if all is well"""
import sys,os
from playwright.sync_api import sync_playwright
def run(b,who,W,H,E):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);n=[0];pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    cap=lambda:pg.inner_text('#cap');ok=lambda x,m:x or E.append(m)
    def fits(k):
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText&&e.height?e.top-c.bottom:9,innerHeight-e.bottom-79,d.scrollHeight-d.clientHeight]}")
        ok(r[0]>-1 and r[1]>-1 and r[2]<3,f'{k} does not fit {r}')
    def sh(k):n[0]+=1;pg.wait_for_timeout(700);pg.screenshot(path=f'ch_{who}{W}_{n[0]:02}_{k}.png');fits(k)
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(200);pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(150)
    def till(t):pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t)
    # a real tap: in the middle of the part I can see, at least 30px on the smallest phone, and 80px clear of the bottom
    def T(k):
        pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached');pg.wait_for_timeout(950);r=pg.evaluate("""k=>{const g=document.querySelector(`#shul .tp[data-g=\"${k}\"]`),r=([...g.children].find(e=>e.tagName==="rect"&&e.getAttribute("fill")==="#0000")||g).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect(),e=document.querySelector('#panel').getBoundingClientRect();return[Math.max(r.left,0),Math.min(r.right,innerWidth),Math.max(r.top,c.bottom),Math.min(r.bottom,e.height?e.top:innerHeight-80)]}""",k)
        ok(r[1]-r[0]>=30 and r[3]-r[2]>=30,f'{k} is too small, or out of reach {[round(x) for x in r]}');x=(r[0]+r[1])/2;y=(r[2]+r[3])/2
        at=pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);return e&&e.closest('.tp')?e.closest('.tp').dataset.g:''}",[x,y]);ok(at==k,f'{k} is covered by {at}');pg.evaluate("k=>{const e=document.querySelector(`#shul .tp[data-g=\"${k}\"]`);e.dispatchEvent(new MouseEvent('click',{bubbles:true}))}",k) if at!=k else pg.mouse.click(x,y)
    red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    def carry(a,z):
        # picked up and dragged to a place; the place's name if it only shows once something is picked up
        if isinstance(z,str):z=pg.evaluate("k=>({tap:[420,120],win:[430,-60],herb:[253,80],lap:[210,580],btn:[560,586]})[k.slice(2)]",z)
        x,y,u,v=pg.evaluate("([k,z])=>{const r=document.querySelector(`#shul .hnd[data-g='${k}'] rect[fill='#0000']`).getBoundingClientRect(),q=new DOMPoint(...z).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[r.left+r.width/2,r.top+r.height/2,q.x,q.y]}",[a,z])
        pg.mouse.move(x,y);pg.mouse.down()
        for i in range(1,9):pg.mouse.move(x+(u-x)*i/8,y+(v-y)*i/8);pg.wait_for_timeout(25)
        pg.mouse.up();pg.wait_for_timeout(400)
    def no(k,t):T(k);till(t);ok(pg.evaluate("document.querySelector('#cap').className.includes('no')||getComputedStyle(document.querySelector('#cap')).borderColor.includes('2')"),k+': no red outline')
    def say():
        pg.wait_for_selector('#panel [data-n]')
        for _ in range(12):
            q=pg.query_selector('#panel [data-n]')
            if not q:return
            q.dispatch_event('click');pg.wait_for_timeout(200)
    def pages(c,k=''):
        for i in range(c):
            pg.wait_for_selector('.pg7');pg.wait_for_timeout(200)
            if k:sh(f'{k}{i+1}')
            pg.click('#panel [data-nx]');pg.wait_for_timeout(200)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.locator('[data-y=chm]').scroll_into_view_if_needed();sh('row');ok(pg.eval_on_selector_all('[data-y]','b=>b.map(q=>q.dataset.y).join()').find('suk,chm,simt')>=0,'not between Sukkot and Simchat Torah');pg.click('[data-y=chm]')
    till('first day of Chol');no('wk','ordinary weekday');no('yt','Yom Tov itself');sh('clothes');T('p' if who=='w' else 'g');till('dressed');no('shelf','one on the table');sh('book');T('book');pages(2,'page')
    if who=='m':till('middle days');v('ok');till('Both are right');sh('tefillin');T('tef');till('without a bracha');sh('no_bracha');v('ok')
    till('standing for the Amidah');sh('amidah');v('ok');till('Where do I add');no('sk','the next one');no('md','comes before');sh('where_in');T('rz');till('three days');no('rc','Rosh Chodesh');no('pes','Pesach');sh('siddur');T('suk');say()
    till('take them off');sh('tefillin_off');v('ok')
    if who=='m':till('lulav and etrog again');sh('lulav');T('lulav');say()
    till('whole of Hallel');sh('hallel');v('ok')
    till('Lunch is');sh('sukkah');T('tab')
    # washing, Hamotzi, Leishev, the food and bentshing
    no('bread','before Hamotzi');sh('table');T('cup')
    for i,h in enumerate('RRLL'):
        if not i:pg.click('#panel [data-h=L]');pg.wait_for_timeout(300)
        c=pg.locator('#panel circle[fill="#ffc75e"]').count();pg.click(f'#panel [data-h={h}]')
        if i<3:pg.wait_for_function("c=>document.querySelectorAll('#panel circle[fill=\"#ffc75e\"]').length>c",arg=c);pg.wait_for_timeout(150)
    pg.wait_for_selector('#panel [data-n]',timeout=30000);say();pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]');till('hold the bread');T('bread');say();till('Leishev');sh('leishev');v('ok');say();till('bread is cut');T('bread');till('covers');sh('eating');T('soup')
    for k in('soup','chick'):
        if pg.query_selector(f'#shul .tp[data-g={k}]'):T(k)
    till('bentshing for Chol');sh('add');v('retzei');till('for Shabbat');v('yaaleh');say()
    till('jobs waiting');sh('learn');T('book');pages(2,'work')
    till('Five jobs');sh('kitchen');T('tap');till('pipe has burst');T('can');T('p_tap');till('something else')
    J=[('tap','key','nt','real loss','turn the water off'),('win','nt','sqg','few weeks','can wait'),('herb','can','nt','dead','Watering is simple'),('lap','nt','pen','losing what','write it after'),('btn','ndl','nt','tailor','ready to wear')]
    for k,good,bad,t,end in J:
        T(k);T(bad);k=='btn' or T('p_'+k);till(t);ok(red(),k+': no red outline');sh(k);carry(good,'p_'+k) if k=='herb' else (T(good),k=='btn' or T('p_'+k))  # with one place left, one tap takes it there
        if k=='btn':
            till('sew the button')
            for i in range(4):
                T('bt')
                if i==1:sh('sewing')
        till(end);sh(k+'_done') if k in('tap','lap') else None
    v('ok');till('Three jobs');sh('all_done');v('ok')
    till('no clean socks');sh('washing');T('sw');till('empty');no('top','before Yom Tov');no('leg','These wait');T('sock');carry('towel',[400,300]);till('switch it on');T('sw');till('enough for');sh('machine');v('ok')
    till('at the gate');sh('gate');v('ok');pages(1,'out');till('two pictures');sh('where');no('far','eight hours');T('pond')
    till('for the two of us');sh('pack');no('san','stay here');T('wat');till('drink anywhere');T('ap');till('eat anywhere');sh('packed');pg.click('[data-hb]')
    till('dusty');sh('car');T('cloth');T('body');till('whole car waits');ok(red(),'car: no red outline');T('cloth');T('glass');till('still some dust');carry('cloth',[400,520]);T('cloth');T('glass');till('see the road');sh('clean');pg.click('[data-hb]')
    till('at the pond');sh('pond');no('wat','comes before');T('ap');say();till('say the bracha afterwards');sh('apple');v('ok');say();till('learn a page');sh('reading');v('ok')
    pg.wait_for_selector('#panel [data-a]');sh('end');pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:run(b,k,int(w),int(h),E)
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:400]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'ch_stop_{k}{w}.png');print(q.inner_text('#cap'),'|',q.inner_text('#panel')[:200]);q.close()
    print('ERRORS',E);b.close();sys.exit(1 if E else 0)
