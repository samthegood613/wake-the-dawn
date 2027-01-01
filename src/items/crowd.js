/* everyone else in shul, each dressed differently. There are seven painted people, and the maps of what they wear (art/cm_*.webp, tools/prep44.py) let each be coloured many ways.
   A look is [which painting, top, head, hair, skirt]. For the men in a tallit, "top" is its stripes. Null means as painted */
const LOOKS={m:(()=>{const nv=[48,60,92],ch=[84,86,94],bk=[46,46,54],gr=[142,146,154],tn=[184,158,122],bl=[178,206,236],br=[126,98,74],ol=[112,118,92],pk=[240,212,214],
  H={bk:[52,44,42],bl:[198,160,104],rd:[164,88,50],gy:[150,150,152],br:[112,76,52]},K={bk:[42,42,48],wh:[226,226,222],bu:[126,46,58],gn:[62,100,76],gy:[128,132,140],lb:[106,150,194],nv:null,or:[190,120,60]};
  return[[2,nv,K.bk,H.br],[1,[44,44,48],K.wh,null],[0,ch,K.bu,H.bk],[3,null,K.bk,null],[2,bl,K.gn,H.bl],[0,bk,K.bk,H.gy],[1,[104,142,190],K.gy,H.bk],[2,null,K.lb,H.bk],[3,[120,50,56],K.wh,null],[0,tn,K.nv,H.rd],[2,gr,K.bu,H.br],[1,[60,84,70],K.bk,H.br],
   [0,nv,K.gy,H.bl],[2,bk,K.nv,H.bk],[3,[44,44,48],K.bu,H.gy],[0,pk,K.bk,H.br],[2,br,K.or,null],[1,[150,150,154],K.nv,H.gy],[0,ol,K.gn,H.bk],[2,ch,K.wh,H.rd],[3,[90,126,176],K.gy,null],[0,null,K.or,H.bl],[2,nv,K.gy,H.gy],[1,null,K.bu,H.bl],[0,gr,K.lb,H.br],[2,tn,K.bk,H.bk]]})(),
 w:(()=>{const nv=[52,64,100],cr=[238,228,208],bu=[134,48,66],te=[50,124,130],pl=[122,82,136],ro=[222,160,164],bk=[58,56,64],gy=[150,152,162],mu=[206,160,66],gn=[92,130,96],wh=[246,244,238],or=[206,112,76],lb=[142,178,214],
  H={bk:[46,38,38],bl:[204,166,108],rd:[162,84,46],br:[96,64,44]},Q={bk:[50,50,58],nv:[48,60,96],ta:[150,124,92],bu:[116,46,58],gy:[110,112,120],ol:[106,108,82]};
  return[[0,cr,bu,H.bk,Q.nv],[2,nv,cr,H.bl,Q.gy],[1,te,lb,null,Q.bk],[3,bu,null,H.bk,Q.bk],[2,ro,bk,null,Q.ta],[0,pl,gy,H.br,Q.bk],[1,wh,nv,H.bl,Q.bu],[3,lb,null,H.bl,Q.nv],[0,gn,mu,null,Q.ta],[2,cr,bu,H.bk,Q.bk],[1,bk,ro,null,Q.gy],[2,te,nv,H.rd,Q.bk],
   [0,ro,te,H.bk,Q.gy],[3,mu,null,H.rd,Q.ol],[1,nv,wh,null,Q.nv],[2,pl,gy,H.br,Q.bk],[0,wh,gn,null,Q.bk],[1,mu,te,H.bk,Q.nv],[3,cr,null,H.br,Q.bu],[2,or,bk,H.bl,Q.ta],[0,bk,or,null,Q.bk],[1,lb,pl,H.bl,Q.gy],[2,wh,mu,H.bk,Q.nv],[0,bu,cr,null,Q.bk],[3,gn,null,H.bk,Q.ta],[1,gy,bu,H.br,Q.bk]]})()};
