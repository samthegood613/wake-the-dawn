/* ===== TEA AT NOA'S: challah, meat and milk, Mincha, and she remembers what really happened =====
   Sam: "very sweet but doesn't do much", so the visit has mitzvot to do, and what she remembers is the talk while we do them.
   After Tuesday, Noa's invitation waits next to the story, and it can be left.
   What she says comes from dawn_mem_<who>: mez (I put up her mezuzot), dv (what I shared with her), shop (I found her food).
   Only the story writes there. With nothing to remember she talks about her own week, and nobody is told off.
   Halachah: only Peninei Halakha, noted beside each rule as book and chapter:section.
   Kashrut 11 is challah and Tefila 24 and 17 are Mincha (ph.yhb.org.il/en). Meat and milk is Kashrut 26, read in the Hebrew (ph.yhb.org.il/17-26-SS).
   The cheesecake's bracha is Berakhot 8:3 and 9:5, Hebrew; it has a thin base, and Borei Nefashot follows it, with nothing for tea that is sipped (Sam, 31 December). The Hebrew of the prayers is the siddur's (Sefaria, Psalms 84:5, 51:17, Deuteronomy 32:3) */

/* ---- the numbers a custom could change, for Sam ---- */
/* hours after meat before milk. Sam, 31 December: "My family custom is to wait 3 hours, 5 hours, or 6 hours", and the player chooses. All three are right.
   It is asked once and kept in dawn_wait_<who>. Counted in full (Kashrut 26:3) */
const TN_CUSTOMS=[3,5,6],
 TN_NOBRACHA=1.25,          /* kg of white flour: from here challah is taken, without a bracha (Kashrut 11:6, table) */
 TN_BRACHA=1.55,            /* kg of white flour: from here it is taken with a bracha (Kashrut 11:6, table) */
 TN_NUSACH=['לְהַפְרִישׁ חַלָּה מִן הָעִסָּה','lehafrish challah min ha’issa','to separate challah from the dough.'], /* many Ashkenazim (Kashrut 11:5) */
 TN_LUNCH={3:[720,780,870,885],5:[660,720,780,810],6:[660,675,720,780]},/* when I might have had my chicken, for each custom: after the first two I may have milk by teatime, after the last two I may not yet */
 TN_SUNSET=19*60+45;        /* sunset on this summer day in Cape Town */
const tn_hm=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
Object.assign(SAY,{
 tnChalla:{n:'The bracha for challah',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],[KID,KIDt,'who made us holy with His mitzvot and commanded us'],TN_NUSACH]},
 /* only how it begins, like SAY.daven. Ashrei before the Amidah (Tefila 24:2); three steps forward (17:2), feet together and no leaning (17:4); Ki shem before Hashem sefatai (17:2) */
 tnAshrei:{n:'Ashrei',part:['Mincha begins with Ashrei. This is how it starts. All of it is in the siddur.'],ph:[['אַשְׁרֵי יוֹשְׁבֵי בֵיתֶךָ, עוֹד יְהַלְלוּךָ סֶּלָה','Ashrei yoshvei veitecha, od yehalelucha selah','Happy are those who live in Your house. They will always praise You.']]},
 tnMincha:{n:'Mincha',part:['My feet are together. This is how the Amidah begins at Mincha. All of it is in the siddur.'],ph:[['כִּי שֵׁם ה׳ אֶקְרָא, הָבוּ גֹדֶל לֵאלֹהֵינוּ','Ki shem Hashem ekra, havu godel l’Eloheinu','When I call out Hashem’s name, give greatness to our God.'],['ה׳ שְׂפָתַי תִּפְתָּח, וּפִי יַגִּיד תְּהִלָּתֶךָ','Hashem, sefatai tiftach, ufi yagid tehilatecha','Hashem, open my lips, and my mouth will declare Your praise.']]}});
PAGES.tnChalla=[1,1,1];PAGES.tnAshrei=[1];PAGES.tnMincha=[2];
const mem=()=>{const m=LS.get('mem_'+S.who,{});return LS.get('mz_'+S.who,0)?{...m,mez:1}:m},
 remember=(k,v=1)=>LS.set('mem_'+S.who,{...LS.get('mem_'+S.who,{}),[k]:v});
/* what she has done since with the thing I told her */
const SINCE={
 road:['“You told me about the six books. I bought the first one, and I’m reading a few lines every evening.”',''],
 mez:['“You told me what’s written inside the mezuzah. I stopped at my door yesterday and thought about it.”','The day I shared it, she said she’d been rushing past.'],
 kel:['“You told me about new dishes. I took my pots to the mikveh on Sunday.”','“I peeled all the price tags off first.”'],
 order:['“You told me about the apple and the yoghurt. Now I sit down, and I look at my plate first.”','She used to eat standing up.'],
 rav:['“You told me to judge people favourably. My neighbour didn’t greet me this week, and I remembered.”','“It turned out she hadn’t heard me.”'],
 say:['“You told me I don’t have to finish the whole job. I’ve opened one box every day since then.”','“There are only three left.”'],
 bless:['“You told me why we say thank you after we eat. On Shabbat I stayed at the table a little longer.”',''],
 thanks:['“You told me about the first words of the day. This morning I said Modah Ani before I looked at my phone.”','']};
