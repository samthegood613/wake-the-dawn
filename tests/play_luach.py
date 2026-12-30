import sys,os
from playwright.sync_api import sync_playwright
# python3 tests/play_luach.py m,390,780 w,360,640
# checks every date from 2000 to 2110 against the browser's own Hebrew calendar, then opens the luach on ordinary, festival and leap-year days
DAYS={'2026-12-30':('20 Tevet','כ׳','Tu Bishvat'),'2026-12-08':('28 Kislev','כ״ח','Chanukah'),'2027-03-23':('14 Adar II','י״ד','Purim'),'2027-04-22':('15 Nisan','ט״ו','Pesach'),'2027-10-02':('1 Tishrei','א׳','Rosh Hashanah'),'2027-10-16':('15 Tishrei','ט״ו','Sukkot')}
CHECK="""()=>{const f=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}),nm={Tishri:'Tishrei',Heshvan:'Cheshvan',Tamuz:'Tammuz'};let bad=0;for(let n=10957;n<51134;n++){const p=Object.fromEntries(f.formatToParts(new Date(n*864e5+4e7)).map(q=>[q.type,q.value])),h=HEB(n);if(+p.day!==h[0]||(nm[p.month]||p.month)!==h[1]||+p.year!==h[2])bad++}return bad}"""
def run(p,who,W,H):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');E=[];src=open('src/items/luach.js').read().split('const luachPic')[0]
    pg=b.new_page();pg.add_script_tag(content='{'+src+';window.HEB=n=>{const h=hebrew(n);return[h.d,hname(h)[0],h.y]}}');bad=pg.evaluate(CHECK);print('dates that differ:',bad)
    if bad:E.append('wrong dates')
    for day,(name,letters,nxt) in DAYS.items():
        pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2);pg.set_default_timeout(9000);pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/fonts.*/**',lambda r:r.abort());pg.clock.set_fixed_time(day+'T21:30:00');pg.clock.resume() if 0 else None
        pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_timeout(400)
        pg.evaluate("w=>localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:1,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{}},x:1900,pose:'up',log:{},help:[],got:[],L:1,t:480}))",who);pg.reload();pg.wait_for_timeout(900);pg.click('#who [data-go]');pg.wait_for_timeout(900);pg.screenshot(path=f'l_{who}{W}_{day}_room.png')
        pg.locator('.hs[data-h=luach]').dispatch_event('click');pg.wait_for_selector('#panel .lpg');pg.wait_for_timeout(500);s=pg.inner_text('#panel');pg.screenshot(path=f'l_{who}{W}_{day}_page.png');print(day,' | '.join(s.split('\n')))
        if name not in s or letters not in s or nxt not in s:E.append('wrong page '+day)
        o=pg.evaluate("()=>{const p=document.querySelector('#panel'),r=p.getBoundingClientRect();return[r.bottom,innerHeight,p.scrollHeight-p.clientHeight]}")
        if o[0]>o[1]-76 or o[2]>2:E.append('does not fit '+str(o))
        pg.close()
    print(f'l_{who}{W}','ERRORS',E);b.close()
with sync_playwright() as p:
    for a in sys.argv[1:]:
        w,W,H=a.split(',');run(p,w,int(W),int(H))
