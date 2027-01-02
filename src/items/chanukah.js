/* ===== CHANUKAH: lighting in my window =====
   Rebuilt with my hands, 2 January 2027 (team/play-not-read.md). I carry the menorah to the window, shut the window, put the candles in and take them out again as I
   like, wait for the stars, strike a match and light. Nothing is checked until I take the matches. Afterwards my front room and kitchen are open: the dreidel and the
   gelt, the doughnuts, Ma'oz Tzur and the street are extras (Sam: "the semi open world optional extras, not the main learning of the game").
   Everything here is Peninei Halacha, Zemanim:
     12:4 each of us lights our own, women too. 12:5 the brachot, in this order: Lehadlik, She'asah Nissim, and Shehecheyanu on the first night. Hanerot Halalu after the first
     flame has caught. 12:7 they burn for half an hour, so candles that last a few minutes won't do. 12:9 not where the wind blows them out.
     12:10 no use of their light, and the shamash isn't lit again from one of them. 12:12 filled from the right, lit from the left, the newest first.
     13:1 to 13:3 in a window facing the street, or by the door opposite the mezuzah. 13:4 when the stars are out. 11:10 doughnuts. 11:11 cooking is fine while they burn */
const CX=i=>i===0?450:[0,760,682,604,525,375,296,218,139][i];
/* the painted chanukiah. The candles stand in its cups, and the flames move. which: the cups with a candle in them, and bday the ones with a birthday candle */
function menorah(n,lit,shams,which,bday){const can=(x,y,on,b)=>(b?`<g stroke="#3a2417" stroke-width="1.600"><path d="M${x-4} ${y}v-72h8v72z" fill="#f2a7bd"/><path d="M${x-4} ${y-14}l8 -8M${x-4} ${y-34}l8 -8M${x-4} ${y-54}l8 -8" stroke="#fff" stroke-width="3"/><path d="M${x} ${y-72}v-9"/></g>`:`<g data-cm="6.1">${pic('cand',x-13,y-134,26,134)}</g>`/* the Shabbat candle's picture, small: these are 12cm */)+(on?`<g class="flm" style="transform-origin:${x}px ${y-126}px;animation-delay:${-x%7/5}s"><circle cx="${x}" cy="${y-152}" r="60" fill="url(#gl)"/>${pic('flame',x-16,y-192,32,70)}</g>`:'');
 return pic('hanuk',105,671,690,355)+(which||[...Array(n)].map((_,j)=>j+1)).map(i=>can(CX(i),746,lit.has(i),bday&&bday.has(i))).join('')+(shams?can(450,680,shams>1,bday&&bday.has(0)):'')}
const CDEFS='<defs><linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1d58a"/><stop offset=".45" stop-color="#c99a3f"/><stop offset="1" stop-color="#8f6424"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffc75e" stop-opacity="0"/></radialGradient><radialGradient id="rg"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5764a"/><stop offset="1" stop-color="#6b452a"/></linearGradient><filter id="wc" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter></defs>';
/* my window from inside. o: open (the window is open), dusk (it's still light) */
const chanWin=(g,o={})=>`${[-840,2880].map(x=>`<g transform="translate(${x} 0) scale(-1 1)"><image href="${IMG.view_n}" x="-420" y="-270" width="1860" height="1240" preserveAspectRatio="none"/></g>`).join('')}<image href="${IMG.view_n}" x="-420" y="-270" width="1860" height="1240" preserveAspectRatio="none"/>${o.dusk?'<rect x="-1400" y="-900" width="3800" height="1900" fill="#f0a884" opacity=".42"/>':[[130,430,34],[226,330,26],[420,300,30],[520,410,22],[700,360,30]].map(([x,y,w])=>pic('star0',x-w/2,y-w/2,w,w)).join('')}<g filter="url(#wc)"><path d="M270 -300H292V970H270zM608 -300H630V970H608zM-700 250H1600V274H-700z" fill="url(#wd)" stroke="#2f1c12" stroke-width="4"/>${o.open?'<path d="M630 -300L790 -210V1040L630 966Z" fill="#cfe0f055" stroke="none"/><path d="M630 -300L790 -210V1040L630 966M630 250L790 290M774 -219V1032" fill="none" stroke="#2f1c12" stroke-width="5"/><path d="M782 -212V1036" stroke="#8a5d38" stroke-width="13"/>':''}<path d="M-900 960H1800V1290H-900z" fill="url(#wd)" stroke="#2f1c12" stroke-width="5"/><path d="M-900 1290H1800V2600H-900z" fill="#54361f" stroke="#2f1c12" stroke-width="5"/><path d="M-900 1010H1800M-900 1060H40q240 -14 420 4t460 -8H1800M-900 1120H-20q300 14 520 -2t420 6H1800M-900 1200H1800" stroke="#4f3220" stroke-width="3" fill="none" opacity=".55"/></g>${o.hnd?`<g transform="translate(${o.open?782:619} 560)"><rect x="-9" y="-28" width="18" height="56" rx="8" fill="#d9a441" stroke="#3a2417" stroke-width="3"/><path d="M0 0h${o.open?40:-46}" stroke="#3a2417" stroke-width="17" stroke-linecap="round"/><path d="M0 0h${o.open?40:-46}" stroke="#d9a441" stroke-width="11" stroke-linecap="round"/></g>`:''}<ellipse cx="450" cy="640" rx="620" ry="560" fill="url(#rg)" opacity="${(g*1.5).toFixed(2)}"/>`;
const inWin=s=>`<g transform="translate(-80 260)">${s}</g>`;
/* two boxes of candles on the ledge: what's in each can be seen */
const candBox=(x,y,b,up)=>`<g transform="translate(${x} ${y})" ${INK7s}><ellipse cx="88" cy="104" rx="94" ry="9" fill="#2a1408" opacity=".35" stroke="none"/>${[0,1,2,3,4,5].map(i=>b?`<path d="M${20+i*26} 46v-34h9v34z" fill="${['#f2a7bd','#a9cbe8','#f6dc8a'][i%3]}"/><path d="M${24.500+i*26} 12v-7"/>`:`<path d="M${16+i*26} 46v-62h15v62z" fill="${['#f4ead2','#8fb0d8','#f4ead2'][i%3]}"/><path d="M${23.500+i*26} -16v-8"/>`).join('')}<path d="M0 34h176v68q-88 6 -176 0z" fill="${b?'#f6cdd9':'#2c4a7c'}"/>${b?'<path d="M70 92v-26q18 -12 36 0v26z" fill="#fff6e2"/><path d="M70 74q18 9 36 0" fill="none"/><path d="M88 60v-13" stroke-width="5" stroke="#a9cbe8"/>':`<g stroke="#f1d58a" stroke-width="4" fill="none"><path d="M88 92V52M58 56q0 26 30 26t30 -26M70 56q0 16 18 16t18 -16M74 93h28"/></g>`}${up?'<rect x="-10" y="-34" width="196" height="146" rx="16" fill="none" stroke="#ffc75e" stroke-width="7"/>':''}</g>`;

