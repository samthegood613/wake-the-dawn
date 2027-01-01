/* ===== THE END OF SUKKOT: Hoshanot, Hoshana Rabbah, Shemini Atzeret and Simchat Torah, outside Israel =====
   Sam: "They've got Hoshanot. Shemini Atzeret, you can keep it kind of very simple, and then at Simchat Torah you have dancing with the Torah.
   So we don't have the women dancing with the Torah." No drink anywhere. His rule: do, then show, then tell.
   Rebuilt on 1 January 2027, so that I do it and don't read it (team/play-not-read.md). I carry the Torah to the bimah, walk round it, put the lulav down after the
   seventh time, beat the willows, lay the sukkah table, take the three scrolls out, dance, hand the scroll on, and bring the children under the tallit.
   Painter's pictures (tools/prep_play5.py): the floor of the shul, the men with a lulav, the scrolls. Our shul has three Sifrei Torah (Sam).
   Still standing in: the men with the scrolls, and the women's side and the mechitza, which are made from our shul's own painting until Painter's wide one comes.
   Halachah: team/sources/sukkot.md, "In shul" and "Shemini Atzeret and Simchat Torah, outside Israel" (Peninei Halacha, Sukkot 5:10, 6:1, 6:3, 6:5, 7:1,
   7:4 to 7:8).
   Sam's rulings: the hakafot go anticlockwise. Women aren't in shul on Hoshana Rabbah (Peninei Halacha 6:3 doesn't say what a woman does at home, so
   there's one plain line). Yizkor is said on Shemini Atzeret (yizkor() is in yom-kippur.js) */
YEAR.simt={n:'Hoshana Rabbah and Simchat Torah',s:'Willows, rain, and dancing with the Torah',b:'Shulchan Aruch',src:'Orach Chaim 660 to 669',c:'#2f6b57',own:1,p:[],go:simchatTorah};
THUMB.simt=()=>`<img src="${IMG.ark}" alt="" style="object-position:50% 60%;filter:brightness(.7)"><svg viewBox="-60 -70 120 120">${seferS(0,46,108)}</svg>`;
MONTHS.find(q=>q[0]==='Tishrei')[2].push('simt');

/* ---- the drawings ---- */
/* one of our three Torah scrolls in its cover: r, b or g. x is its middle, y its foot */
const seferS=(x,y,h,c='r',r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${pic('sef_'+(c==='g'?'v':c),-h*154/840,-h,h*154/420,h)}</g>`;
/* a paper flag on a stick, with a little scroll on it */
const flagS=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="flg"><path d="M0 0V-120" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M2 -118Q30 -128 56 -116T98 -114V-62Q76 -54 54 -64T2 -62z" fill="#f2c14e" stroke="#6b4320" stroke-width="3"/><path d="M34 -104v30M68 -104v30" stroke="#6b4320" stroke-width="7" stroke-linecap="round"/><rect x="36" y="-101" width="30" height="24" fill="#fffaf0" stroke="#6b4320" stroke-width="3"/></g></g>`;
/* a bundle of willows, held by the stems: long smooth leaves and reddish stems. n: how many leaves are left */
const willowS=n=>`<g stroke-linecap="round">${[-26,0,24].map(d=>`<path d="M0 0Q${d*.5} -110 ${d*1.9} -230" stroke="#9b4a3a" stroke-width="7" fill="none"/>`).join('')}${[...Array(n)].map((_,i)=>{const s=i%3-1,t=.3+((i*7)%18)/26,x=[-26,0,24][i%3]*t*t*1.6,y=-230*t,r=(i%2?1:-1)*(35+i%4*9)+s*8;return`<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r})" d="M0 0Q11 -30 0 -68Q-11 -30 0 0z" fill="${i%2?'#6f9a46':'#86ae55'}" stroke="#3d5a26" stroke-width="2"/>`}).join('')}<path d="M-12 -8H12" stroke="#c9a66b" stroke-width="12"/></g>`;

/* ---- shared by these three chapters: this one, sukkot.js and tisha-bav.js ---- */
/* a picture with one part of it (box) kept between the words and the buttons. It doesn't jump when the words change.
   least: how much of the width it always fills, even if the words and the buttons cover some of it */
