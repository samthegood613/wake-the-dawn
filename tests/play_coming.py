import sys,os,re,datetime
from playwright.sync_api import sync_playwright
# the opening page on real dates: python3 tests/play_coming.py m,390,780 w,320,568. Prints ERRORS [] if all is well
# the date, the words that must be there, and the chapter that opens. Empty words mean that nothing is shown
D=[('2027-04-08','Pesach is in about two weeks, and Ezra has sent you a message','seder'),('2027-04-07','Pesach is in two weeks','seder'),
 ('2027-04-19','Pesach is in two days, and there’s chametz','cham'),('2027-04-21','Pesach begins this evening','seder'),('2027-04-22','',0),
 ('2026-12-04','Chanukah begins this evening','chan'),('2026-12-05','This evening is the second night of Chanukah','chan'),
 ('2026-12-11','This evening is the eighth night','chan'),('2026-12-12','The Tenth of Tevet is in eight days, and the fast','tevet'),('2026-12-18','is in two days','tevet'),('2026-12-19','The Tenth of Tevet begins tomorrow at daybreak','tevet'),('2026-12-20','Today is the Tenth of Tevet','tevet'),('2026-12-21','',0),('2027-03-22','Purim begins this evening','purim'),('2027-02-20','',0),
 ('2027-06-10','Shavuot begins this evening','shav'),('2027-10-01','Rosh Hashanah begins this evening','rosh'),('2027-10-02','',0),('2027-10-03','',0),('2027-10-04','Today is the Fast of Gedaliah','ten'),
 # 3 Tishrei is Shabbat in 2028, so the fast is on Sunday the 24th
 ('2028-09-23','The Fast of Gedaliah begins tomorrow at daybreak','ten'),('2028-09-24','Today is the Fast of Gedaliah','ten'),('2028-09-25','Yom Kippur is in','kip'),
 ('2027-10-05','Yom Kippur is in five days','kip'),('2027-10-18','It’s Chol Hamoed, and Simchat Torah is in five days','chm'),('2027-10-21','It’s Chol Hamoed, and Simchat Torah is in two days','chm'),('2027-10-22','Simchat Torah begins tomorrow evening','simt'),('2027-01-20','Tu Bishvat is in two days','tub'),('2027-05-24','Lag BaOmer begins this evening','omer'),
 ('2027-07-21','The time of the Three Weeks begins this evening','weeks'),('2027-07-17','The time of the Three Weeks is in four days','weeks'),
 ('2027-08-11','Tisha B’Av begins this evening','av'),
 # 9 Av is Shabbat in 2029, so the fast is on Sunday the 22nd
 ('2029-07-19','Tisha B’Av is in two days','av'),('2029-07-20','Tisha B’Av begins tomorrow evening','av'),('2029-07-21','Tisha B’Av begins this evening','av'),('2029-07-22','',0)]
# at 390 wide, every chapter is opened too
OFF="()=>[...document.querySelectorAll('#title.on #who>*,#title h1')].filter(e=>e.offsetParent).map(e=>[(e.innerText||e.className).slice(0,20),e.getBoundingClientRect()]).filter(([,q])=>q.left<-1||q.right>innerWidth+1||q.top<0||q.bottom>innerHeight-55).map(q=>q[0])"
# every day on the wall calendar must have its line
def missing():
    h=os.path.dirname(os.path.abspath(__file__));d=next(x for x in(h+'/src/items/',h+'/../src/items/') if os.path.isdir(x))
    wall=re.search(r'const luachDays = \[([\s\S]*?)\n\];',open(d+'wall-luach.js').read())[1];c=open(d+'coming-up.js').read()
    return [n for m,k,n in re.findall(r"\[(\d+),(\d+),'([^']+)'(?:,\d+)?\]",wall) if n!='Shemini Atzeret' and f"m:{m},d:{k},n:'{n}'" not in c]
def run(b,w,W,H):
    E=[];t=f'{w}{W}';c=b.new_context(viewport={'width':W,'height':H});pg=c.new_page();pg.set_default_timeout(15000)
    pg.on('pageerror',lambda e:E.append(str(e)[:200]));pg.route('**/fonts.*/**',lambda r:r.abort());url='file://'+os.path.abspath('index.html')
    pg.clock.set_fixed_time(datetime.datetime(2027,4,8,10));pg.goto(url);pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]')
    for d,words,k in D:
        pg.clock.set_fixed_time(datetime.datetime.fromisoformat(d+'T10:00'));pg.reload();pg.wait_for_selector('[data-yr]')
        q=pg.query_selector('.cmg');got=q.inner_text() if q else '';opens=bool(pg.query_selector('button.cmg'))
        if words not in got or (not words and got) or opens!=bool(k):E.append(f'{d}: {got} {opens}')
        if k and W==390:pg.click('[data-cm]');pg.click(f'[data-cw={w}]');pg.wait_for_function("()=>!document.querySelector('#title').classList.contains('on')")
    pg.clock.set_fixed_time(datetime.datetime(2027,4,8,10));pg.reload()
    E+=[x+' has no line on the opening page' for x in missing()]
    for s in('new','back'):
        pg.wait_for_selector('[data-cm]');pg.wait_for_timeout(400);pg.screenshot(path=f'cm_{t}_{s}.png');r=pg.evaluate(OFF)
        if r:E.append(f'{t} {s}: off the screen {r}')
        pg.evaluate("localStorage.setItem('dawn_done_m1','true')");pg.reload()
    pg.wait_for_selector('[data-cm]');pg.click('[data-cm]');pg.wait_for_timeout(300);pg.screenshot(path=f'cm_{t}_who.png')
    r=pg.evaluate(OFF)
    if r:E.append(f'{t} who: off the screen {r}')
    pg.click(f'[data-cw={w}]');pg.wait_for_timeout(500)
    if '453' not in pg.inner_text('#panel'):E.append(f'{t}: the wrong chapter opened')
    c.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        w,W,H=a.split(',')[:3]
        try:E+=run(b,w,int(W),int(H))
        except Exception as x:E.append(f'{a} stopped: {str(x)[:300]}')
    print('ERRORS',E);b.close()