async function chanNight(){const who=S.who;homeScene();cap('');const last=LS.get('chan_'+who,0),now=last?last%8+1:3,
 mini=n=>`<svg viewBox="0 0 90 62" aria-hidden="true"><g fill="none" stroke="#c99a3f" stroke-width="4" stroke-linecap="round">${[1,2,3,4].map(i=>`<path d="M${45-i*10} 30q0 ${8+i*4} ${i*10} ${8+i*4}t${i*10} -${8+i*4}"/>`).join('')}<path d="M45 26v32M30 59h30"/></g>${[...Array(n)].map((_,j)=>`<path d="M${[85,75,65,55,35,25,15,5][j]} 28v-10" stroke="#fff6e2" stroke-width="4"/><path d="M${[85,75,65,55,35,25,15,5][j]} 15q-5 -6 0 -13q5 7 0 13z" fill="#ffc75e"/>`).join('')}<path d="M45 24v-10" stroke="#fff6e2" stroke-width="4"/></svg>`;
 panel(`<h2>Chanukah</h2><p class="soft">Which night is it?</p><div class="nights ngt9">${[1,2,3,4,5,6,7,8].map(i=>`<button class="btn${i===now?'':' alt'}" data-n="${i}" aria-label="The ${NTH[i]} night">${mini(i)}${i}</button>`).join('')}</div>${S.tale&&!last?'':'<button class="btn alt" data-tv style="margin-bottom:8px">The Tenth of Tevet</button>'}<button class="btn alt" data-l>Read how again</button>`,0);document.body.className='pan sh';on('[data-tv]',()=>{A.tick();chanTevet()});on('[data-l]',()=>learnYear('chan',chanNight));
 on('[data-n]',async b=>{A.tick();const n=+b.dataset.n;
 /* the first night: candles and a dreidel from the Judaica shop (Sam), unless I have a box */
 if(n===1&&!jud().chan){const my=++run,gone=()=>my!==run;S.t=900;easel(1200,800,560,roomPic('living',''));await okay('Chanukah begins this evening, and I have no candles yet.','The Judaica shop is open until five.','Go to the Judaica shop');if(gone())return;A.door();S.t=920;await judaica(gone,'chan');if(gone())return;A.door()}
 /* late in the afternoon, so that it never holds up the lighting */
 if(!seenShow.has(showKey('jug'))){const my=++run,gone=()=>my!==run;S.t=1140;await onTelevision('There’s a puppet show for Chanukah.',jugShow,'Get ready to light',gone,'');if(gone())return;seenShow.add(showKey('jug'))}light8(n)})}

