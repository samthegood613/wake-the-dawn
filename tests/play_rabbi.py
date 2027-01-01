import sys,os
from playwright.sync_api import sync_playwright
from taps import make
# plays the milk spoon and the message to the Rabbi: python3 tests/play_rabbi.py m,390,780 w,360,640
# every wrong choice first, then the right one, closing the phone half way. The facts change each time it's played, and the ruling with them:
# Daniel plays a big pot, one bowl, a steel spoon and vegetable soup. Rachel plays a week-old spoon, cold soup and yoghurt. Prints ERRORS [] if all is well
# for each case: the right choice at each question, what I can see at each, what my Rabbi's ruling must say, and what the to-do list says
CASE={'big':([1,0,1,0,0,1],['chicken','bubbling','wood','Last night','clean and dry','two litres'],['soup is kosher','pot needs nothing','lost in the soup','last night','24 hours','boiling water','back on the hob'],'Kasher the milk spoon'),
 'small':([1,0,1,0,0,0],['chicken','bubbling','wood','Last night','clean and dry','One bowl'],['soup isn’t kosher','pot needs kashering as well','24 hours','boiling water','something else for supper'],'Kasher the pot and the milk spoon'),
 'week':([1,0,1,1,0],['chicken','bubbling','wood','since last week','clean and dry'],['soup is kosher','pot needs nothing','stale','don’t need to ask how much','24 hours','boiling water'],'Kasher the milk spoon'),
 'metal':([1,0,0,0,1],['chicken','bubbling','steel','with soap','two litres'],['soup is kosher','Clean metal gives no taste','needs kashering','24 hours','boiling water'],'Kasher the milk spoon'),
 'veg':([0,0,0,0],['potatoes','bubbling','steel','so was the spoon'],['soup is kosher','doesn’t need kashering','on purpose','parev spoon'],''),
 'yog':([1,0,1,1,1,1],['chicken','bubbling','wood','cold yoghurt','a little yoghurt','two litres'],['soup is kosher','milk itself','taste is lost','needs kashering','24 hours'],'Kasher the milk spoon'),
 'cold':([1,1,0],['chicken','fridge','clean and dry'],['soup is kosher','no taste moves','doesn’t need kashering','Wash it well'],'')}
