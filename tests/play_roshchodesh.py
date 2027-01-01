import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Rosh Chodesh with my hands, mistakes first. python3 tests/play_roshchodesh.py m,390,780 w,320,568
# Daniel puts the words in as the ribbon passes, packs his tefillin, has bread, and blesses the moon when the cloud has gone. Rachel davens at home at night, leaves her knitting,
# is late with the words, says Hallel, and has no Musaf and no Kiddush Levanah. Prints ERRORS [] if all is well
def run(b,who,W,H):
    c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True);pg=c.new_page();pg.set_default_timeout(20000);E=[];n=[0];m=who=='m'
    pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    pg.evaluate(f"openYear('{who}','rc')")
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'rc_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect(),q=d.innerHTML!=='';return[q&&e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,q&&e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight,document.documentElement.scrollWidth-innerWidth]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2 or r[3]>0:E.append(f'{k} does not fit {r}')
    def ok(x,msg):
        if not x:E.append(msg)
    def has(t,msg=''):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=8000)
        except Exception:E.append(f'{msg or t}: {cap()} | {pan()}')
    def no(t):
        has(t)
        if not pg.evaluate("document.querySelector('#cap').classList.contains('no')"):E.append('no red outline: '+t)
    K=make(pg,E,sh);tap=K.tap
    # a real drag with a finger's worth of steps, from one thing to another thing or place. At first only the thing can be seen, so the place is looked up in the book of places below
    def drag(g,x,y):
        q=f'#shul .hnd[data-g="{g}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(200);r=pg.eval_on_selector(q,'e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}')
        t=pg.evaluate("([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[p.x,p.y]}",[x,y])
        pg.mouse.move(*r);pg.mouse.down();pg.mouse.move((r[0]+t[0])/2,(r[1]+t[1])/2,steps=5);pg.mouse.move(*t,steps=5);pg.mouse.up();pg.wait_for_timeout(260)
    def pull(t):
        q='#shul .tp[data-g=pull]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(300);sh(t)
        r=pg.eval_on_selector(q+' circle','e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}');pg.mouse.click(*r);pg.wait_for_selector(q,state='detached')
    def nxt(t=None):
        pg.wait_for_selector('#panel [data-v=ok]')
        if t:sh(t)
        K.go()
    def see(k):pg.wait_for_selector(f'#panel [data-v={k}]')
    def v(k):see(k);pg.wait_for_timeout(150);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(150)
    def page(k):pg.wait_for_selector('#panel [data-n]');sh(k);pg.click('#panel [data-n]')
    def bar(k=''):
        pg.wait_for_selector('#panel [data-hb]')
        if k:sh(k)
        pg.click('#panel [data-hb]');pg.wait_for_timeout(200)
    # the announcement, and the ring on the calendar
    tap('me','stand');page('mevarchim');nxt('molad')
    tap('s27','calendar');no('just ending');tap('s29');no('last day of the old month');tap('sa');no('He said Tuesday');sh('calendar_no');tap('tue');pg.wait_for_timeout(500);sh('ring');nxt('starts')
    # no moon yet. Ma'ariv, and the words left out
    tap('win','window');nxt('no_moon')
    if m:tap('door','to_shul');tap('me','gabbai')
    else:tap('book','where_maariv')
    tap('small','siddur');has('Hashem’s name');sh('small_print');tap('retz');no('wasn’t declared at night');tap('av');no('Not at Ma’ariv');sh('siddur_no');tap('close')
    if m:tap('phone','buzz');pg.wait_for_selector('#panel [data-r]:has-text("Is supper")');pg.click('#panel [data-r]:has-text("Is supper")');pg.wait_for_selector('#panel [data-r=x]',state='visible');sh('noa');pg.click('#panel [data-r=x]')
    else:
        pg.wait_for_selector('#shul .hnd[data-g=wash]',state='attached');drag('wash',450,690);no('almost no effort');sh('jobs_no');tap('cook');has('Cooking is allowed');tap('wash');sh('jobs_on');drag('knit',450,690);has('needles');sh('basket');tap('paint');has('planned');bar('basket2')
    tap('door' if m else 'door');tap('me','knock')
    pg.wait_for_selector('#shul .hnd[data-g=slip]',state='attached');sh('where_words');drag('slip',330,284);no('offerings of Rosh Chodesh');tap('slip');sh('slip_up');tap('modim');no('just before it');drag('slip',330,386);K.say('veYav')
    nxt('slip_intro');tap('slip','ribbon');has('Not yet')
    if m:
        has('That’s the end of Retzei');sh('ribbon2');pg.click('#shul .tp[data-g=slip]');nxt('caught')
    tap('modim');no('go back to Retzei');tap('av','in_modim');no('only go back');tap('small');tap('retz')
    tap('retz');no('feet have moved back');tap('close');no('has to be said');sh('stepped_back');tap('av');tap('small');has('thought about it');sh('sure');tap('close');no('Habit is strong');tap('av')
    # Hallel
    pg.wait_for_selector('#shul .tp[data-g=me]');has('Hallel');ok(('women’s festival' in cap())!=m,'festival: '+cap());tap('me','hallel');tap('h113');no('Ashkenazi custom');sh('hallel_no');tap('hbra');K.say('Hallel')
    tap('h114');no('in order');tap('h113');tap('h114','hallel2');tap('h115a');no('leave out two');sh('hallel_half');tap('h115b');tap('h116b');tap('h117','hallel3');tap('h118')
    for i in range(4):tap('hodu','hodu' if i==1 else '')
    tap('c4');no('right to left')
    for i in range(4):tap(f'c{i+1}','torah' if i==2 else '')
    bar('torah4')
    if m:
        tap('head','tef');no('the last thing I put on');tap('arm');no('comes off last');tap('hand');pull('tef_hand');tap('head','tef2');pull('tef_arm')
        tap('sid','wind');no('into their bag first');drag('arm',290,560);no('wind the strap')
        for k in('head','arm'):
            for i in range(3):tap(k)
            sh('wound_'+k)
            drag(k,290,560) if k=='head' else tap(k)
        sh('bagged');tap('sid');tap('me');page('musaf')
    else:nxt('across')
    # supper from the fridge
    pg.wait_for_selector('#shul .hnd[data-g=salad]',state='attached');sh('fridge');drag('salad',424,1060);bar();no('special dish');sh('supper_no');tap('fish');tap('chick' if m else 'pud');ok(pg.locator('#panel [data-hb]').count()==1,'no way to sit down')
    if m:drag('loaf',424,1060);has('a mitzvah')
    tap('cloth');tap('flowers');sh('laid');bar()
    if m:K.meal(1,['rc_treat','salad'],add=['Ya’aleh veYavo'],shot='meal');tap('top','bentsh_again');no('don’t repeat bentshing');tap('close')
    else:K.meal(0,[('salad','adamah'),('rc_treat','Shehakol')],shot='meal')
    if m:
        # Kiddush Levanah: cloud the first time; then I wait for the moon
        tap('old','wear');no('nicely dressed');tap('door')
        tap('moon','doorway');no('still a roof');sh('roof');tap('out');tap('moon');has('covered, it doesn’t count');sh('covered');tap('home')
        tap('n12','nights');no('Friday night');tap('n16');no('Too late');sh('nights_no');tap('n6');no('here to stay');tap('n13');pg.wait_for_timeout(500);sh('ringed');nxt('that_night')
        tap('out');ok(pg.get_attribute('#rcl','data-seen')=='0','the moon is not covered at first');sh('cloud');tap('moon');has('behind the cloud');pg.wait_for_function("document.querySelector('#rcl').dataset.seen==='2'",timeout=20000);sh('clear');tap('moon')
        tap('sid','look');K.say('moon')
        for i in range(3):
            tap('me','toes' if not i else '');pg.wait_for_timeout(700)
        page('david')
        for k in 'abc':tap(k,'greet' if k=='b' else '')
        pg.wait_for_timeout(300);sh('greeted');v('night');no('turns his words round');sh('answer');v('back');tap('dance','circle');pg.wait_for_timeout(900);sh('dancing');tap('home')
    pg.wait_for_selector('#panel [data-b]');sh('end');lines=pg.eval_on_selector_all('#panel p','e=>e.map(x=>x.innerText)');ok(len(lines)==(3 if m else 2) and all(len(x)<=45 for x in lines),f'lines {lines}')
    ok('Saturday night' in lines[-1] if m else not any(x in pan() for x in ('moon','Musaf')),f'end {pan()}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');c.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',')
        try:E+=run(b,who,int(W),int(H))
        except Exception as x:
            E.append(f'{a} stopped: {str(x)[:500]}')
            for c in b.contexts:
                for q in c.pages:q.screenshot(path=f'rc_stop_{who}.png');print(q.inner_text('#cap'))
    b.close();print('ERRORS',E)
