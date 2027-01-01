# python3 tests/check_sizes.py play_first_shabbat m,390,780
# plays a test as usual, and holds the ruler of src/items/sizes.js against everybody and everything in every room it passes.
# A room or a thing with no number yet is listed too. More than 15% out is a fault: OFF must be empty.
import sys,os,runpy,re,json
from playwright.sync_api import Browser,BrowserContext
H=os.path.dirname(os.path.abspath(__file__));src=open(os.path.join(H,'../src/items/sizes.js')).read()
RULE=re.search(r'const RULER=.*?\n(?=/\*)',src,re.S)[0]+re.search(r'const CM=.*?\n(?=const cmOf)',src,re.S)[0]+re.search(r'const cmOf=.*?;\n',src,re.S)[0].split(' whoAt=')[0].rstrip().rstrip(',')+';'
OFF={};NOROOM={};NOSIZE={}
JS='''(()=>{'''+RULE+'''const N={};let ks=null;const mk=URL.createObjectURL.bind(URL);URL.createObjectURL=b=>{const u=mk(b);if(window.PAINT&&!ks)ks=Object.keys(window.PAINT);if(b.type==='image/webp'&&ks&&ks.length)N[u]=ks.shift();return u};
 const done=new Set();setInterval(()=>{const sv=document.querySelector('#shul svg');if(!sv||getComputedStyle(document.querySelector('#shul')).display==='none')return;
  const im=[...sv.querySelectorAll('image')].map(e=>({e,n:N[e.getAttribute('href')]})).filter(o=>o.n),root=sv.getScreenCTM();if(!im.length||!root)return;const inv=root.inverse();
  const bx=e=>{const m=inv.multiply(e.getScreenCTM()),x=+e.getAttribute('x')||0,y=+e.getAttribute('y')||0,w=+e.getAttribute('width'),h=+e.getAttribute('height');return{x:m.a*(x+w/2)+m.e,b:m.d*(y+h)+m.f,h:Math.abs(m.d)*h,w:Math.abs(m.a)*w,t:Math.abs(m.b)+Math.abs(m.c)}};
  /* a room by night is the same room. A strip of rooms side by side: each thing is measured in the room it stands in. A group with data-cm is a table or shelf close to me: that many pixels to a centimetre */
  const rn=n=>n.replace(/_n$/,''),bgs=im.filter(o=>RULER[rn(o.n)]).map(o=>({...o,n:rn(o.n),B:bx(o.e)}));
  if(!bgs.length){const B=bx(im[0].e);if(B.w>=600&&!done.has(im[0].n)){done.add(im[0].n);sizeIt('room',im[0].n,0,0,'')}}
  for(const o of im){if(RULER[rn(o.n)]||o.e.closest('g[class=""][style*="pointer-events: none"]'))continue;/* (or it's in my hand, on its way from one place to another) */const near=o.e.closest('[data-cm]'),q=bx(o.e),bg=near?{n:'near'}:bgs.find(r=>Math.abs(q.x-r.B.x)<=r.B.w/2);if(!bg)continue;const c=cmOf(o.n);if(q.t>.02)continue;if(!c){const k=bg.n+o.n;if(!done.has(k)){done.add(k);sizeIt('thing',o.n,0,0,bg.n)}continue}
   let want,r;if(near){const m=inv.multiply(near.getScreenCTM());q.h/=Math.abs(m.d);want=c*near.dataset.cm*(c<16?1.3:1)}else{const k=bg.B.w/(RULER[bg.n].w||1200);q.x=(q.x-bg.B.x+bg.B.w/2)/k;q.b=(q.b-bg.B.b+bg.B.h)/k;q.h/=k;want=[tallAt(bg.n,o.n,q.x,q.b),tallAt(bg.n,o.n,q.x,q.b,1)].sort((a,b)=>Math.abs(Math.log(q.h/a))-Math.abs(Math.log(q.h/b)))[0]}
   r=q.h/want;if(!(r>.87&&r<1.15)){const k=[bg.n,o.n,Math.round(q.b),Math.round(q.h)].join();if(!done.has(k)){done.add(k);sizeIt('off',o.n,Math.round(q.h),Math.round(want),bg.n+' at '+Math.round(q.x)+','+Math.round(q.b))}}}
 },250)})()'''
def got(k,n,h,w,where):
    if k=='off':OFF[(n,where)]=(h,w)
    elif k=='room':NOROOM[n]=1
    else:NOSIZE[n]=where
def hook(pg):pg.expose_function('sizeIt',got);pg.add_init_script(JS);return pg
for C in(Browser,BrowserContext):
    o=C.new_page
    def new(self,*a,_o=o,**k):
        pg=_o(self,*a,**k)
        try:return hook(pg)
        except Exception:return pg
    C.new_page=new
name=sys.argv[1];sys.argv=[name+'.py']+sys.argv[2:];sys.path.insert(0,H)
try:runpy.run_path(os.path.join(H,name+'.py'),run_name='__main__')
except SystemExit:pass
for(n,w),(h,x)in sorted(OFF.items()):print(f'  {n} in {w}: {h} tall, should be {x} ({h/x:.2f}x)')
print('ROOMS WITHOUT A RULER',sorted(NOROOM));print('THINGS WITHOUT A SIZE',sorted(NOSIZE.items()));print('OFF',len(OFF))