ORDER={'m':['big','small','metal','veg','yog','week','cold'],'w':['week','small','veg','metal','cold','big','yog']}
def run(p,who,W,H,turn):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(12000);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600);case=ORDER[who][turn];RIGHT,SEE,SAID,TODO=CASE[case];t=f'r_{who}{W}_{case}';n=[0]
    if turn:pg.evaluate("([w,n])=>localStorage.setItem('dawn_turn_soup'+w,String(n))",[who,turn])
    def sh(k):
        n[0]+=1;pg.screenshot(path=f'{t}_{n[0]:02d}_{k}.png')
        o=pg.evaluate("()=>{const r=document.querySelector('#panel').getBoundingClientRect(),p=document.querySelector('#panel');return[r.bottom,innerHeight,p.scrollHeight-p.clientHeight]}")
        if o[0]>o[1]-76 or(o[2]>2 and k!='review'):E.append(k+' does not fit '+str(o))
    def has(s,x):
        if x not in s:E.append('missing: '+x)
    def begin(f={}):
        pg.evaluate("""([w,x])=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:2,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{friend:0},...x},x:2200,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,f]);pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(700)
    def door():pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-a]');pg.wait_for_timeout(300)
    def living():pg.locator('.hs[data-h=x_living2],.hs[data-h=x_living]').first.dispatch_event('click');pg.wait_for_selector('.hs[data-h=door]',state='attached');pg.wait_for_timeout(1500)
    begin();door();sh('door');pg.click('#panel [data-ms2=stir]');T=make(pg,E,sh);T.tap('spoon','pot');T.tap('pot' if who=='w' else 'spoon');sh('tape');has(pg.inner_text('#cap'),'Blue is for milk')
    # the sink and the bin first: each has its reason, and nothing is put there
    for a,to,why in(('spoon','sink','First I need to stop'),('spoon','bin','throw anything away'),('pot','bin','throw anything away')):T.tap(a);T.tap(to,'places' if to=='sink' else '');has(pg.inner_text('#cap'),why)
    sh('wrong');T.tap('spoon');T.tap('side');T.tap('pot');T.tap('side');sh('aside')
    pg.wait_for_selector('#panel [data-r="1"]');pg.wait_for_timeout(300);sh('write')
    # closing the phone keeps the place, and the to-do list says what is left
    pg.click('#panel [data-x]');pg.wait_for_timeout(300);pg.locator('.hs[data-h=aside]').dispatch_event('click');pg.wait_for_timeout(1500);pg.screenshot(path=f'{t}_room1.png');pg.locator('.hs[data-h=aside2]').dispatch_event('click');pg.wait_for_timeout(3000);pg.screenshot(path=f'{t}_room2.png');has(pg.inner_text('#cap'),'still need to write')
    living();door();has(pg.inner_text('#panel'),'Write to my Rabbi');pg.click('#panel [data-ms2=stir]');pg.wait_for_selector('#panel [data-r="1"]')
    for w in(0,2):
        k=pg.locator('#panel .bub').count();pg.click(f'#panel [data-r="{w}"]');pg.wait_for_timeout(300);print('  ',pg.inner_text('#why'))
        if pg.locator('#panel .bub').count()!=k:E.append('a wrong message was sent')
    sh('no');pg.click('#panel [data-r="1"]');pg.wait_for_timeout(1900);sh('q1');has(pg.inner_text('#panel'),'a few questions')
    if pg.evaluate("()=>JSON.parse(localStorage.getItem('dawn_save5')).f.sc")!=case:E.append('not the case for this turn')
    # my Rabbi asks five or six questions. For each I answer wrongly first, against what I can see, and I'm asked to look again
    for i,r in enumerate(RIGHT):
        pg.wait_for_selector('#panel .see svg');has(pg.inner_text('#why'),SEE[i]);k=pg.locator('#panel .bub').count()
        o=pg.evaluate("()=>{const s=document.querySelector('#panel .see svg').getBoundingClientRect(),b=[...document.querySelectorAll('#panel .rs button')].map(e=>e.getBoundingClientRect()),p=document.querySelector('#panel .pscr').getBoundingClientRect(),m=document.querySelector('#panel .ms1').getBoundingClientRect();return[s.width,Math.max(...b.map(q=>q.bottom))-p.bottom,m.height]}")
        if o[0]<60 or o[1]>0 or o[2]<70:E.append(f'question {i+1} does not fit the phone '+str(o))
        pg.click(f'#panel [data-r="{1-r}"]');pg.wait_for_timeout(300);w=pg.inner_text('#why');print('  ',w)
        if not w.startswith('I look again') or pg.locator('#panel .bub').count()!=k:E.append(f'question {i+1}: a wrong answer went through')
        if i==len(RIGHT)-1:sh('again')
        if i==min(2,len(RIGHT)-1):
            # closing the phone half way keeps my place
            pg.click('#panel [data-x]');pg.wait_for_timeout(300);door();has(pg.inner_text('#panel'),'Answer my Rabbi');pg.click('#panel [data-ms2=stir]');pg.wait_for_selector('#panel .see svg');has(pg.inner_text('#why'),SEE[i])
        pg.click(f'#panel [data-r="{r}"]');pg.wait_for_timeout(1900);sh(f'q{i+2}' if i<len(RIGHT)-1 else 'ruling')
    s=pg.inner_text('#panel');print('  ',' | '.join(x for x in s.split('\n')[-9:] if x.strip()))
    for x in SAID:has(s,x)
    if ('soup is kosher' in s)==(case=='small') or ('Wait 24 hours' in s)!=bool(TODO):E.append('the wrong ruling for these facts')
    pg.evaluate("document.querySelector('#panel .ms1').scrollTop=9999");pg.wait_for_timeout(200);sh('kasher')
    pg.click('#panel [data-hm]');pg.click('#panel [data-td]');sh('todo');s=pg.inner_text('#panel .app');(has(s,TODO) if TODO else E.append('nothing to kasher, but it is on the list') if 'Kasher' in s else None)
    if 'Chicken' in s or 'Write to my' in s or 'Answer my' in s:E.append('still on the list')
    pg.click('#panel [data-hm]');pg.click('#panel [data-ms]');pg.wait_for_timeout(200);sh('list');pg.click('#panel [data-x]');pg.wait_for_timeout(300)
    door();pg.click('#panel [data-a]');pg.wait_for_selector('#panel [data-g]');s=pg.inner_text('#panel');sh('review');has(s.split('Still to')[0],'asking my Rabbi')
    print(t,'ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H=a.split(',')
        for turn in((0,1,2,3) if w=='m' else(0,4,6)):run(p,w,int(W),int(H),turn)
