"""Noa's message on Monday morning: python3 tests/play_early.py m,390,780 w,320,568"""
import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for a in sys.argv[1:] or ['m,390,780','w,320,568']:
        w,W,H=a.split(',');W=int(W);H=int(H)
        pg=b.new_page(viewport={'width':W,'height':H});E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());pg.set_default_timeout(8000)
        pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_timeout(600)
        pg.evaluate("w=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:1,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,chat:{}},x:560,pose:'up',log:{},help:[],got:[],L:0,t:371}))",w)
        pg.reload();pg.wait_for_timeout(700);pg.click('#who [data-go]');pg.wait_for_selector('#nxt.on');pg.wait_for_timeout(1200);pg.screenshot(path=f'n{W}_1.png')
        pg.click('#nxt [data-go1]');pg.wait_for_timeout(600);pg.screenshot(path=f'n{W}_2.png');pg.click('#panel [data-r="0"]');pg.wait_for_timeout(1700);pg.click('#panel [data-x]');pg.wait_for_timeout(900);pg.screenshot(path=f'n{W}_3.png')
        if pg.is_visible('#nxt.on'):E.append('still there after I answered')
        print(W,'ERRORS',E);pg.close();assert not E
    b.close()
