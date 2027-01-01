import sys,os,json
from playwright.sync_api import sync_playwright
# plays the settings page and looks at every row of the chapter page: python3 tests/play_settings.py m,390,780 w,320,568
# music off, all sound off, start again (my notes stay), and each row's picture fills its tile. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(700)
    def sh(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'st_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(m)
    ls=lambda k:pg.evaluate('k=>localStorage.getItem(k)',k)
    pg.wait_for_selector('#tosettings');pg.click('#tosettings');pg.wait_for_selector('[data-mu]');sh('settings')
    ok(pg.evaluate("()=>{const r=document.querySelector('#who [data-bk]').getBoundingClientRect();return r.bottom<=innerHeight-80}"),'Back is under the badge')
    pg.click('[data-mu="0"]');pg.wait_for_timeout(200);ok(ls('dawn_quiet')=='true' and ls('dawn_mute')=='false','music off: '+str(ls('dawn_quiet')))
    pg.click('[data-so="0"]');pg.wait_for_timeout(200);ok(ls('dawn_mute')=='true','sound off');ok(pg.get_attribute('[data-mu="0"]','aria-pressed')=='true','music shown on while silent');sh('silent')
    pg.click('[data-so="1"]');pg.click('[data-mu="1"]');pg.wait_for_timeout(200);ok(ls('dawn_mute')=='false' and ls('dawn_quiet')=='false','sound back on')
    pg.click('[data-ab]');pg.wait_for_selector('.abt');ok('Tehillim' in pg.inner_text('#who'),'about');sh('about');pg.click('[data-bk]');pg.click('[data-cr]');pg.wait_for_selector('.abt');ok('Sam Thurgood' in pg.inner_text('#who') and 'Melamed' in pg.inner_text('#who'),'credits');sh('credits');pg.click('[data-bk]')
    pg.click('[data-bg="1"]');pg.wait_for_timeout(150);ok(ls('dawn_big')=='true' and pg.evaluate("document.documentElement.classList.contains('bgw')"),'bigger words');sh('bigger');pg.click('[data-bg="0"]');pg.wait_for_timeout(150);ok(ls('dawn_big')=='false','bigger words off')
    pg.evaluate("w=>{localStorage.setItem('dawn_story_'+w,'[\"seder\"]');localStorage.setItem('dawn_notes','[\"mine\"]');localStorage.setItem('dawn_p_learnt_'+w,'[\"shav\"]')}",who)
    pg.click('[data-re]');pg.wait_for_selector('[data-yes]');sh('sure');pg.click('[data-no]');pg.wait_for_selector('[data-re]');ok(ls('dawn_story_'+who) is not None,'forgot without a yes')
    pg.click('[data-re]');pg.click('[data-yes]');pg.wait_for_timeout(1500);pg.wait_for_load_state('load');pg.wait_for_selector('#tosettings');pg.wait_for_timeout(600)
    ok(ls('dawn_story_'+who) is None and ls('dawn_p_learnt_'+who) is None,'progress kept');ok(ls('dawn_notes')=='["mine"]','notes lost');sh('again')
    ok(ls('dawn_all') is None,'still unlocked after starting again');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#tosettings')
    pg.click('#tosettings');pg.click('#who [data-bk]');pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]')
    for tb in('day','year'):
        pg.click(f'[data-tb={tb}]');pg.wait_for_timeout(400);sh('rows_'+tb)
        bad=pg.evaluate("()=>[...document.querySelectorAll('.yr button i')].filter(i=>{const m=i.querySelector('img');if(!m)return false;return Math.abs(i.offsetHeight-m.offsetHeight)>1||Math.abs(i.offsetWidth-m.offsetWidth)>1||!m.naturalWidth}).map(i=>i.parentNode.innerText.split('\\n')[0])")
        ok(not bad,f'{tb} pictures do not fill their tiles: {bad}')
    # a chapter played to its end gets a quiet tick on its row, for the one who played it. Nothing is counted. Starting again takes it away
    other='w' if who=='m' else 'm';mark=lambda k:pg.locator(f'#who [data-u={k}] .pld').count()
    pg.evaluate("w=>localStorage.setItem('dawn_learnt_'+w,'[\"desk\"]')",who)
    pg.click('[data-tb=day]');pg.wait_for_selector('#who [data-u=u_words]');ok(not pg.locator('#who .pld').count(),'a tick before anything was played')
    pg.click('#who [data-u=u_kosher]');pg.wait_for_timeout(1500);pg.evaluate("document.querySelector('#menu').click()");pg.wait_for_selector('#who [data-u=u_kosher]');ok(not mark('u_kosher'),'a tick for a chapter that was only opened')
    pg.locator('#who [data-u=u_words]').scroll_into_view_if_needed();pg.click('#who [data-u=u_words]')
    for _ in range(6):
        pg.wait_for_timeout(500);q=pg.query_selector('#panel [data-r]:not([disabled])')
        if not q:break
        q.click()
    ok(not pg.query_selector('#panel [data-r]'),'the message about Leah did not end');pg.wait_for_timeout(1500)
    # the unit is not over until the buyer of my desk is answered too: leaving now leaves no tick
    pg.evaluate("document.querySelector('#menu').click()");pg.wait_for_selector('#who [data-u=u_words]');ok(not pg.locator('#who .pld').count(),'a tick for half a unit');pg.click('#who [data-u=u_words]')
    for k in('gossip','desk'):
        pg.wait_for_selector('#panel [data-r]') if k=='gossip' else (pg.click('#panel [data-bk]'),pg.click('.ln[data-c=desk]'))
        for _ in range(6):
            pg.wait_for_timeout(500);q=pg.query_selector('#panel [data-r]:not([disabled])')
            if not q:break
            q.click()
        pg.wait_for_timeout(1800)
    pg.click('#panel [data-x]');pg.wait_for_function("Object.keys(localStorage).some(k=>/^dawn_p_unit_/.test(k)&&(JSON.parse(localStorage[k])||{}).i===1)");pg.wait_for_timeout(900)
    x=pg.inner_text('#panel');ok('Another chapter' not in x,'a review before the shiur: '+x);l=pg.evaluate("JSON.parse(localStorage[Object.keys(localStorage).find(k=>/^dawn_p_unit_/.test(k)&&localStorage[k]!=='null')]).l.flat(2).join(' ')");ok('A message about Leah' in l and 'drawer' in l,'kept for the review: '+l);sh('shiur_follows')
    # the shiur is played in play_careful.py, and a unit's review in play_units.py. Here the unit is noted as finished
    pg.evaluate("w=>{{const k='dawn_played_'+w,a=JSON.parse(localStorage[k]||'[]');localStorage[k]=JSON.stringify([...a,'u_words']);localStorage['dawn_p_unit_'+w]='null'}}",who);pg.evaluate("document.querySelector('#menu').click()");pg.wait_for_selector('#who [data-u=u_words]');pg.wait_for_timeout(300)
    ok(mark('u_words')==1,'no tick on the chapter I finished');ok(not mark('u_kosher') and pg.locator('#who .pld').count()==1,'a tick on a chapter I did not finish')
    ok(pg.get_attribute('#who [data-u=u_words] .pld','aria-label')=='Played','the tick has no words');ok(not any(c.isdigit() or c=='%' for c in pg.inner_text('#who')),'something is counted on the chapter page')
    fit=pg.evaluate("()=>{const b=document.querySelector('#who [data-u=u_words]'),m=b.querySelector('.pld').getBoundingClientRect(),i=b.querySelector('i').getBoundingClientRect(),t=b.querySelector('span').getBoundingClientRect();return m.width>=18&&m.left>=i.left&&m.right<=i.right&&m.right<=t.left&&m.top>=i.top&&m.bottom<=i.bottom}");ok(fit,'the tick crowds the row')
    pg.evaluate("document.querySelector('#who [data-u=u_words]').scrollIntoView({block:'center'})");sh('played')
    pg.click(f'[data-pw={other}]');pg.wait_for_timeout(300);ok(not pg.locator('#who .pld').count(),'the tick shows for the other person');pg.click(f'[data-pw={who}]')
    ok(ls('dawn_played_'+who)=='["u_words"]','what is kept: '+str(ls('dawn_played_'+who)))
    pg.click('#who [data-bk]');pg.wait_for_selector('#tosettings');pg.click('#tosettings');pg.click('[data-re]');pg.click('[data-yes]');pg.wait_for_timeout(1500);pg.wait_for_load_state('load');pg.wait_for_selector('#tosettings')
    ok(ls('dawn_played_'+who) is None,'starting again kept the ticks');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]');pg.wait_for_timeout(300)
    ok(not pg.locator('#who .pld').count(),'a tick after starting again');sh('played_gone')
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:E.append(f'{a} stopped: {str(x)[:500]}')
    print('ERRORS',E);b.close()
