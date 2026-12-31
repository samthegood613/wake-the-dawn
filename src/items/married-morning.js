/* ===== THE FIRST MORNING, MARRIED: a tallit as well as tefillin =====
   Sam, 31 December: "After the wedding when he davens it's tallis as well as tefillin."
   Peninei Halacha, Prayer 12:9 and 12:10 (team/sources/tisha-bav-tu-bishvat.md): most Ashkenazim wear only a tallit katan before marriage and a
   tallit gadol at Shacharit after it; the tallit goes on before the tefillin; the bracha is said standing. The bracha's Hebrew is Sefaria's, Siddur
   Ashkenaz. How it is wrapped is not in the English edition, so it is told as what I do, not as a rule.
   Sam has ruled: Rachel gives him the tallit in the wedding chapter, and covers her hair from this morning with a hat, a sheitel or a scarf.
   Sam, after playing it: Rachel is asleep in the bed when he wakes; the tallit bag is never on the floor; he puts the tallit on in shul;
   her hair is covered in every picture; she is shorter than he is and faces him or us; the words say what we do, and every scene has one
   thing to do. Breakfast is tea, with Shehakol before it, and nothing after tea that is sipped (his ruling in tea-at-noas.js).
   "Sometimes they're in one bed and sometimes in two. It's just there in the design, not commented upon": this morning is the one bed
   (bed_m1, and bed_m1s with Rachel asleep). The two beds are cut and waiting (bed_m2) for a later married scene. */
YEAR.mar={n:'The morning after the wedding',s:'A tallit in shul, and a covered head',b:'Shulchan Aruch',src:'Orach Chaim 8 and 17',c:'#5a6a8a',own:1,p:[],go:marriedMorning};
Object.assign(SAY,{tallit:{n:'Wrapping in a tallit',he:'עטיפת טלית',en:'Standing, before I wrap it round me',ph:[B1,K1,['לְהִתְעַטֵּף בַּצִּיצִית','lehit’atef batzitzit','to wrap ourselves in tzitzit.']]}});
/* the tallit, drawn: a white cloth with black stripes, lowered over his head and shoulders. d: how far down it has come, 0 to 1 */
const tallitOn=(x,y,H,d)=>{if(d<=0)return'';const u=H/100,st=(x0,x1,t)=>`<path d="M${x0*u} ${t*u}H${x1*u}" stroke="${{b:'#22201c',u:'#2f4f9a',w:'#d8d2bf'}[LS.get('tal','b')]||'#22201c'}" stroke-width="${1.3*u}"/>`;
 /* settled: a shawl over both shoulders, with his face clear */
 if(d>=1)return`<g transform="translate(${x} ${y-H})">${[-1,1].map(k=>`<path d="M${k*3*u} ${17*u}Q${k*10*u} ${15*u} ${k*15.5*u} ${21*u}L${k*16.5*u} ${60*u}H${k*6*u}L${k*4.5*u} ${24*u}Z" fill="#fbf8ef" stroke="#3a3530" stroke-width="${.6*u}"/>${st(k*6,k*16.4,50)}${st(k*6,k*16.4,53.5)}${[7.5,10,12.5,15].map(q=>`<path d="M${k*q*u} ${60*u}v${5*u}" stroke="#fbf8ef" stroke-width="${.7*u}"/>`).join('')}`).join('')}</g>`;
 /* coming down: over his head first, and then lower */
 const b=4+34*d;return`<g transform="translate(${x} ${y-H})"><path d="M${-9*u} ${2*u}Q0 ${-4*u} ${9*u} ${2*u}L${(9+7*d)*u} ${b*u}Q0 ${(b+3)*u} ${-(9+7*d)*u} ${b*u}Z" fill="#fbf8ef" stroke="#3a3530" stroke-width="${.6*u}"/>${d>.5?`<path d="M${-(8+6*d)*u} ${(b-5)*u}Q0 ${(b-2)*u} ${(8+6*d)*u} ${(b-5)*u}" fill="none" stroke="#22201c" stroke-width="${1.3*u}"/>`:''}</g>`};
/* ===== RACHEL'S HAIR, COVERED =====
   Once she is married every picture of her shows the covering she chose (dawn_hair: hat, sheitel or scarf; a scarf until she has chosen).
   The covered pictures are the same size as her usual ones (tools/prep61.py), so each of her names answers with the covered one
   while a married chapter is being played, and with her own hair in every other chapter, played before or after. */
