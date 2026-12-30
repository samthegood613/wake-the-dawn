const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LS={get(k,d){try{const v=localStorage.getItem('dawn_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('dawn_'+k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let run=0;/* leaving a scene raises this, so anything still waiting in the old scene never fires */
const wait=ms=>{const q=run;return new Promise(f=>setTimeout(()=>q===run&&f(),ms))};

/* ===== SOUND: made in code for now; recordings replace the voice ===== */
const A={ctx:null,mute:LS.get('mute',false),
 on(){if(this.ctx)return this.ctx.state==='suspended'&&this.ctx.resume();try{const c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();this.m=c.createGain();this.m.gain.value=this.mute?0:.9;this.m.connect(c.destination);
  const b=this.nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.music()}catch(e){}},
 tone(f,t=.4,v=.12,w=0,type='sine',to){const c=this.ctx;if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+w;o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+t);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+Math.min(.03,t/4));g.gain.exponentialRampToValueAtTime(.0008,n+t);o.connect(g).connect(this.m);o.start(n);o.stop(n+t+.05)},
 noise(f,t=.2,v=.15,w=0,q=1,type='bandpass',to){const c=this.ctx;if(!c)return;const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),n=c.currentTime+w;s.buffer=this.nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,n);if(to)b.frequency.linearRampToValueAtTime(to,n+t);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+t*.15);g.gain.linearRampToValueAtTime(0,n+t);s.connect(b).connect(g).connect(this.m);s.start(n,Math.random());s.stop(n+t+.05)},
 flush(){this.noise(900,.25,.3,0,.7);this.noise(520,2.6,.42,.12,.5,'lowpass',1500);this.noise(1700,1.5,.12,.3,.6,'bandpass',500);for(let i=0;i<7;i++)this.tone(170+Math.random()*120,.16,.05,1.5+i*.13,'sine',90);this.noise(3200,1.6,.035,2.3,.8)},
 step(tile){this.noise(tile?1500:420,.09,tile?.1:.2,0,1.2);this.tone(tile?210:110,.08,.07)},
 water(){this.noise(1500,.9,.2,0,.8,'bandpass',2600);for(let i=0;i<5;i++)this.tone(500+Math.random()*700,.09,.03,.15+i*.14,'sine',900+Math.random()*600)},
 cloth(){this.noise(3200,.3,.09,0,.5);this.noise(2200,.25,.07,.18,.5)},
 good(i=0){const s=[523,587,659,784,880,1047,1175,1319,1568,1760][i%10];this.tone(s,.7,.12);this.tone(s*1.5,.8,.06,.06)},
 no(){this.tone(196,.28,.1,0,'triangle');this.tone(174,.36,.09,.12,'triangle')},
 tick(){this.tone(900,.05,.05)},buzz(){this.tone(130,.22,.09,0,'square');this.tone(130,.22,.09,.35,'square')},
 bird(){for(let i=0;i<4;i++){this.tone(2300+i*160,.12,.05,i*.16,'sine',3300);this.tone(3000,.09,.035,i*.16+.09,'sine',2400)}},
 door(){this.tone(140,.7,.06,0,'sawtooth',95);this.noise(500,.12,.25,.62)},
 dawn(){[262,330,392,523,659,784,1047].forEach((f,i)=>this.tone(f,3.2-i*.2,.09,i*.16,'triangle'))},
 pad(f,t,v){const c=this.ctx;if(!c)return;const n=c.currentTime,b=c.createBiquadFilter(),g=c.createGain();b.type='lowpass';b.frequency.value=700+900*(S.Ls||0);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+t*.35);g.gain.linearRampToValueAtTime(0,n+t);b.connect(g).connect(this.mg);[f,f*1.004].forEach(q=>{const o=c.createOscillator();o.type='triangle';o.frequency.value=q;o.connect(b);o.start(n);o.stop(n+t+.1)})},
 pluck(f,v,w=0){const c=this.ctx;if(!c)return;const n=c.currentTime+w;[[1,1,'sine',1.9],[2,.28,'sine',1],[3,.1,'sine',.5]].forEach(([m,a,ty,t])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v*a,n+.012);g.gain.exponentialRampToValueAtTime(.0004,n+t);o.connect(g).connect(this.mg);o.start(n);o.stop(n+t+.05)})},
 /* eight slow bars, round and round. At night only the chords; the tune joins as the room brightens. A recording added on the Voices page plays instead */
 music(){this.mg=this.ctx.createGain();this.mg.connect(this.m);this.level();const N={D3:147,E3:165,Fs3:185,G3:196,A3:220,B3:247,D4:294,E4:330,Fs4:370,G4:392,A4:440,B4:494,D5:587},CH=[['D3','A3','Fs4'],['B3','D4','Fs4'],['G3','D4','B4'],['A3','E4','A4'],['D3','A3','Fs4'],['G3','B3','D4'],['E3','B3','G4'],['A3','D4','E4']],
  T=['D4','','Fs4','A4','B4','','A4','','G4','','B4','A4','Fs4','','E4','','D4','','Fs4','A4','D5','','B4','','A4','','G4','Fs4','E4','','D4',''];let i=0;
  setInterval(()=>{if(!this.ctx||this.mute||this.quiet||document.hidden||this.own())return;const l=S.Ls||0,b=(i>>2)%8,q=i%4,vol=V.now&&!V.now.paused?.3:1;if(q===0)CH[b].forEach((n,k)=>this.pad(N[n],4.9,(.022-.004*k)*vol));
   if(l>.09){const k=T[i%32],round=(i>>5)%3;if(k&&round!==2)this.pluck(N[k],(.035+.035*l)*vol)}if(l>.35&&q%2)this.pluck(N[CH[b][(i>>1)%3]]*2,.014*vol,.45);if(l>.3&&Math.random()<.022)this.bird();i++},1000)},
 own(){const u=FILES.v_music;if(!u){if(this.tr){this.tr.pause();this.tr=null}return false}if(!this.tr||this.tr.u!==u){this.tr&&this.tr.pause();this.tr=new Audio(u);this.tr.u=u;this.tr.loop=true;this.tr.volume=.35}if(this.tr.paused)this.tr.play().catch(()=>{});return true},
 level(){if(this.mg)this.mg.gain.value=this.quiet?0:1.7;if(this.tr&&(this.quiet||this.mute))this.tr.pause()},quiet:LS.get('quiet',false),
 /* one button, three settings: everything, no music, silent */
 toggle(){if(this.mute){this.mute=false;this.quiet=false}else if(this.quiet)this.mute=true;else this.quiet=true;LS.set('mute',this.mute);LS.set('quiet',this.quiet);if(this.m)this.m.gain.value=this.mute?0:.9;this.level();muteIcon();if(mode==='play'&&!document.body.classList.contains('pan'))cap(this.mute?'Sound off.':this.quiet?'Music off. The other sounds are still on.':'Sound and music on.')}};
const muteIcon=()=>$('#mute').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#fff6e2" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/>${A.mute?'<path d="M17 9l5 6M22 9l-5 6"/>':A.quiet?'<path d="M17 9c1.5 2 1.5 4 0 6"/>':'<path d="M17 9c1.500 2 1.500 4 0 6M19.500 6.500c3 3.500 3 7.500 0 11"/>'}</svg>`;

