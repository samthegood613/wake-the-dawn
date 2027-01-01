"""The puppet shows before Purim and Pesach (Chanukah’s is in play_chanukahshow.py): python3 tests/play_television.py m,390,780 w,320,568"""
import sys,os
from taps import make
from playwright.sync_api import sync_playwright
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H});E=[];n=[0];pg.set_default_timeout(12000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    ok=lambda x,k:x or E.append(k);cap=lambda:pg.inner_text('#cap')
    def sh(k):n[0]+=1;pg.wait_for_timeout(800);pg.screenshot(path=f'tv_{who}{W}_{n[0]:02}_{k}.png')
    def v(q):pg.wait_for_selector(f'#panel [data-v="{q}"]');pg.wait_for_timeout(120);pg.click(f'#panel [data-v="{q}"]')
    def T(k):
        pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached');pg.wait_for_timeout(150);r=pg.evaluate("k=>{const r=document.querySelector(`#shul .tp[data-g=\"${k}\"]`).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect();return [r.left,r.right,r.top,r.bottom,c.bottom]}",k)
        x=(max(r[0],0)+min(r[1],W))/2;y=(max(r[2],r[4])+r[3])/2;ok(y<H-80 and r[3]>r[4]+30 and 0<x<W,f'{k} is out of reach {r}');pg.mouse.click(x,y)
    def opened(watch,chag='purim'):
        pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.evaluate("w=>localStorage.setItem('dawn_learnt_'+w,'[\"purim\",\"chan\",\"cham\"]')",who);pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]');pg.click(f'[data-y={chag}]')
        if chag=='purim':  # Zachor, the night before the Fast of Esther, and the half shekel (play_purim.py plays them properly)
            K=make(pg,E,sh);K.tap('chum');[K.tap(f'z{i}') for i in range(4)];pg.wait_for_function("()=>document.querySelector('#cap').innerText.includes('Haman came from Amalek')",timeout=20000);pg.click('#panel [data-hb]')
            v('ok');v('no');v('ok');v('ok');K.tap('r5','half');[K.tap(k) for k in('h2','h1','h4')];pg.click('#panel [data-hb]')
        if chag=='purim':
            if watch<0:pg.wait_for_selector('#panel [data-hb]');pg.click('#panel [data-hb]');return
            pg.wait_for_selector('#shul .hnd[data-g=tv]',state='attached');pg.wait_for_timeout(300);pg.locator('#shul .hnd[data-g=tv]').dispatch_event('click')
        pg.wait_for_selector('#panel [data-v=tv]')
        if watch==0:sh('lit')
        v('tv' if watch>=0 else 'no')
    opened(-1);pg.wait_for_function("document.querySelector('#cap').innerText.includes('hear the Megillah')");ok('hear the Megillah' in cap(),'without the show: '+cap())
    for i,pick in enumerate(('go','wait')):
        opened(i)
        if not i:sh('closed')
        T('cord');pg.wait_for_selector('#shul .tp[data-g=est]',state='attached')
        if not i:sh('open')
        T('est');v('ok');T('haman');pg.wait_for_timeout(200);ok('so angry' not in cap(),'the wrong puppet went on')
        if not i:sh('bow')
        T('mord');sh('angry') if not i else None;v('ok')
        pg.wait_for_selector(f'#panel [data-v={pick}]')
        if not i:sh('choose')
        v(pick);pg.wait_for_selector('#panel [data-v=ok]');ok(('dangerous' if pick=='go' else 'thirty days') in cap(),pick+': '+cap());v('ok');v('ok')
        pg.wait_for_selector('#shul .tp[data-g=king]',state='attached')
        if not i:sh('court')
        T('king');pg.wait_for_selector('#panel [data-v=ok]')
        if not i:sh('sceptre')
        v('ok');sh('dinner') if not i else None;T('haman');pg.wait_for_selector('#panel [data-v=ok]')
        if not i:sh('wicked')
        v('ok');pg.wait_for_function("document.querySelector('#cap').innerText.includes('the rest tonight')");sh('off') if not i else None;T('off');pg.wait_for_selector('#panel [data-hb]');pg.click('#panel [data-hb]');pg.wait_for_function("document.querySelector('#cap').innerText.includes('hear the Megillah')")
    for i,pick in enumerate(('stay','help')):
        opened(i,'cham');T('cord');pg.wait_for_selector('#shul .tp[data-g=phar]',state='attached')
        if not i:sh('pharaoh')
        T('phar');pg.wait_for_selector('#shul .tp[data-g=bas]',state='attached')
        if not i:sh('basket')
        T('bas');pg.wait_for_selector(f'#panel [data-v={pick}]');sh('miriam') if not i else None;v(pick)
        if pick=='stay':pg.wait_for_function("document.querySelector('#cap').innerText.includes('sure that')");v('ok')
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('own mother')");sh('mother') if not i else None;v('ok');T('mosh');v('ok');pg.wait_for_function("document.querySelector('#cap').innerText.includes('says no')");sh('no') if not i else None;v('ok')
        T('frog');pg.wait_for_function("document.querySelector('#cap').innerText.includes('bed')");sh('frog') if not i else None;v('ok');pg.wait_for_selector('#shul .tp[data-g=dough]',state='attached');sh('dough') if not i else None;T('dough')
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('matzah')");v('ok');pg.wait_for_function("document.querySelector('#cap').innerText.includes('Tonight')");sh('off') if not i else None;T('off');pg.wait_for_function("document.querySelector('#cap').innerText.includes('whisky')")
    print(who,W,H,'ERRORS',E);pg.close();assert not E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y=a.split(',');run(b,w,int(x),int(y))
