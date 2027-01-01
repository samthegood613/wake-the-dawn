import sys,os
from taps import make
from playwright.sync_api import sync_playwright
# plays Rosh Chodesh: wrong answers first, then right. python3 tests/play_roshchodesh.py m,390,780 w,320,568
# Daniel catches the slip in time and packs his tefillin; Rachel davens at home at night, is late with the slip, says Hallel,
# and has no Musaf and no Kiddush Levanah. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];m=who=='m'
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    pg.evaluate(f"openYear('{who}','rc')")
    def sh(k):
        pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'rc_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,d.scrollHeight-d.clientHeight]}")
        if r[0]<-1 or r[1]<-1 or r[2]>2:E.append(f'{k} does not fit {r}')
    def ok(x,msg):
        if not x:E.append(msg)
    def has(t,msg):
        try:pg.wait_for_function('t=>(document.querySelector("#cap").innerText+document.querySelector("#panel").innerText).includes(t)',arg=t,timeout=8000)
        except Exception:E.append(f'{msg}: {cap()} | {pan()}')
    def see(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=60000)
    def v(k):see(k);pg.wait_for_timeout(150);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(150)
    def nxt(t=None):
        see('ok')
        if t:sh(t)
        v('ok')
    def press(q):pg.wait_for_selector(q,state='visible');pg.wait_for_timeout(150);pg.click(q);pg.wait_for_timeout(150)
    def btn(t,k=None):
        pg.wait_for_selector(f'#panel button:has-text("{t}")')
        if k:sh(k)
        press(f'#panel button:has-text("{t}")')
    def say(k):
        pg.wait_for_selector('#panel .lines');i=0
        while pg.query_selector('#panel .lines'):
            i+=1;sh(f'{k}{i}');press('#panel [data-n]')
    def wrong(k,t,right,shot=None):
        see(k)
        if shot:sh(shot)
        v(k);has(t,f'wrong {k}')
        if right:v(right)
    nxt('shabbat');see('sit');sh('stand_choice');wrong('sit','stood before the court','stand');btn('Amen','mevarchim');nxt('molad')
    pg.wait_for_selector('[data-d=tue]');sh('calendar')
    def day(d,t):press(f'[data-d="{d}"]');has(t,'day '+d)
    day('s27','That’s today');day('s29','last day of the old month');day('sa','He said Tuesday');sh('calendar_no');press('[data-d=tue]');nxt('starts')
    if m:nxt('monday')
    else:see('home');sh('where_maariv');v('home')
    nxt('maariv');nxt('forgot');see('retz');sh('maariv_q');wrong('retz','wasn’t declared at night',None);wrong('all','Not at Ma’ariv','on');nxt('left_it')
    if m:
        nxt('noa_buzz');press('#panel [data-r]:has-text("Is supper allowed")');pg.wait_for_selector('#panel [data-r=x]',state='visible');sh('noa');press('#panel [data-r=x]')
    else:
        nxt('tasks');see('wash');sh('jobs');wrong('wash','takes almost no effort',None);wrong('cook','Cooking is allowed','knit');nxt('job_done')
    if not m:see('shul');v('shul')
    see('rem');sh('knock');wrong('end','only just beginning','rem');nxt('no_interrupt')
    see('retz');sh('where_yaaleh');wrong('shema','offerings of Rosh Chodesh',None);wrong('modim','just before it','retz');say('yaaleh');nxt('finish_amidah');nxt('slip_intro')
    pg.wait_for_selector('[data-fix]');sh('quickly')
    if m:press('[data-fix]');nxt('caught')
    see('here');sh('in_modim');wrong('here','go back to Retzeh',None);wrong('all','only go back as far','back')
    wrong('back','feet have moved back','all','stepped_back');wrong('fine','Habit is strong','again','unsure');nxt('had_in_mind')
    see('ok');sh('hallel_intro');ok(('women’s festival' in cap())!=m,'festival: '+cap());nxt('hallel');see('sit');sh('how');wrong('sit','witnesses stand','stand');wrong('whole','two paragraphs','half','whole_half');wrong('no','Ashkenazi custom','yes','bracha_q');say('hallel')
    for i in range(5):
        if i==2:pg.wait_for_selector('#panel [data-n]');sh('psalms')
        press('#panel [data-n]')
    for i in range(4):
        if i==1:sh('hodu')
        press('#panel [data-n]')
    nxt('hallel_end')
    if m:
        nxt('before_musaf');see('head');sh('tef_first');wrong('head','last thing I put on',None);wrong('arm','comes off last','hand')
        btn('Unwind my hand','unwind_hand');btn('Lift it off','head_off');btn('Unwind my arm','arm_off')
        see('later');sh('away_q');wrong('later','respectful','away')
        for i in range(4):
            press('#panel [data-n]')
            if i==1:sh('winding')
        btn('Into the bag','wound')
        btn('Finish Musaf','musaf')
    else:nxt('across')
    see('fast');sh('food');wrong('fast','We don’t fast','make');see('usual');sh('supper');wrong('usual','add a special dish',None);v('chick' if m else 'pud')
    see('yes');sh('bread');v('yes' if m else 'no')
    btn('Spread a cloth');btn('Add flowers');sh('table');btn('Sit down to eat')
    K=make(pg,E,sh)
    if m:K.meal(1,['rc_treat','salad'],add=['Ya’aleh veYavo'],shot='meal');see('yes');wrong('yes','don’t repeat bentshing','no','forgot_bentsh')
    else:K.meal(0,[('salad','adamah'),('rc_treat','Shehakol')],shot='meal')
    if m:
        nxt('saturday');see('old');sh('wear');wrong('old','nicely dressed','nice')
        pg.wait_for_selector('[data-b]');sh('doorway');press('[data-b]');has('still a roof','roof');sh('roof')
        for i in range(3):press('[data-s]')
        sh('out');press('[data-b]');nxt('cloud');see('say');sh('covered');wrong('say','doesn’t count','wait')
        pg.wait_for_selector('[data-d=n13]');sh('nights');day('n12','Friday night');day('n16','Too late');day('n6','here to stay');sh('nights_no');press('[data-d=n13]');nxt('that_night')
        pg.wait_for_selector('[data-s]')
        for i in range(3):press('[data-s]')
        press('[data-b]');btn('Look again','cloud_again');see('now');sh('veil');v('now')
        see('sit');sh('stand_moon');wrong('sit','said standing','stand');btn('Look at the moon','look');say('moon');btn('Turn to the others','david')
        for k in 'abc':
            pg.wait_for_selector(f'#shul [data-g={k}]')
            if k=='b':sh('greet')
            pg.click(f'#shul [data-g={k}]');pg.wait_for_timeout(250)
        see('night');sh('answer');wrong('night','turns his words round','back');see('dance');sh('dance_q');v('dance');pg.wait_for_timeout(600);nxt('dancing')
    pg.wait_for_selector('#panel [data-b]');sh('end');lines=pg.eval_on_selector_all('#panel p','e=>e.map(x=>x.innerText)');ok(len(lines)==(3 if m else 2) and all(len(x)<=45 for x in lines),f'lines {lines}')
    ok('Saturday night' in lines[2] if m else not any(x in pan() for x in ('moon','Musaf')),f'end {pan()}')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:]:
        who,W,H=a.split(',');E+=run(b,who,int(W),int(H))
    b.close();print('ERRORS',E)
