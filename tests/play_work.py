"""The work meeting on Tuesday: python3 tests/play_work.py m,390,780 w,320,568
Megan asks to meet at 7:30, at the time of Shacharit, and I answer her before I daven.
Daniel tries the early meeting first, is given the reason, and asks her to move it; then he leaves for shul. (Shacharit itself is played by play_mornings.)
Rachel has no clash (Sam): Megan asks her for 8:30, she says yes, and davens at home.
Both then go to the meeting. On the board I pin the days I'm away (two wrong places first), and find room for the team's cards, dragging some and tapping others.
Then I try to pin up the painter's card without a word, hear why not, and tell Adam; one wrong way of saying it comes first. Then the practice chapter, from its row.
Prints ERRORS [] if all is well"""
import sys,os,shutil
from taps import make
from door_map import door_map,go,AT,END
from playwright.sync_api import sync_playwright
def run(p,who,W,H):
    b=p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"));pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600);t=f'work_{who}{W}';n=[0];click=pg.click;m=who=='m'
    def ok(x,k):
        if not x:E.append(k)
    def sh(k):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>[document.querySelector('#panel').getBoundingClientRect().bottom,innerHeight,(document.querySelector('#panel .ms1')||{clientHeight:999}).clientHeight]")
        if o[0]>o[1]-76:E.append(k+' low '+str(o))
        if o[2]<84:E.append(k+' messages squeezed '+str(o))
    K=make(pg,E,sh);cap=lambda:pg.inner_text('#cap')
    def drag(k,to):
        # I hold it, carry it, and let go over the place. The middle of a place is asked for while I'm holding
        pg.wait_for_timeout(250);a=pg.locator(f'#shul .hnd[data-g="{k}"]').bounding_box();x,y=a['x']+a['width']/2,a['y']+a['height']/2
        K.tap(k) if k!='card' else None;r=pg.evaluate("t=>{const e=document.querySelector(`#shul .tp[data-g=\"${t}\"]`);const b=(e||document.querySelector('#shul image')).getBoundingClientRect();return e?[b.left+b.width/2,b.top+b.height/2]:[b.left+b.width*.637,b.top+b.height*.43]}",to);K.tap(k) if k!='card' else None
        pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move((x+r[0])/2,(y+r[1])/2,steps=5);pg.mouse.move(r[0],r[1],steps=5);pg.mouse.up();pg.wait_for_timeout(350)
    def begin(f):
        pg.evaluate("""([w,x])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:2,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,made:1,ph:1,chat:{shul:0,mom:0,friend:0,pal:0},...x},x:1700,pose:'up',log:{},help:[],got:[],L:.5,t:388}))""",[who,f]);pg.reload();pg.wait_for_timeout(900);click('#who [data-go]');pg.wait_for_timeout(700)
    def early():  # before davening the door still asks
        if not pg.query_selector('.hs[data-h=door]'):pg.locator('.hs[data-h=x_living2],.hs[data-h=x_living]').first.dispatch_event('click');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300)
    def door():
        if not pg.query_selector('.hs[data-h=door]'):pg.locator('.hs[data-h=x_living2],.hs[data-h=x_living]').first.dispatch_event('click');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        door_map(pg)
    def seen(k):
        r=pg.evaluate("()=>{const r=document.querySelector('#shul .tp[aria-label=Work]').getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect(),p=document.querySelector('#panel').getBoundingClientRect();return [r.top+r.height/2,c.bottom,p.top]}")
        if not r[1]<r[0]<r[2]:E.append(k+' out of sight '+str(r))
    V=lambda k:(pg.wait_for_selector(f'#panel [data-v={k}]',timeout=60000),click(f'#panel [data-v={k}]'),pg.wait_for_timeout(250))
    def why(k,x):
        V(k);c=pg.inner_text('#cap');sh('why_'+k)
        if x not in c:E.append(f'{k}: {c}')
    def reply(i,theirs):
        click(f'#panel [data-r="{i}"]');pg.wait_for_timeout(1900);x=pg.inner_text('#panel .ms1');ok(theirs in x,f'Megan: {x}')
    def meeting(sub):
        pg.wait_for_selector('#shul .tp[aria-label="Work"]',state='attached',timeout=30000);pg.wait_for_timeout(600);sh('map');seen('work');pg.locator('#shul .tp[aria-label="Work"]').dispatch_event('click')
        pg.wait_for_selector('#shul .tp[data-g=board]',state='attached',timeout=60000);pg.wait_for_timeout(600);c=pg.inner_text('#cap');print(' ',c.replace('\n',' | '));ok(sub in c,'at work: '+c);ok('Lior' not in c,'Lior');sh('room');K.tap('board')
        c=pg.inner_text('#cap')
        # the board: my days first
        sh('board');ok('away' in cap(),'the board: '+cap());K.tap('diary');ok('Erev Pesach' in cap() and 'Shabbat' in cap(),'diary: '+cap());sh('diary')
        put=lambda k,s:(K.tap(k),K.tap(s))
        put('shab','13p');ok('before sunset' in cap(),'Shabbat on Thursday: '+cap());sh('board_no');drag('shab','14p');ok('clients can come' in cap(),'clients stay: '+cap());sh('board_shab')
        put('erev','22a');ok('midday' in cap(),'Erev Pesach in the morning: '+cap());put('erev','stock');drag('yt1','23a');ok('my days too' in cap() or 'move the office' in cap(),'Yom Tov: '+cap());put('yt2','24a');sh('board_mine')
        # then the team's cards
        put('clients','10a');ok('Monday has gone' in cap(),'yesterday: '+cap());put('clients','14p');ok('before sunset' in cap(),'over Shabbat: '+cap());drag('clients','13a');ok('ring the clients' in cap(),cap())
        put('move','12p');ok('daughter' in cap(),'over Leila: '+cap());put('move','20a');drag('stock','11a');sh('board_done');click('#panel [data-hb]')
        # the painter
        pg.wait_for_selector('#shul .tp[data-g=card]',state='attached');pg.wait_for_timeout(300);ok('painter' in cap(),'no painter: '+cap());sh('painter');put1=drag if m else None
        if m:drag('card','board')
        else:K.tap('card')
        ok('protect' in cap(),'silent: '+cap());sh('silent');K.tap('adam')
        sh('how');why('all' if m else 'more','exaggerate' if m else 'only what');V('fact');c=cap();ok('only what they needed' in c,c);sh('thanks');K.tap('card');sh('asked');V('ok');pg.wait_for_timeout(1500)
    # the morning, before davening: Megan's note is there
    begin({} if m else {'siddur':1})
    if m:pg.wait_for_selector('#nxt.on [data-go1]');ok('Megan' in pg.inner_text('#nxt'),'note: '+pg.inner_text('#nxt'));sh('note');click('#nxt [data-go1]')
    else:ok(not pg.is_visible('#nxt.on'),'a note, with no clash');pg.evaluate("document.querySelector('#phb').click()");click('#panel [data-ms]');click('.ln[data-c=work]')
    pg.wait_for_selector('#panel [data-r]');ok(('7:00' in pg.inner_text('#why'))==m,'the time of Shacharit');sh('message')
    if m:
        click('#panel [data-r="1"]');x=pg.inner_text('#why');ok('minyan' in x and 'Tefillah 2:4' in x,'no reason: '+x);ok(pg.is_disabled('#panel [data-r="1"]'),'sent anyway');sh('why_home')
        ok(pg.evaluate("JSON.parse(localStorage.dawn_save5).f.chat.work")is None,'kept the wrong reply');reply(0,'8:30 is fine')
        x=pg.inner_text('#why');ok('real loss' in x and 'Tefillah 2:4' in x,'note: '+x)
    else:
        ok(pg.locator('#panel [data-r]').count()==1,'a choice, with no clash');reply(0,'See you then');x=pg.inner_text('#panel');ok('7:30' not in x and 'Peninei' not in x,'a clash: '+x)
    ok(not pg.query_selector('#panel [data-ms2],#panel [data-wk]'),'work before davening');sh('answered')
    click('#panel [data-hm]');click('#panel [data-td]');x=pg.inner_text('#panel .app');ok('A planning meeting' in x and '8:30' not in x and 'After davening' in x,'to do: '+x);sh('todo');click('#panel [data-x]')
    ok(not pg.is_visible('#nxt.on'),'the note is still there')
    if m:
        # out of the door, and to shul
        early();click('#panel [data-c]');pg.wait_for_selector('#panel [data-g2]',timeout=30000);pg.wait_for_timeout(500);sh('street');click('#panel [data-g2]');pg.wait_for_selector('#you',state='attached',timeout=20000);pg.wait_for_timeout(600);sh('shul')
        pg.evaluate("()=>{const s=JSON.parse(localStorage.dawn_save5);s.f.davened=1;s.t=475;s.x=1700;localStorage.dawn_save5=JSON.stringify(s)}");pg.reload();pg.wait_for_timeout(900);click('#who [data-go]');pg.wait_for_timeout(700)
    else:
        # at home, or in shul: the door asks as it always does
        early();click('#panel [data-c]');pg.wait_for_selector('#panel [data-b]');ok('Megan' not in pg.inner_text('#panel'),'door: '+pg.inner_text('#panel'));sh('door');click('#panel [data-a]');pg.wait_for_selector('#panel .lines',timeout=20000);sh('daven')
        while pg.query_selector('#panel .lines'):pg.locator('#panel [data-all]' if pg.query_selector('#panel [data-all]') else '#panel [data-n]').first.click();pg.wait_for_timeout(80)
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('davened at home')",timeout=40000);sh('davened')
        pg.locator('.hs[data-h=books]').dispatch_event('click');pg.wait_for_timeout(3500)
    # after davening: the meeting is on my list, and Megan's chat takes me there
    pg.wait_for_timeout(500)
    door();ok('the meeting' in pg.text_content('#shul') and pg.query_selector(AT('work')),'not at the door');go(pg,'home');pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('#phb').click()");pg.wait_for_selector('#panel [data-td]');click('#panel [data-td]');x=pg.inner_text('#panel .app');ok('At work, 8:30' in x,'to do: '+x);sh('todo2')
    click('#panel [data-hm]');click('#panel [data-ms]');sh('list');click('.ln[data-c=work]');pg.wait_for_selector('#panel [data-ms2=work]');sh('go');click('#panel [data-ms2=work]')
    ok(not pg.query_selector('.page'),'sent to the bookshelf first')
    meeting('davened at shul, and Megan moved the meeting to 8:30' if m else 'planning two weeks')
    print(' ',pg.inner_text('#cap'));sh('home')
    s=pg.evaluate("JSON.parse(localStorage.dawn_save5)");ok(s['f'].get('work'),'not saved');ok(s['log'].get('work')=='hint','log: '+str(s['log']))
    ok(pg.evaluate(f"localStorage.dawn_worked_{who}")=='1','worked_ not kept')
    pg.evaluate("document.querySelector('#phb').click()");click('#panel [data-ms]');click('.ln[data-c=work]');ok(not pg.query_selector('#panel [data-ms2=work]'),'offered twice');click('#panel [data-x]')
    # the review says what I chose and did
    door();click(END);pg.wait_for_selector('#panel [data-g]',timeout=30000);x=pg.inner_text('#panel');ok(('moving the meeting to daven at shul' in x)==m and 'painter' in x,'review: '+x);sh('review')
    # answered only after davening: one reply, which says what I did
    begin({'davened':1} if m else {'davened':1,'home':1});pg.evaluate("document.querySelector('#phb').click()");click('#panel [data-ms]');click('.ln[data-c=work]');pg.wait_for_selector('#panel [data-r]');ok(pg.locator('#panel [data-r]').count()==1,'more than one reply');sh('late')
    reply(0,'8:30 is fine' if m else 'See you then');ok(pg.query_selector('#panel [data-ms2=work]'),'no way to work');sh('late2');click('#panel [data-x]')
    # the practice chapter: the reply, and then the meeting
    pg.evaluate("()=>{localStorage.clear();localStorage.setItem('dawn_all','true')}");pg.reload();pg.wait_for_selector('[data-yr]');click('[data-yr]');click(f'[data-pw={who}]');click('[data-tb=day]')
    x=pg.inner_text('[data-c1=work]');ok(('Megan wants to meet during Shacharit' if m else 'the painter') in x,'row: '+x);pg.locator('[data-c1=work]').scroll_into_view_if_needed();pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_row.png')
    click('[data-c1=work]');pg.wait_for_selector('#panel [data-r]');sh('chapter');reply(0,'8:30 is fine' if m else 'See you then');pg.wait_for_selector('#panel [data-wk]');sh('chapter2');click('#panel [data-wk]')
    meeting('davened at shul, and Megan moved' if m else 'planning two weeks')
    b.close()
    print(who,W,H,'ERRORS',E)
    assert not E
with sync_playwright() as p:
    for arg in sys.argv[1:] or ['m,390,780','w,320,568']:
        who,w,h=arg.split(',')
        run(p,who,int(w),int(h))