async function light8(n){const my=++run,gone=()=>my!==run,who=S.who;let q;S.t=1185;
 /* ----- where. I pick the menorah up from the table and carry it */
 {let up=0;const at=(x,y)=>thingAt('living','hanuk',x,y);
  await stroll({W:1200,at:600,see:1100,say:'Where shall I put my menorah?',sub:'I pick it up, and swipe to look around.',
   back:()=>roomPic('living','')+(up?'':at(640,498)),
   tray:()=>up?[{k:'men',name:'My menorah',svg:pic('hanuk',0,18,128,66),box:'0 0 128 100'}]:[],
   things:()=>up?[{k:'win',x:70,y:380,w:190,h:160,name:'The window'},{k:'shelf',x:330,y:230,w:150,h:180,name:'The bookshelf'},{k:'tab',x:500,y:420,w:200,h:110,name:'The table'},{k:'tv',x:780,y:490,w:210,h:90,name:'The television table'},{k:'door',x:1030,y:190,w:120,h:460,name:'The front door'}]:[{k:'men',x:570,y:416,w:140,h:92,name:'My menorah'}],
   tap:(k,h,ui)=>{if(k==='men'){up=1;A.clink();ui.hold('men');ui.say('Where can people see it?','I want to show everyone the miracle.');return ui.draw()}
    if(k==='win'){A.clink();A.good(2);return ui.done('win')}
    if(k==='door')return ui.say('Many people light by the front door, opposite the mezuzah. My window faces the street, so I’ll light there.','Peninei Halacha, Zemanim 13:1 to 13:3');
    ui.say({shelf:'Nobody outside would see it up there.',tab:'Nobody in the street could see it there.',tv:'Nobody outside would see it there.'}[k],'',1)}});if(gone())return}
 /* ----- getting it ready. Any order, and I can take things out again */
 const cups=new Map(),lit=new Set();let hand='',open=1,dusk=1;
 const which=()=>[...cups.keys()].filter(i=>i),bd=()=>new Set([...cups].filter(([,k])=>k==='b').map(([i])=>i)),sham=()=>cups.has(0)?1:0,right=()=>{cups.clear();for(let i=0;i<=n;i++)cups.set(i,'c')},
  cup=(i,o={})=>({k:'c'+i,x:CX(i)-80-39,y:i?(o.tall?870:930):850,w:78,h:i?(o.tall?220:200):(o.tall?200:190),name:i?`Place ${i} from the right`:'The place for the shamash, higher than the others',...o}),
  match=(x=560)=>({k:'match',x:x-10,y:1296,w:160,h:130,name:'The matches',art:pic('hv_match',x,1306,140,140*177/216)});
 await byHand({W:740,H:1480,box:[0,740,740,700],bg:'#141a33',say:`It’s the ${NTH[n]} night of Chanukah. I get my menorah ready.`,sub:'I take a candle from the box, and tap a place for it. The matches come last.',
  back:()=>CDEFS+inWin(chanWin(0,{open,dusk,hnd:1})+menorah(0,lit,sham(),which(),bd())),
  places:k=>k==='match'||k==='win'||k==='sky'?{}:Object.fromEntries([0,1,2,3,4,5,6,7,8].filter(i=>!cups.has(i)).map(i=>{const c=cup(i);return['p'+i,[c.x,c.y,c.w,c.h,c.name]]})),
  drop:(k,p)=>{const i=+p.slice(1),z=k==='box'?'c':k==='bday'?'b':cups.get(+k.slice(1));if(k[0]==='c')cups.delete(+k.slice(1));cups.set(i,z);A.clink();return true},
  things:()=>[{k:'box',x:22,y:1290,w:190,h:140,name:'The Chanukah candles',art:candBox(30,1320,0,hand==='c'),dot:hand?0:1,tap:ui=>{hand='c';A.tick();ui.draw()}},
   {k:'bday',x:242,y:1290,w:190,h:140,name:'The birthday candles',art:candBox(250,1320,1,hand==='b'),dot:hand?0:1,tap:ui=>{hand='b';A.tick();ui.draw()}},
   {...match(),still:1,tap:ui=>{
    if(!sham()&&!which().length)return ui.say('I put the candles in first.');
    if(open)return ui.say('The window is open, and the wind would blow them out.','I can shut it. Peninei Halacha, Zemanim 12:9',1);
    if(bd().size)return ui.say('Birthday candles burn for a few minutes. Mine have to burn for at least half an hour.','I can tap one to take it out. Peninei Halacha, Zemanim 12:7',1);
    if(!sham())return ui.say('I need one more, in the high place. It’s the shamash, and I light the others with it.','',1);
    const w=which().sort();if(w.length!==n)return ui.say(`It’s the ${NTH[n]} night, so I need ${n===1?'one candle':n+' candles'}, and the shamash.`,w.length>n?'I can tap one to take it out.':'',1);
    if(w.some((i,j)=>i!==j+1))return ui.say('They go in from the right, with no gaps. Each night I add one to the left.','Peninei Halacha, Zemanim 12:12',1);
    if(dusk)return ui.say('It’s still light outside. I light when the stars are out.','I can look at the sky. Peninei Halacha, Zemanim 13:4',1);
    A.good(3);ui.done('ready')}},
   ...[1,2,3,4,5,6,7,8,0].map(i=>cups.has(i)?cup(i,{dot:0,art:'',name:i?`Candle ${i} from the right`:'The shamash',tap:ui=>{cups.delete(i);A.tick();ui.draw()}}):cup(i,{dot:hand?1:0,still:1,tap:ui=>{if(!hand)return ui.say('I take a candle from a box first.');cups.set(i,hand);A.clink();ui.draw()}})),
   open?{k:'win',still:1,x:600,y:740,w:140,h:170,dot:0,name:'The window is open',tap:ui=>{open=0;A.noise(300,.12,.3,0,1);ui.draw();ui.say('It’s shut. Now there’s no wind.')}}:null,
   dusk?{k:'sky',still:1,x:30,y:740,w:180,h:170,name:'The sky',tap:async ui=>{ui.busy=1;S.t=1215;dusk=0;ui.draw();A.dawn();await ui.wait(500);ui.busy=0;ui.say('I wait a little. Now the stars are out.')}}:null].filter(Boolean)});if(gone())return;
 right();open=dusk=0;S.t=Math.max(S.t,1215);
 /* ----- the shamash, the brachot, and the lights */
 let fire=1,said=0,at=-1,first=0,out=0,mt=0;const relit=n>2&&n%2===1?2:0;/* on some nights the shamash goes out half way */
 const held=()=>{const x=CX(at),y=746;return`<g transform="translate(${x+6} ${y-150})"><g transform="rotate(-72)">${pic('cand',-13,0,26,134)}</g>${out?'':`<circle r="50" cy="-16" fill="url(#gl)"/>${pic('flame',-14,-56,28,60)}`}</g>`},
  lights=o=>byHand({W:740,H:1480,box:[0,740,740,700],bg:'#141a33',...o,
   back:()=>CDEFS+inWin(chanWin((lit.size+(lit.has(0)?1:0))/9,{hnd:1})+menorah(0,lit,at>=0?0:lit.has(0)?2:1,which())),
   front:()=>(at>=0?inWin(held()):'')+(fire===2?inWin(`<g transform="translate(700 1060)" pointer-events="none"><path d="M0 0l-70 -120" stroke="#3a2417" stroke-width="13"/><path d="M0 0l-70 -120" stroke="#e6c795" stroke-width="8"/><circle cx="-72" cy="-134" r="46" fill="url(#gl)"/>${pic('flame',-86,-178,28,60)}</g>`):'')}),
  sid=()=>({k:'sid',x:225,y:1296,w:150,h:140,name:'My siddur',still:1,art:pic('o_siddur',230,1300,140,135)}),all=()=>[...Array(n)].map((_,j)=>n-j);
 await lights({say:'I strike a match. What do I light first?',start:ui=>{A.noise(3000,.25,.12,0,.7);fire=2;ui.draw()},
  things:()=>[...all().map(i=>cup(i,{tall:1,dot:0,art:'',name:`Candle ${i} from the right`,tap:ui=>ui.say('The shamash comes first. Then I light the others with it.','',1)})),cup(0,{tall:1,art:'',dot:0,name:'The shamash',tap:async ui=>{ui.busy=1;lit.add(0);A.noise(3000,.2,.08,0,.7);fire=1;ui.draw();await ui.wait(500);ui.done('lit')}})]});if(gone())return;
 lit.add(0);fire=0;
 await lights({say:'The shamash isn’t one of the Chanukah lights. I may use its light.',sub:'Now the brachot, and then I light.',
  things:()=>[sid(),...all().map(i=>cup(i,{tall:1,dot:0,art:'',name:`Candle ${i} from the right`,tap:ui=>ui.say('Not yet. I say the brachot first.','Peninei Halacha, Zemanim 12:5',1)}))].map(z=>z.k==='sid'?{...z,tap:ui=>{A.page();ui.done('sid')}}:z)});if(gone())return;
 await whichBrachot(n);if(gone())return;
 await sayIt(n===1?'ner1':'ner');if(gone())return;
 /* the newest first, then to the right. I carry the shamash from one to the next */
 const lightAt=(i,ui)=>{const want=n-lit.size+1;if(out){ui.say('The shamash has gone out. I light it again first.');return}
   if(i!==want){ui.say(lit.size>1?'I move to the right, one at a time.':'Tonight’s new one comes first. It’s the one on the left.','Peninei Halacha, Zemanim 12:12',1);return}
   ui.busy=1;at=i;ui.draw();(async()=>{await ui.wait(450);if(gone())return;lit.add(i);A.noise(3000,.2,.08,0,.7);A.good(lit.size-1);ui.draw();await ui.wait(450);if(gone())return;ui.busy=0;
    if(!first||lit.size>n)return ui.done('c'+i);
    if(lit.size-1===relit&&!mt){mt=1;out=1;A.noise(800,.3,.06,0,.5);ui.draw();return ui.say('The shamash has gone out.','How can I light it again?')}
    ui.say('And the next?')})()},
  rest=o=>lights({...o,places:k=>k==='sh'?Object.fromEntries(all().filter(i=>!lit.has(i)).map(i=>{const c=cup(i,{tall:1});return['p'+i,[c.x,c.y,c.w,c.h,`Candle ${i} from the right`]]})):{},drop:(k,p,ui)=>{lightAt(+p.slice(1),ui);return false},
   things:()=>{const X=at<0?450:CX(at)+70,Y=at<0?560:560;return[...all().map(i=>cup(i,{tall:1,still:1,dot:lit.has(i)||out?0:1,art:'',name:`Candle ${i} from the right${lit.has(i)?', lit':''}`,tap:ui=>{if(out&&lit.has(i))return ui.say('I may not use a Chanukah light for anything, and the shamash isn’t one of them.','Peninei Halacha, Zemanim 12:10',1);if(!lit.has(i))lightAt(i,ui)}})),
     out?{...match(),still:1,tap:ui=>{out=0;A.noise(3000,.25,.12,0,.7);ui.draw();ui.say('I light it with a match. And the next?')}}:null,
     at<0?{k:'sh',x:X-80-39,y:Y+260,w:78,h:120,dot:0,name:'The shamash'}:null].filter(Boolean)}});
 await rest({say:n===1?'I light it with the shamash.':'Which one do I light first?',sub:'I can carry the shamash to it.'});if(gone())return;
 lit.add(n);at=n;first=1;await okay(n===1?'It’s lit. Now I say Hanerot Halalu.':'It’s burning well. I start Hanerot Halalu, and light the others.','Peninei Halacha, Zemanim 12:5','Say Hanerot Halalu');if(gone())return;await sayIt('neirot');if(gone())return;
 if(n>1){await rest({say:'And the next?'});if(gone())return}
 all().forEach(i=>lit.add(i));out=0;at=-1;A.dawn();LS.set('chan_'+who,n);S.t=1230;

 /* ----- while they burn. Everything is in my two rooms, and I needn't do any of it */
 let c='They burn for at least half an hour. I needn’t do anything else.',sub='',src=0,lamp=0,x=300,fried=0;
 const glow=()=>`<circle cx="150" cy="490" r="300" fill="url(#rg)" opacity=".7"/><g transform="translate(146 530)"><path d="M-42 -3h84l8 9h-100z" fill="#a5764a" stroke="#3a2417" stroke-width="2"/></g>${(()=>{const h=tallAt('living','hanuk',146,528),k=h/355;return`<g transform="translate(${146-450*k} ${530-1026*k}) scale(${k})">${menorah(0,lit,2,which())}</g>`})()}`;
 for(;;){q=await stroll({W:2400,at:x,say:c,sub,back:()=>CDEFS+roomPic('living','_n')+`<g transform="translate(1200 0)">${roomPic('kit','_n')}</g>`+(lamp?pic('living',0,0,1200,800)+'<rect width="1200" height="800" fill="#2a1c50" opacity=".16"/><ellipse cx="600" cy="400" rx="420" ry="330" fill="url(#rg)" opacity=".35"/>':'<rect width="1200" height="800" fill="#0c1138" opacity=".46"/>')
    +thingAt('living','drei',596,492)+(fried?'':doughAt())+glow(),
   things:()=>[{k:'m',x:60,y:430,w:180,h:120,name:'The Chanukah lights'},{k:'lamp',x:530,y:230,w:140,h:200,name:lamp?'The lamp is on':'The lamp',dot:lamp?0:1},{k:'d',x:546,y:386,w:100,h:112,name:'The dreidel'},{k:'out',x:1030,y:190,w:120,h:460,name:'The front door'},fried?null:{k:'k',x:1850,y:390,w:160,h:110,name:'The bowl of dough'}],
   tap:(k,h,ui)=>{if(k==='d'&&!lamp)return ui.say('I may not play by these lights, only look at them. I switch on the lamp first.','Peninei Halacha, Zemanim 12:10',1);if(k==='lamp'&&lamp)return;ui.done(k)},
   bar:()=>['Good night',ui=>ui.done('x')]});if(gone())return;sub='';
  if(q==='x')break;
  if(q==='lamp'){lamp=1;A.tick();x=640;c='The lamp is on. Now I can see to play.'}
  else if(q==='m'){await sayIt('maoz');if(gone())return;x=300;c=''}
  else if(q==='out'){await fromStreet(n,lit,which());if(gone())return;x=1000;c=''}
  else if(q==='k'){const ate=await doughnuts();if(gone())return;fried=1;x=1840;c=ate==='ate'?'Doughnuts are fried in oil, to remember the oil that kept burning.':'There’s a plate of doughnuts for later.';sub='Peninei Halacha, Zemanim 11:10'}
  else{await dreidel();if(gone())return;x=640;c='A great miracle happened there.'}S.t=Math.min(1380,S.t+15)}
 yearEnd(`The ${NTH[n]} night`,[n===1?'I put in one candle, said three brachot, and lit it in my window when the stars were out.':`I put in ${n} candles from the right, said two brachot, and lit the newest one first.`],n<8?`The ${NTH[n+1]} night`:'Another night',()=>n<8?light8(n+1):chanNight())}
