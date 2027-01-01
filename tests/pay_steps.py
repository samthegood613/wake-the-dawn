"""The steps of a payday, for play_payday.py and play_units.py"""
class Pay:
    def __init__(s,pg,sh=None,err=None):s.pg=pg;s.sh=sh or(lambda k:0);s.E=err if err is not None else[]
    def ok(s,x,k):x or s.E.append(k)
    def cap(s,t,ms=30000):s.pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t,timeout=ms)
    def tap(s,g):
        q=f'#shul .tp[data-g="{g}"]';s.pg.wait_for_selector(q,state='attached',timeout=30000);s.pg.wait_for_timeout(350);s.pg.locator(q).last.dispatch_event('click');s.pg.wait_for_timeout(120)
    def put(s,a,b):s.tap(a);s.tap(b)
    def say(s,t):
        s.pg.wait_for_function("t=>[...document.querySelectorAll('#panel button')].some(b=>b.innerText.includes(t)&&b.offsetHeight)",arg=t,timeout=30000);s.pg.wait_for_timeout(350);s.pg.evaluate("t=>[...document.querySelectorAll('#panel button')].find(b=>b.innerText.includes(t)&&b.offsetHeight).click()",t)
    def pile(s):return s.pg.evaluate("()=>[...document.querySelectorAll('#shul .tp[data-g^=p]')].filter(e=>/^p[0-9]/.test(e.dataset.g)).pop().dataset.g")
    def into(s,*ks):
        """each is a place: 'food' is a whole pile, 'food/' half of one"""
        for k in ks:
            s.pg.wait_for_selector('#shul .tp[data-g=p1]',state='attached',timeout=30000)
            if k.endswith('/'):
                if not s.pg.query_selector('#shul .tp[data-g=h0]'):s.put(s.pile(),'half')
                s.put('h0',k[:-1])
            else:s.put(s.pile(),k)
    def envelopes(s):
        """the phone, the door and the book"""
        s.cap('My salary');s.pg.wait_for_timeout(500);s.sh('salary');s.tap('phone');s.say('Yes please');s.say('Fetch');s.say('What do they learn');s.pg.wait_for_timeout(1500);s.sh('school');s.say('Fetch');s.tap('door');s.say('What does an eruv');s.sh('eruv');s.say('take an envelope')
        s.cap('Three envelopes');s.pg.wait_for_timeout(500);s.sh('three');s.tap('book');s.pg.wait_for_selector('#panel [data-nx],#panel .btn');s.pg.wait_for_timeout(500);s.sh('book')
        for i in range(4):
            if s.pg.query_selector('#shul .tp[data-g=p0]'):break
            s.pg.evaluate("()=>{const b=[...document.querySelectorAll('#panel button')].filter(b=>b.offsetHeight);b[b.length-1].click()}");s.pg.wait_for_timeout(700)
        s.pg.wait_for_selector('#shul .tp[data-g=p0]',state='attached')
    def bag(s,*ks):
        s.cap('in my bag');s.sh('bag')
        for k in ks:s.tap(k)
    def bills(s,*ks):
        s.cap('The rest is for the month');s.pg.wait_for_timeout(400);s.sh('bills')
        for k in ks:s.tap(k)
