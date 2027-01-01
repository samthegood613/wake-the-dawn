"""Leaving a seder halfway and coming back, at both tables: python3 tests/play_resume.py m,390,780 w,320,568    (one table only: m,390,780,seder or m,390,780,seder2)
The trail is the one that playing makes. Each seder is played through once by its own steps, and at the steps in STOPS I leave by the house at the top, choose the table again and carry on. Everything on the screen must then be as it was"""
import sys,os,json
from seder_steps import seder
from play_second_seder import steps
from yizkor_steps import yizkor
from playwright.sync_api import sync_playwright
PLAY={'seder':seder,'seder2':steps}
# the names are those of has(text,name) in the steps, and each is the first line of a question
STOPS={'seder':['cushion','urchatz','questions','maror','tzafun','fourth'],'seder2':['karpas','yachatz','pieces','away','dayenu','hallel1','maror','meal2','who','present','eliyahu','close','songs']}
FIRST={'seder':('cushion','three weeks'),'seder2':('plate','second night')}# where I stop before I start again, and the line it starts with
class Away(Exception):pass
def run(b,who,W,H,k):
    pg=b.new_page(viewport={'width':W,'height':H},has_touch=True);E=[];n=[0];seen=[];pg.set_default_timeout(25000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
    key=f'dawn_p_trail_{k}_{who}';trail=lambda:json.loads(pg.evaluate("k=>localStorage[k]||'null'",key));cap=lambda:pg.inner_text('#cap')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    def sh(m):n[0]+=1;pg.screenshot(path=f'rs_{who}{W}_{k}_{n[0]:02}_{m}.png')
    def table(half,shot=''):# from the title, or the list of chapters, to the table, and what its card says
        pg.wait_for_selector('#who [data-yr],#who [data-tb=year]')
        if pg.query_selector('#who [data-yr]'):pg.click('[data-yr]');pg.click(f'[data-pw={who}]')
        pg.click('[data-tb=year]');pg.click('[data-y=seder]');pg.wait_for_selector('[data-tbl]')
        ok((pg.locator(f'[data-tbl={k}] [data-half]').count()==1)==half,f'the card, halfway {half}: '+pg.inner_text(f'[data-tbl={k}]'))
        if shot:pg.wait_for_timeout(400);sh(shot)
        pg.click(f'[data-tbl={k}]')
    def learn():
        pg.wait_for_selector('#panel .page')
        while pg.query_selector('#panel [data-n]'):pg.click('#panel [data-n]');pg.wait_for_timeout(200)
    line=lambda t:pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t)
    # the picture, the words and the buttons. The numbers that keep two pictures' clips apart, and where it is scrolled to, don't count
    look=lambda:pg.evaluate("()=>{const c=q=>document.querySelector(q).innerHTML.replace(/(s2l|s2p[12])\\d+/g,'$1').replace(/<svg[^>]*>/,'');return[document.querySelector('#cap').innerText,c('#shul'),c('#panel'),document.querySelector('#clk').textContent]}")
    def away(m):
        if m!=FIRST[k][0]:return
        raise Away
    def leave(m):
        if m not in STOPS[k] or m in seen:return
        seen.append(m);pg.wait_for_timeout(900);was=look();l=trail()['l'];pg.click('#menu');table(True);pg.wait_for_selector('#panel [data-v=on]')
        if m==STOPS[k][0]:sh('asked')
        pg.click('#panel [data-v=on]');pg.wait_for_function("t=>document.querySelector('#cap').innerText===t&&getComputedStyle(document.querySelector('#fade')).opacity==='0'",arg=was[0]);pg.wait_for_timeout(1500);now=look();sh(m)
        for a,x,y in zip(('words','picture','buttons','clock'),was,now):
            if x!=y:
                i=next((i for i,(p,q) in enumerate(zip(x,y)) if p!=q),min(len(x),len(y)));ok(0,f'{m}: the {a} changed: {x[max(0,i-60):i+60]} -> {y[max(0,i-60):i+60]}')
        ok(trail()['l']==l,f'{m}: the trail changed')
    try:
        pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("([k,l])=>{localStorage.setItem('dawn_all','true');localStorage.setItem(k,JSON.stringify(l))}",[key,{'a':0,'n':6,'l':['done','ok','done',1,'ok']}]);pg.reload()
        # a trail from before the chapter changed is not offered, and nothing of it is played
        table(False,'picker');learn();line(FIRST[k][1]);ok(not pg.query_selector('#panel [data-v=on]'),'an old trail was offered')
        # part of the way, and then start again
        try:PLAY[k](pg,E,lambda s:None,who,away);ok(0,'never stopped')
        except Away:pass
        ok(len(trail()['l'])>3,f'no trail: {trail()}');pg.click('#menu');table(True,'picker_half');pg.wait_for_selector('#panel [data-v=new]');pg.click('#panel [data-v=new]');line(FIRST[k][1]);ok(trail() is None,'start again kept the old trail');sh('again')
        # from the beginning to the end, leaving all along the way
        PLAY[k](pg,E,lambda s:None,who,leave);ok(seen==STOPS[k],f'left at {seen}')
        if k=='seder2':yizkor(pg,lambda s:None,E,'last day of Pesach')
        pg.wait_for_selector('#panel [data-ch]');sh('end');ok(trail() is None,'the trail was kept');pg.click('#menu');table(False)
    except Exception as x:E.append(f'stopped: {str(x)[:500]} | {cap()}');sh('stop')
    print(who,W,H,k,'ERRORS',E,flush=True);pg.close();return E
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,x,y,*k=a.split(',')
        for q in k or PLAY:E+=run(b,w,int(x),int(y),q)
    print('ERRORS',E)
    assert not E