/* ===== STUDIO STORE: pictures and recordings kept in this browser ===== */
const DB={db:null,open(){return new Promise(f=>{try{const q=indexedDB.open('dawn',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>{this.db=q.result;f()};q.onerror=()=>f()}catch(e){f()}})},
 put(k,v){if(this.db)try{this.db.transaction('f','readwrite').objectStore('f').put(v,k)}catch(e){}},del(k){if(this.db)try{this.db.transaction('f','readwrite').objectStore('f').delete(k)}catch(e){}},
 all(){return new Promise(f=>{if(!this.db)return f([]);const o=[];try{const c=this.db.transaction('f').objectStore('f').openCursor();c.onsuccess=()=>{const r=c.result;if(r){o.push([r.key,r.value]);r.continue()}else f(o)};c.onerror=()=>f(o)}catch(e){f(o)}})}};
const FILES={};/* key -> object URL. A finished game would carry its own pictures and voices here instead. */
const voice=k=>new Promise(f=>{const u=FILES['v_'+k];if(!u||A.mute)return f(null);const a=new Audio(u);V.now=a;a.onloadedmetadata=()=>f(isFinite(a.duration)?a.duration:null);a.onerror=()=>f(null);a.play().catch(()=>f(null))});
const V={now:null,stop(){if(this.now){this.now.pause();this.now=null}}};
/* ===== STATE ===== */
/* day 1 is Monday, played together; day 2 is Tuesday, played alone. log says how each part was done, and nothing is scored */
const fresh=(who,day=1)=>({who,day,cup:LS.get('cup_'+who,who==='w'),f:{},x:425,pose:'lie',log:{},help:[],got:[],L:.04,defer:false,want:null,t:365});
let S=fresh('m');S.Ls=.04;
let fast=false,went=null,vw=0,vh=0,sc=1,oy=0,cam=0,tx=null,then=null,face=1,phase=0,busy=false,idle=0,shift=0,mode='title';
const M=()=>S.who==='m',F=()=>S.f,roomAt=x=>x<800?'bed':x<1333?'bath':x<2533?'living':'kit',room=()=>roomAt(S.x),PLAN={bed:{bath:'bath',living:'living',kit:'living'},bath:{bed:'bed',living:'bed',kit:'bed'},living:{bed:'bed',bath:'bed',kit:'kit'},kit:{bed:'living',bath:'living',living:'living'}},NEXTDOOR=(a,b)=>PLAN[a][b],/* the bathroom and living room open off the bedroom, the kitchen off the living room */
 RIGHT={bed:1,kit:1}/* rooms you leave by the right-hand side */;
const save=()=>LS.set('save5',{who:S.who,day:S.day,cup:S.cup,f:S.f,x:S.x,pose:S.pose,log:S.log,help:S.help,got:S.got,L:S.L,t:S.t,forgot:S.forgot,defer:S.defer,want:S.want});
const NAME=()=>M()?'Daniel':'Rachel',DAY=()=>S.day===1?'Monday':'Tuesday',MA=()=>M()?'Modeh Ani':'Modah Ani';
const STEPS=()=>['modeh','wash','netilat','asher',...(M()?['tzitzit']:[]),'dress','shoes','boker','torah',...(F().home?['daven']:[]),...(F().davened?['eat']:[]),...(F().mz||going('mez')?['mez']:[]),...(F().kel||going('kel')?['kel']:[])];
const TAKES={modeh:1,wash:3,netilat:1,asher:2,tzitzit:1,dress:6,shoes:2,boker:8,torah:5,daven:25,eat:10,mez:50,kel:55},clock=()=>String(S.t/60|0).padStart(2,'0')+':'+String(S.t%60).padStart(2,'0');
const helped=k=>{if(!S.help.includes(k))S.help.push(k)};
const did=k=>{S.t+=TAKES[k]||1;if(!S.log[k])S.log[k]=S.day===1?'with':S.help.includes(k)?'hint':'own'};
const STEPN={modeh:'Modeh Ani',wash:'washing your hands',netilat:'Al Netilat Yadayim',asher:'Asher Yatzar',tzitzit:'the bracha on tzitzit',dress:'getting dressed',shoes:'shoes',boker:'the words at the window',torah:'the brachot on Torah',daven:'the opening of Shema and the Amidah',eat:'the brachot on breakfast',mez:'putting up a mezuzah',kel:'toivelling new dishes'};
/* what a hint would point to next. Nothing in the game waits for this order except where halacha does */
function due(){const f=F(),up=S.pose==='up';if(!f.modeh)return'modeh';if(!up)return S.cup&&!f.washed?'wash':f.washed&&!f.netilat?'netilat':'up';if(!f.wc)return'wc';if(!f.washed||!f.rinsed)return'basin';if(!f.netilat)return'netilat';if(!f.asher)return'asher';if(!f.dressed)return M()&&!f.tz?'tzitzit':'dress';if(!f.shoes)return'shoes';if(!f.boker)return'boker';if(!f.torah)return'torah';if(!f.davened)return M()?'door':'daven';if(f.siddur)return'away';if(!f.ate)return'eat';return'done'}
const cap=(t,s)=>{$('#cap').innerHTML=t?t+(s?`<small>${s}</small>`:''):''};
function nudge(t,s){A.tick();cap(t,s);save()}
/* after each step: on Monday the character says what comes next; on Tuesday they wait for you */
const go1=t=>{save();if(S.day===1){hint(true);cap(t,hintNow()[1])}else cap(t)};
function light(v){S.L=Math.max(S.L,v);save()}
const got=k=>{if(!S.got.includes(k))S.got.push(k)};/* kept quietly: the window scene is where these turn out to matter */
const cover=()=>{if(!M()||F().kippah)return false;F().kippah=1;got('head');A.cloth();if(S.pose==='lie')S.pose='sit';objects();people();hots();return true};

/* ===== DRAWING THE WORLD ===== */
const px=n=>(n*sc).toFixed(1)+'px';
const svgBox=(x,y,w,h,s,st='')=>`<svg width="${w*sc}" height="${h*sc}" viewBox="${x} ${y} ${w} ${h}" style="${st}">${s}</svg>`;
let NO=1;/* how much night there is just now */
const im=(n,x,y,w,h,c='',st='')=>`<img decoding="sync" class="${c}" src="${IMG[n]}" alt="" draggable="false" style="left:${px(x)};top:${px(y)};width:${px(w)};height:${px(h)};${c==='nite'?'opacity:'+NO+';':''}${st}">`;
/* where the painted view sits behind each window, and how big and how near the person stands in each room */
const VIEW={bed:[-300,120,570,380],living:[-300,60,690,460],kit:[214,176,570,380]},FEET={bed:705,bath:700,living:738,kit:728},TALL={bed:330,bath:318,living:378,kit:400};
let shown='';
function build(){const k=room(),[x,w]=ROOMS[k],v=VIEW[k];shown=k;
 $('#rooms').innerHTML=`<div class="rm" style="left:${px(x)};width:${px(w)};height:${px(H)}">${v?im('view',...v)+im('view_n',...v,'nite'):''}${im(k,0,0,w,H)}${im(k+'_n',0,0,w,H,'nite')}${k==='living'||k==='kit'?`<i id="lamp2" style="left:${px(k==='kit'?808:599)};top:${px(k==='kit'?290:300)}"></i>`:''}</div>`;
 $('#backd').style.backgroundImage=`url('${IMG[k]}')`;objects();people();hots();glow();lastL=-1}
/* things you can pick up sit on top of the painting */
function objects(){const f=F(),k=room();let s='';
 if(k==='bed')s=(S.pose==='up'&&!f.made?(b=>im('unm',b[0],b[1],b[2]-b[0],b[3]-b[1])+im('unm_n',b[0],b[1],b[2]-b[0],b[3]-b[1],'nite'))(META.unm_box):'')+(S.cup?(f.washed?'':im('o_natla',107,436,50,44))+im('o_basin',86,462,88,62):'')+(M()&&!f.kippah?im('o_kippah',232,484,44,29,'','filter:drop-shadow(0 0 5px #fff0c0)'):'')+im('phone',408,462,52,38,'','filter:drop-shadow(0 0 5px #b9d0ff)');
 if(k==='bath')s=im('o_natla',800+302,404,60,53);
 if(k==='kit')s=im('o_natla',2533+425,424,56,49)+(f.kel?im('k_bowl',2533+676,434,60,43):'');
 if(k==='living')s=(f.siddur?reading?'':im('o_siddur',1333+150,484,50,48):im('o_siddur',1333+372,384,50,48))+(f.bag?'':im('o_bag',1333+836,428,96,72));
 if(objects.s!==s||$('#fd')){objects.s=s;$('#objs').innerHTML=s}}
let frames=[],reading=false,act=null,quick=false;
const read=on=>{if(reading!==on){reading=on;objects();people();hots()}};
function people(){const f=F(),bed=S.pose!=='up',w=S.who,k=w+(S.pose==='sit'?'sit':'lie');
 $('#inbed').innerHTML=bed&&room()==='bed'?im(k+(M()&&f.kippah&&S.pose==='sit'?'k':''),...META[k]):'';
 $('#char').style.display=bed?'none':'';const d=f.dressed?'':'p',set=S.up2?['pstretch']:act?[act]:[reading&&f.dressed?'read':d+'stand',...(f.dressed?['a1','a2','a3','a4','a5']:['pa1','pa2','pa3','pa4','pa5'])],q=TALL[room()]/440;
 const ht=`<div id="bod"><i style="position:absolute;left:${px(-48)};top:${px(-9)};width:${px(96)};height:${px(18)};border-radius:50%;background:#2a183066"></i>`+set.map((n,i)=>{const o=f.dressed?w+'_'+n+(f.out||''):w+'_'+n,[a,b]=META[o],s=w+'_ft_'+n;return im(o,-a*q/2,-b*q,a*q,b*q,i?'off':'')+(f.dressed&&!f.shoes&&IMG[s]?im(s,-META[s][0]*q/2,-70*q,META[s][0]*q,70*q,'sk'+(i?' off':'')):'')}).join('')+(f.bag?(T=>`<svg class="bagim" aria-hidden="true" width="${px(T)}" height="${px(T)}" viewBox="0 0 100 100" style="position:absolute;left:${px(-T/2)};top:${px(-T)}"><path d="M48 19L38 55M48 19L57 55" stroke="#6b3a22" stroke-width="1.5" fill="none" stroke-linecap="round"/><image href="${IMG.o_bag}" x="35" y="51" width="24" height="18"/></svg>`)(TALL[room()]):'')+'</div>';
 if(people.s===ht&&$('#bod'))return;people.s=ht;$('#char').innerHTML=ht;
 frames=$$('#bod img:not(.bagim):not(.sk)');frames.sk=$$('#bod .sk')}
const GO=(id,x,n,y=500)=>({id,x,y,w:92,h:60,n,exit:1,if:()=>S.pose==='up',go(){}});
const up=()=>S.pose==='up';
/* small things that answer when you touch them. No dot: you find them by trying. Each has a few answers, in turn */
const TRY=(id,x,y,w,h,n,sx,s,say)=>({id,x,y,w,h,n,sx,q:1,if:up,go:()=>{const c=S.tr=S.tr||{},i=c[id]=(c[id]||0)+1;s&&s();const t=say[Math.min(i,say.length)-1];Array.isArray(t)?cap(...t):cap(t)}});
const HS=[
 TRY('art1',346,208,204,142,'Painting',440,null,['A painting of hills at sunrise.']),
 TRY('plant1',588,300,78,260,'Plant',600,()=>A.cloth(),['I turn the plant towards the light.']),
 {id:'phone',x:400,y:462,w:72,h:50,n:'Phone',sx:520,go:()=>{A.buzz();if(F().modeh||F().first)return phone();panel(`<p>I’d like my first words today to be thank you, before I look at my phone.</p><div class="list"><button class="btn" data-a>Say ${MA()} first</button><button class="btn alt" data-b>Look anyway</button></div>`,null,1);on('[data-a]',()=>{shut();trySay('modeh')});on('[data-b]',()=>{F().first=1;shut();phone()})}},
 {id:'clock',x:210,y:418,w:50,h:56,n:'Alarm clock',sx:270,go:()=>{A.tick();up()?cap('The clock says '+clock()+'.'):cap('It’s '+clock()+', and time to get up. “Be strong as a lion, to get up in the morning and serve your Creator.”','Shulchan Aruch, Orach Chaim 1:1')}},
 {id:'lamp',x:256,y:366,w:52,h:88,n:'Lamp',sx:300,go:()=>{A.tick();F().lamp=!F().lamp;$('#lamp').style.opacity=F().lamp?1:0;cap(F().lamp?'The lamp is on.':'The lamp is off.')}},
 {id:'win1',x:40,y:150,w:86,h:290,sx:120,n:'Window',go:()=>{A.bird();cap(F().boker?'The sun is up.':'It’s still dark. The sun will rise behind Lion’s Head.')}},
 {id:'kippah',x:226,y:474,w:58,h:50,sx:260,n:'Kippah',if:()=>M()&&!F().kippah,go:()=>{cover();save();cap('I put on my kippah.')}},
 {id:'cup',x:76,y:430,w:112,h:98,sx:130,n:'Washing cup',if:()=>S.cup&&!F().washed,go:()=>wash()},
 {id:'getup',x:330,y:516,w:200,h:100,n:'Get out of bed',if:()=>!up(),go:getUp},
 {id:'quilt',x:350,y:500,w:200,h:90,sx:450,n:'Bed',if:()=>up()&&!F().made,go:()=>{F().made=1;A.cloth();save();objects();hots();cap('I make the bed. The room looks lovely.')}},
 {id:'wardrobe',x:664,y:220,w:130,h:250,sx:640,n:'Wardrobe',if:()=>up()&&!F().shoes,go:()=>F().dressed?shoes():F().out==null?outfit():M()?corners():sleeves()},
 GO('x_living',700,'Living room',430),GO('x_bath',700,'Bathroom'),GO('x_bed1',804,'Bedroom'),GO('x_bed2',1337,'Bedroom'),GO('x_kit',1337,'Kitchen',430),GO('x_living2',3636,'Living room'),
 {id:'towel',x:824,y:360,w:64,h:140,sx:880,n:'Towel',go:()=>{A.cloth();cap('I dry my hands.')}},
 TRY('plant2',890,316,90,280,'Plant',940,()=>A.water(),['I water the plant.']),
 {id:'mirror',x:1012,y:200,w:110,h:180,sx:1066,n:'Mirror',go:()=>{A.tick();const f=F();panel(`<div class="mir"><img src="${IMG['face_'+S.who+(f.dressed?f.out||'':'p')]}" alt="${NAME()} in the mirror"></div><p style="text-align:center">${f.dressed?'Ready for the day.':f.rinsed?'Clean hands, and a good morning to me.':'Good morning.'}</p><button class="btn" data-x>Step back</button>`,null,1);on('[data-x]',shut)}},
 {id:'basin',x:1010,y:392,w:160,h:76,sx:1030,n:'Basin',go:async()=>{const f=F();if(!f.washed)return wash();if(f.wc?f.rinsed:f.splash){A.water();return cap('Your hands are already clean.')}A.water();busy=true;await wait(900);busy=false;if(f.wc){f.rinsed=1;light(.3);const w=S.want;S.want=null;go1('My hands are clean.'+(w?` I wanted to ${w}.`:''))}else{f.splash=1;got('face');cap('I wash my face.')}save()}},
 {id:'wc',x:1160,y:474,w:146,h:196,sx:1120,n:'Toilet',go:async()=>{if(F().wc)return cap('I don’t need the toilet now.');busy=true;$('#fade').style.opacity=1;await wait(900);A.flush();await wait(2300);$('#fade').style.opacity=0;busy=false;F().wc=1;F().rinsed=0;save();hots();go1('That’s better.')}},
 {id:'win2',x:1391,y:130,w:158,h:250,sx:1590,n:'Big window',go:()=>cap(F().boker?'The sun is up.':'It’s getting light behind Lion’s Head. I like to say the morning brachot here.')},
 TRY('seat',1400,420,200,160,'Window seat',1560,()=>A.cloth(),['A place to sit and look out at the mountain.']),
 {id:'books',x:1690,y:372,w:80,h:76,sx:1740,n:'Siddur',go:()=>{const f=F();if(f.siddur)return putBack();f.siddur=1;A.cloth();objects();hots();if(S.day===1&&!f.boker&&f.dressed&&f.shoes&&f.wc)return trySay('boker');walk(1590,()=>{go1(S.day===1?'I’ve put my siddur by the window, ready for davening.':'I’ve put my siddur by the window.')})}},
 {id:'sid',x:1480,y:480,w:58,h:58,sx:1590,n:'My siddur',if:()=>F().siddur&&!reading,go:()=>F().davened?walk(1740,putBack):S.day===2?$('#say').onclick():davenNow()},
 {id:'shelf',x:1650,y:180,w:166,h:180,sx:1740,n:'Bookshelf',q:1,if:up,go:()=>{if(!F().torah)return cap('I say the brachot on Torah first. Then I can learn from these books.');const q=[['“Say little and do much.”','Shammai, Pirkei Avot 1:15'],['“In a place where there are no people, try to be a person.”','Hillel, Pirkei Avot 2:5'],['“Who is wise? One who learns from everyone.”','Ben Zoma, Pirkei Avot 4:1'],['“You don’t have to finish the work, but you aren’t free to walk away from it.”','Rabbi Tarfon, Pirkei Avot 2:16']],c=S.tr=S.tr||{};A.cloth();c.shelf=(c.shelf||0)+1;cap(...q[(c.shelf-1)%q.length])}},
 {id:'light2',x:1880,y:220,w:106,h:80,sx:1900,n:'Light',q:1,if:up,go:()=>{A.tick();F().lamp2=!F().lamp2;glow();cap(F().lamp2?'The light is on.':'The light is off.')}},
 TRY('flowers',1884,366,94,86,'Flowers',1920,null,['Beautiful flowers, left over from Shabbat.']),
 {id:'chumash',x:1812,y:454,w:92,h:52,sx:1830,n:'Open Chumash',go:()=>F().torah?cap('You’ve learnt some Torah this morning.'):nudge('Before I learn Torah, I say the brachot on Torah.','Tap Say to find them.')},
 TRY('kettle',1966,418,58,66,'Coffee pot',2010,()=>A.tick(),['The coffee pot is empty.']),
 {id:'bag',x:2168,y:424,w:98,h:80,sx:2190,n:'Bag',if:()=>!F().bag,go:()=>{F().bag=1;A.cloth();objects();people();hots();save();cap('I’ve got my bag.')}},
 {id:'door',x:2374,y:190,w:98,h:440,sx:2360,n:'Front door',go:()=>{quick=false;goOut()}},
 {id:'water',x:3270,y:414,w:62,h:64,sx:3240,n:'Kettle',q:1,if:up,go:()=>{A.tick();cap('The kettle is for coffee later. For water, I’d like a cold glass from the tap.')}},{id:'sink',x:3064,y:396,w:140,h:84,sx:3130,n:'Cold water',go:drink},
 {id:'bread',x:3520,y:452,w:112,h:60,sx:3500,n:'Bread',go:()=>F().davened?bread():notYet('Fresh bread')},{id:'kcup',x:2953,y:418,w:66,h:60,sx:3020,n:'Washing cup',go:()=>F().davened?bread():cap('I keep a washing cup here for when I eat bread.')},
 {id:'fridge',x:2624,y:250,w:112,h:510,sx:2790,n:'Fridge',go:()=>{A.door();F().davened?eat('yoghurt'):notYet('Yoghurt')}},
 {id:'fruit',x:3346,y:424,w:72,h:54,sx:3370,n:'Fruit',go:()=>F().davened?eat('apple'):notYet('An apple')},TRY('herb',3026,370,52,76,'Rosemary',3070,()=>A.water(),['I water the rosemary.']),
 TRY('cups',3440,230,136,140,'Shelves',3480,null,['Mugs and bowls, ready for breakfast.']),TRY('cloth',3656,300,64,214,'Dishcloth',3620,()=>A.cloth(),['I hang the dishcloth up neatly.']),
 {id:'win3',x:3020,y:220,w:220,h:145,sx:3130,n:'Kitchen window',q:1,if:up,go:()=>cap(F().boker?'The sun is up over Lion’s Head.':'It’s getting light behind Lion’s Head.')},
 {id:'light3',x:3294,y:220,w:94,h:80,sx:3330,n:'Light',q:1,if:up,go:()=>{A.tick();F().lamp3=!F().lamp3;glow();cap(F().lamp3?'The light is on.':'The light is off.')}}];
const putBack=()=>{F().siddur=0;read(false);A.cloth();objects();hots();go1('I give my siddur a kiss and put it back.')};
const notReady=()=>cap(S.day===2?(F().dressed?'I’ve forgotten something. I’m not quite dressed.':'I’m still in my pyjamas.'):'I’d like to get dressed first, down to my shoes.');
/* straight on to whatever part of davening comes next */
function davenNow(){const f=F();if(!f.wc)return nudge('I need the toilet first.');if(!f.dressed||!f.shoes)return notReady();f.siddur=1;objects();hots();if(!f.boker)return trySay('boker');if(!f.torah)return trySay('torah');goOut()}
/* food before davening: never a flat no. Say why, and offer the way there */
function notYet(n){const f=F();panel(`<h2>${n}</h2><p>I’m hungry too. ${M()?'I daven first, then I sit down to eat.':'I say Shema and the Amidah first, then I sit down to eat.'}</p><p class="soft">Berachot 10b</p><div class="list"><button class="btn" data-a>${S.day===2?'I’ll come back for it':!f.dressed||!f.shoes?'I’ll get ready':f.boker&&f.torah?'Daven now':'Start davening now'}</button><button class="btn alt" data-b>Have a glass of cold water</button></div>`,null,1);on('[data-a]',()=>{shut();S.day===2?cap(''):davenNow()});on('[data-b]',()=>{shut();walk(3130,drink)})}
/* water is allowed before davening, with its bracha */
/* what we say afterwards. On Monday the character says it; on Tuesday the player remembers */
function after(what,done){if(S.day===1)return recite('nefashot',done);panel(`<h2>I’ve finished ${what}</h2><p class="soft" id="wt">What do I say now?</p><div class="list">${shuffle([['nefashot','Borei Nefashot'],['bentch','Birkat Hamazon'],['x','Nothing, for this food']]).map(q=>`<button class="btn alt" data-q="${q[0]}">${q[1]}</button>`).join('')}</div>`,null);on('[data-q]',q=>{if(q.dataset.q==='nefashot'){A.good(3);shut();recite('nefashot',done)}else{A.no();helped('eat');shake(q);q.style.opacity=.45;$('#wt').textContent=q.dataset.q==='bentch'?'Birkat Hamazon is for a meal with bread.':'There’s a short bracha to say afterwards.'}})}
function drink(){const f=F();if(!f.modeh)return nudge('I’d like to say '+MA()+' first.');if(!clean())return needWash('have some water');cover();recite('shehakol',async()=>{await bites('A glass of cold water',['gl1','gl0'],'Tap to drink',()=>{for(let i=0;i<3;i++)A.noise(420,.12,.12,i*.22,.7,'lowpass',700)});after('my water',()=>F().davened?cap('That was refreshing.'):cap('I may drink water before davening.','Shulchan Aruch, Orach Chaim 89:3'))})}
const clean=()=>F().washed&&!(F().wc&&!F().rinsed);
/* washing is needed for what the player tried: say so, offer help, and remember what they wanted */
function needWash(what){S.want=what;save();A.tick();panel(`<p>I still need to wash my hands. The cup’s ${S.cup&&!F().washed?'beside the bed':'by the basin'}.</p><div class="list"><button class="btn" data-a>Show me</button><button class="btn alt" data-b>I’ll find it</button></div>`);on('[data-a]',()=>{shut();if(!S.help.includes('wash'))S.help.push('wash');hint(true,S.cup&&!F().washed?HINT.wash:HINT.basin)});on('[data-b]',()=>{shut();cap('')})}
/* the phone does two things: it tells the time, and it has messages. No games */
const CHATS={shul:['Shul group','Good morning! We have nine for Shacharit. Can anyone make it ten?',[['I’m on my way','Thank you! See you soon.'],['I can’t today','No problem. Have a good day.']]],mom:['Mom','Good morning, my love. Did you sleep well?',[['Yes, thank you','I’m so glad. Have a beautiful day.'],['Not so well','I’m sorry. I’ll phone you later.']]],friend:['Noa','I’ve bought my own home, and today I’m moving in! The sofer gave me a mezuzah for the front door. Will you help me put it up after davening?',[['I’d love to','Thank you! I’ll be here all morning.'],['I can’t today, I’m sorry','That’s all right. We can speak tomorrow.']]]};
const CH2=()=>{const f=F(),l=f.mz0=f.mz0!=null?f.mz0:LS.get('mz_'+S.who,0);return{shul:M()?['Shul group','Good morning! Nine again today. Can anyone make it?',CHATS.shul[2]]:['Shul group','Good morning! Shacharit is at 7:00 again today.',[['See you there','See you soon!'],['I’m davening at home','Have a good davening.']]],mom:['Mom','Good morning! How was your Monday?',[['Good, thank you','I’m so pleased. Enjoy today.'],['Very busy','Go gently today. I’ll phone you tonight.']]],friend:l?['Noa','I kiss the mezuzah every time I come in. Thank you for your help! Lunch today?',[['Yes, I’d love to','Great! One o’clock.'],['Another day?','Of course. How about Thursday?']]]:['Noa','Good morning! Could you help me put up my mezuzah today, after davening?',[['Yes, I’d love to','Thank you! I’ll be here all morning.'],['I can’t today, I’m sorry','That’s all right. I’ll ask my neighbour.']]]}};
/* missions come from the phone. Each is one place and one mitzvah */
const going=k=>{const f=F(),s=f.chat||{};return k==='mez'?s.friend===0&&!f.mz&&!(S.day===2&&f.mz0):S.day===2&&!f.kel},MISS={mez:['Help Noa put up her mezuzah','At Noa’s new home'],kel:['Toivel the new dishes','The kelim mikveh, next to the shul']},open2=()=>['mez','kel'].filter(going);
const chat=k=>S.day===2?CH2()[k]:k==='shul'&&!M()?['Shul group','Good morning! Shacharit is at 7:00. Everyone is welcome.',[['See you there','See you soon!'],['I’m davening at home','Have a good davening.']]]:CHATS[k];
const AV={shul:['ש','#3d6b8f'],mom:['M','#b8674b'],friend:['N','#5b7f56']};
const bar=d=>`<div class="sb${d?' dk':''}"><span>${clock()}</span><i class="cam"></i><svg viewBox="0 0 46 12" width="46" height="12" fill="currentColor" aria-hidden="true"><path d="M0 9h2.4v3H0zM3.6 6H6v6H3.6zM7.2 3h2.4v9H7.2zM10.8 0h2.4v12h-2.4z"/><rect x="21" y="1" width="20" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="23" y="3" width="13" height="6" rx="1.2"/><rect x="42.4" y="4" width="2" height="4" rx="1"/></svg></div>`;
/* the phone: a home screen with two apps. It has messages and the time, and no games */
function phone(){const f=F(),said=f.chat=f.chat||{},K=['shul','mom','friend'],old=S.day===2?LS.get('msgs_'+S.who,{}):{};
 const show=(inner,d)=>panel(`<div class="dev"><div class="pscr">${bar(d)}${inner}<button class="pill${d?' dk':''}" data-hm aria-label="Home screen"></button></div></div>`,null);
 const last=k=>said[k]!=null?chat(k)[2][said[k]][1]:chat(k)[1],av=k=>`<span class="av" style="background:${AV[k][1]}">${AV[k][0]}</span>`;
 const home=()=>{const n=K.filter(k=>said[k]==null);show(`<div class="wp" style="background-image:linear-gradient(#0d133766,#0d133700 55%,#0d133799),url('${IMG[NO>.5?'view_n':'view']}')"><div class="big1">${clock()}</div><div class="dt">${DAY()}</div>${n.length?`<button class="nt" data-c="${n[0]}">${av(n[0])}<span><b>${chat(n[0])[0]}</b><span>${chat(n[0])[1]}</span></span></button>`:''}<div class="dock"><button data-ms><span class="ap ms"><svg viewBox="0 0 24 24" fill="#fff"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>${n.length?`<em>${n.length}</em>`:''}</span>Messages</button><button data-td><span class="ap td"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l2 2 3-4M4 16l2 2 3-4M12.500 7.500H20M12.500 16.500H20"/></svg></span>To do</button><button data-ck><span class="ap ck"><svg viewBox="0 0 24 24" fill="none" stroke="#1b2250" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.4 2"/></svg></span>Clock</button></div></div>`);on('[data-ms]',()=>{A.tick();list()});on('[data-ck]',()=>{A.tick();face()});on('[data-td]',()=>{A.tick();todo()});wire()};
 const wire=()=>{on('[data-hm]',home);on('[data-x]',()=>{shut();cap('')});on('[data-c]',b=>{A.tick();thread(b.dataset.c)});on('[data-bk]',list);const e=$('#panel .dev');e.insertAdjacentHTML('afterend','<button class="btn alt off1" data-x>Put the phone down</button>');on('[data-x]',()=>{shut();cap('')})};
 const list=()=>{show(`<div class="app"><div class="phd"><b>Messages</b></div>${K.map(k=>`<button class="ln" data-c="${k}">${av(k)}<span><b>${chat(k)[0]}</b><span class="${said[k]==null?'nw':''}">${last(k)}</span></span><small>${said[k]==null?'<em></em>':''}${{shul:'05:58',mom:'06:02',friend:'06:04'}[k]}</small></button>`).join('')}</div>`,1);wire()};
 const items=()=>{const a=[];if(S.day===2)CH2();if(M()||said.shul===0)a.push(['Shacharit at shul','7:00',f.davened]);else a.push(['Daven','This morning',f.davened]);['mez','kel'].forEach(k=>{if(going(k))a.push([MISS[k][0],f.davened?MISS[k][1]:'After davening',0,f.davened?k:'']);else if(f[{mez:'mz',kel:'kel'}[k]])a.push([MISS[k][0],MISS[k][1],1])});if(S.day===2&&f.mz0&&said.friend===0)a.push(['Lunch with Noa','13:00']);if(said.mom===1)a.push(['Mom is phoning',S.day===1?'Later today':'This evening']);return a};
 const todo=()=>{show(`<div class="app"><div class="phd"><b>To do</b></div><small class="tdd">${DAY()}</small>${items().map(q=>`<div class="ln td1${q[2]?' ok':''}${q[3]?' g3':''}"><i>${q[2]?'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>':''}</i><span><b>${q[0]}</b><span>${q[1]}</span></span>${q[3]?`<button class="gob" data-ms2="${q[3]}">Go</button>`:''}</div>`).join('')}</div>`,1);wire();on('[data-ms2]',b=>{shut();mission(b.dataset.ms2)})};
 const face=()=>{const t=S.t,hd=(a,l,w)=>`<line x1="100" y1="100" x2="${100+l*Math.sin(a)}" y2="${100-l*Math.cos(a)}" stroke="#1b2250" stroke-width="${w}" stroke-linecap="round"/>`;show(`<div class="app"><div class="phd"><b>Clock</b></div><svg viewBox="0 0 200 200" class="cf" role="img" aria-label="${clock()}"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#c79a4b" stroke-width="6"/>${[...Array(12)].map((_,i)=>`<text x="${100+74*Math.sin((i+1)*Math.PI/6)}" y="${106-74*Math.cos((i+1)*Math.PI/6)}" text-anchor="middle" font-size="16" fill="#1b2250">${i+1}</text>`).join('')}${hd(t%720/720*6.2832,44,7)}${hd(t%60/60*6.2832,66,4)}<circle cx="100" cy="100" r="5" fill="#c79a4b"/></svg><p class="ct">${clock()}</p><div class="ln al"><span><b>Alarm</b><span>06:00, every weekday</span></span><small>On</small></div></div>`,1);wire()};
 const thread=k=>{const[n,t,a]=chat(k),d=said[k],bb=(x,me)=>`<p class="bub${me?' me':''}">${x}</p>`,o=old[k];show(`<div class="app th"><div class="phd"><button data-bk aria-label="Back to messages">‹</button>${av(k)}<b>${n}</b></div><div class="ms1">${o?`<small class="dy">Yesterday</small>${bb(o[0])}${bb(o[1],1)}${bb(o[2])}`:''}<small class="dy">Today</small>${bb(t)}${d!=null?bb(a[d][0],1)+`<div id="rp">${bb(a[d][1])}</div>`:''}</div>${d==null?`<div class="rs"><small>Choose a reply</small>${a.map((q,i)=>`<button data-r="${i}">${q[0]}</button>`).join('')}</div>`:k==='friend'&&going('mez')&&f.davened?'<div class="rs"><button data-ms2="mez">Go to Noa now</button></div>':''}</div>`,1);wire();const m=$('#panel .ms1');m.scrollTop=9999;
  on('[data-ms2]',b=>{shut();mission(b.dataset.ms2)});on('[data-r]',q=>{said[k]=+q.dataset.r;const r=a[said[k]];if(S.day===1){LS.set('msgs_'+S.who,{...LS.get('msgs_'+S.who,{}),[k]:[t,...r]})}S.t+=1;save();A.tone(880,.12,.08);thread(k);const e=$('#rp');e.innerHTML='<p class="bub typ" aria-label="Writing"><i></i><i></i><i></i></p>';$('#panel .ms1').scrollTop=9999;wait(1300).then(()=>{if(!e.isConnected)return;e.innerHTML=bb(r[1]);A.tone(1175,.16,.07);$('#panel .ms1').scrollTop=9999})})};
 home()}
/* something to eat or drink, gone in a few taps */
const bites=(t,pics,label,snd)=>new Promise(f=>{let i=0;const draw=()=>{panel(`<h2>${t}</h2><button class="food" data-bt aria-label="${label}"><img src="${IMG[pics[i]]}" alt=""></button><p class="soft" style="text-align:center;margin:0">${label}</p>`,0);on('[data-bt]',async()=>{if(i===pics.length-1)return;snd();i++;$('#panel .food img').src=IMG[pics[i]];if(i===pics.length-1){await wait(900);shut();f()}})};draw()});
/* breakfast: choose the bracha, say it, then eat. On Monday the character names it; on Tuesday the player chooses */
const FOOD={apple:['haetz','an apple','An apple grows on a tree, so its bracha is Borei Pri Ha’etz.'],yoghurt:['shehakol','yoghurt','Yoghurt is made from milk, and its bracha is Shehakol.']};
function eat(k){const f=F(),[b,n,why]=FOOD[k];if((f.eaten||{})[k])return cap('I’ve had enough '+(k==='apple'?'fruit':k)+' for now.');if(!clean())return needWash('eat');
 const go=()=>recite(b,async()=>{await bites(k==='apple'?'My apple':'My yoghurt',k==='apple'?['ap0','ap1','ap2']:['yo0','yo1','yo2'],'Tap to eat',()=>{for(let i=0;i<3;i++)A.noise(k==='apple'?2600:700,.13,.16,i*.2,.8)});f.eaten={...f.eaten,[k]:1};f.ate=1;did('eat');save();
  after(k==='apple'?'my apple':'my yoghurt',()=>{panel(`<h2>${k==='apple'?'That was a good apple':'That was good yoghurt'}</h2><p>I davened, I ate, and I’ve said thank you.</p><div class="list"><button class="btn" data-a>Start the day</button><button class="btn alt" data-b>Stay at home a little longer</button></div>`);on('[data-a]',finish);on('[data-b]',()=>{shut();go1('There’s no hurry.')})})});
 if(S.day===1){panel(`<h2>I’ll have ${n}</h2><p>${why}</p><button class="btn" data-x>Say the bracha</button>`,null,1);return on('[data-x]',()=>{shut();go()})}
 panel(`<h2>I’ll have ${n}</h2><p class="soft" id="wt">Which bracha do I say?</p><div class="list">${shuffle([['haetz','Borei Pri Ha’etz'],['shehakol','Shehakol'],['x','Hamotzi']]).map(q=>`<button class="btn alt" data-q="${q[0]}">${q[1]}</button>`).join('')}</div>`,null,1);
 on('[data-q]',q=>{if(q.dataset.q===b){A.good(3);shut();go()}else{A.no();shake(q);q.style.opacity=.45;$('#wt').textContent=q.dataset.q==='x'?'Hamotzi is for bread.':q.dataset.q==='haetz'?'That one is for fruit that grows on trees.':'Shehakol is for foods without a bracha of their own.';if(!S.help.includes('eat'))S.help.push('eat')}})}
/* bread is a meal: wash, two brachot, eat, and thank Hashem afterwards */
function bread(){const f=F();if((f.eaten||{}).bread)return cap('I’ve had enough bread for now.');panel(`<h2>Bread for breakfast</h2><p>${S.day===1?'Bread is a meal, so it has more to it. I wash my hands first, and I say a longer thank you afterwards.':'Bread is a meal. What do I do first?'}</p><div class="list"><button class="btn" data-a>${S.day===1?'Wash for bread':'Wash my hands'}</button>${S.day===2?'<button class="btn alt" data-h1>Say Hamotzi</button>':''}<button class="btn alt" data-b>Something smaller</button></div>`,null,1);on('[data-b]',()=>{shut();cap('')});on('[data-h1]',b=>{A.no();helped('eat');shake(b);b.style.opacity=.45});on('[data-a]',()=>{shut();walk(3080,washBread)})}
function washBread(){let n=0,lock=false;panel(`<h2>Washing for bread</h2><p class="soft" id="wt">${S.day===1?'This isn’t like the morning. I pour twice on the right hand, then twice on the left.':'How do I wash for bread?'}</p>${POUR()}<div class="two">${['L','R'].map((h,i)=>`<button class="btn alt hd" data-h="${h}">${i?'Right hand':'Left hand'}<svg viewBox="0 0 32 12" width="32" height="12" aria-hidden="true">${[0,1].map(k=>`<circle class="d${h}" cx="${8+k*16}" cy="6" r="5" fill="#5a669f"/>`).join('')}</svg></button>`).join('')}</div>`,120,1);
 on('[data-h]',async b=>{if(lock)return;const h=b.dataset.h;if(h!==(n<2?'R':'L')){A.no();helped('eat');shake(b);$('#wt').textContent=n?'For bread, I finish the right hand and then do the left.':'I start with the right hand.';return}lock=true;if(!await pourOn(h))return;$$('#panel .d'+h)[n%2].setAttribute('fill','#ffc75e');n++;lock=false;if(n<4)return;await wait(250);shut();
  recite('netilat',()=>{panel(`<h2>Washing for bread</h2><p class="soft">Now I dry my hands. I don’t talk until I’ve tasted the bread.</p><button class="tow" data-t aria-label="Dry my hands on the towel"><img src="${IMG.towel}" alt=""></button>`,120);on('[data-t]',async()=>{A.cloth();$('#panel .tow').outerHTML=`<img class="pic" src="${IMG.dry}" alt="Drying my hands">`;await wait(1400);shut();
   recite('hamotzi',async()=>{await bites('My bread',['br0','br1','br2'],'Tap to eat',()=>{for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8)});recite('bentch',()=>{const f=F();f.eaten={...f.eaten,bread:1};f.ate=1;did('eat');S.t+=15;save();panel(`<h2>That was a good breakfast</h2><p>I washed, said Hamotzi, and thanked Hashem afterwards.</p><div class="list"><button class="btn" data-a>Start the day</button><button class="btn alt" data-b>Stay at home a little longer</button></div>`);on('[data-a]',finish);on('[data-b]',()=>{shut();go1('There’s no hurry.')})})})})})})}
