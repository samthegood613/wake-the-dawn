"""The shared meal: python3 tests/play_meal.py m,390,780,many w,320,568,friends
Calls meal() as a chapter would, and plays it by tapping the things on the table. The fourth word chooses the meal:
home     a loaf on a weekday, shown; I eat it plain
friends  challot on Shabbat and Rosh Chodesh, asked, with wrong answers first: Retzei, then Ya'aleh veYavo, and no zimun
many     challot on Chanukah with three men: someone else says Hamotzi, a zimun for Daniel and for Rachel, Al Hanissim
hall     the big hall of sheva-table.js, as for a brit: ten men and no wedding words
two      Daniel and one other man: no zimun
plain    no bread: Mezonot, Ha'etz, Ha'adamah, Shehakol in that order, wrong taps first, then Al Hamichyah and Borei Nefashot
Prints ERRORS [] if all is well"""
import sys,os,shutil,json
from playwright.sync_api import sync_playwright
MEALS={'home':dict(at='home',bread='loaf',food=['soup','salad'],teach=1),
 'friends':dict(at='friends',bread='challot',food=['soup','chick'],day=['shab','rc'],men=1,teach=0,talk=[['Leah: “Who made the soup?”','','“I did.”']]),
 'many':dict(at='many',bread='challot',food=['chick','salad'],day=['chan'],men=3,lead='Ezra',motzi='Ezra',mayim='Ezra',teach=1),
 'hall':dict(at='sheva',hall=dict(names={},out=['norm']),bread='loaf',food=['soup','chick'],men=12,ten=1,lead='The Rabbi',up='rb',mayim='Ezra',teach=1),
 'two':dict(at='noa',bread='challot',food=['soup'],day=['yt'],yt='sukkot',men=1,teach=1),
 'plain':dict(at='noa',food=['yoghurt','salad','apple','rusk'],teach=0)}
