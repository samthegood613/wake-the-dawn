"""Payday: python3 tests/play_payday.py m,390,780,tenth w,320,568,none w,320,568,fifteen m,390,780,fifth m,390,780,things w,320,568,things
Each plays all six paydays. tenth: a tenth all the way, and the car can be bought on the sixth. none: nothing at first, the car on the second, a coffee machine on the third, and later the machine is sold.
fifteen: nothing to buy with and nothing to give up. things: everything else in the catalogue, each done once. fifth: coffee, the bicycle or the console, the television, and my car for the little green one.
Checks what gave(), honour(), sold(), treat(), noCoffee() and the savings say afterwards, and that the flat and the street show it. Prints ERRORS [] if all is well"""
import sys,os,shutil
from playwright.sync_api import sync_playwright
sys.path.insert(0,os.path.dirname(__file__))
from pay_steps import Pay
def run(p,who,W,H,way):
    b=p.chromium.launch(executable_path=shutil.which('google-chrome') or '/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':W,'height':H});pg.set_default_timeout(20000);E=[];n=[0]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort());ok=lambda x,k:x or E.append(k)
    def sh(k):
        n[0]+=1;pg.screenshot(path=f'pay_{way}_{who}{W}_{n[0]:02}_{k}.png');r=pg.evaluate("()=>{const q=document.querySelector('#panel'),r=q.getBoundingClientRect(),s=(q.querySelector('.dev,.pg7,[lang=he]')||q.offsetHeight>300||getComputedStyle(q).zIndex>99?[]:[...document.querySelectorAll('#shul .tp')]).map(e=>{const r=e.getBoundingClientRect();return[e.dataset.g,Math.round(Math.min(r.width,r.height)),r.left,r.right,r.bottom]});return[r.height?r.bottom:0,innerHeight,document.documentElement.scrollWidth-innerWidth,s.filter(a=>a[1]<30),s.filter(a=>a[2]<-2||a[3]>innerWidth+2||a[4]>innerHeight-76).map(a=>a[0]),s.length?Math.min(...s.map(a=>a[1])):0]}")
        ok(r[0]<=r[1]-76 and r[2]<=0 and not r[3] and not r[4],f'{k}: {r}');print('  ',k,'smallest',r[5])
    pg.on('pageerror',lambda e:print('  ! ',str(e)[:300]));P=Pay(pg,sh,E);js=pg.evaluate;look=lambda yr:js('k=>payLook(k)',yr)
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');js("localStorage.clear();localStorage.setItem('dawn_all','true')");who=='w' and js("localStorage.setItem('dawn_learnt_w','[\"order\"]')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]')
    def row(k):
        pg.evaluate("k=>{for(const t of document.querySelectorAll('[data-tb]')){t.click();if(document.querySelector('[data-c1='+k+']'))return}}",k);pg.locator(f'[data-c1={k}]').scroll_into_view_if_needed();pg.click(f'[data-c1={k}]')
    def end(*t):
        # a new thing has its bracha first, and the first time a page about it
        for i in range(90):
            if pg.query_selector('#panel [data-ch]'):break
            if pg.query_selector('#panel .pg7,#panel [lang=he],#panel .he') and '17:3' in pg.inner_text('#panel') or 'Shehecheyanu' in pg.inner_text('#panel') or 'Hatov' in pg.inner_text('#panel'):
                sh('new_bracha');js("()=>{const b=[...document.querySelectorAll('#panel button')].filter(b=>b.offsetHeight);b.length&&b[b.length-1].click()}")
            pg.wait_for_timeout(400)
        pg.wait_for_selector('#panel [data-ch],#panel [data-b]',timeout=30000);pg.wait_for_timeout(500);x=pg.inner_text('#panel');sh('end');[ok(a in x,f'{a} is not in the review: {x}') for a in t];return x
    def back():pg.goto('about:blank');pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]')
    op=lambda:pg.wait_for_selector('#shul .tp[data-g=p1]',state='attached',timeout=30000)
    capt=lambda:(pg.wait_for_timeout(250),pg.inner_text('#cap'))[1]
    BL='rent food car light else'.split();m=who=='m'
    def says():
        for i in range(8):
            if pg.query_selector('#panel [lang=he],#panel .he'):break
            pg.wait_for_timeout(300)
        pg.wait_for_timeout(500);sh('bracha')
        for i in range(6):
            if not pg.query_selector('#panel [lang=he],#panel .he'):break
            js("()=>{const b=[...document.querySelectorAll('#panel button')].filter(b=>b.offsetHeight);b.length&&b[b.length-1].click()}");pg.wait_for_timeout(600)
    def wait_(n,k=None):
        """the catalogue, with so many shares saved. k: what I buy"""
        P.cap('catalogue');pg.wait_for_timeout(500);ok(pg.query_selector('#shul .tp[data-g=cash]'),'no envelope');h=2000 if yr in('pay2','pay3') else 1000;t=f'{n*h:,}'.replace(',',' ');ok(f'R{t} ' in capt(),f'{yr}: not {t} saved: '+capt())
        one=4-len([x for x in(look(None) or {}).get('treat','').split(',') if x])
        P.tap('cash') if k else P.say('wait')
        if k:
            pg.wait_for_timeout(300)
            # with one thing left in the catalogue, one tap does it
            if pg.query_selector(f'#shul .tp[data-g={k}]') and 'catalogue' in pg.inner_text('#cap') and one>1:P.tap(k)
    def month(k,first=False):
        """opens the next payday, up to the envelopes as I left them"""
        nonlocal yr
        yr=k;back();row(k)
        if k=='pay2':P.tap('pal');P.say('Yes, and then')
        if k=='pay3':P.tap('pal');P.say('paid first')
        pg.wait_for_function("[...document.querySelectorAll('#panel button')].some(b=>b.innerText.includes('same as last month'))",timeout=30000);pg.wait_for_timeout(400)
    def same(*ks):
        """the same as last month. ks: the envelopes that have something in them"""
        sh('as_left');P.say('same as last month')
        if yr=='pay3':op();P.say('Close the');P.cap('goes back first');P.put(P.pile(),'half') if not pg.query_selector('#shul .tp[data-g=h0]') else None;P.put('h0','norm');P.cap('money back');sh('debt');P.say('Close the');ks=[*ks,'norm']
        if yr in('pay2','pay3'):
            if ks:P.bag(*ks)
            if yr=='pay2' and 'food' in ks:families()
            P.bills(*BL)
        elif ks:P.cap('in my bag');pg.wait_for_timeout(300);sh('all_in');P.say('Go on')
    def families():P.say('Let me see');P.cap('go first');pg.wait_for_timeout(400);sh('two_families');P.put('env','tab');P.cap('before furniture');P.put('env','groc')
    def sell(g,t,buyer):
        """what: con, tv, bike or coffee (the machine)"""
        P.cap('What goes?')
        if g=='coffee':P.tap('mach')
        else:
            P.tap('sell');P.cap('do without')
            if g=='bike':P.tap('door');P.cap('outside')
            P.tap(g)
        P.cap('of giving more');pg.wait_for_timeout(500);sh('photo_'+g);P.tap('shut');P.say('nothing wrong');pg.wait_for_timeout(300);P.say('Yes, it is');P.say('See you');P.cap('is here for');pg.wait_for_timeout(500);sh('fetch_'+g);P.tap(g);pg.wait_for_timeout(600);sh('carried_'+g);P.cap('adds up');pg.wait_for_timeout(400);sh('empty_'+g);P.say('Go on');return f'{buyer} bought {t}'
    def swap():P.cap('What goes?');P.tap('car');P.cap('little green one');pg.wait_for_timeout(700);sh('swap');P.tap('keys');P.cap('here are mine');pg.wait_for_timeout(500);sh('swapped');P.tap('green')
    yr='pay1';row('pay1');P.envelopes();sh('table')
    if way=='tenth':
        P.into('eruv');P.say('Close the');P.cap('before poles');sh('eruv_first');P.tap('eruv');P.into('food/','eruv/');ok('R1 000 is left' in capt(),'left over: '+capt());sh('tenth');P.say('Close the');P.cap('doesn’t need');sh('not_needed');P.tap('later');P.cap('for later');sh('later');P.say('Close the');P.bag('food','eruv');P.bills(*BL[:4]);P.tap('else');pg.wait_for_timeout(200);sh('paid')
        wait_(1,'car');P.cap('It can wait');sh('not_yet');P.say('wait');x=end('The eruv got R1 000','R1 000 is in the envelope');ok('tenth' not in x,'the review counts')
        q=look('purim');ok(q=={'food':.5,'school':0,'eruv':.5,'hon':'','sold':'','treat':'','dry':0,'saved':1,'car':'mine'},f'saved wrongly {q}')
        for i,k in enumerate(('pay1b','pay1c','pay1d')):month(k);same('food','eruv');wait_(i+2);end('The food fund got R1 000')
        month('pay2');same('food','eruv');wait_(5);end('The food fund got R2 000')
        month('pay3');same('food','eruv');wait_(6,'car');P.cap('delivered');pg.wait_for_timeout(600);sh('new_car');P.tap('car');end('We drive a newer car','Uncle Norman has his money back');q=look('twins');ok(q['treat']=='car' and q['car']=='new' and q['saved']==0 and q['food']==3 and look('pay3')['car']=='mine',f'the car: {q}')
        # the first one again, left halfway and come back to: only that one changes
        yr='pay1';back();row('pay1');P.envelopes();P.into('food');P.tap('later');P.say('Close the');P.bag('food');P.cap('The rest');back();row('pay1');P.say('Carry on from there');P.bills(*BL);wait_(1);end('The food fund got R2 000');q=look('twins');ok(q['food']==3.5 and q['eruv']==2.5 and q['treat']=='car',f'played again: {q}')
    elif way=='none':
        P.say('Close the');P.cap('doesn’t need');P.tap('later');P.cap('R3 000 for later');sh('later');P.say('Close the');P.bills(*BL);wait_(3);end('R3 000 is in')
        month('pay1b');same();wait_(6,'car');P.cap('delivered');pg.wait_for_timeout(600);sh('new_car');P.tap('car');end('I drive a newer car');q=look('elul');ok(q['treat']=='car' and q['car']=='new' and q['saved']==0 and look('purim')['car']=='mine',f'the car: {q}')
        # a coffee machine: the machine stays dry, and its jug goes in
        month('pay1c');same();P.cap('catalogue');pg.wait_for_timeout(700);sh('three');wait_(3,'coffee')
        P.cap('At the shop');pg.wait_for_timeout(500);sh('counter');P.tap('bell');P.cap('comes off');P.put('item','bag');P.cap('home with');pg.wait_for_timeout(500);sh('box');P.tap('box');pg.wait_for_timeout(300);sh('open');P.tap('mach');P.cap('comes off');pg.wait_for_timeout(400);sh('screen');P.tap('book');pg.wait_for_timeout(700);sh('page');P.say('Close the book');P.cap('stays dry?');P.put('mach','bag');P.cap('spoil');sh('not_in');P.put('jug','dry');P.cap('comes off');P.put('mach','dry');P.put('jug','bag')
        pg.wait_for_timeout(1600);says();P.cap('goes under');pg.wait_for_timeout(400);sh('mikveh');P.tap('jug');P.cap('covering');sh('under');P.tap('hands');P.cap('every part');sh('let_go')
        P.cap('In the morning',40000);pg.wait_for_timeout(600);sh('morning');P.tap('cup');P.cap('press');sh('press');P.tap('press');P.cap('Coffee, black');sh('poured');pg.wait_for_timeout(1500);says();P.cap('before davening');pg.wait_for_timeout(300);sh('kitchen');P.say('Go on');end('a coffee machine in my kitchen');q=look('elul');ok(q['treat']=='coffee,car' and q['saved']==1,f'no machine {q}')
        # an ordinary morning in the flat: the cup, the button, and coffee. In a month without it, it's off
        pg.goto('about:blank');pg.goto('file://'+os.path.abspath('index.html'));old=pg.evaluate("()=>JSON.stringify(localStorage)");h='.hs[data-h=mach]'
        pg.evaluate("w=>{const t=localStorage['dawn_p_treat_'+w];localStorage.clear();localStorage['dawn_treat_'+w]=t;localStorage.dawn_save5=JSON.stringify({who:w,day:1,cup:false,f:{modeh:1,washed:1},x:3190,pose:'up',log:{},help:[],got:[],L:1,t:402})}",who);pg.reload();pg.click('[data-go]');pg.wait_for_timeout(1200);pg.wait_for_selector(h,state='attached');pg.locator(h).dispatch_event('click');P.cap('press the button');pg.wait_for_timeout(500);sh('flat');pg.locator(h).dispatch_event('click');pg.wait_for_timeout(2600);sh('flat_poured');pg.locator(h).dispatch_event('click');pg.wait_for_selector('#shul .tp[data-g=coffee]',state='attached');pg.wait_for_timeout(500);sh('my_coffee')
        pg.evaluate("w=>{localStorage['dawn_gave_'+w]='{\"1\":{\"food\":2,\"cof\":1}}';const s=JSON.parse(localStorage.dawn_save5);s.f={modeh:1,washed:1};s.x=3190;localStorage.dawn_save5=JSON.stringify(s)}",who);pg.reload();pg.click('[data-go]');pg.wait_for_timeout(1200);pg.wait_for_selector(h,state='attached');pg.locator(h).dispatch_event('click');P.cap('switched off');pg.wait_for_timeout(300);sh('flat_off')
        pg.evaluate("o=>{localStorage.clear();for(const[k,v]of Object.entries(JSON.parse(o)))localStorage.setItem(k,v)}",old)
        month('pay1d');same();wait_(4,'guit');P.cap('hook');pg.wait_for_timeout(600);sh('guitar');P.tap('guit');end('a guitar')
        # once I give a fifth, and the machine goes. It comes out of what was going to be for later
        month('pay2');P.tap('food');op();sh('opened');P.into('food','food');ok('has to go' in capt(),'a fifth: '+capt());P.say('Close the');P.say('Then we close');P.bag('food');families();P.bills(*BL);P.cap('What goes?');pg.wait_for_timeout(500);sh('four');t=sell('coffee','the coffee machine','Noa');wait_(2);end(t);q=look('honey');ok(q['treat']=='guit,car' and q['sold']=='coffee' and q['saved']==2,f'the machine: {q}')
        month('pay3');same('food');wait_(2,'phone');P.cap('At the shop');pg.wait_for_timeout(500);sh('counter');P.put('item','bag');P.cap('switch it on');pg.wait_for_timeout(500);sh('new_phone');P.tap('phone');end('I have a new phone')
    elif way=='things':
        # Daniel buys the bicycle, the armchair, the barbecue and the weekend by himself. Rachel buys the coat and the weekend, and then the armchair and the barbecue with Daniel
        def buy(k,page=2):
            """opens the catalogue, turns the page and puts the envelope on it"""
            P.cap('catalogue');pg.wait_for_timeout(600)
            if page==2:P.tap('turn');pg.wait_for_timeout(500);sh('page_two')
            P.tap('cash');P.tap(k) if pg.query_selector(f'#shul .tp[data-g={k}]') else None
        def one(a,b):
            """when there's only one place for it, one tap does it"""
            P.tap(a);pg.wait_for_timeout(200)
            if pg.query_selector(f'#shul .tp[data-g="{b}"]'):P.tap(b)
        def page():pg.wait_for_selector('#panel .pg7,#panel [data-nx]',state='attached',timeout=30000);pg.wait_for_timeout(700);sh('page');pg.evaluate("()=>{const b=[...document.querySelectorAll('#panel button')].filter(b=>b.offsetHeight);b[b.length-1].click()}");pg.wait_for_timeout(500)
        def fresh():
            # the bracha on something new: a page about it the first time, and then the bracha
            pg.wait_for_selector('#panel .pg7,#panel [data-nx],#panel [lang=he],#panel .he',state='attached',timeout=30000);pg.wait_for_timeout(500)
            if '17:3' in pg.inner_text('#panel'):page()
            says()
        def bike():P.cap('has come');pg.wait_for_timeout(600);sh('bike');P.tap('bike');fresh();P.cap('get on');P.tap('bike');pg.wait_for_timeout(600);sh('riding');end('I ride a new bicycle')
        def coat():P.cap('hangs by the door');pg.wait_for_timeout(600);sh('coat');one('coat','me');pg.wait_for_timeout(500);sh('coat_on');fresh();P.cap('to work');pg.wait_for_timeout(600);sh('coat_street');P.tap('car');end('I have a new coat')
        def chair():
            P.cap('has come');pg.wait_for_timeout(600);sh('chair');one('chair','corner');page();P.cap('The label says');pg.wait_for_timeout(500);sh('chair_near');P.tap('back');P.cap('nailed tight');sh('nailed');P.tap('cush')
            P.cap('from the cushion');pg.wait_for_timeout(500);sh('lens');P.tap('linen');P.cap('joints');P.tap('wool');P.cap('from the cord');pg.wait_for_timeout(400);sh('lens_two');P.tap('linen');P.cap('stitches');pg.wait_for_timeout(400);sh('cord');one('cord','tray');pg.wait_for_timeout(500);sh('cord_off')
            P.cap('goes back');pg.wait_for_timeout(600);sh('cushion');one('cush','seat');fresh();P.cap('a book to read');pg.wait_for_timeout(600);sh('chair_done');P.tap('seat');P.cap('until supper');pg.wait_for_timeout(500);sh('reading');P.say('Go on');end('There’s an armchair')
        def bbq():
            P.cap('has come');pg.wait_for_timeout(600);sh('balcony');P.tap('box');pg.wait_for_timeout(500);sh('stands');page();P.cap('three pieces');pg.wait_for_timeout(500);sh('pieces');one('lid','bag');P.cap('doesn’t touch');sh('lid');one('grid','bag');pg.wait_for_timeout(1700);says();P.cap('goes under');pg.wait_for_timeout(400);sh('grid_mikveh');P.tap('grid');P.cap('covering');sh('grid_under');P.tap('hands')
            fresh();P.cap('It’s Sunday');pg.wait_for_timeout(600);sh('coals');one('chee','grid');P.cap('Meat and milk');sh('cheese')
            for k in('burg','chick','corn'):one(k,'grid')
            pg.wait_for_timeout(300);sh('on_grid')
            for k in('burg','chick','corn'):P.tap(k)
            sh('turned');P.cap('Lunch is ready');pg.wait_for_timeout(600);sh('lunch')
            for g in('Ezra','Noa',*(['Daniel'] if yr in('pay2','pay3') else [])):one('plate',g)
            pg.wait_for_timeout(1400);says();pg.wait_for_function("document.querySelector('#panel').innerText.includes('Shehakol')",timeout=30000);says();P.cap('Next Sunday');pg.wait_for_timeout(500);sh('lunch_done');P.say('love that');end('There’s a braai')
        def away():
            P.cap('A room by the sea');pg.wait_for_timeout(500);sh('pack');one('raw','bag');P.cap('cooked');sh('raw')
            for k in('loaf','chee','app','nat'):one(k,'bag')
            P.cap('in the boot');pg.wait_for_timeout(600);sh('boot');P.tap('car');page();says();P.cap('can drive');P.tap('car');P.cap('by the window');pg.wait_for_timeout(600);sh('sea');P.tap('app');says();P.cap('waves');pg.wait_for_timeout(500);sh('photo');P.tap('phone');P.cap('has a frame');pg.wait_for_timeout(600);sh('frame');one('pic','wall');pg.wait_for_timeout(500);sh('on_wall');end('two days by the sea')
        def wait2():P.cap('catalogue');pg.wait_for_timeout(500);P.say('wait');end('envelope for later')
        P.tap('later');P.cap('for later');P.say('Close the');P.bills(*BL);buy('bike2' if m else 'coat');(bike if m else coat)()
        for k,f in(('pay1b',('chair',chair) if m else None),('pay1c',('bbq',bbq) if m else ('away',away)),('pay1d',('away',away) if m else None),*(() if m else(('pay2',('chair',chair)),('pay3',('bbq',bbq))))):
            month(k);same()
            if f:buy(f[0]);f[1]()
            else:wait2()
        q=look('twins');ok(q['treat']==('bike2,chair,bbq,away' if m else 'coat,chair,bbq,away') and q['saved']==(0 if m else 6),f'bought: {q}')
        # and in the flat, by day
        pg.goto('about:blank');pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("w=>{const t=localStorage['dawn_p_treat_'+w];localStorage.clear();localStorage['dawn_treat_'+w]=t;localStorage.dawn_save5=JSON.stringify({who:w,day:1,cup:false,f:{modeh:1,washed:1},x:1700,pose:'up',log:{},help:[],got:[],L:1,t:480})}",who);pg.reload();pg.click('[data-go]');pg.wait_for_timeout(2500);sh('flat_living')
    elif way=='fifteen':
        P.into('food','school/');ok('nothing has to go' in capt(),'fifteen: '+capt());sh('fifteen');P.tap('later');P.cap('Nothing is left over');P.say('Close the');P.bag('food','school');P.bills(*BL);end('The food fund got R2 000')
        for k in('pay1b','pay1c','pay1d','pay2','pay3'):month(k);same('food','school');x=end('The Torah school got')
        q=look('twins');ok(q=={'food':6,'school':3,'eruv':0,'hon':'food,school','sold':'','treat':'','dry':0,'saved':0,'car':'mine'},f'saved wrongly {q}')
        # the third again, with nothing in the envelopes. Only that one changes
        month('pay1c');P.tap('food');op()
        for g in('food','food','school'):P.tap(g)
        P.tap('later');P.say('Close the');P.cap('catalogue');wait_(3);q=(end('R3 000 is in'),look('twins'))[1];ok(q['food']==5 and q['school']==2.5 and q['saved']==3,f'the third again: {q}')
    else:
        # more than a fifth is refused. One comes out again
        P.into('food','eruv','school/');ok('fifth' in capt(),'more than a fifth');P.tap('eruv');P.cap('a tenth');P.into('eruv');ok('budgeted' in capt(),'not said: '+capt());sh('fifth');P.say('Close the');P.bag('food','eruv');P.bills('rent','food','else','car','light','else');P.cap('What goes?');pg.wait_for_timeout(500);sh('goes')
        # look at the things at home first, and come back; then it's coffee
        P.tap('sell');P.cap('do without');pg.wait_for_timeout(500);sh('home');P.tap('cand');pg.wait_for_timeout(200);sh('not_that');P.say('Put the phone away')
        P.tap('cup');P.cap('no coffee');pg.wait_for_timeout(500);P.tap('glass');pg.wait_for_timeout(1300);sh('water');P.tap('glass');says();P.cap('before davening');P.say('Go on');end('The food fund got R2 000','A month without coffee');q=look('purim');ok(q['food']==1 and q['eruv']==1 and q['hon']=='food,eruv' and q['dry']==1 and look('pay1')['dry']==0,f'saved: {q}')
        A='food','eruv'
        month('pay1b');same(*A);end(sell('bike','the bicycle','Ezra') if m else sell('con','the console','Noa'));ok(look('purim')['sold']=='' and look('omer')['sold']==('bike' if m else 'con'),'sold at the wrong time')
        month('pay1c');same(*A)
        if not m:t=sell('tv','the television','Noa')
        end(*([] if m else [t]))
        month('pay1d');same(*A)
        if m:t=sell('tv','the television','Ezra')
        end(*([t] if m else []))
        month('pay2');same(*A)
        if not m:swap()
        end('The eruv got R4 000')
        month('pay3');same(*A)
        if m:swap()
        end('Uncle Norman has his money back');q=look('twins');ok(q['sold']==('bike,tv,car' if m else 'con,tv,car') and q['car']=='green' and q['saved']==0 and q['dry']==1,f'given up: {q}')
        back();row('fshab');pg.wait_for_timeout(2500);sh('fshab');ok('tv' in look(None)['sold'],'the first Shabbat does not know')
    b.close();print(who,W,H,way,'ERRORS',E);assert not E
with sync_playwright() as p:
    for a in sys.argv[1:] or ['m,390,780,tenth','w,320,568,none','w,320,568,fifteen','m,390,780,fifth']:
        w,x,y,z=a.split(',');run(p,w,int(x),int(y),z)
