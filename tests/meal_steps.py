"""Steps that the tests of chapters with a meal share: tapping the things on the table, Kiddush (kiddushAt), and the shared meal (meal.js).
Not a test by itself. Table(pg,E,sh,snap): E is the test's list of errors, sh(k) its checked screenshot, snap(k) a plain one for a page of words"""
ORDER=['rusk','apple','salad','yoghurt'];NAME={'rusk':'mezonot','apple':'etz','salad':'adamah','yoghurt':'shehakol'}
class Table:
    def __init__(s,pg,E,sh,snap=None):s.pg=pg;s.E=E;s.sh=sh;s.snap=snap or sh;s.said=[]
    def ok(s,x,k):
        if not x:s.E.append(k);print('  WRONG',k)
    def cap(s):return s.pg.inner_text('#cap')
    def tap(s,g,k=''):
        pg=s.pg;q=f'#shul .tp[data-g={g}]';pg.wait_for_selector(q,state='attached',timeout=40000)
        pg.wait_for_function("q=>document.querySelector(q)&&!document.querySelector('#panel .lines')&&!document.querySelector('#panel button')&&getComputedStyle(document.querySelector('#fade')).opacity<.05",arg=q,timeout=40000)
        pg.wait_for_timeout(600)
        if k:s.sh(k)
        r=pg.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect(),c=document.querySelector('#cap').getBoundingClientRect();return[r.top+r.height/2,r.left+r.width/2,c.bottom,innerHeight,innerWidth,r.width,r.height]}",q)
        if not(r[2]<r[0]<r[3]-80 and 0<r[1]<r[4]):s.E.append(f'{g} out of sight {r}')
        if min(r[5],r[6])<30:s.E.append(f'{g} too small {r}')
        hit=pg.evaluate("([x,y,g])=>{const e=document.elementFromPoint(x,y),t=e&&e.closest('.tp');return t?t.dataset.g:''}",[r[1],r[0],g])
        if hit!=g:s.E.append(f'{g} is under {hit or "something else"}')
        pg.mouse.click(r[1],r[0]);pg.wait_for_timeout(300)
    def say(s,k=''):
        pg=s.pg;pg.wait_for_selector('#panel .lines',timeout=40000);head=lambda:pg.inner_text('#panel h2').split(' 1 of')[0].rstrip('0123456789 of') if pg.query_selector('#panel .lines') else '';s.said.append(pg.inner_text('#panel h2').split('\n')[0]);txt='';h0=head()
        if k:s.snap(k)
        while pg.query_selector('#panel .lines') and head()==h0:
            a=pg.query_selector('#panel [data-all]')
            if a:a.click()
            x=pg.inner_text('#panel')
            if x not in txt:txt+=x
            pg.click('#panel [data-n]');pg.wait_for_timeout(120)
        return txt
    def go(s):s.pg.wait_for_selector('#panel [data-v=ok]',timeout=40000);s.pg.wait_for_timeout(150);s.pg.click('#panel [data-v=ok]');s.pg.wait_for_timeout(200)
    def wash(s,k=''):
        pg=s.pg;pg.wait_for_selector('#panel [data-h=L]');pg.click('#panel [data-h=L]');s.ok('right hand' in pg.inner_text('#wt'),'left hand first')
        for h in 'RRLL':
            pg.wait_for_timeout(120);c=pg.locator('#panel circle[fill="#ffc75e"]').count();pg.click(f'#panel [data-h={h}]')
            if h=='L' and c==2 and k:pg.wait_for_timeout(900);s.snap(k)
            pg.wait_for_function("c=>{const n=document.querySelectorAll('#panel circle[fill=\"#ffc75e\"]').length;return n>c||!document.querySelector('.mlh')}",arg=c);pg.wait_for_timeout(120)
        s.say();s.ok('Netilat' in s.said[-1],'after washing: '+s.said[-1]);pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]');pg.wait_for_timeout(1700)
    def kiddush(s,k='',ask=None,by=None):
        """wrong things first: the challot, then the empty cup. Gives back the words that were said"""
        s.tap('bread',k);s.ok('stay covered' in s.cap(),'challot before Kiddush: '+s.cap());s.tap('cup');s.ok('empty' in s.cap(),'an empty cup: '+s.cap());s.tap('wine')
        if ask:ask()
        if by:  # somebody else says it, and I answer
            s.tap('cup',k and k+'_full');t=''
            for _ in range(16):
                s.pg.wait_for_selector('#panel .btn');s.pg.wait_for_timeout(250);q=s.pg.inner_text('#panel');b=s.pg.query_selector('#panel .btn');last='Drink' in b.inner_text()
                if not last:s.ok(by in q,'who says Kiddush: '+q[:60]);t+=q+'\n'
                b.click();s.pg.wait_for_timeout(350)
                if last:break
            s.ok('hagafen' in t,'no bracha on the wine');return t
        s.tap('cup',k and k+'_full');t=s.say(k and k+'_words');s.ok('Kiddush' in s.said[-1],'Kiddush: '+s.said[-1]);s.ok('hagafen' in t,'no bracha on the wine');return t
    def meal(s,o,who,k='meal'):
        """plays meal(o) as it teaches (teach:1), and gives back the words of bentshing, or of the brachot afterwards"""
        pg=s.pg
        if not o.get('bread'):
            left=[f for f in ORDER if f in o['food']]
            if len(left)>1:s.tap(left[1],k);s.ok(' is ' in s.cap(),'the wrong food: '+s.cap())
            for f in left:s.tap(f,k+'_'+f);s.say();s.ok(NAME[f] in s.said[-1].lower().replace('’','').replace('ha',''),f+': '+s.said[-1])
            t=''
            if 'rusk' in left:t+=s.say(k+'_after');s.ok('Hamichyah' in s.said[-1],s.said[-1])
            if len(left)>('rusk' in left):t+=s.say();s.ok('Nefashot' in s.said[-1],s.said[-1])
            return t
        s.tap('bread',k);s.ok('before Hamotzi' in s.cap(),'bread before washing: '+s.cap());s.tap('cup');s.wash(k+'_wash')
        if o.get('motzi'):pg.wait_for_selector('#panel [data-v=ok]');s.ok('for all of us' in s.cap(),s.cap());s.sh(k+'_motzi');s.go()
        else:s.tap('bread',k+'_hold');s.say();s.ok('Hamotzi' in s.said[-1],s.said[-1])
        s.tap('salt',k+'_cut');s.ok('baked with salt' in s.cap(),s.cap());s.tap('bread')
        left=list(o['food']);n=0
        while left:
            pg.wait_for_function("()=>document.querySelector('#panel [data-v=ok]')||(document.querySelector('#shul .tp')&&!document.querySelector('#panel button'))",timeout=40000)
            if pg.query_selector('#panel [data-v=ok]'):s.sh(k+'_talk');s.go();continue
            s.tap(left.pop(0),'' if n else k+'_food');n+=1
        pg.wait_for_selector('#panel [data-v=ok],#panel .lines',timeout=40000)
        while pg.query_selector('#panel [data-v=ok]') and not any(w in s.cap() for w in('mayim','nevarech','Today I add')):s.sh(k+'_talk');s.go();pg.wait_for_selector('#panel [data-v=ok],#panel .lines',timeout=40000)
        if o.get('mayim'):s.ok('mayim acharonim' in s.cap(),s.cap());s.sh(k+'_mayim');s.go()
        if (o.get('men') or 0)+(who=='m')>=3:
            pg.wait_for_selector('#panel [data-v=ok]');s.ok('nevarech' in s.cap(),s.cap());s.sh(k+'_zimun');s.go();s.say();s.ok(s.said[-1]=='I answer','zimun 1');s.go();s.say();s.ok(s.said[-1]=='I answer','zimun 2')
        D=o.get('day',[]);want=(['Hanissim'] if 'chan' in D or 'pur' in D else [])+(['Retzei'] if 'shab' in D else [])+(['Ya’aleh veYavo'] if 'rc' in D or 'yt' in D else [])
        for w in want:pg.wait_for_selector('#panel [data-v=ok]');s.ok(w in s.cap(),f'{w} is not named: '+s.cap());s.sh(k+'_add');s.go()
        t=s.say(k+'_bentsh');s.ok('Birkat' in s.said[-1],s.said[-1])
        for w in('Hanissim','Retzei','Ya’aleh veYavo'):s.ok((w in t)==(w in want),f'bentshing: {w}')
        s.ok(all(x in t for x in('hazan','Nodeh','Yerushalayim','hatov')),'a bracha of bentshing is missing');return t
