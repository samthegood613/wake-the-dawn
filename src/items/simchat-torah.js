/* ===== THE END OF SUKKOT: Hoshanot, Hoshana Rabbah, Shemini Atzeret and Simchat Torah, outside Israel =====
   Sam: "They've got Hoshanot. Shemini Atzeret, you can keep it kind of very simple, and then at Simchat Torah you have dancing with the Torah.
   So we don't have the women dancing with the Torah." No drink anywhere. His rule: do, then show, then tell.
   Built in wireframe: the pictures we have, and simple drawings, stand in until Painter's pictures come.
   Halachah: team/sources/sukkot.md, "In shul" and "Shemini Atzeret and Simchat Torah, outside Israel" (Peninei Halacha, Sukkot 5:10, 6:1, 6:3, 6:5, 7:1,
   7:4 to 7:8).
   Sam's rulings: the hakafot go anticlockwise. Women aren't in shul on Hoshana Rabbah (Peninei Halacha 6:3 doesn't say what a woman does at home, so
   there's one plain line). Yizkor is said on Shemini Atzeret (yizkor() is in yom-kippur.js) */
YEAR.simt={n:'Hoshana Rabbah and Simchat Torah',s:'Willows, rain, and dancing with the Torah',b:'Shulchan Aruch',src:'Orach Chaim 660 to 669',c:'#2f6b57',own:1,p:[],go:simchatTorah};
THUMB.simt=()=>`<img src="${IMG.ark}" alt="" style="object-position:50% 60%;filter:brightness(.7)"><svg viewBox="-60 -70 120 120">${seferS(0,42,100,'#7a1f3d')}</svg>`;
MONTHS.find(q=>q[0]==='Tishrei')[2].push('simt');

/* ---- the drawings ---- */
/* a Torah scroll in its cover: x is its middle, y its foot */
const seferS=(x,y,h,c='#274a86')=>{const w=h*.4;return`<g transform="translate(${x} ${y}) scale(${h/100})" stroke="#3a2417" stroke-width="2" stroke-linejoin="round"><path d="M-11 0v-10M11 0v-10M-11 -86v-12M11 -86v-12" stroke="#8a5a2c" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-20 -8V-76Q-20 -88 0 -88T20 -76V-8z" fill="${c}"/><path d="M-20 -18H20M-20 -68H20" stroke="#e2b857" stroke-width="3" fill="none"/><circle cy="-43" r="10" fill="none" stroke="#e2b857" stroke-width="3"/><circle cy="-43" r="3" fill="#e2b857" stroke="none"/></g>`};
/* a paper flag on a stick, with a little scroll on it */
const flagS=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="flg"><path d="M0 0V-120" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M2 -118Q30 -128 56 -116T98 -114V-62Q76 -54 54 -64T2 -62z" fill="#f2c14e" stroke="#6b4320" stroke-width="3"/><path d="M34 -104v30M68 -104v30" stroke="#6b4320" stroke-width="7" stroke-linecap="round"/><rect x="36" y="-101" width="30" height="24" fill="#fffaf0" stroke="#6b4320" stroke-width="3"/></g></g>`;
/* a small child: x, y at the feet. kp: a kippah. up: an arm that waves */
const childS=(x,y,h,c,hair,kp,up)=>`<g transform="translate(${x} ${y}) scale(${h/200})" stroke="#3a2417" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><ellipse cy="0" rx="40" ry="7" fill="#1b2a1255" stroke="none"/><path d="M-13 -48V-4M13 -48V-4" stroke="#3d4560" stroke-width="13" fill="none"/><path d="M-30 -44L-20 -122Q0 -132 20 -122L30 -44z" fill="${c}"/><path d="M-21 -112Q-36 -88 -34 -68" fill="none" stroke="${c}" stroke-width="12"/><g${up?' class="wav"':''}><path d="${up?'M21 -112Q44 -130 46 -166':'M21 -112Q36 -88 34 -68'}" fill="none" stroke="${c}" stroke-width="12"/><circle cx="${up?46:34}" cy="${up?-172:-64}" r="8" fill="#eab98f"/></g><circle cy="-150" r="28" fill="#eab98f"/><path d="M-29 -148Q-34 -186 0 -182T29 -148Q14 -166 0 -166T-29 -148z" fill="${hair}"/><circle cx="-9" cy="-146" r="2.5" fill="#3a2417" stroke="none"/><circle cx="9" cy="-146" r="2.5" fill="#3a2417" stroke="none"/><path d="M-8 -135Q0 -129 8 -135" fill="none"/>${kp?'<path d="M-17 -175Q0 -190 17 -175z" fill="#274a86"/>':''}</g>`;
/* a bundle of willows, held by the stems: long smooth leaves and reddish stems. n: how many leaves are left */
const willowS=n=>`<g stroke-linecap="round">${[-26,0,24].map(d=>`<path d="M0 0Q${d*.5} -110 ${d*1.9} -230" stroke="#9b4a3a" stroke-width="7" fill="none"/>`).join('')}${[...Array(n)].map((_,i)=>{const s=i%3-1,t=.3+((i*7)%18)/26,x=[-26,0,24][i%3]*t*t*1.6,y=-230*t,r=(i%2?1:-1)*(35+i%4*9)+s*8;return`<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r})" d="M0 0Q11 -30 0 -68Q-11 -30 0 0z" fill="${i%2?'#6f9a46':'#86ae55'}" stroke="#3d5a26" stroke-width="2"/>`}).join('')}<path d="M-12 -8H12" stroke="#c9a66b" stroke-width="12"/></g>`;
/* the men's side of the shul, with the ark, the floor and the bimah. cy: the middle of the circle */
const bimahS=(cy,empty)=>`<g transform="translate(450 ${cy})"><ellipse cy="52" rx="165" ry="44" fill="#3a241755"/><path d="M-150 -8V42Q0 84 150 42V-8z" fill="#8a5a2c" stroke="#3a2417" stroke-width="4"/><ellipse cy="-8" rx="150" ry="38" fill="#b07a42" stroke="#3a2417" stroke-width="4"/><path d="M-66 -82H66L78 -46H-78z" fill="#274a86" stroke="#3a2417" stroke-width="4"/><path d="M-78 -46H78V-14H-78z" fill="#1d3a6e" stroke="#3a2417" stroke-width="4"/><path d="M-78 -20H78" stroke="#e2b857" stroke-width="5"/>${empty?'':`<g transform="translate(46 -64) rotate(-90)">${seferS(0,0,96,'#f4ead2')}</g>`}</g>`,
 floorS=()=>`<rect x="-300" y="-300" width="1500" height="1950" fill="#d8c29a"/>${pic('ark',190,150,520,604)}<path d="M-300 700H1200V1950H-300z" fill="#b98a55"/>${[...Array(12)].map((_,i)=>`<path d="M-300 ${720+i*i*4+i*34}H1200" stroke="#8a5f35" stroke-width="3" opacity=".55"/>`).join('')}`,
 /* the women's side: a wooden screen between me and the circle */
 railS=y=>`<g stroke="#4c301a" stroke-width="4"><rect x="-300" y="${y}" width="1500" height="20" fill="#9a6a38"/>${[...Array(26)].map((_,i)=>`<path d="M${-40+i*40} ${y+20}v62" stroke="#7a5030" stroke-width="10"/>`).join('')}<rect x="-300" y="${y+82}" width="1500" height="26" fill="#8a5a2c"/><rect x="-300" y="${y+108}" width="1500" height="600" fill="#a87a4a" stroke="none"/></g>`,
 /* inside a small sukkah at night */
 sukkahS=()=>`<rect width="900" height="1350" fill="#18204c"/>${[...Array(40)].map((_,i)=>`<circle cx="${(i*211)%880+10}" cy="${(i*97)%360+20}" r="${2+i%3}" fill="#fff" opacity=".85"/>`).join('')}<g stroke-linecap="round" fill="none">${[...Array(46)].map((_,i)=>`<path d="M${(i*149)%960-30} ${230+(i*41)%200}q${60+i%5*14} ${-34+i%7*9} ${170+i%4*30} ${-12+i%6*8}" stroke="${['#3f6b34','#557f3c','#6a8a3e','#7d7a36'][i%4]}" stroke-width="${12+i%3*7}"/>`).join('')}<path d="M0 300H900M0 440H900" stroke="#8a5a2c" stroke-width="20"/></g><path d="M0 450H900V1950H0z" fill="#d9cdb4"/>${[150,450,750].map(x=>`<path d="M${x} 450V1350" stroke="#b3a48a" stroke-width="5"/>`).join('')}<path d="M0 450H900" stroke="#8a5a2c" stroke-width="22"/>${[...Array(9)].map((_,i)=>`<path d="M${i*105+20} 466q50 60 100 0" stroke="${['#c5503f','#e2a63c','#3f7a6a'][i%3]}" stroke-width="13" fill="none"/>`).join('')}<path d="M0 1120H900V1950H0z" fill="#7a5a3a"/>`;