/* the bowl of dough, rising on my kitchen counter */
const doughAt=()=>{const[x,y]=[1930-1200,478],h=tallAt('kit','k_bowl',x,y),w=h*META.k_bowl[0]/META.k_bowl[1];return`<g transform="translate(1200 0)">${pic('k_bowl',x-w/2,y-h,w,h)}<path d="M${x-w*.4} ${y-h*.72}Q${x} ${y-h*1.5} ${x+w*.4} ${y-h*.72}Q${x} ${y-h*.5} ${x-w*.4} ${y-h*.72}Z" fill="#f3e2bd" stroke="#8a6a3c" stroke-width="2"/></g>`};

/* the siddur is open at the brachot. I choose the ones for tonight */
function whichBrachot(n){return kept(()=>new Promise(f=>{const B=[['לְהַדְלִיק נֵר שֶׁל חֲנֻכָּה','Lehadlik ner shel Chanukah'],['שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ','She’asah nissim la’avoteinu'],['שֶׁהֶחֱיָנוּ','Shehecheyanu']],on_=new Set();
 cap(`It’s the ${NTH[n]} night. Which brachot do I say?`,'');
 panel(`<div class="page br9"><h2>Lighting the Chanukah candles</h2>${B.map(([h,t],i)=>`<button data-b="${i}" aria-pressed="false"><span class="he">${h}</span><small>${t}</small></button>`).join('')}</div><button class="btn" data-ok>Say them</button>`,0);document.body.className='pan sh';
 on('[data-b]',b=>{const i=+b.dataset.b;A.tick();on_.has(i)?on_.delete(i):on_.add(i);b.setAttribute('aria-pressed',on_.has(i))});
 on('[data-ok]',()=>{const bad=(t,s='')=>{A.no();wrongCap();helped('chan');cap(t,s)};if(!on_.size)return cap('I tap the ones for tonight.','');
  if(!on_.has(0)||!on_.has(1))return bad('I say the first two every night: one on the mitzvah, and one on the miracles.');
  if(n===1&&!on_.has(2))return bad('On the first night there’s one more, Shehecheyanu.','Peninei Halacha, Zemanim 12:5');
  if(n>1&&on_.has(2))return bad('Shehecheyanu is only for the first night.','Peninei Halacha, Zemanim 12:5');
  A.good(3);cap('');$('#panel').innerHTML='';f('ok')})}))}

