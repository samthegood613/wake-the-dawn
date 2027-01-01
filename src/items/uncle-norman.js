/* ===== UNCLE NORMAN AND THE MOUNTAIN =====
   Sam, 31 December 2026: "The sea and the mountain: maybe this comes up at Sheva Brachot, that one of the guests has come from overseas, and maybe it's Uncle Norman, and we
   discuss him saying the bracha on the sea or the mountain."
   Peninei Halacha, Berakhot (the Hebrew site, 1 January 2027):
   15:2 mountains that stand very high over what is round them: Oseh Ma'aseh Vereshit, once in thirty days.
   15:4 "המתגורר סמוך לים... כיוון שאין לו בראייתו חידוש, אינו מברך", "וכן הדין לגבי המתגוררים סמוך להר גבוה". And "הנמצא רחוק מהנוף המיוחד או שעננים מטשטשים את מראהו...
   לא יברך עליה. ואם למחרת יתקרב אליו ויראה אותו היטב, תיחשב לו ראייתו כראייה חדשה": so cloud on the way from the airport doesn't count, and the morning does.
   The sea isn't here: on the ocean there is another bracha (15:2), and two sights seen together have one (15:3).
   normAsks(gone,hall,nm)   at the table on the evening of sheva brachot
   normSees(gone)           the next morning, at the pond */
async function normAsks(gone,hall,nm){
 await okay('Uncle Norman: “I still haven’t seen Table Mountain. It was under a cloud all the way from the airport.”','','“Then you have a bracha to say”');if(gone())return;
 hall.tags={rb:nm('rb')};shevaHall(hall,2200);
 await okay('The Rabbi: “Oseh Ma’aseh Vereshit. We say it on a great mountain if we haven’t seen it for thirty days. Somebody who lives beside it doesn’t say it.”','Peninei Halacha, Berakhot 15:2 and 15:4','Go on');if(gone())return;
 const K=['norm','noa','ezra'];hall.tap=K;hall.tags=Object.fromEntries(K.map(k=>[k,nm(k)]));shevaHall(hall,2080);
 await until('wed','Tomorrow the cloud may lift. Who says the bracha?','Noa and Ezra live in Cape Town.',[],'norm',{noa:'Noa lives beside the mountain, and she sees it every day.',ezra:'Ezra lives beside the mountain, and he sees it every day.'});if(gone())return;
 hall.tap=[];hall.tags={norm:nm('norm')};shevaHall(hall,1907);
 await okay('Uncle Norman: “Will you show me where to stand?”','','“In the morning, at the pond”');hall.tags={}}
/* the tablecloth: it lies along the top and hangs over the front */
const CLOUDN=(()=>{const P=[[250,178,46,20],[318,160,60,26],[400,142,70,30],[486,136,76,33],[574,132,78,34],[662,126,80,35],[744,128,70,36],[806,152,56,30],[858,176,44,20],[446,172,90,26],[560,172,100,28],[680,168,100,30],[776,182,70,20]];
 return`<g id="cldn" pointer-events="none" style="transition:transform 3.4s ease-in,opacity 3.4s ease-in"><g fill="#b9b6c9" opacity=".8" transform="translate(4 9)">${P.map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`).join('')}</g><g fill="#fbf7ef">${P.map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`).join('')}</g><g fill="none" stroke="#8d8aa6" stroke-width="2" stroke-linecap="round" opacity=".55"><path d="M352 150q28 -26 66 -18M470 128q40 -24 84 -8M632 120q36 -24 80 -6M420 178q40 14 84 2M600 180q44 14 92 0M746 156q30 10 58 0"/></g></g>`})();
