import sys,os
from playwright.sync_api import sync_playwright
# plays the page of Words in Settings: python3 tests/play_glossary.py m,390,780 w,320,568
# at least sixty entries, Imma is Mum, the search box filters, the list scrolls, nothing under the badge. Prints ERRORS [] if all is well
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_timeout(700)
    def sh(k):pg.wait_for_timeout(350);n[0]+=1;pg.screenshot(path=f'gl_{who}{W}_{n[0]:02d}_{k}.png')
    def ok(x,m):
        if not x:E.append(f'{who}{W}: {m}')
    # nothing that can be seen or tapped reaches the bottom 80px
    clear=lambda:ok(pg.evaluate("()=>['.glf','.gls','[data-bk]'].every(s=>document.querySelector('#who '+s).getBoundingClientRect().bottom<=innerHeight-80)"),'something is under the badge')
    shown=lambda:pg.evaluate("()=>[...document.querySelectorAll('.gls p:not([data-none]):not([hidden])')].map(p=>p.innerText)")
    pg.click('#tosettings');pg.wait_for_selector('[data-wd]');sh('settings');pg.click('[data-wd]');pg.wait_for_selector('.gls');sh('words')
    all_=shown();ok(len(all_)>=60,f'only {len(all_)} words')
    names=pg.evaluate("()=>[...document.querySelectorAll('.gls p b')].map(b=>b.innerText.toLowerCase().replace(/’/g,''))");ok(names==sorted(names),'not in alphabetical order');ok(len(set(names))==len(names),'a word is there twice')
    ok(any(t.startswith('Imma') and 'Mum' in t for t in all_),'Imma is not Mum')
    ok(pg.evaluate("()=>meaning('imma').includes('Mum')&&meaning('BRACHOT')===meaning('bracha')&&meaning(\"maariv\")!==''&&meaning('table')===''"),'meaning()')
    long=pg.evaluate("()=>[...document.querySelectorAll('.gls p:not([data-none])')].filter(p=>p.querySelector('span:last-child').innerText.split(' ').length>12).map(p=>p.querySelector('b').innerText)");ok(not long,f'too long: {long}')
    ok(pg.evaluate("()=>{const l=document.querySelector('.gls');if(l.scrollHeight<=l.clientHeight+50)return false;l.scrollTop=1e6;return l.scrollTop>0}"),'the list does not scroll');clear();sh('end')
    pg.click('.glf');pg.keyboard.type('shab');pg.wait_for_timeout(200);some=shown();ok(0<len(some)<len(all_) and all('shab' in t.lower() for t in some),f'filter: {len(some)}');ok(any(t.startswith('Shabbat') for t in some),'Shabbat lost');clear();sh('shab')
    pg.fill('.glf','zzzz');ok(not shown() and pg.is_visible('.gls [data-none]'),'no empty line');sh('none');pg.fill('.glf','');ok(len(shown())==len(all_),'clearing the box')
    pg.click('#who [data-bk]');pg.wait_for_selector('[data-wd]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        k,w,h=a.split(',')
        try:E+=run(b,k,int(w),int(h))
        except Exception as x:E.append(f'{a} stopped: {str(x)[:500]}')
    print('ERRORS',E);b.close()