/* my house from the street. The painting is ChatGPT's street at dusk (tools/prep_street_dusk.py) */
async function fromStreet(n,lit,which){let c='My lights can be seen from the street.',s='';A.door();
 for(;;){const k=.088;easel(1190,897,745,CDEFS+pic('street_dusk',0,0,1190,897)+`<rect x="-900" y="-900" width="2990" height="3300" fill="#10153f" opacity=".42"/><rect x="716" y="494" width="58" height="84" fill="#ffc46a" opacity=".5"/><circle cx="745" cy="540" r="170" fill="url(#rg)"/><g transform="translate(${745-450*k} ${578-1026*k}) scale(${k})">${menorah(0,lit,2,which)}</g>`+TP('win',690,470,110,130,'My window')+TP('in',560,492,66,140,'My front door'));lookAt(680,560,620);
  const q=await pickOne(c,s,[]);if(run&&q==='in'){A.door();return}c=n===1?'One light, and the shamash.':`Anyone who walks past can count them: ${n} lights, and the shamash.`;s='Peninei Halacha, Zemanim 12:3'}}

/* nun, gimel, hei, shin. I move the gelt myself (Sam: "You gain and lose it as you play dreidel") */
function dreidel(){const L=[['נ','Nun','נֵס','nes, a miracle'],['ג','Gimel','גָּדוֹל','gadol, great'],['ה','Hei','הָיָה','hayah, happened'],['ש','Shin','שָׁם','sham, there']];
 /* a real box in space, made from the painted dreidel: four sides with a letter each, a point underneath, and a stem. The letters go past as it turns */
 return kept(()=>new Promise(f=>{let a=-28,raf;const side=(n,i)=>`<i class="d3s" data-f="${i}" style="transform:rotateY(${i*90}deg) translateZ(60px)"><b>${n[0]}</b></i><i class="d3p" data-f="${i}" style="transform:rotateY(${i*90}deg) translateZ(60px) rotateX(-52deg)"></i><i class="d3k" data-f="${i}" style="transform:rotateY(${i*90}deg) translateZ(14px)"></i>`;
  panel(`<h2>Dreidel</h2><div class="glt glt9"><button data-p="mine"></button><button data-p="pot"></button></div><button class="drd" data-s aria-label="Spin the dreidel"><span class="d3" style="--im:url(${IMG.drei})">${L.map(side).join('')}<i class="d3t"></i><i class="d3u"></i></span><span class="d3h"></span></button><p style="text-align:center;min-height:88px;margin:4px 0" id="wt" role="status"></p><button class="btn" data-x>Back to the lights</button>`,0);document.body.className='pan sh';cap('');
  /* the gelt. I keep it from night to night. Nun: nothing. Gimel: all of the middle. Hei: half. Shin: I put one in. Before each spin one of mine goes in */
  const gk='gelt_'+S.who;let mine=LS.get(gk,10),pot=0,need='ante',i=0,sp=0;if(mine<1)mine=10;
  const wt=t=>$('#wt').innerHTML=t,coin=n=>`<i style="--ov:${Math.min(-12,72/Math.max(1,Math.min(n,12)-1)-30)}px">${`<img src="${IMG.gelt1}" alt="">`.repeat(Math.min(n,12))}</i>`,
   show=()=>{for(const[k,t,n]of[['mine','Mine',mine],['pot','The middle',pot]]){const e=$(`#panel [data-p=${k}]`);e.innerHTML=`${t}: <b>${n}</b>${coin(n)}`;e.setAttribute('aria-label',`${t}: ${n}`);e.classList.toggle('go9',need==='ante'||need==='put'?k==='mine':need==='all'||need==='half'?k==='pot':false)}LS.set(gk,mine)},
   next=t=>{if(mine<1){t+=' That was my last one. I open a new bag.';mine=10}need='ante';wt(t+' For the next spin I put one in the middle.');show()};
  wt('I put one coin in the middle. I tap my gelt.');show();
  on('[data-p]',e=>{if(sp)return;const k=e.dataset.p;
   if(need==='spin')return wt('Now I spin. I tap the dreidel.');
   if(need==='ante'){if(k!=='mine')return wt('I put one of mine in first.');mine--;pot++;A.clink();need='spin';show();return wt('Now I spin.')}
   if(need==='put'){if(k!=='mine')return wt('Shin: I put one of mine in the middle.');if(mine){mine--;pot++}A.clink();return next('One more is in the middle.')}
   if(k!=='pot')return wt(need==='all'?'Gimel: I take all the gelt in the middle.':'Hei: I take half the gelt in the middle.');
   const h=need==='all'?pot:Math.ceil(pot/2);mine+=h;pot-=h;A.clink();A.clink();next(`I take ${h}.`)});
  const d=$('#panel .d3'),b=$('#panel .drd'),set=(z=0,x=-14)=>{d.style.transform=`rotateZ(${z}deg) rotateX(${x}deg) rotateY(${a}deg)`;d.querySelectorAll('[data-f]').forEach(e=>{const c=Math.cos((a+e.dataset.f*90)*Math.PI/180);e.style.filter=`brightness(${(.62+.42*Math.max(0,c)).toFixed(2)})`})};set();
  on('[data-x]',()=>{cancelAnimationFrame(raf);$('#panel').innerHTML='';f('ok')});
  b.onclick=()=>{if(sp)return;if(need!=='spin')return wt(need==='ante'?'I put one of mine in the middle first.':need==='put'?'Shin: I put one of mine in the middle.':need==='all'?'Gimel: I take all the gelt in the middle.':'Hei: I take half the gelt in the middle.');sp=1;wt('');i=Math.random()*4|0;const quick=matchMedia('(prefers-reduced-motion:reduce)').matches,T=quick?300:3300,a0=a%360,a1=(quick?0:360*7)-i*90-12,t0=performance.now();if(!quick)A.noise(900,3,.05,0,2);
   const go=t=>{if(!b.isConnected)return;const u=Math.min(1,(t-t0)/T),e=1-(1-u)**2.6,w=quick?0:Math.max(0,u-.5)*2;a=a0+(a1-a0)*e;set(Math.sin(t*.011)*9*w*(1-u*.35),-14+Math.cos(t*.009)*4*w);if(u<1)return raf=requestAnimationFrame(go);
    d.classList.add('dn');set(-7);A.noise(300,.09,.3,0,1);A.good(i);sp=0;setTimeout(()=>d.classList.remove('dn'),400);const s=`<b>${L[i][1]}.</b> It stands for <span class="he" style="font-size:24px">${L[i][2]}</span> ${L[i][3]}. `;
    if(!i)return next(s+'Nothing happens.');need=[0,'all','half','put'][i];wt(s+['','I take all of the middle.','I take half of the middle.','I put one more in.'][i]);show()};raf=requestAnimationFrame(go)}}))}

