# python3 tests/play_newer.py : the copy on the phone is older than the one at the address, and then it isn't
import os,threading,http.server,functools
from email.utils import formatdate
from playwright.sync_api import sync_playwright
R=os.path.abspath('.');AGE=[1000,1000]  # seconds old: what the page says, and what a HEAD says
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def date_time_string(self,t=None):
        import time;return formatdate(time.time()-AGE[self.command=='HEAD'],usegmt=True) if t else super().date_time_string(t)
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R));threading.Thread(target=s.serve_forever,daemon=True).start();E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');u=f'http://127.0.0.1:{s.server_port}/index.html'
    for w,h in((390,780),(320,568)):
        pg=b.new_page(viewport={'width':w,'height':h});AGE[:]=[1000,1000];pg.goto(u);pg.wait_for_selector('#who button');pg.wait_for_timeout(800)
        if pg.query_selector('#tonewer'):E.append('the same version asks to be loaded')
        AGE[:]=[90000,10];pg.goto(u);pg.wait_for_selector('#tonewer',timeout=8000);r=pg.evaluate("()=>{const r=document.querySelector('#tonewer').getBoundingClientRect();return[r.left,r.right,r.top,r.bottom]}")
        if r[0]<0 or r[1]>w or r[3]>h-60 or r[3]-r[2]<30:E.append(f'{w}: the button is at {r}')
        pg.screenshot(path=f'newer_{w}.png');AGE[:]=[10,10];pg.click('#tonewer');pg.wait_for_selector('#who button');pg.wait_for_timeout(800)
        if pg.query_selector('#tonewer'):E.append('it still asks after loading')
        pg.close()
    b.close()
print('ERRORS',E)