function finish(){shut();if(F().out!=null)LS.set('worn_'+S.who,F().out);LS.set('done_'+S.who+S.day,true);A.good(5);review();LS.set('save5',null)}
/* the sun comes up as they daven, at home or in shul */
async function sunrise(g){busy=true;await dawn();await vista(0);$('#acts').style.visibility='';busy=false;F().davened=1;hots();lastL=-1;g()}
/* the front door lets you leave with davening still to say, but not in pyjamas */
function goOut(seen){const f=F();if(f.davened){panel(`<h2>Start the day</h2><p>${f.ate?'':'I haven’t had breakfast yet. '}${f.siddur?'My siddur isn’t back on the shelf yet. ':''}${(f.chat||{}).friend==null?'Noa has sent me a message. ':''}${open2().length?'What’s next?':'Shall I go?'}</p><div class="list">${open2().map(k=>`<button class="btn" data-ms2="${k}">${MISS[k][0]}</button>`).join('')}<button class="btn${open2().length?' alt':''}" data-a>${open2().length?'Finish the morning here':'Yes, start the day'}</button><button class="btn alt" data-b>Stay at home a little longer</button></div>`);on('[data-ms2]',b=>{shut();mission(b.dataset.ms2)});on('[data-a]',async()=>{shut();busy=true;cap('');await mezuzah();busy=false;$('#char').style.opacity=1;finish()});return on('[data-b]',()=>{shut();S.day===1?go1('There’s no hurry.'):cap('')})}if(!f.dressed)return cap('I’ll get dressed before I go out.');if(!f.shoes)return cap(S.day===2?'I’ve forgotten my shoes.':'I need my shoes before I go out.');
 const miss=[['modeh',MA()],['netilat','Al Netilat Yadayim'],['asher','Asher Yatzar'],['boker','the morning brachot'],['torah','the brachot on Torah']].filter(q=>!f[q[0]]),n=miss.map(q=>q[1]);if(S.day===2&&!seen){panel(`<h2>I’m almost ready</h2><p>Have I forgotten anything?</p><div class="list"><button class="btn alt" data-a>Let me check</button><button class="btn alt" data-b>Show me what I’ve missed</button><button class="btn" data-c>I’m ready to go</button></div>`,null,1);on('[data-a]',()=>{quick=false;shut();cap('')});on('[data-b]',()=>{shut();miss.forEach(q=>helped(q[0]));n.length?goOut(1):cap('I’ve said everything I say at home.')});return on('[data-c]',()=>{shut();if(!M()&&!n.length)return goOut(1);S.forgot=miss.map(q=>q[0]);leave()})}
 if(!n.length&&M())return leave();
 if(!n.length){panel(`<h2>Shall I go to shul?</h2><p>I can daven in shul, or here at home.${(f.chat||{}).shul===0?' I told the group I’d be there. If I stay, I’ll let them know.':''}</p><div class="list"><button class="btn" data-a>Daven at home</button><button class="btn alt" data-b>Go to shul</button></div>`,null,1);on('[data-a]',()=>{shut();if((f.chat||{}).shul===0)f.chat.shul=1;trySay('daven')});return on('[data-b]',()=>{shut();leave()})}
 panel(`<h2>Before I go</h2><p>I haven’t said ${n.length>1?n.slice(0,-1).join(', ')+' or '+n[n.length-1]:n[0]} yet.</p><div class="list"><button class="btn" data-a>Stay and finish</button><button class="btn alt" data-b>Leave them for shul</button><button class="btn alt" data-c>Stop here for today</button></div>`);
 on('[data-a]',()=>{shut();S.day===1?go1('Let’s finish at home.'):cap('Let’s finish at home.')});on('[data-b]',()=>{S.defer=miss.map(q=>q[0]);shut();leave()});on('[data-c]',finish)}
