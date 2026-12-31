/* ===== SIGHTS: now and then something happens outside that has its own bracha =====
   Sam: "Brachot on what we see are like QuickTime events that come up randomly in the game".
   It never interrupts: only when I'm free to walk about, at home after davening or in town on a free afternoon. At most one in a sitting.
   I can tap it while it's there. If I let it pass, it just goes, and may come again another time.
   Halachah: Peninei Halacha, Berakhot chapter 15 (Birchot HaRe'iyah), in Hebrew. Each rule has its section beside it.
   15:1 "when there's a doubt whether a sight is one the Sages meant, we don't say it", so the sea and the mountain are not here: someone who lives in
   Cape Town may see them all the time (15:4). That is a question for Sam.
   The Hebrew of each bracha is the Koren Shalem Siddur, Ashkenaz (Sefaria), with PH's words.
   sight(k) shows one at once, for tests: lightning, thunder, rainbow, blossom, parrot */
const BLESSED=[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'];
Object.assign(SAY,{
 maaseh:{plain:1,n:'Oseh Ma’aseh Vereshit',he:'עושה מעשה בראשית',ph:[BLESSED,['עוֹשֶׂה מַעֲשֵׂה בְרֵאשִׁית.','oseh ma’aseh vereshit.','who does the work of creation.']]},
 koach:{plain:1,n:'Shekocho Ugevurato',he:'שכוחו וגבורתו',ph:[BLESSED,['שֶׁכֹּחוֹ וּגְבוּרָתוֹ מָלֵא עוֹלָם.','shekocho ugevurato male olam.','whose power and might fill the world.']]},
 keshet:{plain:1,n:'Zocher Habrit',he:'זוכר הברית',ph:[BLESSED,['זוֹכֵר הַבְּרִית וְנֶאֱמָן בִּבְרִיתוֹ וְקַיָּם בְּמַאֲמָרוֹ.','zocher habrit vene’eman bivrito vekayam bema’amaro.','who remembers the covenant, is faithful to it, and keeps His word.']]},
 ilanot:{plain:1,n:'Birkat Ha’ilanot, on blossoming trees',he:'ברכת האילנות',ph:[BLESSED,['שֶׁלֹּא חִסַּר בְּעוֹלָמוֹ כְּלוּם','shelo chiser be’olamo kelum,','who has left nothing lacking in His world,'],['וּבָרָא בוֹ בְּרִיּוֹת טוֹבוֹת וְאִילָנוֹת טוֹבִים','uvara vo briyot tovot ve’ilanot tovim','and made in it good creatures and good trees,'],['לְהַנּוֹת בָּהֶם בְּנֵי אָדָם.','lehanot bahem benei adam.','for people to enjoy.']]},
 shekacha:{plain:1,n:'Shekacha Lo',he:'שככה לו בעולמו',ph:[BLESSED,['שֶׁכָּֽכָה לּוֹ בְּעוֹלָמוֹ.','shekacha lo be’olamo.','who has such things in His world.']]}});
const BIRDS=[['blue and gold','#2e74c9','#f2b51d'],['red','#d63b2f','#2e74c9'],['green','#3f9a4a','#e2503a']];
const today=()=>new Date().toDateString(),skyLog=()=>LS.get('sights',{}),skySet=o=>LS.set('sights',{...skyLog(),...o}),parrot=()=>BIRDS[(skyLog().parrot||{}).n||0]||BIRDS[0],
 lately=()=>Date.now()-((skyLog().parrot||{}).at||0)<30*864e5,daylight=()=>S.t>=360&&S.t<1080;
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
  no:[['maaseh','That’s for lightning, seas and mountains. A rainbow has a bracha of its own, about the promise.'],['shekacha','That’s for an especially beautiful creature or tree. A rainbow has a bracha of its own.']],
  may:()=>daylight()},
 /* 15:8 fruit trees in blossom, better two than one. South of the equator they blossom in Tishrei, and that is when it's said */
 blossom:{b:'ilanot',t:'The fruit trees are in blossom.',h:'Blossom',s:14,why:'These are fruit trees, in flower after the winter. There’s a bracha for seeing them. Here in the south that’s in Tishrei, in our spring.',
  no:[['haetz','That’s for eating the fruit. These are still flowers, and there’s a bracha for seeing them.'],['shekacha','That’s for an especially beautiful creature or tree. Fruit trees in blossom have a bracha of their own.']],
  may:L=>daylight()&&hebrew(capeMorning()).m===7&&L.blossom!==hebrew(capeMorning()).y},
 /* 15:12 and 15:13 an especially beautiful creature. A large bright parrot is PH's own kind of example. Never twice on the same one, and another only after thirty days */
 parrot:{b:'shekacha',get t(){return`A big ${parrot()[0]} parrot is in the tree.`},h:'A parrot',s:14,why:'That’s an especially beautiful bird. For a creature like that the bracha is Shekacha Lo.',
  no:[['maaseh','That’s for lightning, seas and mountains. A beautiful creature has a bracha of its own.'],['ilanot','That one is for fruit trees in blossom.']],
  may:()=>false, /* 15:12: many have the custom not to say this one. It waits for Sam, and comes only when a test asks for it */
  done:()=>lately(),said:'I’ve said it for a parrot in the last thirty days. This one I can just enjoy.'}};

