"""Yizkor at the end of a chapter: the line for the day, then out of the side door and back. Used by play_shavuot.py and play_chagim.py"""
def yizkor(pg,sh,E,line):
    till=lambda t:pg.wait_for_function('t=>document.querySelector("#cap").innerText.includes(t)',arg=t)
    def ok():pg.wait_for_selector('#panel [data-v=ok]');pg.wait_for_timeout(250);pg.click('#panel [data-v=ok]')
    def tap(k):
        pg.wait_for_timeout(900);r=pg.evaluate('k=>{const r=[...document.querySelectorAll(`#shul .tp[data-g=${k}] rect`)].pop().getBoundingClientRect();return[Math.max(r.left,0),Math.min(r.right,innerWidth),r.top,r.bottom,innerHeight]}',k)
        if r[1]-r[0]<43.5 or r[3]-r[2]<43.5 or r[3]>r[4]-79:E.append(f'{k} is out of reach {r}')
        pg.mouse.click((r[0]+r[1])/2,(r[2]+r[3])/2)
    till(line);sh('yizkor_day');ok();till('Next is Yizkor');ok();till('both living');ok();till('on their way out');tap('seat');till('I go out now');tap('door');till('We wait outside');sh('yizkor_outside');tap('door')
