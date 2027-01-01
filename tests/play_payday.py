"""Payday: python3 tests/play_payday.py m,390,780,more w,320,568,less m,390,780,tenth
more: coffee goes on the first payday, the television on the second, and the third is paid for already. less: a newer car, a phone, and only a tenth in the end. tenth: everything to the eruv first, then moved, and nothing changes at home.
Checks what gave(), honour(), sold(), treat() and noCoffee() say afterwards, and that the flat and the street show it. Prints ERRORS [] if all is well"""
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
        pg.wait_for_selector('#panel [data-ch],#panel [data-b]',timeout=30000);pg.wait_for_timeout(500);x=pg.inner_text('#panel');sh('end');[ok(a in x,f'{a} is not in the review: {x}') for a in t];return x
    def back():pg.goto('about:blank');pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]')
    row('pay1');P.envelopes();sh('table')
    if way=='more':
        # a third pile is refused; one comes out again
        P.into('food','eruv','school/');pg.wait_for_timeout(200);ok('fifth' in pg.inner_text('#cap'),'more than a fifth');P.tap('eruv');P.cap('a tenth');P.into('eruv');pg.wait_for_timeout(200);sh('fifth');ok('budgeted' in pg.inner_text('#cap'),'not said: '+pg.inner_text('#cap'))
        P.say('Close the');P.bag('food','eruv');P.bills('rent','food','else','car','light','else') ;P.cap('What goes?');pg.wait_for_timeout(500);sh('goes')
        # look at the things at home first, and come back
        P.tap('sell');P.cap('do without');pg.wait_for_timeout(500);sh('home');P.tap('cand');pg.wait_for_timeout(200);sh('not_that');P.tap('door');P.cap('bicycle');pg.wait_for_timeout(500);sh('bike');P.say('Back inside');P.cap('do without');P.say('Put the phone away')
        P.tap('cup');P.cap('no coffee');pg.wait_for_timeout(500);sh('glass');P.tap('glass');pg.wait_for_timeout(1300);sh('water');P.tap('glass');pg.wait_for_timeout(900);P.pg.wait_for_timeout(300);sh('bracha')
        for i in range(8):
            if pg.query_selector('#panel [data-b]') and 'without coffee' in pg.inner_text('#panel'):break
            js("()=>{const b=[...document.querySelectorAll('#panel button')].filter(b=>b.offsetHeight);b.length&&b[b.length-1].click()}");pg.wait_for_timeout(900)
        end('The food fund got R2 000','A month without coffee');q=look('tisha');ok(q['food']==1 and q['school']==0 and q['eruv']==1 and q['hon']=='food,eruv' and q['dry']==1 and look('pay1')['dry']==0,f'saved: {q}')
        back();row('pay2');P.tap('pal');P.say('Yes, and then');pg.wait_for_selector('#shul .tp[data-g=p0]',state='attached');P.into('food','school/');P.say('Close the');P.say('Yes, let');P.bag('food','school','eruv');P.say('Let me see');P.cap('go first');pg.wait_for_timeout(400);sh('two_families');P.put('env','tab');P.cap('before furniture');sh('food_first');P.put('env','groc')
        P.bills('rent','food','car','light','save');P.tap('else');P.cap('What goes?');P.tap('sell');P.tap('tv');P.cap('two months');pg.wait_for_timeout(600);sh('photo');P.tap('shut');P.say('nothing wrong');pg.wait_for_timeout(300);sh('fault');P.say('The back of the remote');P.say('See you');P.cap('is here for');pg.wait_for_timeout(600);sh('fetch');P.tap('tv');pg.wait_for_timeout(700);sh('carried');P.cap('the month adds up');pg.wait_for_timeout(600);sh('empty');P.say('Carry on') if pg.evaluate("[...document.querySelectorAll('#panel button')].some(b=>b.innerText.includes('Carry on'))") else js("document.querySelector('#panel button').click()")
        end('Noa bought the television');ok(look('purim')['sold']=='' and look('fshab')['sold']=='tv','sold at the wrong time')
        back();row('pay3');P.tap('pal');P.say('paid first');pg.wait_for_selector('#shul .tp[data-g=p0]',state='attached');P.into('food','school');pg.wait_for_timeout(200);ok('The money for the television' in pg.inner_text('#cap'),'not paid for: '+pg.inner_text('#cap'));P.say('Close the');P.cap('It goes back first');sh('debt');P.into('norm');P.say('Close the');P.say('Then we close');P.bag('food','school','norm');P.bills('rent','food','car','light','else');end('Uncle Norman has his money back')
        # the first Shabbat after that has no television, and the console's row goes on working
        back();row('fshab');pg.wait_for_timeout(2500);sh('fshab');ok('tv' in look(None)['sold'],'the first Shabbat does not know')
    elif way=='less':
        P.into('food/');pg.wait_for_timeout(200);sh('half');P.say('Close the');P.bag('food');P.bills('rent','food','car','light','else');P.cap('catalogue');pg.wait_for_timeout(500);sh('catalogue');P.put('cash','car');P.cap('delivered');pg.wait_for_timeout(600);sh('new_car');P.tap('car');end('I drive a newer car');q=look('tisha');ok(q['food']==.5 and q['hon']=='' and q['treat']=='car' and q['car']=='new',f'the car is not new {q}')
        back();row('pay2');P.tap('pal');P.say('Yes, and then');pg.wait_for_selector('#shul .tp[data-g=p0]',state='attached');P.into('school/');P.say('Close the');P.say('Not this');P.bag('school');P.bills('rent','food','car','light','save','else');P.cap('catalogue');P.put('cash','guit');P.cap('hook');pg.wait_for_timeout(600);sh('guitar');P.tap('guit');end('a guitar')
        back();row('pay3');P.tap('pal');P.say('paid first');pg.wait_for_selector('#shul .tp[data-g=p0]',state='attached');P.into('norm','food','school');P.say('Close the');P.say('Then we close');P.bag('food','school','norm');P.bills('rent','food','car','light','else');P.cap('What goes?');P.tap('car');P.cap('little green one');pg.wait_for_timeout(700);sh('swap');P.tap('keys');P.cap('here are mine');pg.wait_for_timeout(500);sh('swapped');P.tap('green');end('the little green car');q=look('twins');ok(q['sold']=='car' and q['treat']=='guit' and q['car']=='green' and look('fshab')['car']=='new',f'not the little green car {q}')
    else:
        P.into('eruv');P.say('Close the');P.cap('before poles');sh('eruv_first');P.tap('eruv');P.into('food/','eruv/');pg.wait_for_timeout(200);sh('tenth');P.say('Close the');P.bag('food','eruv');P.bills('rent','food','car','light');P.tap('else');pg.wait_for_timeout(200);sh('paid');x=end('The eruv got R1 000');ok('tenth' not in x,'the review counts');q=look('tisha');ok(q=={'food':.5,'school':0,'eruv':.5,'hon':'','sold':'','treat':'','dry':0,'car':'mine'},f'saved wrongly {q}')
        # left halfway and come back
        back();row('pay1');P.envelopes();P.into('food');P.say('Close the');P.bag('food');P.cap('The rest');back();row('pay1');P.say('Carry on from there');P.bills('rent','food','car','light','else');end('The food fund got R2 000');q=look('tisha');ok(q['food']==1 and q['eruv']==0,f'played again, it counts twice {q}')
        # the bicycle goes, and pays for the next month too
        back();row('pay1');P.envelopes();P.into('food','school/');P.say('Close the');P.bag('food','school');P.bills('rent','food','car','light','else');P.cap('What goes?');P.tap('sell');P.tap('door');P.tap('bike');P.cap('two months');pg.wait_for_timeout(500);sh('bike_photo');P.tap('shut');P.say('back brake');P.say('See you');P.cap('is here for');P.tap('bike');pg.wait_for_timeout(600);sh('bike_goes');P.say('Go on');end('Ezra bought the bicycle')
        ok(look('purim')['sold']=='bike','the bicycle is still there');back();row('pay2');P.tap('pal');P.say('Yes, and then');pg.wait_for_selector('#shul .tp[data-g=p1]',state='attached');P.into('food','school/');pg.wait_for_timeout(200);ok('The money for the bicycle' in pg.inner_text('#cap'),'the bicycle does not pay for the second month')
    b.close();print(who,W,H,way,'ERRORS',E);assert not E
with sync_playwright() as p:
    for a in sys.argv[1:] or ['m,390,780,more','w,320,568,less','m,390,780,tenth']:
        w,x,y,z=a.split(',');run(p,w,int(x),int(y),z)
