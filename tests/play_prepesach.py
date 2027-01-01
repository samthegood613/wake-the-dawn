import sys,os
from playwright.sync_api import sync_playwright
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
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached');pg.wait_for_timeout(200);pg.evaluate(f"document.querySelector('#shul .tp[data-g=\"{k}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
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
        pg.wait_for_selector('#panel [data-pr]');pg.wait_for_timeout(250);el=pg.locator('#panel [data-pr]').element_handle()
        if early:pg.click('#panel [data-pr]',delay=250);has('keep holding','let go early')
        if k:sh(k)
        pg.click('#panel [data-pr]',delay=2800);pg.wait_for_function('e=>!e.isConnected',arg=el);pg.wait_for_timeout(400)
    def pick(*k):
        for x in k:pg.click(f'#panel [data-it={x}]')
    def go():pg.click('#panel [data-go]');pg.wait_for_timeout(300)
    pg.evaluate(f"openYear('{who}','prep')")
    pg.wait_for_selector('#panel [data-v=ok]');sh('start');v('ok')
    # 1. looking round
    pg.wait_for_selector('#shul .tp[data-g=seat]',state='attached');sh('living')
    tap('gaps');has('too dirty to eat','floor gaps');v('ok')
    tap('seat');wipe('cushions',True);has('piece of cake','cake');sh('cushions_done');v('ok')
    tap('bag');wipe();v('ok')
    v('bed');pg.wait_for_selector('#shul .tp[data-g=coat]',state='attached');sh('bedroom')
    tap('robe');has('can leave it','clothes cupboard');v('ok');tap('jeans');has('emptied the pockets','jeans');v('ok')
    tap('drawer');wipe();v('ok')
    if who=='w':tap('coat');wipe('coat');v('ok')
    v('street');pg.wait_for_selector('#shul .tp[data-g=car]',state='attached');sh('street')
    tap('car');wipe('car');v('ok')
    v('end')
    if who=='m':has('haven’t cleaned','unfinished');sh('unfinished');v('leave')
    pg.wait_for_selector('#panel [data-v=big]');sh('table_q');v('big');has('not even one crumb','big pieces');v('all');wipe('table')
    # 2. the cupboard
    v('ok');pg.wait_for_selector('#shul .tp[data-g=f_bread]',state='attached');sh('cupboard')
    v('sell');has('First I tap a food','bin first')
    tap('f_bread');v('fine');has('is chametz','bread as fine')
    tap('f_rice');v('sell');has('not chametz','rice sold')
    tap('f_potato');v('kit');has('aren’t kitniyot','potato')
    sh('cupboard_wrong')
    for k,bin in(('bread','sell'),('cake','sell'),('pasta','sell'),('beer','sell'),('matza','fine'),('potato','fine'),('flour','fine'),('eggs','fine'),('rice','kit'),('lentils','kit'),('chickpeas','kit'),('flakes','kit')):
        tap('f_'+k);v(bin)
        if k=='matza':sh('cupboard_half')
    pg.wait_for_selector('#panel [data-v=ok]');sh('sorted');v('ok')
    # 3. selling
    v('ok');pg.wait_for_selector('#shul .tp[data-g=sign]',state='attached');sh('form');has('the buyer may come','the contract')
    tap('sign');has('My name and address go in first','sign with no name');tap('name');tap('sign');has('has to be able to reach me','no number');sh('form_no_number');tap('num');tap('sign');has('where the chametz is','no place')
    tap('any');has('exactly where','somewhere');tap('pots');has('Nobody buys','pots');sh('form_pots');tap('cup');sh('form_filled');tap('sign');has('Signed','signed');sh('form_signed');v('ok');has('My Rabbi takes the form','the Rabbi');sh('form_rabbi');v('ok')
    pg.wait_for_selector('#panel [data-it=rice]');sh('closed_cupboard')
    pick('pasta','beer','rice');go();has('may stay in the house','rice in');pick('matza');go();has('stays out','matza in');go();has('medicine','no medicine');pick('med');sh('packed');go()
    hold('tape',True);v('food');has('open it by mistake','label');v('sold');sh('labelled');v('ok')
    # 4. the kitchen
    v('ok');pg.wait_for_selector('#shul .tp[data-g=hob]',state='attached');sh('kitchen')
    tap('hob');v('water');has('has to be clean','dirty hob');v('clean');wipe('hob_dirty');v('water');has('Not water','water on hob');v('none');has('more than cleaning','only clean');sh('hob_ways')
    v('cover' if who=='w' else 'heat');hold('grates');hold('flames');sh('hob_done');v('ok')
    tap('oven');v('clean');wipe();v('cover');has('run hot','cover oven');v('heat');hold('oven');v('in');has('likely ruin them','tray heat');sh('trays');v('away');v('ok')
    tap('sink');v('clean');wipe('sink_dirty');v('heat');has('can’t put these in a fire','sink heat')
    if who=='m':
        v('water');v('now');has('cool the boiling water','wet sink');v('dry')
        pg.wait_for_selector('#shul .tp[data-g=bottom]',state='attached');sh('sink_order');v('far');has('sink first','order');v('bottom');hold('pour')
        for k in('walls','near','far'):v(k);hold()
        sh('poured');v('ok')
    else:
        v('cover');pg.wait_for_selector('#shul .tp[data-g=s]',state='attached');sh('cover_sink');tap('c');v('s');sh('covered');v('ok')
    tap('fridge');v('clean');wipe('fridge');v('water');has('Cleaning is enough','fridge water');v('none');v('ok')
    tap('things');pg.wait_for_selector('#shul .tp[data-g=t_pan]',state='attached');sh('things')
    tap('t_pan');v('boil');has('can’t be kashered','pan');v('away');v('ok')
    tap('t_mug');v('boil');has('won’t draw it all out','mug');v('away');v('ok')
    tap('t_cut');v('oven');has('boiling water is the way','forks in oven');v('boil');hold('dip')
    tap('t_glass');ok(pg.locator('#panel [data-v=away]').count()==0,'the glasses can be put away unasked');v('ask');pg.wait_for_selector('#panel [data-v=ok]');sh('glass_ask');v('ok');has('three opinions','three');sh('glass_q1');v('ok');has('the main opinion','the third');v('ok');has('In South Africa we soak glass for three days','the soak');has('every 24 hours','the water');sh('glass_q2');v('ok');has('held hot chametz','a dish');sh('glass_q3');v('ok')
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
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('tractate')");sh('siyum');v('ok');tap('drink');has('Mezonot comes before Shehakol','drink first');sh('siyum_table');tap('cake');nx();tap('drink');nx();has('so I don’t fast today','siyum');sh('siyum_done');v('ok')
    else:
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('morning before Pesach')");v('ok');has('I’m not a firstborn','Rachel');sh('born');v('ok')
    # 6. the last chametz
    pg.wait_for_selector('#panel [data-v=eat]');sh('dial');ok('until 10:41' in pg.inner_text('#shul') and 'burnt by 11:40' in pg.inner_text('#shul') and '08:43 to 09:42' in pg.inner_text('#shul'),'the times: '+pg.inner_text('#shul')[-200:]);v('burn');has('Breakfast first','burn before eating')
    v('eat');v('matza');has('waits for the seder','matza')
    if who=='m':
        v('wait');v('wait');has('fifth hour','fifth');v('eat');has('From the fifth hour','late eating');sh('late');v('wait');sh('sixth');has('sixth hour has begun','sixth');v('ok');has('fifth hour again','again')
    else:v('eat');v('toast');sh('ate');v('ok')
    v('burn')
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
