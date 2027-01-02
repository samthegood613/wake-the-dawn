import sys,os,traceback
from playwright.sync_api import sync_playwright
# plays the friend who converts: python3 tests/play_friend.py m,390,780 w,320,568
# m: Josh. Three evenings of cards, the Beth Din beside him and then again as him. w: Leah. One evening, answers as her, leaves in the middle and comes back. Wrong answers come first everywhere.
# add ,cards to play only the cards on their own, until every card in the bank has been on the table: python3 tests/play_friend.py m,390,780,cards w,320,568,cards
# add ,seats to look only at the Beth Din, from both chairs. Prints ERRORS [] if all is well
STATE="""()=>{const P=document.querySelector('#panel'),c=document.querySelector('#cap');return{cap:c.innerText,no:c.classList.contains('no'),fade:+getComputedStyle(document.querySelector('#fade')).opacity,
 b:[...P.querySelectorAll('[data-v]')].map(e=>[e.dataset.v,e.innerText]),pg:!!P.querySelector('.pg7'),ln:!!P.querySelector('.lines'),end:!!P.querySelector('[data-b]'),t:[...document.querySelectorAll('#shul .tp')].map(e=>[e.dataset.g,e.getAttribute('aria-label')]),tr:typeof trail=='undefined'?0:trail.l.length}}"""
FIT="""()=>{const o=[],H=innerHeight,c=document.querySelector('#cap'),cb=c.innerText?c.getBoundingClientRect().bottom:0,d=document.querySelector('#panel'),p=d.getBoundingClientRect();let low=H-79;
 if(d.innerHTML){low=p.top+3;if(p.bottom>H-76)o.push('panel low '+p.bottom);if(!d.querySelector('.lines')&&d.scrollHeight-d.clientHeight>2)o.push('panel scrolls '+d.scrollHeight+'/'+d.clientHeight);if(cb&&p.top<cb-1)o.push('panel over the words '+p.top+' '+cb);d.querySelectorAll('button').forEach(e=>{const r=e.getBoundingClientRect();if(r.height<44||r.width<44)o.push('small button '+e.innerText);if(e.scrollWidth>e.clientWidth+2)o.push('button text cut '+e.innerText)})}
 if(!d.querySelector('.pg7,.lines,[data-b]'))document.querySelectorAll('#shul .tp').forEach(e=>{const t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect();if(r.width<43.5||r.height<43.5)o.push(e.dataset.g+' small '+r.width.toFixed()+'x'+r.height.toFixed());if(r.top<cb-3||r.bottom>low||r.left<-3||r.right>innerWidth+3)o.push(e.dataset.g+' out '+[r.left,r.top,r.right,r.bottom,cb,low].map(Math.round))});
 if(/undefined|NaN/.test(document.body.innerText))o.push('undefined');return o}"""
