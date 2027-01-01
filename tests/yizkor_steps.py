"""Yizkor at the end of a chapter: the line for the day, then out of the side door and back. Used by play_shavuot.py and play_chagim.py"""
def yizkor(pg,sh,E,line,stay=0):
    till=lambda t:pg.wait_for_function('t=>document.querySelector("#cap").innerText.includes(t)',arg=t)
    def ok():pg.wait_for_selector('#panel [data-v=ok]');pg.wait_for_timeout(250);pg.click('#panel [data-v=ok]')
    def tap(k):
        pg.wait_for_timeout(900);r=pg.evaluate('k=>{const r=[...document.querySelectorAll(`#shul .tp[data-g=${k}] rect`)].pop().getBoundingClientRect();return[Math.max(r.left,0),Math.min(r.right,innerWidth),r.top,r.bottom,innerHeight]}',k)
        if r[1]-r[0]<43.5 or r[3]-r[2]<43.5 or r[3]>r[4]-79:E.append(f'{k} is out of reach {r}')
        pg.mouse.click((r[0]+r[1])/2,(r[2]+r[3])/2)
    if line is not None:till(line);sh('yizkor_day');ok()
    till('Next is Yizkor');ok();till('both living');ok();till('on their way out');sh('yizkor_door')
    if stay:
        tap('seat');till('I stay in my place');sh('yizkor_stay');ok()
        for i in range(4):pg.wait_for_timeout(300);sh(f'yizkor_page{i+1}');pg.click('#panel [data-nx]')
        till('The others come back');sh('yizkor_back');ok();return
    tap('door');till('We wait outside');sh('yizkor_outside');tap('door')
