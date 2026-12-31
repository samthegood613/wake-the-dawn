/* ===== THE FIRST MORNING, MARRIED: a tallit as well as tefillin =====
   Sam, 31 December: "After the wedding when he davens it's tallis as well as tefillin."
   Peninei Halacha, Prayer 12:9 and 12:10 (team/sources/tisha-bav-tu-bishvat.md): most Ashkenazim wear only a tallit katan before marriage and a
   tallit gadol at Shacharit after it; the tallit goes on before the tefillin; the bracha is said standing. The bracha's Hebrew is Sefaria's, Siddur
   Ashkenaz. How it is wrapped is not in the English edition, so it is told as what I do, not as a rule.
   Built in wireframe: Daniel has no painting in a tallit yet (team/chatgpt-queue.md, item 8), so the tallit is drawn over him.
   Sam has ruled: Rachel gives him the tallit in the wedding chapter, and covers her hair from this morning with a hat, a sheitel or a scarf */
YEAR.mar={n:'The first morning, married',s:'A tallit, as well as tefillin',b:'Shulchan Aruch',src:'Orach Chaim 8 and 17',c:'#5a6a8a',own:1,p:[],go:marriedMorning};
Object.assign(SAY,{tallit:{n:'Wrapping in a tallit',he:'עטיפת טלית',en:'Standing, before I wrap it round me',ph:[B1,K1,['לְהִתְעַטֵּף בַּצִּיצִית','lehit’atef batzitzit','to wrap ourselves in tzitzit.']]}});
/* the tallit, drawn: a white cloth with black stripes, lowered over his head and shoulders. d: how far down it has come, 0 to 1 */
const tallitOn=(x,y,H,d)=>{if(d<=0)return'';const u=H/100,st=(x0,x1,t)=>`<path d="M${x0*u} ${t*u}H${x1*u}" stroke="${{b:'#22201c',u:'#2f4f9a',w:'#d8d2bf'}[LS.get('tal','b')]||'#22201c'}" stroke-width="${1.3*u}"/>`;
 /* settled: a shawl over both shoulders, with his face clear */
 if(d>=1)return`<g transform="translate(${x} ${y-H})">${[-1,1].map(k=>`<path d="M${k*3*u} ${17*u}Q${k*10*u} ${15*u} ${k*15.5*u} ${21*u}L${k*16.5*u} ${60*u}H${k*6*u}L${k*4.5*u} ${24*u}Z" fill="#fbf8ef" stroke="#3a3530" stroke-width="${.6*u}"/>${st(k*6,k*16.4,50)}${st(k*6,k*16.4,53.5)}${[7.5,10,12.5,15].map(q=>`<path d="M${k*q*u} ${60*u}v${5*u}" stroke="#fbf8ef" stroke-width="${.7*u}"/>`).join('')}`).join('')}</g>`;
 /* coming down: over his head first, and then lower */
 const b=4+34*d;return`<g transform="translate(${x} ${y-H})"><path d="M${-9*u} ${2*u}Q0 ${-4*u} ${9*u} ${2*u}L${(9+7*d)*u} ${b*u}Q0 ${(b+3)*u} ${-(9+7*d)*u} ${b*u}Z" fill="#fbf8ef" stroke="#3a3530" stroke-width="${.6*u}"/>${d>.5?`<path d="M${-(8+6*d)*u} ${(b-5)*u}Q0 ${(b-2)*u} ${(8+6*d)*u} ${(b-5)*u}" fill="none" stroke="#22201c" stroke-width="${1.3*u}"/>`:''}</g>`};