/* ----- what it looks like: a window on what's outside ----- */
const HILL='<path d="M0 120L40 112 78 70 96 66 190 66 208 74 232 98 262 86 300 108V170H0Z" fill="#41506e" stroke="#1d1830" stroke-width="2"/><path d="M0 140Q80 120 160 138T300 132V170H0Z" fill="#4f7048" stroke="#1d1830" stroke-width="2"/>';
const skyOf=(a,b)=>`<linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="300" height="170" fill="url(#skyg)"/>`;
const CLOUD=(x,y,k,c)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 30Q-4 14 14 14Q16-4 38 0Q52-12 68 2Q92-2 94 18Q112 18 108 34Q60 44 0 30Z" fill="${c}"/>`;
const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 60Q-2 30 -4 14L-26 -8M-4 22L22 -6M-3 10L0 -22" fill="none" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/>${[[-30,-14],[-12,-30],[6,-34],[26,-14],[14,-20],[-20,0],[-4,-10],[30,2],[10,0],[-34,6],[2,-46],[-18,-44],[22,-34]].map(([a,b],i)=>`<g transform="translate(${a} ${b})">${[0,72,144,216,288].map(r=>`<ellipse cy="-4.5" rx="3.6" ry="5" fill="${i%3?'#fff4f6':'#f6c3d2'}" transform="rotate(${r})"/>`).join('')}<circle r="2" fill="#e0a63c"/></g>`).join('')}</g>`;
const skyArt=k=>{const storm=k==='lightning'||k==='thunder';let s=storm?skyOf('#1f2340','#5a6080')+CLOUD(-10,4,1.3,'#3a3f5e')+CLOUD(120,0,1.6,'#464b6a')+CLOUD(220,18,1,'#353a58'):skyOf('#8cc4e8','#e8f2f4');
 if(k==='rainbow')s+=['#d9453b','#ee8a2e','#f4cf3a','#5ea64c','#3f86c9','#4a55a8','#7a4f9e'].map((c,i)=>`<path d="M${22+i*6} 150A${128-i*6} ${124-i*6} 0 0 1 ${278-i*6} 150" fill="none" stroke="${c}" stroke-width="6.4" opacity=".85"/>`).join('');
 s+=HILL;
 if(storm)s+='<path d="'+Array.from({length:26},(_,i)=>`M${(i*47)%310} ${30+(i*29)%110}l-6 16`).join('')+'" stroke="#cfd8ef" stroke-width="1.6" opacity=".55"/>';
 if(k==='lightning')s+='<path d="M182 20L158 70h18l-24 52 52-66h-20l22-36z" fill="#fff6b8" stroke="#e0a63c" stroke-width="2.5" stroke-linejoin="round"/>';
 if(k==='thunder')s+='<g fill="none" stroke="#f2ead2" stroke-width="4" stroke-linecap="round" opacity=".9"><path d="M106 62q-10 14 0 28M90 54q-18 22 0 44M194 62q10 14 0 28M210 54q18 22 0 44"/></g>';
 if(k==='blossom')s+=tree(70,96,1.2)+tree(216,100,1.1);
 if(k==='parrot'){const[,a,b]=parrot();s+=`<path d="M0 128Q120 112 300 134" fill="none" stroke="#5a3a22" stroke-width="10" stroke-linecap="round"/><g stroke="#1d1830" stroke-width="2.5" stroke-linejoin="round"><path d="M140 108L112 166 128 168 158 118Z" fill="${a}"/><path d="M134 74Q136 40 164 40Q188 42 184 72Q184 112 156 122Q132 118 134 74Z" fill="${a}"/><path d="M146 66Q132 92 142 120Q170 108 170 76Q160 64 146 66Z" fill="${b}"/><path d="M180 52Q200 52 196 74Q190 68 180 68Z" fill="#2b2430"/><circle cx="170" cy="55" r="8" fill="#fff"/><circle cx="171" cy="55" r="3" fill="#1d1830"/><path d="M148 122v8M162 120v8" stroke-width="5"/></g>`}
 return`<svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}<path d="M150 0V170M0 85H300" stroke="#8a5a34" stroke-width="3" opacity=".35"/></svg>`};
