import sys,os,json
from playwright.sync_api import sync_playwright
# each conversation on the phone has one home: python3 tests/play_messages.py m,390,780 w,320,568
# From the chapter page: ten chapters, one after another. A conversation may wait only in its home chapter, and nowhere else is there
# a badge, a banner or a line on the to-do list for it. Playing a home chapter again starts its conversation afresh, and the story's answers stay.
# In the story: Monday then Tuesday. Each conversation comes once, and stays answered after a reload, after the chapter page, and on another day.
# An older save doesn't break and nothing is announced again. Prints ERRORS [] if all is well
ASK=['fund','gossip','leah','supper','desk','rabbi']
HOME={'gossip':['gossip','desk'],'supper':['supper'],'fund':['fund'],'stir':[]}   # stir: my Rabbi's thread opens once the pot is put aside, and never waits
WORDS=['Kim','Coffee with Leah','food fund','desk','Rabbi','soup','Kasher']
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0];t=f'msg_{who}{W}'
    url='file://'+os.path.abspath('index.html')+'#parts'
    def ok(x,m):
        if not x:E.append(m)
    def sh(k):pg.wait_for_timeout(250);n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
    menu=lambda:pg.evaluate("document.querySelector('#menu').click()")
    ev=lambda s:pg.evaluate(s)
    # the phone as it is now: who is waiting, the badge by my hand, the banner, the number on Messages, the new rows and the to-do list
    def look():
        ev("MSGS.phone({ph:1})");pg.wait_for_selector('#panel [data-ms]');pg.wait_for_timeout(150)
        o=ev("()=>({wait:MSGS.waiting(),late:MSGS.late(),unread:MSGS.unread(),nt:(document.querySelector('#panel .nt b')||{}).innerText||'',em:(document.querySelector('#panel .ap.ms em')||{}).innerText||''})")
        pg.click('#panel [data-ms]');pg.wait_for_timeout(150);o['rows']=ev("()=>[...document.querySelectorAll('#panel .ln[data-c]')].map(b=>[b.dataset.c,!!b.querySelector('.nw')])")
        pg.click('#panel [data-hm]');pg.click('#panel [data-td]');pg.wait_for_timeout(150);o['todo']=pg.inner_text('#panel .app').replace('\n',' | ');return o
    def send(k):
        # answer until the conversation is closed: a reply that isn't sent is passed over
        pg.wait_for_selector('#panel .app.th')
        for _ in range(30):
            if ev(f"MSGS.closed('{k}')"):break
            c=ev(f"MSGS.sent('{k}').length");q=pg.locator('#panel [data-r]:not([disabled])')
            if not q.count():pg.wait_for_timeout(400);continue
            q.last.click();pg.wait_for_timeout(1700 if ev(f"MSGS.sent('{k}').length")>c else 250)
        ok(ev(f"MSGS.closed('{k}')"),k+' did not close');pg.wait_for_timeout(300)
        e=ev("(document.querySelector('#panel .rs .end')||{}).innerText||''");ok(not pg.query_selector('#panel [data-r]'),k+' still asks for a reply');return e
    def chapters():menu();pg.wait_for_selector('[data-tb=day]');pg.click('[data-tb=day]')
    # ----- the chapter page -----
    pg.goto(url);ev("localStorage.clear();localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]')
    for i,k in enumerate(['supper','food','gossip','kel','fund','stir','tue','mon','supper','gossip']):
        pg.click(f'[data-c1={k}]');pg.wait_for_timeout(1300)
        if k in('tue','mon'):pg.wait_for_timeout(4500);ev("MSGS.phone({davened:1,ph:1})")   # the whole morning, as it is after davening
        o=look();home=HOME.get(k,[]);dil=[r for r in o['rows'] if r[0] in ASK];print('  ',k,json.dumps(o,ensure_ascii=False)[:330])
        ok(set(o['wait'])==set(home),f'{k}: waiting {o["wait"]}, and its home has {home}')
        ok(all(r[0] in home for r in dil),f'{k}: a conversation from another chapter {dil}')
        ok([r[0] for r in dil if r[1]]==[r for r in home if r in [d[0] for d in dil]],f'{k}: its own conversation is not afresh {dil}')
        if k not in('tue','mon'):
            ok(o['unread']==len(home) and (o['em'] or '0')==str(len(home)),f'{k}: the badge says {o["unread"]} and {o["em"]}')
            ok(bool(o['nt'])==bool(home),f'{k}: a banner for {o["nt"]}')
            ok(not any(r[1] for r in o['rows'] if r[0] not in home),f'{k}: something else is new {o["rows"]}')
        ok(not any(x in o['todo'] for x in WORDS if not(k=='stir' and x=='soup')),f'{k}: on the to-do list: {o["todo"]}')
        if i in(0,2,4):sh(k)
        if k=='gossip':
            # its own conversations: Josh, then Leah, and the buyer of my desk still waits here
            pg.click('#panel [data-hm]');pg.click('#panel [data-ms]');pg.click('#panel [data-c=gossip]');e=send('gossip');ok('Leah' in e,'gossip has no outcome: '+e);sh('josh')
            pg.click('#panel [data-c=leah]');e=send('leah');ok('Thursday' in e,'Leah has no outcome: '+e);sh('leah')
            ok(ev("MSGS.waiting()")==['desk'],'the desk left its home')
        if k=='fund' or(k=='supper' and i==0):
            pg.click('#panel [data-hm]');pg.click('#panel [data-ms]');pg.click(f'#panel [data-c={k}]');e=send(k);ok(len(e)>8 or k=='supper',k+' has no outcome');sh(k+'_done');ok(ev("MSGS.waiting()")==[],k+' still waits')
        ok(ev(f"localStorage.getItem('dawn_asked_{who}')") is None,k+': practice wrote the story’s answers')
        chapters()
    # ----- the story: Monday, then Tuesday -----
    def begin(day,f={}):
        pg.evaluate("""([w,d,x])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,ate:1,chat:{shul:1,mom:0,pal:0,friend:1,work:1,shop:1,lunch:0},...x},x:1700,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day,f])
        back()
    def back():pg.reload();pg.wait_for_selector('#who [data-go]');pg.wait_for_timeout(500);pg.click('#who [data-go]');pg.wait_for_timeout(800)
    def end():
        pg.click("#panel [data-x]")
        if not pg.query_selector('.hs[data-h=door]'):pg.locator('.hs[data-h=x_living2],.hs[data-h=x_living]').first.dispatch_event('click');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300);pg.click('#panel [data-a]');pg.wait_for_selector('#panel [data-g]');pg.wait_for_timeout(300)
    def quiet(m,keys):
        o=look();print('  ',m,json.dumps(o,ensure_ascii=False)[:300]);ok(o['wait']==[],f'{m}: waiting again {o["wait"]}');ok(o['unread']==0 and not o['em'] and not o['nt'],f'{m}: announced again {o["unread"]} {o["em"]} {o["nt"]}')
        ok(not any(r[1] for r in o['rows'] if r[0] in ASK),f'{m}: new again {o["rows"]}');ok(all(k in [r[0] for r in o['rows']] for k in keys),f'{m}: not there to read {o["rows"]}');return o
    ev(f"localStorage.clear();localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_learnt_{who}',JSON.stringify(['desk','rav']))");begin(1)
    o=look();ok(o['wait']==['fund'] and o['unread']==1,f'Monday brings {o["wait"]}');pg.click('#panel [data-hm]');pg.click('#panel [data-ms]');pg.click('#panel [data-c=fund]');send('fund');sh('monday')
    quiet('Monday, answered',['fund']);ev("MSGS.keep()");back();quiet('Monday, after a reload',['fund']);end()
    begin(2);o=look();ok(o['wait']==['gossip','supper','desk'],f'Tuesday brings {o["wait"]}');ok(['fund',False] in o['rows'],'Monday’s tzedakah is not there to read');sh('tuesday')
    for k in('gossip','leah','supper','desk'):
        ev("MSGS.phone()");pg.click('#panel [data-ms]');pg.click(f'#panel [data-c={k}]');e=send(k)
        if k!='supper':ok(len(e)>8,k+' has no outcome')
        if k=='desk':sh('desk')
    ALL=['gossip','leah','supper','desk','fund'];quiet('Tuesday, answered',ALL);ev("MSGS.keep()");back();quiet('Tuesday, after a reload',ALL)
    kept=ev(f"localStorage.getItem('dawn_asked_{who}')")
    # the chapter page, a chapter, its home chapter played again, and back to my Tuesday
    menu();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=food]');pg.wait_for_timeout(1200);chapters()
    pg.click('[data-c1=gossip]');pg.wait_for_timeout(1200);ok(ev("MSGS.waiting()")==['gossip','desk'],'playing the chapter again does not start afresh');send('gossip');chapters();pg.click('[data-bk]')
    ok(ev(f"localStorage.getItem('dawn_asked_{who}')")==kept,'practice changed the story’s answers');pg.wait_for_selector('#who [data-go]');pg.click('#who [data-go]');pg.wait_for_timeout(800);quiet('Tuesday, after the chapter page',ALL);end()
    # another day at home: nothing comes again, and the old conversations can be read
    pg.click('#panel [data-g=on]');pg.wait_for_selector('#who [data-an]');pg.click('#who [data-an]');pg.wait_for_timeout(1500);ev("MSGS.phone({davened:1,ph:1,chat:{shul:1,mom:0,pal:0,friend:1,work:1,shop:1,lunch:0}})")
    quiet('another day',['gossip','leah','supper','desk']);pg.click('#panel [data-hm]');pg.click('#panel [data-ms]');sh('later_list');pg.click('#panel [data-c=gossip]');pg.wait_for_timeout(300);sh('later_thread')
    ok('Earlier' in pg.inner_text('#panel .ms1') and not pg.query_selector('#panel [data-r]'),'the old conversation can be answered again');ok(not any(x in o['todo'] for x in ['Coffee with Leah','Kim']) if (o:=look()) else 0,'yesterday’s plans on today’s list')
    # an older save: both days lived, and nothing kept. Then one whose kept answers don't fit
    ev(f"localStorage.clear();localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_done_{who}1','true');localStorage.setItem('dawn_done_{who}2','true')");begin(2);o=quiet('an older save',[]);ok(not any(r[0] in ASK for r in o['rows']),'an older save is asked again')
    ev(f"localStorage.setItem('dawn_asked_{who}',JSON.stringify({{supper:[9,9],gossip:'x',leah:[2],desk:null,nobody:[1]}}))");begin(2,{'ask':{'supper':[7],'gossip':[0]}});quiet('a save that does not fit',[])
    print(f'{t} ERRORS',E);pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(b,w,int(W),int(H))