function marriedMorning(){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w',cloth=tallitOn;let q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  fig=(k,x,y,H)=>{const[w,h]=META[k];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-H*w/h/2,y-H,H*w/h,H)}`},
  bedroom=(d=0,bag=1)=>{easel(1300,1300,650,`<image href="${IMG.bed}" width="1300" height="1300"/>${W?fig('w_stand',420,1180,520):''}${d>=1&&IMG.m_tal&&LS.get('tal','b')==='b'?fig('m_tal',W?760:640,1180,560):fig('m_stand',W?760:640,1180,560)+`<g id="tl8">${cloth(W?760:640,1180,560,d)}</g>`}${bag?pic('o_tallit',930,930,200,149):''}`);Z=[650,860,760];shulFit()};
 S.t=405;S.L=S.Ls=1;NO=0;await next(()=>bedroom());if(gone())return;
 await okay(W?'The first morning in our own home. Daniel is up before me, standing at the chair by the window.':'The first morning in our own home. Rachel is still asleep. On the chair by the window is the velvet bag Rachel gave me.',W?'On the chair is the velvet bag I gave him.':'My tallit. Until yesterday I davened without one.','Go on');if(gone())return;
 if(W){q=await pickOne('Daniel: “I’ve watched other men do this all my life. I’m not sure I know how.”','',[['watch','“Go on. I’ll watch.”'],['slow','“Take your time.”']]);if(gone())return;
  await okay('He laughs, and takes the tallit out of its bag. It’s still creased from the shop.','','Watch');if(gone())return}
 else{await okay('I take it out of its bag. It’s heavier than I expected, and still creased from the shop.','','Hold it');if(gone())return}
 const he=W?'he':'I',He=W?'He':'I';
 await until('mar',W?'His tefillin are on the chair too. Which goes on first?':'My tefillin are on the chair too. Which goes on first?','',[['tef','The tefillin, as always'],['tal','The tallit']],'tal',{tef:'The tallit comes first, and the tefillin after it. We go up in holiness, and tefillin are the holier of the two.'});if(gone())return;
 await until('mar',W?'He holds it open in both hands, ready for the bracha.':'I hold it open in both hands, ready for the bracha.','',[['sit','Sitting on the edge of the bed'],['stand','Standing']],'stand',{sit:'The bracha on a tallit is said standing.'});if(gone())return;
 if(W){await okay('He says the bracha slowly, as if he’s reading it for the first time.','“…lehit’atef batzitzit.” To wrap ourselves in tzitzit.','Amen');if(gone())return}
 else{await sayIt('tallit');if(gone())return}
 /* wrapping: I hold the button, and the tallit comes down over his head and shoulders */
 if(W){bedroom(1,0);A.cloth();await okay('He draws it over his head, and for a moment I can’t see his face at all.','Then he lets it fall on to his shoulders, and looks at me.','Smile');if(gone())return}
 else{q=await kept(()=>new Promise(f=>{const m=run;let d=0,tm=0,dn=0;bedroom(0,0);const stop=()=>{clearInterval(tm);tm=0;if(!dn)return;dn=0;if(d>=1){A.good(3);f('ok')}else $('#panel .und').innerHTML='It’s only over my head.<small>I keep holding, until it rests on my shoulders.</small>'};
   panel('<p class="und" role="status">I draw it over my head.<small>I hold the button until it rests on my shoulders.</small></p><button class="btn" data-wr>Wrap</button>',0);document.body.className='pan sh';shulFit&&shulFit();
   const b=$('#panel [data-wr]'),go=e=>{e.preventDefault();if(tm)return;dn=1;A.cloth();tm=setInterval(()=>{if(m!==run||!b.isConnected)return clearInterval(tm);d=Math.min(1,d+.03);put('tl8',cloth(640,1180,560,d));if(d>=1)stop()},40)};
   b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop}));if(gone())return;bedroom(1,0);
  await okay('For a moment I stand inside it. It’s quiet in here, and it smells of new wool.','Then I let it fall on to my shoulders.','Go on');if(gone())return}
 await okay(W?'Then his tefillin, the way he’s put them on every morning since I’ve known him.':'Then my tefillin, as on every morning.','','Go on');if(gone())return;
 /* Sam: Rachel covers her hair once she's married, and chooses a hat, a sheitel or a scarf */
 if(W){q=await pickOne('I’m married now, so I cover my hair. Three things are waiting on my shelf.','Any of them is right.',[['hat','A hat'],['sheitel','A sheitel'],['scarf','A scarf']]);if(gone())return;LS.set('hair',q);A.cloth();
  await okay({hat:'A soft hat, pulled down over my hair.',sheitel:'The sheitel, which is a wig. It looks like my own hair, a little neater.',scarf:'A scarf, tied at the back of my neck.'}[q],'Daniel looks up from his siddur, and smiles.','Go on');if(gone())return}
 else{await okay('Rachel comes in with her hair covered. I haven’t seen her like this before.','“Well?” she says.','“It suits you”');if(gone())return}
 q=await pickOne(W?'“Shul, or here?” he asks.':'Shul starts in twenty minutes. Or I could daven here, this once.','',[['shul',W?'“Go to shul. They’ll want to see you.”':'Go to shul'],['home',W?'“Stay, this once.”':'Daven at home, this once']]);if(gone())return;o.where=q;
 if(q==='shul'){if(!W){await next(()=>{S.t=425;shulView()});if(gone())return;
   await okay('Every head turns when I walk in. “Mazal tov!” The Rabbi straightens the tallit on my shoulders without a word.','I find my seat. It feels like a different seat.','Daven');if(gone())return}
  else{await okay('He goes, with the tallit bag under his arm. The flat is very quiet.','I say Shema and the Amidah by the window before I eat, as I always have.','Daven');if(gone())return}}
 else{await okay(W?'He davens by the window, wrapped in white. I daven beside him.':'I daven by the window, and Rachel davens beside me.',W?'I’ve never davened next to anyone at home before.':'I’ve never davened next to anyone at home before.','Daven');if(gone())return}
 await next(()=>{S.t=490;const Wd=ROOMS.kit[1];easel(Wd,800,Wd/2,roomPic('kit','')+fig('m_stand',560,728,400)+fig('w_stand',760,728,385));Z=[640,470,640];shulFit()});if(gone())return;
 q=await pickOne('Breakfast, in a kitchen that belongs to both of us.','',[['tea',W?'Make his tea the way he likes it':'Make her tea the way she likes it'],['ask','“How do you take your tea?”']]);if(gone())return;
 await okay(q==='tea'?(W?'Too much milk. He drinks it all, and tells me afterwards.':'Too strong. She drinks it all, and tells me afterwards.'):(W?'“Strong, one sugar.” I’ll know that for the rest of my life.':'“Weak, no sugar.” I’ll know that for the rest of my life.'),'','Sit down together');if(gone())return;
 yearEnd('The first morning, married',[W?'Daniel wore a tallit for the first time.':'I wore a tallit for the first time.','The tallit went on first, and then the tefillin.',o.where==='shul'?(W?'He davened in shul, and I davened at home.':'I davened in shul.'):'We davened at home, side by side.'],'Live this morning again',()=>openYear(S.who,'mar'))})()}