const MARRIED={mar:1},hairOn=()=>typeof S!=='undefined'&&S&&MARRIED[S.yr]?'_'+({hat:'hat',sheitel:'sheitel'}[LS.get('hair')]||'scarf'):'';
for(const k of Object.keys(IMG)){const m=/^(w_(?:stand|a[1-5]|read|tch|kis))(_[a-z])?$/.exec(k);if(!m||!IMG[m[1]+'_scarf'])continue;let own=IMG[k];
 Object.defineProperty(IMG,k,{get:()=>{const h=hairOn();return h&&IMG[m[1]+h]||own},set:v=>{own=v},enumerable:true,configurable:true})}
/* the chapter's row is written in two-doors.js, which is read after this page */
setTimeout(()=>{try{for(const[,l]of DAILY)for(const r of l)if(r[0]==='mar'){r[1]=YEAR.mar.n;r[2]=YEAR.mar.s}}catch(e){}},0);
function marriedMorning(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',cloth=tallitOn,hair={hat:'hat',sheitel:'sheitel'}[LS.get('hair')]||'scarf';let q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  /* a person standing with the feet at x,y. Turned round when the other one is on that side. Rachel is drawn at nine tenths of Daniel's height:
     the two paintings are the same height, and her head is painted larger than his, so at his height she looks the bigger of the two */
  fig=(k,x,y,H,turn)=>{const[w,h]=META[k];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/><g${turn?` transform="translate(${2*x} 0) scale(-1 1)"`:''}>${pic(k,x-H*w/h/2,y-H,H*w/h,H)}</g>`},R=.9,
  bag=(x,y,w)=>pic('o_tallit',x,y,w,w*.746),
  /* him in his tallit: the painting if the stripes are black, and the drawn one if Rachel chose blue or white */
  inTallit=(x,y,H)=>IMG.m_tal&&LS.get('tal','b')==='b'?fig('m_tal',x,y,H*470/440):fig('m_stand',x,y,H)+cloth(x,y,H,1),
  /* the bedroom. For Daniel: Rachel asleep, and the bag on the bench (0) or in my hand (1). For Rachel: Daniel about to go (0), me alone (1), me dressed (2) */
  bedroom=v=>{easel(1300,1300,650,`<image href="${IMG[W?'bed_m1':'bed_m1s']}" width="1300" height="1300"/>${W?fig(v===2?'w_stand':'w_pstand',470,1215,540*R)+(v?'':fig('m_stand',820,1215,540,1)+bag(700,925,118)):fig('m_stand',600,1215,540)+(v?bag(628,925,118):bag(118,728,150)+TP('bag',108,718,170,130,'My tallit bag'))}`);Z=W?[650,860,760]:[510,800,vw>vh?1000:(vh-330)*900/vw];shulFit()},/* for Daniel, wide enough for the bench and the bed together */
  /* the panel under the shul changes height, and the floor I stand on stays above it */
  near=p=>{shulFit&&shulFit();return p},
  /* shul: I stand in the aisle, facing us */
  MX=700,MY=1318,MH=vw>vh?470:Math.min(470,(vh-385)*570/vw),inShul=d=>{S.t=425;shulView();$('#shul svg').insertAdjacentHTML('beforeend',`<g id="me8">${d>=1?inTallit(MX,MY,MH):fig('m_stand',MX,MY,MH)+`<g id="tl8">${cloth(MX,MY,MH,d)}</g>`}</g>`)},
  /* the kitchen table, with two cups of tea on it. Rachel on the left and Daniel on the right, each turned to the other */
  mug=x=>`<g transform="translate(${x} 524) scale(.42)"><ellipse cx="75" cy="128" rx="92" ry="17" fill="#3a2417" opacity=".28"/>${pic('k_mug',0,0,150,135)}<ellipse cx="55" cy="20" rx="44" ry="8" fill="#a8431f" opacity=".85"/></g>`,
  kitchen=()=>{S.t=490;easel(1200,800,600,roomPic('kit','')+fig('w_stand',470,728,400*R)+fig('m_stand',740,728,400,1)+(W?bag(760,498,92):'')+`<path d="M180 560H1020V900H180z" fill="#a5764a" stroke="#3a2417" stroke-width="6"/><path d="M188 580H1012" stroke="#c99a68" stroke-width="9"/>`+mug(450)+mug(660));Z=[600,480,640];shulFit()},
  /* tea: the bracha before it, and nothing after it */
  tea=async c=>{await until('mar',c,'Which bracha do I say before I drink?',shuffle([['shehakol','Shehakol'],['haetz','Borei Pri Ha’etz'],['hamotzi','Hamotzi']]),'shehakol',{haetz:'That one is for fruit that grows on trees.',hamotzi:'Hamotzi is for bread.'});if(gone())return;
   await sayIt('shehakol');if(gone())return;A.pour&&A.pour();await okay('I sipped my tea slowly, so nothing more is said for it.','','Go on')};
 S.t=405;S.L=S.Ls=1;NO=0;await next(()=>bedroom(0));if(gone())return;
 if(!W){
  /* ---- Daniel: the bag from the bench, the tallit in shul, tea at home ---- */
  await pickOne('Rachel is asleep. My tallit bag is on the bench by the window.','Now that I’m married, I wear a tallit as well as tefillin.',[['bag','Take the bag',1]]);if(gone())return;A.cloth();bedroom(1);await wait(rewinding()?0:900);if(gone())return;
  await next(()=>inShul(0));if(gone())return;
  await near(until('mar','In shul I take out my tallit and my tefillin. Which goes on first?','',[['tef','The tefillin, as always'],['tal','The tallit']],'tal',{tef:'The tallit comes first, and the tefillin after it. We go up in holiness, and tefillin are the holier of the two.'}));if(gone())return;
  await near(until('mar','I hold the tallit open in both hands, ready for the bracha.','',[['sit','Sitting in my seat'],['stand','Standing']],'stand',{sit:'The bracha on a tallit is said standing.'}));if(gone())return;
  await sayIt('tallit');if(gone())return;
  /* wrapping: I hold the button, and the tallit comes down over my head and shoulders */
  await kept(()=>new Promise(f=>{const m=run;let d=0,tm=0,dn=0;inShul(0);const stop=()=>{clearInterval(tm);tm=0;if(!dn)return;dn=0;if(d>=1){A.good(3);f('ok')}else $('#panel .und').innerHTML='It’s only over my head.<small>I keep holding, until it rests on my shoulders.</small>'};
    cap('');panel('<p class="und" role="status">I draw it over my head.<small>I hold the button until it rests on my shoulders.</small></p><button class="btn" data-wr>Wrap</button>',0);document.body.className='pan sh';shulFit&&shulFit();
    const b=$('#panel [data-wr]'),go=e=>{e.preventDefault();if(tm)return;dn=1;A.cloth();tm=setInterval(()=>{if(m!==run||!b.isConnected)return clearInterval(tm);d=Math.min(1,d+.03);put('tl8',cloth(MX,MY,MH,d));if(d>=1)stop()},40)};
    b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop}));if(gone())return;inShul(1);
  await near(okay('Then my tefillin, as on every morning. The Rabbi straightens the tallit on my shoulders.','“Mazal tov,” the men say, one after another.','Daven'));if(gone())return;
  await next(kitchen);if(gone())return;
  await okay(`I’m home. Rachel has covered her hair with a ${hair}.`,'“How was shul?” she says. “Everyone said mazal tov,” I say.','Go on');if(gone())return;
  await tea('Rachel has put out two cups and made the tea.');if(gone())return;
  return yearEnd('The morning after the wedding',['I put my tallit on in shul, and then my tefillin.','I said the bracha on the tallit standing.','I said Shehakol before my tea.'],'Live this morning again',()=>openYear(S.who,'mar'))}
 /* ---- Rachel: my hair, Shema and the Amidah before I eat, tea when he's home ---- */
 await okay('Daniel is dressed, and his tallit bag is in his hand.','“I’m going to shul,” he says. “I’ll be back for breakfast.”','“See you then”');if(gone())return;bedroom(1);
 q=await pickOne('I get dressed. I’m married now, so I cover my hair.','Any of them is right.',[['hat','A hat'],['sheitel','A sheitel'],['scarf','A scarf']]);if(gone())return;LS.set('hair',q);A.cloth();bedroom(2);
 await okay({hat:'A hat, pulled down over my hair.',sheitel:'A sheitel, which is a wig. My own hair is underneath.',scarf:'A scarf, tied at the back of my neck.'}[q],'','Go on');if(gone())return;
 await until('mar','Daniel is at shul, and I’m hungry.','What do I do first?',[['eat','Have breakfast'],['dav','Say Shema and the Amidah']],'dav',{eat:'I say Shema and the Amidah first, then I sit down to eat.'});if(gone())return;
 await next(()=>{S.t=430;easel(1200,800,600,roomPic('living','')+fig('w_back'+hairOn(),300,720,378*R));Z=[420,470,640];shulFit()});if(gone())return;
 await okay('I take my siddur and stand by the window.','','Daven');if(gone())return;
 await sayIt('daven');if(gone())return;
 await next(kitchen);if(gone())return;
 await okay('Daniel comes home with his tallit bag.','“I wore a tallit for the first time,” he says. “The Rabbi straightened it on my shoulders.”','Go on');if(gone())return;
 await tea('I’ve put out two cups and made the tea.');if(gone())return;
 yearEnd('The morning after the wedding',[`I covered my hair with a ${q}.`,'I said Shema and the Amidah before I ate.','Daniel wore his tallit in shul.','I said Shehakol before my tea.'],'Live this morning again',()=>openYear(S.who,'mar'))})()}