document.head.insertAdjacentHTML('beforeend',`<style>#sight{pointer-events:auto;position:absolute;left:50%;transform:translateX(-50%);z-index:4;width:min(300px,calc(100% - 48px));padding:7px;border-radius:18px;background:#8a5a34;border:2px solid #3a2210;box-shadow:0 10px 30px #000a;animation:sgin .5s}#sight svg{display:block;width:100%;height:min(150px,19vh);border-radius:11px}#sight b{display:block;color:#fff6e2;font-size:15px;line-height:1.25;padding:6px 2px 0}#sight span{display:block;margin:5px 0 1px;background:var(--gold);color:var(--goldink);border-radius:12px;padding:10px;font-weight:600;font-size:15px}@keyframes sgin{from{opacity:0}}
#sight.thunder{animation:sgin .3s,sgsh .38s .3s 3}@keyframes sgsh{25%,75%{transform:translateX(calc(-50% - 7px))}50%{transform:translateX(calc(-50% + 7px))}}#flash{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:3;animation:flash 1.1s}@keyframes flash{6%,30%{opacity:.75}18%,100%{opacity:0}}</style>`);
const skySound=k=>{if(A.mute)return;
 if(k==='thunder'){A.noise(140,2.6,.6,0,.5,'lowpass',70);A.noise(90,1.8,.5,.5,.5,'lowpass',60);A.noise(600,.3,.2,0,.7)}
 else if(k==='lightning')A.noise(3000,.25,.1,0,.6);
 else if(k==='parrot'){A.tone(900,.18,.07,0,'sawtooth',1500);A.tone(1300,.2,.06,.22,'sawtooth',800)}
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
 $('#cap').insertAdjacentHTML('afterend',`<button id="sight" class="${k}" data-s="${k}">${skyArt(k)}<b role="status">${q.t}</b><span>Say the bracha</span></button>`);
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
 const say=()=>{shut();recite(q.b,()=>{skySet(k==='parrot'?{parrot:{n:((skyLog().parrot||{}).n||0)+1,at:Date.now()}}:k==='blossom'?{blossom:hebrew(capeMorning()).y}:{[k]:today()});A.good(3);back(`${q.h}, and I’ve said its bracha.`)},1)};
 const no='<button class="lk" data-no>Not this time</button>';
 if(S.day===1){panel(`<h2>${q.h}</h2><p>${q.why}</p><button class="btn" data-x>Say the bracha</button>${no}`,null);on('[data-x]',say)}
 else{panel(`<h2>${q.h}</h2><p class="soft" id="wt" role="status">Which bracha do I say?</p><div class="list">${shuffle([q.b,...q.no.map(n=>n[0])]).map(b=>`<button class="btn alt" data-q="${b}">${SAY[b].n}</button>`).join('')}</div>${no}`,null);
  on('[data-q]',e=>{if(e.dataset.q===q.b){A.good(3);say()}else{A.no();shake(e);e.style.opacity=.45;$('#wt').textContent=q.no.find(n=>n[0]===e.dataset.q)[1]}})}
 on('[data-no]',()=>back())}
