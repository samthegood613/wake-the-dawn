# python3 tests/check_sizes.py play_first_shabbat m,390,780
# plays a test as usual, and holds the ruler of src/items/sizes.js against everybody and everything in every room it passes.
# More than 15% out is a fault: OFF must be empty, and so must STRIPS: phone screens with no panel open where the picture stops and plain colour fills more than 15% of the height.
# A room or a thing with no number yet is listed too.
# What was seen is kept in $SIZES/<test>_<who>.json (or the temporary folder), so after a change to sizes.js alone:  python3 tests/check_sizes.py again FILE.json …  measures it all again without playing.
# A thing may fit the floor it stands on, the table it stands on, or whoever is beside it (held, or on a table drawn in code). It's off when it fits none of them.
import sys,os,runpy,re,json,tempfile,subprocess,signal
H=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.join(H,'..');SEEN={};STRIP={}
JS=r'''(()=>{let last='';const done=new Set(),marks=MARKS,WID=WIDTHS;/* a room drawn wider than its picture says so: w in RULER */
 const vis=e=>{for(let q=e;q&&q.id!=='shul'&&q.id!=='stage';q=q.parentElement){const s=getComputedStyle(q);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.25)return false}return true};
 let NM=null;const name=e=>{const cr=e.dataset.cr;if(cr){const q=cr.split('|');return'k'+q[0]+'0'+q[2]}if(!NM||!NM.has(e.getAttribute('href')||e.getAttribute('src'))){NM=new Map();for(const k in window.IMG_)if(!NM.has(IMG_[k]))NM.set(IMG_[k],k)}return NM.get(e.getAttribute('href')||e.getAttribute('src'))};
 setInterval(()=>{if(!window.IMG_||!document.querySelector('#shul'))return;const f=document.querySelector('#fade');if(f&&+getComputedStyle(f).opacity>.05)return;
  const sh=document.querySelector('#shul'),inS=getComputedStyle(sh).display!=='none'&&sh.querySelector('svg'),root=inS?sh.querySelector('svg'):document.querySelector('#stage');if(!root||!inS&&getComputedStyle(root).visibility==='hidden'||document.querySelector('#title.on'))return;
  const vw=innerWidth,vh=innerHeight,im=[...root.querySelectorAll(inS?'image':'img')].map(e=>{const r=e.getBoundingClientRect(),n=r.width>2&&name(e);if(!n||!vis(e)||e.closest('[data-near]'))return null;/* data-near: I hold it close to me, so it doesn't stand in the room */let t=0;if(inS){const m=e.getScreenCTM();t=Math.abs(m.b)+Math.abs(m.c)}const g=inS&&e.closest('[data-cm]');return{e,n,t,g,l:r.left,r:r.right,b:r.bottom,h:r.height,w:r.width}}).filter(Boolean);
  /* a group that says data-cm is a table or shelf close to me: that many pixels to a centimetre. Measured as if it were ten */
  {const near=im.filter(o=>o.g&&o.t<.02).map(o=>{const m=o.g.getScreenCTM(),k=10/Math.abs(m.d)/o.g.dataset.cm;return[o.n,Math.round((o.l+o.r)/2),Math.round(o.b),Math.round(o.h*k),Math.round(o.h)]}),s2=JSON.stringify(near);if(near.length&&!done.has(s2)){done.add(s2);sizeIt('near',near,(document.querySelector('#cap').innerText||'').slice(0,60),0,vh)}for(let i=im.length;i--;)if(im[i].g)im.splice(i,1)}
  const cap=(document.querySelector('#cap').innerText||'').slice(0,60),scn=root.innerHTML;
  const mk=Object.entries(marks).find(([k,t])=>scn.includes(t)),unit=inS?root.viewBox.baseVal.width/root.getBoundingClientRect().width:1;
  const seen=o=>{const m=inS?o.e.getScreenCTM():0;return m&&(m.d<0||m.a<0)?-1:Math.max(0,Math.min(vw,o.r)-Math.max(0,o.l))*Math.max(0,Math.min(vh,o.b)-Math.max(0,o.b-o.h))};
  const bg=im.filter(o=>(o.w*unit>=590||RUL.includes(o.n))&&!/^(view|sv_table|fl_|shul_sn_sky)/.test(o.n)).sort((a,b)=>seen(b)-seen(a))[0];let room,K,X,Y;
  if(mk&&inS){const m=root.getScreenCTM();room=mk[0];K=1/m.a;X=m.e;Y=m.f}else if(bg){room=bg.n;K=(WID[bg.n]?[WID[bg.n]]:META_[bg.n]||[{bath:533,bed:800,bath_n:533,bed_n:800}[bg.n]||1200])[0]/bg.w;X=bg.l;Y=bg.b-bg.h}else if(inS){const v=root.viewBox.baseVal,m=root.getScreenCTM();room='drawn';K=1/m.a;X=m.e;Y=m.f}else return;
  const q=im.filter(o=>o!==bg&&o.t<.02&&o.r>0&&o.l<vw&&o.b-o.h<vh).map(o=>[o.n,Math.round(((o.l+o.r)/2-X)*K),Math.round((o.b-Y)*K),Math.round(o.h*K),Math.round(o.h)]);
  /* the plain strip: how far up from the bottom of the phone the lowest thing that isn't a plain band of colour is */
  let low=0;if(inS&&vw<vh&&!document.querySelector('#panel').innerHTML){for(const e of root.querySelectorAll('image,use,path,rect,ellipse,circle,text')){const r=e.getBoundingClientRect();if(r.width<2||r.top>vh||r.right<0||r.left>vw)continue;if(!/^(image|use)$/.test(e.tagName)){if(r.width>=vw*.98&&!(e.tagName==='path'&&r.height>4&&r.width<vw*1.3))continue;const a=e.getAttribute('fill');if(a==='#0000'||a==='none'&&!e.getAttribute('stroke'))continue}if(!vis(e))continue;low=Math.max(low,Math.min(vh,r.bottom))}}
  const sig=JSON.stringify([room,q,low|0]);if(sig!==last){last=sig;return}if(done.has(sig))return;done.add(sig);
  sizeIt(room,q,cap,low?Math.round((vh-low)/vh*100):0,vh)},130)})()'''
