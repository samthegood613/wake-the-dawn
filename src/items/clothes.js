/* ===== WHAT I WEAR =====
   A tester: "You should be able to have different jerseys I'm tired of the same one every day."
   Each painting is stored once, with a small map of where the clothes are (art/mk_*.webp, made by tools/prep36.py).
   The colours, the knitting and the stripes are added here, so more clothes take no more room.
   Rachel also has three painted outfits (pt), cut out by tools/prep38.py. */
const CLOTHES={
 m:{'':{n:'White shirt'},_g:{n:'Blue shirt',t:[.74,.87,1]},_p:{n:'Green shirt',t:[.84,.95,.82]},_r:{n:'Rust jersey',c:[178,88,52],k:1},_n:{n:'Navy jersey',c:[52,74,116],k:1},_s:{n:'Striped jersey',c:[92,124,104],k:1,s:[236,224,200]}},
 w:{'':{n:'Blue dress'},_c:{n:'Denim jacket',pt:1},_v:{n:'Wrap skirt',pt:1},_b:{n:'Green blazer',pt:1},_g:{n:'Green dress',c:[86,128,84]},_p:{n:'Plum dress',c:[122,72,118]},_r:{n:'Coral dress',c:[206,106,86]},_t:{n:'Teal dress',c:[48,124,128]}}};
const POSES={m:Object.keys(IMG).filter(k=>/^mk_(m_|km|face_m)/.test(k)).map(k=>k.slice(3)),w:Object.keys(IMG).filter(k=>/^mk_(w_|kw|face_w)/.test(k)).map(k=>k.slice(3))};
/* until a colour is ready, the painting itself stands in */
for(const w of 'mw')for(const o in CLOTHES[w])if(o&&!CLOTHES[w][o].pt)for(const k of POSES[w]){IMG[k+o]=IMG[k];META[k+o]=META[k]}
const DYED={},pixels=async k=>{const i=new Image();i.src=IMG[k];await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,c.width,c.height);return[c,x,x.getImageData(0,0,c.width,c.height)]};
/* who, which clothes (all of them if none is named), and which poses */
async function dye(w,out,only){for(const o of out==null?Object.keys(CLOTHES[w]):[out]){const C=CLOTHES[w][o];if(!C||!o||C.pt)continue;
 await Promise.all(POSES[w].filter(k=>!only||only.some(q=>k.endsWith(q))).map(k=>DYED[k+o]=DYED[k+o]||(async()=>{try{
  const[cv,x,im]=await pixels(k),[,,mk]=await pixels('mk_'+k),d=im.data,m=mk.data,W=cv.width,H=cv.height,face=k.startsWith('face');let top=H,bot=0,sum=0,n=0;
  for(let i=3;i<d.length;i+=4)if(m[i]>128){const y=(i>>2)/W|0;if(y<top)top=y;if(y>bot)bot=y;sum+=d[i-3]*.3+d[i-2]*.59+d[i-1]*.11;n++}
  const avg=sum/n,tall=face?H*3.3:/^k..[bcs](_x)?$/.test(k)?H*1.75:H;let cx=0,cn=0;
  if(C.k)for(let y=top;y<top+tall*.02;y++)for(let q=0;q<W;q++)if(m[(y*W+q)*4+3]>128){cx+=q;cn++}cx/=cn||1;
  for(let i=0;i<d.length;i+=4){let a=m[i+3]/255;if(!a)continue;const p=i>>2,X=p%W,Y=p/W|0;
   if(C.t){for(let q=0;q<3;q++)d[i+q]*=1-a+a*C.t[q];continue}
   /* the collar of the white shirt shows above the jersey */
   if(C.k){const u=(X-cx)/(tall*.05),v=(Y-top)/(tall*.036);if(u*u+v*v<1)continue}
   const L=Math.min(1.35,(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/avg),band=C.s&&((Y-top)/tall%.075)<.022&&(Y-top)/tall>.06,c=band?C.s:C.c,kn=C.k?1+.05*Math.sin(X*2.1)*Math.sin(Y*2.1+X):1;
   for(let q=0;q<3;q++)d[i+q]=d[i+q]*(1-a)+Math.min(255,c[q]*(C.k?Math.pow(L,1.5):L)*kn)*a}
  x.putImageData(im,0,0);const b=await new Promise(f=>cv.toBlob(f,'image/png'));IMG[k+o]=URL.createObjectURL(b)}catch(e){console.warn('clothes',k,e)}})()))}}
/* on opening: whatever each of them is wearing now, or wore yesterday */
function dyeAll(){const st=new Set;for(const w of 'mw')for(const p of['','p_']){try{const o=JSON.parse(localStorage.getItem('dawn_'+p+'worn_'+w));if(o)st.add(w+o)}catch(e){}}
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^dawn_/.test(k))for(const m of(localStorage.getItem(k)||'').matchAll(/"out":"(_\w)"/g)){st.add('m'+m[1]);st.add('w'+m[1])}}
 st.forEach(q=>dye(q[0],q.slice(1)))}
