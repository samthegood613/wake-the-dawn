import sys,os,shutil
from playwright.sync_api import sync_playwright
def run(p,who,W,H):
    b=p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"));pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:print(e))
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600);t=f'lunch_{who}{W}';n=[0]
    def sh(k):
        pg.wait_for_timeout(600);n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>[document.querySelector('#panel').getBoundingClientRect().bottom,innerHeight,(document.querySelector('#panel .ms1')||{clientHeight:999}).clientHeight]")
        if o[0]>o[1]-76:E.append(k+' low '+str(o))
        if o[2]<84:E.append(k+' messages squeezed '+str(o))
    def begin(day,f={}):
        pg.evaluate("""([w,d,x])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{},...x},x:1700,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day,f]);pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(700)
    def messages():
        if not pg.query_selector('.hs[data-h=door]'):pg.click('#go');pg.click('#panel [data-r=living]');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1200)
        pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300);pg.click('[data-ph]');pg.click('[data-ms]')
    # not before the meeting
    begin(2);messages()
    if pg.query_selector('.ln[data-c=lunch]'):E.append('lunch offered before the meeting')
    begin(2,{'work':1});messages();sh('list');pg.click('.ln[data-c=lunch]');sh('invite');pg.click('#panel [data-r="0"]');pg.wait_for_selector('#panel [data-ms2=lunch]');sh('reply');pg.click('#panel [data-ms2=lunch]')
    pg.wait_for_selector('#shul .tp[aria-label="Work"]',state='attached',timeout=30000);pg.wait_for_timeout(600);sh('map');pg.locator('#shul .tp[aria-label="Work"]').dispatch_event('click')
    V=lambda k:(pg.wait_for_selector(f'#panel [data-v={k}]',timeout=60000),pg.wait_for_timeout(250),pg.click(f'#panel [data-v={k}]'),pg.wait_for_timeout(300))
    def cap(k,t):
        c=pg.inner_text('#cap')
        if t not in c:E.append(f'{k}: {c}')
    pg.wait_for_selector('#panel [data-v=ok]',timeout=60000);sh('table');V('ok');sh('waiter')
    V('fish');cap('fish','pans and grill');sh('why_fish');V('salad');cap('salad','checked the leaves');sh('why_salad')
    V('meal');cap('seal','seal');sh('outer');V('ok');pg.wait_for_timeout(500);cap('inner','second seal');sh('inner')
    pg.wait_for_timeout(200);pg.locator('#shul .tp').dispatch_event('click');pg.wait_for_timeout(900);cap('marit','marit ayin');sh('marit');V('ok')
    V('cola');cap('cola','clean glass');sh('cola');V('ok');pg.wait_for_timeout(600);sh('lift')
    pg.wait_for_selector('#panel [data-v=ok]',timeout=60000);cap('leila','What’s the seal for');sh('leila');V('ok');sh('answer');V('ok');sh('good');V('ok')
    pg.wait_for_timeout(1500);cap('home','Lunch with the team was good');sh('home')
    f=pg.evaluate("JSON.parse(localStorage.dawn_save5).f")
    if not f.get('lunch'):E.append('not saved')
    log=pg.evaluate("JSON.parse(localStorage.dawn_save5).log.lunch")
    if log!='hint':E.append(f'log {log}')
    messages();pg.click('.ln[data-c=lunch]')
    if pg.query_selector('#panel [data-ms2=lunch]'):E.append('offered twice')
    # the row in the chapter page, and the drink before the meal
    pg.evaluate("localStorage.removeItem('dawn_save5')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.locator('[data-c1=lunch]').scroll_into_view_if_needed();sh('row');pg.click('[data-c1=lunch]')
    pg.wait_for_selector('#shul .tp[aria-label="Work"]',state='attached',timeout=30000);pg.wait_for_timeout(600);pg.locator('#shul .tp[aria-label="Work"]').dispatch_event('click')
    pg.wait_for_selector('#panel [data-v=ok]',timeout=60000);V('ok');V('cola');V('ok');pg.wait_for_selector('#panel [data-v=meal]');cap('eat','And to eat');sh('drink_first');V('meal');V('ok');pg.wait_for_timeout(500);V('ok');pg.wait_for_timeout(500);V('ok')
    pg.wait_for_selector('#panel [data-v=ok]');cap('leila2','What’s the seal for')
    b.close()
    print(who,W,H,'ERRORS',E)
    assert not E
with sync_playwright() as p:
    for arg in sys.argv[1:] or ['m,390,780','w,320,568']:
        who,w,h=arg.split(',')
        run(p,who,int(w),int(h))
