# python3 tests/play_havdalah.py m,390,780 w,320,568
# plays the link that opens on Havdalah, from the drawer to Shavua tov, and checks that the song waits for me
import os,sys
from playwright.sync_api import sync_playwright
E=[]
def play(b,a):
    who,w,h=a.split(',');w,h=int(w),int(h);pg=b.new_page(viewport={'width':w,'height':h});n=[0]
    pg.on('pageerror',lambda e:E.append(str(e)));pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and E.append(m.text))
    pg.add_init_script("(()=>{const A=window.Audio;window.SONG=[];window.Audio=function(s){const a=new A(s);window.SONG.push(a);return a};window.Audio.prototype=A.prototype})()")
    def sh(k):
        pg.wait_for_timeout(500);n[0]+=1;pg.screenshot(path=f'hav_{who}{w}_{n[0]:02d}_{k}.png')
    def tp(k):
        q=f'#shul [data-g="{k}"]';pg.wait_for_selector(q,state='attached');pg.wait_for_timeout(350);pg.eval_on_selector(q,'e=>{e.onclick()}')
    pg.goto('file://'+os.path.abspath('index.html')+'#havdalah');pg.wait_for_selector('[data-hv]');sh('open');pg.click(f'[data-hv={who}]')
    tp('drawer');sh('drawer')
    for k in('cup','wine','candle','match','clove'):tp(k)
    tp('wine');pg.wait_for_selector('[data-pr]');pg.eval_on_selector('[data-pr]','b=>b.onpointerdown(new Event("x"))');pg.wait_for_selector('[data-pr]',state='detached');pg.wait_for_timeout(300);tp('match');sh('lit')
    at=[]
    for i,k in enumerate(('cup','clove','candle','cup')):
        tp(k);pg.wait_for_timeout(900);at.append(pg.evaluate("()=>{const a=window.SONG.at(-1);return a?[a.currentTime,a.paused]:null}"));pg.wait_for_selector('#panel [data-n]');sh(f'b{i}')
        while True:
            pg.wait_for_selector('#panel [data-n]');pg.wait_for_timeout(150);last=pg.inner_text('#panel [data-n]')=='Finish';pg.click('#panel [data-n]')
            if last:break
    pg.wait_for_selector('#panel >> text=Shavua tov');sh('end');print(who,w,'the song at each bracha',at)
    for i,(x,lo) in enumerate(zip(at,(0,65,102,139))):
        if not x or not lo-.5<=x[0]<=lo+6:E.append(f'{who}: bracha {i} finds the song at {x}')
    pg.locator('#panel button').last.click();pg.wait_for_selector('[data-all]');sh('again');pg.click('[data-all]');pg.wait_for_timeout(600)
    if pg.query_selector('[data-hv]'):E.append('the whole game does not open')
    pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--autoplay-policy=no-user-gesture-required'])
    for a in sys.argv[1:]:play(b,a)
    b.close()
print('ERRORS',E)
