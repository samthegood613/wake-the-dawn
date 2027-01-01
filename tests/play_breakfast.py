import sys,os,json
from playwright.sync_api import sync_playwright
# plays breakfast: python3 tests/play_breakfast.py m,390,780 w,360,640
# a fourth part plays only a piece, so that pieces can run side by side: two (both foods together), 1 (Monday), 2 (Tuesday) or cof (coffee, and food before davening)
# I open the fridge and tap a food; it stands on my table; I tap it for its bracha and then to eat.
# Two foods on Tuesday, starting with the yoghurt and then with the apple. Then every food on both days, wrong brachot first. Then the kettle, a mug, milk and coffee.
BEFORE={'apple':'haetz','yoghurt':'shehakol','banana':'haadamah','rusk':'mezonot','juice':'shehakol','chee':'shehakol'}
AT={'apple':('fridge','f_apples'),'yoghurt':('fridge','f_yog'),'juice':('fridge','f_juice'),'chee':('fridge','f_cheese'),'banana':('banana',None),'rusk':('jar',None)}
def run(p,who,W,H,part):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());n=[0]
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(450);pg.screenshot(path=f'b_{who}{W}{part}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>{const p=document.querySelector('#panel'),r=p.getBoundingClientRect();return[p.innerHTML?r.bottom:0,innerHeight,p.scrollHeight-p.clientHeight,[...document.querySelectorAll('#shul .tp')].map(e=>{const q=e.getBoundingClientRect();return[e.dataset.g,Math.round(q.width),Math.round(q.height),Math.round(q.bottom)]})]}")
        if o[0]>o[1]-76 or o[2]>2:E.append(k+' does not fit '+str(o[:3]))
        for g,w,h,bt in o[3]:
            if g!='shut' and (w<44 or h<44):E.append(f'{k}: {g} is only {w} by {h}')
            if g!='shut' and bt>o[1]-80:E.append(f'{k}: {g} reaches into the bottom 80px')
    def begin(day,f={}):
        pg.evaluate("""([w,d,f])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{friend:1},...f},x:3130,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day,f]);pg.reload();pg.wait_for_timeout(800);pg.click('#who [data-go]');pg.wait_for_timeout(500)
    def tap(h):pg.wait_for_selector(f'.hs[data-h={h}]',state='attached');pg.locator(f'.hs[data-h={h}]').dispatch_event('click')
    def G(g,t=350):pg.wait_for_selector(f'#shul .tp[data-g={g}]',state='attached');pg.locator(f'#shul .tp[data-g={g}]').last.dispatch_event('click');pg.wait_for_timeout(t)
    cap=lambda:pg.inner_text('#cap')
    red=lambda:pg.evaluate("document.querySelector('#cap').classList.contains('no')")
    home=lambda:pg.wait_for_function("document.querySelector('#shul').style.display==='none'&&!document.body.classList.contains('sh')")
    save=lambda:pg.evaluate("JSON.parse(localStorage.getItem('dawn_save5'))")
    def say(name):
        pg.wait_for_selector('#panel .lines');pg.wait_for_timeout(200)
        if name not in pg.inner_text('#panel'):E.append('expected '+name+': '+pg.inner_text('#panel')[:80])
        for _ in range(12):
            for e in pg.query_selector_all('#panel .lines button'):
                try:e.click(timeout=500)
                except Exception:pass
            q=pg.query_selector('#panel [data-n]')
            if q and q.is_enabled():q.click();pg.wait_for_timeout(300)
            if not pg.query_selector('#panel .lines'):return
        E.append('stuck in '+name)
    def bracha(right,shot=None):
        # the brachot are words I say, so they are buttons. Every wrong one first: each gives its reason in a red outline, and another try
        pg.wait_for_selector(f'#panel [data-v="{right}"]');pg.wait_for_timeout(200);qs=[e.get_attribute('data-v') for e in pg.query_selector_all('#panel [data-v]')]
        if pg.query_selector('#shul .tp'):E.append('the food can be tapped while I choose the bracha')
        for q in qs:
            if q!=right:
                pg.click(f'#panel [data-v="{q}"]');pg.wait_for_timeout(200);print('  ',q,'>',cap())
                if not red():E.append('no red outline after '+q)
        if shot:sh(shot)
        pg.click(f'#panel [data-v="{right}"]');pg.wait_for_timeout(200)
        if red():E.append('red outline on the right answer '+right)
    def bite(k,shot=None):
        G(k,300);sh(shot) if shot else None;G(k,1000)
    def fridge(shot=None):
        tap('fridge');pg.wait_for_selector('#shul .tp[data-g=shut]',state='attached');pg.wait_for_timeout(600)
        if not pg.query_selector('#shul .gl7'):E.append('the fridge is not lit')
        if pg.query_selector('#panel [data-k]'):E.append('the fridge still opens a menu')
        if shot:sh(shot)
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload()
    pg.evaluate("w=>localStorage.setItem('dawn_learnt_'+w,'[\"order\"]')",who)
    for first in('yoghurt','apple') if part in('all','two') else():
        begin(2);fridge('fridge');G('f_apples',500)
        if [e.get_attribute('data-g') for e in pg.query_selector_all('#shul .tp')]!=['shut','f_yog','shut']:E.append('after the apple: '+str([e.get_attribute('data-g') for e in pg.query_selector_all('#shul .tp')]))
        sh('one_out');G('f_yog',600);pg.wait_for_selector('#shul .tp[data-g=yoghurt]',state='attached');sh('two')
        if first=='yoghurt':
            G('yoghurt');print('  ',cap())
            if 'Ha’etz first' not in cap() or not red():E.append('yoghurt first: '+cap())
            sh('first_yoghurt')
        G('apple');bracha('haetz','apple');say('Ha’etz');bite('apple','apple_bitten');G('yoghurt');bracha('shehakol','yoghurt');say('Shehakol');bite('yoghurt');bracha('nefashot','after');say('Nefashot');home();sh('end')
        s=save()
        if set(s['f']['eaten'])!={'apple','yoghurt'}:E.append('not both eaten')
        if first=='yoghurt' and 'eat' not in s['help']:E.append('help not noted')
        if not s['f'].get('ate'):E.append('breakfast not noted')
    for day in{'all':(1,2),'1':(1,),'2':(2,)}.get(part,()):
        for k,b0 in BEFORE.items():
            begin(day);h,g=AT[k]
            if g:
                fridge('fridge_d1' if k=='apple' and day==1 else None);G(g,500)
                if day==2 and k in('apple','yoghurt'):G('shut',500)# on Tuesday the other one may come out too; I close the door
            else:tap(h)
            pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached',timeout=20000);pg.wait_for_timeout(500)
            if day==1:
                if len(cap())<20:E.append('no reason for '+k+': '+cap())
                sh('why_'+k);G(k)
            else:
                if cap():E.append('Tuesday says: '+cap())
                G(k);bracha(b0,'q_'+k)
            say('');bite(k,'bite_'+k if k in('apple','chee','juice') and day==1 else None);a='hamichyah' if k=='rusk' else 'nefashot'
            if day==2:bracha(a,'a_'+k if k=='rusk' else None)
            say('Hamichyah' if k=='rusk' else 'Nefashot');home()
            if not save()['f']['eaten'].get(k):E.append(k+' not eaten')
            if day==1 and k=='apple':pg.wait_for_timeout(500);sh('back');print('  ',cap())
    # cereal: the cupboard, the box, the bowl or the pot, and the milk. Three kinds, and their brachot before and after
    if part in('all','cer'):
        begin(1,{'davened':0});tap('cereal');pg.wait_for_selector('#panel [data-a]')
        for day in(1,2):
            for k,b0,a in(('gran','mezonot','hamichyah'),('corn','shehakol','nefashot'),('rice','mezonot','nefashot')):
                begin(day);tap('cereal');pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');sh('cupboard') if day==1 and k=='gran' else None;G(k,500)
                if k=='rice':pg.wait_for_selector('#shul .tp[data-g=f_milk]',state='attached');G('f_milk',300)
                pg.wait_for_selector('#shul .tp[data-g=box]',state='attached');sh('box_'+k) if day==1 else None
                if len(cap())<20:E.append('the box says nothing: '+cap())
                G('box',300);sh('poured_'+k) if day==1 else None
                if k!='rice':pg.wait_for_selector('#shul .tp[data-g=f_milk]',state='attached');sh('milk') if day==1 and k=='gran' else None;G('f_milk',300)
                if k=='rice':
                    pg.wait_for_selector('#shul .tp[data-g=pot]',state='attached');sh('pot') if day==1 else None;G('pot',400);pg.wait_for_function("document.querySelector('#cap').innerText.includes('cooked until')");sh('cooked') if day==1 else None;G('pot',400)
                pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(400)
                if day==1:
                    if 'Peninei Halacha, Berakhot' not in cap():E.append('no source for '+k+': '+cap())
                    sh('why_'+k);G(k)
                else:G(k);bracha(b0,'q_'+k)
                say({'mezonot':'Mezonot','shehakol':'Shehakol'}[b0]);bite(k,'bite_'+k if day==1 else None)
                if day==1:pg.wait_for_selector('#panel [data-v]');sh('aft_'+k);pg.click('#panel [data-v]')
                else:bracha(a,'a_'+k if k=='rice' else None)
                say('Hamichyah' if a=='hamichyah' else 'Nefashot');home()
                if not save()['f']['eaten'].get(k):E.append(k+' not eaten')
        pg.wait_for_timeout(300);tap('cereal');pg.wait_for_timeout(2500)
        if 'enough cereal' not in cap():E.append('a second bowl: '+cap())
    if part in('all','cof'):
        # before davening the fridge stays shut, and Rachel hears about Shema and the Amidah
        begin(1,{'davened':0});tap('fridge');pg.wait_for_selector('#panel [data-a]');t=pg.inner_text('#panel')
        if ('Shema and the Amidah' if who=='w' else 'I daven first') not in t:E.append('not yet: '+t[:90])
        sh('notyet');pg.click('#panel [data-cl]')
        # coffee before davening is allowed, and black
        tap('water');pg.wait_for_selector('#objs .stw',state='attached');pg.wait_for_timeout(1200);tap('mug');pg.wait_for_selector('.hs[data-h=coffee]',state='attached')
        tap('fridge');pg.wait_for_timeout(2500)
        if 'black' not in cap():E.append('milk before davening: '+cap())
        sh('black');tap('coffee');pg.wait_for_selector('#shul .tp[data-g=coffee]',state='attached',timeout=20000);pg.wait_for_timeout(500)
        G('coffee');say('Shehakol');G('coffee',300);G('coffee',1000);home();pg.wait_for_timeout(300)
        if 'coffee before davening' not in cap():E.append('after coffee before davening: '+cap())
        sh('coffee_before')
        # after davening: the kettle, a mug, milk from the fridge, Shehakol, and I drink. Then black, without the fridge
        for milk in(1,0):
            begin(2);tap('water');pg.wait_for_selector('#objs .stw',state='attached');pg.wait_for_timeout(1200);sh('steam')
            if pg.query_selector('.hs[data-h=coffee]'):E.append('coffee before the mug')
            tap('mug');pg.wait_for_selector('.hs[data-h=coffee]',state='attached');pg.wait_for_timeout(400)
            if milk:
                fridge();G('f_milk',300);sh('milk_out')
            else:sh('cup');tap('coffee')
            pg.wait_for_selector('#shul .tp[data-g=coffee]',state='attached',timeout=20000);pg.wait_for_timeout(500);sh('coffee_milk' if milk else 'coffee_black')
            if not pg.query_selector('#shul [data-pic=tea_cup4]' if milk else '#shul [data-pic=tea_cup3]'):E.append('wrong cup, milk '+str(milk))
            G('coffee');say('Shehakol');G('coffee',300);G('coffee',1000);home();s=save()
            if s['f'].get('cof')!=3 or s['f'].get('ate'):E.append('coffee: '+str(s['f']))
            pg.wait_for_timeout(300)
            if pg.query_selector('.hs[data-h=coffee]') or pg.query_selector('#objs .stw'):E.append('the cup is still out')
        sh('after_coffee')
    print(f'b_{who}{W}_{part}','ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H,*o=a.split(',');run(p,w,int(W),int(H),o[0] if o else 'all')
