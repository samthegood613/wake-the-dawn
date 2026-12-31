import sys,os
from playwright.sync_api import sync_playwright
# taps Hint again and again: the words and the thing they point to pulse every time. python3 tests/play_hint.py m,390,780 w,360,640
with sync_playwright() as p:
    for a in sys.argv[1:]:
        who,W,H=a.split(',');b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':int(W),'height':int(H)},device_scale_factor=2);E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload()
        for name,f,x,want in(('door','modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1',425,'.hs.hint'),('say','',425,'#say.hint')):
            pg.evaluate("s=>localStorage.setItem('dawn_save5',s)",pg.evaluate("([w,x])=>JSON.stringify({who:w,day:1,cup:false,f:{%s},x,pose:'up',log:{},help:[],got:[],L:1,t:400})"%f,[who,x]));pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(900)
            for i in range(3):
                pg.click('#hintb');pg.wait_for_timeout(330);t=pg.inner_text('#cap')
                if not pg.query_selector('#cap.puls'):E.append(f'{name} {i}: the words do not pulse')
                if not pg.query_selector(want+'.puls'):E.append(f'{name} {i}: the place does not pulse')
                if i==1:pg.screenshot(path=f'h_{who}{W}_{name}.png');print('  ',t)
            if name=='door':
                r=pg.eval_on_selector('.hs.hint','e=>{const r=e.getBoundingClientRect();return r.left+r.width/2}');on=0<r<int(W)
                if on:(E.append('an arrow for nothing') if pg.query_selector('#edge.r,#edge.l') else None)
                elif not pg.query_selector('#edge.r'):E.append('no arrow to the wardrobe')
                else:
                    pg.click('#edge',timeout=3000);pg.wait_for_timeout(2500);print('  ',pg.inner_text('#cap'),'|',pg.inner_text('#panel')[:60]);pg.screenshot(path=f'h_{who}{W}_there.png')
                    if pg.query_selector('#edge.r,#edge.l'):E.append('the arrow stays')
            pg.wait_for_timeout(1700)
            if pg.query_selector('.puls'):E.append(name+': still pulsing')
        print(f'h_{who}{W}','ERRORS',E);b.close()
