"""Shopping, for play_supermarket.py and play_mine.py. I walk along the shop, pick packets up, turn them round and put them in the trolley."""
from taps import make
GOOD=[('Bay Mill crackers',[('Hillside','equipment'),('Crispwell','reliable')]),('Rainbow sweets',[('Fizz','Gelatine'),('Jolly','from an animal')]),('Vineyard grape juice',[('Old Barrel','always needs'),('Sunny','Vegan isn')]),('Meadow cheese',[('Farmhouse','rennet'),('Creamery','reliable')])]
def shopping(pg,E,sh,mine=(),noa=True,traps=True):
    T=make(pg,E,sh);cap=lambda:pg.inner_text('#cap')
    def says(t,red=None):
        try:pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t,timeout=8000)
        except Exception:E.append(f'wanted "{t}", got "{cap()}"');return
        if red and not pg.evaluate("document.querySelector('#cap').classList.contains('no')"):E.append(f'no red outline at "{t}"')
    def walk(k):
        pg.wait_for_selector(f'#shul .tp[data-g="{k}"]',state='attached',timeout=60000);pg.wait_for_timeout(700)
        look(k);T.tap(k)
    def look(k):pg.evaluate("k=>{const s=document.querySelector('#shul svg'),e=s.querySelector(`.tp[data-g=\"${k}\"]`).getBoundingClientRect(),x=parseFloat(s.style.left)+innerWidth/2-(e.left+e.width/2);s.style.transition='none';s.style.left=Math.min(0,Math.max(innerWidth-s.getBoundingClientRect().width,x))+'px'}",k)
    key=lambda n:pg.evaluate("n=>document.querySelector(`#shul .tp[aria-label^=\"${n}\"]`).dataset.g",n)
    def packet(n,shot=''):pg.wait_for_selector(f'#shul .tp[aria-label^="{n}"]',state='attached',timeout=20000);shot and (look(key(n)),sh(shot));walk(key(n))
    def carry(x,y):
        r=pg.evaluate("([x,y])=>{const r=document.querySelector(`#shul .hnd[data-g=pack]`).getBoundingClientRect(),q=new DOMPoint(x,y).matrixTransform(document.querySelector('#shul svg').getScreenCTM());return[r.left+r.width/2,r.top+r.height/2,q.x,q.y]}",[x,y])
        pg.mouse.move(r[0],r[1]);pg.mouse.down()
        for i in range(1,9):pg.mouse.move(r[0]+(r[2]-r[0])*i/8,r[1]+(r[3]-r[1])*i/8);pg.wait_for_timeout(25)
        pg.mouse.up();pg.wait_for_timeout(400)
    walk('take');sh('trolley')
    if noa:says('walk along');pg.click('[data-tr=l2]');pg.wait_for_timeout(900);sh('list_to_cheese');walk('pay');says('still needs crackers, grape juice, cheese and sweets')
    else:walk('pay');says('nothing in my trolley')
    for i,(good,bad) in enumerate(GOOD):
        k={'crackers':'crack','juice':'juice','cheese':'chee','sweets':'sweet'}[good.split()[-1]]
        if not noa and k not in mine:continue
        for j,(b,why) in enumerate(bad if traps else ()):
            packet(b,'' if j else f'shelf{i}');pg.wait_for_selector('#shul .tp[data-g=pack]')
            if not j:sh(f'front{i}');T.tap('trol');says('turn it round')
            T.tap('pack');sh(f'back{i}{j}')
            if j:carry(480,800)
            else:T.tap('trol')
            says(why,True)
            if not i and j:T.tap('guide');sh('guide');T.tap('gd')
            if j:carry(350,90)
            else:T.tap('shelf')
            says('put it back')
        packet(good);T.tap('pack');sh(f'good{i}');T.tap('trol');says('in my trolley' if noa and i<3 else 'everything for Noa' if noa else 'for me')
        if noa and k in mine:packet(good);says('same again')
    for k in mine:
        if k=='bagel':walk('bagel');says('certificate first',True);walk('cert');says('for this year');sh('certificate');T.go();walk('bagel');says('for me')
        elif k in('dnut','apple','banana'):walk(k);says('for me' if k!='dnut' or 'bagel' in mine else 'certificate')
    sh('full');walk('pay')
    # the till: everything out of the trolley, and then I pay
    pg.wait_for_selector('#shul .tp[data-g=cart]');pg.wait_for_timeout(500);sh('till');T.tap('till');says('comes out of my trolley')
    for _ in range(14):
        if 'That’s everything' in pg.inner_text('#cap'):break
        T.tap('cart');pg.wait_for_timeout(150)
    says('That’s everything');sh('unpacked');T.tap('till')
    return T
