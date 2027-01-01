import sys,os,json
from yizkor_steps import yizkor
from kohanim_steps import called_up,birkat
from taps import make
from playwright.sync_api import sync_playwright
# plays the two doors: python3 tests/play_doors.py m,390,780 w,320,568
# The story must be exactly where it was after any practice, for both people. Prints ERRORS [] if all is well
ROWS='c1=mon c1=tue u=u_dav u=u_food u=u_kosher u=u_work u=u_noa u=u_words u=u_learn u=u_life c1=eruv c1=school c1=shop c1=fund c1=bank'.split()
DAY='sides eve koh rain suit wed mar tovel fshab honey twins food plates psoup hen stir check mez dvar tea gossip careful supper davened shiur kinds kel shop work lunch pay1 pay1b pay1c pay1d pay2 pay3'.split()
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    oth='mw'[who=='m'];url='file://'+os.path.abspath('index.html')
    def ok(x,m):
        if not x:E.append(m)
    def sh(k):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'd_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>[...document.querySelectorAll('#title.on #who>*,#panel .btn')].filter(e=>e.offsetParent).map(e=>[(e.innerText||e.className).slice(0,20),e.getBoundingClientRect()]).filter(([,q])=>q.left<-1||q.right>innerWidth+1||q.bottom>innerHeight-20).map(q=>q[0])");ok(not r,f'{k} off the screen {r}')
    story=lambda:pg.evaluate("()=>JSON.stringify(Object.entries({...localStorage}).filter(([k])=>k.startsWith('dawn_')&&!/^dawn_(p_|ch[wt]$|mute|quiet|slow|latePlan)/.test(k)).sort())")
    menu=lambda:pg.evaluate("document.querySelector('#menu').click()")
    pg.goto(url);pg.wait_for_selector('[data-yr]');ok(not pg.query_selector('[data-go]'),'carry on before anything has begun');sh('new')
    # nothing is open before the story begins, unless I say I've played before, and say it twice
    pg.click('[data-yr]');pg.wait_for_selector('[data-na]');sh('ask');pg.click('[data-na]');pg.wait_for_selector('[data-yr]');ok(pg.evaluate("localStorage.getItem('dawn_all')") is None,'opened without a yes')
    pg.click('[data-yr]');pg.click('[data-ya]');pg.click(f'[data-pw={who}]');s0=story()
    ok([b.split('=')[1] for b in ROWS]==pg.eval_on_selector_all('#who .yr button','e=>e.map(b=>b.dataset.u||b.dataset.c1)'),'the ten units, and the three rows before Shabbat');sh('daily')
    ok(pg.eval_on_selector_all('#who .yr button','e=>e.every(b=>b.getBoundingClientRect().height>=44&&b.scrollWidth<=b.clientWidth+1&&b.querySelector("small").innerText.length>10)'),'a row is too small, too wide or has no words')
    def opens(sel,k):
        pg.locator(sel).scroll_into_view_if_needed();pg.click(sel);pg.wait_for_timeout(1300);ok(not pg.is_visible('#title'),k+' does not open');ok(pg.inner_text('#cap')!='' or not pg.is_visible('#cap'),k+': an empty caption');menu();pg.wait_for_selector('[data-tb=day]')
    for k in ROWS:opens(f'[data-{k}]',k)
    # every part still opens on its own, from the page that is for us: index.html#parts
    pg.evaluate("location.hash='#parts'");pg.click('[data-tb=day]');ok(pg.locator('[data-c1],[data-late]').count()==len(DAY)+7,'a part is missing')
    for k in DAY:opens(f'[data-c1={k}]',k)
    pg.evaluate("history.replaceState(null,'',location.pathname)");pg.click('[data-tb=day]');ok(pg.locator('#who .yr button').count()==15,'the parts stay on the page')
    ok(story()==s0,'practice wrote to the story: '+story());pg.click('[data-tb=year]');sh('year');ok(pg.locator('[data-y]').count()>=10,'the year');pg.click('[data-bk]');ok(not pg.query_selector('[data-go]'),'practice counts as beginning')
    # my own Monday, stopped half way; then the other person's story; then practice; and mine is still there
    pg.click(f'#who [data-w={who}]');pg.wait_for_selector('#panel .btn');pg.evaluate("w=>{const s=JSON.parse(localStorage.dawn_save5);s.f.modeh=1;s.t=402;localStorage.dawn_save5=JSON.stringify(s)}",who) if pg.evaluate("localStorage.dawn_save5&&localStorage.dawn_save5!=='null'") else pg.evaluate("w=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:1,cup:false,f:{modeh:1},x:430,pose:'lie',log:{},help:[],got:[],L:.2,t:402}))",who)
    pg.reload();pg.wait_for_selector('[data-go]');ok('where I stopped' in pg.inner_text('[data-go]'),'no place kept');mine=pg.evaluate('localStorage.dawn_save5');sh('stopped')
    pg.click(f'#who [data-w={oth}]');pg.wait_for_timeout(1500);menu();pg.wait_for_selector('[data-yr]');ok(json.loads(pg.evaluate(f'localStorage.dawn_kept_{who}'))==json.loads(mine),'my morning was lost')
    s1=story();pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=mon]');pg.wait_for_timeout(1200);menu();pg.wait_for_selector('[data-tb=year]');pg.click('[data-tb=year]');pg.click('[data-y=rosh]');pg.wait_for_selector('.page');menu();pg.wait_for_selector('[data-bk]');ok(story()==s1,'practice moved the story');pg.click('[data-bk]')
    pg.click(f'#who [data-w={who}]');pg.wait_for_timeout(900);ok(pg.inner_text('#clk')=='06:42','I come back at '+pg.inner_text('#clk'));menu()
    # the story in order: Tuesday, then the seder, then Shavuot, and then as far as it goes
    pg.evaluate("w=>{localStorage.clear();localStorage.setItem('dawn_done_'+w+1,'true')}",who);pg.reload();pg.wait_for_selector('[data-go]');ok('Tuesday' in pg.inner_text('[data-go]'),'after Monday');sh('tuesday')
    pg.click('[data-yr]');pg.click('[data-tb=year]');ok(pg.is_disabled('[data-y=rosh]') and 'Later' in pg.inner_text('[data-y=rosh]'),'Rosh Hashanah opened too soon');sh('locked');pg.click('[data-bk]');pg.wait_for_selector('[data-go]')
    pg.evaluate("w=>localStorage.setItem('dawn_done_'+w+2,'true')",who);pg.reload();pg.click('[data-go]');ok('Payday' in pg.inner_text('[data-nx1]'),'after Tuesday');pg.evaluate("w=>localStorage.setItem('dawn_story_'+w,'[\"pay1\"]')",who);pg.reload();pg.click('[data-go]');ok('Shabbat' in pg.inner_text('[data-nx1]'),'after payday');sh('shabbat')
    pg.evaluate("w=>localStorage.setItem('dawn_story_'+w,'[\"pay1\",\"shab\",\"shday\",\"bank\",\"purim\",\"pay1b\",\"prep\",\"cham\"]')",who);pg.reload();pg.click('[data-go]');ok('seder' in pg.inner_text('[data-nx1]'),'after the search for chametz');sh('seder')
    pg.click('[data-nx1]');pg.wait_for_selector('.page');ok('seder' not in pg.evaluate(f"localStorage.getItem('dawn_story_{who}')"),'lived before the end');menu();pg.wait_for_selector('[data-go]');ok('seder' in pg.inner_text('[data-go]'),'the seder is still next')
    # Ezra's table, then the Ashkenazi one, and then the Omer
    for L,nk,t in((',"seder"','seder2','second seder'),(',"seder","seder2"','omer','Omer')):
        pg.evaluate("([w,l])=>localStorage.setItem('dawn_story_'+w,'[\"pay1\",\"shab\",\"shday\",\"bank\",\"purim\",\"pay1b\",\"prep\",\"cham\"'+l+']')",[who,L]);pg.reload();pg.click('[data-go]');ok(t in pg.inner_text('[data-nx1]'),f'{nk} is not next: '+pg.inner_text('[data-nx1]'));sh(nk)
    pg.evaluate("w=>{localStorage.setItem('dawn_story_'+w,'[\"pay1\",\"shab\",\"shday\",\"bank\",\"purim\",\"pay1b\",\"prep\",\"cham\",\"seder\",\"seder2\",\"omer\"]');localStorage.setItem('dawn_learnt_'+w,'[\"shav\"]')}",who);pg.reload();pg.click('[data-go]');ok('Shavuot' in pg.inner_text('[data-nx1]'),'after the seder');pg.click('[data-nx1]')
    v=lambda k:(pg.wait_for_selector(f'[data-v={k}]'),pg.wait_for_timeout(250),pg.click(f'[data-v={k}]'));nx=lambda:(pg.wait_for_selector('#panel [data-n]'),pg.wait_for_timeout(250),pg.click('#panel [data-n]'))
    # through the book, and then out of the shul's door and home to bed
    for _ in range(9):
        pg.wait_for_selector('.page,#panel [data-rm]')
        if pg.query_selector('#panel [data-rm]'):break
        nx();pg.wait_for_timeout(200)
    def hit(g):
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached');pg.wait_for_timeout(300);pg.locator(f'#shul .tp[data-g="{g}"]').dispatch_event('click')
    pg.wait_for_selector('#panel [data-rm=door]');pg.wait_for_function("document.querySelector('#fade').style.opacity!=='1'");pg.wait_for_timeout(400);pg.click('#panel [data-rm=door]');pg.wait_for_timeout(750);hit('door');hit('home')
    T=make(pg,E)
    if who=='m':called_up(pg,T,E)
    yizkor(pg,sh,E,'second day of Shavuot' if who=='w' else 'back in my seat');birkat(pg,T,E)
    pg.wait_for_selector('#panel [data-on]');sh('lived');ok(json.loads(pg.evaluate(f'localStorage.dawn_story_{who}'))==['pay1','shab','shday','bank','purim','pay1b','prep','cham','seder','seder2','omer','shav'],'not kept');pg.click('#panel [data-on]');pg.wait_for_selector('[data-nx1]');ok('Yom Tov' in pg.inner_text('[data-nx1]'),'after Shavuot');sh('sofar');pg.click('[data-an]');pg.wait_for_timeout(1000);ok(not pg.is_visible('#title'),'another day')
    print(f'{who} {W} {H} ERRORS',E);pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(b,w,int(W),int(H))
