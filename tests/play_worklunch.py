import sys,os,shutil
from taps import make
from playwright.sync_api import sync_playwright
def run(p,who,W,H):
    b=p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"));pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:print(e))
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600);t=f'lunch_{who}{W}';n=[0]
    def sh(k):
        pg.wait_for_timeout(600);n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>[document.querySelector('#panel').getBoundingClientRect().bottom,innerHeight,(document.querySelector('#panel .ms1')||{clientHeight:999}).clientHeight]")
        if o[0]>o[1]-76:E.append(k+' low '+str(o))
        if o[2]<84:E.append(k+' messages squeezed '+str(o))
    def begin(day,f={},log={}):
        pg.evaluate("""([w,d,x,l])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{},...x},x:1700,pose:'up',log:l,help:[],got:[],L:1,t:480}))""",[who,day,f,log]);pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(700)
    def messages():
        if not pg.query_selector('.hs[data-h=door]'):pg.locator('.hs[data-h=x_living2],.hs[data-h=x_living]').first.dispatch_event('click');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300)
        if pg.query_selector('[data-ph]'):pg.click('[data-ph]')
        else:pg.click('#panel [data-b]');pg.wait_for_timeout(300);pg.locator('#phb').dispatch_event('click')   # a Tuesday lived before brings no new messages, so I take my phone out myself
        pg.click('[data-ms]')
    # not before the meeting
    begin(2);messages()
    if pg.query_selector('.ln[data-c=lunch]'):E.append('lunch offered before the meeting')
    begin(2,{'work':1});messages();sh('list');pg.click('.ln[data-c=lunch]');sh('invite');pg.click('#panel [data-r="0"]');pg.wait_for_selector('#panel [data-ms2=lunch]');sh('reply');pg.click('#panel [data-ms2=lunch]')
    K=make(pg,E,sh);say=lambda:pg.inner_text('#cap')
    def drag(k,to,at):
        # carried with the finger. at: where the place is in the picture
        pg.wait_for_selector(f'#shul .hnd[data-g="{k}"]');pg.wait_for_timeout(300);r=pg.evaluate("([k,x,y])=>{const b=document.querySelector(`#shul .hnd[data-g='${k}']>rect:last-of-type`).getBoundingClientRect(),p=new DOMPoint(x,y).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[b.left+b.width/2,b.top+b.height/2,p.x,p.y]}",[k,*at])
        pg.mouse.move(r[0],r[1]);pg.mouse.down();pg.mouse.move((r[0]+r[2])/2,(r[1]+r[3])/2,steps=5);pg.mouse.move(r[2],r[3],steps=5);pg.mouse.up();pg.wait_for_timeout(350)
    def pick(k):K.tap(k)
    def yes(k,t):
        sh(k);x=say()
        if t not in x:E.append(f'{k}: {x}')
        pg.click('#panel [data-hb]')
    TRAY=(450,855)
    def chat(k):
        pg.wait_for_selector('#panel [data-r="0"]');sh(k+'_write');pg.click('#panel [data-r="0"]');pg.wait_for_selector('#panel [data-r=x]');pg.wait_for_timeout(1700);sh(k+'_answer');x=pg.inner_text('#panel .ms1');pg.click('#panel [data-r=x]');return x
    V=lambda k:(pg.wait_for_selector(f'#panel [data-v={k}]',timeout=60000),pg.wait_for_timeout(250),pg.click(f'#panel [data-v={k}]'),pg.wait_for_timeout(300))
    def cap(k,t):
        c=pg.inner_text('#cap')
        if t not in c:E.append(f'{k}: {c}')
    def said(t):
        pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t,timeout=60000);pg.wait_for_timeout(300)
    def road():
        pg.wait_for_selector('#shul .tp[aria-label="Work"]',state='attached',timeout=30000);pg.wait_for_timeout(600);pg.locator('#shul .tp[aria-label="Work"]').dispatch_event('click');pg.wait_for_selector('#shul .hnd[data-g=fish]',state='attached',timeout=60000)
    def saved(how,log):
        d=pg.evaluate("JSON.parse(localStorage.dawn_p_save5||localStorage.dawn_save5)")
        if not d['f'].get('lunch') or d['f'].get('lunchHow')!=how:E.append(f"not saved {d['f'].get('lunch')} {d['f'].get('lunchHow')}")
        if d['log'].get('lunch')!=log:E.append(f"log {d['log'].get('lunch')}")
    def rev(k,t):
        d=pg.evaluate("JSON.parse(localStorage.dawn_p_save5||localStorage.dawn_save5)")
        begin(2,{**d['f'],'ate':1,'siddur':0,'mz':1,'ask':{'gossip':[2],'leah':[2],'supper':[1]}},d['log']);pg.locator('.hs[data-h=door]').count() or (pg.locator('.hs[data-h=x_living2],.hs[data-h=x_living]').first.dispatch_event('click'),pg.wait_for_selector('.hs[data-h=door]',state='attached'),pg.wait_for_timeout(1200))
        pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200);pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300);pg.click('#panel [data-a]');pg.wait_for_selector('#panel [data-g=note]');x=pg.inner_text('#panel')
        if t not in x:E.append(f'{k} review: {x}')
        pg.locator('#panel p',has_text=t).scroll_into_view_if_needed();sh(k+'_review')
    # 1: put it off, then look at each of the three and change my mind, ask the Rabbi, then the sealed meal, with a wrong fish and salad first
    pg.wait_for_selector('#shul .hnd[data-g=meal]',state='attached');sh('choose');pg.click('#panel [data-hb]');pg.wait_for_timeout(300)
    if pg.evaluate("JSON.parse(localStorage.dawn_save5).f.lunch"):E.append('putting it off counted as lunch')
    messages();pg.click('.ln[data-c=lunch]');pg.click('#panel [data-ms2=lunch]')
    pick('stay');cap('stay seen','opinions that allow going');pick('drink');cap('drink seen','33:11');pick('meal');pick('meal');cap('put back','What shall I do');pick('ask')
    x=chat('rabbi')
    for w in ['hechsher','other legitimate opinions']:
        if w not in x:E.append('rabbi: '+x)
    pg.wait_for_selector('#shul .hnd[data-g=meal]',state='attached');sh('after_rabbi')
    if pg.query_selector('#shul [data-g=ask]'):E.append('asked twice')
    pick('meal');yes('why_meal','38:10');road();sh('counter')
    K.tap('cert');cap('cert','kitchen is clean');sh('cert');drag('fish','tray',TRAY);cap('fish','grill');sh('why_fish');K.tap('salad');cap('salad','checked the leaves');sh('why_salad')
    if pg.query_selector('#panel [data-hb]'):E.append('to the table without my meal')
    drag('meal','tray',TRAY);cap('seal','seal is whole');sh('tray_meal');K.tap('cola');cap('cola','clean glass');K.tap('cola');K.tap('cola');sh('tray');pg.click('#panel [data-hb]')
    pg.wait_for_selector('#shul .hnd[data-g=wrap]',state='attached');sh('table');K.tap('wrap');cap('inner','second seal');sh('inner');drag('wrap','side',(210,850));cap('leila','What’s the seal for');sh('leila');K.tap('seal');cap('marit','marit ayin');sh('marit');V('ok')
    # the brachot, each by tapping the food: Ha'adamah on the potatoes covers the vegetables, Shehakol on the chicken covers the cola, and Borei Nefashot after
    K.snack([('spud','adamah'),('veg',''),('chick','Shehakol'),('cola','')],['Nefashot'],'brachot');sh('good');V('ok')
    pg.wait_for_timeout(1500);cap('home','home from lunch with the team');sh('home');saved('meal','hint');rev('meal','having a sealed kosher meal')
    begin(2,{'work':1,'lunch':1,'chat':{'lunch':0}});messages();pg.click('.ln[data-c=lunch]')
    if pg.query_selector('#panel [data-ms2=lunch]'):E.append('offered twice')
    # 2: the drink only, from the row in the chapter page
    def row():
        pg.evaluate("localStorage.removeItem('dawn_save5');localStorage.removeItem('dawn_p_save5')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.locator('[data-c1=lunch]').scroll_into_view_if_needed();pg.wait_for_timeout(300);pg.click('[data-c1=lunch]')
    row();pick('drink');yes('why_drink','33:11');road();sh('drink_counter')
    if pg.query_selector('#shul [data-g=meal]'):E.append('a meal sent in, with a drink only')
    K.tap('fish');cap('fish2','grill');drag('cola','tray',TRAY);cap('cola2','clean glass');sh('drink_tray');pg.click('#panel [data-hb]')
    said('Only a drink');sh('drink_leila');V('k' if who=='m' else 'h');K.snack([('cola','Shehakol')],['Nefashot'],'drink_bracha');pg.wait_for_function("document.querySelector('#cap').innerText.trim()==''");V('ok')
    said('I’m home');cap('home2','home from lunch with the team');saved('drink','hint');rev('drink','having a cold drink')
    # 3: not going
    row();pick('stay');yes('why_stay','opinions that allow going');x=chat('megan')
    if 'I understand' not in x:E.append('megan: '+x)
    pg.wait_for_timeout(500);cap('stay','plan with the team');sh('stay_home');saved('stay','own');rev('stay','not going to the team lunch')
    b.close()
    print(who,W,H,'ERRORS',E)
    assert not E
with sync_playwright() as p:
    for arg in sys.argv[1:] or ['m,390,780','w,320,568']:
        who,w,h=arg.split(',')
        run(p,who,int(w),int(h))
