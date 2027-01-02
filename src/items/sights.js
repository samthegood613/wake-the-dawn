/* ===== SIGHTS: now and then something happens outside that has its own bracha =====
   Sam: "Brachot on what we see are like QuickTime events that come up randomly in the game".
   It never interrupts: only when I'm free to walk about, at home after davening or in town on a free afternoon. At most one in a sitting.
   I can tap it while it's there. If I let it pass, it just goes, and may come again another time.
   Halachah: Peninei Halacha, Berakhot chapter 15 (Birchot HaRe'iyah), in Hebrew. Each rule has its section beside it.
   15:1 "when there's a doubt whether a sight is one the Sages meant, we don't say it", so the sea and the mountain are not here: someone who lives in
   Cape Town may see them all the time (15:4). That is a question for Sam.
   The Hebrew of each bracha is the Koren Shalem Siddur, Ashkenaz (Sefaria), with PH's words.
   Good smells are chapter 14. 14:1 a bracha before I enjoy a good smell, and none after. Minei Besamim counts for every kind, so it is the one to say when there's a doubt.
   14:4 a plant that isn't grown for its smell gets a bracha once I go up to it on purpose to smell it, and I do.
   14:5 a bush counts as a tree when its stem lasts from year to year, its leaves grow from the stem, and the stem is hard: Atzei Besamim. A soft stem, with leaves that come from the root or a plant sown each year: Isbei Besamim.
   Between the two, and mint, which he names: Minei Besamim. Atzei and Isbei don't count for each other. He names the narcissus. Buchu he doesn't: it has his three signs. That is a question for Sam.
   sight(k) shows one at once, for tests: lightning, thunder, rainbow, blossom, buchu, narcissus, mint */
