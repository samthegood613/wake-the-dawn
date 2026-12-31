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
    pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:E.append(f'{a} stopped: {str(x)[:500]}')
    print('ERRORS',E);b.close()