/* sitting with Noa at her kitchen table: full, two mugs of tea on it; pour, she's pouring */
/* For Daniel the afternoon is a gathering: Leah and Josh sit at the table with Noa (Sam's ruling on who meets alone) */
const tnTab=()=>S.who==='m'&&IMG.ntab_g?'ntab_g':'ntab';
function noaTable(full,drink,pour){const mug=(x,y,w,i)=>`<g transform="translate(${x} ${y}) scale(${w/150})"><ellipse cx="75" cy="128" rx="92" ry="17" fill="#3a2417" opacity=".28"/>${pic('k_mug',0,0,150,135)}<ellipse cx="55" cy="20" rx="44" ry="8" fill="${drink==='mint'?'#c9b458':'#a8431f'}" opacity=".85"/><g class="stm" style="animation-delay:${-i*.9}s"><path d="M55 -8q-16 -24 0 -46t0 -44M92 -8q-16 -24 0 -46t0 -44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/></g></g>`;
 view(pour?'npour':'ntab',450,full&&!pour?mug(500,690,92,0)+mug(370,885,128,1):'');lookAt(450,pour?720:640,pour?980:1010)}
async function teaTime(){let drink='',sit=0,q1;const my=++run,gone=()=>my!==run,m=mem(),D=S.who==='m';S.t=940;S.day=2;S.L=S.Ls=1;lit(1);
 const N=(n,x,y,h)=>{const[w,H]=META['noa'+n];return `<ellipse cx="${x+h*w/H/2}" cy="${y+h-6}" rx="${h*.17}" ry="${h*.02}" fill="#3a2417" opacity=".28"/>`+pic('noa'+n,x,y,h*w/H,h)},
  mz=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-22)">${pic('mez',-9.5,-52,19,104)}</g>`,
  hall=n=>{view('noadoor',450,`<g id="noa">${N(n,385,640,600)}</g>`+(m.mez?mz(666,630):''));lookAt(450,860,1000)},
  L='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
  clk=()=>$('#clk').textContent=clock(),
  /* her kitchen, keeping one part of the painting (box) between the words and the buttons */
  /* tall: the same part with the faces in it, used when there is room for it */scene=(k,inner,box,tall)=>{easel(900,1350,450,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#b9824c"/>${[1400,1480,1560,1640,1720].map(y=>`<path d="M-900 ${y}h2700" stroke="#8a5a34" stroke-width="5"/>`).join('')}${pic(k,0,0,900,1350)}${inner}`);const sv=$('#shul svg');Z=[0,0,0];
   shulFit=()=>{sides();const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=tall&&(b-t)/tall[3]>=(vw-8)/tall[2]*.8?tall:box,z=Math.max(.1,Math.min((vw-8)/w,(b-t)/h,1.4));
    sv.style.cssText=`width:${900*z}px;height:${1350*z}px;left:${vw/2-(x+w/2)*z}px;top:${Math.max((t+b)/2-(y+h/2)*z,ph?-9999:vh-88-1350*z)}px;overflow:visible`};shulFit();clk()},
  words=(x,y,t,sz=34,c='#2a1c22')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${c}" pointer-events="none">${t}</text>`,

  /* ---- the baking things. Everything stands on the table ---- */
  o={kg:1,stage:'flour',knead:0,bit:'',water:0},
  bag=`<g transform="translate(185 1075)" ${L}><ellipse cy="2" rx="86" ry="14" fill="#3a2417" opacity=".25" stroke="none"/><path d="M-66 0l8 -170h116l8 170z" fill="#f3ead4"/><path d="M-58 -170l14 -30h88l14 30z" fill="#e4d6b6"/><path d="M-50 -118h100v62h-100z" fill="#c9566a" stroke="none"/></g>${words(185,999,'FLOUR',27,'#fff')}`,
  jug=`<g transform="translate(735 1070)" ${L}><ellipse cy="2" rx="62" ry="12" fill="#3a2417" opacity=".25" stroke="none"/><path d="M-44 0l-8 -140h90l18 -16l-12 40l-6 116z" fill="#dff1ff"/><path d="M-47 -92h88l-5 86h-76z" fill="#7fc1e8" stroke="none"/><path d="M-52 -112q-46 4 -36 44t42 34" fill="none"/></g>`,
  plate=`<g transform="translate(735 1105)" ${L}><ellipse cy="6" rx="84" ry="26" fill="#fdf6e6"/><ellipse cy="4" rx="54" ry="14" fill="none" stroke="#b9c8da"/></g>`,
  lump=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.72}" fill="#ecd39a" ${L}/>`,
  inBowl=()=>{const h=26+(o.kg-1)*42;return o.stage==='flour'?`<path d="M342 922q108 ${-h*2} 216 0z" fill="#fdf8ea" ${L}/>`+(o.water?'<ellipse cx="450" cy="906" rx="58" ry="11" fill="#a9d6ee"/>':''):o.knead<4?[[-70,10,44],[-8,-12-o.knead*4,56],[62,6,46],[30,-30,30],[-42,-24,32]].slice(0,5-o.knead).map(([x,y,r])=>lump(450+x*(1-o.knead*.18),912+y,r+o.knead*9)).join(''):lump(450,892,98)+'<path d="M394 874q32 -30 78 -26" fill="none" stroke="#fff3d0" stroke-width="10" stroke-linecap="round"/>'},
  bowl=()=>`<ellipse cx="450" cy="1082" rx="170" ry="18" fill="#3a2417" opacity=".25"/><g ${L}><path d="M320 1012h260l22 68h-304z" fill="#c9ccd4"/><path d="M385 1028h130v38h-130z" fill="#1f3326"/></g>${words(450,1057,o.kg.toFixed(2)+' kg',28,'#c8f5b4')}<ellipse cx="450" cy="918" rx="150" ry="30" fill="#2f5f86" ${L}/>${inBowl()}<path d="M300 918q10 96 90 96h120q80 0 90 -96q-70 38 -150 38t-150 -38z" fill="#4b7fa8" ${L}/>`,
  /* her card, which says what the flour asks for. The line that is true now is lit */
  card1=`<g transform="translate(635 715)" ${L}><path d="M0 0H196V150H0z" fill="#fffaf0"/><path d="M0 0H196V34H0z" fill="#c9566a" stroke="none"/></g>${words(733,741,'White flour',25,'#fff')}`,
  card=()=>{const k=kind();return card1+[['without','1.25: challah',772],['with','1.55: + bracha',826]].map(([q,t,y])=>`${k===q?`<rect x="641" y="${y-27}" width="184" height="40" rx="8" fill="#ffd98a"/>`:''}${words(733,y,t,25)}`).join('')},
  kind=()=>o.kg>=TN_BRACHA?'with':o.kg>=TN_NOBRACHA?'without':'none',
  plateL=()=>plate+tagW(735,1136,'For challah',25),
  /* on a phone the table comes down to the foot of the screen, with no plain strip under it */
  deep=(x,y,w,h)=>{const H=(vh-280)*w/vw;return vw<vh&&1345-H<=y?[x,1345-H,w,H]:[x,y,w,h]},
  bake={W:900,H:1350,bg:'#b9824c',box:deep(85,705,765,480)},back=x=>pic(tnTab(),0,0,900,1350)+(x||''),
  hand=(k,x,y,w,h,name,art,tap)=>({k,x,y,w,h,name,art,tap}),
  covered=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})" ${L}><ellipse cy="96" rx="130" ry="16" fill="#3a2417" opacity=".25" stroke="none"/><path d="M-140 0q10 96 90 96h100q80 0 90 -96z" fill="#4b7fa8"/><path d="M-158 8q10 -92 158 -100q148 8 158 100q-40 -20 -70 4q-40 -24 -88 0q-48 -24 -88 0q-30 -24 -70 -4z" fill="#fbf7ee"/><path d="M-90 -46q90 -34 180 0" fill="none" stroke="#c9566a" stroke-width="8"/></g>`,

  /* ---- tea, the cheesecake and the clock, all on the table ---- */
  face=(x,y,T=S.t)=>{const a=(v,len,w)=>`<path d="M0 -90L${(len*Math.sin(v*Math.PI/180)).toFixed(1)} ${(-90-len*Math.cos(v*Math.PI/180)).toFixed(1)}" stroke="#2a1c22" stroke-width="${w}" stroke-linecap="round"/>`;
   return `<g transform="translate(${x} ${y})"><ellipse cy="4" rx="80" ry="13" fill="#3a2417" opacity=".25"/><g ${L}><path d="M-52 0l18 -26M52 0l-18 -26" stroke-width="12" fill="none"/><circle cy="-90" r="82" fill="#8a3f4a"/><circle cy="-90" r="66" fill="#fffaf0"/></g>${[...Array(12)].map((_,i)=>`<path d="M0 -150v${i%3?6:14}" stroke="#2a1c22" stroke-width="4" transform="rotate(${i*30} 0 -90)"/>`).join('')}${a((T%720)/2,34,9)}${a(T%60*6,52,6)}<circle cy="-90" r="7" fill="#2a1c22"/></g>`},
  dish=(x,y)=>`<g transform="translate(${x} ${y})" ${L}><ellipse cy="24" rx="100" ry="26" fill="#fdf6e6"/><ellipse cy="22" rx="66" ry="14" fill="none" stroke="#b9c8da"/></g>`,
  /* a slice: n bites have gone */
  slice=(x,y,n=0)=>n>2?`<g transform="translate(${x} ${y})"><path d="M-30 20l8 4M4 24l10 -3M30 18l6 5" stroke="#b9793a" stroke-width="6" stroke-linecap="round"/></g>`:`<g transform="translate(${x} ${y})" ${L}><path d="M${-62+n*40} ${4-n*3}L58 -32V${0}L${-62+n*40} 30z" fill="#f6e3a8"/><path d="M${-62+n*40} 20L58 -8V4L${-62+n*40} 32z" fill="#b9793a"/><path d="M${-62+n*40} ${4-n*3}L${10+n*14} ${-44}Q46 -46 58 -32z" fill="#e5ad5c"/></g>`,
  cake=(x,y)=>`<g transform="translate(${x} ${y})" ${L}><ellipse cy="24" rx="118" ry="30" fill="#fdf6e6"/><path d="M-78 -26v40q78 36 156 0v-40z" fill="#f6e3a8"/><path d="M-78 6v8q78 36 156 0v-8q-78 36 -156 0z" fill="#b9793a"/><ellipse cy="-26" rx="78" ry="28" fill="#d99a48"/><path d="M0 -26L62 -9M0 -26V2" fill="none"/></g>`,
  milk=`<g transform="translate(450 1235)" ${L}><ellipse cy="2" rx="50" ry="10" fill="#3a2417" opacity=".25" stroke="none"/><path d="M-32 0q-18 -44 0 -76l-6 -16h60l20 -10l-10 30q18 32 0 72z" fill="#fff"/><path d="M-36 -68q-34 6 -26 32t28 20" fill="none"/></g>`,
  mugs=`<g transform="translate(500 690) scale(.61)">${pic('k_mug',0,0,150,135)}</g><g transform="translate(360 1010) scale(.9)">${pic('k_mug',0,0,150,135)}</g>`,
  /* the two paintings have their tables at different heights, so each thing has its place on each */
  table=(cheese,clock,poured,extra='')=>{const p=poured&&drink==='roo'&&!sit,[cx,cy]=p?[200,1190]:[250,1075],[kx,ky]=p?[725,1215]:[690,1105];
   scene(p?'npour':tnTab(),(p?'':covered(215,935,.5))+(poured&&!p?mugs:'')+(cheese?cake(cx,cy):'')+(clock?face(kx,ky):'')+extra,p?[90,930,720,330]:[90,830,720,300],p?[60,260,780,1010]:[60,350,780,790])},
  ask=(c,sub,b,right,why)=>until('tea',c,sub,b,right,why);
 easel(1200,800,330,roomPic('living',''));cap('');clk();A.buzz();
 await chatWith('Noa',AV.friend,D?'I’ve found the kettle and my cups! I’m making dough for Shabbat, and Leah and Josh are coming. Will you come too, this afternoon?':'I’ve found the kettle and my cups! I’m making dough for Shabbat. Will you come this afternoon?',[{th:'',o:[['I’d love to','I’ll put the kettle on.'],['Yes please. Shall I bring something?','Only yourself. I’ll put the kettle on.']]}],'Go to Noa');if(gone())return;
 const spots=(...l)=>put('tnt',l.map(q=>TP(...q)).join('')),tap=(c,t='')=>{const q=pickOne(c,t,[]);if(shulFit)shulFit();return q},linger=ms=>wait(rewinding()?0:ms);
 S.t=1005;hall(1);clk();A.latch();
 if(m.mez){put('noa',N(1,385,640,600)+TP('ok',596,560,140,150,'The mezuzah I put up'));let q=pickOne('Noa: “Come in! Look, it’s still there.”','I touch the mezuzah and kiss my fingers.',[]);lookAt(450,860,1000);await q;if(gone())return;put('noa',N(3,420,640,600));A.good(3);cap('');await linger(900);if(gone())return}
 else{await okay('Noa: “Come in! Mind the boxes.”','“My mezuzot are still in their box. When you have a morning, will you help me put them up?”','I’d like that');if(gone())return}
 /* Daniel and Noa meet with friends. Sam */
 if(D){scene('ntab_g','<g id="tnt"></g>',[30,330,840,560]);spots(['josh',720,330,160,420,'Josh'],['leah',20,360,190,400,'Leah']);await tap('Leah and Josh are already in the kitchen.','I say hello.');if(gone())return;A.tone(660,.15,.05);spots();cap('Josh: “Good, another pair of hands.”','');await linger(1900);if(gone())return}

 /* ================= 1. Challah ================= */
 /* someone else may take it for her, with a bracha, when she asks me to (Kashrut 11:5) */
 scene(tnTab(),bag+bowl()+jug,[90,760,740,380],[60,350,780,790]);await okay('Noa: “The flour’s out. Will you take challah from my dough for me?”','It’s her dough, so I do it only because she asks.','Yes, let’s make it');if(gone())return;
 /* one stretch of work, with the talk going on over it: the flour, the water and the kneading. How much flour there is decides (Kashrut 11:6).
    Dough only once flour and water are together; best taken when it is kneaded (11:5) */
 const d=D?null:SINCE[m.dv],talk=d?['Noa, wiping her hands: '+d[0],d[1]]:m.shop?['Noa: “Those crackers you found were just right. Everyone asked where I got them.”','']:['Noa: “I’ve met three of my neighbours this week, and I can only remember one name.”',''];
 o.kg=+await byHand({...bake,say:'1 kg of flour in the bowl. Her card says when it’s enough to take challah.',sub:'I tip in more, or pour the water when that’s our dough.',
  back:()=>back(card()+plateL()),
  things:()=>[o.stage==='flour'&&o.kg<2.5?hand('flour',105,890,165,200,'The bag of flour',bag):null,o.stage==='flour'?hand('water',655,900,160,180,'The jug of water',`<g transform="translate(0 -12) scale(1)">${jug}</g>`):null,
   o.stage==='flour'?hand('knead',300,870,300,215,'The bowl of flour',bowl(),ui=>{helped('tea');ui.say('Dry flour isn’t dough yet. Challah taken now wouldn’t count. It needs flour and water together.','',1)}):hand('knead',300,820,300,265,'The dough',bowl(),ui=>{if(o.knead>3)return;o.knead++;A.noise(260,.18,.2,0,.8);
     if(o.knead===1)ui.say('It’s sticky and lumpy.','Push, fold, turn.');if(o.knead===2)ui.say(...talk);ui.draw();if(o.knead===4){ui.busy=1;ui.say('The dough is smooth.','');ui.wait(1100).then(()=>ui.done(String(o.kg)))}}),
   o.stage==='dough'&&o.knead>0&&o.knead<4?hand('bit',560,870,76,76,'A piece of the dough',lump(598,906,30)):null],
  places:k=>k==='bit'?{plate:[640,1050,190,110,'The plate for challah']}:{bowl:[300,840,300,240,'The bowl']},
  drop:(k,p,ui)=>{if(k==='bit'){helped('tea');ui.say('It may be done once there is dough, but it’s better to wait until it’s all kneaded together.','',1);return false}
   if(k==='flour'){o.kg+=.25;A.noise(900,.25,.12,0,1);const q=kind();ui.say(`${o.kg.toFixed(2)} kg. `+(q==='none'?'Under 1.25 kg is too little for challah. None is taken.':q==='without'?`Now I take challah. It isn’t certainly enough until ${TN_BRACHA} kg, so no bracha yet.`:'This is certainly enough, so challah is taken with its bracha.'),'');return true}
   if(kind()==='none'){ui.say('Noa: “That’s hardly a loaf, and I want challah for the whole of Shabbat. More flour!”','Her card says from 1.25 kg.');return false}
   A.pour();o.water=1;o.stage='dough';ui.say('I put my hands in.','Tap the dough.');return true}});if(gone())return;
 o.water=1;o.stage='dough';o.knead=4;o.br=kind()==='with';

 /* the bracha comes before separating, and only for a dough certainly big enough (Kashrut 11:5, 11:6) */
 const bit=()=>lump(560,866,34),BIT=()=>hand('bit',515,822,92,88,'A small piece of the dough',bit()),PL={plate:[640,1040,195,125,'The plate for challah']},
  bless=`<g transform="translate(112 890)" ${L}><path d="M0 0H170V176H0z" fill="#fffaf0"/><path d="M14 14H156V162H14z" fill="none" stroke="#c9a24f"/></g><text x="197" y="960" text-anchor="middle" direction="rtl" font-family="Frank Ruhl Libre,serif" font-size="38" font-weight="700" fill="#2a1c22">ברכה</text>${words(197,1010,'Bracha',32)}`,
  first=await byHand({...bake,say:'Now I take challah. What comes first?',sub:`${o.kg.toFixed(2)} kg of flour.`,back:()=>back(card()+bowl()+plateL()),things:()=>[hand('bless',112,890,170,176,'The bracha',bless,ui=>{if(!o.br){helped('tea');return ui.say(`This dough is under ${TN_BRACHA} kg of flour, so I take challah without a bracha.`,'',1)}A.page();ui.done('bless')}),BIT()],places:()=>PL,
   drop:(k,p,ui)=>{if(o.br){helped('tea');ui.say('The bracha comes first, and then I separate it.','',1);return false}ui.done('pull');return true}});if(gone())return;
 if(first==='bless'){cap('');await sayIt('tnChalla');if(gone())return;
  /* any amount is enough; the Rema's custom is a kezayit (Kashrut 11:4, 11:5) */
  await byHand({...bake,say:'Now I take a little from the dough and put it on the plate.',sub:'Any amount is enough. The custom is a piece about the size of an olive.',back:()=>back(card()+bowl()+plateL()),things:()=>[BIT()],places:()=>PL,drop:(k,p,ui)=>{ui.done('ok');return true}});if(gone())return}
 A.cloth();
 /* saying it is a custom many keep, not a duty (Kashrut 11:5) */
 scene(tnTab(),card()+bowl()+plateL()+lump(735,1084,32),[90,760,740,420]);await pickOne('There it is, on the plate.','Many people say “This is challah”. It isn’t required.',[['say','“This is challah”'],['set','Set it down quietly']]);if(gone())return;
 /* it isn't eaten: burnt, or wrapped and put in the bin (11:4, 11:5) */
 const room=`<rect x="-900" y="-900" width="2700" height="1300" fill="#efdcb8"/><g stroke="#d9c194" stroke-width="3">${[...Array(13)].map((_,i)=>`<path d="M${-180+i*100} 60V300"/>`).join('')}<path d="M-900 60H1800M-900 140H1800M-900 220H1800"/></g><path d="M-900 780H1800V2200H-900z" fill="#c99a62"/><path d="M-900 850H1800M-900 950H1800" stroke="#a87845" stroke-width="5"/><path d="M-900 330H1800V790H-900z" fill="#7f9877" ${L}/><path d="M-900 300H1800V344H-900z" fill="#c08a54" ${L}/><path d="M380 380H620V750H380z" fill="#8ba583" ${L}/><path d="M400 400H600V730H400z" fill="none" stroke="#5f7a59" stroke-width="4"/><circle cx="420" cy="565" r="9" fill="#e9c35a"/>`,
  oven=hot=>`<g ${L}><path d="M48 360H340V776H48z" fill="#dfe3e6"/><path d="M76 470H312V700H76z" fill="${hot?'#d9702c':'#3a3f48'}"/><path d="M92 440H296" stroke-width="12"/><path d="M76 600H312M76 640H312" stroke="#8b939b" stroke-width="5"/>${[100,150,238,288].map(x=>`<circle cx="${x}" cy="396" r="13" fill="#8b939b"/>`).join('')}</g>${hot?lump(194,690,17)+'<path d="M160 560q14 -22 0 -44M194 560q14 -22 0 -44M228 560q14 -22 0 -44" stroke="#ffd98a" stroke-width="6" fill="none"/>':''}`,
  bin=in1=>`<ellipse cx="750" cy="846" rx="96" ry="14" fill="#3a2417" opacity=".3"/><g ${L}><path d="M664 620H836L820 842H680z" fill="#5d7f96"/><path d="M656 ${in1?620:598}Q750 ${in1?540:560} 844 ${in1?620:598}L840 622H660z" fill="#7b9db3"/><path d="M690 842h46v16h-46z" fill="#33404a"/></g>`,
  tray=`<g ${L}><path d="M600 268H842L820 300H622z" fill="#9aa4ac"/><path d="M622 268q4 -44 46 -44t46 44zM728 268q4 -44 46 -44t46 44z" fill="#e7c27e"/><path d="M648 240l18 10M676 238l16 12M754 240l18 10M782 238l16 12" stroke-width="3"/></g>`;
 const gone1=await byHand({W:900,H:900,bg:'#efdcb8',box:[30,130,840,740],say:'It’s challah now, and nobody eats it.',sub:'Where does it go?',
  back:()=>room+oven(o.went==='burn')+bin()+tray+`<g ${L}><ellipse cx="450" cy="292" rx="84" ry="22" fill="#fdf6e6"/></g>`+covered(175,232,.72),
  things:()=>o.went?[]:[hand('bit',395,225,110,90,'The piece of challah',lump(450,276,32))],places:()=>({burn:[60,430,270,300,'The floor of the oven'],bin:[655,590,190,240,'The bin, wrapped up first'],tray:[590,190,260,112,'The tray with the loaves'],bowl:[70,160,215,150,'Beside the dough, for later']}),
  drop:(k,p,ui)=>{if(p==='tray'){helped('tea');ui.say('It’s challah now, and it isn’t eaten.','It can’t be baked with the loaves.',1);return false}if(p==='bowl'){helped('tea');ui.say('Someone might eat it by mistake if it’s left about.','',1);return false}
   o.went=p;ui.busy=1;if(p==='burn'){A.noise(300,.6,.16,0,.6);ui.say('It goes on the floor of the oven by itself, not on a baking tray.','Now the rest of the dough can be baked and eaten.')}else{A.leaf();A.cloth();ui.say('I wrap it up nicely, and then it goes in the bin.','Now the rest of the dough can be baked and eaten.')}ui.wait(2600).then(()=>ui.done(p));return true}});if(gone())return;A.good(3);

 /* ================= 2. Meat and milk ================= */
 /* chicken is waited after like meat (Kashrut 26:2); my family's hours, counted in full by the clock (26:3) */
 S.t=1040;A.cloth();
 /* someone there to remind me, so I may eat before Mincha (Tefila 24:6) */
 table(1,1);await okay('Noa: “While it rises: tea with milk? And I’ve made cheesecake.”',D?'“Eat something. I’ll remind you about Mincha.”':'','“Let me think about lunch”');if(gone())return;
 /* first what we do at home: said once, kept, and said back the next time */
 let fam=LS.get('wait_'+S.who,0);const knew=TN_CUSTOMS.includes(fam);
 if(!knew){table(1,1);fam=+await pickOne('In my family we wait…','How long after meat do we wait before milk?',TN_CUSTOMS.map(h=>[String(h),h+' hours']));if(gone())return;LS.set('wait_'+S.who,fam)}
 const L4=TN_LUNCH[fam],lunch=+await kept(async()=>L4[Math.random()*L4.length|0]),free=lunch+fam*60;if(gone())return;
 const had=`I had chicken for lunch, at ${tn_hm(lunch)}.`;
 {let h=0;await byHand({W:900,H:900,bg:'#b9824c',box:[120,120,660,660],say:`${had} In my family we wait ${fam} hours after meat before milk.`,sub:'I tap the clock an hour at a time, to when I may have milk.',
   back:()=>`<rect x="-900" y="-900" width="2700" height="1540" fill="#efdcb8"/><path d="M-900 640H1800V2200H-900z" fill="#b9824c" ${L}/><path d="M-900 664H1800" stroke="#dcaa74" stroke-width="9"/>`,
   things:()=>[hand('clock',230,170,440,500,'The clock',`<g transform="translate(450 690) scale(2.75)"><g transform="translate(0 0)">${face(0,0,lunch+h*60)}</g></g>${words(450,760,tn_hm(lunch+h*60),64,'#fff6e2')}`,ui=>{h=h>6?0:h+1;A.tick();A.tone(700,.05,.04);ui.draw()})],
   bar:()=>h?[`“Milk from ${tn_hm(lunch+h*60)}”`,ui=>{if(h===fam)return ui.done('ok');helped('tea');h=0;ui.say(`Chicken counts as meat. I count ${fam} full hours from ${tn_hm(lunch)}.`,'',1);ui.draw()}]:null});if(gone())return}
 const may=S.t>=free,gap=S.t-lunch;
 /* milk now, or the slice wrapped for later */
 await byHand({W:900,H:1350,bg:'#b9824c',box:deep(80,800,760,400),say:`It’s ${clock()}. I may have milk from ${tn_hm(free)}.`,sub:'Where do I put my slice of cheesecake?',back:()=>back(covered(190,900,.42)+face(690,985)+dish(420,1108)+`<g ${L}><path d="M585 1080L800 1072L822 1132L570 1142z" fill="#d4dade"/><path d="M600 1090L640 1134M680 1082L700 1136M750 1078L788 1130" stroke="#a9b3ba" stroke-width="3"/></g>`+tagW(420,1162,'My plate',26)+tagW(700,1162,'For later',26)),
  things:()=>[hand('cake',150,1010,190,95,'My slice of cheesecake',dish(240,1055)+slice(240,1050))],places:()=>({plate:[320,1062,200,104,'My plate, now'],foil:[575,1066,245,104,'The foil, for later']}),
  drop:(k,p,ui)=>{if((p==='plate')===may){A.cloth();ui.done(p);return true}helped('tea');ui.say(may?`It’s been more than ${fam} hours since ${tn_hm(lunch)}. I may.`:`It’s only been ${gap/60|0} hours and ${gap%60} minutes. I wait until ${tn_hm(free)}.`,'',1);return false}});if(gone())return;
 if(!may){table(0,1);await okay('“Black for me, please. I had chicken at lunch.”',`Noa: “Then your slice is wrapped, for after ${tn_hm(free)}.”`,'“Thank you”');if(gone())return}

 /* tea, and the bracha before it */
 const t=await byHand({W:900,H:1350,bg:'#b9824c',box:deep(90,800,720,400),say:'Noa: “Which tea?”',sub:'',back:()=>back(may?dish(450,1160)+slice(450,1155):''),things:()=>[hand('roo',170,900,210,220,'Rooibos',`<ellipse cx="270" cy="1110" rx="92" ry="12" fill="#3a2417" opacity=".3"/><g style="filter:hue-rotate(-75deg) saturate(1.3)">${pic('tea_tin',180,930,178,178*META.tea_tin[1]/META.tea_tin[0])}</g>`+tagW(270,1124,'Rooibos',28),ui=>{A.leaf();ui.done('roo')}),hand('mint',540,890,210,230,'Mint from the garden',`<ellipse cx="640" cy="1110" rx="74" ry="11" fill="#3a2417" opacity=".3"/>${(()=>{const[w,h]=META.hv_mint,H=150;return pic('hv_mint',640-H*w/h/2,1112-H,H*w/h,H)})()}`+tagW(640,1124,'Mint',28),ui=>{A.leaf();ui.done('mint')})]});if(gone())return;drink=t;const same=m.tea===t;remember('tea',t);
 let P0=t==='roo',SL=P0?[250,1190]:[250,1075],MY=P0?[585,1000,170,160]:[350,1000,150,140];const served=(n=0,x='')=>{table(0,0,1,(may?dish(...SL)+slice(SL[0],SL[1]-5,n):'')+(may&&P0?milk:'')+x+'<g id="tnt"></g>')},cupT=()=>spots(['cup',...MY,'My tea']);
 served();cupT();A.pour();await tap((same?'Noa: “The same as last time.” ':'')+(t==='roo'?(may?'Noa pours the rooibos, with a splash of milk.':'Noa pours the rooibos, black.'):'Noa picks a few mint leaves and pours the water over them.'),may?'The cheesecake has a thin base. Its bracha is Shehakol too, so one covers both. I tap my tea.':'I tap my tea, and say Shehakol.');if(gone())return;
 /* cheese is Shehakol (Berakhot 8:3); one bracha covers what else of its kind I have in mind (9:5). The cake is the food, so I hold it */
 spots();cap('');await sayIt('shehakol');if(gone())return;
 /* she has poured, and sits down with us again */
 sit=1;P0=false;SL=[250,1075];MY=[350,1000,150,140];
 /* what I say here is hers to use, when she has guests (team/designs/friday-evening.md) */
 const ask5=async n=>{served(n);const f=await under('Noa: “I’d love to have people here on a Friday evening, but I’ve never done it. What would you do first?”','',[['ask','Ask the people first'],['few','Start small, with three or four friends'],['food','Choose one thing you cook well']]);if(gone())return;remember('fri',f);
  served(n);cupT();await tap({ask:'“You’re right. I’ll ask them this week, before I change my mind.”',few:'“Three or four. I can do that. I have four chairs.”',food:'“My chicken soup. That’s settled, then.”'}[f],D?(f==='few'?'“And you three are the first.”':'“And you’re all coming.”'):f==='few'?'“And you’re one of them.”':'“And you’re coming.”');A.glug()};
 const bite=async(n,c,x='')=>{served(n);spots(['cake',SL[0]-90,SL[1]-60,180,110,'My cheesecake']);await tap(c,x);A.noise(1900,.12,.14,0,.9)};
 if(may){await bite(0,'I eat, and we talk.');if(gone())return;await ask5(1);if(gone())return;await bite(1,'“What did you put in it?”','Noa: “Lemon. My granny’s recipe.”');if(gone())return;await bite(2,'The last bite.');if(gone())return;
  /* afterwards Borei Nefashot for the cheesecake, and nothing more for tea that was sipped (Sam, 31 December) */
  cap('');served(3);await new Promise(f=>{after('my cheesecake',()=>{document.body.className='pan sh';f()});document.body.className='pan sh';shulFit()});if(gone())return}
 else{served();cupT();await tap('We sit and talk.','Another sip.');if(gone())return;A.glug();await ask5(0);if(gone())return}
 served(3);cupT();await tap('I sipped my tea slowly, so nothing more is said for it.','I finish my cup.');if(gone())return;A.clink&&A.clink();

 /* ================= 3. Mincha, for Daniel ================= */
 if(D){
  S.t=1090;A.tone(880,.12,.08);
  /* from a little after midday (Tefila 24:3); finished before sunset (24:4) */
  const sky=(x,c1,n,sun)=>`<path d="M${x} 130H${x+260}V520H${x}z" fill="${c1}" ${L}/>${sun}<path d="M${x} 520V470Q${x+60} 440 ${x+130} 462T${x+260} 446V520z" fill="#5f7a59" ${L}/>`+tagW(x+130,536,n,32),son=(x,y)=>`<g stroke="#f0a93a" stroke-width="8" stroke-linecap="round">${[...Array(8)].map((_,i)=>`<path d="M${x} ${y-58}v-18" transform="rotate(${i*45} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="42" fill="#ffd257" ${L}/>`;
  await byHand({W:900,H:700,bg:'#efdcb8',box:[20,110,860,500],say:`Noa: “It’s ${clock()}. You asked me to remind you about Mincha.”`,sub:'When is its time?',back:()=>'',things:()=>[hand('morn',30,130,260,460,'The morning',sky(30,'#ffe3b8','Morning',son(110,400)),ui=>{helped('tea');ui.say('The morning has Shacharit. Mincha comes after midday.','',1)}),hand('aft',320,130,260,460,'After midday, until sunset',sky(320,'#a9dcf5','Afternoon',son(480,250)),ui=>{ui.done('aft')}),hand('night',610,130,260,460,'The night',sky(610,'#22305e','Night','<path d="M760 210a52 52 0 1 0 40 90a62 62 0 0 1 -40 -90z" fill="#fff6d8"/><g fill="#fff6d8"><circle cx="670" cy="190" r="5"/><circle cx="700" cy="330" r="4"/><circle cx="836" cy="220" r="5"/></g>'),ui=>{helped('tea');ui.say('Mincha is the afternoon prayer. I try to finish it before sunset.','',1)})]});if(gone())return;A.good(2);
  const[w,H]=META.m_stand,kit=(x=450,y=1010,i='')=>{const h=tallAt('nr_kit','m_stand',x,y,1);view('nr_kit',450,`<ellipse cx="${x}" cy="${y}" rx="${h*.16}" ry="14" fill="#3a2417" opacity=".25"/>${pic('m_stand',x-h*w/H/2,y-h,h*w/H,h)}${i}<g id="tnt"></g>`);aimW(450,740,540,700,'#f0dcb6','#c99a62')},
   chair=`<g ${L} transform="translate(-115 -186)"><ellipse cx="690" cy="1196" rx="86" ry="13" fill="#3a2417" opacity=".25" stroke="none"/><path d="M632 870Q690 846 748 870L742 1030H638z" fill="#c08a54"/><path d="M658 890V1020M690 884V1020M722 890V1020" fill="none"/><path d="M622 1030H758L766 1062H614z" fill="#d9a870"/><path d="M626 1062V1194M754 1062V1194M650 1062V1160M730 1062V1160" stroke-width="13" stroke="#8a5a34"/></g>`;
  {let c='How do I say the Amidah?',s2=`The sun sets at ${tn_hm(TN_SUNSET)} this evening.`;for(;;){kit(375,1010,chair+`<g ${L}><ellipse cx="450" cy="1080" rx="60" ry="15" fill="#fff6e2" opacity=".55"/></g>`);spots(['sit',505,714,146,250,'The chair'],['stand',385,1020,130,110,'The floor, standing']);q1=await tap(c,s2);if(gone())return;if(q1==='stand')break;if(q1!=='sit')continue;A.no();wrongCap();helped('tea');c='The Amidah is said standing, with my feet together, and without leaning on anything.';s2=''}}
  kit();A.page();cap('');await sayIt('tnAshrei');if(gone())return;
  /* three steps forward (Tefila 17:2) */
  const ST=[[450,1010],[450,985],[450,960],[450,935]];
  for(let i=0;i<3;i++){kit(...ST[i]);spots(['step',385,ST[i+1][1]-70,130,110,'A step forward']);await tap(i?['','Two.','Three.'][i]:'I take three steps forward.',i?'':'Tap the floor in front of me.');if(gone())return;A.step()}
  kit(...ST[3]);cap('');await sayIt('tnMincha');if(gone())return;
  kit(...ST[3]);spots(['out',150,640,150,420,'The door']);await tap('I finish Mincha with the sun still up.','I say goodbye, and go to the door.');if(gone())return;A.latch()}

 hall(1);clk();const out=[m.mez?'My mezuzah is in her doorway.':'Her mezuzot are still in their box.',`I took challah from her dough, ${o.br?'with':'without'} a bracha.`,may?'My wait after chicken was over, so I had cheesecake.':`After my chicken, milk waits until ${tn_hm(free)}.`,...(D?['I davened Mincha before sunset.']:[]),'I’m invited for a Friday evening.'];
 yearEnd('Tea with Noa',out,'Have tea again',()=>teaAt(S.who))}
function teaAt(who,tale){run++;S=fresh(who,2);S.yr='tea';S.tale=tale;S.pose='up';F().dressed=1;busy=false;tx=null;clearHint();$('#title').classList.remove('on');$('#lids').className='open';teaTime()}
