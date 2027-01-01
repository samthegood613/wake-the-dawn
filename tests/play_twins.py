import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays the twins and the family car: python3 tests/play_twins.py m,390,780 w,320,568
# A wrong choice at every step. m says the brachot and buys the long car; w answers Amen and buys the people carrier.
# Then the names: Tamar on Monday in shul, and Natan on Tuesday at his brit, with the meal after it. m leaves in the middle of the brit and comes back. Prints ERRORS [] if all is well
# our daughter's name, our son's name, and the meal
def names(pg,who,W,ok,sh,tap,red,no,go,till,pages,cap,pan,T):
    m=who=='m'
    def amen(k,*w):
        pg.wait_for_selector('#panel [data-am]');sh(k)
        for x in w:ok(x in pan(),f'{k}: no {x}: '+pan())
        pg.click('#panel [data-am]');pg.wait_for_timeout(250)
    def says(want,k):
        pg.wait_for_selector('#panel .lines');sh(k,0);ok(pg.evaluate("document.querySelector('#panel').getBoundingClientRect().bottom<innerHeight-76"),k+' is low');return T.say(want)
    till('The twins are home');sh('home_twins');no('phone','First I look up');tap('book');pages('brit_book')
    till('Which day is the brit');sh('diary');no('d9','ninth day');sh('diary_no');no('d7','seventh day');no('d5','Shabbat is the fifth day');tap('d8');pg.wait_for_selector('#panel [data-v]');sh('diary_yes');go('eighth day')
    till('I write to');sh('phone');no('book','I know the day now');tap('phone')
    pg.wait_for_selector('#panel [data-r]');sh('chat',0);pg.click('#panel [data-r="0"]');pg.wait_for_timeout(250);ok('is a mitzvah' in pg.inner_text('#why'),'invited: '+pan());sh('chat_no',0);pg.click('#panel [data-r="1"]');pg.wait_for_selector('#panel [data-r=x]:visible',timeout=9000);pg.wait_for_timeout(900);sh('chat_done',0);pg.click('#panel [data-r=x]')
    till('Monday morning');sh('shul')
    if m:go('calls me up');pg.wait_for_selector('#panel .lines');ok('Barchu' in says('My aliyah','aliyah'),'no Barchu');go('reads');ok('Torat emet' in says('After the reading','aliyah2'),'the second bracha')
    else:tap('pram');pg.wait_for_selector('#panel [data-am]')
    amen('gabbai1','הַיּוֹלֶדֶת','Rachel');amen('gabbai2','תָּמָר בַּת דָּנִיֵּאל','Tamar bat Daniel');till('Our daughter has her name');sh('tamar');go('Tamar')
    till('Ten men have come');sh('brit_all');go('nine o’clock')
    if m:pg.wait_for_selector('#panel [data-v]');sh('kvatter');go('My mother takes')
    else:till('the kvatters');sh('kvatter');tap('mum')
    till('who brings him in');sh('father');go('She gives him to')
    if m:till('I take him');sh('take');no('ez','First I take');tap('dad');till('Ezra will put');sh('mine');no('rab','First comes the chair');tap('ez')
    else:till('He gives him to Daniel');sh('daniel');go('gives him to Ezra')
    pg.wait_for_selector('#panel [data-am]');amen('eliyahu','אֵלִיָּהוּ הַנָּבִיא')
    if m:
        till('Whose lap');sh('whose_lap');no('moh','He stands');tap('rab');till('The mitzvah is mine');sh('mohel');no('ez','A mohel is');tap('moh');pg.wait_for_selector('#panel [data-v]');sh('ask')
        pg.click('#menu');pg.wait_for_selector('[data-c1=twins]');pg.click('[data-c1=twins]');pg.wait_for_selector('#panel [data-v=on]');pg.wait_for_timeout(300);pg.click('#panel [data-v=on]');till('beside the mohel');go('beside the mohel')
    else:till('Rabbi’s lap');sh('lap');go('asks the mohel')
    amen('al_hamilah','עַל הַמִּילָה')
    if m:says('Lehachnis','lehachniso');says('Shehecheyanu','shehecheyanu');amen('answer','Keshem','chuppah')
    else:amen('lehachniso','Avraham avinu');amen('shehecheyanu','shehecheyanu');says('We all answer','answer')
    till('The brit is done');sh('cup')
    if m:no('dad','The cup is empty');tap('cup')
    else:go('The brit is done')
    amen('hagafen','hagafen');amen('koret','כּוֹרֵת הַבְּרִית');pg.wait_for_selector('#panel [data-v]');sh('his_name');go('What is his name');amen('natan','נָתָן בֶּן דָּנִיֵּאל','Natan ben Daniel')
    till('Natan. The chazan');sh('cup_to_her');tap('rach' if m else 'cup');pg.wait_for_selector('#panel [data-v]');sh('before_gomel');go('our son')
    if m:amen('gomel','הַגּוֹמֵל');ok('yigmelech' in says('We all answer her','gomel_answer'),'the answer to her')
    else:ok('hagomel' in says('Hagomel','gomel'),'Hagomel');amen('gomel_answer','yigmelech')
    pg.wait_for_selector('#shul .tp[data-g=cup]',state='attached');pg.wait_for_timeout(900);sh('meal',0);ok(not pg.evaluate("document.body.innerText.includes('undefined')"),'undefined')
    T.meal(1,['salad','yoghurt'],zimun=1,shot='meal')
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    # whatever can be tapped is 44 across or more, between the words and the last 80, and nothing in the panel is cut off
    def fits(k):
        for e in pg.evaluate("""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();
          if(d.innerHTML){if(p.bottom>H-76)o.push('panel low '+p.bottom);if(d.scrollHeight-d.clientHeight>2)o.push('panel scrolls '+d.scrollHeight+'/'+d.clientHeight);if(cb&&p.top<cb-1)o.push('panel over the words');d.querySelectorAll('button').forEach(e=>{const r=e.getBoundingClientRect();if(r.height<44||r.width<44)o.push('small button '+e.innerText)})}
          else document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect();if(r.width<44||r.height<44)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-3||r.bottom>H-79||r.left<-3||r.right>innerWidth+3)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb].map(Math.round))});
          return o}"""):ok(0,f'{k}: {e}')
    def sh(k,fit=1):
        pg.wait_for_timeout(380);n[0]+=1;pg.screenshot(path=f'twins_{who}{W}_{n[0]:02d}_{k}.png')
        if fit:fits(k)
    def tap(g):
        q=f'#shul .tp[data-g={g}]';pg.wait_for_selector(q,state='attached');pg.wait_for_function("()=>!document.querySelector('#panel button')&&getComputedStyle(document.querySelector('#fade')).opacity<.05");pg.wait_for_timeout(250)
        r=pg.evaluate("q=>{const e=document.querySelector(q),t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return[x,y,!!h&&e.contains(h)]}",q)
        ok(r[2],f'{g} is covered by something');pg.mouse.click(r[0],r[1]);pg.wait_for_timeout(260)
    red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    def no(g,t):tap(g);ok(t in cap(),f'{g}: '+cap());ok(red(),f'{g} has no red outline')
    def yes(g,t):tap(g);ok(t in cap(),f'{g}: '+cap());ok(not red(),'red on a right answer: '+cap())
    def go(t):pg.wait_for_selector('#panel [data-v]');ok(t in cap(),f'not "{t}": '+cap());ok(not red(),'red on a right answer: '+cap());pg.click('#panel [data-v]');pg.wait_for_timeout(260)
    def till(t):pg.wait_for_function("t=>(document.querySelector('#cap').innerText+document.querySelector('#panel').innerText).includes(t)&&getComputedStyle(document.querySelector('#fade')).opacity<.05",arg=t,timeout=30000);pg.wait_for_timeout(350)
    def pages(k):
        pg.wait_for_selector('#panel .pg7');i=0
        while pg.query_selector('#panel .pg7'):i+=1;sh(f'{k}{i}');pg.click('#panel [data-nx]');pg.wait_for_timeout(250)
    def but(k,t):pg.wait_for_selector(f'#panel [data-v={k}]');pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(260);ok(t in cap(),f'{k}: '+cap());ok(red(),k+' has no red outline')
    def say(k,w):
        pg.wait_for_selector('#panel .lines');sh(k,0);a=pg.query_selector('#panel [data-all]')
        if a:a.click()
        ok(w in pan(),f'{w} is not said: '+pan());ok(pg.evaluate("document.querySelector('#panel').getBoundingClientRect().bottom<innerHeight-76"),'the words are low');pg.click('#panel [data-n]')
    me='me' if who=='m' else 'pal';pal='Rachel' if who=='m' else 'Daniel'
    pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=twins]')
    till('born this morning');sh('ward');no('phone','will phone us');no('door','will phone us');sh('ward_no');tap('siddur');pages('siddur');till('ringing');sh('rings');no('siddur','First I answer');tap('phone');pg.wait_for_selector('#panel [data-v]');sh('nurse');go('Come and see them')
    till('Our twins');sh('nursery');yes('boy','Our son');sh('boy');tap('girl');pg.wait_for_selector('#panel [data-v=hatov]');ok('Our daughter' in cap(),cap());sh('which');but('sheh','Hatov for the pair');sh('which_no');pg.click('#panel [data-v=hatov]')
    till('Who says it');sh('who');tap(me);say('hatov','hatov vehameitiv');pg.wait_for_selector('#panel [data-v]');sh('amen');go(f'{pal}: “Amen.”' if who=='m' else f'{pal} has said')
    till('come home tomorrow');sh('street');go('two seats and a pram');till('fit us all');sh('yard');no('small','too small for the pram');sh('yard_no');no('bak','one row of seats');tap('est' if who=='m' else 'van')
    till('paid for it');sh('key');tap('key');pg.wait_for_selector('#panel [data-v=hatov8]');sh('car_which');but('sheh8','belongs to both of us');sh('car_no');pg.click('#panel [data-v=hatov8]')
    till('Who says it');sh('car_who');tap('pal' if who=='m' else 'me');say('car_hatov','hatov vehameitiv');pg.wait_for_selector('#panel [data-v]');go('has said' if who=='m' else 'Amen')
    till('The seats go in the back');sh('load');no('car','aren’t in yet');yes('seats','facing the back');sh('seats_in');no('car','pram isn’t in');yes('pram','in the boot');till('Everything fits');sh('full');tap('car');till('Tomorrow we fetch');sh('home');go('Tomorrow we fetch')
    T=make(pg,E);names(pg,who,W,ok,sh,tap,red,no,go,till,pages,cap,pan,T)
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('one bracha for the pair' in t and 'We said Hatov Vehametiv for the' in t and 'Tamar got her name in shul' in t and 'Natan at his brit' in t,'end: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