const CROWD={},crowdKey=(w,v,c,x=!!S.yr)=>w+v+c+(x?'x':'');
function dress(key,w,v,c,x=!!S.yr){return CROWD[key]=CROWD[key]||(async()=>{
 const[i,...to]=LOOKS[w][v],n='k'+w+i+c,sx=w==='m'&&x?'_x':'',im=new Image(),mk=new Image();im.src=IMG[n+sx]||IMG[n];mk.src=IMG['cm_'+n+sx];await Promise.all([im.decode(),mk.decode()]);
 const z=c==='s'?.62:1,W=Math.round(im.naturalWidth*z),H=Math.round(im.naturalHeight*z),px=q=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const t=cv.getContext('2d',{willReadFrequently:true});t.drawImage(q,0,0,W,H);return[cv,t,t.getImageData(0,0,W,H)]};
 const[cv,t,D]=px(im),d=D.data,m=px(mk)[2].data,sum=[0,0,0,0],num=[0,0,0,0],lum=q=>d[q]*.3+d[q+1]*.59+d[q+2]*.11,
  /* which part this is, and how surely: top, head, hair or skirt */
  part=q=>{const r=m[q],g=m[q+1],b=m[q+2];return r>90&&b>90?[3,Math.min(r,b)]:r>=g&&r>=b?[0,r]:g>=b?[1,g]:[2,b]};
 let cy=H,cx=0,cn=0;
 for(let q=0;q<d.length;q+=4){if(d[q+3]<100)continue;const[k,a]=part(q);if(a<128)continue;sum[k]+=lum(q);num[k]++;if(!k){const y=(q>>2)/W|0;if(y<cy)cy=y;if(y<cy+H*.015){cx+=(q>>2)%W;cn++}}}
 cx/=cn||1;const shirt=w==='m'&&i%2===0,dark=shirt&&to[0]&&to[0][0]+to[0][1]+to[0][2]<480;
 for(let q=0;q<d.length;q+=4){if(!d[q+3])continue;let[k,a]=part(q);const T=to[k];if(!T||a<12)continue;a/=255;
  /* a white collar shows above a jacket */
  if(dark&&!k){const u=((q>>2)%W-cx)/(W*(c==='s'?.11:.2)),e=(((q>>2)/W|0)-cy)/(H*(c==='s'?.065:.034));if(u*u+e*e<1)continue}
  const L=Math.min(k===1&&w==='m'?1.5:1.3,lum(q)/(sum[k]/(num[k]||1)||1)),l=k?L:Math.pow(L,shirt?1.6:1);for(let j=0;j<3;j++)d[q+j]=d[q+j]*(1-a)+Math.min(255,T[j]*l)*a}
 t.putImageData(D,0,0);const b=await new Promise(f=>cv.toBlob(f,'image/png'));return URL.createObjectURL(b)})().catch(e=>{console.warn('crowd',key,e);return''})}
/* the paintings stand in until each person is dressed. It goes a few at a time, so nothing stops moving */
async function dressAll(){const by={};$$('#shul [data-cr]').forEach(e=>(by[e.dataset.cr]=by[e.dataset.cr]||[]).push(e));const K=Object.keys(by);
 await Promise.all([0,1,2].map(async()=>{for(;;){const k=K.shift();if(!k)return;const[w,v,c,x]=k.split('|'),u=await dress(crowdKey(w,v,c,!!x),w,+v,c,!!x);if(u)by[k].forEach(e=>e.setAttribute('href',u))}}))}
/* get everyone dressed before I arrive. On a weekday there are only a few people, and on a chag or in the evening nobody has tefillin on */
async function warmShul(){const yr=S.yr,few=yr!=='rosh'&&yr!=='kip',cnt=R=>R.reduce((a,q)=>a+q[2].length+q[3].length,0),n=Math.min(26,few?cnt(ROWS):26),K=[];for(const c of'sl')for(let v=0;v<n;v++)for(const w of[S.who||'m',S.who==='w'?'m':'w'])K.push([w,v,c]);
 for(const[w,v,c]of K){if(S.yr!==yr)return;await dress(crowdKey(w,v,c),w,v,c);await wait(8)}}