def got(room,q,cap,strip,vh):
    for n,x,b,h,px in q:SEEN.setdefault(json.dumps([room,n,x,b,h]),[cap,px,[[a,i,j,k] for a,i,j,k,_ in q if a!=n or i!=x]])
    if strip>15 and strip*vh>9300:STRIP[room+' | '+cap]=max(strip,STRIP.get(room+' | '+cap,0))
    if not q:SEEN.setdefault(json.dumps([room,'',0,0,0]),[cap,0,[]])
# the measuring itself is done by sizes.js
NODE=r'''const fs=require('fs');const META=JSON.parse(fs.readFileSync(process.argv[2]+'/art/meta.json'));const stand7=0,prop7=0;
const{RULER,CM,cmOf,cmAt,tallAt}=new Function('META','window',fs.readFileSync(process.argv[2]+'/src/items/sizes.js','utf8')+';return{RULER,CM,cmOf,cmAt,tallAt}')(META,{});
const big=n=>cmOf(n)>140,out={off:{},room:{},size:{},ok:0};
for(const f of process.argv.slice(3)){const D=JSON.parse(fs.readFileSync(f));for(const[k,[cap,px,all]]of Object.entries(D.seen)){const[room,n,x,b,h]=JSON.parse(k);if(!n)continue;const R=RULER[room];
  if(/^(fl_|flame|fire|shul|view|av_|bk[LR6]|card|face|mk_|sv_(?!up|past)|m_ft_|w_ft_|k[mw].s|h[mwLR]\d?$|h_ham|dy|ket|rg_|paper|pp_|star|et_|lv_|sm_|s[dr]_|sf_|fr_|sh_(belt|noroll|tab|vase)|hv_(drawer|front|board|hands)|unm|uos|land|sprayp?|yrf|ytr|y[ld]|case|mikveh|theatre|tin|m?w?(lie|sit)|msitk|o_(toast|tzitzit|shoes|flats|scarf|gragger))/.test(n)||RULER[n])continue;
  if(R&&R.skip)continue;if(!R){const P=all.filter(q=>big(q[0]));if(room!=='drawn'||!P.length){if(room!=='drawn')(out.room[room]=out.room[room]||new Set).add(n);continue}}const c=cmOf(n);if(!c&&!(n in CM)){(out.size[n]=out.size[n]||new Set).add(room);continue}if(!c)continue;
  const c13=c<16?1.3:1,w=R?[tallAt(room,n,x,b),tallAt(room,n,x,b,1)]:big(n)?all.filter(q=>big(q[0])&&cmOf(q[0])).map(q=>c*q[3]/cmOf(q[0])):[];if(R&&R.pews)w.push(w[1]*R.up/(R.up+60));if(!big(n))for(const[m,i,j,g]of all)if(big(m)&&cmOf(m))w.push(c*c13*g/cmOf(m));
  const r=w.filter(v=>v>4).map(v=>h/v).concat(c<16?w.filter(v=>v>4).map(v=>h/v*1.3):[]).sort((a,b)=>Math.abs(Math.log(a))-Math.abs(Math.log(b)))[0];
  if(r==null)continue;if(r>.845&&r<1.15){out.ok++;continue}const id=n+' in '+room;(out.off[id]=out.off[id]||[]).push([r,h,Math.round(h/r),x,b,cap])}}
console.log(JSON.stringify(out,(k,v)=>v instanceof Set?[...v]:v))'''
def measure(files):
    r=json.loads(subprocess.run(["node","-e",NODE,"x",ROOT,*files],capture_output=True,text=True,check=True).stdout);off=[]
    import math
    for k,v in r['off'].items():
        w=max(v,key=lambda q:abs(math.log(q[0])));off.append((abs(math.log(w[0])),k,w,len(v)))
    for _,k,(x,h,want,px,b,cap),n in sorted(off,reverse=True):print(f'  {x:.2f}x  {k}: {h} tall at {px},{b}, should be {want}'+(f' ({n} places)' if n>1 else '')+f'  “{cap}”')
    st={}
    for f in files:
        for k,p in json.load(open(f))['strip'].items():st[k]=max(p,st.get(k,0))
    for k,p in sorted(st.items(),key=lambda q:-q[1]):print(f'  strip of {p}% under {k}')
    print('ROOMS WITHOUT A RULER',{k:sorted(v) for k,v in r['room'].items()});print('THINGS WITHOUT A SIZE',{k:sorted(v) for k,v in r['size'].items()});print('RIGHT',r['ok'],'STRIPS',len(st),'OFF',len(off));return r
