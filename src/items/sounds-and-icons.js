/* ===== THE SOUND OF THE PLACE, AND SMALL PICTURES ON BUTTONS =====
   Sam, 30 December: "a real advantage of a game like this is creating the environment."
   The sound follows whatever is on the screen, so a scene never has to turn it on or off. All of it is made here; there are no recordings.
   The sound button silences it, and turning only the music off leaves it on. */
Object.assign(A,{
 /* fire: a low roar that rises and falls, and dry wood snapping. v is how big the fire is */
 fire(v){this.noise(230+Math.random()*120,1.3,.34*v,0,.6,'lowpass');if(Math.random()<.5)this.noise(900+Math.random()*500,.5,.05*v,0,.7);
  for(let i=0,n=Math.random()*3.4*v|0;i<n;i++)this.noise(1800+Math.random()*3400,.012+Math.random()*.03,(.12+Math.random()*.3)*v,Math.random()*.4,1.4);
  if(Math.random()<.07*v)this.noise(700,.09,.4*v,Math.random()*.3,1.1)},
 clock(i){this.noise(i%2?2500:3100,.02,.12,0,3)},
 cricket(){for(let i=0;i<5;i++)this.tone(4300,.045,.022,i*.075,'sine',4200)},
 breeze(){this.noise(420,3.6,.045,0,.5,'bandpass',760)},
 drip(){this.tone(1150,.09,.03,0,'sine',620);this.tone(820,.12,.018,.07,'sine',1300)},
 match(){this.noise(3800,.32,.2,0,.6,'bandpass',1700);this.noise(620,.8,.13,.24,.6,'lowpass')},
 click(){this.noise(2300,.02,.22,0,1.6);this.noise(1300,.025,.15,.05,1.6)},
 bag(){for(let i=0;i<5;i++)this.noise(3300+Math.random()*2400,.05,.09,i*.055+Math.random()*.02,.9)},
 /* from ChatGPT's plan, team/designs/atmosphere.md: the seder, shul, waking up, Noa's door and the mikveh */
 pour(){for(let i=0;i<7;i++)this.tone(420+Math.random()*120+i*38,.11,.045,.05+i*.13,'sine',330+i*30);this.noise(2100,1,.05,0,.8,'bandpass',2900)},
 clink(w=0){this.tone(2350,.5,.05,w,'sine',2330);this.tone(3720,.3,.022,w)},
 leaf(w=0){this.noise(2400,.17,.05,w,.7,'bandpass',4000);this.noise(1700,.1,.035,w+.15,.8)},
 creak(w=0){for(let i=0;i<5;i++)this.tone(170+i*14+Math.random()*16,.05,.045,w+i*.055,'sawtooth',150+i*12);this.noise(300,.18,.09,w+.26,.8,'lowpass')},
 settle(){this.creak(.1);this.creak(.65+Math.random()*.3);this.cloth();this.leaf(1.3);this.leaf(1.9+Math.random()*.4)},
 latch(){this.noise(2600,.025,.24,0,1.8);this.tone(620,.05,.06,.01,'triangle');this.noise(1500,.04,.24,.17,1.4);this.tone(250,.09,.09,.18,'triangle')},
 plunge(){this.noise(900,.35,.26,0,.6,'lowpass',320);for(let i=0;i<6;i++)this.tone(210+Math.random()*130,.13,.055,.25+i*.13,'sine',380+Math.random()*160);for(let i=0;i<3;i++)this.drop(1.35+i*.38)},
 drop(w=0){this.tone(980+Math.random()*320,.1,.05,w,'sine',560);this.tone(760,.24,.014,w+.11)},
 robin(){const f=2500+Math.random()*500;[0,.14,.27,.46].forEach((w,i)=>this.tone(f+[0,420,-180,260][i],.11,.045,w,'sine',f+[300,60,200,-120][i]))},
 /* people talking in the next room: no words, only the rise and fall of voices */
 murmur(){for(let i=0;i<9;i++)this.noise(260+Math.random()*340,.16+Math.random()*.16,.26,i*.24+Math.random()*.12,2.6,'bandpass',300+Math.random()*260)},
 glug(){for(let i=0;i<9;i++)this.tone(230+Math.random()*90+i*16,.12,.075,i*.17,'sine',150+i*12);this.noise(1700,1.7,.07,0,.7,'bandpass',2300)}});