const glow=()=>{const e=$('#lamp2');if(e)e.style.opacity=F()[room()==='kit'?'lamp3':'lamp2']?1:0};
function hots(){const ht=HS.filter(h=>roomAt(h.x)===room()&&(!h.if||h.if())).map(h=>`<button class="hs${h.exit?' exit':''}${h.q?' q':''}${h.lab?' lab':''}" data-h="${h.id}" style="left:${px(h.x)};top:${px(h.y)};width:${px(h.w)};height:${px(h.h)}" aria-label="${h.exit?'Go to the '+h.n.toLowerCase():h.n}"><span>${h.n}</span></button>`).join('');if(hots.s!==ht){hots.s=ht;$('#hot').innerHTML=ht}}
/* leaving by the edge of one room brings you in at the edge of the next */
async function enter(k,fromLeft,g){busy=true;$('#fade').style.background=NO<.45?'#cdbd9f':'';$('#fade').style.opacity=1;A.step();await wait(300);const[x,w]=ROOMS[k];S.x=fromLeft?x+110:x+w-110;face=fromLeft?1:-1;build();place(true);save();await wait(60);$('#fade').style.opacity=0;await wait(220);busy=false;if(mode==='play')S.day===1?(hint(true),cap(hintNow()[1])):cap('');g&&g()}
function resize(){vw=innerWidth;vh=innerHeight;sc=Math.max(vh/H,.8,vw/W);oy=vh-H*sc;document.documentElement.style.setProperty('--s',sc);if(oy>0)oy=0;build();place(true)}
function place(now){const[rx,rw]=ROOMS[room()],vis=vw/sc,want=vis>=rw?rx+(rw-vis)/2:Math.max(rx,Math.min(rx+rw-vis,(mode==='title'?330:S.x+(tx!=null?face*30:0)+(S.pose!=='up'?-157:0))-vis/2));cam=now?want:cam+(want-cam)*.09;
 const t=`translate3d(${(-cam*sc).toFixed(1)}px,${oy.toFixed(1)}px,0)`;$('#world').style.transform=t;$('#hot').style.transform=t;
 /* room labels never leave the screen: they wait at its edge */
 $$('#hot .exit').forEach(e=>{const w=e.w=e.w||e.offsetWidth,l=e.l=e.l??parseFloat(e.style.left),X=l-cam*sc;e.style.transform=`translateX(${(Math.max(8,Math.min(vw-w-8,X))-X).toFixed(1)}px)`});
 $('#char').style.transform=`translate3d(${px(S.x)},${px(FEET[room()])},0)`}
let lastL=-1,stepAt=0,blink=0;
function tick(t){requestAnimationFrame(tick);const dt=Math.min(50,t-(tick.t||t));tick.t=t;
 if(mode==='shul'||mode==='studio')return;
 if(tx!=null){const d=tx-S.x,v=fast?1e6:dt*.4;if(Math.abs(d)<=v){S.x=tx;tx=null;phase=0;const g=then;then=null;save();g&&g()}else{face=d>0?1:-1;S.x+=face*v;phase+=dt*(frames.length>1?.4*6.283/(326*TALL[room()]/440):.0135);if(phase>stepAt+Math.PI){stepAt=phase;A.step(room()==='bath')}got('walk')}}
 else if(phase)phase=stepAt=0;
 if(frames.length>1&&$('#bod')){const w=tx!=null,five=frames.length>4,n=!w?0:five?1+Math.floor(phase/6.283*5)%5:1+Math.floor(phase/3.1416*3)%3;if(frames.n!==n){frames.n=n;frames.forEach((e,i)=>e.classList.toggle('off',i!==n));frames.sk.forEach((e,i)=>e.classList.toggle('off',i!==n))}
  $('#bod').style.transform=`scaleX(${face}) translateY(${(w?0:Math.sin(t*.002)*.8).toFixed(1)}px)`}
 S.Ls+=(S.L-S.Ls)*Math.min(1,dt*.0011);if(Math.abs(S.Ls-lastL)>.002){lastL=S.Ls;lit(S.Ls)}
  if(tick.c!==S.t){tick.c=S.t;$('#clk').textContent=clock()}
 place()}
function lit(l){const c=(a,b)=>Math.max(0,Math.min(1,(l-a)/(b-a))),v=c(.5,1);
 NO=(1-c(.12,.9)).toFixed(3);$$('#rooms .nite,#fd .nite,#objs .nite').forEach(e=>e.style.opacity=NO);$('#warm').style.opacity=(c(.4,.85)*(1-c(.9,1))*.1).toFixed(3);
 const b=`brightness(${(.74+.26*c(.05,.8)).toFixed(2)})`;$('#objs').style.filter=b;$('#char').style.filter=b;
 $$('#vista .nite').forEach(e=>e.style.opacity=(1-Math.min(1,v*1.3)).toFixed(3));const s=$('#vsun');if(s)s.style.transform=`translateY(${((1-v)*62).toFixed(1)}%)`,s.style.opacity=Math.min(1,v*2.2);
 $('#sunp').innerHTML=`<svg viewBox="0 0 92 46"><rect width="92" height="46" fill="hsl(${235-l*30} ${50+l*20}% ${18+l*45}%)"/><circle cx="46" cy="${52-l*34}" r="11" fill="#ffd36b"/><path d="M0 37C14 33 24 32 32 33L42 22 48 21 58 34C70 38 82 37 92 38V46H0Z" fill="#141a45"/></svg>`}

/* ===== MOVING AND TOUCHING ===== */
function walk(x,g){read(false);if(S.pose!=='up')return g&&g();const k=roomAt(x),[rx,rw]=ROOMS[room()];if(k!==room()){const to=NEXTDOOR(room(),k),d=RIGHT[room()]?1:-1;tx=d>0?rx+rw-60:rx+60;then=()=>enter(to,d>0,()=>walk(x,g));return}
 tx=Math.max(rx+60,Math.min(rx+rw-60,x));then=g||null}
const NEXT={x_bath:930,x_living:1480,x_bed1:660,x_bed2:660,x_kit:3560,x_living2:1480};
$('#hot').addEventListener('click',e=>{const b=e.target.closest('.hs');if(!b||mode!=='play')return;e.stopPropagation();if((busy||tx!=null)&&went===b.dataset.h){fast=true;return}if(busy)return;fast=false;went=b.dataset.h;A.on();clearHint();if(S.day===2)cap('');const h=HS.find(q=>q.id===b.dataset.h);if(h.exit)walk(NEXT[h.id]);else if(S.pose==='up'&&h.sx)walk(h.sx,()=>{face=(h.x+h.w/2)>=S.x?1:-1;h.go()});else h.go()});
$('#stage').addEventListener('click',e=>{if(mode!=='play'||document.body.classList.contains('pan'))return;if(tx!=null&&went==='floor'){fast=true;return}if(busy)return;fast=false;went='floor';A.on();{const wx=e.clientX/sc+cam,wy=(e.clientY-oy)/sc,k=S.who+'lie',m=META[k];if(S.pose==='up'?Math.abs(wx-S.x)<46&&wy<FEET[room()]&&wy>FEET[room()]-TALL[room()]:wx>m[0]&&wx<m[0]+m[2]&&wy>m[1]-20&&wy<m[1]+m[3])return $('#say').click()}clearHint();if(S.pose!=='up')return cap('I’m still in bed. Tap the bed to get up.');{const[rx,rw]=ROOMS[room()];walk(Math.max(rx+1,Math.min(rx+rw-1,e.clientX/sc+cam)))}});
function clearHint(){idle=0;$$('.hint').forEach(e=>e.classList.remove('hint'))}
const HINT={modeh:['say','Before I reach for anything, I say thank you. Tap Say, or tap me.'],wash:['cup','I’ll wash my hands. I keep a cup and basin beside my bed, so I can wash before I walk anywhere.'],up:['getup','Now I’ll get out of bed.'],wc:['wc','I need the toilet. The bathroom’s through there.'],basin:['basin','I’ll wash my hands at the basin.'],tzitzit:['wardrobe','I’ll get dressed. My tzitzit are in the wardrobe.'],dress:['wardrobe','I’ll get dressed. My clothes are in the wardrobe.'],shoes:['wardrobe','Next, my shoes.'],torah:['say','I’d like to learn something. First, the brachot on Torah. Tap Say.'],door:['door','I’m ready for shul. The front door’s on the right.'],daven:['say','Now Shema and the Amidah. I can say them here at home. Tap Say. I could also go to shul, through the front door.'],away:['books','I’ve finished davening. I’ll put my siddur back on the shelf.'],eat:['fruit','Now I can have breakfast. There’s fruit and bread on the kitchen counter, and yoghurt in the fridge.'],done:['door','When I’m ready to start the day, I’ll go to the front door.']};
function hintNow(){const d=due(),f=F();if((d==='modeh'||d==='netilat'||d==='asher')&&up()&&room()==='bath')return['x_bed1','I’ll say it outside the bathroom.'];if(d==='modeh'&&up())return['say','Tap Say, or tap me, to say '+MA()+'.'];if(d==='netilat')return['say','Now the bracha for washing hands. Tap Say, or tap me.'];if(d==='asher')return['say','Next is Asher Yatzar, to thank Hashem for my body. Tap Say.'];
 if(d==='tzitzit'&&f.corners&&!f.tz)return['say','Now the bracha on tzitzit. Tap Say.'];if(d==='boker')return f.siddur?['say','I’ll say the morning brachot at the window. Tap Say.']:['books','I need my siddur. It’s on the bookshelf'+(room()==='living'?'.':' in the living room.')];if(d==='wc'&&room()==='bath')return['wc','I need the toilet.'];return HINT[d]}
function hint(auto,to){clearHint();let[id,t]=to||hintNow();const h=HS.find(q=>q.id===id);if(h&&roomAt(h.x)!==room())id={bed:{bath:'x_bath',living:'x_living'},bath:{bed:'x_bed1'},living:{bed:'x_bed2',kit:'x_kit'},kit:{living:'x_living2'}}[room()][NEXTDOOR(room(),roomAt(h.x))];if(!auto){const k=due();if(!S.help.includes(k))S.help.push(k)}if(id==='say')$('#say').classList.add('hint');else{const e=$(`[data-h="${id}"]`);e&&e.classList.add('hint')}cap(t)}
/* the rooms, as pictures: tap one and you're there */
$('#go').onclick=()=>{A.on();quick=false;if(busy||tx!=null||mode!=='play')return;A.tick();clearHint();if(S.pose!=='up')return cap('I’m still in bed. Tap the bed to get up.');const P=[['bed','Bedroom',430,'330 250 420 300'],['bath','Bathroom',1066,'90 180 420 300'],['living','Living room',1650,'60 160 560 400'],['kit','Kitchen',3130,'420 180 560 400']];
 panel(`<h2>Where shall I go?</h2><div class="rooms">${P.map(p=>`<button data-r="${p[0]}" ${room()===p[0]?'disabled':''}><svg viewBox="${p[3]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${IMG[p[0]]}" width="${ROOMS[p[0]][1]}" height="800"/></svg>${p[1]}${room()===p[0]?' (I’m here)':''}</button>`).join('')}<button data-r="shul"><svg viewBox="330 180 560 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${IMG.shul}" width="1200" height="800"/></svg>Shul</button></div>`,null,1);
 on('[data-r]',b=>{const r=b.dataset.r;shut();fast=true;if(r==='shul')return F().davened?cap('I’ve already davened this morning.'):walk(2360,()=>{fast=false;quick=true;goOut()});walk(P.find(p=>p[0]===r)[2],()=>{fast=false})})};
$('#hintb').onclick=()=>{A.on();if(!busy)hint()};

/* ===== PANELS ===== */
function panel(html,sh,x){if(x)html='<button class="cl" data-cl aria-label="Not now">✕</button>'+html;clearHint();document.body.classList.add('pan');const p=$('#panel');p.innerHTML=html;p.scrollTop=0;requestAnimationFrame(()=>{const top=vh-p.offsetHeight-88,ft=oy+(S.pose==='up'?FEET[room()]-60:560)*sc;shift=sh!=null?sh:Math.max(0,Math.min(ft-top,250));$('#stage').style.transform=`translateY(${-shift}px)`});if(x)p.querySelector('[data-cl]').onclick=()=>{shut();cap('')};return p}
function shut(){document.body.classList.remove('pan');$('#panel').innerHTML='';shift=0;$('#stage').style.transform='';V.stop();idle=0}
const on=(sel,fn)=>$$('#panel '+sel).forEach(b=>b.onclick=()=>fn(b));
const shake=b=>{b.classList.remove('shake');void b.getBoundingClientRect();b.classList.add('shake')};
$('#say').onclick=()=>{A.on();if(busy||tx!=null||mode!=='play')return;A.tick();clearHint();const ids=['modeh','netilat','asher',...(M()?['tzitzit']:[]),'boker','torah',...(M()?[]:['daven'])];
 panel(`<h2>What shall I say?</h2><div class="list">${ids.map(i=>`<button class="row" data-s="${i}"><span><b>${i==='modeh'&&!M()?SAY[i].nw:SAY[i].n}</b><span class="soft">${SAY[i].en}</span></span><span class="he">${i==='modeh'&&!M()?'מודה אני':SAY[i].he}</span></button>`).join('')}</div><div class="foot"><button class="btn alt" data-x>Say nothing yet</button></div>`,null,1);
 on('[data-x]',shut);on('[data-s]',b=>{shut();trySay(b.dataset.s)})};