def main():
    if sys.argv[1]=='again':return measure(sys.argv[2:])
    from playwright.sync_api import Browser,BrowserContext
    S=open(os.path.join(ROOT,'src/items/sizes.js')).read();R=re.search(r'const SHULR=.*?\n(?=/\*)',S,re.S)[0]
    M=subprocess.run(['node','-e',R+"const m={},w={};for(const k in RULER){if(RULER[k].mark)m[k]=RULER[k].mark;if(RULER[k].w)w[k]=RULER[k].w}console.log(JSON.stringify([m,Object.keys(RULER),w]))"],capture_output=True,text=True,check=True).stdout;m,ks,wd=json.loads(M)
    js=JS.replace('MARKS',json.dumps(m),1).replace('WIDTHS',json.dumps(wd),1).replace('RUL.includes',json.dumps([k for k in ks if k not in m])+'.includes')
    def hook(pg):pg.expose_function('sizeIt',got);pg.add_init_script(js);return pg
    for C in(Browser,BrowserContext):
        def new(self,*a,_o=C.new_page,**k):
            pg=_o(self,*a,**k)
            try:return hook(pg)
            except Exception:return pg
        C.new_page=new
    name=sys.argv[1];tag=name+'_'+'_'.join(sys.argv[2:]).replace(',','-');sys.argv=[name+'.py']+sys.argv[2:];sys.path.insert(0,H)
    def late(*a):raise TimeoutError('the time was up: this is what was seen until then')
    signal.signal(signal.SIGTERM,late)
    try:runpy.run_path(os.path.join(H,name+'.py'),run_name='__main__')
    except SystemExit:pass
    except BaseException as e:print('THE TEST STOPPED',repr(e)[:300])
    d=os.environ.get('SIZES',tempfile.gettempdir());f=os.path.join(d,'sizes_'+tag+'.json');json.dump({'seen':SEEN,'strip':STRIP},open(f,'w'));print('kept in',f);measure([f])
main()
