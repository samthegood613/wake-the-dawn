# python3 tests/count_play.py play_elul m,390,780
# plays a test as usual, and counts what the player's hand does: a THING in the picture (tapped, dragged, picked up),
# a CHOICE between text buttons, and GO ON (a single button, or the one way forward). Sam, 1 January 2027: do, don't show; show, don't tell.
import sys,os,runpy,collections
from playwright.sync_api import Browser,BrowserContext
T=collections.Counter();L=[]
JS='''(()=>{let last=0;const say=e=>{const now=performance.now();if(now-last<30)return;last=now;
 const t=e.target;if(!t||!t.closest)return;const p=t.closest('#panel'),b=t.closest('button,[role=button],[data-tp],[data-t],.tp');if(t.closest('#shul')&&!p){return countIt('thing',(b&&(b.getAttribute('aria-label')||b.dataset.g))||'picture')}
 if(!p||!b)return;const all=[...p.querySelectorAll('button')].filter(q=>q.offsetWidth&&!q.disabled),pic=b.querySelector('img,svg')||b.closest('svg');
 countIt(pic?'thing':all.length>1&&!b.matches('[data-nx],[data-pv]')?'choice':'go on',(b.getAttribute('aria-label')||b.textContent||'').trim().slice(0,60))};
 addEventListener('click',say,true)})()'''
def hook(pg):
    pg.expose_function('countIt',lambda k,n:(T.update([k]),L.append((k,n))));pg.add_init_script(JS);return pg
for C in (Browser,BrowserContext):
    o=C.new_page
    def new(self,*a,_o=o,**k):
        pg=_o(self,*a,**k)
        try:return hook(pg)
        except Exception:return pg
    C.new_page=new
name=sys.argv[1];sys.argv=[name+'.py']+sys.argv[2:];sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
try:runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)),name+'.py'),run_name='__main__')
except SystemExit:pass
n=sum(T.values()) or 1
print(f"HANDS {name} {' '.join(sys.argv[1:])} | things {T['thing']} choices {T['choice']} go-on {T['go on']} | {100*T['thing']//n}% things")
if os.environ.get('LIST'):
    for k,x in L:print(f'  {k:7} {x}')