function trySay(id){const f=F(),bath=S.pose==='up'&&room()==='bath';
 if(bath)return nudge('I’ll step outside the bathroom to say that.');
 if(id==='modeh')return f.modeh?cap('I’ve already said '+MA()+'.'):recite(id,()=>{f.modeh=1;did('modeh');light(.1);hots();go1('Thank You for this new day.')});
 if(!f.modeh)return nudge('I’d like to start with '+MA()+'.');
 if(id==='asher'&&!f.wc)return nudge('I say Asher Yatzar after I’ve used the toilet and washed my hands.');
 if(!clean())return needWash('say '+SAY[id].n.replace('The ','the '));
 cover();
 if(id==='netilat'){if(f.netilat)return cap('I’ve already said this bracha.');return recite(id,()=>{f.netilat=1;did('netilat');light(.2);go1('My hands are ready for the day.')})}
 if(id==='asher'){if(f.asher)return cap('I’ve already said Asher Yatzar.');return recite(id,()=>{f.asher=1;did('asher');light(.36);hots();go1('I’ve thanked Hashem for my body.')})}
 if(id==='tzitzit'){if(f.tz)return cap('I’m already wearing my tzitzit.');if(!f.corners)return cap('First I’ll take my tzitzit out of the wardrobe and check them.');return recite(id,()=>{f.tz=1;did('tzitzit');dressed('I put on my tzitzit, and the rest of my clothes.')})}
 if(id==='boker'){if(f.boker)return cap('I’ve already said these.');if(!f.wc)return nudge('I need the toilet first.');if(!f.dressed||!f.shoes)return notReady();if(!f.siddur)return cap('First I’ll get my siddur from the bookshelf in the living room.');return walk(1590,()=>{face=1;read(true);recite(id,finale)})}
 if(id==='daven'){if(f.davened)return cap('I’ve already davened.');if(!f.wc)return nudge('I need the toilet first.');if(!f.dressed||!f.shoes)return notReady();if(!f.netilat)return nudge('I haven’t said Al Netilat Yadayim yet.');if(!f.asher)return nudge('I haven’t said Asher Yatzar yet.');if(!f.boker)return cap('I’ll start with the morning brachot.');if(!f.torah)return cap('I’d like to say the brachot on Torah first.');if(!f.siddur)return cap('First I’ll get my siddur from the bookshelf in the living room.');return walk(1590,()=>{face=1;read(true);recite('daven',()=>{f.home=1;did('daven');sunrise(()=>go1('I’ve davened at home this morning.'))})})}
 if(id==='torah'){if(f.torah)return cap('I’ve already said them today.');return walk(1830,()=>{face=1;read(true);recite(id,()=>{panel(`<h2>Now I learn something</h2><p class="he" style="font-size:27px;text-align:center;line-height:1.5">יְבָרֶכְךָ ה׳ וְיִשְׁמְרֶךָ</p><p style="text-align:center">May Hashem bless you and keep you.</p><p class="soft" style="text-align:center">Bamidbar 6:24. The siddur puts verses like this one straight after the brachot, so that some Torah is learnt at once.</p><button class="btn" data-x>Close the Chumash</button>`);on('[data-x]',()=>{shut();f.torah=1;did('torah');light(.74);hots();go1('I’ve learnt some Torah this morning.')})})})}}

/* saying it. The player sets the pace. On Monday each line is shown; on Tuesday they say what they remember, then check */
const PAGES={daven:[3,3],asher:[3,4],torah:[3,5,4]};
function recite(id,done,stay){const s=SAY[id],w=id==='modeh'&&!M(),ph=s.ph.map((q,i)=>w&&i===0?['מוֹדָה אֲנִי לְפָנֶיךָ','Modah ani lefanecha',q[2]]:q),key=id==='modeh'?(w?'modeh_w':'modeh_m'):id,mem=S.day===2&&!['shehakol','haetz','daven','likboa','tevilah'].includes(id),pg=PAGES[id]||[ph.length];let i=0;const seen=new Set(mem?[]:ph.map((q,k)=>k));
 const draw=()=>{const from=pg.slice(0,i).reduce((a,b)=>a+b,0),ks=ph.slice(from,from+pg[i]).map((q,k)=>from+k),last=i===pg.length-1,all=ks.every(k=>seen.has(k));
  panel(`<h2>${w?s.nw:s.n}${pg.length>1?` <small class="soft">${i+1} of ${pg.length}</small>`:''}</h2><p class="soft">${s.part?(Array.isArray(s.part)?s.part[i]:s.part)+' ':''}${mem?'Say what you remember. Tap a line to check it.':'Say it aloud, or follow silently.'}</p><div class="lines">${ks.map(k=>seen.has(k)?`<div><span class="he">${ph[k][0]}</span><span class="tl">${ph[k][1]}</span><span class="en">${ph[k][2]}</span></div>`:`<button data-o="${k}"><span class="he">${ph[k][0].split(' ')[0]} …</span><span class="tl">${ph[k][1].split(' ')[0]} …</span></button>`).join('')}</div><div class="foot">${FILES['v_'+key]?'<button class="btn alt" data-l>Listen</button>':''}${all?'':'<button class="btn alt" data-all>Show all the lines</button>'}<div class="two">${i?'<button class="btn alt" data-p>Back</button>':''}<button class="btn" data-n>${last?'Finish':'Next'}</button></div></div>`,0,stay?0:1);
  on('[data-o]',b=>{seen.add(+b.dataset.o);A.tone(392,.8,.06,0,'triangle');const y=$('#panel').scrollTop;draw();$('#panel').scrollTop=y});on('[data-all]',()=>{ks.forEach(k=>seen.add(k));A.tone(392,.8,.06,0,'triangle');draw()});on('[data-p]',()=>{i--;draw()});on('[data-l]',()=>{V.stop();voice(key)});
  on('[data-n]',()=>{A.tone([294,370,440][i%3],1,.07,0,'triangle');if(last){V.stop();shut();done();save()}else{i++;draw()}})};draw()}

/* washing: right, left, right, left, right, left */
const POUR=()=>`<div class="pour" id="pour" data-s="0"><img src="${IMG.po0}" alt="One hand holds the cup over the other"><img src="${IMG.po1}" alt="" class="p p1"><div class="p p2"><img src="${IMG.po2}" alt=""><img src="${IMG.poa}" alt="" class="s2"><img src="${IMG.pob}" alt="" class="s3"></div><img src="${IMG.po3}" alt="" class="p p3"></div>`;
/* the hands change over; the cup tips, pours, and runs dry */
async function pourOn(h){const P=$('#pour'),L=h==='L',s=(n,t)=>{P.dataset.s=n;return wait(t)};if(P.classList.contains('lft')!==L){P.classList.add('sw');await wait(200);P.classList.toggle('lft',L);P.classList.remove('sw');await wait(230)}A.water();await s(1,360);await s(2,820);await s(3,520);await s(0,260);return P.isConnected}
function wash(){if(!F().modeh)0;if(S.pose==='lie'){S.pose='sit';got('sit');A.cloth();people();hots()}let n=0;const first=!F().modeh;
 const p=panel(`<h2>Washing my hands</h2><p class="soft" id="wt">${S.day===1?'I hold the cup in my left hand and pour on the right. Then I swap hands. Three times each. Choose the hand to pour on.':'Choose the hand to pour on.'}</p>${POUR()}<div class="two">${['L','R'].map((h,i)=>`<button class="btn alt hd" data-h="${h}">${i?'Right hand':'Left hand'}<svg viewBox="0 0 48 12" width="48" height="12" aria-hidden="true">${[0,1,2].map(k=>`<circle class="d${h}" cx="${8+k*16}" cy="6" r="5" fill="#5a669f"/>`).join('')}</svg></button>`).join('')}</div><button class="lk" data-w2>${S.cup?'I wash in the bathroom':'I wash beside my bed'}</button>`,120,1);
 on('[data-w2]',()=>{S.cup=!S.cup;LS.set('cup_'+S.who,S.cup);shut();objects();hots();save();cap(S.cup?'From now on, the cup and basin will be beside the bed.':'From now on, I’ll wash in the bathroom.')});
 let lock=false;const go=async g=>{if(lock)return;const h=g.dataset.h,want=n%2?'L':'R';if(h!==want){A.no();helped('wash');$('#wt').textContent=n?'I swap hands each time: right, left, right, left, right, left.':'I start with the right hand.';shake($('#wt'));return}
  lock=true;$('#wt').textContent=S.day===2?'':n%2?'The cup is in my right hand now, and I pour on the left.':'The cup is in my left hand, and I pour on the right.';const i=n>>1;if(!await pourOn(h))return;$$('.d'+h)[i].setAttribute('fill','#ffc75e');n++;lock=false;
  if(n===6){await wait(350);panel(`<h2>Washing my hands</h2><p class="soft">${S.day===1?'Now I dry them, before the bracha. Tap the towel.':'Tap the towel.'}</p><button class="tow" data-t aria-label="Dry my hands on the towel"><img src="${IMG.towel}" alt=""></button>`,120);await new Promise(f=>on('[data-t]',f));A.cloth();$('#panel .tow').outerHTML=`<img class="pic" src="${IMG.dry}" alt="Drying my hands">`;await wait(1500);shut();F().washed=1;if(F().wc)F().rinsed=1;did('wash');light(.15);objects();people();hots();const w=S.want;S.want=null;go1('My hands are clean.'+(w?` I wanted to ${w}.`:''))}};
 p.querySelectorAll('[data-h]').forEach(g=>{g.onclick=()=>go(g);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(g)}}})}

async function getUp(){const f=F(),early=!f.modeh;cover();
 busy=true;A.cloth();S.pose='up';S.x=290;S.up2=1;objects();people();hots();A.step();got('sit');got('floor');await wait(1500);got('stand');light(.24);S.up2=0;people();busy=false;
 early?go1('I’m up. I haven’t said '+MA()+' yet, and I still can.'):go1(S.day===1?'I’m up. Tap the floor to walk, and tap things to use them.':'I’m up.')}

function dressed(t){const f=F();f.dressed=1;did('dress');A.cloth();got('clothes');light(.44);save();people();hots();cap(t);if(S.day===2)return;busy=true;wait(2400).then(()=>{busy=false;shoes()})}
/* something different to wear each day */
function outfit(){const worn=LS.get('worn_'+S.who,null),N=M()?['White shirt','Blue shirt','Green shirt']:['Blue dress','Green dress','Plum dress'];panel(`<h2>What shall I wear today?</h2>${worn!=null?'<p class="soft">Yesterday’s clothes are in the wash.</p>':''}<div class="fits">${['','_g','_p'].map((o,i)=>o===worn?'':`<button data-o="${i}"><img src="${IMG[S.who+'_stand'+o]}" alt="">${N[i]}</button>`).join('')}</div>`,0,1);
 on('[data-o]',b=>{F().out=['','_g','_p'][+b.dataset.o];A.cloth();save();shut();M()?corners():sleeves()})}
/* tzitzit: check the four corners before the bracha */
function corners(){if(F().corners)return go1('I’ve checked my tzitzit.');let n=0;
 const c=[[77,254,20,196,64,120],[102,284,84,226,76,96],[260,288,202,226,74,96],[285,262,276,196,64,120]],t=(x,y)=>ln(`M${x} ${y-10}c-13 6 12 11 -3 18s-17 -6 -3 -10 18 8 7 17 -20 -3 -8 -10 21 11 5 15`,'#fff8e6',4)+ln(`M${x} ${y-10}c-13 6 12 11 -3 18s-17 -6 -3 -10 18 8 7 17 -20 -3 -8 -10 21 11 5 15`,'#8b7c66',1.2);
 panel(`<h2>Check the four corners</h2><p class="soft">${S.day===1?'I check that the strings aren’t tangled before I put them on. Tap each corner.':'Tap each corner.'}</p><div class="big"><svg viewBox="0 0 360 326">${r(0,0,360,326,'#a8683f',18)}<image href="${IMG.o_tzitzit}" x="70" y="8" width="222" height="310"/>${c.map(([x,y,a,b,w,h],i)=>`<g class="tap" data-c="${i}" tabindex="0" role="button" aria-label="Corner ${i+1}"><rect x="${a}" y="${b}" width="${w}" height="${h}" fill="#0000"/><g class="tg"><circle cx="${x}" cy="${y}" r="22" fill="#ffc75e" opacity=".45"/>${t(x,y)}</g></g>`).join('')}</svg></div>`,120,1);
 $$('#panel [data-c]').forEach(g=>{const go=async()=>{if(g.ok)return;g.ok=1;g.querySelector('.tg').remove();A.good(n);A.cloth();n++;if(n===4){await wait(600);shut();F().corners=1;light(.42);go1(S.day===1?'The strings are untangled. It’s light enough outside now to say the bracha.':'The strings are untangled, and it’s light outside.')}};g.onclick=go;g.onkeydown=e=>e.key==='Enter'&&go()})}
/* her version: right sleeve first, then the scarf */
function sleeves(){let n=0;
 const pn=panel(`<h2>Getting dressed</h2><p class="soft" id="wt">${S.day===1?'I start with the right sleeve. Tap each sleeve.':'Tap each sleeve.'}</p><div class="big"><svg viewBox="0 0 360 284">${r(0,0,360,284,'#8a5a34',18)}<defs><clipPath id="cR"><path d="M0 0H64L70 80 66 130 62 260H0Z"/></clipPath><clipPath id="cL"><path d="M260 0H196L190 80 194 130 198 260H260Z"/></clipPath><clipPath id="cB"><path d="M64 0H196L190 80 194 130 198 260H62L66 130 70 80Z"/></clipPath></defs><g transform="translate(50 6)"><image href="${IMG.card}" width="260" height="250" clip-path="url(#cB)"/>${['R','L'].map((h,i)=>`<g class="tap" data-h="${h}" tabindex="0" role="button" aria-label="${i?'Left':'Right'} sleeve"><rect x="${i?190:-46}" y="10" width="116" height="250" fill="#0000"/><image href="${IMG.card}" width="260" height="250" clip-path="url(#c${h})"/><text x="${i?230:30}" y="266" text-anchor="middle" fill="#fff6e2" font-weight="600" font-size="16">${i?'Left':'Right'}</text></g>`).join('')}</g></svg></div>`,120,1);
 pn.querySelectorAll('[data-h]').forEach(g=>{const go=()=>{if(g.ok)return;g.ok=1;n++;A.cloth();A.good(n);g.style.opacity=.45;if(n===2)wait(400).then(()=>{shut();dressed('I’m dressed.')})};g.onclick=go;g.onkeydown=e=>e.key==='Enter'&&go()})}
/* shoes: right on, left on, tie left, tie right */
function shoes(){let st={L:0,R:0},n=0;const m=M(),sh=(o,h)=>{const s=st[h],q=(m?'bk':'fl')+h+s,[W,H]=META[q],k=196/H;return `${el(o,136,42,97,'#5a3418','opacity=".28"')}<image href="${IMG[q]}" x="${o-W*k/2}" y="${s?36:30}" width="${W*k}" height="196"/>`};
 const msg=S.day===1?['I put the right shoe on first.','Now the left shoe.','I tie the left shoe first.','Now the other one.']:['Which shoe do I put on first?','Now the other shoe.','Which one do I tie first?','Now the other one.'];
 const draw=t=>{panel(`<h2>Shoes</h2><p class="soft" id="wt">${t||msg[n]}</p><div class="big"><svg viewBox="0 0 360 274">${r(0,0,360,274,'#a4663a',18)}${r(20,16,320,232,'#5c6f8c',14)}${r(27,23,306,218,'#8a99ad',10)}${r(34,30,292,204,'#e4d6bd',8)}${['L','R'].map((h,i)=>`<g class="tap" data-h="${h}" tabindex="0" role="button" aria-label="${i?'Right':'Left'} shoe"><rect x="${i?190:40}" y="34" width="130" height="200" fill="#0000"/>${sh(i?242:118,h)}<text x="${i?242:118}" y="265" text-anchor="middle" fill="#fff6e2" font-weight="600" font-size="16">${i?'Right':'Left'}</text></g>`).join('')}</svg></div>`,120);
  $$('#panel [data-h]').forEach(g=>{const go=async()=>{if(n===9)return;const h=g.dataset.h,okk=n===0?h==='R':n===1?h==='L':n===2?h==='L':st[h]===1;if(!okk){if(st[h]===2||(n===1&&st[h]===1))return;A.no();helped('shoes');shake(g);$('#wt').textContent=n===0?'Right shoe first.':n===2?'Left knot first, because tefillin are tied on the left arm.':'The other one.';return}
   st[h]++;n++;A.cloth();A.good(n);if(n<(m?4:2))draw('');else{n=9;draw('My shoes are on.');await wait(650);shut();F().shoes=1;did('shoes');got('shoes');light(.5);objects();people();hots();const nw=['shul','mom','friend'].some(k=>(F().chat||{})[k]==null);if(nw)A.buzz();go1(nw?'My shoes are on. My phone’s buzzing.':'My shoes are on.')}};g.onclick=go;g.onkeydown=e=>e.key==='Enter'&&go()})};draw()}