/* a round doughnut with jam in it and sugar on top, s times the size, with b bites gone */
const sufg=(x,y,s,b=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="${-b*13}" cy="34" rx="${46-b*11}" ry="7" fill="#3a2010" opacity=".25"/><clipPath id="bt9${b}"><path d="M-80 -60H${[80,22,-4][b]||-4}${b?'q-16 14 0 26q-18 14 0 28q-14 16 2 30':'V60'}V60H-80Z"/></clipPath><g clip-path="url(#bt9${b})"><ellipse rx="50" ry="36" fill="#b9793a" ${INK7s}/><path d="M-49 4q49 22 98 0" fill="none" stroke="#e9c988" stroke-width="8"/><path d="M-40 -17q40 -30 80 0q-10 9 -22 4q-10 9 -22 2q-16 8 -36 -6z" fill="#fff" opacity=".92"/>${[[-28,-6],[4,-4],[30,-5],[-10,-2]].map(([a,c])=>`<circle cx="${a}" cy="${c}" r="1.800" fill="#fff"/>`).join('')}${b?`<ellipse cx="${[0,18,-10][b]}" cy="2" rx="13" ry="11" fill="#a8232f"/>`:'<circle cx="35" cy="-4" r="8" fill="#a8232f" stroke="#3a2417" stroke-width="2"/>'}</g></g>`;
/* doughnuts, by hand, while the lights burn. Drawn, until there is a painting of the pan. An extra: nothing waits for it. I eat one at the end */
async function doughnuts(){const st=[0,0,0,0];let jam=0,sug=0;const my=run,gone=()=>my!==run,IN=[[290,250],[450,240],[285,345],[455,345]],TR=[[110,640],[200,640],[110,716],[200,716]],PL=[[470,640],[590,636],[480,712],[604,712]],
  at=i=>st[i]===0?TR[i]:st[i]<3?IN[i]:PL[i],
  ball=i=>{const[x,y]=at(i),z=st[i];if(sug)return sufg(x,y+6,1);return`<g stroke="#3a2417" stroke-width="3"><ellipse cx="${x}" cy="${y+(z>2?8:4)}" rx="${z?50:40}" ry="${z?38:31}" fill="${z===0?'#f0dcae':z===1?'#ecd08e':'#b9793a'}"/>${z===1?`<path d="M${x-46} ${y+12}q46 30 92 0" fill="none" stroke="#b9793a" stroke-width="9"/>`:''}${z===2||z===3?`<path d="M${x-44} ${y-2}q44 -22 88 0" fill="none" stroke="#e2b96c" stroke-width="7"/>`:''}${z>3?`<circle cx="${x+34}" cy="${y}" r="10" fill="#a8232f"/>`:''}</g>${z===1||z===2?`<g fill="#fff6c8" opacity=".8">${[0,1,2,3].map(j=>`<circle cx="${x-50+j*33}" cy="${y+40+j%2*5}" r="5"/>`).join('')}</g>`:''}`},
  all=v=>st.every(z=>z>=v);
 const v=await byHand({W:740,H:820,box:[20,90,700,720],bg:'#d9c19a',say:'The oil is hot. I put the dough in.',sub:'Cooking is fine while the lights burn. Peninei Halacha, Zemanim 11:11',
  back:()=>wood7(560,'#c49a66')+`<rect x="60" y="80" width="620" height="460" rx="26" fill="#55606c" ${INK7s}/><ellipse cx="370" cy="318" rx="262" ry="206" fill="#2a2d35"/><path d="M90 310H20M650 310h70" stroke="#22242b" stroke-width="34" stroke-linecap="round"/><ellipse cx="370" cy="300" rx="246" ry="190" fill="#8c939c" ${INK7s}/><ellipse cx="370" cy="300" rx="216" ry="162" fill="#e3b23c" ${INK7s}/><path d="M210 250q60 -60 150 -62" stroke="#fff6c8" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/>
   <rect x="40" y="586" width="232" height="186" rx="16" fill="#aab2ba" ${INK7s}/><rect x="56" y="600" width="200" height="158" rx="10" fill="#c9d0d6"/><ellipse cx="540" cy="690" rx="176" ry="100" fill="#f6f1e6" ${INK7s}/><ellipse cx="540" cy="686" rx="132" ry="70" fill="none" stroke="#d9cfb8" stroke-width="3"/>`+[0,1,2,3].filter(i=>st[i]>2&&!sug).map(ball).join(''),
  places:k=>k==='jam'?Object.fromEntries([0,1,2,3].filter(i=>st[i]===3).map(i=>['j'+i,[PL[i][0]-52,PL[i][1]-36,104,72,'A doughnut']])):k[0]!=='b'?{}:st[+k[1]]===0?{pan:[130,120,480,360,'The pan of oil']}:st[+k[1]]===2?{plate:[366,590,350,200,'The plate']}:{},
  drop:(k,p,ui)=>{if(k==='jam'){st[+p[1]]=4;jam=1;if(all(4))ui.say('Every one has jam. A little sugar on top.');return true}const i=+k[1];st[i]++;if(p==='pan'){A.noise(1800,.5,.08,0,.5);ui.say(all(1)?'They’re brown underneath. I turn them over.':'The oil is hot. I put the dough in.')}else if(all(3))ui.say('They’re all out. Now the jam.');return true},
  things:()=>[...[0,1,2,3].filter(i=>st[i]<3||sug).map(i=>{const[x,y]=at(i),z=st[i];return{k:'b'+i,x:x-52,y:y-46,w:104,h:z===0?76:92,art:ball(i),name:z===0?'A ball of dough':z<3?'A doughnut in the oil':'A doughnut',dot:sug?0:1,still:z>2||z===1,
    tap:z===0||z===2?0:z===1?ui=>{if(!all(1))return ui.say('All of them go in first, and then I turn them.');st[i]=2;A.noise(1800,.3,.06,0,.5);ui.draw();if(all(2))ui.say('They’re brown all over. I lift them out.')}:ui=>ui.done('eat')}}),
   all(3)&&!all(4)?{k:'jam',x:300,y:560,w:80,h:110,name:'The jam',art:`<g ${INK7s}><path d="M308 590h64v66q-32 12 -64 0z" fill="#a8232f"/><path d="M302 572h76v20h-76z" fill="#f4ead2"/><path d="M316 618h48v22h-48z" fill="#fff6e2"/></g>`}:null,
   all(4)&&!sug?{k:'sugar',x:296,y:556,w:90,h:116,name:'The sugar',still:1,art:`<g ${INK7s}><path d="M312 592h58l-6 70h-46z" fill="#eef2f5"/><path d="M308 592q33 -46 66 0z" fill="#aab2ba"/></g><g fill="#3a2417"><circle cx="330" cy="578" r="3"/><circle cx="341" cy="573" r="3"/><circle cx="352" cy="578" r="3"/></g>`,tap:ui=>{sug=1;A.noise(4000,.5,.07,0,.6);ui.draw();ui.say('Four doughnuts. I can have one now.')}}:null].filter(Boolean),
  bar:()=>sug?['Keep them for later',ui=>ui.done('later')]:0});if(gone())return;if(v!=='eat')return v;
 /* Berakhot 6:10: fried in deep oil, so Mezonot, and Al Hamichyah afterwards */
 const q=FOOD.dnut;let bites=0;const mine=(o={})=>byHand({W:600,H:520,box:[40,30,520,440],bg:'#d9c19a',back:()=>wood7(210,'#c49a66')+`<ellipse cx="300" cy="352" rx="210" ry="74" fill="#3a2010" opacity=".25"/><ellipse cx="300" cy="340" rx="206" ry="74" fill="#f6f1e6" ${INK7s}/><ellipse cx="300" cy="336" rx="150" ry="48" fill="none" stroke="#d9cfb8" stroke-width="3"/>`,things:()=>bites>2?[]:[{k:'dn',x:180,y:150,w:240,h:210,name:'My doughnut',still:1,art:sufg(300,290,2.5,bites),tap:async ui=>{for(let i=0;i<3;i++)A.noise(900,.13,.16,i*.2,.8);bites++;ui.draw();if(bites>2){ui.busy=1;await ui.wait(600);ui.done('ate')}}}],...o});
 box7(600,520,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#d9c19a"/>${wood7(210,'#c49a66')}<ellipse cx="300" cy="340" rx="206" ry="74" fill="#f6f1e6" ${INK7s}/>${sufg(300,290,2.5)}`,[40,30,520,440],1);
 await until('chan','Which bracha do I say on a doughnut?','',shuffle([[q.b],...q.no]).map(([b])=>[b,SAY[b].n]),q.b,Object.fromEntries(q.no));if(gone())return;
 cap('');await sayIt('mezonot');if(gone())return;await mine();if(gone())return;
 await until('chan','I’ve finished it. What do I say now?','',shuffle([['nefashot','Borei Nefashot'],['bentch','Birkat Hamazon'],['hamichyah',SAY.hamichyah.n]]),'hamichyah',{bentch:'Birkat Hamazon is for a meal with bread.',nefashot:'This is made from grain, so it has its own bracha afterwards.'});if(gone())return;
 cap('');await sayIt('hamichyah');return'ate'}