def run(b,who,W,H,mode):
    m=who=='m';N='Josh' if m else 'Leah';pal='Ezra' if m else 'Noa';E=[];n=[0];nq=[0]
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(20000);pg.on('pageerror',lambda e:(E.append(str(e)),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html')+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600)
    st=lambda:pg.evaluate(STATE)
    def ok(x,t):
        if not x and t not in E:E.append(t);print('  WRONG',t);n[0]+=1;pg.screenshot(path=f'friend_{who}{W}_wrong{n[0]:03d}.png')
    def sh(k):pg.wait_for_timeout(300);n[0]+=1;pg.screenshot(path=f'friend_{who}{W}_{mode}{n[0]:03d}_{k}.png')
    def fits(k):
        l=pg.evaluate(FIT)
        for _ in range(4):  # the panel slides in
            if not l:return
            pg.wait_for_timeout(200);l=pg.evaluate(FIT)
        for e in l:ok(0,f'{who}{W} {k}: {e}')
    ready="()=>getComputedStyle(document.querySelector('#fade')).opacity<.05&&!rewinding()&&(document.querySelector('#panel [data-v],#panel .pg7,#panel .lines,#panel [data-b]')||(document.querySelector('#shul .tp')&&!document.querySelector('#panel button')))"
    def wait():pg.wait_for_function(ready,timeout=30000);pg.wait_for_timeout(40);return st()
    def but(v):
        pg.evaluate("()=>document.querySelector('#panel').firstElementChild.dataset.old=1");pg.click(f'#panel [data-v="{v}"]');pg.wait_for_function("()=>!document.querySelector('#panel [data-old]')",timeout=9000);pg.wait_for_timeout(40)
    def tap(g):
        r=pg.evaluate("""q=>{const e=document.querySelector(q),t=e.querySelector(':scope>rect:last-child')||e,r=t.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return[x,y,!!h&&e.contains(h)]}""",f'#shul .tp[data-g="{g}"]')
        ok(r[2],f'{g} is covered by something: '+st()['cap'][:60]);pg.mouse.click(r[0],r[1]);pg.wait_for_timeout(60)
    def pages():
        k=0
        while pg.query_selector('#panel .pg7'):fits('a page');k+=1;ok(k<9,'too many pages');pg.click('#panel [data-nx]');pg.wait_for_timeout(60)
    def lines():
        a=pg.query_selector('#panel [data-all]')
        if a:a.click()
        pg.wait_for_timeout(450);ok(pg.evaluate("document.querySelector('#panel').getBoundingClientRect().bottom<innerHeight-76"),'a bracha is low');pg.click('#panel [data-n]');pg.wait_for_timeout(60)
    def red(t):s=st();ok(s['no'],f'no red outline after {t}: '+s['cap'][:80])
    def plain(s):ok(not s['no'],'red on a right answer: '+s['cap'][:80])
    B=pg.evaluate('w=>bank9(w)',who);bank=B['q'];nm=B['names'];g=dict(B['ids'])
    def find(c,kind):
        c=c.replace('\n',' ');l=[x for x in bank if c.startswith(x[0]) and x[1][0] in kind];l.sort(key=lambda x:-len(x[0]));ok(l,'which card is this? '+c);return l[0]
    seen=set()
    def question(s,tricky=True,shots=False):
        """one question, whatever way its card is played: a wrong answer, and then the right one"""
        v=[x[0] for x in s['b']];fits(s['cap'][:60]);nq[0]+=1;look=nq[0]%9==0
        if 'guess' in v:
            if shots and 'book' not in seen:seen.add('book');sh('book')
            if tricky:but('guess');red('guess')
            but('look');pg.wait_for_selector('#panel .pg7,#panel [data-v=r]')
            pages();s=wait();fits('the chapters of the book')
            if tricky:but(next(x[0] for x in s['b'] if x[0][0]=='w'));red('the wrong chapter')
            but('r');pages();return
        if v==['y','x']or v==['x','y']:
            t=s['cap'].split(': “')[-1].split('?”')[0];c=find(s['cap'],['say']);right='y' if c[1][1]==t else 'x'
            if tricky:but('x' if right=='y' else 'y');red('my friend’s answer');fits('his answer: '+c[2])
            but(right);return
        if s['t'] and any(t[0][0]=='i' and t[0][1:].isdigit() for t in s['t']):
            c=find(s['cap'],['tap','ord']);f=c[1];G={nm[t[1]]:t[0] for t in s['t'] if t[1] in nm}
            if shots and f[0] not in seen:seen.add(f[0]);sh(f[0])
            want=[f[1]] if f[0]=='tap' else f[1]
            if tricky:
                for w in(list(f[2]) if f[0]=='tap' else want[-1:]):tap(G[w]);red(c[2]+' '+w);fits(c[2]+' after '+w)
            for w in want:tap(G[w]);pg.wait_for_timeout(50)
            return
        if 'look' in v and look:
            but('look');pages();return
        if '1' in v and '0' in v:
            c=find(s['cap'],['yn']);r=str(c[1][1])
            if tricky:but('0' if r=='1' else '1');red(c[2]);fits(c[2]+' after a wrong answer')
            but(r);return
        if 'r' in v:
            if shots and 'say' not in seen:seen.add('say');sh('say')
            if tricky:
                for w in[x for x in v if x not in('r','look')]:but(w);red(s['cap'][:50]);fits(s['cap'][:50]+' after '+w)
            but('r');return
        raise Exception('what is this? '+str(s)[:400])
    def evening(hands,tea=0,every=False,shots=False,other=0):
        """cards, eight at a time, until we've had enough"""
        h=0
        while True:
            s=wait();v=[x[0] for x in s['b']]
            if s['pg']:pages();continue
            if s['ln']:lines();continue
            cs=[t[0] for t in s['t'] if t[0][0]=='c' and t[0][1:].isdigit()]
            if cs:
                fits('the cards')
                if shots and h==0 and len(cs) in(8,5):sh('cards')
                if shots and 'answer' not in seen and ': “' in s['cap']:seen.add('answer');sh('answer')
                tap(cs[len(cs)//2]);continue
            if 'more' in v:
                h+=1;fits('more cards')
                if tea and 'tea' in v:
                    if shots:sh('more')
                    but('tea');tea=0;h-=1;s=wait();tap('ok');s=wait();
                    if shots:sh('tea')
                    continue
                if h>=hands:but('stop');return
                if other:but('sub');other=0;wait();fits('another subject');but('kit');continue
                but('more');continue
            if v==['ok']:
                plain(s);fits(s['cap'][:60])
                but('ok');continue
            question(s,True,shots)
    def go(t):s=wait();ok(t in s['cap'],f'not “{t}”: '+s['cap']);plain(s);fits(t);but('ok')
    def no(g,t):s=wait();tap(g);s=st();ok(t in s['cap'],f'{g}: '+s['cap']);ok(s['no'],g+' has no red outline');fits(g+' no')
    def beth(seat,shots=True,leave=0):
        """seat as: I answer, a wrong answer first. seat by: I listen, and am asked nothing"""
        c=0;asked=0;talk=[];brk=leave
        while True:
            s=wait();v=[x[0] for x in s['b']]
            if s['pg']:pages();continue
            fits(s['cap'][:60]);c+=1
            if brk and c==brk:
                brk=0;was=s['cap'];pg.click('#menu');pg.wait_for_selector('[data-c1=friend]');pg.click('[data-c1=friend]');pg.wait_for_selector('#panel [data-v=on]');pg.wait_for_timeout(300);but('on');s=wait();ok(s['cap']==was,'came back to another place: '+s['cap']+' / '+was);continue
            if v==['ok']:
                plain(s);talk.append(s['cap'])
                if shots and (c in(1,4,9,16,22,30,41,55) or 'jug' in s['cap'] or 'Mazal tov' in s['cap'] or 'looks along' in s['cap']):sh(seat+f'_{c:02d}')
                last='schedule' in s['cap'];but('ok')
                if last:go('all three of you');return c,asked,talk
                continue
            ok(seat=='as','beside my friend I am asked something: '+s['cap']);asked+=1
            if shots and asked in(1,4,8):sh('as_question')
            if 'a0' in v:but(f'a{asked%2}')
            else:question(s)
    def choose(seat,shot=0):
        wait();fits('two chairs')
        if shot:sh('two_chairs')
        tap(seat)
    def opened(k):
        pg.click('[data-yr]') if pg.query_selector('[data-yr]') else 0
        pg.click(f'[data-pw={who}]');pg.click('[data-tb=day]' if k=='friend' else '[data-tb=year]');pg.click('[data-c1=friend]' if k=='friend' else f'[data-y={k}]')
    if mode=='cards':
        opened('cards');total=list(g);s=wait();go('more cards')
        groups=[('sha',['fri','nig','day','out']),('kit',['kit','bra']),('yea',['tef','yea','hom'])]
        for i,(sub,G) in enumerate(groups):
            if i:opened('cards');go('more cards')
            s=wait();fits('subjects')
            if not i:sh('subjects')
            but(sub);k=len([t for t in total if g[t] in G]);evening(-(-k//8),tea=i==0,shots=not i)
            pg.wait_for_selector('#panel [data-b]');ok('We talked about' in pg.inner_text('#panel'),'the end of the cards');fits('end of the cards')
            if not i:sh('end')
            pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]')
        done=pg.evaluate("w=>JSON.parse(localStorage.getItem('dawn_friend_'+w)||'[]')",who);miss=[t for t in total if t not in done];ok(not miss,f'never on the table: {miss}');print(f'{who} {W}: {len(done)} of {len(total)} cards were played');pg.close();return E
    opened('friend')
    go('walking home with bagels');s=wait();sh('street');go('book of Ruth');wait();sh('tells')
    s=wait();fits('what do I say');sh('what_do_I_say')
    for v in[x[0] for x in s['b'] if x[0]!='ty']:but(v);red(v);fits('said '+v);sh('said_'+v) if v=='why' else 0
    but('ty');go('one at a time');go('six people');go('practise with me');go('these are yours')
    wait();fits('home');sh('home');no('phone','I don’t write');no('bagel','can wait');tap('book');pg.wait_for_selector('#panel .pg7')
    for i in range(3):sh(f'page{i+1}');fits('page');pg.click('#panel [data-nx]');pg.wait_for_timeout(120)
    go('The questions are our own')
    if mode=='seats':
        wait();tap('c0')
        while True:
            s=wait()
            if s['pg']:pages();continue
            if 'stop' in[x[0] for x in s['b']]:but('stop');break
            if any(t[0][0]=='c' for t in s['t']) and not s['b']:tap(next(t[0] for t in s['t'] if t[0][0]=='c'));continue
            if [x[0] for x in s['b']]==['ok']:but('ok');continue
            question(s,False)
        wait();but('stop')
    else:evening(1,tea=1,shots=True)
    s=wait();ok('haven’t done the kitchen' in s['cap'],s['cap'])
    if m and mode!='seats':
        but('yes');go('the kugel was hot');evening(1);s=wait();ok('One more evening' in s['cap'],s['cap']);but('yes');go('our last evening'.replace('our','Our'));evening(2,other=1)
    else:but('no')
    first='by' if m else 'as';choose(first,1);c,a,talk=beth(first,leave=0 if m else 20);print(f'{who} {W} {first}: {c} steps, {a} asked')
    if first=='by':ok(a==0,'asked while I listen')
    s=wait();ok('other chair' in s['cap'],s['cap']);fits('the other seat');sh('other_seat')
    if m or mode=='seats':
        but('other');second='as' if first=='by' else 'by';c,a,talk2=beth(second);print(f'{who} {W} {second}: {c} steps, {a} asked')
    else:but('go')
    s=wait();ok('Tuesday at nine' in s['cap'] and ('bris' in s['cap'])==m,s['cap']);fits('diary');no('d4',f'{N} said Tuesday');tap('d2');wait();sh('diary');ok('in my diary' in st()['cap'],st()['cap']);tap('ok');s=wait();sh('happened')
    ok(('bris' in s['cap'])==m and ('Yehoshua ben Avraham Avinu' if m else 'Leah bat Avraham Avinu') in s['cap'],s['cap']);go('happened')
    s=wait();ok('There’s a Kiddush today' in s['cap'],s['cap']);sh('kiddush_card');tap('card');wait();sh('savri');go('Savri');wait();sh('announced');go('Today’s Kiddush is from '+N);wait();sh('thanks');go('a chair for me')
    wait();fits('kiddush');sh('kiddush')
    def yes(g,t):wait();tap(g);s=wait();ok(t in s['cap'],f'{g}: '+s['cap']);plain(s);fits('kiddush '+g)
    yes('card','Thank you, everybody');sh('card');yes('rab','Thirty-six');sh('rabbi');yes('rab','almond cake');yes('wom',N+' showed me');yes('wom','Adon Olam');yes('pal','one of the six');yes('pal','next Friday');yes('fri','kept one of the cards');yes('fri','chose the almond cake')
    no('her','Kiddush comes with');no('juice','Kiddush comes with');tap('cake');pg.wait_for_selector('#panel .lines');lines();s=wait();ok('counts for me' in s['cap'],s['cap']);fits('cake');sh('cake')
    yes('cake','already');wait();tap('juice');go('its own bracha');pg.wait_for_selector('#panel .lines');lines();wait();tap('her');pg.wait_for_selector('#panel .lines');lines();wait();yes('her','One piece')
    if m:tap('man')
    else:but('go')
    s=wait();ok('what were you before' in s['cap'],s['cap']);fits('he asks');sh('he_asks')
    for g,t in(('fri','I don’t wait'),('man','to shame'),(('rab'),'do myself'),('card','back to it'),('juice','nearer')):no(g,t)
    sh('he_asks_no');tap('cake');s=wait();sh('almond');go('Have you tried the almond cake');s=wait();sh('almonds');go('almond tree')
    if m:wait();but('go')
    pg.wait_for_selector('#panel .lines');lines();wait() if 0 else None;pg.wait_for_selector('#panel .lines');lines()
    pg.wait_for_selector('#panel [data-b]');t=pg.inner_text('#panel');ok(f'{N} told me' in t and 'changed the subject' in t and 'Beth Din' in t,'end: '+t);fits('end');sh('end')
    pg.click('#panel [data-b]');pg.wait_for_selector('[data-yr]');pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        q=a.split(',')
        try:E+=run(b,q[0],int(q[1]),int(q[2]),q[3] if len(q)>3 else '')
        except Exception as x:traceback.print_exc();E.append(f'{a} stopped: {str(x)[:500]}');[c.pages[-1].screenshot(path=f'friend_stop_{q[0]}{q[1]}.png') for c in b.contexts if c.pages]
    b.close();print('ERRORS',E)
