"""What is new in shul on Yom Tov, used by play_kohanim.py, play_shavuot.py and play_sukkot.py. T is taps.py's."""
def _h(pg,E):
    cap=lambda:pg.inner_text('#cap');red=lambda:'no' in (pg.get_attribute('#cap','class') or '').split()
    till=lambda t:pg.wait_for_function('t=>document.querySelector("#cap").innerText.includes(t)',arg=t,timeout=30000)
    def no(T,g,t):
        T.tap(g)
        if not(t in cap() and red()):E.append(f'{g}: no reason in a red outline: '+cap())
    return cap,till,no
def called_up(pg,T,E,sh=lambda k:None):
    cap,till,no=_h(pg,E);till('calls my name');sh('called');T.tap('bim');till('shows me the place');no(T,'c2','We begin further');sh('place');T.tap('c1');x=T.say('My aliyah','aliyah')
    if 'bachar banu' not in x:E.append('the bracha before is not whole')
    till('reader sings');no(T,'c3','right to left');[T.tap(f'c{i}') for i in(1,2,3)];sh('read');pg.click('#panel [data-hb]');x=T.say('After the reading')
    if 'chayei olam' not in x:E.append('the bracha after is not whole')
def birkat(pg,T,E,sh=lambda k:None):
    cap,till,no=_h(pg,E);till('Next is Musaf');sh('musaf');T.go();till('reached Retzei');T.tap('jug');[T.tap(f'k{i}') for i in(0,1,2)];till('All three');sh('shoes');T.tap('jug')
    till('holds the cup');T.tap('cup');sh('levi');T.tap('cup');till('in front of the ark');sh('ark');T.tap('chz');till('turn round');sh('turned');no(T,'koh','don’t look at them');T.tap('sid')
    till('say a bracha');pg.wait_for_timeout(700);no(T,'amen','haven’t finished')
    for i in range(4):
        pg.wait_for_function("()=>{const k=[...document.querySelectorAll('#shul .kow')];return k.length&&k.every(e=>e.getAttribute('fill')==='#2a1a10')}",timeout=40000);sh(f'verse{i}') if i<2 or i==3 else None;T.tap('amen');pg.wait_for_timeout(250)
    till('Sim Shalom');sh('back');T.go()
def hagbah(pg,T,E,who,sh=lambda k:None):
    cap,till,no=_h(pg,E)
    if who=='m':
        till('asked to do hagbah');sh('open1');no(T,'lift','I open three');T.tap('roll');T.tap('roll');sh('open3');no(T,'roll','enough');T.tap('lift');till('turn round slowly');sh('up')
        r=pg.evaluate("()=>{const r=document.querySelector('#shul .tp[data-g=tor]').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}");pg.mouse.move(*r);pg.mouse.down();pg.mouse.move(r[0]+120,r[1]);pg.mouse.up()
        if 'Slowly' not in cap():E.append('a fast turn has no reason: '+cap())
        for _ in range(12):
            pg.mouse.move(60,r[1]);pg.mouse.down()
            for j in range(18):pg.mouse.move(60+j*12,r[1]);pg.wait_for_timeout(22)
            pg.mouse.up();pg.wait_for_timeout(60)
            if _==1:sh('turning')
            if pg.query_selector('#panel .lines'):break
            T_=pg.evaluate("()=>[...document.querySelectorAll('#shul [id^=g_]')].filter(e=>e.getAttribute('opacity')==='1').length")
            if T_==4:break
    else:
        till('lifts it up');sh('lifted');no(T,'tor','hasn’t turned');pg.wait_for_timeout(4200);T.tap('tor');till('point to it');sh('point')
    x=T.say('Everyone says it','vezot')
    if 'beyad Moshe' not in x:E.append('Vezot haTorah is not whole')
    till('dressed in its cover');sh('dressed');T.go()