/* the high point: everything you did this morning already had a bracha */
const TL={eyes:'pokeach ivrim',clothes:'malbish arumim',shoes:'she’asah li kol tzorki',sit:'matir asurim',stand:'zokef kefufim',floor:'roka ha’aretz al hamayim',walk:'hameichin mitz’adei gaver',face:'hama’avir sheinah me’einai'};
function finale(){let i=0;const go=()=>{busy=true;vista(1);const T=k=>TEN.find(t=>t[0]===k),seen=WIN.filter(k=>S.got.includes(k)),pool=['eyes','clothes','shoes','sit','floor','stand'].filter(k=>S.got.includes(k));
 const card=(k,s=56)=>pc(k,S.who,s);
 const round=()=>{const k=seen[i],t=T(k),opts=shuffle([k,...shuffle(pool.filter(q=>q!==k)).slice(0,2)]),back=S.day===2;
  panel(back?`<div style="text-align:center">${card(k,72)}<p style="margin:4px 0">${t[3][0].toUpperCase()+t[3].slice(1)}. Which words belong to this?</p></div><div class="list">${opts.map(q=>`<button class="row st" data-k="${q}"><span class="he">${T(q)[1]}</span><span>${T(q)[2]}</span></button>`).join('')}</div>`
   :`<p class="he" style="text-align:center;font-size:27px;line-height:1.35;margin:0">${t[1]}</p><p style="text-align:center;margin:2px 0">${t[2][0].toUpperCase()+t[2].slice(1)}.</p><p class="soft" style="text-align:center;margin:0">${i?'Which part of my morning?':'These words belong to something I did this morning. Which one?'}</p><div class="g4 g3">${opts.map(q=>`<button data-k="${q}">${card(q)}${T(q)[3]}</button>`).join('')}</div>`,0);
  on('[data-k]',async b=>{if(b.dataset.k!==k){A.no();shake(b);b.style.opacity=.4;return}b.classList.add('ok');A.good(i*2);voice('b_'+k);light(.55+i*.05);await wait(500);
   panel(`<div style="text-align:center">${card(k,72)}<p class="he" style="font-size:25px;line-height:1.35;margin:4px 0 0">${t[1]}</p><p style="margin:2px 0 8px">${THINK[k][0]}</p><p class="soft" style="margin:0 auto 10px">${THINK[k][1]}</p></div><button class="btn" data-x>Carry on</button>`,0);
   on('[data-x]',()=>{i++;if(i<seen.length)round();else end()})})};
 const end=()=>{shut();F().boker=1;did('boker');light(.72);save();busy=false;vista(0);hots();if(S.day===1)hint(true);cap('The Gemara connects these words with moments like these. The rest of the morning brachot are in the siddur.','Berachot 60b'+(S.day===1?'<br>'+hintNow()[1]:''))};
 /* the harder way: words on one side, meaning on the other. A wrong pair gives a clue */
 const words=()=>{const ks=shuffle([...WIN,...shuffle(['sit','stand','floor','walk','face']).slice(0,2)]),rs=shuffle(ks),done=new Set();let a=null,b=null;
  panel(`<h2>The morning brachot</h2><p class="soft" id="wt">Tap the Hebrew, then its meaning.</p><div class="mt">${ks.map((k,j)=>`<button data-m="${k}"><span class="he">${T(k)[1]}</span><span class="tl">${TL[k]}</span></button><button data-n="${rs[j]}">${T(rs[j])[2]}</button>`).join('')}</div>`,0);
  const mark=()=>$$('#panel .mt button').forEach(q=>{q.classList.toggle('sel',q.dataset.m===a||q.dataset.n===b&&b!=null);q.classList.toggle('done',done.has(q.dataset.m||q.dataset.n))});
  const chk=()=>{mark();if(a==null||b==null)return;const x=a,y=b;a=b=null;if(x===y){done.add(x);A.good(done.size*2);voice('b_'+x);light(.55+done.size*.03);$('#wt').textContent=T(x)[2][0].toUpperCase()+T(x)[2].slice(1)+'.';mark();if(done.size===ks.length){$('#wt').textContent='Every one of these is something I did this morning, or was given.';$('#panel .mt').insertAdjacentHTML('afterend','<div class="foot"><button class="btn" data-x>Carry on</button></div>');on('[data-x]',end)}}else{A.no();helped('boker');shake($(`#panel [data-m="${x}"]`));$('#wt').textContent='Not that one. “'+TL[x]+'” goes with '+T(x)[3]+'.';mark()}};
  on('[data-m]',q=>{if(done.has(q.dataset.m))return;a=q.dataset.m;A.tick();chk()});on('[data-n]',q=>{if(done.has(q.dataset.n))return;b=q.dataset.n;A.tick();chk()})};
 LS.get('hard',false)?words():round()};
 panel(`<h2>The morning brachot</h2><p>These words belong to things I’ve already done this morning. How shall I match them?</p><div class="list"><button class="btn${LS.get('hard',false)?' alt':''}" data-e>With pictures</button><button class="btn${LS.get('hard',false)?'':' alt'}" data-h2>Hebrew to English (harder)</button></div>`,0);on('[data-e]',()=>{LS.set('hard',false);go()});on('[data-h2]',()=>{LS.set('hard',true);go()})}
/* the window fills the screen: sky, then sun, then the mountain in front of it */
function vista(on){const e=$('#vista');if(!on){e.style.opacity=0;return wait(700).then(()=>e.style.display='none')}
 const w=Math.max(vw,vh*1.5),h=w/1.5,x=Math.max(vw-w,Math.min(0,vw/2-w*.61)),y=Math.max(vh-h,Math.min(0,-h*.08)),i=(n,c)=>`<img class="${c}" src="${IMG[n]}" alt="">`;
 e.innerHTML=`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px">${i('view','')}${i('view_n','nite')}<div id="vsun"></div><div class="land" style="-webkit-mask-image:url('${IMG.land}');mask-image:url('${IMG.land}')">${i('view','')}${i('view_n','nite')}</div></div>`;
 e.style.display='block';lastL=-1;requestAnimationFrame(()=>e.style.opacity=1)}
/* one sunrise, at the end of the morning */
async function dawn(){cap('');vista(1);await wait(900);light(1);A.dawn();$('#end').innerHTML='<div><h2>You woke the dawn.</h2><p>“Let him be strong as a lion, to get up in the morning and serve his Creator, so that it is he who wakes the dawn.”</p><p style="font-size:14px">Shulchan Aruch, Orach Chaim 1:1</p></div>';$('#acts').style.visibility='hidden';await wait(900);$('#end').classList.add('on');await wait(5200);$('#end').classList.remove('on')}

/* the painted door swings on its hinges, with the morning behind it */
function door(open,now){let d=$('#fd');if(!d){const w=97.5,h=456,c='clip-path:polygon(0 6.4%,100% 0,100% 100%,0 88.2%)',b=(n,k,x,y,W,H)=>`<img class="${k}" src="${IMG[n]}" alt="" style="left:${px(x)};top:${px(y)};width:${px(W)};height:${px(H)}${k?';opacity:'+NO:''}">`;$('#objs').insertAdjacentHTML('beforeend',`<div id="fd" style="left:${px(1333+1040)};top:${px(191)};width:${px(w)};height:${px(h)}"><div style="${c}">${b('view','',-330,-60,900,600)}${b('view_n','nite',-330,-60,900,600)}</div><div class="leaf" style="${c}">${b('living','',-1040,-191,1200,800)}${b('living_n','nite',-1040,-191,1200,800)}</div></div>`);const q=TALL.living/440;$('#fd').insertAdjacentHTML('beforeend',`<i class="jamb" style="width:${px(17)};height:${px(424)};top:${px(25)}"></i><img class="mz" src="${IMG.mez}" alt="" style="left:${px(3)};top:${px(FEET.living-TALL.living*.885-191-30)};width:${px(11)};height:${px(60)}">`);lastL=-1;d=$('#fd')}
 const l=$('#fd .leaf');l.style.transition=now?'none':'';l.offsetWidth;l.classList.toggle('open',!!open);if(!now)A.door();return wait(now?0:950)}
const mezuzah=()=>new Promise(f=>walk(1333+1049-Math.round(129*TALL.living/440),async()=>{face=1;await door(1);cap('I touch the mezuzah and kiss my fingers.');act='tch';people();await wait(1000);A.good(4);act='kis';people();await wait(1100);act=null;people();$('#char').style.transition='opacity .5s';tx=2388;then=()=>{};await wait(250);$('#char').style.opacity=0;await wait(450);$('#char').style.transition='';f()}));
async function leave(){busy=true;cap('');await mezuzah();$('#fade').style.opacity=1;await wait(500);[...(Array.isArray(S.defer)?S.defer:[]),...(S.forgot||[])].forEach(k=>F()[k]=1);/* said in shul; the review still lists them as left for shul */
 S.t=Math.max(S.t+10,420);save();$('#fade').style.opacity=0;if(quick){quick=false;return shul(home)}journey()}
/* one painted place at a time. Each has one thing to do, and nowhere to wander */
const TP=(g,x,y,w,h,n)=>`<g class="tp" data-g="${g}" tabindex="0" role="button" aria-label="${n}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/><circle cx="${x+w/2}" cy="${y+h/2}" r="${h>400?12:9}" fill="#fff" stroke="#ffffff66" stroke-width="8"/></g>`;
function view(k,cx,inner){const[W,H0]=META[k];mode='shul';busy=false;tx=null;document.body.className='pan sh';$('#shul').style.display='block';$('#stage').style.visibility='hidden';
 $('#shul').innerHTML=`<svg viewBox="0 0 ${W} ${H0}"><image href="${IMG[k]}" width="${W}" height="${H0}"/>${inner}</svg>`;const sv=$('#shul svg');
 shulFit=()=>{const room=vh-165,s=H0>W&&vw>vh?room/H0:Math.max(room/H0,vw/W),x=W*s<vw?(vw-W*s)/2:Math.min(0,Math.max(vw-W*s,vw/2-cx*s));sv.style.cssText=`width:${W*s}px;height:${H0*s}px;left:${x}px;top:${Math.min(0,room-H0*s)}px`};shulFit();$('#clk').textContent=clock()}
function scene(k,cx,inner,c,sub,skip){view(k,cx,inner);cap(c,S.day===1?sub:'');
 return new Promise(f=>{$$('#shul .tp').forEach(e=>{e.onclick=()=>f(e.dataset.g);e.onkeydown=q=>q.key==='Enter'&&f(e.dataset.g)});$('#panel').innerHTML=`<button class="btn alt" data-g2>${skip}</button>`;on('[data-g2]',()=>f('skip'))})}
/* out of the front door, into the car, along the road, through the doors of the shul */
async function journey(){const my=++run,gone=()=>my!==run;let g,c='It’s a quiet morning. I’ll drive to shul.',s='Tap the car.';
 for(;;){g=await scene('street',400,TP('car',208,673,356,164,'The car')+TP('y',0,500,62,130,'The yellow door')+TP('b',1150,500,62,130,'The blue door'),c,s,'Straight to shul');if(gone())return;if(g==='car'||g==='skip')break;c='My neighbours are still asleep. I won’t knock this early.';s='Tap the car.'}
 if(g==='skip')return shul(home);A.door();await wait(350);if(gone())return;
 const PATH='M404 1472C330 1440 290 1405 335 1345C365 1310 395 1290 364 1248C330 1215 280 1205 254 1183';c='Where to?';s='It’s time for Shacharit. Tap the shul.';
 for(;;){g=await scene('map',330,TP('shul',70,960,260,260,'The shul')+TP('home',560,1230,280,250,'Home')+`<path id="rd" d="${PATH}" fill="none" stroke="#ffc75e" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 20" opacity="0"/><circle id="me" cx="404" cy="1472" r="15" fill="#ffc75e" stroke="#3a2417" stroke-width="5"/>`,c,s,'Straight to shul');if(gone())return;if(g!=='home')break;c='I’ve only just left home.';s='Tap the shul.'}
 if(g==='skip')return shul(home);cap('On my way to shul.');$$('#shul .tp').forEach(e=>e.remove());const rd=$('#rd'),L=rd.getTotalLength(),me=$('#me');rd.setAttribute('opacity','.9');A.noise(150,2.6,.3,0,.8,'lowpass',210);A.tone(62,2.5,.05,0,'triangle',74);
 await new Promise(f=>{const t0=performance.now(),go=t=>{const p=Math.min(1,Math.max(0,(t-t0)/2500)),e=p<.5?2*p*p:1-2*(1-p)*(1-p),q=rd.getPointAtLength(L*e);me.setAttribute('cx',q.x);me.setAttribute('cy',q.y);p<1&&!gone()?requestAnimationFrame(go):f()};requestAnimationFrame(go)});if(gone())return;A.tick();
 const arch='M538 581V432A62.5 62.5 0 0 1 663 432V581Z',leaf=(n,x)=>`<g class="sl ${n}"><g clip-path="url(#ar)"><g clip-path="url(#${n})"><image href="${IMG.out}" width="1200" height="800"/></g></g></g>`,st=a=>`<path d="M${[0,1,2].map(i=>{const r=(a+i*120)*Math.PI/180;return(599.5+20*Math.sin(r)).toFixed(1)+' '+(258-20*Math.cos(r)).toFixed(1)}).join('L')}Z" fill="none" stroke="#7a5836" stroke-width="3" stroke-linejoin="round"/>`;
 g=await scene('out',600,`<defs><clipPath id="ar"><path d="${arch}"/></clipPath><clipPath id="lf"><path d="M530 360H600.5V590H530Z"/></clipPath><clipPath id="rt"><path d="M600.5 360H670V590H600.5Z"/></clipPath><radialGradient id="wl"><stop offset="0" stop-color="#fff3cf"/><stop offset="1" stop-color="#e2a95a"/></radialGradient></defs>${st(0)}${st(180)}<path d="${arch}" fill="url(#wl)"/>${leaf('lf')}${leaf('rt')}`+TP('door',520,360,162,226,'The doors'),'I’ve arrived. I can hear people davening inside.','Tap the doors.','Go in');if(gone())return;
 $$('#shul .tp').forEach(e=>e.remove());$$('#shul .sl').forEach(e=>e.classList.add('open'));A.door();await wait(1200);if(gone())return;shul(home)}
/* ===== MISSIONS ===== */
const put=(id,s)=>{const e=$('#shul #'+id);if(e)e.innerHTML=s},pic=(n,x,y,w,h,x2='')=>`<image href="${IMG[n]}" x="${x}" y="${y}" width="${w}" height="${h}" ${x2}/>`;
/* one question at a time, under the picture. Resolves with the button or the place that was tapped */
function pickOne(c,sub,b){document.body.className='pan sh';cap(c,sub);$('#panel').innerHTML=b.length?`<div class="list${b.length>1&&b.every(q=>q[1].length<17)?' duo':''}">${b.map((q,i)=>`<button class="btn${q[2]?'':' alt'}" data-v="${q[0]}">${q[1]}</button>`).join('')}</div>`:'';
 return new Promise(f=>{on('[data-v]',q=>{A.tick();f(q.dataset.v)});$$('#shul .tp').forEach(e=>{e.onclick=()=>f(e.dataset.g);e.onkeydown=q=>q.key==='Enter'&&f(e.dataset.g)})})}
const okay=(c,sub,t)=>pickOne(c,sub,[['ok',t||'Go on',1]]);
/* keep asking until it is right, and say why each time */
async function until(k,c,sub,b,right,why){let q;while((q=await pickOne(c,sub,b))!==right){A.no();helped(k);c=why[q]||c;sub=''}A.good(3);return q}
const sayIt=id=>new Promise(f=>recite(id,()=>{document.body.className='pan sh';f()},1));
async function drive(d,tps,c,s,on1){const my=++run,gone=()=>my!==run;for(;;){const g=await scene('map',330,tps+TP('home',560,1230,280,250,'Home')+`<path id="rd" d="${d}" fill="none" stroke="#ffc75e" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 20" opacity="0"/><circle id="me" cx="404" cy="1472" r="15" fill="#ffc75e" stroke="#3a2417" stroke-width="5"/>`,c,s,'Straight there');if(gone())return true;if(g==='skip')return false;if(g==='to')break;c='I’ve only just left home.'}
 cap(on1);$('#panel').innerHTML='';$$('#shul .tp').forEach(e=>e.remove());const rd=$('#rd'),L=rd.getTotalLength(),me=$('#me');rd.setAttribute('opacity','.9');A.noise(150,2.6,.3,0,.8,'lowpass',210);
 await new Promise(f=>{const t0=performance.now(),go=t=>{const p=Math.min(1,Math.max(0,(t-t0)/2500)),e=p<.5?2*p*p:1-2*(1-p)*(1-p),q=rd.getPointAtLength(L*e);me.setAttribute('cx',q.x);me.setAttribute('cy',q.y);p<1&&!gone()?requestAnimationFrame(go):f()};requestAnimationFrame(go)});return gone()}
