import sys,os
from playwright.sync_api import sync_playwright
from taps import make
# plays the week before Pesach: wrong answers first, then right. m leaves his coat pocket and goes to the siyum of the firstborn,
# w cleans everywhere. python3 tests/play_prepesach.py m,390,780 w,320,568
# Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700)
    cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'pp_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=40000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(200)
    def has(t,m):
        pg.wait_for_timeout(150);where=cap()+' '+pan()
        ok(t in where,f'{m}: {where}')
    def nx():
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    T=make(pg,E,sh);tap=T.tap
    def drag(a,x,y):
        """a real drag, to x,y in the picture"""
        q=f'#shul .tp[data-g="{a}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_function("()=>document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(350);r=pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q);t=pg.evaluate("([x,y])=>{const m=document.querySelector('#shul svg').getScreenCTM();return[m.a*x+m.e,m.d*y+m.f]}",[x,y])
        pg.mouse.move(*r);pg.mouse.down();pg.mouse.move(r[0]+14,r[1]+4);pg.mouse.move(*t,steps=5);pg.mouse.up();pg.wait_for_timeout(260)
    def bar():pg.wait_for_selector('#panel [data-hb]');pg.wait_for_timeout(200);pg.click('#panel [data-hb]');pg.wait_for_timeout(250)
    def till(t):pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t)
    def wipe(k=None,drag=False):
        pg.wait_for_selector('#shul .bit',state='attached');pg.wait_for_timeout(300)
        if k:sh(k)
        if drag:
            # one pass of a finger over the first bit
            bx=pg.locator('#shul .bit').first.bounding_box();before=pg.locator('#shul .bit').count();x,y=bx['x']+bx['width']/2,bx['y']+bx['height']/2
            pg.mouse.move(x-60,y);pg.mouse.down();pg.mouse.move(x+20,y,steps=12);pg.mouse.up();pg.wait_for_timeout(150)
            ok(pg.locator('#shul .bit').count()<before,'a finger wipe does nothing')
        pg.evaluate("document.querySelectorAll('#shul .bit').forEach(e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})))");pg.wait_for_timeout(700)
    def hold(k=None,early=False):
        # I press on the picture itself
        pg.wait_for_selector('#panel [data-pr]');pg.wait_for_timeout(300);el=pg.locator('#panel [data-pr]').element_handle();r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel').getBoundingClientRect();return[innerWidth/2,(c.bottom+d.top)/2]}")
        pg.mouse.move(*r)
        if early:pg.mouse.down();pg.wait_for_timeout(250);pg.mouse.up();has('keep holding','let go early')
        if k:sh(k)
        pg.mouse.down();pg.wait_for_function('e=>!e.isConnected',arg=el);pg.mouse.up();pg.wait_for_timeout(300)
    pg.evaluate(f"openYear('{who}','prep')")
    pg.wait_for_selector('#panel [data-v=ok]');sh('start');v('ok')
    # 1. looking round
    pg.wait_for_selector('#shul .tp[data-g=seat]',state='attached');sh('living')
    tap('gaps');has('too dirty to eat','floor gaps');v('ok')
    tap('seat');wipe('cushions',True);has('piece of bread','bread');sh('cushions_done');v('ok')
    tap('bag');wipe();v('ok')
    v('bed');pg.wait_for_selector('#shul .tp[data-g=coat]',state='attached');sh('bedroom')
    tap('robe');has('can leave it','clothes cupboard');v('ok');tap('jeans');has('emptied the pockets','jeans');v('ok')
    tap('drawer');wipe();v('ok')
    if who=='w':tap('coat');wipe('coat');v('ok')
    v('street');pg.wait_for_selector('#shul .tp[data-g=car]',state='attached');sh('street')
    tap('car');wipe('car');v('ok')
    v('end')
    if who=='m':has('haven’t cleaned','unfinished');sh('unfinished');v('leave')
    wipe('table')
    # 2. the cupboard
    tap('ok','cupboard_shut');pg.wait_for_selector('#shul .tp[data-g=f_bread]',state='attached');sh('cupboard')
    BX={'sell':(144,780),'fine':(404,780),'kit':(664,780)}
    drag('f_bread',*BX['fine']);has('is chametz','bread as fine')
    tap('f_rice');sh('cupboard_up');tap('sell');has('not chametz','rice sold')
    drag('f_potato',*BX['kit']);has('aren’t kitniyot','potato')
    sh('cupboard_wrong')
    for i,(k,bin) in enumerate((('bread','sell'),('cake','sell'),('pasta','sell'),('beer','sell'),('matza','fine'),('potato','fine'),('flour','fine'),('eggs','fine'),('rice','kit'),('lentils','kit'),('chickpeas','kit'),('flakes','kit'))):
        if i%3:tap('f_'+k);tap(bin)
        else:drag('f_'+k,*BX[bin])
        if k=='matza':sh('cupboard_half')
    pg.wait_for_selector('#panel [data-v=ok]');sh('sorted');v('ok')
    # 3. selling
    v('ok');pg.wait_for_selector('#shul .tp[data-g=sign]',state='attached');sh('form');has('the buyer may come','the contract')
    tap('sign');has('My name and address go in first','sign with no name');tap('name');tap('sign');has('has to be able to reach me','no number');sh('form_no_number');tap('num');tap('sign');has('where the chametz is','no place')
    tap('any');has('exactly where','somewhere');tap('pots');has('Nobody buys','pots');sh('form_pots');tap('cup');sh('form_filled');tap('sign');has('Signed','signed');sh('form_signed');v('ok');tap('form','form_give');has('everyone else’s','the Rabbi');sh('form_rabbi');bar()
    pg.wait_for_selector('#shul .tp[data-g=rice]',state='attached');sh('closed_cupboard')
    drag('pasta',400,300);tap('rice');has('may stay in the house','rice in');tap('beer');tap('matza');has('stays out','matza in');tap('door');has('medicine','no medicine');tap('med');sh('packed');tap('door');sh('shut')
    drag('tape',400,320);till('stick on it');sh('taped');tap('food');has('open it by mistake','label');drag('sold',400,160);pg.wait_for_selector('#panel [data-v=ok]');sh('labelled');v('ok')
    # 4. the kitchen
    v('ok');pg.wait_for_selector('#shul .tp[data-g=hob]',state='attached');sh('kitchen')
    tap('hob');sh('hob_first');tap('water');has('has to be clean','dirty hob');drag('clean',400,300);wipe('hob_dirty');tap('water');has('Not water','water on hob');bar();has('more than cleaning','only clean');sh('hob_ways')
    drag('cover' if who=='w' else 'heat',400,300);hold('grates',True);hold('flames');sh('hob_done');v('ok')
    tap('oven');tap('clean');wipe();tap('cover');has('run hot','cover oven');tap('heat');hold('oven');tap('tray');tap('oven');has('likely ruin them','tray heat');sh('trays');drag('tray',650,500);v('ok')
    tap('sink');tap('clean');wipe('sink_dirty');tap('heat');has('can’t put these in a fire','sink heat')
    if who=='m':
        tap('water');tap('water');has('cool the boiling water','wet sink');sh('wet');tap('towel');sh('sink_order');drag('water',60,300);has('sink first','order')
        tap('water');sh('pour');tap('bottom');till('Where next');drag('water',520,200);till('Where next');sh('pour2');tap('water');tap('near');till('Where next');tap('water')
        pg.wait_for_selector('#panel [data-v=ok]');sh('poured');v('ok')
    else:
        tap('cover');sh('cover_sink');drag('cover',120,300);tap('insert');tap('s');pg.wait_for_selector('#panel [data-v=ok]');sh('covered');v('ok')
    tap('fridge');tap('clean');wipe('fridge');tap('water');has('Cleaning is enough','fridge water');bar();v('ok')
    tap('things');pg.wait_for_selector('#shul .tp[data-g=t_pan]',state='attached');sh('things')
    drag('t_pan',110,90);has('can’t be kashered','pan');drag('t_pan',500,100);has('goes away','pan away')
    tap('t_mug');sh('mug_up');tap('pot');has('won’t draw it all out','mug');tap('t_mug');tap('away')
    drag('t_cut',304,90);has('boiling water is the way','forks in oven');tap('t_cut');tap('pot');hold('dip')
    tap('t_glass');tap('away');has('I ask my Rabbi','the glasses put away unasked');drag('t_glass',690,90)
    pg.wait_for_selector('#panel [data-v=ok]');sh('glass_ask');v('ok');has('three opinions','three');sh('glass_q1');v('ok');has('the main opinion','the third');v('ok');has('In South Africa we soak glass for three days','the soak');has('every 24 hours','the water');sh('glass_q2');v('ok');has('held hot chametz','a dish');sh('glass_q3');v('ok')
    pg.wait_for_selector('#shul .tp[data-g=n12]',state='attached');sh('calendar');tap('n12');has('end on the 15th','too late');sh('calendar_late');tap('n11');has('an earlier day','the 11th');tap('n10');has('come out on the 13th','the days');sh('calendar_in');v('ok');hold('glass_wash')
    for i in range(3):tap(f'gl{i}')
    pg.wait_for_selector('#shul .tp[data-g=tap]',state='attached');sh('basin_dry');tap('tap');pg.wait_for_selector('#panel [data-v=ok]');has('under the water','covered');sh('basin_full');v('ok')
    pg.wait_for_selector('#panel [data-v=ok]');sh('things_done');v('ok')
    pg.wait_for_selector('#panel [data-v=ok]');has('still in their water','kitchen done');sh('kitchen_done')
    ok(pg.evaluate("document.querySelector('#shul svg').innerHTML.split('#4e8a4a').length-1")==5,'the kitchen has not got five ticks');v('ok')
    # the soak: the water is changed on the 11th and on the 12th, and the glasses come out on the 13th
    for d in(11,12):
        pg.wait_for_function(f"document.querySelector('#shul').textContent.includes('{d} Nisan')&&getComputedStyle(document.querySelector('#fade')).opacity<.05");pg.wait_for_selector('#shul .tp[data-g=bas]',state='attached');sh(f'soak{d}')
        if d==11:tap('tap');has('old water comes out first','new water in the old')
        tap('bas');pg.wait_for_function("document.querySelector('#cap').innerText.includes('new water')");sh(f'soak{d}_empty');tap('tap');pg.wait_for_selector('#panel [data-v=ok]');v('ok')
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('They come out')");tap('bas');pg.wait_for_selector('#panel [data-v=ok]');sh('soak_out');v('ok')
    # 5. the firstborn: no question and no fast to choose
    if who=='m':
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('message from my Rabbi')");v('ok');has('Fast of the Firstborn','the message');sh('first1');v('ok');has('firstborn of Israel were saved','what it is');sh('first2');v('ok');has('doesn’t have to fast','why a siyum');sh('first3');v('ok');has('as soon as Shacharit','settled');sh('first4');v('ok')
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('morning before Pesach')");v('ok');has('I’m going to the siyum','siyum');sh('born');v('ok')
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('tractate')");sh('siyum');v('ok');tap('drink');has('Mezonot comes before Shehakol','drink first');sh('siyum_table');tap('cake');nx();sh('siyum_plate');tap('drink');nx();has('so I don’t fast today','siyum');sh('siyum_done');pg.wait_for_selector('#panel [data-hb]').click()
    else:
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('morning before Pesach')");v('ok');has('I’m not a firstborn','Rachel');sh('born');v('ok')
    # 6. the last chametz
    pg.wait_for_selector('#shul .tp[data-g=sun]',state='attached');sh('dial');ok('until 10:41' in pg.inner_text('#shul') and 'burnt by 11:40' in pg.inner_text('#shul') and '08:43 to 09:42' in pg.inner_text('#shul'),'the times: '+pg.inner_text('#shul')[-200:]);tap('bag');has('Breakfast first','burn before eating')
    tap('matza');has('waits for the seder','matza')
    if who=='m':
        tap('sun');tap('sun');has('fifth hour','fifth');tap('toast');has('From the fifth hour','late eating');sh('late');tap('sun');sh('sixth');has('sixth hour has begun','sixth');v('ok');has('fifth hour again','again')
    else:tap('toast');has('last toast','toast');sh('ate')
    tap('bag')
    if who=='m':pg.wait_for_selector('#panel [data-v=ok]');has('biscuit in my coat pocket','biscuit');sh('found');v('ok')
    pg.wait_for_selector('#shul .tp[data-g=b0]',state='attached');sh('fire')
    i=0
    while pg.locator(f'#panel [data-v=ok]').count()==0:
        if pg.locator(f'#shul .tp[data-g=b{i}]').count():
            tap(f'b{i}');pg.wait_for_timeout(700)
        i+=1
        if i>12:break
    pg.wait_for_selector('#panel [data-v=ok]');sh('burning');v('ok');nx()
    pg.wait_for_selector('#panel [data-a]');sh('end');t=pan()
    ok(('turned up' if who=='m' else 'everywhere I take food') in t,'end: '+t)
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