const BLESSED=[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'];
Object.assign(SAY,{
 maaseh:{plain:1,n:'Oseh Ma’aseh Vereshit',he:'עושה מעשה בראשית',ph:[BLESSED,['עוֹשֶׂה מַעֲשֵׂה בְרֵאשִׁית.','oseh ma’aseh vereshit.','who does the work of creation.']]},
 koach:{plain:1,n:'Shekocho Ugevurato',he:'שכוחו וגבורתו',ph:[BLESSED,['שֶׁכֹּחוֹ וּגְבוּרָתוֹ מָלֵא עוֹלָם.','shekocho ugevurato male olam.','whose power and might fill the world.']]},
 keshet:{plain:1,n:'Zocher Habrit',he:'זוכר הברית',ph:[BLESSED,['זוֹכֵר הַבְּרִית וְנֶאֱמָן בִּבְרִיתוֹ וְקַיָּם בְּמַאֲמָרוֹ.','zocher habrit vene’eman bivrito vekayam bema’amaro.','who remembers the covenant, is faithful to it, and keeps His word.']]},
 ilanot:{plain:1,n:'Birkat Ha’ilanot, on blossoming trees',he:'ברכת האילנות',ph:[BLESSED,['שֶׁלֹּא חִסַּר בְּעוֹלָמוֹ כְּלוּם','shelo chiser be’olamo kelum,','who has left nothing lacking in His world,'],['וּבָרָא בוֹ בְּרִיּוֹת טוֹבוֹת וְאִילָנוֹת טוֹבִים','uvara vo briyot tovot ve’ilanot tovim','and made in it good creatures and good trees,'],['לְהַנּוֹת בָּהֶם בְּנֵי אָדָם.','lehanot bahem benei adam.','for people to enjoy.']]}});
Object.assign(SAY,{
 atzei:{plain:1,n:'Atzei Besamim',he:'עצי בשמים',ph:[BLESSED,['בּוֹרֵא עֲצֵי בְשָׂמִים.','borei atzei vesamim.','who creates fragrant trees.']]},
 isbei:{plain:1,n:'Isbei Besamim',he:'עשבי בשמים',ph:[BLESSED,['בּוֹרֵא עִשְׂבֵי בְשָׂמִים.','borei isbei vesamim.','who creates fragrant plants.']]},
 minei:{plain:1,n:'Minei Besamim',he:'מיני בשמים',ph:[BLESSED,['בּוֹרֵא מִינֵי בְשָׂמִים.','borei minei vesamim.','who creates the many kinds of spices.']]}});
const today=()=>new Date().toDateString(),skyLog=()=>LS.get('sights',{}),skySet=o=>LS.set('sights',{...skyLog(),...o}),daylight=()=>S.t>=360&&S.t<1080;
/* b: the bracha. no: the other choices, and why not. may: whether it can come by itself. done: I've said it, and wouldn't say it again just now, and said is why */
const SIGHTS={
 /* 15:7 lightning first gets Oseh Ma'aseh Vereshit and thunder Shekocho. Once a day each. It's said straight away. 15:6 either bracha counts */
 lightning:{b:'maaseh',t:'Lightning!',h:'Lightning',s:9,why:'I’ve seen lightning. Its bracha is Oseh Ma’aseh Vereshit. I say it straight away, and once covers the whole day.',
  no:[['koach','Either would count. For lightning the better one is Oseh Ma’aseh Vereshit. Shekocho is for the more frightening things, like thunder.'],['keshet','Zocher Habrit is for a rainbow.']],
  may:L=>L.lightning!==today(),done:L=>L.lightning===today(),said:'I’ve already said the bracha on lightning today. Once covers the whole day.'},
 thunder:{b:'koach',t:'Thunder!',h:'Thunder',s:9,why:'That’s thunder. It’s a frightening sound, and its bracha is Shekocho Ugevurato. I say it straight away, and once covers the whole day.',
  no:[['maaseh','Either would count. Thunder is frightening, so the better one is Shekocho Ugevurato.'],['keshet','Zocher Habrit is for a rainbow.']],
  may:L=>L.thunder!==today(),done:L=>L.thunder===today(),said:'I’ve already said the bracha on thunder today. Once covers the whole day.'},
 /* 15:10 every rainbow, even within thirty days. A short look is enough */
 rainbow:{b:'keshet',t:'A rainbow over the mountain.',h:'A rainbow',s:14,why:'A rainbow is a sign of Hashem’s promise to Noach that there won’t be another flood. Its bracha is Zocher Habrit, each time I see one. Then I don’t go on staring.',
  no:[['maaseh','That’s for lightning, seas and mountains. A rainbow has a bracha of its own, about the promise.'],['koach','That’s for thunder and other frightening things. A rainbow has a bracha of its own.']],
  may:()=>daylight()},
 /* 15:8 fruit trees in blossom, better two than one. South of the equator they blossom in Tishrei, and that is when it's said */
 blossom:{b:'ilanot',t:'The fruit trees are in blossom.',h:'Blossom',s:14,why:'These are fruit trees, in flower after the winter. There’s a bracha for seeing them. Here in the south that’s in Tishrei, in our spring.',
  no:[['haetz','That’s for eating the fruit. These are still flowers, and there’s a bracha for seeing them.'],['keshet','That’s for a rainbow. Fruit trees in blossom have a bracha of their own.']],
  may:L=>daylight()&&hebrew(capeMorning()).m===7&&L.blossom!==hebrew(capeMorning()).y},
 /* smell: I feel the stem, and it says what I find */
 buchu:{b:'atzei',t:'Buchu, in flower beside the path.',h:'Buchu',s:16,smell:'The stem is hard wood. It stays all year, and the leaves grow from it.',why:'A bush like this counts as a tree. The bracha is Atzei Besamim.',
  no:[['isbei','Isbei Besamim is for soft plants, and it doesn’t count for a bush. This stem is wood.'],['minei','Minei Besamim would count. But this is wood, so it has its own bracha.']],may:L=>daylight()&&L.buchu!==today()},
 narcissus:{b:'isbei',t:'Narcissus, in flower beside the path.',h:'Narcissus',s:16,smell:'The stem is soft and green. The leaves come straight up from the root.',why:'So it isn’t a tree. The bracha is Isbei Besamim.',
  no:[['atzei','Atzei Besamim is for trees and bushes, and it doesn’t count for this. The stem is soft.'],['minei','Minei Besamim would count. But this is a soft plant, so it has its own bracha.']],may:L=>daylight()&&L.narcissus!==today()&&[5,6,7,8].includes(new Date(capeMorning()*864e5).getUTCMonth())},
 mint:{b:'minei',t:'Mint, growing beside the path.',h:'Mint',s:16,smell:'The stem is soft, but the leaves grow from it.',why:'It’s between the two. When there’s a doubt I say Minei Besamim, because it counts for every kind.',
  no:[['atzei','The stem isn’t hard. When there’s a doubt I say the one that counts for every kind.'],['isbei','The leaves don’t come from the root. When there’s a doubt I say the one that counts for every kind.']],may:L=>daylight()&&L.mint!==today()}};

/* ----- what it looks like: a window on what's outside ----- */
const HILL='<path d="M0 120L40 112 78 70 96 66 190 66 208 74 232 98 262 86 300 108V170H0Z" fill="#41506e" stroke="#1d1830" stroke-width="2"/><path d="M0 140Q80 120 160 138T300 132V170H0Z" fill="#4f7048" stroke="#1d1830" stroke-width="2"/>';
const skyOf=(a,b)=>`<linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="300" height="170" fill="url(#skyg)"/>`;
const CLOUD=(x,y,k,c)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 30Q-4 14 14 14Q16-4 38 0Q52-12 68 2Q92-2 94 18Q112 18 108 34Q60 44 0 30Z" fill="${c}"/>`;
const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 60Q-2 30 -4 14L-26 -8M-4 22L22 -6M-3 10L0 -22" fill="none" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/>${[[-30,-14],[-12,-30],[6,-34],[26,-14],[14,-20],[-20,0],[-4,-10],[30,2],[10,0],[-34,6],[2,-46],[-18,-44],[22,-34]].map(([a,b],i)=>`<g transform="translate(${a} ${b})">${[0,72,144,216,288].map(r=>`<ellipse cy="-4.5" rx="3.6" ry="5" fill="${i%3?'#fff4f6':'#f6c3d2'}" transform="rotate(${r})"/>`).join('')}<circle r="2" fill="#e0a63c"/></g>`).join('')}</g>`;
/* one plant, close up. Two things on it can be tapped: the stem, and the leaves or flowers */
const plantArt=(k,on)=>{const ink='stroke="#33251c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',at=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${c}</g>`,
  leaf=c=>`<path d="M0 0Q9 -7 20 0Q9 7 0 0Z" fill="${c}" ${ink}/><path d="M2 0H16" stroke="#33402a" stroke-width="1" opacity=".6"/>`,
  star=`${[0,72,144,216,288].map(r=>`<path d="M0 0Q6 -8 0 -14Q-6 -8 0 0Z" fill="#f3c9dc" ${ink} stroke-width="1.5" transform="rotate(${r})"/>`).join('')}<circle r="3" fill="#b5527f"/>`;
 let stem='',top='';
 if(k==='buchu'){const B=[[150,182,150,128],[150,132,112,84],[150,126,190,80],[150,128,150,66],[112,84,84,58],[112,84,122,50],[190,80,176,46],[190,80,220,56]];
  stem=B.map(([a,b,c,d],i)=>`<path d="M${a} ${b}L${c} ${d}" stroke="#33251c" stroke-width="${i?i<4?11:8:19}" stroke-linecap="round"/>`).join('')+B.map(([a,b,c,d],i)=>`<path d="M${a} ${b}L${c} ${d}" stroke="#8a5f3c" stroke-width="${i?i<4?7:4:14}" stroke-linecap="round"/>`).join('')+'<path d="M146 176q-3 -14 2 -28M154 170q2 -10 0 -22" stroke="#5a3a22" stroke-width="2" fill="none"/>';
  top=B.slice(1).map(([a,b,c,d])=>[.35,.6,.85,1].map((f,i)=>{const x=a+(c-a)*f,y=b+(d-b)*f,q=Math.atan2(d-b,c-a)*57.3;return at(x,y,q+50,.95,leaf(i%2?'#6f9a56':'#83ab62'))+at(x,y,q-50,.95,leaf(i%2?'#83ab62':'#5f8a4c'))}).join('')).join('')+[[84,54],[122,44],[150,60],[176,40],[222,52],[100,72],[204,68]].map(([x,y],i)=>at(x,y,i*20,.95,star)).join('')}
 if(k==='narcissus'){const F=[[118,62],[152,44],[186,66]];
  top=[[132,-26],[140,-12],[162,10],[170,24]].map(([x,r])=>`<path transform="rotate(${r} ${x} 184)" d="M${x-6} 184Q${x-9} 120 ${x} 92Q${x+9} 120 ${x+6} 184Z" fill="#5f8f4e" ${ink}/>`).join('');
  stem=F.map(([x,y],i)=>`<path d="M${146+i*5} 184Q${146+i*5} 120 ${x} ${y}" fill="none" stroke="#33251c" stroke-width="11" stroke-linecap="round"/><path d="M${146+i*5} 184Q${146+i*5} 120 ${x} ${y}" fill="none" stroke="#8dbb62" stroke-width="7" stroke-linecap="round"/>`).join('');
  stem=top+stem;top=F.map(([x,y],i)=>at(x,y,i*13-10,1.25,[0,60,120,180,240,300].map(r=>`<path d="M0 0Q10 -11 0 -23Q-10 -11 0 0Z" fill="#fffdf3" ${ink} stroke-width="1.6" transform="rotate(${r})"/>`).join('')+`<circle r="7.5" fill="#f0a33a" ${ink} stroke-width="1.6"/><circle r="3.5" fill="#c9701f"/>`)).join('')}
 if(k==='mint'){const L=c=>`<path d="M0 0L7 -8 12 -8 16 -11 21 -9 26 -10 30 -6 36 -5 42 0 36 5 30 6 26 10 21 9 16 11 12 8 7 8Z" fill="${c}" ${ink}/><path d="M3 0H37M12 0l5 -6M12 0l5 6M21 0l5 -6M21 0l5 6" stroke="#2f5a34" stroke-width="1.4" fill="none"/>`;
  [[150,0],[108,-14],[194,15]].forEach(([x,r],j)=>{stem+=`<g transform="rotate(${r} 150 190)"><path d="M150 186V${j?84:62}" stroke="#33251c" stroke-width="11" stroke-linecap="round"/><path d="M150 186V${j?84:62}" stroke="#86b56a" stroke-width="7" stroke-linecap="round"/></g>`;
   top+=`<g transform="rotate(${r} 150 190)">${[130,104,80].slice(0,j?2:3).map((y,i)=>at(150,y+(j?6:0),-24,1-i*.14,L('#4f9a58'))+at(150,y+(j?6:0),204,1-i*.14,L('#63ab66'))).join('')}${at(150,j?84:60,-60,.55,L('#7cc07a'))+at(150,j?84:60,-120,.55,L('#7cc07a'))}</g>`})}
 return skyOf('#a9d3ea','#eef4e6')+'<path d="M0 118Q60 96 130 110T300 100V200H0Z" fill="#a9bd83"/><path d="M0 166Q80 156 160 164T300 160V200H0Z" fill="#a9805a" stroke="#33251c" stroke-width="2"/>'+(on?`<g class="tp" data-sm="stem" role="button" tabindex="0" aria-label="The stem">${stem}<rect x="106" y="128" width="88" height="64" fill="#0000"/><circle cx="150" cy="160" r="5" fill="#fff" stroke="#ffffff66" stroke-width="5"/></g><g class="tp" data-sm="leaf" role="button" tabindex="0" aria-label="The ${k==='mint'?'leaves':'flowers'}">${top}<rect x="62" y="18" width="176" height="106" fill="#0000"/><circle cx="150" cy="${k==='buchu'?92:76}" r="5" fill="#fff" stroke="#ffffff66" stroke-width="5"/></g>`:stem+top)};
const skyArt=k=>{if(SIGHTS[k].smell)return`<svg viewBox="0 8 300 176" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${plantArt(k)}</svg>`;
 const storm=k==='lightning'||k==='thunder';let s=storm?skyOf('#1f2340','#5a6080')+CLOUD(-10,4,1.3,'#3a3f5e')+CLOUD(120,0,1.6,'#464b6a')+CLOUD(220,18,1,'#353a58'):skyOf('#8cc4e8','#e8f2f4');
 if(k==='rainbow')s+=['#d9453b','#ee8a2e','#f4cf3a','#5ea64c','#3f86c9','#4a55a8','#7a4f9e'].map((c,i)=>`<path d="M${22+i*6} 150A${128-i*6} ${124-i*6} 0 0 1 ${278-i*6} 150" fill="none" stroke="${c}" stroke-width="6.4" opacity=".85"/>`).join('');
 s+=HILL;
 if(storm)s+='<path d="'+Array.from({length:26},(_,i)=>`M${(i*47)%310} ${30+(i*29)%110}l-6 16`).join('')+'" stroke="#cfd8ef" stroke-width="1.6" opacity=".55"/>';
 if(k==='lightning')s+='<path d="M182 20L158 70h18l-24 52 52-66h-20l22-36z" fill="#fff6b8" stroke="#e0a63c" stroke-width="2.5" stroke-linejoin="round"/>';
 if(k==='thunder')s+='<g fill="none" stroke="#f2ead2" stroke-width="4" stroke-linecap="round" opacity=".9"><path d="M106 62q-10 14 0 28M90 54q-18 22 0 44M194 62q10 14 0 28M210 54q18 22 0 44"/></g>';
 if(k==='blossom')s+=tree(70,96,1.2)+tree(216,100,1.1);
 return`<svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}<path d="M100 0V170M200 0V170" stroke="#8a5a34" stroke-width="3" opacity=".35"/></svg>`};
document.head.insertAdjacentHTML('beforeend',`<style>#sight{pointer-events:auto;position:absolute;left:50%;transform:translateX(-50%);z-index:4;width:min(300px,calc(100% - 48px));padding:7px;border-radius:18px;background:#8a5a34;border:2px solid #3a2210;box-shadow:0 10px 30px #000a;animation:sgin .5s}#sight svg{display:block;width:100%;height:min(150px,19vh);border-radius:11px}#sight b{display:block;color:#fff6e2;font-size:15px;line-height:1.25;padding:6px 2px 0}#sight span{display:block;margin:5px 0 1px;background:var(--gold);color:var(--goldink);border-radius:12px;padding:10px;font-weight:600;font-size:15px}@keyframes sgin{from{opacity:0}}
#sight.thunder{animation:sgin .3s,sgsh .38s .3s 3}@keyframes sgsh{25%,75%{transform:translateX(calc(-50% - 7px))}50%{transform:translateX(calc(-50% + 7px))}}#flash{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:3;animation:flash 1.1s}@keyframes flash{6%,30%{opacity:.75}18%,100%{opacity:0}}#sniff{display:block;width:100%;height:min(210px,30vh);border-radius:12px;overflow:hidden}@media(max-height:640px){#sniff.fl{height:16vh}}#sniff>g{transition:transform 1.1s;transform-origin:150px 70px}#sniff.in>g{transform:scale(2.1)}#sniff.in circle[r="5"]{display:none}#sniff .tp{cursor:pointer}</style>`);
const skySound=k=>{if(A.mute)return;
 if(k==='thunder'){A.noise(140,2.6,.6,0,.5,'lowpass',70);A.noise(90,1.8,.5,.5,.5,'lowpass',60);A.noise(600,.3,.2,0,.7)}
 else if(k==='lightning')A.noise(3000,.25,.1,0,.6);
 else if(SIGHTS[k].smell)A.bird();
 else if(k==='rainbow')[523,659,784].forEach((f,i)=>A.tone(f,.9,.05,i*.18));
 else A.bird()};

/* ----- when ----- */
/* free: nothing else is happening, and I can walk about. At home only after davening, so a new player's first morning is never broken into */
function skyFree(){const b=document.body.classList,f=F();if(document.hidden||S.yr||b.contains('pan')&&mode==='play'||b.contains('titl')||$('#end.on')||$('#late.on'))return false;
 if(mode==='shul')return!!(f.wan&&$('#tcar')&&$('#shul .tp')&&$('#panel [data-v=home]'));
 return mode==='play'&&(!LS.pr||!!f.wan)&&S.pose==='up'&&!busy&&tx==null&&!then&&!!f.davened&&!f.siddur&&clean()&&!S.want&&!early()&&$('#vista').style.display!=='block'&&!$('#panel').innerHTML}
/* the one that's showing, and the one I've opened. SKY.free counts the free seconds in this sitting, and SKY.wait is how many it takes */
const SKY=window.SKY={free:0,wait:90+Math.random()*180,had:false,up:null,open:null};
function skyGone(){SKY.up=null;$('#sight')&&$('#sight').remove();$('#flash')&&$('#flash').remove()}
function sight(k){const q=SIGHTS[k],b=document.body.classList;if(!q||SKY.up||SKY.open||b.contains('titl')||!(mode==='play'&&!b.contains('pan')||mode==='shul'&&$('#tcar')))return false;
 const u=SKY.up={k,run,mode,end:Date.now()+q.s*1000};
 const top=Math.max(62,...['#cap','#nxt'].map(s=>$(s).getBoundingClientRect()).filter(r=>r.height).map(r=>r.bottom))+8;
 $('#cap').insertAdjacentHTML('afterend',`<button id="sight" class="${k}" data-s="${k}">${skyArt(k)}<b role="status">${q.t}</b><span>${q.smell?'Stop and smell it':'Say the bracha'}</span></button>`);
 const e=$('#sight');e.style.top=Math.max(62,Math.min(top,innerHeight-148-e.offsetHeight))+'px';
 if(k==='lightning'&&!matchMedia('(prefers-reduced-motion:reduce)').matches){e.insertAdjacentHTML('beforebegin','<div id="flash"></div>');setTimeout(()=>$('#flash')&&$('#flash').remove(),1200)}
 A.on();skySound(k);
 e.onclick=x=>{x.stopPropagation();if(SKY.up!==u||mode==='play'&&busy)return;skyGone();skyOpen(k)};return true}
setInterval(()=>{const u=SKY.up;if(SKY.open&&SKY.open!==run){SKY.open=null;$('#shul').style.pointerEvents=''}
 if(u){if(Date.now()>u.end||run!==u.run||mode!==u.mode||(mode==='play'?document.body.classList.contains('pan'):!$('#shul .tp')))skyGone();return}
 const off=navigator.webdriver&&!SKY.auto; /* a test asks for one by name, or sets SKY.auto */
 if(off||SKY.had||SKY.open||mode==='title'||!skyFree())return;
 if((SKY.free+=.5)<SKY.wait)return;
 const L=skyLog(),ok=Object.keys(SIGHTS).filter(k=>SIGHTS[k].may(L)),rest=ok.filter(k=>!(L.seen||[]).includes(k)),from=rest.length?rest:ok;if(!from.length)return;
 const k=from[Math.random()*from.length|0];if(sight(k)){SKY.had=true;skySet({seen:[...(L.seen||[]).filter(q=>q!==k),k].slice(-2)})}},500);

/* ----- the bracha. Whatever was on the screen is put back afterwards, so nothing is lost ----- */
function skyOpen(k){const q=SIGHTS[k],p=$('#panel'),was={cls:document.body.className,cap:$('#cap').innerHTML,nodes:[...p.childNodes],busy,town:mode==='shul'},my=run;
 if(!was.town){tx=then=null;phase=0}
 SKY.open=my;busy=true;p.replaceChildren();$('#shul').style.pointerEvents='none';if(!was.town)cap('');
 const back=c=>{if(run!==my)return;SKY.open=null;shut();document.body.className=was.cls;p.replaceChildren(...was.nodes);$('#shul').style.pointerEvents='';busy=was.busy;$('#cap').innerHTML=c||was.cap;was.town&&shulFit&&shulFit()};
 if(q.done&&q.done(skyLog()))return back(q.said);
 const say=()=>{shut();recite(q.b,()=>{skySet(k==='blossom'?{blossom:hebrew(capeMorning()).y}:{[k]:today()});A.good(3);back(`${q.h}, and I’ve said its bracha.`)},1)};
 if(q.smell)return sniff(k,q,back,my);
 const no='<button class="lk" data-no>Not this time</button>';
 if(S.day===1){panel(`<h2>${q.h}</h2><p>${q.why}</p><button class="btn" data-x>Say the bracha</button>${no}`,null);on('[data-x]',say)}
 else{panel(`<h2>${q.h}</h2><p class="soft" id="wt" role="status">Which bracha do I say?</p><div class="list">${shuffle([q.b,...q.no.map(n=>n[0])]).map(b=>`<button class="btn alt" data-q="${b}">${SAY[b].n}</button>`).join('')}</div>${no}`,null);
  on('[data-q]',e=>{if(e.dataset.q===q.b){A.good(3);say()}else{A.no();shake(e);e.style.opacity=.45;$('#wt').textContent=q.no.find(n=>n[0]===e.dataset.q)[1]}})}
 on('[data-no]',()=>back())}

/* a good smell. I go up to the plant, feel the stem, say the bracha, and then I smell it. The first one is explained */
function sniff(k,q,back,my){const L=skyLog(),teach=S.day===1||!L.nose;let felt=0,said=0;
 const show=(words,more='')=>{panel(`<h2>${q.h}</h2><svg id="sniff"${felt&&!said?' class="fl"':''} viewBox="0 8 300 184" preserveAspectRatio="xMidYMid slice"><g>${plantArt(k,1)}</g></svg><p id="wt" role="status">${words}</p>${more}${said?'':'<button class="lk" data-no>Not this time</button>'}`,null);$('#panel').classList.remove('no');
   on('[data-no]',()=>back());on('[data-sm]',e=>e.dataset.sm==='stem'?stem():leaf());$$('#panel [data-sm]').forEach(e=>e.onkeydown=v=>{if(v.key==='Enter'||v.key===' ')e.onclick()})},
  word=(t,bad)=>{const w=$('#wt');w.textContent=t;$('#panel').classList.toggle('no',!!bad);if(bad)A.no()},
  say=()=>{shut();recite(q.b,()=>{if(run!==my)return;said=1;skySet({[k]:today(),nose:1});A.good(3);show('Now I smell it.')},1)},
  stem=()=>{if(felt||said)return;felt=1;A.cloth();
   if(teach){show(`${q.smell} ${q.why}`,'<button class="btn" data-x>Say the bracha</button>');on('[data-x]',say);return}
   show(q.smell,`<div class="list">${shuffle([q.b,...q.no.map(n=>n[0])]).map(b=>`<button class="btn alt" data-q="${b}">${SAY[b].n}</button>`).join('')}</div>`);
   on('[data-q]',e=>{if(e.dataset.q===q.b){A.good(3);say()}else{shake(e);e.style.opacity=.45;word(q.no.find(n=>n[0]===e.dataset.q)[1],1)}})},
  leaf=()=>{if(said>1)return;if(!said)return word('The bracha comes before I smell it. First I feel the stem, to know which one.',1);said=2;$('#sniff').classList.add('in');A.noise(900,1.1,.05,0,.4);setTimeout(()=>back(`${q.h}, and I’ve said its bracha.`),1900)};
 show(teach?'A good smell has a bracha. Which one depends on the plant, so I feel the stem.':'I feel the stem, to know which bracha.')}
