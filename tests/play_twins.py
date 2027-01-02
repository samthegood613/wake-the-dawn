import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays the twins and the family car: python3 tests/play_twins.py m,390,780 w,320,568
# A wrong choice at every step. m says the brachot and buys the long car; w answers Amen and buys the people carrier.
# They're fetched from the hospital. Then the names: m takes two cards, changes the son's on Friday to one that he writes, and changes it again on Monday. w writes the daughter's with the letters on the page.
# Latin letters, digits, a tag and the other twin's name are refused, and what was written isn't in the testers' feedback. On Friday I ask Pieter about the pram. The candles (m four, w two), the blessing, Kiddush (m says it himself, w gives
# Daniel the cup) and the table, where our son cries. Hers is given on Shabbat in shul, and everyone comes to see them at the kiddush. His is on Tuesday at his brit, with the guests and the meal after it.
# m leaves in the middle of the brit and comes back. Prints ERRORS [] if all is well
# our daughter's name, our son's name, and the meal
def names(pg,who,W,ok,sh,tap,red,no,go,till,pages,cap,pan,T):
    m=who=='m';G,Gh=('Avigayil','אֲבִיגַיִל') if m else ('Rut-Miriam','רות מרים');B,Bh=('Uri’el','אוריאל') if m else ('Betzalel','בְּצַלְאֵל')
    def pick(k,n,wrong):
        pg.wait_for_selector('#panel .nm8');sh(k);ok(len(pg.query_selector_all('#panel [data-nm]'))==8,'not eight names');ok(pg.is_disabled('#panel [data-ch]'),'a name is chosen already')
        for x in(wrong,n):pg.click(f'#panel [data-nm]:has(b:text-is("{x}"))');pg.wait_for_timeout(120);ok(pg.inner_text('#panel [data-ch]')==x,f'{x} is not on the button')
        sh(k+'_on');pg.click('#panel [data-ch]')
    # the last card of the book: first what isn't allowed, and then the name itself
    def write(k,he,en,keys,other=None):
        nt=lambda:pg.inner_text('#panel .nt8');box=lambda:pg.input_value('#panel .in8');pg.wait_for_selector('#panel [data-wr]');pg.click('#panel [data-wr]');pg.wait_for_selector('#panel .kb8');sh(k+'_letters')
        ok(min(pg.evaluate("[...document.querySelectorAll('.kb8 button')].flatMap(e=>{const r=e.getBoundingClientRect();return[r.width,r.height]})"))>=40,'a letter is under 40')
        for x in('Abc','12','<b>'):pg.fill('#panel .in8',x);ok(box()=='' and 'Hebrew letters only' in nt() and pg.is_disabled('#panel [data-ok]'),f'{x} got in: '+box())
        pg.fill('#panel .in8','<i>שָׁלוֹם9</i>');ok(box()=='שלום',box());pg.fill('#panel .in8','א'*30);ok(len(box())==14 and 'as long' in nt(),'too long');pg.fill('#panel .in8','')
        if other:pg.fill('#panel .in8',other);pg.click('#panel [data-ok]');ok('other twin' in nt(),'the same name twice');pg.fill('#panel .in8','')
        if keys:
            for c in he+'ט':pg.click(f'#panel [data-k8="{c}"]')
            pg.click('#panel [data-k8=del]')
        else:pg.fill('#panel .in8',he)
        ok(box()==he,f'{box()} is not {he}');sh(k+'_hebrew');pg.click('#panel [data-ok]');pg.wait_for_selector('#panel [data-ok]:disabled');ok('English' in nt(),nt())
        for x in('<','9','שלום'):pg.fill('#panel .in8',x);ok(box()=='' and 'English letters only' in nt() and pg.is_disabled('#panel [data-ok]'),f'{x} got in: '+box())
        pg.fill('#panel .in8','<img src=x onerror=alert(1)>');ok('<' not in box() and '(' not in box() and '=' not in box(),box());pg.fill('#panel .in8',en.replace('’',"'"));ok(box()==en,box());sh(k+'_said');pg.click('#panel [data-ok]')
    kept=lambda:pg.evaluate("w=>localStorage.getItem('dawn_names8_'+w)",who)
    def amen(k,*w):
        pg.wait_for_selector('#panel [data-am]');sh(k)
        for x in w:ok(x in pan(),f'{k}: no {x}: '+pan())
        pg.click('#panel [data-am]');pg.wait_for_timeout(250)
    def says(want,k):
        pg.wait_for_selector('#panel .lines');sh(k,0);ok(pg.evaluate("document.querySelector('#panel').getBoundingClientRect().bottom<innerHeight-76"),k+' is low');return T.say(want)
    # Thursday: fetching them
    till('We take the twins home');sh('ward_home');tap('nurse');go('number is on their cards');tap('box');till('I give them to Sister');sh('biscuits');tap('nurse');till('looked after them')
    for k in(('girl','boy') if m else ('boy','girl')):tap(k);pg.wait_for_timeout(200)
    sh('in_seats');go('in h');till('The seats go in the back');sh('car_out');tap('girl');till('the strap is tight');tap('boy');sh('car_in');tap('car');till('Home.');sh('street_home');tap('piet');go('Which one is older');go('Knock if you need');tap('pal');go('chicken soup');sh('street_done');pg.click('#panel [data-v=ok]')
    till('The twins are home');sh('home_twins');no('phone','First I look up');no('names','First I look up');tap('book');pages('brit_book')
    till('Which day is the brit');sh('diary');no('d9','ninth day');sh('diary_no');no('d7','seventh day');no('d5','Shabbat is the fifth day');tap('d8');pg.wait_for_selector('#panel [data-v]');sh('diary_yes');ok('on Shabbat' in cap(),cap());go('eighth day')
    till('choose their names');sh('names_shelf');no('phone','First we choose');tap('names');
    if m:pick('girl_names',G,'Yael');pick('boy_names','Gidon','Natan');till(f'{G} and Gidon');sh('named');ok(kept()=='{"g":3,"b":3}','the names are not kept: '+kept())
    else:
        write('girl',Gh,G,1);pick('boy_names',B,'Natan');till(f'{G} and {B}');sh('named');ok(G in kept() and Gh in kept(),'the names are not kept: '+kept())
        pg.click('#panel [data-v=ch]');pg.wait_for_selector('#panel .nm8');ok(pg.inner_text('#panel [data-ch]')==G,'my name is not on the button');pg.click('#panel [data-ch]');pg.wait_for_timeout(200);ok(pg.inner_text('#panel [data-ch]')==B,'his name is not on the button');pg.click('#panel [data-ch]');till(f'{G} and {B}')
        w8=pg.evaluate("()=>{document.querySelector('#fbb').hidden=false;document.querySelector('#fbb').click();const t=document.querySelector('#fbk textarea');t.value='x';document.querySelector('#fbk [data-send]').click();const s=localStorage.getItem('dawn_fb');document.querySelector('#fbk [data-x]').click();localStorage.removeItem('dawn_fb');return s}")or'';ok('[name]' in w8 and G not in w8 and Gh not in w8,'the feedback has the name: '+w8)
    pg.click('#panel [data-v=ok]')
    till('I write to');sh('phone');no('book','I know the days now');no('names','chosen their names');tap('phone')
    pg.wait_for_selector('#panel [data-r]');sh('chat',0);pg.click('#panel [data-r="0"]');pg.wait_for_timeout(250);ok('is a mitzvah' in pg.inner_text('#why'),'invited: '+pan());sh('chat_no',0);pg.click('#panel [data-r="1"]');pg.wait_for_selector('#panel [data-r=x]:visible',timeout=9000);pg.wait_for_timeout(900);sh('chat_done',0);pg.click('#panel [data-r=x]')
    till('Friday. Tomorrow');sh('friday');no('phone','First I look up');
    if m:tap('names');pg.wait_for_selector('#panel .nm8');pg.click('#panel [data-ch]');pg.wait_for_timeout(200);write('boy',Bh,B,0,'אביגיל');till(f'{G} and {B}');ok(Bh in kept(),kept())
    tap('book');pages('pram_book')
    till('Pieter lives next door');sh('pieter');tap('piet');go('Could you push it');till('What time');sh('pieter_yes');go('Of course')
    till('almost time for the candles');sh('candles')
    if m:
        for g,t in(('more','for our daughter'),('cand','We have two children'),('more','for our son')):tap(g);pg.wait_for_timeout(200);ok(t in cap(),f'{g}: '+cap())
        sh('candles_four')
    tap('cand')
    if m:amen('candle_bracha','שֶׁל שַׁבָּת')
    else:says('Shabbat candles','candle_bracha')
    sh('lit');go('to shul to welcome');till('home from shul');sh('friday_night');ok(not pg.query_selector('#shul [data-g=phone]'),'a telephone on Shabbat');no('book','No books now')
    def bless(k,w,h):
        tap(k);till('I put my hands');sh('head_'+k);tap('head');t=says('I bless our',f'bless_{k}');ok(all(x in t for x in(w,h,'Yevarechecha Hashem','veyasem lecha shalom','פָּנָיו')),f'{k}: {t}');ok(G not in t and B not in t,'a name is said before its time');till('with the same words');sh('pal_blesses_'+k);go('with the same words')
    bless(*(('girl','Yesimech Elohim keSarah','אֱלֹהִים') if m else ('boy','Yesimcha Elohim ke’Efrayim','אֱלֹהִים')));till('Now our');sh('now_other');bless(*(('boy','Yesimcha Elohim ke’Efrayim','אֱלֹהִים') if m else ('girl','Yesimech Elohim keSarah','אֱלֹהִים')))
    till('blessed them both');sh('blessed');go('blessed them both')
    till('until the brit');sh('table');go('until the brit');ok('malachei hasharet' in says('Shalom Aleichem','shalom'),'Shalom Aleichem');till('Who says it');sh('who_kiddush');tap('me' if m else 'pal')
    till('I fill the cup');sh('kid_table');no('bread','until after Kiddush');no('cup','cup is empty');tap('wine');till('cup');pg.wait_for_timeout(300);sh('kid_full');tap('cup')
    if m:ok('mekadesh haShabbat' in says('Kiddush','kiddush'),'Kiddush')
    else:till('Yom hashishi');sh('pal_kiddush');amen('kid1','Yom hashishi');amen('kid2','borei peri hagafen');amen('kid3','mekadesh haShabbat')
    till('I drink' if m else 'holds the cup out');sh('cup_round');tap('pal')
    def cry():
        for _ in range(8):
            pg.wait_for_function("()=>document.querySelector('#panel [data-v=ok]')||document.querySelector('#cap').innerText.includes('crying')",timeout=20000)
            if 'crying' in cap():break
            pg.click('#panel [data-v=ok]');pg.wait_for_timeout(300)
        till('crying');sh('crying');tap('boy');till('walk up and down');sh('walking');tap('mum');go('getting cold');sh('held');go('just the same');pg.wait_for_selector('#shul .tp[data-g=chick]',state='attached');pg.wait_for_timeout(300)
    pg.wait_for_selector('#shul .tp[data-g=cup]',state='attached');pg.wait_for_timeout(900);sh('friday_meal',0);T.meal(1,['soup','chick'],add=('Retzei',),motzi=0 if m else 1,mid=cry,shot='fri')
    till('The twins are asleep');sh('asleep');go('The twins are asleep')
    till('Who pushes it');sh('gate');no('pram','no eruv');sh('gate_no');tap('piet');till('Good morning');sh('gate_yes');go('both asleep')
    if m:
        till('Everyone is here');sh('shul');go('the gabbai calls me');ok('Barchu' in says('My aliyah','aliyah'),'no Barchu');go('reads');ok('Torat emet' in says('After the reading','aliyah2'),'the second bracha')
    else:till('now it’s Daniel');sh('shul');tap('pram')
    amen('gabbai1','הַיּוֹלֶדֶת','Rachel');amen('gabbai2',Gh+' בַּת דָּנִיֵּאל',G+' bat Daniel');till('Mazal tov!');sh('girl_named');go(G+' bat Daniel')
    till('kiddush is ours');sh('kiddush');go('kiddush is ours');till('see the twins');sh('visitors');ok(not pg.query_selector('#panel [data-v=ok]'),'home before anything');tap('cake');says('Mezonot','mezonot')
    for i,(k,n) in enumerate([('leah',1),('kid',2),('rab',2),('levin',1),('josh',1),('pal',1),('piet',1)]):
        tap(k);pg.wait_for_selector('#panel [data-v]')
        for j in range(n):
            pg.wait_for_timeout(300);sh(f'hall_{k}{j}',0)
            if k=='leah':ok(('King David' if m else 'chose it together') in pan(),pan())
            if k=='josh':ok(B not in cap()+pan(),'his name is told early')
            pg.click('#panel [data-v=ok]');pg.wait_for_timeout(250)
    sh('hall_end');go('');says('Al Hamichyah','michyah')
    till('pushes the twins home');sh('home_again');go(G+' has her name')
    till('Monday evening');sh('monday')
    if m:pg.click('#panel [data-v=ch]');pg.wait_for_selector('#panel .nm8');ok(pg.inner_text('#panel [data-ch]')==B,'his name is not on the button');pg.click('#panel [data-ch]');till('nine tomorrow')
    ok(B in pg.inner_text('#cap'),cap());pg.click('#panel [data-v=ok]')
    SD=SAND.get((who,W),'norm' if m else 'rb');NM={'dadd':'My dad' if m else 'Daniel’s dad','dadr':'Rachel’s dad' if m else 'My dad','bow':'Grandpa','rb':'The Rabbi','norm':'Uncle Norman'};sn=NM[SD];lo=sn.replace('My ','my ').replace('The ','the ')
    till('Who do I ask to be the sandek');sh('choose');tap(SD);ok(sn in cap(),'the sandek answers: '+cap());sh('asked');go(sn)
    till('Ten men have come');ok(f'Only {lo} sits' in cap(),cap());sh('brit_all');go('Nine o’clock')
    if m:pg.wait_for_selector('#panel [data-v]');sh('kvatter');go('takes our son')
    else:till('the kvatters');sh('kvatter');DM='mumr' if SD=='dadd' else 'mumd';tap(DM)
    DM='mumr' if SD=='dadd' else 'mumd';DD='dadr' if SD=='dadd' else 'dadd';HO='norm' if SD=='bow' else 'bow'
    till('who brings him in');sh('father');go('She gives him to')
    if m:till('I take him');sh('take');no('ezra','First I take');tap(DD);till('Ezra will put');sh('mine');no('sand','First comes the chair');tap('ezra')
    else:till('He gives him to Daniel');sh('daniel');go('gives him to Ezra')
    pg.wait_for_selector('#panel [data-am]');amen('eliyahu','אֵלִיָּהוּ הַנָּבִיא')
    if m:
        till('Whose lap');sh('whose_lap');no('moh','He stands');tap('sand');till('The mitzvah is mine');sh('mohel');no('ezra','A mohel is');tap('moh');pg.wait_for_selector('#panel [data-v]');sh('ask')
        pg.click('#menu');pg.wait_for_selector('[data-c1=twins]');pg.click('[data-c1=twins]');pg.wait_for_selector('#panel [data-v=on]');pg.wait_for_timeout(300);pg.click('#panel [data-v=on]');till('beside the mohel');go('beside the mohel')
    else:till('’s lap');ok(lo in cap(),cap());sh('lap');go('asks the mohel')
    amen('al_hamilah','עַל הַמִּילָה')
    if m:says('Lehachnis','lehachniso');says('Shehecheyanu','shehecheyanu');amen('answer','Keshem','chuppah')
    else:amen('lehachniso','Avraham avinu');amen('shehecheyanu','shehecheyanu');says('We all answer','answer')
    till('The brit is done');sh('cup')
    if m:no(HO,'The cup is empty');tap('cup')
    else:go('The brit is done')
    amen('hagafen','hagafen');amen('koret','כּוֹרֵת הַבְּרִית');pg.wait_for_selector('#panel [data-v]');sh('his_name');go('What is his name');amen('boy_named',Bh+' בֶּן דָּנִיֵּאל',B+' ben Daniel')
    till(B+'. The chazan');sh('cup_to_her');tap('bride' if m else 'cup')
    if m:till('our son');sh('before_gomel');tap('bride');go('Rachel says Hagomel')
    else:till('I take him');sh('before_gomel');tap('groom');go('Hagomel')
    if m:amen('gomel','הַגּוֹמֵל');ok('yigmelech' in says('We all answer her','gomel_answer'),'the answer to her')
    else:ok('hagomel' in says('Hagomel','gomel'),'Hagomel');amen('gomel_answer','yigmelech')
    till('the table is being laid');sh('guests');tap('food');till('a plate for Pieter');sh('plate');tap('piet');go('Mazal tov!');till('there and back');sh('plate_given')
    for k,w in(('mum','asleep'),('moh','tomorrow morning')):tap(k);sh('g_'+k,0);go(w)
    sh('guests_end');pg.click('#panel [data-v=ok]');till('What do I tell them');sh('words');pg.click('#panel [data-v=him]');till('Our son is '+B);sh('word_him');pg.click('#panel [data-v=her]');till('Our daughter is '+G);pg.click('#panel [data-v=ty]');till('who was the sandek');sh('word_ty');pg.click('#panel [data-v=ok]')
    pg.wait_for_selector('#shul .tp[data-g=cup]',state='attached');pg.wait_for_timeout(900);sh('meal',0);ok(not pg.evaluate("document.body.innerText.includes('undefined')"),'undefined')
    def see(g):
        for _ in range(9):
            a=pg.evaluate("g=>{const e=document.querySelector(`#shul .tp[data-g=\"${g}\"]`);if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,innerWidth]}",g)
            if a and 24<a[0]<a[1]-24:break
            pg.locator('#shul .svl').nth(0 if a[0]<a[1]/2 else 1).click();pg.wait_for_timeout(450)
        tap(g)
    def mid():
        till('go round the tables');sh('round',0)
        for k in('rb','gran','bro','norm','leah','bow','dadr','dadd','noa','f6')[:10 if W==390 else 4]:
            see(k);till(':');sh('r_'+k,0);(pg.click('#panel [data-v=ok]') if pg.query_selector('#panel [data-v=ok]') else None);pg.wait_for_timeout(300)
        pg.wait_for_timeout(300);(pg.click('#panel [data-v=seat]') if pg.query_selector('#panel [data-v=seat]') else None)
    def ten():
        till('We need ten men');sh('ten',0);see('mumd');ok('It takes ten men' in cap() and red(),cap())
        for k in('groom','dadr','dadd','rb','norm','bro','chaz','ezra','bow','teal'):see(k)
        till('Ten words');go('Ten words')
    txt=T.meal(1,['soup','chick'],zimun=1,shot='meal',mid=mid,end=ten)
    for w in('yevarech avi hayeled','ba’al brit hamilah','rach hanimol'):ok(w in txt,'bentshing at a brit: '+w)
    return G,B
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    # whatever can be tapped is 44 across or more, between the words and the last 80, and nothing in the panel is cut off
    def fits(k):
        for e in pg.evaluate("""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();
          if(d.innerHTML){if(p.bottom>H-76)o.push('panel low '+p.bottom);if(d.scrollHeight-d.clientHeight>2)o.push('panel scrolls '+d.scrollHeight+'/'+d.clientHeight);if(cb&&p.top<cb-1)o.push('panel over the words');d.querySelectorAll('button').forEach(e=>{const r=e.getBoundingClientRect();if((r.height<44||r.width<44)&&!e.dataset.k8)o.push('small button '+e.innerText)})}
          else document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect();if(r.width<44||r.height<44)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-3||r.bottom>H-79||r.left<-3||r.right>innerWidth+3)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb].map(Math.round))});
          return o}"""):ok(0,f'{k}: {e}')
    def sh(k,fit=1):
        pg.wait_for_timeout(380);n[0]+=1;pg.screenshot(path=f'twins_{who}{W}_{n[0]:02d}_{k}.png')
        if fit:fits(k)
    def tap(g):
        q=f'#shul .tp[data-g={g}]';pg.wait_for_selector(q,state='attached');pg.wait_for_function("()=>!document.querySelector('#panel .page,#panel .lines')&&getComputedStyle(document.querySelector('#fade')).opacity<.05");pg.wait_for_timeout(250)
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
    T=make(pg,E);G,B=names(pg,who,W,ok,sh,tap,red,no,go,till,pages,cap,pan,T)
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan();ok('one bracha for the pair' in t and 'We said Hatov Vehametiv for the' in t and f'{G} got her name in shul' in t and f'{B} at his brit' in t and 'was the sandek' in t and not any(x in t for x in('Tamar','Natan')),'end: '+t)
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
SAND={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H,*sd=a.split(',');W=int(W);SAND.update({(who,W):sd[0]} if sd else {});E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