const boxed=(W0,H0,inner,box,least=0)=>{easel(W0,H0,W0/2,inner);const sv=$('#shul svg');Z=[0,0,0];let top=0;
 shulFit=()=>{if(!sv.isConnected)return;const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62;top=Math.max(top,Math.min(t,vh*.26));const a=Math.max(top,t),b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-88,[x,y,w,h]=box,s=Math.max(.1,vw/w*least,Math.min(vw/w,(b-a)/h,2.4));
  sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${vw/2-(x+w/2)*s}px;top:${(a+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();$('#clk').textContent=clock()};
/* a thing in the picture, drawn, with a place to tap over it. dot: where the white spot is, or 0 */
const thingS=(g,name,x,y,w,h,art='',dot=[x+w/2,y+h/2])=>`<g class="tp" data-g="${g}" tabindex="0" role="button" aria-label="${name}">${art}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/>${dot?`<circle cx="${dot[0]}" cy="${dot[1]}" r="9" fill="#fff" stroke="#ffffff66" stroke-width="8" pointer-events="none"/>`:''}</g>`;
/* somebody standing on the floor: x, y at the feet */
const manS=(n,x,y,h,f)=>`<ellipse cx="${x}" cy="${y-2}" rx="${h*.2}" ry="${h*.035}" fill="#3a2417" opacity=".3"/>${figW(n,x,y,h,f)}`;
/* an open siddur. lines: [id, Hebrew, how it's said, what it means, lit, tappable]. The page is 640 wide, from x 30, and starts at y */
const pageH=n=>120+n*142;
function pageS(y,lines,title=''){const H=pageH(lines.length);
 return`<ellipse cx="350" cy="${y+H+6}" rx="330" ry="14" fill="#1b140c" opacity=".35"/><path d="M14 ${y-8}H686V${y+H+8}H14z" fill="#27406e" stroke="#1d1710" stroke-width="4" stroke-linejoin="round"/><path d="M30 ${y}H670V${y+H}H30z" fill="#fbf3dc" stroke="#8a7750" stroke-width="3"/><path d="M30 ${y}H52V${y+H}H30z" fill="#e6d8b4"/><text x="360" y="${y+50}" text-anchor="middle" font-size="25" fill="#7a6236" font-family="Lexend,sans-serif">${title}</text>`
 +lines.map(([k,he,tr,en,lit,on],i)=>{const Y=y+72+i*142,n=he.replace(/[\u0591-\u05C7]/g,'').length,fs=Math.min(48,1060/n),f2=Math.min(27,1080/tr.length),f3=Math.min(24,1130/en.length),g=`<rect x="62" y="${Y}" width="598" height="132" rx="14" fill="${lit?'#ffe6a3':on?'#fffdf4':'#0000'}" stroke="${on?'#b99a5a':'#0000'}" stroke-width="3"/><text x="361" y="${Y+48}" text-anchor="middle" direction="rtl" font-size="${fs}" fill="#2a1a10" font-family="'Frank Ruhl Libre','Times New Roman',serif">${he}</text><text x="361" y="${Y+86}" text-anchor="middle" font-size="${f2}" fill="#3a2a18" font-family="Lexend,sans-serif">${tr}</text><text x="361" y="${Y+116}" text-anchor="middle" font-size="${f3}" fill="#6b5a3c" font-family="Lexend,sans-serif">${en}</text>`;
  return on?`<g class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${tr}">${g}</g>`:g}).join('')}

/* ---- the floor of the shul, 1000 by 1000: night or day, and the ark open or closed. Painter's, with the wall and the pews carried on ---- */
const floor5=(night,open)=>`<rect x="-3000" y="-3000" width="7000" height="3010" fill="${night?'#d8b995':'#ead2ae'}"/><rect x="-3000" y="0" width="7000" height="5000" fill="${night?'#a86430':'#c48040'}"/><svg x="0" y="-900" width="1001" height="902" viewBox="0 1 1000 3" preserveAspectRatio="none">${pic(night?'bimn':'bimf',0,0,1000,1000)}</svg>${pic(night?'bimn':'bimf',0,0,1000,1000)}${[1,2,3,4,5,6].map(i=>`<svg x="0" y="${890+i*109}" width="1000" height="111" viewBox="0 888 1000 111">${pic(night?'bimn':'bimf',0,0,1000,1000)}</svg>`).join('')}${open?pic('bimo',376,30,256,226,night?'style="filter:brightness(.88)"':''):''}`,
 ARK5=[['r',461],['b',500],['g',539]],
 /* the bimah drawn again, over somebody who stands behind it */
 bim5=night=>`<svg x="410" y="436" width="178" height="140" viewBox="410 436 178 140">${pic(night?'bimn':'bimf',0,0,1000,1000)}</svg>`,
 inArk=(k,x)=>seferS(x,207,94,k);

/* our shul is side by side (Sam): the women on the left, the men on the right, and the mechitza between them runs from the front to the ark. The men's floor is x 0 to 1000, the women's
   goes on to the left of it, in the same perspective (tools/prep_play5b.py). Painter is asked for one wide painting of it: it goes in under the names bimf and bimw, and nothing here changes.
   SIDE5: the women's floor, over floor5(). MECH5: the mechitza, over whoever stands on the women's side */
const SIDE5=n=>{const b=pic(n?'bimwn':'bimw',-1000,0,1155,1000);return`<svg x="-1000" y="-900" width="1001" height="902" viewBox="0 1 1000 3" preserveAspectRatio="none">${b.replace('x="-1000"','x="0"')}</svg>`+b+[1,2,3,4,5,6].map(i=>`<svg x="-1000" y="${890+i*109}" width="1002" height="111" viewBox="0 888 1002 111">${pic(n?'bimwn':'bimw',0,0,1155,1000)}</svg>`).join('')},
 MECH5=n=>pic(n?'mechn':'mech',0,81,165,671)+`<path d="M-11 430H11V756H-11z" fill="${n?'#a8672c':'#b9732f'}" stroke="#5a3214" stroke-width="3"/><path d="M-15 740H15V768H-15zM-14 428H14V440H-14z" fill="${n?'#b87a3a':'#c98a42'}" stroke="#5a3214" stroke-width="3"/><circle cy="414" r="15" fill="${n?'#b87a3a':'#c98a42'}" stroke="#5a3214" stroke-width="3"/>`,
 /* women in their places, seen from behind, facing the ark. Daniel doesn't see them from his side */
 WOM5=()=>[['bw3',-420,470,150],['gw1',-310,452,148],['bw0',-190,470,150],['bw2',-70,455,148],['gw3',-500,610,170],['bw1',-350,620,172],['gw2',-110,612,170],['bw3',-590,790,196],['gw0',-420,800,198],['bw0',-30,800,198]],
 /* one pew, seen from behind, w wide: it gets smaller towards the ark, as the floor does */
 pewW=y=>318*(690+(y-207)*.58)/1120,
 pewS=(x,y,n)=>{const w=pewW(y),h=w*69/318;return`<ellipse cx="${x}" cy="${y}" rx="${w*.52}" ry="${w*.04}" fill="#3a2417" opacity=".3"/>${pic('pewb',x-w/2,y-h,w,h,n?'style="filter:brightness(.9)"':'')}`},
 /* one of Painter's six children, looking up: x, y at the feet */
 kidS=(i,x,y,h)=>{const[w,H]=META['kd'+i];return`<ellipse cx="${x}" cy="${y-2}" rx="${h*.2}" ry="${h*.035}" fill="#3a2417" opacity=".3"/>${pic('kd'+i,x-h*w/H/2,y-h,h*w/H,h)}`},
 /* a round button that turns my head: d 1 to the right, -1 to the left */
 lookS=(x,y,d)=>`<circle cx="${x}" cy="${y}" r="40" fill="#fff8e6" opacity=".92" stroke="#3a2417" stroke-width="4"/><path d="M${x-d*12} ${y-18}L${x+d*14} ${y}L${x-d*12} ${y+18}" fill="none" stroke="#3a2417" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;

/* a man with a scroll is one of the men who walk with a lulav, with the scroll in front of it. td_s0-4 and td_b0-4 are used instead if Painter's dancers can be cut out of their ring */
const holder=(i,c,ph)=>{const H=176,b=ph==='b',k=(b?'td_b':'td_s')+i;if(IMG[k])return figW(k,0,0,H,ph==='l');
  const n=(b?'hoc':'hod')+i;return figW(n,0,0,H,ph==='l')+(b?seferS(20,-62,116,c,6):`<g${ph==='l'?' transform="scale(-1 1)"':''}>${seferS(24,-64,116,c,-4)}</g>`)},
 walker=(i,ph)=>figW((ph==='b'?'hob':'hos')+i%4,0,0,172,ph==='l'),
 dancer5=(i,ph)=>figW((ph==='b'?'bm':'fm')+i%4,0,0,172,ph==='l'),
 /* everyone who stands round the walls and claps: the men's side is nine tenths full on Yom Tov (Sam) */
 clappers=()=>{const at=[...[176,226,276,326,674,724,774,824].map((x,i)=>[['fm0','fm2','fm1','fm3'][i%4],x,300+i%2*12,126,x>500]),['fm3',132,420,140,0],['fm1',112,505,150,0],['fm0',100,600,160,0],['fm2',868,400,138,1],['fm0',888,492,148,1],['fm3',902,590,158,1],
   ['adon1',190,345,80,0],['adon3',800,345,80,1],['adon0',150,690,104,0],['adon2',868,690,104,1]],row=[60,150,240,330,670,760,850,940].map((x,i)=>[['bm0','gm1','bm3','gm2','gm0','bm1','gm3','bm2'][i],x,886,178,0]);
  return[...at,...row].map(([n,x,y,h,f],i)=>`<g class="bob5" style="animation-delay:${-(i*137%600)}ms">${manS(n,x,y,h,f)}</g>`)},
 walls5=()=>clappers().slice(0,18).join(''),rows5=()=>clappers().slice(18).join('');
document.head.insertAdjacentHTML('beforeend','<style>#shul .bob5{animation:bob5 .6s ease-in-out infinite alternate}@keyframes bob5{to{translate:0 -7px}}@media (prefers-reduced-motion:reduce){#shul .bob5{animation:none}}</style>');

/* ---- walking and dancing in a ring. Everybody in it moves when I do: I drag myself round, or tap the floor ahead of me.
   o: W,H,box; back() and front(), what is behind and in front; ring [cx,cy,rx,ry]; n, how many people; fig(i,ph), one of them: ph is b (seen from behind), r or l;
   me, which one I am; turns, how many times round; step, how far one tap takes me; hop, for dancing; either, if the way round doesn't matter; wrong, what is said
   if I go the wrong way; on(n,ui) after every whole turn; more, what happens if I go on after the last one; things(ui) and tap(g,ui), other things to touch;
   other, another ring that goes round with this one: {ring,n,fig}; home and away, two parts of the picture: I see away first, then home, and a button turns me from one to the other */
function ring5(gone,o){return kept(()=>new Promise(res=>{const PI2=2*Math.PI,[cx,cy,rx,ry]=o.ring,sp=o.speed||.05;let tot=0,go=0,n=0,end=0,wrongD=0,last=null,tm=0,here=o.home?0:1,pan5=0;
 const turn=async h=>{if(pan5||end)return;pan5=1;here=h;ui.draw();const f=o.box.slice(),t=h?o.home:o.away,N=rewinding()?1:24;for(let i=1;i<=N;i++){const k=i/N,e=k*k*(3-2*k);o.box.forEach((v,j)=>o.box[j]=f[j]+(t[j]-f[j])*e);shulFit();if(N>1)await wait(34);if(gone()||end)return}pan5=0;ui.draw()};
 const ui={get turns(){return n},ease:()=>go=0,say:(c,s='',no)=>{if(end||gone())return;if(no){A.no();helped('simt');wrongCap()}cap(c,s);shulFit()},draw:()=>{const e=$('#shul #ex');if(e){const B=o.box,r=(here?o.home:o.away||o.home)||B,left=o.home&&o.away&&(here?o.away[0]<o.home[0]:o.home[0]<o.away[0]),x=left?B[0]+48:B[0]+B[2]-48,y=B[1]+60;e.innerHTML=(o.things?o.things(ui):'')+(o.home&&!pan5?thingS('look',(here?'I look across to the other side':'I look back to my own side'),x-48,y-48,96,96,lookS(x,y,left?-1:1),0):'');wire()}},
   done:v=>{if(end)return;end=1;clearInterval(tm);cap('');setTimeout(()=>!gone()&&res(v||'done'),rewinding()?0:500)}},
  group=(q,id)=>`<g id="${id}">${[...Array(q.n)].map((_,i)=>`<g class="wk"><ellipse cy="-3" rx="${q===o&&i===o.me?56:38}" ry="${q===o&&i===o.me?13:7}" fill="${q===o&&i===o.me?'#ffd76a':'#3a2417'}" opacity="${q===o&&i===o.me?.9:.3}"/>${['b','r','l'].map(p=>`<g data-f="${p}" style="display:none">${q.fig(i,p)}</g>`).join('')}</g>`).join('')}</g>`,
  spot=g=>`<g class="tp" data-g="${g}" tabindex="0" role="button" aria-label="${g==='fwd'?'The floor ahead of me':'The floor behind me'}"><rect x="-62" y="-62" width="124" height="124" fill="#0000"/><circle r="11" fill="#fff" stroke="#ffffff66" stroke-width="10"/></g>`;
 boxed(o.W,o.H,(o.back?o.back():'')+(o.other?group(o.other,'ring2')+(o.between?o.between():''):'')+group(o,'ring1')+(o.front?o.front():'')+spot('fwd')+spot('bwd')+'<g id="ex"></g>',o.box);$('#panel').innerHTML='';document.body.className='pan sh';
 const sv=$('#shul svg'),at=(R,a)=>[R[0]+R[2]*Math.cos(a),R[1]+R[3]*Math.sin(a)],
  place=(q,id)=>{const R=q.ring,L=$$('#'+id+' > .wk'),P=[];L.forEach((e,i0)=>{const i=e.i5??=i0,a=Math.PI/2-tot+((i-(q.me||0))*PI2)/q.n,s=Math.sin(a),c=Math.cos(a),[x,y]=at(R,a),hop=(o.hop?Math.abs(Math.sin(tot*6+i*1.7))*12:Math.abs(Math.sin(tot*14+i))*4);
    const ph=o.faces?(s<-.1?'r':'b'):c>.45?'b':s>0||(c<-.6&&s>-.3)?'r':'l';if(e.ph!==ph){e.ph=ph;e.querySelectorAll(':scope > [data-f]').forEach(f=>f.style.display=f.dataset.f===ph?'':'none')}
    e.setAttribute('transform',`translate(${x.toFixed(1)} ${(y-hop).toFixed(1)}) scale(${(1+.14*s).toFixed(3)})`);P.push([s,e])});
   P.sort((u,v)=>u[0]-v[0]);if(P.some(([,e],i)=>e!==L[i]))P.forEach(([,e])=>e.parentNode.appendChild(e))},
  dots=()=>{[['fwd',-1],['bwd',1]].forEach(([g,d])=>{const e=sv.querySelector(`:scope > .tp[data-g="${g}"]`),[x,y]=at(o.ring,Math.PI/2-tot+d*(o.gap||.72));e.setAttribute('transform',`translate(${x.toFixed(1)} ${(y-14).toFixed(1)})`)})},
  draw=()=>{if(o.other)place(o.other,'ring2');place(o,'ring1');dots();if(o.move)o.move(tot)},
  ahead=d=>{if(end)return;if(o.turns&&n>=o.turns&&!o.auto){go=0;return o.more&&o.more(ui)}const room=o.turns?o.turns*PI2-tot-go:9;go=Math.min(go+d,o.step*2,go+Math.max(0,room));A.step()},
  behind=()=>{if(o.either)return ahead(o.step);go=0;ui.say(...[].concat(o.wrong),1)};
 function wire(){sv.querySelectorAll('.tp').forEach(e=>{const g=e.dataset.g,f=()=>{if(end)return;if(g==='look'){A.tick();return turn(here?0:1)}if(g==='fwd')return ahead(o.step);if(g==='bwd')return behind();o.tap&&o.tap(g,ui)};e.onclick=f;e.onkeydown=v=>{if(v.key==='Enter'||v.key===' ')f()}})}
 const ang=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return Math.atan2((p.y-cy+60)/(ry/rx),p.x-cx)};
 sv.style.touchAction='none';const up=()=>last=null;
 sv.onpointerdown=e=>{last=ang(e);wrongD=0};sv.onpointerup=sv.onpointercancel=sv.onpointerleave=up;
 sv.onpointermove=e=>{if(last==null||!e.buttons||end)return;const a=ang(e),d=Math.atan2(Math.sin(a-last),Math.cos(a-last));last=a;if(d<0||o.either){wrongD=0;ahead5(Math.abs(d))}else if((wrongD+=d)>.5){wrongD=-9;behind()}};
 const ahead5=d=>{if(o.turns&&n>=o.turns&&!o.auto){if(wrongD!==-5){wrongD=-5;o.more&&o.more(ui)}return}go=Math.min(1.4,go+d,o.turns?o.turns*PI2-tot:9)};
 draw();ui.draw();if(o.say)cap(o.say,o.sub||'');shulFit();
 tm=setInterval(()=>{if(gone()||!sv.isConnected)return clearInterval(tm);if(go<.004)return;const d=Math.min(go,Math.max(sp,go*.09));go-=d;tot+=d;if(o.turns&&o.turns*PI2-tot<.012){tot=o.turns*PI2;go=0}draw();
  const m=Math.floor(tot/PI2+.002);if(m>n){n=m;if(o.on)o.on(n,ui);if(o.auto&&n>=o.turns)ui.done()}},30);
 if(o.home)setTimeout(()=>!gone()&&turn(1),rewinding()?0:1500);if(o.start)o.start(ui)}))}

/* the words of Hoshanot that everybody knows: the first four calls */
const HOSH=[['a','הוֹשַׁע נָא, לְמַעַנְךָ אֱלֹהֵינוּ','Hosha na, lema’ancha Eloheinu','Please save us, for Your sake, our God'],['b','הוֹשַׁע נָא, לְמַעַנְךָ בּוֹרְאֵנוּ','Hosha na, lema’ancha Bor’enu','Please save us, for Your sake, our Creator'],
 ['c','הוֹשַׁע נָא, לְמַעַנְךָ גּוֹאֲלֵנוּ','Hosha na, lema’ancha Go’alenu','Please save us, for Your sake, our Redeemer'],['d','הוֹשַׁע נָא, לְמַעַנְךָ דּוֹרְשֵׁנוּ','Hosha na, lema’ancha Dorshenu','Please save us, for Your sake, who seeks us']];

function simchatTorah(){const my=++run,gone=()=>my!==run;(async()=>{const o={kiss:0},W=S.who==='w',pal=W?'Noa':'Ezra';let q;
 const pause=ms=>wait(rewinding()?0:ms),
  next=async(t,fn)=>{$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=t;$('#panel').innerHTML='';cap('');fn&&fn();$('#clk').textContent=clock();$('#fade').style.opacity=0;await pause(250)},
  lit=async t=>{$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=t;$('#panel').innerHTML='';cap('')},
  light=()=>{$('#fade').style.opacity=0},
  oops=(ui,c,s)=>{helped('simt');ui.say(c,s||'',1)},
  /* one page of a siddur over the shul. I tap the line that is meant */
  page=async(c,sub,lines,ok,why,title,back)=>{const shut=lines.length,draw=l=>boxed(700,pageH(shut)+60,(back||`<svg x="-900" y="-700" width="2500" height="2500" viewBox="0 0 1000 1000">${pic(S.t>1100?'bimn':'bimf',0,0,1000,1000)}</svg><rect x="-3000" y="-3000" width="7000" height="7000" fill="#1b140c" opacity=".35"/>`)+pageS(30,lines.map(L=>[...L.slice(0,4),l===L[0],!l]),title),[0,0,700,pageH(shut)+60]);
   draw();for(;;){q=await pickOne(c,sub,[]);if(gone())return;if(q===ok)break;A.no();helped('simt');wrongCap();c=why[q]||why.x;sub=''}A.good(3);draw(q);return q},
  /* the men's ring at the bimah, and the women's side beside it */
  RG=[498,566,282,150],
  meB=()=>shabMe()+'_back';
 S.L=S.Ls=1;NO=0;

 /* ======== 1. Hoshanot, on one of the middle days ========
    Someone who has no lulav doesn't circle, and is asked to stand at the bimah and hold the Torah. The ark stays open. We go to the right (Sukkot 5:10).
    Tefillin on the middle days are in chol-hamoed.js. They come off before Hallel, so nobody has them on for Hoshanot (Sam, 1 January) */
 if(!W){await next(545,()=>boxed(1000,1000,floor5()+manS('m_stand',330,800,186)+manS('ez2',455,800,186),[190,570,400,270]));if(gone())return;
  await until('simt','One of the middle days of Sukkot, and we’ve said Hallel. Ezra has come without a lulav. “Shall I walk round with you?”','',[['join','“Come, walk beside me.”'],['hold','“We walk with a lulav. Would you hold the Torah for us?”']],'hold',{join:'Those who hold the four species walk round. Somebody without a lulav is asked to hold the Torah at the bimah.'});if(gone())return;
  {const st={ark:0,sef:0,lul:0,etr:0};
   await byHand({W:1000,H:1000,box:[150,40,700,930],say:'Ezra goes up to the bimah. I open the ark.',back:()=>floor5(0,st.ark)+(st.ark?ARK5.filter(a=>a[0]!=='r').map(a=>inArk(...a)).join(''):'')+manS('ez2',498,496,172)+(st.sef?seferS(498,436,98):'')+bim5(),
    front:()=>st.sef?'':manS('m_stand',330,800,186),
    things:()=>[!st.ark&&{k:'ark',x:440,y:45,w:120,h:170,name:'The ark',tap:ui=>{st.ark=1;A.cloth();ui.say('I take out one scroll, and bring it to Ezra.');ui.draw()}},
     st.ark&&!st.sef&&{k:'sef',x:430,y:100,w:80,h:112,art:inArk(...ARK5[0]),name:'The Torah scroll'},
     st.sef&&!st.lul&&{k:'lul',x:384,y:800,w:110,h:126,art:`<ellipse cx="436" cy="905" rx="46" ry="6" fill="#3a2417" opacity=".3"/><g transform="translate(420 904) rotate(12)">${pic('lv_b',-20,-118,40,118)}</g>`,name:'My lulav'},
     st.sef&&!st.etr&&{k:'etr',x:508,y:824,w:112,h:104,art:`<ellipse cx="560" cy="904" rx="22" ry="5" fill="#3a2417" opacity=".3"/>${pic('et_fine',542,842,36,63)}`,name:'My etrog'},
     st.sef&&{k:'me',x:270,y:620,w:120,h:180,art:manS('m_stand',330,800,186),name:'Me',still:1,dot:0,tap:()=>{}}],
    places:k=>k==='sef'?{ez:[410,310,180,180,'Ezra, at the bimah']}:k==='lul'||k==='etr'?{hand:[250,600,160,210,'My hands']}:{},
    drop:(k,p,ui)=>{if(k==='sef'){st.sef=1;A.cloth();ui.say('Ezra holds it. My lulav and etrog are on the pew.','The lulav goes in my right hand, and the etrog in my left.');return 1}st[k]=1;A.cloth();if(st.lul&&st.etr){A.good(2);ui.done('held')}return 1}})}if(gone())return;
  const pew=()=>manS('ez2',498,496,172)+seferS(498,436,98)+bim5()+ARK5.slice(1).map(a=>inArk(...a)).join('');
  await ring5(gone,{W:1000,H:1000,box:[150,150,700,700],ring:RG,n:7,me:0,turns:1,auto:1,step:Math.PI/2,back:()=>floor5(0,1)+pew(),fig:walker,say:'We walk once round the bimah, to the right.','sub':'I’m the one on the gold. I drag myself round, or tap the floor ahead.',wrong:['That’s to the left.','For Hoshanot we go the other way: anticlockwise.'],
   move:t=>{const i=Math.min(3,Math.floor(t/(Math.PI/2)));if(t>.1&&o.h!==i){o.h=i;cap('“'+HOSH[i][2]+'.”',HOSH[i][3]+'.');A.tone([330,392,440,523][i],.6,.07,0,'triangle');shulFit()}}});if(gone())return;
  /* Hoshana Rabbah: seven times round. Then the lulav is put down, and the willows are picked up (6:1, 6:3) */
  await lit(560);if(gone())return;light();let over=0;
  const N=['','Once','Twice','Three times','Four times','Five times','Six times','Seven times'],put1=()=>`<g transform="translate(470 905) rotate(64)">${pic('lv_b',-20,-118,40,118)}</g>${pic('et_fine',588,846,34,60)}`;
  await ring5(gone,{W:1000,H:1000,box:[150,150,700,790],ring:RG,n:8,me:0,turns:7,step:Math.PI,speed:.09,back:()=>floor5(0,1)+manS('ez2',498,496,172)+bim5()+ARK5.map(([k],i)=>seferS(450+i*48,478,92,k)).join(''),fig:walker,
   say:'Hoshana Rabbah, the seventh day. All the scrolls are on the bimah, and today we go round seven times.',sub:'When we’ve finished, I put my lulav down on the pew.',wrong:['The other way.','We go round anticlockwise.'],
   things:()=>over?put1():thingS('pew','My pew',380,850,250,110,'',[505,895]),
   on:(n,ui)=>{A.tone(392+n*30,.5,.06,0,'triangle');ui.say(N[n]+'.',n<7?'“Hosha na!”':'')},more:ui=>{if(!over)ui.say('Seven times round.','That was the last one. Now the pew, for my lulav.',1)},
   tap:(g,ui)=>{if(g!=='pew'||over)return;if(ui.turns<7)return ui.say(ui.turns?N[ui.turns]+', so far.':'We haven’t started yet.','On Hoshana Rabbah we go round seven times.',1);over=1;A.cloth();ui.draw();A.good(3);ui.done('seven')}});if(gone())return;
  {/* the willows: on a stand beside me, and then on the floor. No bracha, because it is a custom (6:3). Five times */
   const st={has:0,n:0},floorC=()=>`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#b9732f"/>${pic('bimf',-650,-1180,2200,2200)}`,stand=`<path d="M70 560V800M270 560V800" stroke="#5a3214" stroke-width="22" stroke-linecap="round"/><ellipse cx="170" cy="806" rx="140" ry="14" fill="#3a2417" opacity=".3"/><path d="M30 480H310L330 560H10z" fill="#b9732f" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/><path d="M10 560H330V584H10z" fill="#8f5522" stroke="#3a2417" stroke-width="4"/>`,
    leafs=()=>[...Array(st.n*5)].map((_,i)=>{const x=440+(i*67+i*i*13)%360,y=760+(i*47)%110;return`<path transform="translate(${x} ${y}) rotate(${(i*125)%180})" d="M0 0Q12 -26 0 -56Q-12 -26 0 0z" fill="${i%2?'#6f9a46':'#86ae55'}" stroke="#3d5a26" stroke-width="2"/>`}).join('');
   await next(590);if(gone())return;
   await byHand({W:900,H:900,box:[0,180,860,720],say:'My lulav is down. Now the willows: five branches, tied together.',sub:'I pick them up, and beat them on the floor.',back:()=>floorC()+stand+leafs(),
    things:()=>[{k:'sid',x:30,y:440,w:130,h:110,art:pic('o_siddur',38,446,104,100),name:'My siddur',still:1,tap:ui=>oops(ui,'There’s no bracha on the willows.','Beating them is a custom from the time of the prophets, and a custom like this has no bracha.')},
     st.has?{k:'wil',x:480,y:380,w:250,h:330,art:`<g transform="translate(610 700)">${willowS(34-st.n*4)}</g>`,name:'The willows',dot:0}:{k:'wil',x:170,y:400,w:170,h:150,art:`<g transform="translate(176 520) rotate(66) scale(.62)">${willowS(34)}</g>`,name:'The willows'}],
    places:()=>st.has?{floor:[430,720,420,170,'The floor']}:{me:[440,360,360,340,'In my hands']},
    drop:(k,p,ui)=>{if(!st.has){st.has=1;A.cloth();ui.say('Five times, on the ground.');return 1}
     st.n++;A.noise(2600,.16,.16,0,1);A.noise(500,.1,.2,.02,1);ui.say(['','Once.','Twice.','Three times.','Four times.','Five times.'][st.n]);
     /* down to the floor and up again */
     ui.busy=1;requestAnimationFrame(()=>{const e=$('#shul .hnd[data-g=wil] > g');if(e&&!rewinding())e.animate([{transform:'translate(610px,700px)'},{transform:'translate(600px,800px) rotate(58deg)',offset:.4},{transform:'translate(610px,700px)'}],{duration:330});setTimeout(()=>{ui.busy=0;if(st.n>=5){A.good(3);ui.wait(900).then(()=>ui.done('beat'))}},rewinding()?0:340)});return 0}});if(gone())return}}
 else{/* from the women's side. What I hold while they walk is up to me */
  const led=(x,home)=>floor5(0,1)+SIDE5()+ARK5.slice(home?0:1).map(a=>inArk(...a)).join('')+manS('ez2',498,496,172)+(home?'':seferS(498,436,98))+bim5()+x,men=(t=0)=>[...Array(7)].map((_,i)=>{const a=Math.PI/2-t+i*2*Math.PI/7,s=Math.sin(a),c=Math.cos(a),ph=c>.45?'b':s>0||(c<-.6&&s>-.3)?'r':'l';return[s,`<g transform="translate(${RG[0]+RG[2]*c} ${RG[1]+RG[3]*s}) scale(${1+.14*s})">${walker(i,ph)}</g>`]}).sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join('');
  const women=()=>WOM5().map(([n,x,y,h],i)=>manS(n,x,y,h)+(i===5?`<g transform="translate(${x+44} ${y-62}) rotate(8)">${pic('lv_b',-12,-74,25,74)}</g>`:'')).join('');
  await next(545);if(gone())return;
  o.held=await byHand({W:1000,H:1000,box:[-480,210,790,790],say:'One of the middle days of Sukkot, and we’ve said Hallel. The men with a lulav are about to walk round the Torah.',sub:'What do I hold while they go?',back:()=>led(men())+MECH5()+women()+manS(meB(),-225,850,205),
   things:()=>[{k:'lul',x:-390,y:856,w:130,h:130,art:`<g transform="translate(-380 962) rotate(66)">${pic('lv_b',-20,-118,40,118)}</g>${pic('et_fine',-345,880,32,56)}`,name:'My lulav and etrog',tap:ui=>{A.cloth();ui.done('lul')}},{k:'sid',x:-170,y:856,w:130,h:130,art:pic('o_siddur',-148,872,88,84),name:'My siddur',tap:ui=>{A.page();ui.done('sid')}}]});if(gone())return;
  /* the chazan calls a line, and I answer with the same one. The men go a quarter of the way with each */
  let t0=0;const hold=()=>o.held==='lul'?`<g transform="translate(620 494) rotate(14)">${pic('lv_b',-24,-150,48,150)}</g>${pic('et_fine',640,424,42,74)}`:'',
   draw=(t,i,home)=>boxed(700,1125,`<g transform="translate(110 -140) scale(.62)">${led(men(t),home)}${MECH5()}</g><rect x="-3000" y="446" width="7000" height="3000" fill="#8f5522"/>${pageS(462,HOSH.map((L,j)=>[...L,j<i,1]))}${hold()}`,[0,0,700,1170]);
  for(let i=0;i<4;i++){draw(t0,i);q=await pickOne(i?'':'The chazan calls each line, and we answer.',i?'':'He calls: “Hosha na, lema’ancha Eloheinu.”',[]);if(gone())return;
   if(q!==HOSH[i][0]){A.no();helped('simt');wrongCap();draw(t0,i);cap('He’s calling the '+['first','second','third','last'][i]+' line.');i--;await pause(900);if(gone())return;continue}
   A.tone([330,392,440,523][i],.6,.08,0,'triangle');for(let k=1;k<=12&&!rewinding();k++){draw(t0+k*Math.PI/24,i+1);await wait(45);if(gone())return}t0+=Math.PI/2}
  A.good(3);draw(t0,4,1);cap('They’re back where they began, and the Torah goes back to the ark.');shulFit();await pause(2200);if(gone())return}

 /* ======== 2. Shemini Atzeret: the sukkah ========
    Outside Israel we eat in the sukkah, and without Leishev (6:5). Kiddush has Shehecheyanu (7:1, Festivals 2:5). kiddushAt() is in rosh-hashanah.js, meal() in meal.js.
    Rachel isn't in shul on Hoshana Rabbah (Sam), and the table is laid at home */
 const SK={spot:'lawn',walls:'three',mat:'wood',thick:5,sech:new Set(['palm']),deco:new Set(['chain','fruit'])},TRAY={cloth:['The white cloth',0],chal:['The challot',0],wine:['The wine and the cup',0]};
 {const laid=new Set,yardN=()=>yardArt(SK,{night:1}),tb=()=>laid.size?`<g transform="translate(758 1262) scale(1.06) translate(-229 -487)"><path d="M128 372V442M336 372V446" stroke="#5a3418" stroke-width="10" stroke-linecap="round"/>${laid.has('cloth')?'<path d="M118 352L346 348L362 366V402Q300 412 236 405Q160 413 104 404V368Z" fill="#f4ead2" stroke="#6b4a2a" stroke-width="2.5" stroke-linejoin="round"/>':'<path d="M118 352L346 348L362 366L104 370Z" fill="#a5713f" stroke="#3a2417" stroke-width="3"/>'}${laid.has('chal')?pic('ml_cov',160,330,54,33):''}${laid.has('wine')?pic('sh_wine',252,303,16,58)+pic('sh_kcup',284,331,30,30):''}</g>`:'';
  const ART={cloth:'<ellipse cx="0" cy="44" rx="80" ry="12" fill="#14260f" opacity=".4"/><path d="M-74 -26H60Q78 -24 76 -8V38H-62Q-80 36 -76 18z" fill="#fbf6e8" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/><path d="M-74 -6H74M-74 16H74" stroke="#9fb4cf" stroke-width="5"/>',chal:pic('ml_cov',-63,-30,126,77),wine:pic('sh_wine',-44,-82,38,140)+pic('sh_kcup',4,-19,77,77)},AT={cloth:[300,1500],chal:[640,1510],wine:[980,1500]};
  await next(1090);if(gone())return;
  await byHand({W:1370,H:2064,box:[130,760,1000,860],say:(W?'Hoshana Rabbah is over. ':'')+'Tonight is Shemini Atzeret. I carry supper out.',sub:'Outside Israel we still eat in the sukkah tonight.',back:()=>yardN()+(laid.size?'':`<g transform="translate(758 1262) scale(1.06) translate(-229 -487)"><path d="M128 372V442M336 372V446" stroke="#5a3418" stroke-width="10" stroke-linecap="round"/><path d="M118 352L346 348L362 366L104 370Z" fill="#a5713f" stroke="#3a2417" stroke-width="3"/></g>`)+tb()/* the garden table it all stands on, by the back door */+`<ellipse cx="634" cy="1700" rx="500" ry="26" fill="#0a140a" opacity=".5"/><path d="M206 1580V1694M1062 1580V1694M300 1580V1664M968 1580V1664" stroke="#5a3418" stroke-width="22" stroke-linecap="round"/><path d="M186 1522H1082L1112 1572H156z" fill="#a5713f" stroke="#3a2417" stroke-width="5" stroke-linejoin="round"/><path d="M156 1572H1112V1590H156z" fill="#7d4f28" stroke="#3a2417" stroke-width="5" stroke-linejoin="round"/>`,
   things:()=>Object.keys(TRAY).filter(k=>!laid.has(k)).map(k=>{const[x,y]=AT[k];return{k,x:x-100,y:y-124,w:200,h:190,art:`<g transform="translate(${x} ${y-8})">${ART[k]}</g>`,name:TRAY[k][0]}}),
   places:()=>({suk:[560,840,420,420,'The table in the sukkah'],house:[0,700,290,420,'The table in the house']}),
   drop:(k,p,ui)=>{if(p==='house'){oops(ui,'Not at the table in the house.','Outside Israel we eat in the sukkah on Shemini Atzeret too.');return 0}
    if(!laid.has('cloth')&&k!=='cloth'){oops(ui,'The cloth goes on first.');return 0}laid.add(k);A.cloth();ui.say(laid.size<3?['','The cloth is on.','Nearly laid.'][laid.size]:'The table is laid.');if(laid.size===3){A.good(3);ui.wait(1100).then(()=>ui.done('laid'))}return 1}});if(gone())return}
 await seatTable('shm',sukInside(SK),W?'noa2':'ez2');if(gone())return;
 kidWords('shmkid','shmini',[['And Shehecheyanu, for reaching this time.',SHH]]);
 await next(1170,()=>kidTable({at:'shm'},0));if(gone())return;
 await kiddushAt({at:'shm',id:'shmkid',k:'simt',c:'Kiddush comes first. I fill the cup.'},gone);if(gone())return;
 {/* the card with Leishev has hung on the wall of the sukkah all week */
  const card='<path d="M610 560V596M750 560V596" stroke="#6b4320" stroke-width="4"/><g transform="rotate(-2 680 660)"><rect x="560" y="592" width="244" height="130" rx="8" fill="#fbf3dc" stroke="#3a2417" stroke-width="4"/><text x="682" y="644" text-anchor="middle" direction="rtl" font-size="42" fill="#2f4a78" font-family="\'Frank Ruhl Libre\',serif">לֵישֵׁב בַּסֻּכָּה</text><text x="682" y="678" text-anchor="middle" font-size="22" fill="#3a2a18" font-family="Lexend,sans-serif">Leishev basukkah</text><text x="682" y="706" text-anchor="middle" font-size="18" fill="#6b5a3c" font-family="Lexend,sans-serif">The seven days of Sukkot</text></g>';
  const[Wt,Ht]=META.seat_shm,tbl=()=>{boxed(Wt,Ht,pic('seat_shm',0,0,Wt,Ht)+thingS('card','The card with Leishev',556,586,252,146,card,[682,740])+mThing('bread','ml_cov','The challot',450,1125,235),[90,480,760,690])};tbl();
  await tapFor('simt','Tonight is the eighth day. I’m ready to eat.','The card for Leishev has hung there all week.',['bread'],{card:'Sukkot was seven days. Tonight we eat in the sukkah, and don’t say Leishev.'});if(gone())return}
 {const r=await meal({at:'shm',bread:'challot',food:['soup','chick'],day:['yt'],yt:'shmini',men:W?0:1,teach:1,k:'simt'});if(gone()||!r||r.left)return}
 /* the morning: what I take with me from the table by the door */
 await next(520);if(gone())return;
 {const has=new Set,T={lul:['My lulav and etrog',670,`<g transform="translate(644 592) rotate(52)">${pic('lv_b',-24,-140,48,140)}</g>${pic('et_fine',740,520,42,74)}`],sid:['My siddur',850,nearAt(4.2,'o_siddur',850,596)],hat:W?['My jersey',985,'<path d="M935 540l30 -28h44l30 28l-12 22l-14 -8v42h-52v-42l-14 8z" fill="#8f6a9c" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/>']:['My kippah',985,nearAt(4.2,'o_kippah',985,594)]};
  await byHand({W:1200,H:800,box:[570,70,620,720],say:'Shemini Atzeret, in the morning. What do I take to shul?',sub:'I carry it to the door.',back:()=>roomPic('living','')+'<path d="M610 610V760M1030 610V760" stroke="#6b4320" stroke-width="20" stroke-linecap="round"/><path d="M580 590H1060V620H580z" fill="#a5713f" stroke="#3a2417" stroke-width="4"/>',
   things:()=>Object.entries(T).filter(([k])=>!has.has(k)).map(([k,[name,x,art]])=>({k,x:x-80,y:470,w:160,h:130,art:`<ellipse cx="${x}" cy="596" rx="60" ry="7" fill="#3a2417" opacity=".3"/>`+`<g data-cm="4.2">${art}</g>`,name})),places:()=>({door:[1030,150,150,400,'The front door']}),
   drop:(k,p,ui)=>{if(k==='lul'){oops(ui,'The lulav stays at home today.','It’s for the days of Sukkot, and they’re over.');return 0}has.add(k);A.cloth();ui.say('');if(has.size===2){A.door();ui.done('out')}return 1}});if(gone())return}
 await next(660,()=>shulView(0,'yt'));if(gone())return;
 await yizkor('simt',next,gone,()=>shulStand('yt'));if(gone())return;
 /* Musaf: the new line (7:4) */
 {const L=[['met','מְחַיֵּה מֵתִים אַתָּה, רַב לְהוֹשִׁיעַ','Mechayeh metim atah, rav lehoshia','You give life to the dead; You save'],['rain','מַשִּׁיב הָרוּחַ וּמוֹרִיד הַגֶּשֶׁם','Mashiv haruach umorid hageshem','You make the wind blow and the rain fall'],['chai','מְכַלְכֵּל חַיִּים בְּחֶסֶד','Mechalkel chayim bechesed','You feed the living with kindness']];
  await next(700);if(gone())return;
  await page('At Musaf we begin asking for rain. One line on this page is new.','I find it, and add it to my Amidah.',L,'rain',{met:'That line says Hashem gives life to the dead. I say it all year.',chai:'That line says Hashem feeds the living. I say it all year.'},'The second bracha of the Amidah');if(gone())return;
  cap('“Mashiv haruach umorid hageshem.” I’ll say it in every Amidah from now until Pesach.');A.noise(3200,2.4,.06,0,.7);$('#shul svg').insertAdjacentHTML('beforeend',`<g stroke="#cfe4f5" stroke-width="4" stroke-linecap="round" opacity=".8" pointer-events="none">${[...Array(60)].map((_,i)=>`<path d="M${(i*97)%900-100} ${(i*211)%760-120}l-10 44"><animateTransform attributeName="transform" type="translate" values="0 -160;-40 160" dur="${.5+i%5*.08}s" repeatCount="indefinite"/></path>`).join('')}</g>`);shulFit();await pause(3600);if(gone())return}

 /* the pews go to the wall, so that there's a floor to dance on (Sam: "clear the pews"). I push two, and the others push two. The bimah stays where it is */
 await next(1172);if(gone())return;
 {const at=W?{a:[-240,455],b:[-225,690],c:[-500,455],d:[-545,690]}:{a:[275,455],b:[262,690],c:[722,455],d:[740,690]},to=W?[[-400,262],[-140,262],[-412,292],[-132,292]]:[[268,262],[728,262],[266,292],[732,292]],gone5=[],HELP=W?{c:['noa2',-610,470,152],d:['fw2',-690,700,182]}:{c:['ez2',835,470,152],d:['fm3',880,700,182]},me=()=>gone5.length<4?manS(meB(),W?(gone5.includes('b')?-90:-70):415,W?700:706,184):'';
  await byHand({W:1000,H:1000,box:W?[-740,170,760,640]:[110,170,830,640],say:'Simchat Torah night. First we clear the floor: the pews go to the wall.',sub:'I push one, and the others push theirs.',
   back:()=>floor5(1)+SIDE5(1)+(W?'':MECH5(1))+gone5.map((k,i)=>pewS(...to[i],1)).join('')+Object.keys(HELP).filter(k=>!gone5.includes(k)).map(k=>pewS(...at[k],1)+manS(...HELP[k],W?0:1)).join(''),
   front:()=>me()+(W?MECH5(1):''),things:()=>['a','b'].filter(k=>!gone5.includes(k)).map(k=>{const[x,y]=at[k],w=pewW(y);return{k,x:x-w/2,y:y-82,w,h:96,art:pewS(x,y,1),name:'A pew',dot:[x-30,y-34]}}),places:()=>({wall:[W?-560:160,190,W?600:690,120,'The wall']}),
   drop:(k,p,ui)=>{gone5.push(k);const z=k==='a'?'c':'d';if(!gone5.includes(z))gone5.push(z);A.noise(240,.5,.16,0,.8);A.noise(180,.4,.12,.35,.8);if(gone5.length<4)ui.say('');else ui.say('Now there’s room to dance, all round the bimah.');if(gone5.length>3){A.good(2);ui.wait(1900).then(()=>ui.done('clear'))}return 1}});if(gone())return}

 /* ======== 3. Simchat Torah night. All the scrolls are taken out (7:7). Our shul has three ======== */
 await next(1180);if(gone())return;
 {const st={open:0},out={},MEN=W?{a:['fm0',392,'A man by the steps'],b:['fm3',500,'A man by the steps'],c:['fm2',608,'A man by the steps']}:{a:['fm1',395,'An older man by the steps'],b:['ez2',500,'Ezra'],c:[meB(),640,'Me']},free=()=>Object.keys(MEN).filter(k=>!Object.values(out).includes(k));
  const man=k=>{const[n,x]=MEN[k],c=Object.keys(out).find(z=>out[z]===k),y=k==='c'&&!W?486:412,H=k==='c'&&!W?192:172;return manS(n,x,y,H)+(c?k==='c'&&!W?seferS(x+34,y-66,120,c,8):seferS(x-16,y-58,108,c,-8):'')};
  await byHand({W:1000,H:1000,box:W?[340,60,320,400]:[335,60,395,440],say:'Tonight every scroll comes out.',sub:'I open the ark.',back:()=>floor5(1,st.open)+Object.keys(MEN).map(man).join(''),
   things:()=>st.open?ARK5.filter(a=>!out[a[0]]).map(([c,x])=>({k:c,x:x-23,y:96,w:45,h:124,art:inArk(c,x),name:{r:'The red scroll',b:'The blue scroll',g:'The green scroll'}[c]})):[{k:'ark',x:440,y:45,w:120,h:170,name:'The ark',tap:ui=>{st.open=1;A.cloth();ui.say('There are three.',W?'I watch each one go into somebody’s arms.':'I hand them out, and one is for me.');ui.draw()}}],
   places:k=>{const f=free();if(W)return{[f[0]]:[MEN[f[0]][1]-54,235,108,185,MEN[f[0]][2]]};const P={};f.forEach(z=>{if(z!=='c')P[z]=[MEN[z][1]-54,235,108,185,MEN[z][2]];else{P.cR=[650,300,110,130,'My right shoulder'];P.cL=[556,300,76,130,'My left shoulder']}});return P},
   drop:(k,p,ui)=>{if(p==='cL'){oops(ui,'A Torah rests on the right shoulder.','I hold it upright, with both arms round it.');return 0}out[k]=p==='cR'?'c':p;A.tone(392+Object.keys(out).length*130,.7,.07,0,'triangle');const n=Object.keys(out).length;ui.say(p==='cR'?'Upright, against my right shoulder, with both arms round it.':['','One is out, and everybody stands.','',''][n]);if(n===3){o.col=Object.keys(out).find(z=>out[z]==='c');A.good(4);ui.wait(1500).then(()=>ui.done(o.col||'r'))}return 1}}).then(v=>o.col=v);if(gone())return}

 /* seven times round. In a ring of twelve three have a scroll, and the rest dance. Round the walls people clap: about forty men, as on any Yom Tov */
 const NH=['','One hakafah','Two hakafot','Three hakafot','Four hakafot','Five hakafot','Six hakafot','Seven hakafot'],NT=[0,262,294,330,349,392,440,523],col=o.col||'r',rest=['r','b','g'].filter(c=>c!==col);
 /* Painter's shul, full: women on the left of the mechitza and men on the right. I find my circle, and step in */
 A.hora();await next(1188);if(gone())return;
 await byHand({W:1536,H:1024,full:1,box:W?[110,0,770,1024]:[740,0,770,1024],say:'The singing starts, and the circles open.',sub:'',back:()=>pic('shul_simt',0,0,1536,1024),things:()=>[
   {k:'in',x:W?335:955,y:W?710:700,w:330,h:260,name:'The circle',tap:ui=>{A.step();A.good(1);ui.done(1)}}]});if(gone())return;
 if(!W){let ari=0,kid=0,flags=0;
  const boy=ph=>kid===2?manS('adon4',ph==='l'?-58:58,6,122,ph==='l'?0:1):'',figs=(i,ph)=>i===0?(o.gave?boy(ph)+figW(ph==='b'?'m_shab_back':'m_shab',0,0,176,ph==='l'):holder(0,col,ph)+boy(ph)):i===4?holder(2,rest[0],ph):i===8?holder(1,rest[1],ph):i===1&&o.gave?(ph==='b'?figW('bm0',0,0,170,0)+seferS(20,-62,116,col,6):figW('ari_sh',0,0,170,ph==='l')+seferS(ph==='l'?16:-16,-58,112,col,ph==='l'?6:-6)):dancer5(i,ph);
  const swap=()=>{$$('#ring1 > .wk').forEach(e=>{if(e.i5===0||e.i5===1)e.querySelectorAll(':scope > [data-f]').forEach(f=>f.innerHTML=figs(e.i5,f.dataset.f))})};
  A.hora();await next(1190);if(gone())return;
  await ring5(gone,{W:1000,H:1000,box:[95,170,810,760],home:[95,170,810,760],away:[-700,170,810,760],ring:RG,n:12,me:0,turns:7,auto:1,step:Math.PI,speed:.07,hop:1,back:()=>floor5(1,1)+SIDE5(1)+walls5(),other:{ring:[-335,640,255,135],n:8,fig:(i,ph)=>{const b=ph==='b';return figW(b?['bw0','bw1','gw3','bw2'][i%4]:['fw0','fw1','fw2','fw3'][i%4],0,0,176)}},between:()=>MECH5(1),front:rows5,fig:figs,say:'The men close in, and we dance round the bimah, seven times.',sub:'I drag myself round, or tap the floor ahead.',wrong:['The other way.','The hakafot go anticlockwise.'],
   things:()=>(ari===1?thingS('ari','Ari',126,560,130,190,manS('ari_sh',190,742,182),[190,560]):'')+(kid===1?thingS('kid','A little boy',536,706,100,140,manS('adon4',586,844,128,1),[586,706]):kid===3?manS('adon4',586,844,128,1):'')+(flags?[[150,690],[868,690],[190,345],[800,345]].map(([x,y],i)=>flagS(x+(x<500?24:-24),y-(y>500?52:40),y>500?.55:.4)).join(''):'')+(flags<1&&ari>1?thingS('flags','A box of paper flags',434,770,130,110,`<g transform="translate(374 0)"><ellipse cx="124" cy="872" rx="62" ry="9" fill="#3a2417" opacity=".3"/>${[-26,0,26].map((d,i)=>flagS(118+d,842,.5+i*.06)).join('')}<path d="M72 820H176L168 872H80z" fill="#c5503f" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/></g>`,[498,800]):''),
   on:(n,ui)=>{A.tone(NT[n],.7,.1);if(n===3||n===5)A.hora();if(n===2)ari=1;if(n===4)kid=1;if(kid===2&&!o.gave){kid=3;swap()}ui.draw();ui.say(NH[n]+(n<7?'.':'.'),n===2?'Ari is clapping by the wall. He hasn’t held one yet.':n===4&&!o.gave?'A little boy is stretching up towards my scroll.':n===4?'A little boy comes to the edge of the circle.':'')},
   tap:(g,ui)=>{ui.ease();if(g==='ari'){ari=2;o.gave=1;A.good(4);swap();ui.draw();ui.say('I put it on his right shoulder, and he comes into the circle beside me.','There’s a box of flags for the children by the pews.')}
    else if(g==='kid'){kid=2;A.good(2);swap();ui.say(o.gave?'I give him my hand, and he dances with us.':'I bend down. He touches the velvet and kisses his fingers.');ui.draw()}
    else if(g==='flags'){flags=1;A.cloth();ui.draw();ui.say('Now all the children have one.')}}});if(gone())return}
 else{/* the women's side, on the left of the mechitza. The women dance too, without a scroll (Sam) */
  const RW=[-335,640,255,135],wf=(i,ph)=>{const b=ph==='b',n=i===0?(b?meB():shabMe()):i===1?(b?'gw0':'noa2'):i===8?(b?'bw2':'leah_sh'):b?['bw0','bw1','gw3','bw3'][i%4]:['fw0','fw1','fw2','fw3'][i%4];return figW(n,0,0,176,i===1&&!b?1:0)},
   mf=(i,ph)=>i===0?holder(2,'r',ph):i===3?holder(1,'b',ph):i===6?holder(3,'g',ph):dancer5(i,ph);let joined=0,tali=0,near='',kiss=0,flags=0;
  const clapW=()=>[['fw1',-500,300,126,0],['fw3',-410,306,128,0],['fw0',-250,300,126,1],['fw2',-160,306,128,1],['fw3',-655,560,150,0]].map(([n,x,y,h,f],i)=>`<g class="bob5" style="animation-delay:${-(i*137%600)}ms">${manS(n,x,y,h,f)}</g>`).join('')+kidS(2,-590,420,92)+kidS(4,-330,318,82),
   rowW=()=>[['bw1',-640],['gw2',-545],['bw3',-250],['gw1',-150],['bw0',-50]].map(([n,x],i)=>`<g class="bob5" style="animation-delay:${-(i*211%600)}ms">${manS(n,x,900,186)}</g>`).join(''),
   tal=()=>tali<2?thingS('tali','Tali, with her paper flag',-490,740,160,150,kidS(0,-420,886,118)+flagS(-378,832,.55),tali===1?[-420,752]:0):kidS(0,-36,545,112)+flagS(-64,488,.6);
  A.hora();await next(1190);if(gone())return;
  await ring5(gone,{W:1000,H:1000,box:[95,210,720,690],home:[-660,210,720,690],away:[95,210,720,690],ring:RW,n:9,me:0,turns:7,auto:1,step:Math.PI,speed:.07,hop:1,either:1,faces:1,back:()=>floor5(1,1)+walls5()+SIDE5(1)+clapW(),other:{ring:RG,n:9,fig:mf},between:()=>rows5()+MECH5(1),front:rowW,fig:wf,say:'Noa holds out her hands. “Come!”',sub:'I drag myself round the circle, or tap the floor ahead.',
   things:()=>tal()+(near?thingS('sef','The Torah scroll',-72,420,128,180,seferS(-6,590,150,near),[-6,500]):''),
   on:(n,ui)=>{A.tone(NT[n],.7,.09);if(n===3||n===5)A.hora();near=n===1||n===5?'r':n===3?'b':'';if(n===2)tali=1;ui.draw();ui.say(NH[n]+'.',n===2&&tali===1?'Tali pulls at my sleeve. “I can’t see!”':near?'A man holds his scroll close to the mechitza.':n===7?'':'')},
   tap:(g,ui)=>{ui.ease();if(g==='sef'){near='';kiss++;A.good(2);ui.say('I touch the velvet and kiss my fingers.');ui.draw()}else if(g==='tali'){if(tali!==1)return ui.say('Tali waves her flag.');tali=2;A.good(4);ui.say('I lift her up to see over the mechitza, and hold on to her.');ui.draw()}},
   move:()=>{}}).then(()=>{o.kiss=kiss;o.tali=tali});if(gone())return}

 /* ======== 4. Simchat Torah morning. Everyone is called up, then the children together, then the last words and at once the first ones (7:5, 7:6) ======== */
 if(!W){await next(630,()=>boxed(1000,1000,floor5()+manS('fm0',455,496,168)+manS('fm3',560,496,168,1)+bim5()+`<g transform="translate(498 478)">${pic('scr_l',-58,-44,14,62)}${pic('scr_m',-46,-32,92,38)}${pic('scr_r',44,-44,14,62)}</g>`+manS('m_shab_back',500,770,190)+rows5()+thingS('bim','The bimah',400,400,200,180),[150,250,700,680]));if(gone())return;
  q=await pickOne('In the morning we dance seven times round again. Then the Torah is read, and today every man is called up. “Daniel!”','',[]);if(gone())return;A.step();
  await next(631);if(gone())return;cap('');view('bimah',600,'');await sayIt('ali8');if(gone())return;
  {/* I follow the reader's place along the lines */
   let n=0;const LN=[[795,215],[700,330],[600,440]];for(;n<3;n++){view('bimah',600,`<g transform="translate(${(n?LN[n-1]:LN[0])[0]} ${(n?LN[n-1]:LN[0])[1]})">${pic('yad',-7,-3,...META.yad)}</g>`+(n?'':'')+TP('ln',LN[n][0]-75,LN[n][1]-55,150,110,'The next line'));Z=[640,350,620];shulFit();
    q=await pickOne(n?'':'The reader reads my few lines, and I follow along with the yad.','',[]);if(gone())return;A.tone([262,294,330][n],.8,.06,0,'triangle')}}
  cap('');view('bimah',600,'');await sayIt('alj8');if(gone())return}
 {/* Kol Hane'arim: boys and girls (Sam), under one big tallit with tzitzit at its corners. Painter's picture of it (kht) is what I see when they answer */
const KD=[['k0',1,190,872,128],['k1',3,812,872,128],['k2',0,300,894,128],['k3',5,700,894,120],['k4',4,108,800,120],['k5',2,892,800,118]],IN={},SL=[[408,722],[592,724],[464,752],[540,756],[372,764],[628,766]];
  const kidA=(a,x,y)=>kidS(a[1],x,y,a[4]),
   tal5=lv=>{const y=640-96*lv,L=[300,y],R=[700,536],B=[640,486],C=[360,y-50>486?y-50:486];return`<path d="M${L[0]} ${L[1]}Q500 ${(L[1]+R[1])/2+44} ${R[0]} ${R[1]}L${B[0]} ${B[1]}Q500 ${(C[1]+B[1])/2+22} ${C[0]} ${C[1]}z" fill="#fbf7ea" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/>${[14,26].map(d=>`<path d="M${L[0]+d} ${L[1]-d*.7}L${C[0]+d} ${C[1]}M${R[0]-d} ${R[1]-d*.7}L${B[0]-d} ${B[1]}" stroke="#2b2b5a" stroke-width="7"/>`).join('')}${[L,R].map(([a,b])=>`<path d="M${a} ${b}v16m-6 0l-3 40m6 -40v44m5 -44l4 40m3 -40l6 36" stroke="#f4ecd6" stroke-width="4" fill="none"/><path d="M${a} ${b+2}v16" stroke="#b9a877" stroke-width="7"/>`).join('')}`},
   back5=()=>floor5()+manS('fm0',340,690,186)+manS('ez2',664,690,186,1),front5=()=>manS('fm1',738,800,206,1)+(W?manS('fm3',262,800,206):'');
  await next(660);if(gone())return;
  await byHand({W:1000,H:1000,box:[60,330,880,640],say:'Now all the small children are called up together.',sub:W?'I send them through from the women’s side, and the men hold up a tallit.':'They stand under one big tallit, and I bring them to it.',back:()=>back5()+Object.entries(IN).sort((a,b)=>SL[a[1]][1]-SL[b[1]][1]).map(([k,i])=>kidA(KD.find(a=>a[0]===k),...SL[i])).join('')+tal5(1)+front5()+(W?'':manS('m_shab',262,800,208)),
   things:()=>KD.filter(a=>IN[a[0]]==null).map(a=>({k:a[0],x:a[2]-50,y:a[3]-a[4]-8,w:100,h:a[4]+16,art:kidA(a,a[2],a[3]),name:a[1]%2?'A little boy':a[1]?'A little girl':'Tali'})),places:()=>({tal:[330,560,340,220,'Under the tallit']}),
   drop:(k,p,ui)=>{const n=Object.keys(IN).length;IN[k]=n;A.step();if(n===5){A.good(3);ui.say('All of them.');ui.wait(900).then(()=>ui.done('in'))}else ui.say('');return 1}});if(gone())return;
  KD.forEach((a,i)=>IN[a[0]]??=i);const all=lv=>back5()+KD.map((a,i)=>[a,SL[IN[a[0]]]]).sort((a,b)=>a[1][1]-b[1][1]).map(([a,p])=>kidA(a,...p)).join('')+`<g id="tal">${tal5(lv)}</g>`+front5()+(W?'':manS('m_shab',262,800,208));
  const amen5=()=>boxed(1000,1000,`<g transform="translate(-745 -780) scale(2.5)">${floor5()}</g>`+pic('kht',-20,140,1040,703.4),[-20,110,1040,770]);
  if(!W){/* my corner. I hold it up until they have finished the bracha */
   await kept(()=>new Promise(f=>{let lv=0,dn=0,fin=0,up=0;boxed(1000,1000,all(0)+thingS('cor','My corner of the tallit',210,560,180,150,'',0)+'<g id="cd" pointer-events="none"></g>',[130,380,740,500]);cap('One corner is mine. I hold it up until they’ve finished the bracha.','I press on my corner, and keep my finger there.');$('#panel').innerHTML='';document.body.className='pan sh';shulFit();
     const e=$('#shul [data-g=cor]'),dot=()=>put('cd',dn?'':`<circle cx="300" cy="${640-96*lv}" r="10" fill="#fff" stroke="#ffffff66" stroke-width="9"/>`),down=v=>{v.preventDefault();if(fin||dn)return;dn=1;A.cloth();cap('“Baruch atah Hashem…”','They say it after him, word by word.');shulFit();dot();try{e.setPointerCapture(v.pointerId)}catch(x){}},lift=()=>{if(!dn)return;dn=0;dot();if(fin)return;up=0;A.no();helped('simt');cap('My corner is drooping on somebody’s head.','I hold it up until they’ve finished.');shulFit()};
     e.style.touchAction='none';e.onpointerdown=down;e.onpointerup=e.onpointercancel=lift;e.onkeydown=v=>{if(v.key===' '||v.key==='Enter')down(v)};e.onkeyup=lift;e.oncontextmenu=v=>v.preventDefault();dot();
     const tm=setInterval(()=>{if(gone()||!$('#tal'))return clearInterval(tm);const was=lv;lv=Math.max(0,Math.min(1,lv+(dn?.08:-.08)));if(lv!==was){put('tal',tal5(lv));if(!dn)dot()}if(dn&&lv>=1&&++up>=60&&!fin){fin=1;clearInterval(tm);amen5();A.good(4);cap('“Amen!” This is Kol Hane’arim: all the young ones.');shulFit();setTimeout(()=>!gone()&&f('held'),rewinding()?0:2600)}},40)}));if(gone())return}
  else{boxed(1000,1000,all(1)+thingS('boy','A little boy who is waving',548,630,90,140,'',[592,612]),[130,380,740,500]);await tapFor('simt','They say the bracha after him, word by word. One little boy finds me through the mechitza, and waves.','I wave back.',['boy']);if(gone())return;
   amen5();A.good(4);cap('“Amen!” This is Kol Hane’arim: all the young ones.');shulFit();await pause(2600);if(gone())return}}

 /* the end, and the beginning */
 const cloth5='<rect x="-3000" y="-3000" width="7000" height="7000" fill="#b9793f"/><path d="M20 60H880V860H20z" fill="#274a86" stroke="#1b2a4a" stroke-width="5"/><path d="M20 836H880V872H20z" fill="#e2b857" stroke="#8a6a24" stroke-width="3"/><path d="'+[...Array(44)].map((_,i)=>`M${30+i*20} 838v32`).join('')+'" stroke="#8a6a24" stroke-width="3"/>',
  /* an open scroll in the middle of the cloth. p: 1 is the end of the Torah, with everything rolled up on the right, and 0 is the beginning */
  scroll5=(y,p,w=430,lab)=>{const z=1.1,rl=(s,t)=>{const k=.55+.75*t;return[77*z*k,s]},[wl]=rl('l',1-p),[wr]=rl('r',p),x0=450-w/2;return`<ellipse cx="450" cy="${y+440}" rx="${w*.62}" ry="18" fill="#0f1c38" opacity=".4"/><svg x="${x0}" y="${y+96}" width="${w}" height="262" viewBox="${((1-p)*1440).toFixed(0)} 0 ${w} 262" preserveAspectRatio="none">${[...Array(7)].map((_,i)=>pic('scr_m',i*288-1,0,290,262,'preserveAspectRatio="none"')).join('')}</svg>${pic('scr_l',x0-wl+14,y,wl,470,'preserveAspectRatio="none"')}${pic('scr_r',x0+w-14,y,wr,470,'preserveAspectRatio="none"')}`};
 await next(720);if(gone())return;
 {const back=()=>cloth5+scroll5(90,1);
  await byHand({W:900,H:900,box:[30,80,840,800],say:'“…before the eyes of all Israel.” Those are the last words of Devarim, and everyone calls: “Chazak, chazak, venitchazek!”',sub:'What happens now?',back,
   things:()=>[{k:'cov',x:60,y:620,w:250,h:190,art:`<ellipse cx="186" cy="800" rx="120" ry="12" fill="#0f1c38" opacity=".4"/><path d="M84 640Q180 622 288 640L300 786Q186 806 72 786z" fill="#8e1f33" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/><path d="M82 662Q186 646 290 662M76 764Q186 784 298 764" stroke="#e2b857" stroke-width="9" fill="none"/>`,name:'The velvet cover',still:1,tap:ui=>oops(ui,'We don’t cover it and go home.','When the Torah is finished we begin again at once, from a second scroll.')},
    {k:'two',x:400,y:620,w:450,h:190,art:`<ellipse cx="630" cy="800" rx="215" ry="13" fill="#0f1c38" opacity=".4"/><g transform="translate(424 714) rotate(90)">${pic('sef_b',-78,-424,155,424)}</g>`,name:'The second Torah scroll',still:1,tap:ui=>{A.cloth();A.good(3);ui.done('two')}}]});if(gone())return;
  boxed(700,900,`<g transform="translate(-100 0)">${cloth5+scroll5(30,0)}</g><g transform="translate(0 30)">${pageS(470,[['b','בְּרֵאשִׁית בָּרָא אֱלֹהִים','Bereshit bara Elohim','In the beginning God created'],['c','אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ','et hashamayim ve’et ha’aretz','the heavens and the earth.']],'Bereshit 1:1')}</g>`+TP('pg',560,560,120,120,'The page'),[0,20,700,890]);A.page();
  await pickOne('We don’t wait a week. The second scroll is opened, at its very first words.','',[]);if(gone())return}
 /* the first scroll has to go all the way back. I roll it with my hand */
 const BK=['Devarim','Bamidbar','Vayikra','Shemot','Bereshit'];
 await next(760);if(gone())return;
 await kept(()=>new Promise(f=>{let p=1,x=null,fin=0,b0=0,want=1,tm;
  const draw=()=>{put('sc',scroll5(200,p));const i=Math.min(4,Math.floor((1-p)*5));put('bk',`<rect x="270" y="110" width="360" height="74" rx="14" fill="#fbf3dc" stroke="#3a2417" stroke-width="4"/><text x="450" y="162" text-anchor="middle" font-size="42" fill="#2a1a10" font-family="Lexend,sans-serif">${BK[i]}</text>`);if(i!==b0){b0=i;A.page()}};
  boxed(900,900,cloth5+'<g id="sc"></g><g id="bk"></g>'+thingS('rol','The parchment',200,260,500,350,'',[600,420]),[30,90,840,620]);$('#panel').innerHTML='';document.body.className='pan sh';cap('Afterwards the gabbai asks me to help roll the first scroll back to its beginning.','I pull the parchment to the left, again and again.');shulFit();draw();
  const sv=$('#shul svg'),end=()=>{if(fin)return;fin=1;clearInterval(tm);draw();A.good(4);cap('Bereshit. It’s ready for Shabbat.');shulFit();setTimeout(()=>!gone()&&f('start'),rewinding()?0:1700)};
  tm=setInterval(()=>{if(gone()||!sv.isConnected)return clearInterval(tm);if(p<=want)return;p=Math.max(want,p-.02);draw();if(p<=.002){p=0;end()}},30);
  sv.style.touchAction='none';let moved=0;sv.onpointerdown=e=>{x=e.clientX;moved=0};sv.onpointerup=sv.onpointercancel=()=>x=null;sv.onpointermove=e=>{if(x==null||!e.buttons||fin)return;const d=x-e.clientX;x=e.clientX;if(d>0){moved+=d;want=Math.max(0,want-d/620)}};
  const t=$('#shul [data-g=rol]');t.onclick=()=>{if(moved<8){A.noise(1200,.1,.03,0,.5);want=Math.max(0,want-.17)}};t.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')want=Math.max(0,want-.17)}}));if(gone())return;

 yearEnd('Simchat Torah',[W?'I answered “Hosha na!”':'I walked round the bimah with my lulav, and beat the willows.','We began asking for rain.',
  W?`I danced seven hakafot with the women${o.tali===2?', and lifted Tali up to see':''}.`:`I danced seven hakafot with a Torah${o.gave?', and Ari held it too':''}.`,
  'We finished the Torah, and began again.'],'Live these days again',()=>openYear(S.who,'simt'))})()}
