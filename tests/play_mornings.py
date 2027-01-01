import sys
from playwright.sync_api import sync_playwright

LAB="""()=>{if(document.body.classList.contains('pan'))return [];const W=innerWidth,r=[...document.querySelectorAll('.hs.exit,#acts button')].filter(e=>e.offsetWidth&&getComputedStyle(e).visibility!='hidden').map(e=>{const r=e.getBoundingClientRect();return [e.innerText.trim(),r.left,r.right,r.top,r.bottom,e.scrollWidth>e.clientWidth+1]});const o=[];r.forEach((q,i)=>{if(q[1]<-1||q[2]>W+1||q[5])o.push('OFF '+q);r.slice(i+1).forEach(s=>{if(q[1]<s[2]&&s[1]<q[2]&&q[3]<s[4]&&s[3]<q[4])o.push('OVER '+q[0]+'/'+s[0])})});return o}"""
BAD=set()
def run(p,who,vp=(390,780),messy=False,cup=False):
    flip=cup;cup=(who=='w')!=cup
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':vp[0],'height':vp[1]});pg.set_default_timeout(9000)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());pg.goto('file://'+__import__('os').path.abspath('index.html')+'');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(900)
    tag=f'{who}{vp[0]}{"x" if messy else ""}{"c" if flip else ""}';n=[0]
    def sh(t):n[0]+=1;pg.screenshot(path=f'w_{tag}_{n[0]:02d}_{t}.png')
    def cap(t):print(f'  [{t}]',pg.inner_text('#cap').replace('\n',' | '))
    def hs(i,w=2600):pg.locator('.hs[data-h=phone],#phb:visible' if i=='phone' else f'.hs[data-h="{i}"]').first.dispatch_event('click');pg.wait_for_timeout(w);cap(i)
    _hs=hs
    def hs(*a):
        _hs(*a);[BAD.add(q) for q in pg.evaluate(LAB)];pg.screenshot(path=f'l_{tag}_{a[0]}.png')
    def say(i,ok=True,shot=None):
        pg.click('#say');pg.wait_for_timeout(250);pg.click(f'#panel [data-s="{i}"]');pg.wait_for_timeout(300)
        if ok:
            pg.wait_for_selector('#panel .lines');
            if shot:pg.wait_for_timeout(300);sh(shot)
            global taps
            taps=0
            while pg.query_selector('#panel .lines'):
                pg.locator('#panel [data-all]' if pg.query_selector('#panel [data-all]') else '#panel [data-n]').first.click();taps+=1   # a locator finds the button again if the panel is redrawn;pg.wait_for_timeout(60)
                if taps==1 and i=='torah':sh('torah')
            print('   taps',i,taps)
            pg.wait_for_timeout(300)
        if not pg.query_selector('#panel *'):cap('say '+i)
    def RD():
        while pg.query_selector('#panel .lines'):(pg.query_selector('#panel [data-all]') or pg.query_selector('#panel [data-n]')).click();pg.wait_for_timeout(80)
        pg.wait_for_timeout(300)
    def wash(shot=None,bed=False):
        pg.wait_for_selector('#panel [data-h="R"]');pg.wait_for_timeout(300)
        if shot:sh(shot)
        for i in range(6):
            pg.click(f'#panel [data-h="{"RL"[i%2]}"]');pg.wait_for_timeout(1150 if i==1 else 2650);(sh('pourin'),pg.wait_for_timeout(1400)) if i==1 else None
            if False:sh('drops')
        pg.wait_for_selector('#panel [data-t],#panel [data-dr],#panel .lines')
        if pg.query_selector('#panel [data-dr]'):
            pg.click('#panel [data-dr]');assert 'bracha first' in pg.inner_text('#bw');sh('bedbracha');pg.click('#panel [data-br]');pg.wait_for_selector('#panel .lines')
        if pg.query_selector('#panel .lines'):assert bed,'a bracha in the bathroom';sh('bedlines');RD()
        else:assert not bed,'no bracha beside the bed'
        pg.wait_for_selector('#panel [data-t]');sh('towel');pg.click('#panel [data-t]');pg.wait_for_timeout(700);sh('dry');pg.wait_for_timeout(1400);cap('washed')
    def morning(day):
        pg.wait_for_selector('#panel [data-x]');pg.click('#panel [data-x]');pg.wait_for_timeout(1900);sh(f'd{day}wake');cap('wake')
        if day==2:hs('phone',900);pg.click('#panel [data-b]');pg.wait_for_timeout(300);sh('d2phone');pg.click('#panel [data-ms]');sh('d2list');pg.click('#panel [data-c=friend]');pg.wait_for_timeout(200);print('  noa',pg.inner_text('#panel .ms1'));sh('d2noa');pg.click('#panel [data-bk]');pg.click('#panel [data-c=shul]');pg.click('#panel [data-r="0"]');pg.click('#panel [data-bk]');pg.click('#panel [data-x]')
        if messy:
            hs('getup',2300);sh('unmade');hs('x_bath',3800);say('modeh',False);hs('x_bed1',3000);say('asher',False);say('modeh');say('netilat',False);sh('need');pg.click('#panel [data-a]');cap('showme');hs('x_bath',3500);hs('wc',4300);hs('basin',2300);wash();hs('x_bed1',3000);say('netilat')
        else:
            say('modeh',shot=f'd{day}line')
            if cup:hs('cup',500);wash(f'd{day}wash',True)
            hs('getup',2300);sh('unmade');hs('x_bath',3800);hs('wc',4300);sh(f'd{day}bath');hs('basin',2300)
            if not cup:wash(f'd{day}wash')
            hs('x_bed1',3200)
            if not cup:say('netilat')
        pg.click('#say');pg.wait_for_timeout(400);sh(f'd{day}saymenu');pg.click('#panel .foot [data-x]')
        say('asher');hs('wardrobe',1300);sh(f'd{day}outfit');pg.click('#panel [data-o]:last-of-type');pg.wait_for_selector('#panel [data-c], #panel [data-h]',timeout=15000);pg.wait_for_timeout(400)
        if who=='m':
            for i in range(4):pg.click(f'#panel [data-c="{i}"]');pg.wait_for_timeout(120)
            pg.wait_for_timeout(900);cap('corners');say('tzitzit')
        else:
            for h in 'RL':
                q=pg.query_selector(f'#panel [data-h="{h}"] rect').bounding_box();pg.mouse.click(q['x']+q['width']/2,q['y']+q['height']/2);pg.wait_for_timeout(300)
        if day==2:
            pg.wait_for_timeout(3000);assert not pg.query_selector('#panel *'),'opened by itself';cap('dressed, no shoes');sh('noshoes');hs('x_living',3800);sh('walkedbare');hs('door',3000);cap('barefoot');hs('x_bed',4000) if pg.query_selector('.hs[data-h=x_bed]') else hs('x_bed2',4000);hs('wardrobe',2000)
        pg.wait_for_selector('#panel [data-h]',timeout=9000);sh(f'd{day}shoes')
        for h in ('RLLR' if who=='m' else 'RL'):pg.click(f'#panel [data-h="{h}"]');pg.wait_for_timeout(200)
        pg.wait_for_timeout(1300);cap('shoes')
        hs('x_living',3800);hs('books',2600)
        if messy:pg.keyboard.press('Escape')
        if messy:
            hs('x_kit',3500);hs('fruit',2400);sh('notyet');pg.click('#panel [data-b]');pg.wait_for_timeout(1500);sh('water')
            while pg.query_selector('#panel .lines'):(pg.query_selector('#panel [data-all]') or pg.query_selector('#panel [data-n]')).click();pg.wait_for_timeout(60)
            pg.click('#panel [data-bt]');pg.wait_for_timeout(1300);sh('nefashot');RD();cap('drank');hs('x_living2',5500);hs('door',3500);sh('door');pg.click('#panel [data-b]')
        else:
            if day==2:cap('took siddur');sh('siddurout');hs('sid',1500);sh('siddurmenu');pg.click('#panel [data-s=boker]')
            pg.wait_for_selector('#panel .lines')
            while pg.query_selector('#panel .lines'):(pg.query_selector('#panel [data-all]') or pg.query_selector('#panel [data-n]')).click();pg.wait_for_timeout(60)
            pg.wait_for_selector('#panel [data-h2]');sh('how');pg.click('#panel [data-e]' if day==1 else '#panel [data-h2]')
            if day==2:
                pg.wait_for_timeout(900);pg.click('#panel [data-m="eyes"]');pg.click('#panel [data-n="shoes"]');pg.wait_for_timeout(500);sh('words')
                for k in pg.eval_on_selector_all('#panel [data-m]','e=>e.map(q=>q.dataset.m)'):pg.click(f'#panel [data-m="{k}"]');pg.click(f'#panel [data-n="{k}"]')
                sh('worddone');pg.click('#panel [data-x]')
            for k in(('eyes','clothes','shoes') if day==1 else ()):
                pg.wait_for_selector(f'#panel [data-k="{k}"]');pg.wait_for_timeout(700)
                if k=='shoes':sh(f'd{day}window')
                pg.click(f'#panel [data-k="{k}"]');pg.wait_for_selector('#panel [data-x]');pg.wait_for_timeout(300)
                if k=='shoes':sh(f'd{day}think')
                pg.click('#panel [data-x]')
            pg.wait_for_timeout(900);cap('window')
            if day==2:pg.click('#hintb')
            say('torah');pg.wait_for_selector('#panel [data-x]');pg.click('#panel [data-x]');pg.wait_for_timeout(300);cap('torah')
            if who=='w' and day==1:
                pg.click('#say');pg.wait_for_timeout(400);sh('menu');pg.click('#panel [data-x]');say('daven')
            elif who=='w':hs('bag',2500) if pg.query_selector('.hs[data-h=bag]') else None;sh('bagon');hs('door',2600);sh('ready');pg.click('#panel [data-c]');pg.wait_for_timeout(500);sh('where');pg.click('#panel [data-b]')
            else:hs('door',900)
            if who=='m' and day==2:pg.wait_for_selector('#panel [data-c]');sh('ready');pg.click('#panel [data-b]');pg.wait_for_timeout(500);cap('missed');hs('door',900);pg.click('#panel [data-c]')
        if not(who=='w' and day==1 and not messy):
            pg.wait_for_timeout(2400);sh('m1');pg.wait_for_timeout(700);sh('m2')
            for q in('car','shul','door'):pg.wait_for_selector(f'#shul [data-g={q}]',timeout=15000);pg.wait_for_timeout(300);sh('j'+q);pg.eval_on_selector(f'#shul [data-g={q}]','e=>e.dispatchEvent(new MouseEvent("click"))');pg.wait_for_timeout(1100);sh('k'+q)
            pg.wait_for_selector('#you',state='attached',timeout=15000);pg.wait_for_function("document.querySelector('#shul').style.display==='block'",timeout=9000);pg.wait_for_timeout(500);sh('atshul');cap('greeting');pg.click('#panel [data-x]')
            if who=='m':
                def V(k):pg.wait_for_selector(f'#panel [data-v={k}]');pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(350)
                V('ok');sh('tef_first');V('head');assert 'arm comes first' in pg.inner_text('#cap');V('arm');V('right');assert 'weaker' in pg.inner_text('#cap');V('left');V('out');V('heart');V('ok');pg.wait_for_selector('#panel .lines');RD();pg.wait_for_timeout(500);sh('tef_arm')
                V('ok');V('talk');assert 'don’t speak' in pg.inner_text('#cap');V('nod');V('brow');V('hair');pg.wait_for_selector('#panel .lines');sh('tef_lines');RD();pg.wait_for_timeout(500);sh('tef_head');V('ok');pg.wait_for_selector('#panel .lines');RD();pg.wait_for_timeout(500);sh('tef_hand');V('ok');pg.wait_for_selector('#you',state='attached');pg.wait_for_timeout(600);sh('tef_done');pg.click('#panel [data-x]')
            pg.wait_for_timeout(400)
            for z in range(11 if day==1 else 8):
                for v in('stand','cover','bow','sit','steps','toes'):
                    q=pg.query_selector(f'#panel [data-v={v}]')
                    if not q:break
                    q.click();pg.wait_for_timeout(960)
                pg.wait_for_timeout(900 if z in(7,8) and day==1 else 0);sh(f'z{z}') if day==1 and z in(0,1,2,7,8) else None;pg.click('#panel [data-x]');pg.wait_for_timeout(300)
                if pg.query_selector('#shul image[href]') and pg.query_selector('#panel [data-v=ok]') and not pg.query_selector('#you'):pg.wait_for_timeout(500);sh('carry');V('ok')
            if who=='m':
                pg.wait_for_selector('#panel [data-v=hand]');sh('tefoff');V('head');assert 'last thing' in pg.inner_text('#cap');V('hand');V('ok');V('ok');pg.wait_for_timeout(500)
            cap('shul end');pg.click('#panel [data-a]')
        pg.wait_for_function("document.querySelector('#acts').style.visibility==='hidden'",timeout=9000);pg.wait_for_timeout(3000);sh(f'd{day}dawn')
        pg.wait_for_function("document.querySelector('#acts').style.visibility===''",timeout=15000);pg.wait_for_timeout(900);cap('after davening');pg.wait_for_timeout(900);sh('home');hs('phone',200) if False else None
        # breakfast: I open the fridge and tap a food, it stands on my table, I tap it for its bracha and tap it to eat
        def tp(g,t=350):pg.wait_for_selector(f'#shul .tp[data-g={g}]',state='attached',timeout=15000);pg.locator(f'#shul .tp[data-g={g}]').last.dispatch_event('click');pg.wait_for_timeout(t)
        k='apple' if day==1 else 'yoghurt';hs('books',3500);hs('x_kit',5500);hs('fridge',4200);sh(f'd{day}fridge');tp('f_apples' if day==1 else 'f_yog',600);tp('shut',600) if day==2 else None;pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(500);cap('table');sh(f'd{day}food');tp(k)
        if day==2:pg.click('#panel [data-v="hamotzi"]');pg.wait_for_timeout(200);cap('wrong bracha');pg.click('#panel [data-v="shehakol"]')
        pg.wait_for_selector('#panel .lines');pg.wait_for_timeout(200);sh('foodbr');pg.click('#panel [data-n]');tp(k,300);sh('bite');tp(k,1300);(pg.click('#panel [data-v=bentch]'),sh('afterq'),pg.click('#panel [data-v=nefashot]')) if day==2 else None;pg.wait_for_timeout(200);RD();pg.wait_for_function("document.querySelector('#shul').style.display==='none'");pg.wait_for_timeout(600);cap('ate');sh('ate')
        if messy:
            hs('fruit',600);hs('kcup',2500);pg.click('#panel [data-a]');pg.wait_for_timeout(1800);[(pg.click(f'#panel [data-h={q}]'),pg.wait_for_timeout(2700)) for q in 'RRLL'];sh('bnet');RD();pg.click('#panel [data-t]');pg.wait_for_timeout(2000);sh('hamotzi');RD();pg.click('#panel [data-bt]');pg.wait_for_timeout(200);sh('bread');pg.click('#panel [data-bt]');pg.wait_for_timeout(1500);sh('bentch');RD();sh('breaddone');pg.click('#panel [data-b]');hs('x_living2',5500);hs('door',3500);print(pg.inner_text('#panel'))
        if day==1:
            pg.wait_for_timeout(300);pg.keyboard.press('Escape');hs('x_living2',5500) if pg.query_selector('.hs[data-h=x_living2]') else None;hs('x_bed2',4500);hs('x_bath',4000);hs('mirror',1200);sh('mirror');pg.click('#panel [data-x]');hs('x_bed1',2600);hs('phone',1500);sh('phone');pg.click('#panel [data-ck]');sh('clockapp');pg.click('#panel [data-hm]');pg.click('#panel [data-td]');sh('todo');pg.click('#panel [data-hm]');pg.click('#panel [data-ms]');sh('list');pg.click('#panel [data-c="friend"]');sh('thread');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(300);sh('typing');pg.wait_for_timeout(1300);pg.click('#panel [data-bk]');pg.click('#panel [data-c="shul"]');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(300);sh('chat');pg.click('#panel [data-bk]');pg.click('#panel [data-x]');hs('x_living',4500);hs('door',3500)
        if day==2 and not messy:hs('x_living2',5500);hs('door',3500)
        pg.wait_for_selector('#panel .rooms [data-vs]');sh(f'd{day}door');print(pg.inner_text('#panel'));pg.click('#panel [data-a]');pg.wait_for_timeout(400)
        pg.wait_for_selector('#panel [data-g]',timeout=25000);pg.wait_for_timeout(400);sh(f'd{day}review');print(pg.inner_text('#panel'))
    pg.wait_for_timeout(200)
    if flip:pg.evaluate(f"localStorage.setItem('dawn_cup_{who}','{str(cup).lower()}')")
    if 1:
        pg.evaluate(f"localStorage.setItem('dawn_done_{who}1','true')");pg.reload();pg.wait_for_selector('#who [data-go]');sh('carry');assert 'Tuesday' in pg.inner_text('#who [data-go]');pg.evaluate(f"localStorage.removeItem('dawn_done_{who}1')");pg.reload();pg.wait_for_selector('#who [data-yr]');pg.wait_for_timeout(200)
    sh('title');pg.click(f'[data-w="{who}"]');morning(1)
    if not messy:
        pg.click('#panel [data-g="next"]');morning(2)
        pg.click('#panel [data-g="note"]');pg.fill('#nt','I never thought about <shoes>.');sh('note');pg.click('#panel [data-sv]');pg.wait_for_timeout(300);sh('notes');pg.click('#panel [data-bk]');pg.click('#panel [data-g="title"]');pg.wait_for_timeout(500);sh('title2');assert 'Shabbat' in pg.inner_text('#who [data-go]'),'the story does not go on'
    print(tag,'LABELS',sorted(BAD));print(tag,'ERRORS',errs);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H,x=a.split(',');run(p,w,(int(W),int(H)),messy='x' in x,cup='c' in x)
