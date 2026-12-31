import sys,os,json
from playwright.sync_api import sync_playwright
# plays tea at Noa's three times: python3 tests/play_tea.py m,390,780 w,320,568
# after I helped her and shared something; after I found her food; and with nothing to remember. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(15000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    cap=lambda:pg.evaluate("document.querySelector('#cap').innerText+' '+(document.querySelector('#panel .und')||{innerText:''}).innerText")
    def ok(x,m):
        if not x:E.append(m)
    def sh(k):
        pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'e_{who}{W}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,innerHeight-20-e.bottom,d.scrollHeight-d.clientHeight]}");ok(r[0]>=-1 and r[1]>=-1 and r[2]<=2,f'{k} does not fit {r}')
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=20000);pg.wait_for_timeout(200);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(250)
    def visit(m,rep,tea,fri,shots):
        pg.evaluate("([w,m])=>{localStorage.clear();localStorage.setItem('dawn_done_'+w+1,'true');localStorage.setItem('dawn_done_'+w+2,'true');if(m)localStorage.setItem('dawn_mem_'+w,JSON.stringify(m))}",[who,m]);pg.reload();pg.click('#who [data-go]');ok(pg.query_selector('[data-nx1]'),'the story is hidden')
        if shots:sh('invite')
        pg.click('[data-tea]');pg.wait_for_selector('#panel [data-r]');shots and sh('phone');pg.click(f'#panel [data-r="{rep}"]');pg.wait_for_selector('#panel [data-r=x]',state='visible');pg.wait_for_timeout(1500);pg.click('#panel [data-r=x]')
        pg.wait_for_selector('#panel [data-v=ok]');ok(('it’s still there' in cap())==bool(m.get('mez')),'the door: '+cap());sh('door');v('ok')
        if m.get('mez'):sh('touched');v('ok')
        pg.wait_for_selector(f'[data-v={tea}]');shots and sh('kitchen');v(tea);sh('cups');ok(('last time' in cap())==(m.get('tea')==tea),'the tea: '+cap());v('ok')
        for _ in range(9):
            if pg.query_selector('#panel [data-v=ok]') and 'Noa: “' in cap():break
            q=pg.query_selector('#panel .btn:not(.alt)')
            if q:q.click()
            pg.wait_for_timeout(350)
        s=cap();sh('since');v('ok');sh('friday');v(fri);sh('answer');v('ok');pg.wait_for_selector('#panel [data-on]');sh('end');return s
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who [data-yr]')
    s=visit({'mez':1,'dv':'say','tea':'roo'},1,'roo','few',True);ok('one box every day' in s,'she forgot what I shared: '+s)
    g=json.loads(pg.evaluate(f"localStorage.getItem('dawn_mem_{who}')"));ok(g=={'mez':1,'dv':'say','tea':'roo','fri':'few'},f'kept {g}')
    pg.click('#panel [data-on]');pg.wait_for_selector('[data-nx1]');ok(not pg.query_selector('[data-tea]'),'she asks twice')
    s=visit({'shop':1},0,'mint','ask',False);ok('crackers' in s,'the food: '+s)
    s=visit({},0,'roo','food',False);ok('neighbours' in s,'nothing to remember: '+s);ok('help you' not in s,'told off')
    # practice sees what the story remembers, and never writes there
    pg.evaluate("w=>localStorage.setItem('dawn_mem_'+w,'{\"mez\":1}')",who);pg.click('#panel [data-b]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.click('[data-c1=tea]');pg.wait_for_selector('#panel [data-r]');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(1600);pg.click('#panel [data-r=x]');pg.wait_for_selector('#panel [data-v=ok]');ok('still there' in cap(),'practice forgets: '+cap());v('ok');v('ok');v('mint');pg.wait_for_timeout(300)
    ok(pg.evaluate(f"localStorage.getItem('dawn_mem_{who}')")=='{"mez":1}','practice changed what she remembers')
    print(f'{who} {W} {H} ERRORS',E);pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(b,w,int(W),int(H))
