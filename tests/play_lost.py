import sys,os,json
from door_map import door_map,go,AT,END
from playwright.sync_api import sync_playwright
# lost property: find something on the road, put it on the board at shul, hear from its owner and get it back to them.
# Once on a drive from home (a soft toy) and once on a free afternoon in town (a bunch of keys); then drive past one.
# Then the walks from Wander: on Shabbat the glasses stay where they are, and on Yom Tov the toy comes with me and the purse doesn't.
# python3 tests/play_lost.py m,390,780 w,320,568
def run(b,who,W,H):
    t=f'lp_{who}{W}';n=[0];E=[];pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(30000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort());pg.goto('file://'+os.path.abspath('index.html'))
    ok=lambda x,k:None if x else E.append(k)
    cap=lambda:pg.inner_text('#cap')
    def sh(k):
        n[0]+=1;pg.wait_for_timeout(900);pg.screenshot(path=f'{t}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>[...document.querySelectorAll('#panel button,#panel p,#panel h2,#cap,#nxt button')].filter(e=>e.offsetParent&&e.innerText&&!e.closest('.ms1,.app')).map(e=>[e.innerText.slice(0,20),e.getBoundingClientRect(),e.closest('#panel')?80:0]).filter(([,q,m])=>q.width&&(q.left<-1||q.right>innerWidth+1||q.top<-1||q.bottom>innerHeight-m+1)).map(q=>q[0])");ok(not r,f'{k}: does not fit {r}')
    def begin():
        F={**{k:1 for k in'modeh washed netilat wc rinsed asher dressed shoes boker torah davened tz corners made ph'.split()},'kippah':1,'chat':{'shul':1,'mom':0,'pal':0,'friend':1},'ask':{'gossip':[2],'supper':[1],'rabbi':[1,1,0,1,0 if who=='m' else 1,0,1],'desk':[2]},'kel':1}
        pg.evaluate("([w,f])=>{localStorage.clear();localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:2,cup:false,f,x:2200,pose:'up',log:{},help:[],got:[],L:1,t:480}))}",[who,F]);pg.reload();pg.click('#who [data-go]');pg.wait_for_timeout(900)
    # the story keeps its own record, and a free afternoon keeps another
    rec=['dawn_lost'];state=lambda:pg.evaluate("([w,k])=>(JSON.parse(localStorage.getItem(k)||'{}')||{})[w]||{}",[who,rec[0]])
    def v(q):
        k=f'#panel [data-v="{q}"]';pg.wait_for_selector(k);pg.wait_for_timeout(200);pg.click(k);pg.wait_for_timeout(250)
    def tap(k):pg.wait_for_selector(f'#shul .tp[data-g={k}]',state='attached');pg.wait_for_timeout(300);pg.evaluate(f"document.querySelector('#shul .tp[data-g={k}]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(250)
    def visit():
        pg.wait_for_timeout(500);pg.locator('#hot [aria-label="Front door"]').first.dispatch_event('click');pg.wait_for_selector(END);pg.wait_for_timeout(300);go(pg,'shul')
    def find(k):
        pg.wait_for_selector('#lostroad',state='attached')
        pg.wait_for_function("()=>{const r=document.querySelector('#lostroad circle:last-child');if(!r)return false;const b=r.getBoundingClientRect(),y=(b.top+b.bottom)/2,x=(b.left+b.right)/2;return y>90&&y<innerHeight-90&&x>0&&x<innerWidth}")
        sh(k+'_road');ok('lying by the road' in cap(),'no words: '+cap());b0=pg.eval_on_selector('#lostroad',"e=>{const b=e.getBoundingClientRect();return[b.left,b.right,b.width]}");ok(b0[0]>=-4 and b0[1]<=W+4 and b0[2]>=44,f'{k} on the road {b0}')
        pg.evaluate("document.querySelector('#lostroad').dispatchEvent(new MouseEvent('click',{bubbles:true}))");pg.wait_for_selector('#panel [data-ok]');sh(k+'_found')
        ok('hashavat aveidah' in pg.inner_text('#panel'),'no mitzvah');at=pg.eval_on_selector('#me,#tcar',"e=>e.getAttribute('transform')");pg.wait_for_timeout(1500);ok(pg.eval_on_selector('#me,#tcar',"e=>e.getAttribute('transform')")==at,'the car drives on while I pick it up')
        ok(state().get('k')==k and state().get('st')=='bag','not in my bag: '+str(state()));pg.click('#panel [data-ok]')
    def notice(k,wrong):
        pg.wait_for_selector(f'#panel [data-v={k}]');sh(k+'_choose');v(wrong);ok('isn’t what I found' in cap(),'wrong thing: '+cap());v(k);pg.wait_for_selector('#panel [data-v=ok]');sh(k+'_board');ok('••• ••• ••••' in pg.text_content('#shul'),'no number');v('ok');ok(state().get('st')=='pinned','not pinned');ok('on the board' in cap(),'after pinning: '+cap())
    def message(k,how):
        pg.wait_for_selector('#nxt.on [data-go1]');ok('notice' in pg.inner_text('#nxt'),'note: '+pg.inner_text('#nxt'));sh(k+'_note');ok(state().get('st')=='called','not called');ok(pg.inner_text('#phb').strip()!='','no badge');pg.click('#nxt [data-go1]');pg.wait_for_selector('#panel [data-l]');sh(k+'_message');pg.click(f'#panel [data-l={how}]');pg.wait_for_selector('#rp .bub:not(.typ)');sh(k+'_thanks');ok('hank' in pg.inner_text('#rp'),'no thanks');ok(state().get('st')=='done','not done')
        pg.click('#panel [data-bk]');pg.wait_for_selector('#panel [data-c=lost]');sh(k+'_messages');pg.click('#panel .off1')
        pg.wait_for_selector('#shul .tp[data-g=it]',state='attached');ok('back' in cap(),'the return: '+cap());sh(k+'_return');tap('it')
        pg.wait_for_function("document.querySelector('#cap').innerText.includes('Thank you')");sh(k+'_given');pg.wait_for_function("document.querySelector('#cap').innerText.includes('hashavat aveidah')");ok(state().get('ret')==1,'not given back')
    # never by itself in a test
    begin();pg.evaluate("()=>{LOSTS.chance=1}");visit();pg.wait_for_timeout(1500);ok(not pg.query_selector('#lostroad'),'turned up by itself')
    # a drive from home to shul: the toy
    begin();ok(pg.evaluate("lostThing('toy')"),'lostThing');visit();find('toy');notice('toy','purse');tap('turn');tap('out');message('toy','c')
    ok(pg.evaluate("lostPick()") is None,'a second one by itself')
    # a free afternoon: the keys, picked up on the way to the shops, waiting in my bag until I go to shul
    begin();rec[0]='dawn_p_lost';pg.evaluate("w=>wander(w)",who);pg.wait_for_function("document.querySelector('#cap').innerText.includes('free afternoon')");pg.evaluate("lostThing('keys')")
    pg.wait_for_timeout(700);pg.locator('#hot [aria-label="Front door"]').first.dispatch_event('click');pg.wait_for_selector('#shul .tp[data-g=shops]',state='attached');tap('shops');find('keys')
    pg.wait_for_selector('#shul .tp[data-g=jud]',state='attached');tap('jud');v('go');pg.wait_for_selector('#panel [data-v=home]');ok('board at shul' in pg.inner_text('#cap'),'no gentle words: '+cap());sh('keys_town');ok(pg.evaluate("lostThing('glasses')") and pg.evaluate("lostPick()") is None,'a second find while one is open');pg.evaluate("LOSTS.next=null")
    tap('shul');notice('keys','toy');tap('turn');tap('out');pg.wait_for_selector('#panel [data-v=home]');v('home');message('keys','d')
    ok(pg.evaluate("localStorage.getItem('dawn_lost')") is None,'the free afternoon changed the story');rec[0]='dawn_lost'
    # drive past one: nothing is said, and nothing is kept
    begin();pg.evaluate("lostThing('passport')");visit();pg.wait_for_selector('#lostroad',state='attached');pg.wait_for_selector('#shul .tp[data-g=turn]',timeout=25000);ok(not pg.query_selector('#lostroad'),'still on the road');ok(state()=={},'kept: '+str(state()));ok('lying' not in cap() and 'bag' not in cap(),'said something: '+cap());ok(not pg.query_selector('#panel [data-v=passport]'),'asked for a notice');sh('passed')
    # something still in my bag from another day: a gentle note at home, which takes me to shul
    begin();pg.evaluate("w=>localStorage.setItem('dawn_lost',JSON.stringify({[w]:{k:'glasses',st:'bag',on:'work'}}))",who);pg.wait_for_selector('#nxt.on [data-go1]');ok('notice at shul' in pg.inner_text('#nxt'),'note: '+pg.inner_text('#nxt'));sh('bag_note');pg.click('#nxt [data-go1]');pg.wait_for_selector('#shul .tp[data-g=to]');tap('to');notice('glasses','passport');tap('turn');tap('out');message('glasses','c')
    # the walks
    red=lambda:pg.evaluate("()=>document.querySelector('#cap').classList.contains('no')||!!document.querySelector('#panel.no')")
    def see(q):pg.wait_for_selector(f'#panel [data-v={q}]');pg.wait_for_timeout(700)
    def wrong(f,say,k):f();pg.wait_for_timeout(350);ok(say in cap(),f'{k}: '+cap());ok(red(),f'{k}: no red outline');sh(k)
    def big():
        r=pg.evaluate("()=>[...document.querySelectorAll('#shul .tp')].map(e=>{const b=e.getBoundingClientRect();return[e.dataset.g,Math.min(b.width,b.height),b.left,b.right]})")
        for q in r:ok(q[1]>=44 and q[2]>=-4 and q[3]<=W+4,f'hard to tap: {q}')
    pg.evaluate("()=>{localStorage.clear();localStorage.setItem('dawn_all','true')}");pg.reload();pg.click('[data-wan]');pg.wait_for_selector('[data-wd=shab]');before=pg.evaluate("()=>JSON.stringify(localStorage)")
    ok(pg.get_attribute('[data-wd=wk]','aria-pressed')=='true','the week comes first');pg.click('[data-wd=shab]');sh('walk_whose');pg.click(f'[data-ww={who}]')
    see('ok');ok('no eruv' in cap() and 'Shabbat 21:4' in cap(),'taught first: '+cap());sh('shab_taught');ok(not pg.query_selector('#panel [data-rd]'),'a bicycle on Shabbat');v('ok')
    see('leave');sh('shab_found');big();wrong(lambda:tap('glasses'),'I don’t carry them','shab_carry');v('leave');see('ok');ok('22:11' in cap(),'what I may do: '+cap());v('ok')
    see('pin');big();wrong(lambda:v('pin'),'I don’t write on Shabbat','shab_write');tap('rab');see('ok');ok('announce' in cap(),'the Rabbi: '+cap());sh('shab_rabbi');v('ok')
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('Shabbat is over')");sh('shab_after');big();tap('glasses');see('ok');sh('shab_board');ok('some glasses' in pg.text_content('#shul'),'the notice');v('ok');pg.wait_for_selector('#panel [data-a]');sh('shab_end')
    pg.click('#panel [data-a]');see('ok');ok('Festivals 6:1' in cap(),'carrying: '+cap());v('ok');pg.wait_for_function("document.querySelector('#cap').innerText.includes('Festivals 6:5')");sh('yt_taught');v('ok')
    see('none');sh('yt_found');big();wrong(lambda:tap('purse'),'Money is muktzeh','yt_purse');wrong(lambda:v('none'),'isn’t muktzeh','yt_none');tap('toy');see('ok');sh('yt_toy')
    ok(pg.query_selector('.lying[data-k=purse]') is not None and not pg.query_selector('.lying[data-k=toy]'),'what is left in the street');v('ok')
    see('back');wrong(lambda:v('back'),'still muktzeh','yt_back');wrong(lambda:v('pin'),'I don’t write on Yom Tov','yt_write');tap('rab');see('ok');ok('22:11' in cap(),'announcing: '+cap());sh('yt_rabbi');v('ok')
    pg.wait_for_function("document.querySelector('#cap').innerText.includes('Yom Tov is over')");sh('yt_after');tap('purse');see('ok');v('ok');pg.wait_for_selector('#panel [data-b]');sh('yt_end');pg.click('#panel [data-b]');pg.wait_for_selector('[data-wan]')
    ok(pg.evaluate("()=>JSON.stringify(localStorage)")==before,'the walk left something behind: '+pg.evaluate("()=>JSON.stringify(localStorage)")[:200])
    print(f'{t} ERRORS',E);pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(b,w,int(W),int(H))
    b.close()
