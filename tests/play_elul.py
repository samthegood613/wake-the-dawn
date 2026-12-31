import sys,os
from playwright.sync_api import sync_playwright
# plays Elul: wrong answers first, then right. python3 tests/play_elul.py m,390,780 w,320,568
# Daniel goes to his friend first and lets the shofar's lesson run; Rachel slips out and leaves people for Selichot. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    pg.evaluate(f"openYear('{who}','elul')")
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'el_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,m):
        if not x:E.append(m)
    def has(t,m):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=8000)
        except Exception:E.append(f'{m}: {cap()} | {pan()}')
    def v(k):pg.wait_for_selector(f'[data-v={k}]',timeout=60000);pg.wait_for_timeout(200);pg.click(f'[data-v={k}]');pg.wait_for_timeout(200)
    def see(k):pg.wait_for_selector(f'[data-v={k}]',timeout=60000)
    def nxt(t=None):
        see('ok')
        if t:sh(t)
        v('ok')
    def chat(t):pg.wait_for_selector(f'#panel [data-r]:has-text("{t}")');pg.wait_for_timeout(300);pg.click(f'#panel [data-r]:has-text("{t}")');pg.wait_for_timeout(300)
    def done():pg.wait_for_selector('#panel [data-r=x]',state='visible');pg.wait_for_timeout(300);pg.click('#panel [data-r=x]')
    def notes(*k):
        for x in k:pg.click(f'[data-it={x}]')
        pg.click('[data-go]');pg.wait_for_timeout(300)
    def press(q):pg.wait_for_selector(q,state='visible');pg.wait_for_timeout(250);pg.click(q);pg.wait_for_timeout(250)

    def mum():
        see('sis');sh('mum_how');v('sis');has('best to ask myself','sister');v('me')
        chat('anything I’ve done');has('doesn’t say what I did','general to Imma');chat('bad time');has('asking about what I did','about her');sh('mum_chat');chat('short with you');pg.wait_for_selector('#panel [data-r=x]',state='visible');sh('mum_yes');done()
    def friend(night,again):
        see('pay');sh('door');v('sorry');has('paid back first','sorry before money');v('pay')
        pg.wait_for_selector('[data-it=a]');sh('notes');notes('a','b');has('I owe R200','too little');sh('too_little');notes('c','d');has('only owe R200','too much');notes('d');
        pg.wait_for_selector('[data-gave]',state='attached');ok(pg.get_attribute('[data-gave]','data-gave')=='100,50,50','the notes shown: '+str(pg.get_attribute('[data-gave]','data-gave')))
        see('gen');sh('paid');v('gen');has('I name it','general to friend');v('name');nxt('not_ready')
        see('three');sh('what_now');v('stop');has('isn’t the end','stop');v('argue');has('still hurt','argue');v('three')
        pg.wait_for_selector('[data-it]');sh('three_people');k=pg.eval_on_selector_all('[data-it]','e=>e.map(x=>x.dataset.it)')
        notes(k[0],k[1]);has('three people to come','two people');notes(k[2],k[3]);has('Three people come','four people');notes(k[3])
        nxt('with_three');nxt()
        see('one');sh('how_many');v('one');has('more than once','once');v('ever');has('done my part','for ever');v('three')
        see(again);sh('again');v(again)
        if again=='go':nxt('second');nxt('forgiven')
        else:nxt('left_it')
    def talk():
        see('some');sh('talk');v('all');has('would only hurt','all of it');v('none');has('Not knowing','nothing');v('some');nxt('talk_yes');see('well');v('quiet');has('speak well','quiet');v('well');nxt()

    nxt('morning');see('go');sh('shofar_choice')
    if who=='m':
        v('stay');pg.wait_for_selector('#panel .blast');sh('shofar');nxt('wake_up')
    else:v('go');nxt('slipped')
    see('p27');sh('pages')
    if who=='m':v('p24');has('earth is Hashem','24');v('p145');has('Ashrei','145')
    v('p27')
    for i in range(5):
        press('#panel [data-n]')
        if i==3:sh('verse')
    nxt('notebook_intro')
    see('mum');sh('notebook');v('all');has('means little','everyone');sh('all_no')
    if who=='m':
        v('pal');friend(0,'go')
        see('mum');ok(pg.query_selector('[data-v=pal]') is None,'friend still listed');v('mum');mum();see('done');sh('notebook_left');v('done')
    else:
        v('mum');mum();see('talk');v('talk');talk();see('done');v('done')
    nxt('buzz');chat('too late');has('shouldn’t be cruel','refuse');sh('thandi')
    chat('in a few days' if who=='m' else 'Of course');done()
    if who=='m':nxt('after_thandi')
    pg.wait_for_selector('[data-d="06"]');sh('calendar')
    def day(d,t,m):press(f'[data-d="{d}"]');has(t,m)
    day('02','Saturday night','weeknight');day('11','at least four days','too late');day('16','has come','after');sh('calendar_no');press('[data-d="06"]');nxt('four_days')
    see('ten');sh('when');v('ten');has('before midnight','ten');v('dawn' if who=='m' else 'shach');nxt('alarm')
    for i in range(3):
        press('[data-w]')
        if i==1:sh('walk')
    nxt('selichot_shul');see('stand');sh('stand');v('stand' if who=='m' else 'some')
    pg.wait_for_selector('.page');sh('tehillim65');press('#panel [data-n]');pg.wait_for_function("document.querySelector('#panel').innerText.includes('Daniel')");sh('daniel9');press('#panel [data-n]');nxt('thirteen')
    if who=='m':
        see('go');ok('Ari' in cap(),'Ari at Selichot: '+cap());sh('skipped');v('go');talk()
    else:
        see('go');ok('R200' in cap(),'money at Selichot: '+cap());sh('skipped_money');v('go');friend(1,'later')
    nxt('tashlich');see('tap');sh('where');v('tap');has('tap isn’t that','tap');v('sea' if who=='m' else 'stream');nxt('water')
    if who=='w':see('watch');sh('say_or_watch');v('watch')
    else:
        pg.wait_for_selector('.page');sh('michah');press('#panel [data-n]');see('shake');sh('shake_choice');v('shake');pg.wait_for_timeout(700);sh('shaking')
    nxt('by_water')
    see('mel');sh('third')
    v('kel');has('rest of the year','kel');v('mel');nxt('old_words');pg.wait_for_selector('[data-fix]');sh('quickly')
    if who=='w':press('[data-fix]');nxt('caught')
    else:
        pg.wait_for_selector('[data-bk]',timeout=12000);sh('start_again');press('[data-bk]');nxt('again_from_start')
    see('fine');sh('unsure');v('fine');has('Habit is strong','probably');v('again');nxt('thought_first')
    if who=='m':nxt();chat('I forgive you');done()
    v('chick' if who=='m' else 'money');has('my atonement','kapparot');nxt('kapparot')
    pg.wait_for_selector('#panel [data-b]');sh('end');t=pan()
    for want in (('paid Ezra back','asked Imma and Ari') if who=='m' else ('paid Noa. I have more','asked Imma and Leah')):ok(want in t,'end: '+t)
    lines=pg.eval_on_selector_all('#panel p','e=>e.map(x=>x.innerText)');ok(len(lines)==3 and all(len(x)<=45 for x in lines),f'lines {lines}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
