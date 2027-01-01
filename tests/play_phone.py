import sys,os
from playwright.sync_api import sync_playwright
# plays the messages that come after davening: python3 tests/play_phone.py m,390,780 w,360,640
# add 1, 2 or 3 to play one part only (m,390,780,2), so the parts can run side by side
# every wrong reply first (it must not be sent), then the right one. Prints ERRORS [] if all is well
def run(p,who,W,H,part=0):
    on=lambda k:part in(0,k)
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600);t=f'p_{who}{W}_{part}';n=[0]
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
    if on(1):begin(1);door();sh('door');pg.click('#panel [data-ph]');msgs();sh('home');pg.click('#panel [data-c=fund]');sh('fund');reply(0,(1,2));sh('howmuch');reply(1);has(pg.inner_text('#panel .ms1'),'R50 sent');has(todo(),'Tzedakah');has(end(),'food fund')
    if on(2):
        pg.evaluate(f"localStorage.setItem('dawn_fund_{who}','1')");begin(2);door();sh('door2');pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]');sh('list')
        pg.click('#panel [data-c=fund]');sh('fund2');has(pg.inner_text('#panel .ms1'),'went out');pg.click('#panel [data-bk]')
        pg.click('#panel [data-c=gossip]');sh('gossip');reply(2,(0,1));pg.click('#panel [data-c=leah]');sh('leah');reply(2,(0,1));pg.click('#panel [data-bk]')
        # supper at Kim's: I ask how it will be made. Daniel's Kim orders from a kosher caterer (three steps), Rachel's Kim means to cook in her own kitchen (two)
        pg.click('#panel [data-c=supper]');sh('supper');reply(1,(0,2));has(pg.inner_text('#panel .ms1'),'caterer' if who=='m' else 'scrub my pots')
        if not pg.query_selector('#panel [data-r]'):E.append('supper closed after one reply')
        has(todo(),'Answer Kim');pg.click('#panel [data-hm]');pg.click('#panel [data-ms]');pg.click('#panel [data-c=supper]');sh('supper2')
        if who=='m':reply(1,(0,2));has(pg.inner_text('#panel .ms1'),'Beth Din');sh('supper3');reply(2,(0,1));has(pg.inner_text('#panel'),'eat the caterer’s lasagne')
        else:reply(2,(0,1));has(pg.inner_text('#panel'),'order supper for two')
        if pg.query_selector('#panel [data-r]'):E.append('supper stayed open')
        sh('supper_end');has(todo(),'Supper at Kim’s on Sunday' if who=='m' else 'Order supper for Kim and me')
        # the desk: the message sends me to the book first, and the book brings me back to it
        pg.click('#panel [data-hm]');pg.click('#panel [data-ms]');pg.click('#panel [data-c=desk]');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300);sh('desk_learn');pg.click('#panel [data-a]')
        for _ in range(9):
            pg.wait_for_timeout(900)
            if pg.query_selector('#panel .app'):break
            sh('desk_book');pg.locator('#panel .btn:not(.alt)').last.click()
        sh('desk');reply(2,(0,1));has(pg.inner_text('#panel .ms1'),'before I drove');has(pg.inner_text('#panel'),'knows what');pg.click('#panel [data-hm]')
        s=end();[has(s,x) for x in('Josh','Leah','Kim','drawer')]
    # a thread saved under the old one-step shape: the old yes carries on from Kim's answer, and the old no starts again
    if on(3):
        # a new player: Tuesday's messages come once, so yesterday's answers are put away first (tests/play_messages.py plays that)
        pg.evaluate("Object.keys(localStorage).filter(k=>/^dawn_(asked_|done_)/.test(k)).forEach(k=>localStorage.removeItem(k))")
        begin(2,{'ask':{'supper':[1]}});door();pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]');pg.click('#panel [data-c=supper]');sh('old_yes')
        if pg.locator('#panel .bub').count()!=3 or not pg.query_selector('#panel [data-r]'):E.append('the old yes did not carry on')
        reply(1 if who=='m' else 2)
        if who=='m':reply(2)
        has(pg.inner_text('#panel'),'on Sunday with disposable plates');has(todo(),'Kim')
        pg.evaluate("()=>Object.keys(localStorage).filter(k=>k.startsWith('dawn_asked_')).forEach(k=>localStorage.removeItem(k))");begin(2,{'ask':{'supper':[2]}});door();pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]');pg.click('#panel [data-c=supper]');sh('old_no')
        if pg.locator('#panel .bub').count()!=1 or pg.locator('#panel [data-r]').count()!=3:E.append('the old no did not start again')
        if 'Kim' in todo():E.append('supper on the list before I reply')
        # nothing arrives before davening
        begin(2,{'davened':0});pg.locator('.hs[data-h=phone],#phb:visible').first.dispatch_event('click')
        msgs();pg.click('#panel [data-ms]')
        if pg.query_selector('#panel [data-c=gossip]'):E.append('messages came before davening')
    # the family and friends' morning messages are gone (1 January 2027). Thandi's umbrella is left, on Monday only, and an old save with replies to them still loads
    if on(4):
        pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('dawn_')).forEach(k=>localStorage.removeItem(k))")
        GONE=('Mom','Dad','My sister','Gran','Mrs Abrahams','promenade','tooth')
        for day in(1,2):
            begin(day);door();pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]');sh(f'list_day{day}');s=pg.inner_text('#panel .app');print('  day',day,s.replace('\n',' | '))
            if pg.query_selector('#panel [data-c=mom]'):E.append('Mom is still in the list')
            for g in GONE:
                if g in s:E.append(f'still on screen on day {day}: {g}')
            if bool(pg.query_selector('#panel [data-c=pal]'))!=(day==1):E.append(f'the umbrella message on day {day}')
            if day==1:
                pg.click('#panel [data-c=pal]');has(pg.inner_text('#panel'),'blue umbrella');sh('umbrella');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(1600);has(todo(),'Fetch my umbrella from Thandi')
        # a save from before, which answered Mom and a friend, with their turns and yesterday's messages
        pg.evaluate("""w=>{localStorage.setItem('dawn_turn_mom'+w,'3');localStorage.setItem('dawn_turn_pal'+w,'2');localStorage.setItem('dawn_msgs_'+w,JSON.stringify({mom:['Good morning!','Yes please','Lovely.','Mom'],pal:['Hello dear','Thank you so much','It is a pleasure.','Mrs Abrahams']}))}""",who)
        for day in(1,2):
            begin(day,{'chat':{'shul':1,'mom':1,'pal':1,'friend':0},'turn_mom':3,'turn_pal':4});door();pg.click('#panel [data-ph]');msgs();pg.click('#panel [data-ms]');sh(f'old_save_day{day}');s=pg.inner_text('#panel .app')
            for g in GONE:
                if g in s:E.append(f'an old save shows {g} on day {day}')
            if day==1:
                pg.click('#panel [data-c=pal]');x=pg.inner_text('#panel')
                if 'Mrs Abrahams' in x or 'Yesterday' in x:E.append('yesterday from someone who is gone')
                has(x,'It isn’t mine')
            s=todo()
            if 'phoning' in s or 'post' in s:E.append('an old to-do line: '+s)
    print(t,'ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H,*x=a.split(',');run(p,w,int(W),int(H),int(x[0]) if x else 0)