/* x: nobody has tefillin on. back() looks at S.yr for that */
const asYr=(x,f)=>{const y=S.yr;S.yr=x?y||'x':'';const r=f();S.yr=y;return r};
/* one person in the pews, seen from the back. They keep their own picture while they bow or cover their eyes */
const pewPerson=(w,v,x=!!S.yr)=>asYr(x,()=>back(w,LOOKS[w][v][0],'')).replace(/<image class="e([ls])"/g,(t,c)=>`<image data-cr="${w}|${v}|${c}|${x?'x':''}" class="e${c}"`).replace(/<image class="e[cb]"[^>]*>/g,'').replace(/<g class="[pn]b/,'<g class="nb cw');

/* ---- the shul with everybody painted in it, all facing the ark (tools/prep_shul_levels.py): wd, a weekday morning, 12 men in tallit and tefillin;
   sh, Shabbat morning; sf, Friday night, lit by its own lamps; sn, Shabbat Mincha; yt, Yom Tov; hh, Rosh Hashanah and Yom Kippur. Sam: 10 to 15 men in the week, 60% on Shabbat, 90% on Yom Tov, 100% on the High Holidays.
   Everybody in them sits. When the shul stands (the Amidah, Hallel, the shofar, Kol Nidrei), standUp() changes the painting for the crowd that is drawn
   one by one, as full as the day is: LVC below. Sam, 1 January: "If its Amida we should be standing".
   sf has nobody in a tallit, and sn only the chazan. A tallit isn't worn at night (Shulchan Aruch, Orach Chaim 18:1; Peninei Halacha, Yamim Nora'im 7:11, ph.yhb.org.il/en/15-07-11:
   normally not at Ma'ariv, and on Yom Kippur night it is, so hh stays for Kol Nidrei). At Mincha on Shabbat the chazan wears one (Sam, 1 January).
   I sit in the last row, drawn in front of them, and only I move. The weekday painting shows tefillin, so it's for a weekday morning and nothing else.
   Where everybody has to stand, bow or dance, the men and women above are still drawn one by one (shulInner with no level).
   LVME: where I sit on the men's side and on the women's, and the top of my pew. none: I'm drawn somewhere else in the scene */
const LVME={sf:[922,1269,64,1268],wd:[920,1265,70,1266],sh:[922,1269,64,1268],sn:[922,1269,64,1268],yt:[980,1275,80,1274],hh:[980,1275,80,1274]};
/* the floorboards carry on below the painting, so that no edge shows when I sit high on a phone */
const shulFloor=k=>`<image href="${IMG['fl_'+k]}" y="1533" width="1024" height="170"/>`;
/* what I wear on Shabbat (painted; tools/prep_shul_levels.py): what I chose on Friday, and plum or white if I haven't chosen. After the wedding Rachel's hair is covered */
let SHABC='';/* pl, te or co for her, bl for his blue shirt */
const shabMe=()=>S.who==='w'?(isMarried('w')?'w_shabs_':'w_shab_')+(SHABC||'pl'):'m_shab'+(SHABC==='bl'?'_bl':'');
/* the standing shul. f: how many of the seats are taken. t: how many of the men wear a tallit. tef: how many wear tefillin. hm is a middle day of Sukkot: half
   the men have tefillin on and half don't, by each one's custom (Peninei Halacha, Moadim 10:2; Sam, 1 January), and S.cmt is whether I do. hl is the same shul from Hallel on, when the tefillin are off (Sam, 1 January) */
const LVC={wd:{f:1,t:1,tef:1,rows:1},sh:{f:.6,t:.5},yt:{f:.9,t:.75},hh:{f:1,t:.9},hm:{f:.6,t:.6,tef:.5},hl:{f:.6,t:.6}},
 /* an even scatter between 0 and 1 */
 scat=n=>n*.618034%1,
 MLOOK=LOOKS.m.reduce((a,q,i)=>(a[q[0]%2].push(i),a),[[],[]]),
 /* the n'th person: which look, and whether tefillin are left off */
 crowdMan=(c,n)=>{const L=MLOOK[scat(n+3)<c.t?1:0];return[L[n%L.length],!(c.tef&&scat(n*3+1)<c.tef)]},
 seatTaken=(c,q,r,i)=>c.rows?q==='m'||r%2&&!i:scat(r*7+i*3+(q==='w'?5:1))<c.f;
/* me, seen from behind: in my Shabbat clothes on Shabbat, with tefillin on a weekday morning, and in my tallit once I'm married */
function meBack(w,lv,out){const m=w==='m',tal=m&&lv!=='sn'&&lv!=='sf'&&lv!=='ev'&&isMarried('m');
 if((S.yr==='shab'||S.yr==='shday')&&!tal){const q=shabMe()+'_back',[bw,bh]=META[q],H=m?1110:890;return`<g class="bk shb">${pic(q,-H*bw/bh/2,(m?360:272)-H,H*bw/bh,H)}</g>`}
 return asYr(!(lv==='wd'||lv==='hm'&&S.cmt),()=>back(w,m?tal?1:0:3,out))}
const shulUp=(w,out,lv)=>`<g id="stnd" data-stand="${lv}">${shulInner(w,out,lv,1)}</g>`,
 shulStand=lv=>{easel(1024,1536,512,shulUp(S.who,F().out||'',lv));shulFit=shulNear;shulFit()};
function shulFull(w,out,lv,none){const[mx,my,wx,wy]=LVME[lv],m=w==='m',x=m?mx:wx,top=m?my:wy,[tall,feet,k]=m?[1110,360,1.75]:[890,272,1.63],fl=1480,s=(fl-top)/.95*k/tall,yr=S.yr;
 let b=meBack(w,lv,out);
 /* on Shabbat, in the clothes I have on at home */
 let at=`translate(${x} ${(fl-feet*s).toFixed(1)}) scale(${s.toFixed(3)})`;if((yr==='shab'||yr==='shday'||yr==='rosh')&&b.includes('shb')){const q=shabMe()+'_back',[bw,bh]=META[q],H=m?385:q.includes('_shabs')?370:410;at=`translate(${x} ${top-(m?82:84)})`;b=pic(q,-H*bw/bh/2,0,H*bw/bh,H)}
 return`<g id="lvl" data-was="${lv}"><defs><clipPath id="row0"><path d="M-200 0H1224V${top}H-200Z"/></clipPath></defs><image href="${IMG['shul_'+lv]}" width="1024" height="1536" data-lv="${lv}"/>${lv==='sf'?`<image href="${IMG.shul_sn_sky}" width="1024" height="1536"/>`:''}${shulFloor('shul_'+lv)}<g id="cong">${none?'':`<g id="you" clip-path="url(#row0)">${G(at,b)}</g>`}</g></g>`}