def run(p,who,W,H,kind):
    b=p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium') or '/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:(E.append(str(e)),print('  PAGE',str(e)[:300])));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("""w=>{localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:2,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,ph:1,chat:{}},x:1700,pose:'up',log:{},help:[],got:[],L:1,t:700}))}""",who)
    pg.reload();pg.wait_for_timeout(700);pg.click('#who [data-go]');pg.wait_for_timeout(800)
    o=MEALS[kind];t=f'meal_{who}{W}_{kind}';n=[0]
    def ok(x,k):
        if not x:E.append(k);print('  WRONG',k)
    def sh(k):
        pg.wait_for_timeout(280);n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        r=pg.evaluate("()=>{const p=document.querySelector('#panel');return p.innerHTML?[p.getBoundingClientRect().bottom,innerHeight]:[0,999]}")
        if r[0]>r[1]-76:E.append(f'{k} low {r}')
    cap=lambda:pg.inner_text('#cap')
    def tap(g,k=''):
        q=f'#shul .tp[data-g={g}]';pg.wait_for_selector(q,state='attached');pg.wait_for_function("()=>!document.querySelector('#panel .lines')")
        if k:sh(k)
        pg.wait_for_timeout(200);r=pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect();return[r.top+r.height/2,r.left+r.width/2,c.bottom,innerHeight,innerWidth,r.width,r.height]}",q)
        if not(r[2]<r[0]<r[3]-80 and 0<r[1]<r[4]):E.append(f'{g} out of sight {r}')
        if min(r[5],r[6])<30:E.append(f'{g} too small {r}')
        pg.mouse.click(r[1],r[0]);pg.wait_for_timeout(260)
    said=[]
    def say(k=''):
        pg.wait_for_selector('#panel .lines');head=lambda:pg.inner_text('#panel h2').split(' 1 of')[0].rstrip('0123456789 of') if pg.query_selector('#panel .lines') else '';said.append(pg.inner_text('#panel h2').split('\n')[0]);txt='';h0=head()
        if k:sh(k)
        while pg.query_selector('#panel .lines') and head()==h0:
            a=pg.query_selector('#panel [data-all]')
            if a:a.click()
            x=pg.inner_text('#panel')
            if x not in txt:txt+=x
            if k and ('Retzei' in x or 'veYavo' in x or 'Hanissim' in x):sh('add')
            pg.click('#panel [data-n]');pg.wait_for_timeout(120)
        return txt
    def go():pg.wait_for_selector('#panel [data-v=ok]');pg.click('#panel [data-v=ok]');pg.wait_for_timeout(200)
    pg.evaluate("o=>{window.R=0;meal(o).then(r=>window.R=r)}",o);pg.wait_for_timeout(500)
    if o.get('bread'):
        if not o['teach']:tap('bread','table');ok('before Hamotzi' in cap(),'no reason: '+cap());sh('why');tap('soup');ok('wash' in cap(),cap());tap('cup')
        else:tap('cup','table')
        pg.wait_for_selector('#panel [data-h=L]');pg.click('#panel [data-h=L]');ok('right hand' in pg.inner_text('#wt'),'left first');sh('wash')
        for h in 'RRLL':
            pg.wait_for_timeout(120);c=pg.locator('#panel circle[fill="#ffc75e"]').count();pg.click(f'#panel [data-h={h}]')
            if h=='R' and not c:pg.wait_for_timeout(900);sh('pour')
            pg.wait_for_function("c=>{const n=document.querySelectorAll('#panel circle[fill=\"#ffc75e\"]').length;return n>c||!document.querySelector('.mlh')}",arg=c);pg.wait_for_timeout(120)
        say();ok('Netilat' in said[-1],said[-1]);pg.wait_for_selector('#panel [data-t]');sh('towel');pg.click('#panel [data-t]');pg.wait_for_timeout(1700)
        if o.get('motzi'):ok('for all of us' in cap(),cap());sh('motzi');go()
        else:tap('bread','hold');say();ok('Hamotzi' in said[-1],said[-1])
        if kind!='home':tap('salt','cut');ok('baked with salt' in cap(),cap());sh('salt')
        tap('bread')
        sh('meal')
        left=list(o['food'])
        while left:
            pg.wait_for_function("()=>document.querySelector('#panel [data-v=ok]')||(document.querySelector('#shul .tp')&&!document.querySelector('#panel button'))")
            if pg.query_selector('#panel [data-v=ok]'):sh('talk');go();continue
            tap(left.pop(0))
        if o.get('mayim'):pg.wait_for_selector('#panel [data-v=ok]');ok('mayim acharonim' in cap(),cap());sh('mayim');go()
        z=o['men']+(who=='m')>=3 if o.get('men') else False
        if z:
            pg.wait_for_selector('#panel [data-v=ok]');ok('nevarech' in cap(),cap());sh('zimun');go();say();ok(said[-1]=='I answer','zimun 1');sh('zimun2');ok(('Eloheinu' in cap())==bool(o.get('ten')),'ten men: '+cap());go();say();ok(said[-1]=='I answer','zimun 2')
        elif o['teach']:ok('nevarech' not in cap(),'a zimun without three men')
        D=o.get('day',[]);want=(['hanis'] if 'chan' in D or 'pur' in D else [])+(['retzei'] if 'shab' in D else [])+(['yaaleh'] if 'rc' in D or 'yt' in D else [])
        for w in want:
            if o['teach']:go()
            else:
                pg.wait_for_selector('#panel [data-v=hanis]');x='hanis' if w!='hanis' else 'retzei';pg.click(f'#panel [data-v={x}]');pg.wait_for_timeout(250);ok('is for' in cap(),cap());sh('ask');pg.click(f'#panel [data-v={w}]');pg.wait_for_timeout(300)
        txt=say('bentsh')
        for w,l in (('hanis','Hanissim'),('retzei','Retzei'),('yaaleh','Ya’aleh veYavo')):ok((l in txt)==(w in want),f'bentshing: {l}')
        ok(all(x in txt for x in('Hazan'.lower(),'Nodeh','Yerushalayim','hatov')),'a bracha is missing')
        ok(txt.find('Hanissim')<txt.find('Rachem') and ('retzei' not in want or txt.find('Rachem')<txt.find('Retzei')),'the order of bentshing')
    else:
        tap('apple','table');ok('comes before' in cap(),cap());sh('why')
        for f,br in(('rusk','Mezonot'),('apple','Etz'),('salad','Adamah'),('yoghurt','Shehakol')):
            if f=='salad':tap('yoghurt');ok('Adamah comes before Shehakol' in cap().replace('Ha’a','A').replace('Pri A','Pri A') or 'comes before' in cap(),cap())
            tap(f);say();ok(br.lower() in said[-1].lower(),f+': '+said[-1])
        say();ok('Hamichyah' in said[-1],said[-1]);say('after');ok('Nefashot' in said[-1],said[-1])
    pg.wait_for_function("()=>window.R",timeout=8000);ok(pg.evaluate("window.R.done")==1,'not finished')
    b.close();print(t,said,'ERRORS',E);assert not E
with sync_playwright() as p:
    for arg in sys.argv[1:] or ['m,390,780,home','w,320,568,friends','m,390,780,many']:
        who,w,h,k=arg.split(',');run(p,who,int(w),int(h),k)
