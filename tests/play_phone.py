import sys,os
from playwright.sync_api import sync_playwright
# plays the messages that come after davening: python3 tests/play_phone.py m,390,780 w,360,640
# add 1, 2, 3 or 4 to play one part only (m,390,780,2), so the parts can run side by side
# every wrong reply first (it must not be sent), then the right one. Prints ERRORS [] if all is well
def run(p,who,W,H,part=0):
    on=lambda k:part in(0,k)
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_timeout(600);t=f'p_{who}{W}_{part}';n=[0]
    def sh(k):
        n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>[document.querySelector('#panel').getBoundingClientRect().bottom,innerHeight,(document.querySelector('#panel .ms1')||{clientHeight:999}).clientHeight]")
        if o[0]>o[1]-76:E.append(k+' low '+str(o))
        if o[2]<84:E.append(k+' messages squeezed '+str(o))
    def begin(day,f={}):
        pg.evaluate("""([w,d,x])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{},...x},x:1700,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day,f]);pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(700)
    def door():
        if not pg.query_selector('.hs[data-h=door]'):pg.click('#go');pg.click('#panel [data-r=living]');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300)
    def msgs():pg.wait_for_selector('#panel [data-ms]');pg.wait_for_timeout(200)
    bubbles=lambda:pg.locator('#panel .bub').count()
    def reply(i,wrong=()):
        for w in wrong:
            k=bubbles();pg.click(f'#panel [data-r="{w}"]');pg.wait_for_timeout(250);print('  ',pg.inner_text('#why'))
            if bubbles()!=k:E.append('a wrong reply was sent')
            if not pg.locator(f'#panel [data-r="{w}"]').is_disabled():E.append('wrong reply still open')
            sh(f'no{w}')
        pg.click(f'#panel [data-r="{i}"]');pg.wait_for_timeout(1700);sh('sent')
    def todo():pg.click('#panel [data-hm]');pg.click('#panel [data-td]');sh('todo');s=pg.inner_text('#panel .app').replace('\n',' | ');print('  ',s);return s
    def end():
        pg.click('#panel [data-x]');pg.wait_for_timeout(300);door();pg.click('#panel [data-a]');pg.wait_for_selector('#panel [data-g]');s=pg.inner_text('#panel');sh('review');print('  ',s.split('Still to')[0].replace('\n',' '));return s
    def has(s,x):
        if x not in s:E.append('missing: '+x)
    if on(1):begin(1);door();sh('door');pg.click('#panel [data-ph]');msgs();sh('home');pg.click('#panel [data-c=fund]');sh('fund');reply(0,(1,2));has(todo(),'Tzedakah');has(end(),'food fund')
    for pick,word in((0,'Cook supper'),(1,'kosher restaurant'),(2,'Ask my Rabbi')):
        if not on(3 if pick else 2):continue
        pg.evaluate(f"localStorage.setItem('dawn_fund_{who}','1')");begin(2)
        if pick==0:
            door();sh('door2');pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]');sh('list')
            pg.click('#panel [data-c=fund]');sh('fund2');has(pg.inner_text('#panel .ms1'),'went out');pg.click('#panel [data-bk]')
            pg.click('#panel [data-c=gossip]');sh('gossip');reply(2,(0,1));pg.click('#panel [data-c=leah]');sh('leah');reply(2,(0,1));pg.click('#panel [data-bk]')
        else:door();pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]')
        pg.click('#panel [data-c=supper]');sh('supper');reply(1,(0,));reply(pick);has(todo(),word)
        if pick==0:s=end();[has(s,x) for x in('Josh','Leah','Kim')]
    # saying no to supper is allowed, and closes the conversation. Leaving mid-way keeps your place
    if on(4):
        begin(2);door();pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]');pg.click('#panel [data-c=supper]');reply(2)
        if pg.query_selector('#panel [data-r]'):E.append('supper stayed open')
        if 'Kim' in todo():E.append('supper on the list after no')
        begin(2,{'ask':{'supper':[1]}});door();pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]');pg.click('#panel [data-c=supper]');sh('half');has(pg.inner_text('#panel'),'kosher restaurant')
        # nothing arrives before davening
        begin(2,{'davened':0});pg.locator('.hs[data-h=phone]').dispatch_event('click') if pg.query_selector('.hs[data-h=phone]') else (pg.click('#go'),pg.click('#panel [data-r=bed]'),pg.wait_for_timeout(3500),pg.locator('.hs[data-h=phone]').dispatch_event('click'))
        msgs();pg.click('#panel [data-ms]')
        if pg.query_selector('#panel [data-c=gossip]'):E.append('messages came before davening')
    print(t,'ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H,*x=a.split(',');run(p,w,int(W),int(H),int(x[0]) if x else 0)