async function mission(k){if(!F().davened)return cap('I’ll daven first.');if(k==='kel'){if(!await packing())return}
 busy=true;cap('');await mezuzah();$('#fade').style.opacity=1;await wait(500);save();$('#fade').style.opacity=0;
 if(await(k==='mez'?drive('M404 1472C330 1440 290 1405 335 1345C365 1310 395 1290 420 1262C520 1215 545 1160 505 1105C450 1050 345 1040 350 975C365 900 470 850 580 815C660 790 660 750 600 712',TP('to',120,640,320,170,'Noa’s new home'),'Noa’s new home is up the hill.','Tap the house with the big garden.','On my way to Noa.'):drive('M404 1472C330 1440 290 1405 335 1345C365 1310 395 1290 364 1248C330 1215 280 1205 254 1183',TP('to',70,960,260,260,'The kelim mikveh, next to the shul'),'The kelim mikveh is next to the shul.','Tap the shul.','On my way to the mikveh.')))return;
 const my=++run;await(k==='mez'?atNoa(()=>my!==run):atMikveh(()=>my!==run));if(my!==run)return;
 F()[k==='mez'?'mz':'kel']=1;did(k);if(k==='mez')LS.set('mz_'+S.who,1);run++;mode='play';document.body.className='';shut();$('#shul').style.display='none';$('#stage').style.visibility='';$('#char').style.opacity=1;S.x=2360;face=-1;busy=false;objects.s='';build();place(true);door(1,true);door(0);save();cap(k==='mez'?'I’m home. Noa’s front door has its mezuzah.':'I’m home. The new dishes are ready to use.')}
async function atNoa(gone){const D=S.day===1,noa=n=>put('noa',n?pic('noa'+n,...{1:[385,640],2:[345,640],3:[420,640]}[n],...(w=>[600*w[0]/w[1],600])(META['noa'+n])):''),MZ=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${pic('mez',-13,-66,26,132)}</g>`,L=173,Rr=726,Y=632;
 view('noadoor',450,'<g id="noa"></g><g id="mz"></g><g id="tp"></g><g id="hm"></g>');noa(1);await okay('Noa: “You’re here! Come and see my new home. This is the mezuzah.”','','Let me see it');noa(2);
 await until('mez','The case is beautiful, but it’s empty. What goes inside?',D?'The scroll is the mezuzah. The case only protects it.':'',[['a','A parchment, written by hand by a sofer'],['b','A printed copy of the words'],['c','Nothing. The case is the mezuzah']],'a',{b:'A printed copy isn’t a mezuzah. A sofer writes the words by hand, on parchment.',c:'The case only protects it. The scroll inside is the mezuzah.'});
 await okay('Noa has it here, from the sofer. I roll it up and slide it into the case.','The scroll has two paragraphs of Shema. Both of them speak about the mezuzah.');noa(0);
 put('tp',TP('l',L-50,430,100,560,'The left doorpost')+TP('r',Rr-50,430,100,560,'The right doorpost'));
 await until('mez','Which side of the door?',D?'It goes on the right as I walk in. Tap a doorpost.':'Tap a doorpost.',[],'r',{l:'That’s on the left as I walk in. The mezuzah goes on the right as I walk in.'});
 put('tp',[['a',470],['b',Y],['c',860]].map(q=>TP(q[0],Rr-60,q[1]-60,120,120,{a:'Near the top',b:'About shoulder height',c:'Halfway down'}[q[0]])).join(''));
 await until('mez','How high?',D?'At the bottom of the top third of the doorway, which is about shoulder height.':'',[],'b',{a:'That’s too high. It belongs at the bottom of the top third of the doorway.',c:'That’s too low. It belongs in the top third of the doorway.'});put('tp','');
 /* the slant shows on the door as you choose it */
 let r=0;put('mz',MZ(Rr,Y,0));for(;;){const q=await pickOne(atNoa.c||'How should it lean?',D&&!atNoa.c?'Ashkenazim slant it, with the top towards the inside of the house.':'',[['-22','Top towards the house'],['0','Straight up'],['22','Top towards the street'],['ok','That’s how I’ll put it up',1]]);if(q!=='ok'){r=+q;atNoa.c='';put('mz',MZ(Rr,Y,r));atNoa.c='Is that right?';continue}if(r===-22)break;A.no();helped('mez');atNoa.c=r?'The top should lean the other way, towards the house.':'Many Sephardim put it up straight. Noa and I are Ashkenazi, so we slant it.'}atNoa.c='';A.good(3);
 noa(2);await okay('Noa: “Will you put it up for me?”',D?'I say the bracha first, and then I fix it straight away.':'','Say the bracha');noa(0);await sayIt('likboa');if(gone())return;
 const ham=a=>put('hm',`<g class="ham${a?' hit':''}" style="transform-origin:${Rr+150}px ${Y+330}px">${pic('h_ham',Rr-20,Y-(ham.n<2?70:-30),250,250*META.h_ham[1]/META.h_ham[0])}</g>`);ham.n=0;
 for(let i=0;i<4;i++){ham.n=i;ham(0);await okay(i<2?'Now I fix the top.':'And now the bottom.','','Tap with the hammer');ham(1);await wait(170);A.noise(900,.07,.5,0,1.2);A.tone(190,.09,.18,0,'triangle');await wait(260);if(gone())return}
 put('hm','');A.good(5);noa(3);await okay('Noa: “It’s up! Now it feels like home.”','She touches the mezuzah and kisses her fingers.');noa(1);
 /* one more look round: yes, no, or ask */
 const DR=[['Her bedroom','y','A bedroom needs a mezuzah too.'],['The bathroom','n','We don’t put a mezuzah on a bathroom.'],['A wide arch with no door, between the kitchen and the lounge','q','An arch can be a real question. I’ll send my Rabbi a photo of it.']];
 for(const[n,a,w]of DR){noa(1);await until('mez',`Noa: “What about this one?” ${n}.`,'',[['y','It needs a mezuzah'],['n','It doesn’t need one'],['q','Let’s ask the Rabbi']],a,a==='q'?{y:'I’m not sure. It has no door, and the shape matters. This is one to ask about.',n:'I’m not sure. It has no door, and the shape matters. This is one to ask about.'}:{y:w,n:w,q:a==='y'?'We could ask, but this one is clear. A bedroom needs one.':'We could ask, but this one is clear. A bathroom doesn’t have one.'});await okay(w)}
 noa(3);await okay('Noa: “Thank you. I’ll get the others from the sofer this week.”','','Go home')}
/* which of the new things go to the mikveh. Sam's practice: glass and metal, with a bracha, and nothing else */
function packing(){return new Promise(f=>{const T=new Set(),it=[['bowl','Glass bowl'],['pot','Metal pot'],['mug','China mug'],['spoon','Wooden spoon']];panel(`<h2>New dishes</h2><p id="wt">I bought these from the shop yesterday. Which ones do I take to the mikveh before I use them?</p><div class="kl">${it.map(q=>`<button data-k="${q[0]}" aria-pressed="false"><img src="${IMG['k_'+q[0]+'_s']}" alt="">${q[1]}</button>`).join('')}</div><button class="btn" data-ok>Pack the box</button>`,null,1);$('#panel [data-cl]').onclick=()=>{shut();cap('');f(false)};
 on('[data-k]',b=>{const k=b.dataset.k;T.has(k)?T.delete(k):T.add(k);b.setAttribute('aria-pressed',T.has(k));A.tick()});
 on('[data-ok]',b=>{const bad=['mug','spoon'].find(k=>T.has(k)),ms=['bowl','pot'].find(k=>!T.has(k));if(bad||ms){A.no();helped('kel');shake(b);$('#wt').textContent=bad?(bad==='mug'?'The mug is china. I don’t toivel china.':'The spoon is wooden. I don’t toivel wood.'):T.size?'One more. I toivel new things made of glass and of metal.':'I toivel new things made of glass or metal, if they came from someone who isn’t Jewish.';return}A.good(4);shut();f(true)})})}
async function atMikveh(gone){const st={bowl:0,pot:0},P={bowl:[40,1140,190],pot:[262,1080,270]},item=k=>{const[x,y,w]=P[k],n='k_'+k+(st[k]?'':'_s'),h=w*META[n][1]/META[n][0];return st[k]===2?'':`<g class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${k==='bowl'?'The glass bowl':'The metal pot'}">${pic(n,x,y,w,h)}</g>`},draw=()=>{view('mikveh',400,`<g id="it">${item('bowl')+item('pot')}</g><g id="dp"></g>`)};
 let br=false,c='This is the kelim mikveh. What do I do first?',s=S.day===1||S.help.includes('kel')?'The labels come off first. Tap each dish.':'';draw();
 while(st.bowl<2||st.pot<2){const q=await pickOne(c,s,[...(br?[]:[['br','Say the bracha']]),...(st.bowl<2?[['d_bowl','Dip the bowl']]:[]),...(st.pot<2?[['d_pot','Dip the pot']]:[]),...(st.bowl&&st.pot&&br?[]:[['help','Help me']])]);s='';
  if(q==='help'){helped('kel');c=st.bowl&&st.pot?'I say the bracha once, and then I dip everything.':'Each dish still has a label on it. I tap a dish to take its label off.';continue}
  if(q==='bowl'||q==='pot'){if(!st[q]){st[q]=1;A.cloth();A.good(2);draw();c=st.bowl&&st.pot?'All the labels are off, and the dishes are clean.':'The label is off. The water has to touch every part.'}else c='This one is clean and ready.';continue}
  if(!st.bowl||!st.pot){A.no();helped('kel');c='There’s still a label on. The water has to touch every part, so I’ll take the labels off first.';continue}
  if(q==='br'){await sayIt('tevilah');if(gone())return;br=true;c='One bracha for all of them. Now I dip them.';continue}
  if(!br){A.no();helped('kel');c='I say the bracha first, just before I dip them.';continue}
  const k=q.slice(2);if(k==='bowl'){view('dip0',350,`<g id="u" class="und">${pic('dip1',0,0,...META.dip1)}</g>`);await okay('I hold it loosely, so that the water can get under my fingers.','','Lower it into the water');A.water();$('#u').classList.add('on');cap('All the way under, inside and out.');$('#panel').innerHTML='';await wait(2300);if(gone())return}
  else{const w=210,h=w*META.k_pot[1]/META.k_pot[0];st.pot=2;put('it',item('bowl'));put('dp',`<defs><clipPath id="wc1"><path d="M60 700L425 640L760 930L570 985L590 1160L235 1270Z"/></clipPath></defs><g clip-path="url(#wc1)"><g class="sink">${pic('k_pot',290,850,w,h)}</g></g><g class="rip">${[60,110,160].map(r=>`<ellipse cx="380" cy="975" rx="${r}" ry="${r*.42}" fill="none" stroke="#eafcff" stroke-width="3"/>`).join('')}</g>`);cap('The pot and its lid, all the way under.','I let the water fill the inside too.');$('#panel').innerHTML='';A.water();await wait(2900);if(gone())return}
  st[k]=2;A.good(4);draw();c=st.bowl<2?'Now the bowl.':'Now the pot.'}
 await okay('That’s everything. I dry them with the towel and pack them in the box.','Now I can use them for food and drink.','Go home')}
/* back from shul: the sun has come up while they davened */
function home(){run++;mode='play';document.body.className='';shut();$('#shul').style.display='none';$('#stage').style.visibility='';$('#char').style.opacity=1;S.x=2360;face=-1;build();place(true);sunrise(()=>{S.t=Math.max(S.t,475);door(1,true);door(0);save();go1('I’m home from shul.')})}
/* what really happened, in words. Nothing here is a mark, and tapping is never called praying */
function review(){const n=k=>k==='modeh'?MA():STEPN[k],by=v=>STEPS().filter(k=>S.log[k]===v).map(n),join=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0],df=Array.isArray(S.defer)?S.defer:[],none=STEPS().filter(k=>!S.log[k]),fg=S.forgot||[],late=none.filter(k=>df.includes(k)).map(n),forgot=none.filter(k=>fg.includes(k)).map(n),left=none.filter(k=>!df.includes(k)&&!fg.includes(k)).map(n),row=(t,a)=>a.length?`<p style="margin:0 0 8px"><b>${t}</b><br>${join(a)}.</p>`:'';
 panel(`<h2>${NAME()}’s ${DAY()}</h2>${row('You practised with '+NAME(),by('with'))}${row('You found on your own',by('own'))}${row('You found with some help',by('hint'))}${row('Left to say in shul',late)}${row('Went out without',forgot)}${row('Still to practise',left)}<div class="list"><button class="btn" data-g="next">${S.day===1?'Tuesday, on your own':'Another morning on your own'}</button><button class="btn alt" data-g="note">Write a note</button>${S.day===2?'<button class="btn alt" data-g="mon">Monday again, together</button>':''}<button class="btn alt" data-g="title">Finish</button></div>`);
 on('[data-g]',b=>{const q=b.dataset.g,w=S.who;if(q==='note')return write(review);shut();$('#char').style.opacity=1;$('#vista').style.display='none';$('#acts').style.visibility='';if(q==='title')title();else start(w,q==='mon'?1:2)})}

/* ===== PRIVATE NOTES: they stay in this browser, and nobody else is sent them ===== */
const notes=()=>LS.get('notes',[]);
function write(back){panel(`<h2>A note to yourself</h2><label class="soft" for="nt">What stayed with you? You can also write down a question.</label><textarea id="nt" rows="4" maxlength="2000"></textarea><p class="soft" id="ns" role="status">Only this browser keeps your notes. Anyone else who uses it could read them, and clearing it deletes them.</p><div class="list"><button class="btn" data-sv>Save my note</button><button class="btn alt" data-lb>${notes().length?'Look back at my notes':'Go back'}</button></div>`);
 on('[data-sv]',()=>{const t=$('#nt').value.trim();if(!t){$('#ns').textContent='Write something first, or go back.';return}const a=notes(),id=Date.now();a.unshift({id,t,w:S.who,d:S.day});LS.set('notes',a);if(notes().some(q=>q.id===id))look(back);else $('#ns').textContent='This browser wouldn’t save your note. You could copy it somewhere else.'});
 on('[data-lb]',()=>notes().length?look(back):back())}
function look(back){const a=notes(),safe=t=>t.replace(/[&<>]/g,q=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[q]));panel(`<h2>My notes</h2><div class="list">${a.map(q=>`<div class="note"><small>${new Date(q.id).toLocaleDateString()} · ${q.w==='m'?'Daniel':'Rachel'}, ${q.d===1?'Monday':'Tuesday'}</small><p>${safe(q.t)}</p><button class="lk" data-del="${q.id}">Delete</button></div>`).join('')||'<p class="soft">No notes yet.</p>'}</div><div class="list" style="margin-top:10px">${a.length?'<button class="btn alt" data-cp>Copy all my notes</button>':''}<button class="btn" data-bk>Back</button></div>`);
 on('[data-del]',b=>{if(b.dataset.sure){LS.set('notes',notes().filter(q=>q.id!==+b.dataset.del));look(back)}else{b.dataset.sure=1;b.textContent='Tap again to delete'}});
 on('[data-cp]',b=>{const t=notes().map(q=>new Date(q.id).toLocaleDateString()+'\n'+q.t).join('\n\n');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>b.textContent='Copied',()=>b.textContent='Copying isn’t allowed here')});on('[data-bk]',back)}