/* Daniel chooses, at home, whether to take his tefillin on a middle day of Sukkot. Chol Hamoed (chol-hamoed.js) asks the same */
async function cmTef(next,gone){let q;S.cmt=0;const table=bag=>{easel(1200,800,600,roomPic('living','')+`<ellipse cx="612" cy="471" rx="54" ry="6" fill="#3a2010" opacity="${bag?.28:0}"/>`+(bag?pic('o_tefillin',557,394,110,79)+TP('tef',530,375,164,118,'My tefillin bag'):''));Z=[600,560,520];shulFit()};
  await next(480,()=>table(1));if(gone())return;
  await okay('It’s one of the middle days of Sukkot. Some Ashkenazi men put on tefillin today, and some don’t.','It depends on custom. Peninei Halacha, Moadim 10:2','Why?');if(gone())return;
  q=await pickOne('Tefillin are a sign, and so is Shabbat, so we don’t wear them then. Some say sitting in the sukkah is a sign too. Others say these days are partly for work, so tefillin are worn.','Both are right. I keep the custom of my family or my shul.',[['leave','Leave my tefillin at home']]);if(gone())return;
  if(q==='tef'){S.cmt=1;A.cloth();table(0);await wait(rewinding()?0:700);if(gone())return}}
function simchatTorah(){const my=++run,gone=()=>my!==run;(async()=>{const o={kiss:0},W=S.who==='w',pal=W?'Noa':'Ezra';let q;
 const next=async(t,fn)=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;S.t=t;$('#panel').innerHTML='';cap('');fn();$('#clk').textContent=clock();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  sheet=()=>{document.body.className='pan sh';shulFit&&shulFit()},
  und=(t,sub,b)=>{const p=pickOne('','',b);if($('#panel .list')){$('#panel').insertAdjacentHTML('afterbegin',`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`);shulFit&&shulFit()}return p},
  st=(t,sub)=>{const e=$('#panel .und');if(e)e.innerHTML=t+(sub?`<small>${sub}</small>`:'')},
  show=(x,z)=>{easel(900,1950,450,x);Z=z;shulFit()},
  me=(x,y,H)=>{const k=S.who+'_stand',[w,h]=META[k];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-H*w/h/2,y-H,H*w/h,H)}`},
  /* a button that acts for as long as it is held */
  held=(b,down,up=()=>{})=>{let on1=0;const a=e=>{e.preventDefault();if(on1)return;on1=1;A.on();down()},z=()=>{if(!on1)return;on1=0;up()};b.onpointerdown=a;b.onpointerup=b.onpointerleave=b.onpointercancel=z;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')a(e)};b.onkeyup=z;b.onblur=z;b.oncontextmenu=e=>e.preventDefault()};

 /* ---- the circle round the bimah. Whoever is behind it faces me, and whoever is in front has their back to me ---- */
 const CY=W?820:890,RX=285,RY=125,H=270,
  /* tefillin on a man who walks round: the box above his hairline, or the strap and its knot from behind. [across, down] in his picture */
  TFP={fm0:[.6,.055],fm1:[.6,.06],fm2:[.62,.052],fm3:[.6,.058],m_stand:[.64,.058],bm0:[.5,.1],bm1:[.55,.1],bm2:[.51,.1],bm3:[.49,.1]},
  tefS=(k,h)=>{const[w,hh]=META[k],u=w*h/hh,[a,b]=TFP[k],x=(a-.5)*u,y=(b-1)*h;return k[0]==='b'
   ?`<path d="M${x-15} ${y-7}Q${x} ${y+5} ${x+15} ${y-7}M${x-3} ${y}L${x-8} ${y+32}M${x+3} ${y}L${x+8} ${y+28}" fill="none" stroke="#17171b" stroke-width="3" stroke-linecap="round"/><rect x="${x-4}" y="${y-3}" width="8" height="7" rx="2" fill="#17171b"/>`
   :`<path d="M${x} ${y+2}Q${x-14} ${y+1} ${x-24} ${y+7}" fill="none" stroke="#17171b" stroke-width="2.4" stroke-linecap="round"/><rect x="${x-5}" y="${y-7}" width="10" height="9" rx="1" fill="#17171b"/><path d="M${x-7} ${y+2.5}H${x+7}" stroke="#17171b" stroke-width="2.4"/>`},
  circle=(n,holds,dancing,tef)=>{const front=(k,i)=>figW(k,0,0,H,0)+(tef&&i%2?tefS(k,H):'');
   return`${floorS()}<g id="bk"></g>${bimahS(CY,dancing)}<g id="fr"></g><g id="wks">${[...Array(n)].map((_,i)=>{const mine=!W&&!i;return`<g class="wk"${mine?' data-me="1"':''}><ellipse cy="-3" rx="${mine?70:50}" ry="${mine?16:9}" fill="${mine?'#ffd76a':'#3a2417'}" opacity="${mine?.85:.3}"/>${mine?`<g class="mf">${figW('m_stand',0,0,H+8,0)+(tef&&S.cmt?tefS('m_stand',H+8):'')}</g>`:`<g class="ff">${front('fm'+i%4,i)}</g><g class="fb">${front('bm'+i%4,i)}</g>`}${holds(i)}</g>`}).join('')}</g>`},
  lulav=()=>pic('o_lulav',8,-200,78,99),
  /* the ring turns towards where I have asked it to, at its own pace. It goes anticlockwise when the angle falls */
  turning=(speed,dance,seen)=>{const els=$$('#shul .wk'),bk=$('#bk'),fr=$('#fr'),R={tot:0,go:0,a0:Math.PI/2,seen},
    draw=()=>{const L=els.map((e,i)=>{const a=R.a0-R.tot+i*2*Math.PI/els.length,s=Math.sin(a),z=1+.13*s,hop=dance?Math.abs(Math.sin(R.tot*5+i))*14:Math.abs(Math.sin(R.tot*14+i))*4;
      e.setAttribute('transform',`translate(${(450+RX*Math.cos(a)).toFixed(1)} ${(CY+RY*s-hop).toFixed(1)}) scale(${z.toFixed(3)})`);
      const f=e.querySelector('.ff'),b=e.querySelector('.fb');if(f){f.style.display=s<0?'':'none';b.style.display=s<0?'none':''}const m=e.querySelector('.mf');if(m)m.setAttribute('transform',s<0?'scale(-1 1)':'');return[s,e]});
     L.sort((x,y)=>x[0]-y[0]).forEach(([s,e])=>{const P=s<0?bk:fr;P.appendChild(e)})};
   draw();const tm=setInterval(()=>{if(gone()||!fr.isConnected)return clearInterval(tm);if(Math.abs(R.go)<.004)return;const d=Math.sign(R.go)*Math.min(Math.abs(R.go),speed);R.go-=d;R.tot+=d;draw();R.seen&&R.seen(R)},30);return R};

 /* ======== 1. Hoshanot, on one of the middle days ======== */
 S.L=S.Ls=1;NO=0;
 /* tefillin on the middle days: some Ashkenazi communities wear them and some don't, and outside Israel each keeps its custom (Peninei Halacha, Moadim 10:2,
    ph.yhb.org.il/en/12-10-02). Sam, 1 January: half with and half without, it depends on custom, and Daniel chooses. Both are right, and his choice stays on him */
 if(!W){await cmTef(next,gone);if(gone())return}
 /* from Rachel's side the men are past the mechitza, so the picture is wide enough to take them in */
 await next(540,()=>{shulStand('hm');if(W&&vw<vh){shulFit=()=>closer(1024,1536,$('#shul svg'));Z=[590,1150,780];shulFit()}});if(gone())return;
 await okay(W?'It’s one of the middle days of Sukkot. Some of the men have tefillin on and some don’t, each by his custom.':`Half the men have tefillin on, and half don’t. ${S.cmt?'I have mine on.':'Mine are at home.'}`,'We’ve said the whole of Hallel, waving the lulav.','Stay for Hoshanot');if(gone())return;
 await next(550,()=>show(circle(4,lulav,0,1)+(W?railS(CY+165)+me(230,CY+385,300)+pic('o_lulav',270,CY+160,90,114,'id="mine"')+pic('bw1',540,CY+100,110,290)+pic('bw3',690,CY+105,110,290):''),[450,CY-30,W?900:1000]));if(gone())return;
 let R=turning(.05,0);
 if(!W){await until('simt','The Torah is held on the bimah. Ezra has come without a lulav. “Shall I walk round with you?”','',[['join','“Come, walk beside me”'],['stay','“Without one we don’t circle. Stand here and say the words”']],'stay',{join:'Those who are holding the four species walk round. Without a lulav I don’t circle, and nor does he.'});if(gone())return;
  await okay('Ezra: “Fair enough. I’ll say them from here.”','Today a borrowed set is enough, so afterwards I’ll lend him mine for the bracha.','Pick up my lulav');if(gone())return;
  await until('simt','We walk once round the bimah. Which way?','',[['cw','Clockwise'],['acw','Anticlockwise']],'acw',{cw:'For Hoshanot we go the other way round: anticlockwise.'});if(gone())return;
  await kept(()=>new Promise(f=>{const sv=$('#shul svg');let last=null,wrong=0,fin=0;const ang=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return Math.atan2((p.y-CY+100)/(RY/RX),p.x-450)},
    stop=()=>{sv.onpointerdown=sv.onpointermove=sv.onpointerup=sv.onpointercancel=null};
   cap('');panel('<p class="und" role="status">I drag myself round the bimah.<small>I’m the one on the gold.</small></p><button class="btn" data-wk>Walk on</button>',0);sv.style.touchAction='none';
   sv.onpointerdown=e=>{last=ang(e);wrong=0};sv.onpointerup=sv.onpointercancel=()=>last=null;
   sv.onpointermove=e=>{if(last==null||!e.buttons)return;const a=ang(e),d=Math.atan2(Math.sin(a-last),Math.cos(a-last));last=a;if(d<0){wrong=0;R.go=Math.min(1.2,R.go-d)}else if((wrong+=d)>.5){wrong=0;A.no();helped('simt');st('The other way.','We go round anticlockwise.')}};
   on('[data-wk]',()=>{A.step();R.go=Math.min(1.6,R.go+.8)});
   R.seen=()=>{if(fin)return;if(R.tot>=6.28){fin=1;R.go=0;stop();A.good(4);setTimeout(()=>!gone()&&f('round'),rewinding()?0:700)}else st(R.tot<3?'“Hoshana!” Please save us.':'Past the ark, and nearly round.','I drag myself on, or press Walk on.')};sheet()}));if(gone())return;
  await okay('Once round, and I’m back where I began.','','Put the lulav down');if(gone())return}
 else{await okay('I took the lulav this morning, with its bracha. Now the Torah is held on the bimah.','I watch from the women’s section.','Watch');if(gone())return;
  q=await und('The men with lulavim are about to walk round it.','What do I hold while they go?',[['lul','My lulav and etrog'],['sid','My siddur, and follow']]);if(gone())return;o.held=q;if(q==='sid'){const e=$('#shul #mine');if(e)e.style.display='none'}
  R.seen=null;await kept(()=>new Promise(f=>{let n=0;cap('');panel('<p class="und" role="status">The chazan calls, and we answer.<small>I say it with them as they go round.</small></p><button class="btn" data-hn>“Hoshana!”</button>',0);sheet();
   on('[data-hn]',()=>{if(n>=4)return;n++;R.go+=Math.PI/2;A.tone([330,392,440,523][n-1],.6,.08,0,'triangle');st(['','“Hoshana!” Please save us.','“Hoshana!” Please save us.','“Hoshana!” Please save us.','And they’re back where they began.'][n]);if(n===4)setTimeout(()=>!gone()&&f('round'),rewinding()?0:1500)})}));if(gone())return;
  await okay(o.held==='lul'?'I hold my lulav close until the last man has come round.':'I find the place again, and close my siddur.','','Go home');if(gone())return}

 /* ======== 2. Hoshana Rabbah: seven times round, and the willows ======== */
 if(W){await next(560,()=>easel(1200,800,330,roomPic('living','')));if(gone())return;
  await okay('Hoshana Rabbah, the seventh day of Sukkot. The men are in shul with the willows this morning.','','Go on');if(gone())return}
 else{
 await next(560,()=>show(circle(4,lulav),[450,CY-30,1000]));if(gone())return;
 R=turning(.2,0);
 await okay('Hoshana Rabbah, the seventh day of Sukkot. The shul is fuller than on the other days.','Today we don’t stop at one circuit.','Count them');if(gone())return;
 await kept(()=>new Promise(f=>{let n=0;const N=['','Once','Twice','Three times','Four times','Five times','Six times','Seven times'];
  cap('');panel('<p class="und" role="status">I count them.<small>How many times round on Hoshana Rabbah?</small></p><div class="list duo"><button class="btn alt" data-up>Another circuit</button><button class="btn" data-dn>That’s all of them</button></div>',0);sheet();
  on('[data-up]',()=>{if(n>=7){A.no();helped('simt');return st('Seven times round.','That was the last one. There are no more today.')}n++;R.go+=2*Math.PI;A.tone(392+n*30,.5,.05,0,'triangle');st(`${N[n]}.`,n<7?'We go round, calling “Hoshana!”':'Seven circuits.')});
  on('[data-dn]',()=>{if(n<7){A.no();helped('simt');return st(n?`${N[n]}, so far.`:'Nobody has moved yet.','The other days it was once. Today it’s more than that.')}A.good(3);f('seven')})}));if(gone())return;
 const willows=()=>show(`<rect x="-300" y="-300" width="1500" height="1950" fill="#d8c29a"/><path d="M-300 900H1200V1950H-300z" fill="#b98a55"/>${[...Array(7)].map((_,i)=>`<path d="M-300 ${930+i*i*9+i*40}H1200" stroke="#8a5f35" stroke-width="3" opacity=".55"/>`).join('')}<g id="lvs"></g><g id="wil" style="transform-box:fill-box;transform-origin:50% 100%;transition:transform .12s ease-in"><g transform="translate(450 880)">${willowS(30)}</g></g>`,[450,820,600]);
 await next(590,willows);if(gone())return;
 await until('simt','Someone hands me a small bundle of willows. Before I beat them on the ground:','',[['br','Say a bracha'],['no','No bracha']],'no',{br:'The willows are beaten with no bracha.'});if(gone())return;
 await kept(()=>new Promise(f=>{let n=0;cap('');panel('<p class="und" role="status">I hold the willows.<small>I beat them on the ground.</small></p><button class="btn" data-bt>Beat the ground</button>',0);sheet();
  const hit=()=>{if(n>=5)return;n++;const w=$('#wil');w.style.transform='translate(0,90px) rotate(62deg)';setTimeout(()=>{w.style.transform='';const g=w.querySelector('g');if(g)g.innerHTML=willowS(30-n*4)},rewinding()?0:170);A.noise(2600,.16,.16,0,1);A.noise(500,.1,.2,.02,1);
   $('#lvs').insertAdjacentHTML('beforeend',[...Array(5)].map((_,i)=>{const x=480+((n*83+i*67)%300),y=930+((n*31+i*47)%150);return`<g class="lfl"><path transform="translate(${x} ${y}) rotate(${(n*70+i*55)%180})" d="M0 0Q12 -26 0 -56Q-12 -26 0 0z" fill="${i%2?'#6f9a46':'#86ae55'}" stroke="#3d5a26" stroke-width="2"/></g>`}).join(''));
   st(['','Once.','Twice.','Three times.','Four times.','That’s enough.'][n]);if(n===5){A.good(3);setTimeout(()=>!gone()&&f('beat'),rewinding()?0:1200)}};
  on('[data-bt]',hit);$('#wil').onclick=hit}));if(gone())return;
 await okay('I leave the willows where they are, a little battered.','','Go home');if(gone())return}

 /* ======== 3. Shemini Atzeret: the sukkah, and rain ======== */
 /* the table in the sukkah, from my seat: Kiddush with Shehecheyanu (Sukkot 7:1, Festivals 2:5), and the whole meal, with no Leishev (6:5).
    seatTable() is in sukkot.js, kiddushAt() in rosh-hashanah.js, and meal() in meal.js */
 await seatTable('shm',`<rect width="900" height="1350" fill="#18204c"/><g transform="translate(0 200)">${sukkahS()}</g>`,W?'noa2':'ez2');if(gone())return;
 kidWords('shmkid','shmini',[['And Shehecheyanu, for reaching this time.',SHH]]);
 await next(1170,()=>kidTable({at:'shm'},0));if(gone())return;
 await kiddushAt({at:'shm',id:'shmkid',k:'simt',c:'Tonight is Shemini Atzeret. Outside Israel we still eat in the sukkah.',sub:'Kiddush comes first. I fill the cup.'},gone);if(gone())return;
 await until('simt','I sit down in the sukkah to eat, as I have all week. Do I say Leishev basukkah tonight?','',[['say','Say Leishev basukkah'],['eat','Eat without saying it']],'eat',{say:'Outside Israel we eat in the sukkah on Shemini Atzeret, and we don’t say Leishev.'});if(gone())return;
 {const r=await meal({at:'shm',bread:'challot',food:['soup','chick'],day:['yt'],yt:'shmini',men:W?0:1,teach:1,k:'simt'});if(gone()||!r||r.left)return}
 await until('simt','My lulav is leaning in the corner. In the morning, do I take it to shul?','',[['take','Put it by the door to take'],['leave','Leave it at home']],'leave',{take:'There’s no lulav today. The days for it are over.'});if(gone())return;
 await next(660,()=>shulView(0,'yt'));if(gone())return;
 await yizkor('simt',next,gone,()=>shulStand('yt'));if(gone())return;
 await okay('At Musaf we begin asking for rain.','From Musaf on, I add new words to the Amidah.','Open my siddur');if(gone())return;
 {const L=[['met','מְחַיֵּה מֵתִים אַתָּה, רַב לְהוֹשִׁיעַ','Mechayeh metim atah, rav lehoshia'],['rain','מַשִּׁיב הָרוּחַ וּמוֹרִיד הַגֶּשֶׁם','Mashiv haruach umorid hageshem'],['chai','מְכַלְכֵּל חַיִּים בְּחֶסֶד','Mechalkel chayim bechesed']];
  await kept(()=>new Promise(f=>{cap('');panel(`<p class="und" role="status">Which line is the new one?<small>I’m looking for the wind and the rain.</small></p><div class="list sm6">${L.map(([k,h,t])=>`<button class="btn alt" data-ln="${k}"><span lang="he" dir="rtl" class="shl">${h}</span><br><small>${t}</small></button>`).join('')}</div>`,0);sheet();
   on('[data-ln]',b=>{const k=b.dataset.ln;if(k!=='rain'){A.no();helped('simt');return st(k==='met'?'That line says Hashem gives life to the dead. I say it all year.':'That line says Hashem feeds the living. I say it all year.','I’m looking for the wind and the rain.')}A.good(3);A.noise(3200,1.2,.05,0,.7);f('rain')})}));if(gone())return}
 await okay('“Mashiv haruach umorid hageshem.” You make the wind blow and the rain fall.','I’ll say it in every Amidah from now, all winter.','Answer Amen');if(gone())return;

 /* ======== 4. Simchat Torah night ======== */
 await next(1180,()=>{view('ark',450,[335,450,562].map((x,i)=>`<g id="sc${i}" style="display:none"><rect x="${x-50}" y="398" width="100" height="282" rx="16" fill="#8a5f35"/></g>`+TP('s'+i,x-54,398,108,282,'A Torah scroll')).join(''));Z=[450,540,620];shulFit()});if(gone())return;
 {const out=new Set;let c='Simchat Torah. The ark is opened, and tonight every scroll comes out.';
  while(out.size<3){q=await pickOne(c,out.size?'':'I tap each one as it’s lifted out.',[]);if(gone())return;const i=+q.slice(1);if(out.has(i))continue;out.add(i);$('#sc'+i).style.display='';const t=$(`#shul [data-g=s${i}]`);if(t)t.remove();A.tone(392+out.size*130,.7,.07,0,'triangle');c=['','One is out. Everyone stands.','Two. Somebody starts to sing.',''][out.size]}
  await okay('The last one comes out. The ark is empty, and the whole shul is singing.','','Go on');if(gone())return}

 /* seven times round: how the dance is counted */
 let done=0;const NH=['','One hakafah','Two hakafot','Three hakafot','Four hakafot','Five hakafot','Six hakafot','Seven hakafot'],count=()=>`${done?NH[done]:'Seven hakafot'}${done?' of seven.':' to dance.'}`;
 if(!W){await next(1190,()=>show(circle(4,i=>seferS(i?28:-30,i?-70:-105,i?150:140,['#7a1f3d','#274a86','#f4ead2','#2f6b57'][i]),1),[450,CY-30,1000]));if(gone())return;
  R=turning(.14,1);
  await und('The Rabbi puts a scroll into my arms.','The man beside me shows me how: upright, against his right shoulder.',[['copy','Hold it as he does'],['ask','Ask him to help me']]).then(v=>q=v);if(gone())return;
  await okay(q==='copy'?'Upright, against my right shoulder, with both arms round it.':'He lifts it higher for me: upright, against my right shoulder, both arms round it.','Then the men close in, and the circle starts to move.','Dance');if(gone())return;
  const dance=to=>kept(()=>new Promise(f=>{cap('');panel(`<p class="und" role="status">${count()}<small>I hold an arrow to dance round.</small></p><div class="two"><button class="btn sbt" data-d="-1">◀ This way</button><button class="btn sbt" data-d="1">That way ▶</button></div>`,0);sheet();
    let tm=0,fin=0;const stop=()=>{clearInterval(tm);tm=0};$$('#panel [data-d]').forEach(b=>held(b,()=>{stop();const d=+b.dataset.d;if(d<0){A.no();helped('simt');return st('The other way.','The hakafot go anticlockwise.')}tm=setInterval(()=>{if(gone()||!b.isConnected)return stop();R.go=d*.28},30)},()=>{stop();R.go=0}));
    R.seen=()=>{const n=Math.min(to,Math.floor(R.tot/6.2832+.001));if(n<=done||fin)return;done=n;A.tone([262,294,330,349,392,440,523][n-1],.7,.1);st(count(),n<to?'I hold an arrow to dance round.':'We stop for breath.');if(n>=to){fin=1;stop();R.go=0;R.seen=null;setTimeout(()=>!gone()&&f(n),rewinding()?0:800)}}}));
  A.hora();await dance(3);if(gone())return;
  const pass=()=>{const e=$('#shul .wk[data-me] > g:last-child');if(e&&e.tagName==='g'&&!e.classList.contains('mf'))e.style.display='none'},
   ask=(c,s,k)=>und(c,s,[['give','Give it to Ari'],['keep',k]]);
  q=await ask('Three times round. Ari is clapping by the wall. He hasn’t held one yet.','','Hold it a bit longer');if(gone())return;
  if(q==='give'){o.gave=1;pass();A.good(4);await okay('I show him: upright, against the right shoulder.','Then I take his place, and clap.','Back into the circle');if(gone())return}
  else{await okay('I hold on. Ari claps along from the wall.','','Back into the circle');if(gone())return}
  await dance(5);if(gone())return;
  if(!o.gave){q=await ask('Five times round. Ari is still by the wall.','','Keep it to the end');if(gone())return;
   if(q==='give'){o.gave=1;pass();A.good(4);await okay('','','Back into the circle');if(gone())return}
   else{await okay('I shift it on my shoulder and hold on.','','Back into the circle');if(gone())return}}
  A.hora();await dance(7);if(gone())return;
  await okay('Seven hakafot.',o.gave?'Ari is still dancing with the scroll.':'I hand it back to the Rabbi.','Put them back in the ark');if(gone())return}
 else{const herS=()=>show(circle(4,i=>seferS(28,-70,150,['#7a1f3d','#274a86','#f4ead2','#2f6b57'][i]),1)+railS(CY+165)+me(215,CY+385,300)+`<g id="tali">${childS(345,CY+385,190,'#c5503f','#5a3416',0)}${flagS(378,CY+292,.9)}</g>`+pic('bw1',520,CY+100,110,290)+pic('bw3',660,CY+105,110,290)+childS(805,CY+385,165,'#3f7a6a','#2a1a10',1)+`<g id="near"></g>`,[450,CY+20,700]);
  await next(1190,herS);if(gone())return;R=turning(.09,1);
  await okay('The women’s section is packed. A little girl called Tali squeezes in beside me with a paper flag.','Beyond the screen the circle begins to move.','Sing');if(gone())return;
  const clap=to=>kept(()=>new Promise(f=>{cap('');panel(`<p class="und" role="status">${count()}<small>I clap in time with the light.</small></p><div class="beat" aria-hidden="true"></div><button class="btn" data-cl>Clap and sing</button>`,0);sheet();
    let t0=performance.now(),fin=0;
    on('[data-cl]',()=>{if(fin)return;const p=(performance.now()-t0)%600,onb=p<170||p>430;A.noise(1900,.07,.3,0,1);if(onb)A.noise(1500,.07,.22,.015,1);R.go=Math.min(6.4,R.go+Math.PI);const t=$('#tali');if(t){t.classList.remove('hop');void t.getBBox();t.classList.add('hop')}st(count(),onb?'In time. Tali waves her flag.':'I listen, and find the beat again.')});
    R.seen=()=>{const n=Math.min(to,Math.floor(R.tot/6.2832+.001));if(n<=done||fin)return;done=n;A.tone([262,294,330,349,392,440,523][n-1],.7,.09);st(count(),n<to?'I clap in time with the light.':'They slow down, and sing.');if(n>=to){fin=1;R.go=0;R.seen=null;setTimeout(()=>!gone()&&f(n),rewinding()?0:700)}}}));
  const reach=async c=>{put('near',seferS(455,CY+200,190,'#7a1f3d'));const g=$('#near');g.insertAdjacentHTML('beforeend',TP('sef',400,CY+15,110,180,'The Torah scroll'));
   q=await und(c,'',[['sef','Reach out and touch it'],['clap','Clap as it goes by']]);if(gone())return;if(q==='sef'){o.kiss++;A.good(2);put('near',seferS(455,CY+200,190,'#7a1f3d'));await okay('My fingers touch the velvet. I kiss them.','Tali watches me, and then she does the same.','Go on');if(gone())return}put('near','')};
  A.hora();await clap(2);if(gone())return;await reach('A man holds his scroll close to the screen.');if(gone())return;
  await clap(4);if(gone())return;
  q=await und('Tali tugs my sleeve. “I can’t see!”','',[['lift','Lift her up'],['front','Make room for her at the front']]);if(gone())return;o.tali=q;
  {const t=$('#tali');if(t)t.setAttribute('transform',q==='lift'?'translate(-30 -120)':'translate(60 -12)')}
  await okay(q==='lift'?'She waves her flag over everyone’s heads.':'She holds the screen with one hand and waves her flag with the other.','','Keep singing');if(gone())return;
  A.hora();await clap(6);if(gone())return;await reach('The white scroll is coming past, very close.');if(gone())return;
  await clap(7);if(gone())return;
  await okay('Seven hakafot.','','Watch the scrolls go home');if(gone())return}

 /* ======== 5. Simchat Torah morning: the end, and straight back to the beginning ======== */
 await next(600,()=>shulView(0,'yt'));if(gone())return;
 await okay('The next morning we dance seven times round again. Then the Torah is read.','Today we reach the very end of it.','Listen');if(gone())return;
 const page=(he,en,src)=>`<div class="page mz5" style="--c:#2f6b57"><p class="he">${he}</p><p class="tr">${en}</p><p class="tr" style="opacity:.7;font-size:.86em">${src}</p></div>`;
 await next(630,()=>view('bimah',600,''));if(gone())return;
 q=await und('“…before the eyes of all Israel.” Those are the last words of Devarim.','When do we start again from the beginning?',[['week','Next week'],['now','Now']]);
 while(!gone()&&q!=='now'){A.no();helped('simt');q=await und('We don’t wait a week. As soon as Devarim is finished, we begin Bereshit.','When do we start again?',[['week','Next week'],['now','Now']])}if(gone())return;A.good(3);
 await okay('A second scroll is waiting on the bimah, already open at its first words. They’re read at once.','Later, the first scroll has to go all the way back to its beginning, and the gabbai asks me to help.','Help him');if(gone())return;
 /* Bereshit is read from a second scroll. The first is rolled from the end back to the beginning afterwards. What has been read gathers on the right, and it all goes back to the left */
 const BK=['דברים','במדבר','ויקרא','שמות','בראשית'],
  roll=()=>show(`<rect x="-300" y="-300" width="1500" height="1950" fill="#274a86"/><clipPath id="pcl"><rect x="190" y="520" width="520" height="420"/></clipPath><g clip-path="url(#pcl)"><rect x="190" y="520" width="520" height="420" fill="#f4ead2"/><g id="pch">${BK.map((b,i)=>`<g transform="translate(${190+i*520} 0)"><text x="260" y="605" text-anchor="middle" font-size="64" fill="#2a1a10" direction="rtl">${b}</text>${[...Array(9)].map((_,j)=>`<path d="M${70+(j*13)%20} ${650+j*30}H${450-(j*29)%40}" stroke="#4a3a2a" stroke-width="7" stroke-dasharray="${30+j*7%23} 9 ${14+j%3*9} 9" opacity=".6"/>`).join('')}</g>`).join('')}</g></g><g id="rl"></g>`,[450,730,960]),
  rolls=p=>{const one=(x,r)=>`<path d="M${x} 450V1010" stroke="#8a5a2c" stroke-width="26" stroke-linecap="round"/><rect x="${x-r}" y="505" width="${2*r}" height="450" rx="12" fill="#e8dcc0" stroke="#8a7a56" stroke-width="4"/><path d="M${x-r*.45} 510V950M${x+r*.4} 510V950" stroke="#c9ba96" stroke-width="3"/><ellipse cx="${x}" cy="500" rx="${r+16}" ry="14" fill="#b07a42" stroke="#4c301a" stroke-width="4"/><ellipse cx="${x}" cy="960" rx="${r+16}" ry="14" fill="#b07a42" stroke="#4c301a" stroke-width="4"/>`;put('rl',one(180,20+60*p)+one(720,80-60*p));$('#pch').setAttribute('transform',`translate(${(-2080*p).toFixed(1)} 0)`)};
 await next(640,roll);if(gone())return;
 await kept(()=>new Promise(f=>{let p=0,x=null,tm=0,fin=0;const sv=$('#shul svg'),stop=()=>{clearInterval(tm);tm=0},
   set=v=>{if(fin)return;p=Math.max(p,Math.min(1,v));rolls(p);if(p>.45&&p<.7)st('Back through Vayikra, and Shemot…');if(p>=1){fin=1;stop();sv.onpointerdown=sv.onpointermove=sv.onpointerup=null;st('Bereshit. The beginning.');A.good(4);setTimeout(()=>!gone()&&f('start'),rewinding()?0:900)}};
  cap('');panel('<p class="und" role="status">I help roll the first scroll back to its start.<small>I drag it to the left, or hold the button.</small></p><button class="btn sbt" data-rb>Roll it back</button>',0);sheet();rolls(0);sv.style.touchAction='none';
  sv.onpointerdown=e=>x=e.clientX;sv.onpointerup=sv.onpointercancel=()=>x=null;sv.onpointermove=e=>{if(x==null||!e.buttons)return;const d=x-e.clientX;x=e.clientX;if(d>0){set(p+d/700);if(tm===0&&!fin)A.noise(1200,.05,.02,0,.5)}};
  held($('#panel [data-rb]'),()=>{stop();tm=setInterval(()=>{if(gone()||!$('#rl'))return stop();set(p+.012)},30)},stop)}));if(gone())return;
 await kept(()=>new Promise(f=>{cap('');panel(page('בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ','In the beginning God created the heavens and the earth.','Bereshit 1:1')+'<button class="btn" data-n style="margin-top:10px">Begin again</button>',0);sheet();on('[data-n]',()=>{A.page();f('ok')})}));if(gone())return;

 /* ---- everyone is called up, and the small children go together ---- */
 /* a tallit held up like a roof. lv: how high my corner is, from 0 to 1 */
 const tal=lv=>{const y=700-110*lv;return`<path d="M170 ${y}Q330 ${(y+590)/2+44} 450 620Q580 640 735 590L770 650Q580 706 450 682Q320 700 140 ${y+66}z" fill="#fbf7ea" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/>${[26,44].map(d=>`<path d="M${170-d*.7} ${y+d}Q330 ${(y+590)/2+44+d} 450 ${620+d}Q580 ${640+d} ${735+d*.7} ${590+d}" fill="none" stroke="#2b2b3a" stroke-width="9"/>`).join('')}${[[140,y+66],[770,650],[735,590]].map(([a,b])=>`<path d="M${a} ${b}l-8 44M${a} ${b}l8 44M${a} ${b}v50" stroke="#e8e0cc" stroke-width="4" fill="none"/>`).join('')}`},
  kids=()=>childS(300,940,210,'#3f7a6a','#2a1a10',1)+childS(395,952,180,'#c5503f','#5a3416',0)+childS(515,945,230,'#e2a63c','#8a5a2c',1,W)+childS(610,955,170,'#6c5a9a','#2a1a10',1),
  under1=lv=>show(floorS()+figW('fm1',790,930,360,0)+(W?figW('fm2',130,925,360,0):'')+kids()+`<g id="tal">${tal(lv)}</g>`+(W?railS(1000)+me(230,1210,300)+pic('bw1',600,930,110,290):me(165,1010,390)),[450,830,W?900:1000]);
 if(!W){await next(660,()=>view('bimah',600,''));if(gone())return;
  await okay('Today everyone gets an aliyah. “Daniel!” I’m called up to the Torah.','I stand by the scroll while my few lines are read.','Step down');if(gone())return;
  await next(670,()=>under1(0));if(gone())return;
  await kept(()=>new Promise(f=>{let lv=0,dn=0,fin=0,tm=0;const stop=()=>{clearInterval(tm);tm=0};cap('');panel('<p class="und" role="status">All the small children go up together, under a tallit.<small>One corner is mine. I hold the button to hold it up.</small></p><button class="btn sbt" data-th>Hold my corner up</button>',0);sheet();
   let up=0;const tick=()=>{if(gone()||!$('#tal'))return stop();if(dn){lv=Math.min(1,lv+.08);if(lv>=1&&++up>=45&&!fin){fin=1;stop();A.good(4);st('They all shout “Amen!”');setTimeout(()=>!gone()&&f('held'),rewinding()?0:900)}}else{lv=Math.max(0,lv-.08);if(!lv)stop()}put('tal',tal(lv))};
   held($('#panel [data-th]'),()=>{if(fin)return;dn=1;st('I hold it over their heads.','Until they’ve finished.');if(!tm)tm=setInterval(tick,40)},()=>{dn=0;if(fin)return;up=0;A.no();helped('simt');st('My corner is drooping on somebody’s head.','I hold it up until they’ve finished.')})}));if(gone())return;
  await okay('This is called Kol Hane’arim: all the young ones.','','Let the tallit down');if(gone())return}
 else{await next(670,()=>under1(1));if(gone())return;
  await okay('All the small children go up together, under a tallit.','This is Kol Hane’arim.','Watch them');if(gone())return;
  q=await und('One little boy finds me through the screen, and waves.','',[['wave','Wave back'],['flag','Hold Tali’s flag up for him']]);if(gone())return;o.wave=q;A.good(4);
  if(q==='flag')$('#shul svg').insertAdjacentHTML('beforeend',flagS(330,1010,1.3));
  await okay('Then all the children shout “Amen!”','','Amen');if(gone())return}

 yearEnd('Simchat Torah',[W?'I answered “Hoshana!” from the women’s section.':'I circled the bimah, and beat the willows.','We began asking for rain.',
  W?`I clapped for seven hakafot with Tali${o.kiss?', and touched a Torah':''}.`:`I danced seven hakafot with a Torah${o.gave?', and Ari held it too':''}.`,
  'We finished the Torah, and began again.'],'Live these days again',()=>openYear(S.who,'simt'))})()}