/* what I'd hear where I am now */
const hearing=()=>{if(mode==='play'&&!document.hidden&&A.ctx&&!A.mute&&!V.now&&room()==='bed'&&S.t<720&&(S.Ls||0)>.12)return'dawn';if(mode!=='shul'||document.hidden||!A.ctx||A.mute)return'';const q=s=>$('#shul '+s),has=k=>q(`image[href="${IMG[k]}"]`);
 if(q('#blaze.big'))return'fire';if(q('#blaze'))return'low';if(has('bonf'))return'bonfire';if(has('bath_n'))return'bath';if(has('street'))return'street';if(has('mikveh'))return'mikveh';if(has('shul3')&&!V.now&&!S.yr)return'shul';
 if(q('#tvon'))return'tv';return(has('living_n')||has('kit_n')||has('bed_n'))?'night':''};
let beat=0;setInterval(()=>{const h=hearing(),i=beat++;if(!h)return;
 if(h==='fire')A.fire(1);else if(h==='low')A.fire(.4);else if(h==='bonfire')A.fire(.85);
 else if(h==='night'||h==='bath'){if(i%5===0)A.clock(i/5);if(h==='bath'&&i%14===6)A.drip();if(h==='night'&&Math.random()<.035)A.cricket()}
 else if(h==='tv'){if(i%9===0)A.telly()}
 else if(h==='dawn'){if(Math.random()<.01)A.robin()}
 else if(h==='mikveh'){if(i%23===11)A.drop()}
 else if(h==='shul'){if(Math.random()<.006)A.leaf();if(Math.random()<.003)A.creak()}
 else if(h==='street'){if(i%14===0)A.breeze();if(Math.random()<.02)A.bird()}},200);
/* small pictures for the buttons, drawn like the rest: ink outlines and flat washes */
const ICON=(()=>{const g=s=>`<svg class="ico" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;return{
 candle:g('<path d="M15 19v16q5 3 10 0V19q-5 -3 -10 0z" fill="#f6ecd2"/><path d="M20 18v-3"/><path d="M20 3q7 8 3.500 12q-3.500 3 -7 0q-3 -4 3.500 -12z" fill="#ffb63d"/>'),
 torch:g('<path d="M34 6l3 8M27 2l1 0M38 22l0 .1" stroke="#ffd45e"/><g transform="rotate(45 20 20)"><rect x="15" y="15" width="10" height="22" rx="3" fill="#51618a"/><path d="M11 5h18l-4 11H15z" fill="#a9b2c2"/><path d="M11 5h18" stroke="#ffd45e" stroke-width="4"/><rect x="18" y="20" width="4" height="6" rx="2" fill="#d8513d"/></g>'),
 cupboard:g('<rect x="6" y="5" width="28" height="30" rx="2" fill="#c08a52"/><path d="M20 5v30"/><circle cx="16.500" cy="20" r="1.500" fill="#f3d48c"/><circle cx="23.500" cy="20" r="1.500" fill="#f3d48c"/>'),
 sell:g('<path d="M9 4h17l6 6v26H9z" fill="#fbf1dc"/><path d="M26 4v6h6M14 15h12M14 20h12" fill="none"/><path d="M14 29q4 -6 6 -1t7 -2" fill="none" stroke="#2f5da8"/>'),
 pour:g('<g transform="rotate(118 19 15)"><path d="M14 9q0 -4 2 -5V-2h6v6q2 1 2 5v16H14z" fill="#b8742c"/><rect x="14" y="12" width="10" height="7" fill="#f6ecd2"/></g><path d="M5 23v8" stroke="#b8742c" stroke-width="3"/><path d="M2 35h22" />'),
 look:g('<circle cx="17" cy="16" r="11" fill="#d6ecf5"/><path d="M25 24l10 11" stroke-width="5"/>'),
 leave:g('<path d="M9 36V5h19v31z" fill="#7fa7a0"/><circle cx="23.500" cy="21" r="1.800" fill="#f3d48c"/><path d="M4 36h32"/>')}})();