/* ===== LEVEL 2, FIRST LOOK: your body is the controller ===== */
let shulFit=null;
function shul(after){run++;$('#clk').textContent=clock();after=typeof after==='function'?after:null;$('#vista').style.display='none';busy=false;tx=null;shut();mode='shul';document.body.className='';A.on();$('#title').classList.remove('on');$('#shul').style.display='block';$('#stage').style.visibility='hidden';const w=S.who,rowA=[0,1,2,3,4,0,1];
 /* men sit to the right of the mechitza; women sit behind theirs, with the men beyond it */
 const pic=w==='w'?IMG.shul_w:IMG.shul,at=(x,y,s,k,q=w)=>G(`translate(${x} ${y}) scale(${s})`,back(q,k));
 const pew=(x,y,h,n)=>{const W=h*284/197;return G(`translate(${x} ${y})`,rep(n,i=>`<image href="${IMG.pew}" width="${W+.6}" height="${h}" transform="translate(${i%2?(i+1)*W:i*W} 0) scale(${i%2?-1:1} 1)"/>`)+r(0,0,n*W,7,'#a8743f')+r(0,6,n*W,2,'#4d2f17'))};
 const scene=w==='w'
  ?`<g clip-path="url(#over)"><g id="men">${[[238,3],[362,2],[472,0],[728,3],[842,1],[960,0]].map(([x,k])=>at(x,560,.36,k,'m')).join('')}</g></g><g id="cong" clip-path="url(#c2)">${at(50,806,.52,0)}${at(206,806,.52,2)}${at(384,806,.52,1)}${at(800,806,.52,2)}${at(980,806,.52,0)}${at(1152,806,.52,1)}</g><g id="you" clip-path="url(#c2)">${at(600,812,.58,3)}</g>${pew(-60,768,120,8)}`
  :`<g id="cong"><g clip-path="url(#c1)">${at(456,640,.36,3)}${at(640,640,.36,2)}${at(836,640,.36,1)}</g>${pew(372,604,84,6)}<g clip-path="url(#c2)">${at(776,812,.55,2)}${at(958,812,.55,3)}${at(1128,812,.55,1)}</g></g><g id="you" clip-path="url(#c2)">${at(500,812,.58,0)}</g>${pew(330,768,120,6)}`;
 $('#shul').innerHTML=`<svg viewBox="0 0 1200 800"><defs><clipPath id="c1"><path d="M0 0H1200V684H0Z"/></clipPath><clipPath id="c2"><path d="M0 0H1200V884H0Z"/></clipPath><clipPath id="over"><path d="M0 0H1200V530H0Z"/></clipPath><clipPath id="fl"><path d="M0 797H1200V940H0Z"/></clipPath></defs><image href="${pic}" width="1200" height="800"/><g clip-path="url(#fl)"><image href="${IMG.shul_w}" x="-60" y="-220" width="1320" height="1160" preserveAspectRatio="none"/></g>${scene}</svg>`;
 const sv=$('#shul svg');shulFit=()=>{const room=vh-(vw>900?110:Math.min(250,vh*.33)),s=Math.max(room/800,vw/1200),cx=w==='w'?600:460,x=Math.min(0,Math.max(vw-1200*s,vw/2-cx*s));sv.style.cssText=`width:${1200*s}px;height:${800*s}px;left:${x}px;top:${Math.min(0,room-800*s)}px`};shulFit();
 const pose=(sel,c)=>$$(sel+' .bk').forEach(e=>{e.setAttribute('class','bk '+c)}),all=c=>{pose('#cong',c);pose('#men',c);pose('#you',c)};all('po-sit');
 const L=BEATS.map((b,k)=>({b,k:''+k}));if(S.day===1)L.splice(7,0,...READING.map((b,k)=>({b,k:'t'+k})));else L[7]={k:'7',b:['It’s Tuesday, so there’s no Torah reading. We go on to Aleinu.',...L[7].b.slice(1)]};let i=0,score=0,first=true;const rp=after?(F().chat||{}).shul:null,hi=rp===0?(M()?'“Thanks for coming, Daniel. Now we have a minyan.”':'“Good morning, Rachel. I’m glad you came.”'):rp===1?(M()?'“You made it after all, Daniel! Now we’re ten.”':'“You came after all, Rachel! Good to see you.”'):'Welcome to shul.';cap(hi+' You have your siddur, and everyone is davening together.','At each part of davening, choose what to do: stand, sit, bow and so on.');
 const look2=n=>{$$('#shul .tpic').forEach(e=>e.remove());if(n)$('#shul').insertAdjacentHTML('beforeend',`<img class="tpic" src="${IMG[n]}" alt="${n==='ark'?'The open ark, with three Torah scrolls':'The Torah, open on the bimah'}">`)};
 const beat=()=>{const{b,k}=L[i];first=true;look2();if('2567'.includes(k))all('');if(k==='t0')all('po-sit');voice('s_'+k);if(!FILES['v_s_'+k])A.tone(262,.8,.08,0,'triangle');
  $('#cap').innerHTML=`${b[0]}<span class="he" style="display:block;font-size:27px;line-height:1.35;color:var(--gold);text-align:center">${b[1]}</span>`;
  pan2(`<p class="soft" style="text-align:center;margin:0 0 4px" id="wt">What do you do?</p><div class="g4 g3" style="margin:0">${Object.keys(VERBS).map(v=>`<button data-v="${v}" style="min-height:52px;font-size:15px">${VERBS[v]}</button>`).join('')}</div>`);
  on('[data-v]',async q=>{const v=q.dataset.v,cl=v==='stand'?'':'po-'+v,right=b[3],rc=right==='stand'?'':'po-'+right,seated=right==='cover'||right==='sit';if(busy)return;busy=true;
   if(v!==right){A.no();pose('#cong',rc+(right==='cover'?' po-sit':''));pose('#men',rc+(right==='cover'?' po-sit':''));pose('#you',v==='cover'?'po-cover'+(seated?' po-sit':''):cl);$('#wt').textContent='Not this one, and that’s all right. Look at what everyone else is doing, and try again.';first=false;q.style.opacity=.4;await wait(900);busy=false;return}
   A.good(i);all(rc+(right==='cover'?' po-sit':''));if(k==='t0')wait(900).then(()=>$('#panel [data-x]')&&L[i]&&L[i].k==='t0'&&look2('ark'));if(k==='t1')wait(900).then(()=>$('#panel [data-x]')&&L[i]&&L[i].k==='t1'&&look2('bimah'));$('#cap').innerHTML=`<b>${b[2]}.</b> ${b[4]}`;pan2(`<button class="btn" data-x>${i<L.length-1?'Carry on':'Finish'}</button>`);on('[data-x]',()=>{i++;busy=false;if(right==='bow')all('');if(L[i]&&L[i].k==='3')all('po-sit');if(i<L.length)beat();else fin()})})};
 const fin=()=>{look2();all('');A.dawn();cap('You followed the davening with everyone else.','This is a first look. The full level will go through all of Shacharit.');if(after){cap('You davened together with everyone.','The full level will go through all of Shacharit.');pan2('<button class="btn" data-a>Go home for breakfast</button>');return on('[data-a]',after)}pan2(`<div class="list" style="margin:0"><button class="btn" data-a>Daven again</button><button class="btn alt" data-b>Back to the start</button></div>`);on('[data-a]',()=>shul());on('[data-b]',title)};
 const pan2=h=>{const p=$('#panel');document.body.classList.add('pan','sh');p.innerHTML=h};
 pan2('<button class="btn" data-x>Open the siddur</button>');on('[data-x]',beat)}

/* ===== VOICES ===== */
function studio(){mode='studio';$('#title').classList.remove('on');$('#studio').classList.add('on');
 $('#studio .in').innerHTML=`<div class="top"><h1>Voices</h1><button class="btn" style="width:auto" id="sback">Back to the game</button></div><p>Record each line as its own clip, a little slower than you’d daven. Add it here and a Listen button appears beside those words in the game. Your clips stay in this browser until they’re built into the game.</p><div class="list">${VOICE().map(([k,t])=>`<div class="vo" data-v="${k}"><div>${/[א-ת]/.test(t)?`<span class="he">${t.replace(/ \(.*/,'')}</span><small>${(t.match(/\((.*)\)/)||['',TEN.find(q=>q[0]===k.slice(2))?.[2]||''])[1]}</small>`:`<b>${t}</b>`}</div>${FILES['v_'+k]?'<button class="btn" data-pl>Play</button>':'<span></span>'}<label class="btn">${FILES['v_'+k]?'Replace':'Add'}<input type="file" accept="audio/*" data-vf></label></div>`).join('')}</div>`;
 $('#sback').onclick=()=>{V.stop();resize();title()};
 $$('#studio [data-vf]').forEach(q=>q.onchange=()=>{const f=q.files[0],k='v_'+q.closest('.vo').dataset.v;if(!f)return;FILES[k]=URL.createObjectURL(f);DB.put(k,f);const y=$('#studio').scrollTop;studio();$('#studio').scrollTop=y});
 $$('#studio [data-pl]').forEach(b=>b.onclick=()=>{V.stop();const a=V.now=new Audio(FILES['v_'+b.closest('.vo').dataset.v]);a.play().catch(()=>{})})}

/* ===== START, TITLE, RESUME ===== */
function title(){run++;mode='title';busy=false;tx=null;shut();cap('');document.body.className='titl';$('#lids').className='open';$('#studio').classList.remove('on');$('#title').classList.add('on');$('#shul').style.display='none';$('#vista').style.display='none';$('#end').classList.remove('on');$('#acts').style.visibility='';$('#fade').style.opacity=0;$('#stage').style.visibility='';$('#char').style.opacity=1;
 const w=S.who;S=fresh(w);S.Ls=.12;S.L=.12;lastL=-1;build();place(true);
 pickWho()}
function pickWho(){const sv=LS.get('save5',null),nm=k=>k==='m'?'Daniel':'Rachel';$('#whoq').textContent='Whose morning?';const fig=(k,b)=>`<button data-w="${k}"><img src="${IMG[k+'_stand']}" alt=""><span>${nm(k)}</span></button>`;pickWho.fig=fig;$('#who').className='who';if(!$('#sky').innerHTML)$('#sky').innerHTML=`<img src="${IMG.view}" alt=""><img class="nt1" src="${IMG.view_n}" alt="">`;
 $('#who').innerHTML=fig('m')+fig('w')+(sv?`<button class="btn" data-go>Carry on with ${nm(sv.who)}’s ${sv.day===1?'Monday':'Tuesday'}</button>`:'');
 $$('#who [data-w]').forEach(b=>b.onclick=()=>{A.on();A.tick();const k=b.dataset.w;LS.get('done_'+k+1,false)?pickDay(k):start(k,1)});if(sv)$('#who [data-go]').onclick=()=>{A.on();resume(sv)};
 $('#tonotes').style.display=notes().length?'':'none'}
// Short on time is a rehearsal. It never writes to the morning save or log.
const lateBands = ['28–30','22–26','15–18','12–14','9–11','6–8'];
const liftMinutes = [29,24,16,13,10,7];
// Section 6.8, printed page 175. Rows are in reading order.
// Each string lists the marked columns, numbered from the left.
const lateRows = [
  ['Birchot HaTorah','123'],
  ['Birchot HaShachar','1234'],
  ['Pesukei Dezimra (at least Baruch She’amar, Ashrei and Yishtabach)','1'],
  ['Brachot before Shema','12'],
  ['Shema, all three paragraphs','12'],
  ['Shema, first verse','3456'],
  ['Emet Veyatziv','12345'],
  ['Amidah','123456']
];
function latePlan(i) {
  return '<ol>'+lateRows.filter(([,columns])=>columns.includes(String(i+1)))
    .map(([name])=>`<li>${name}</li>`).join('')+'</ol>';
}
function lateFollowUp(i) {
  if(i===0) return '';
  const shema=i>=2?'If I said only the first verse of the Shema, I say all three paragraphs later this morning, within its time. ':'';
  return `<h3>Later this morning</h3><p>${shema}For anything else I left out, I ask my Rabbi whether to say it later.</p>`;
}
function shortMorning(who, target=4, review=false) {
  const box = $('#late'), key = 'latePlan_'+who;
  const saved = LS.get(key,null);
  const minutes = liftMinutes[target];
  const choices = [target, (target+2)%6, (target+5)%6];
  choices.sort((a,b)=>a-b);
  let selected = null;
  $('#title').classList.remove('on');
  box.classList.add('on');
  box.style.setProperty('--lateSky',`url(${IMG.view})`);
  function show(content) {
    box.innerHTML = '<div class="lateCard">'+content+
      '<button class="lateExit">Back to mornings</button></div>';
    box.scrollTop=0;
    box.querySelector('.lateExit').onclick=()=>{
      box.classList.remove('on');
      box.replaceChildren();
      $('#title').classList.add('on');
      $('#who [data-late]').focus();
    };
    box.querySelector('h2').focus({preventScroll:true});
  }
  function result() {
    show(`<h2 tabindex="-1">My plan for this morning</h2>
      <strong>${lateBands[target]} minutes</strong>${latePlan(target)}
      ${lateFollowUp(target)}
      <button class="btn" data-replay>Try another morning</button>`);
    box.querySelector('[data-replay]').onclick=()=>shortMorning(who,(target+1)%6);
  }
  if(review) return result();
  show(`<div class="lateTop"><img src="${IMG.o_clock}" alt="">
    <h2 tabindex="-1">Short on time</h2></div>
    <p>I’ve woken up late. My lift is coming in <strong>${minutes} minutes</strong>.
    What can I fit in before I leave?</p>
    <p class="soft">I can take my time reading.</p>
    <p>Which column of my Shacharit chart fits?</p>
    <div class="bands">${choices.map(i=>`<button data-band="${i}" aria-pressed="false">${lateBands[i]}<small>min</small></button>`).join('')}</div>
    <div data-plan aria-live="polite"></div>
    <button class="btn" data-check hidden>Check my plan</button>
    ${Number.isInteger(saved)&&liftMinutes[saved]?'<button data-last>My last plan</button>':''}`);
  const plan=box.querySelector('[data-plan]'), check=box.querySelector('[data-check]');
  const last=box.querySelector('[data-last]');
  if(last) last.onclick=()=>shortMorning(who,saved,true);
  const buttons=box.querySelectorAll('[data-band]');
  buttons.forEach(button=>button.onclick=()=>{
    selected=Number(button.dataset.band);
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    plan.innerHTML=latePlan(selected);
    check.hidden=false;
    if(last) last.hidden=true;
  });
  check.onclick=()=>{
    if(selected!==target){
      plan.innerHTML=`<p>My lift will be here in ${minutes} minutes. I’ve picked a plan for ${lateBands[selected]} minutes. I’ll look again.</p>`;
      check.hidden=true;
      box.scrollTop=0;
      buttons[choices.indexOf(selected)].focus({preventScroll:true});
      return;
    }
    LS.set(key,target);
    result();
  };
}
function pickDay(k){$('#whoq').textContent='Which morning?';$('#who').className='who one';$('#who').innerHTML=pickWho.fig(k)+'<button class="btn" data-d="1">Monday, with help</button><button class="btn" data-d="2">Tuesday, on my own</button><button class="btn" data-late>Short on time</button><button class="btn alt" data-bk>Back</button>';
 $$('#who [data-d]').forEach(b=>b.onclick=()=>start(k,+b.dataset.d));$('#who [data-late]').onclick=()=>shortMorning(k);$('#who [data-bk]').onclick=pickWho}
function begin(){clearHint();mode='play';document.body.className='';$('#title').classList.remove('on');$('#shul').style.display='none';$('#stage').style.visibility='';$('#lamp').style.opacity=F().lamp?1:0;lastL=-1;build();place(true)}
function start(who,day){clearHint();S=fresh(who,day);S.Ls=.04;busy=true;$('#lids').className='';begin();cap(`${NAME()}’s home in Cape Town. ${DAY()}, early in the morning.`);wait(700).then(()=>A.bird());
 wait(1500).then(()=>{panel('<button class="btn" data-x>Open your eyes</button>',0);$('#cap').style.display='block';on('[data-x]',async()=>{$('#cap').style.display='';shut();$('#lids').className='open';await wait(1500);got('eyes');busy=false;light(.06);save();S.day===1?go1(`Good morning. I’m ${NAME()}. Let’s start the day together.`):cap('Good morning. What comes first?','Tap Hint whenever you’d like some help.')})})}
function resume(sv){S={...fresh(sv.who,sv.day),...sv};S.Ls=S.L;begin();$('#lids').className='open';S.day===1?go1('Welcome back.'):cap('Welcome back.','Tap Hint whenever you’d like some help.')}
$('#menu').onclick=()=>{A.on();title()};$('#mute').onclick=()=>{A.on();A.toggle()};$('#tostudio').onclick=studio;if(/netlify\.app$/.test(location.hostname)&&location.hash!=='#voices'){$('#tostudio').style.display='none'}$('#tonotes').onclick=()=>{$('#title').classList.remove('on');document.body.className='';look(()=>title())};
addEventListener('resize',()=>{clearTimeout(resize.t);resize.t=setTimeout(()=>{if(mode!=='studio'&&mode!=='shul')resize();vw=innerWidth;vh=innerHeight;if(mode==='shul'&&shulFit)shulFit()},120)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&mode==='play'&&!busy)shut()});
muteIcon();DB.open().then(()=>DB.all()).then(a=>{a.forEach(([k,b])=>{try{FILES[k]=URL.createObjectURL(b)}catch(e){}});vw=innerWidth;vh=innerHeight;resize();title();requestAnimationFrame(tick)});