document.head.insertAdjacentHTML('beforeend','<style>.glt9 img{margin-right:var(--ov)}.glt9 img:last-child{margin-right:0}.ngt9 .btn{padding:6px 4px;line-height:1.1;font-size:17px;min-height:64px}.ngt9 .btn:not(.alt) svg g{stroke:#6b4410}.ngt9 .btn:not(.alt) svg>path{stroke:#fff}.ngt9 .btn:not(.alt) svg>path[fill]{fill:#b5401c;stroke:none}.ngt9 svg{display:block;width:100%;max-width:72px;height:38px;margin:0 auto 2px}@media(max-height:620px){.glt9+.drd{zoom:.66;min-height:0;height:250px}.glt9~#wt{font-size:15px;line-height:1.3;min-height:60px!important;margin-top:0}.br9 h2{font-size:19px;margin:0 0 6px}#panel .br9{padding:8px 10px}#panel .br9 button{min-height:44px;margin:0 0 4px;padding:0 8px}#panel .br9 .he{font-size:19px;line-height:1.1}#panel .br9 small{font-size:13px}}.br9 button{display:block;width:100%;min-height:58px;margin:0 0 8px;padding:6px 10px;border-radius:14px;border:3px solid #3a241733;background:#fffaf0;color:#1d2140;text-align:center}.br9 button[aria-pressed=true]{border-color:#c98a1c;background:#fbe7b4}.br9 .he{display:block;font-size:23px;line-height:1.35}.br9 small{font-size:15px}.glt9 button{flex:1;min-width:0;min-height:58px;padding:6px 10px;border-radius:14px;border:3px solid #0000;background:#ffffff14;color:inherit;font-size:15px;text-align:left}.glt9 button:last-child{text-align:right}.glt9 button.go9{border-color:var(--gold)}</style>');