/* the same cloud at dusk, behind the bars of the hall's window, for as long as he hasn't seen the mountain */
const DUSKN=(id,X,Y,x,y,a,b,f,g)=>`<defs><clipPath id="${id}">${X.map(([p,q])=>Y.map(([r,t])=>`<rect x="${p}" y="${r}" width="${q-p}" height="${t-r}"/>`).join('')).join('')}</clipPath></defs><g clip-path="url(#${id})"><g opacity=".9" style="filter:blur(3px)" transform="translate(${x} ${y}) scale(${a} ${b})">${CLOUDN.replace('id="cldn"','').replace('#fbf7ef',f).replace('#b9b6c9',g).replace('#8d8aa6','#4d4974')}</g></g>`,
 duskHall=()=>DUSKN('dkn',[[508,547],[552,595],[636,704],[709,777],[782,848],[853,920],[925,992],[997,1064],[1108,1148],[1153,1196]].map(q=>q.map(x=>x*1.612)),[[330,770]],646,352,1.34,1.22,'#a79fc2','#5f5b8a'),
 duskWide=()=>DUSKN('dkw',[[306,398],[408,482],[490,564],[624,712],[722,822],[829,935],[946,1027],[1090,1162],[1172,1246],[1256,1342]].map(q=>q.map(x=>100+x/2)),[[330,358.5],[365.5,410],[416,490],[494,530]],200,366,.62,.64,'#d3bed6','#8b7fa8');
async function normSees(gone){const K='wed';let cloud=1,lifting=0;S.t=565;
 /* on a small phone the picture stands lower, with more sky, so that the words don't lie on the mountain */
 const Z=vh<620?140:0,sky=`<rect x="-900" y="-1500" width="2900" height="1510" fill="#6aa3df"/><rect x="-900" y="726" width="2900" height="1500" fill="#c48a56"/>`,
  who2=()=>whoAt('pond','bm_norm',556,622)+whoAt('pond','m_stand',708,622);
 const lift=()=>{if(lifting)return;lifting=1;const e=$('#cldn');if(e&&!rewinding()){e.style.transform='translate(190px,-34px)';e.style.opacity=0}A.noise(420,3,.05,0,.6);
   setTimeout(()=>{cloud=0;if(gone()||!$('#cldn'))return;$('#cldn').remove();cap('The cloud has lifted.','I show him the mountain.');shulFit()},rewinding()?0:3300)};
 await fastNext(gone,565,()=>{});if(gone())return;
 const t=setTimeout(()=>!gone()&&lift(),rewinding()?0:6500);
 await byHand({W:1100,H:733+Z,full:1,box:[430,0,380,733+Z],say:`In the morning ${S.who==='w'?'Daniel and I bring':'I bring'} Uncle Norman to the pond.`,sub:'The mountain is over there.',
  back:()=>`<g transform="translate(0 ${Z})">${sky+pic('pond',0,0,1100,733)+(cloud?CLOUDN:'')+who2()}</g>`,
  things:()=>[{k:'mt',x:430,y:104+Z,w:380,h:116,name:'Table Mountain',tap:ui=>{if(!cloud){clearTimeout(t);A.good(3);return ui.done('seen')}if(lifting)return ui.say('The cloud is lifting.');ui.say('He can’t see the mountain under the cloud, so it isn’t time for the bracha yet.','Peninei Halacha, Berakhot 15:4',1);helped(K);setTimeout(()=>!gone()&&lift(),1600)}}]});clearTimeout(t);if(gone())return;
 cloud=0;const day=()=>box7(1100,733,sky+pic('pond',0,0,1100,733)+who2(),[430,100,380,560],1);
 await fastNext(gone,566,()=>{day();cap('')});if(gone())return;
 await kept(()=>new Promise(f=>{const P=[SAY.maaseh.ph[0],SAY.maaseh.ph[1]];cap('Uncle Norman says the bracha.');panel(`<div class="page wdp sv7"><small>${SAY.maaseh.n}</small>${P.map(([a,b,c])=>`<p class="he">${a}</p><p class="tl">${b}</p><p class="tr">${c}</p>`).join('')}</div><button class="btn" data-am>Amen</button>`);A.tone(392,.6,.07,0,'triangle');on('[data-am]',()=>{A.good(4);$('#panel').innerHTML='';f('ok')})}));if(gone())return;
 day();await okay('Uncle Norman stays and looks for a long time.','','Walk home')}
