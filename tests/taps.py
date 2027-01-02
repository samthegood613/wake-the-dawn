"""Shared by the chapter tests: tapping a thing in the picture, saying a recital through, and playing the shared meal as it is shown (teach:1).
from taps import make;  T=make(pg,E,sh)  gives T.tap, T.say, T.go, T.wash, T.meal and T.snack. Every tap checks that the thing is in sight and big enough."""
from types import SimpleNamespace
def make(pg,E,sh=lambda k:None):
    # the recital and the washing are the shared panels (meal.js, game.js), and on the smallest phone they scroll. The chapter's own check of its panels isn't for them
    def quiet(k):n=len(E);sh(k);del E[n:]
    def tap(g,shot=''):
        q=f'#shul .tp[data-g="{g}"]';pg.wait_for_selector(q,state='attached',timeout=25000);pg.wait_for_function("()=>!document.querySelector('#panel .lines')&&document.querySelector('#fade').style.opacity!=='1'",timeout=25000);pg.wait_for_timeout(320)
        if shot:sh(shot)
        r=pg.evaluate("q=>{const e=document.querySelector(q),r=(e.querySelector(':scope>rect:last-child')||e).getBoundingClientRect(),c=document.querySelector('#cap'),b=c.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height,innerWidth,innerHeight,b.height&&c.innerText?b.bottom:0]}",q)
        if not(0<r[0]<r[4] and r[6]<r[1]<r[5]-80):E.append(f'{g} out of sight {r}')
        if min(r[2],r[3])<30:E.append(f'{g} too small {r}')
        pg.mouse.click(r[0],r[1]);pg.wait_for_timeout(260)
    head=lambda:pg.inner_text('#panel h2').split(' 1 of')[0].rstrip('0123456789 of') if pg.query_selector('#panel .lines') else ''
    def say(want='',shot=''):
        pg.wait_for_selector('#panel .lines',timeout=25000);h0=head();txt=''
        if want and want.lower() not in h0.lower():E.append(f'wanted {want}, said {h0}')
        if shot:quiet(shot)
        while pg.query_selector('#panel .lines') and head()==h0:
            a=pg.query_selector('#panel [data-all]')
            if a:a.click()
            x=pg.inner_text('#panel')
            if x not in txt:txt+=x
            pg.click('#panel [data-n]');pg.wait_for_timeout(120)
        return txt
    def go():pg.wait_for_selector('#panel [data-v=ok]',timeout=25000);pg.wait_for_timeout(150);pg.click('#panel [data-v=ok]');pg.wait_for_timeout(220)
    def wash(shot=''):
        pg.wait_for_selector('#panel [data-h=R]')
        if shot:quiet(shot)
        for h in 'RRLL':
            pg.wait_for_timeout(120);c=pg.locator('#panel circle[fill="#ffc75e"]').count();pg.click(f'#panel [data-h={h}]')
            pg.wait_for_function("c=>{const n=document.querySelectorAll('#panel circle[fill=\"#ffc75e\"]').length;return n>c||!document.querySelector('.mlh')}",arg=c);pg.wait_for_timeout(120)
        say('Netilat');pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]');pg.wait_for_timeout(1700)
    def snack(things,after=(),shot=''):
        """things: (what I tap, the bracha it brings, or '' if the last one covers it)"""
        for i,(g,b) in enumerate(things):
            tap(g,shot if not i else '')
            if b:say(b)
        for a in after:say(a)
    def meal(bread=1,food=(),add=(),motzi=0,zimun=0,after=('Nefashot',),shot='',mid=None,end=None):
        """The shared meal. With bread: food is what stands on the table, and mid() is what happens after the first food (a pause between the courses). Without: (food, its bracha or '') in the right order."""
        if not bread:return snack(food,after,shot)
        tap('cup',shot and shot+'_table');wash(shot and shot+'_wash')
        if motzi:go()
        else:tap('bread');say('Hamotzi')
        tap('bread',shot and shot+'_cut');left=list(food)
        while left:
            pg.wait_for_function("()=>document.querySelector('#panel [data-v=ok]')||(document.querySelector('#shul .tp')&&!document.querySelector('#panel button'))")
            if pg.query_selector('#panel [data-v=ok]'):go();continue
            first=len(left)==len(food);tap(left.pop(0),shot+'_eat' if shot and first else '')
            if first and mid:mid()
        if end:end()
        txt='';z=0
        for _ in range(20):
            pg.wait_for_function("()=>document.querySelector('#panel .lines')||document.querySelector('#panel [data-v=ok]')",timeout=25000)
            if pg.query_selector('#panel .lines'):
                if 'Birkat' in head():txt=say('',shot and shot+'_bentsh');break
                z+=1;say('I answer')
            else:go()
        if zimun!=(z==2):E.append(f'zimun: answered {z} times')
        for l in('Hanissim','Retzei','Ya’aleh veYavo'):
            if (l in txt)!=(l in add):E.append(f'bentshing: {l}')
        if not all(x in txt for x in('Nodeh','Yerushalayim','hatov')):E.append('a bracha of bentshing is missing')
        return txt
    return SimpleNamespace(tap=tap,say=say,go=go,wash=wash,meal=meal,snack=snack)
