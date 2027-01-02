/* ===== THE NIGHT BEFORE A FAST THAT BEGINS AT DAYBREAK =====
   Sam, 31 December: I choose the night before whether to wake early. If I do, I set the alarm earlier myself, and I am told if it is too late.
   Then: "Fast time is great, and apply that to other fasts as well. The way you're saying it is fine."
   Water and food before dawn: Peninei Halakha, Zemanim 7:4. Not for Tisha B'Av or Yom Kippur, which begin the evening before.
   Times are in minutes after midnight */
const fa_hm=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),
 /* my alarm clock, standing on its two feet */
 fa_alarmS=t=>{const hand=(a,l,w)=>`<line x1="60" y1="64" x2="${(60+l*Math.sin(a*6.2832)).toFixed(1)}" y2="${(64-l*Math.cos(a*6.2832)).toFixed(1)}" stroke="#2a1c22" stroke-width="${w}" stroke-linecap="round"/>`;
  return`<svg viewBox="0 0 120 118" style="display:block;margin:0 auto;width:auto;height:min(108px,15vh)" aria-hidden="true"><g stroke="#3a2417" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M34 100l-10 14M86 100l10 14" fill="none"/><path d="M18 34q-4 -26 26 -22zM102 34q4 -26 -26 -22z" fill="#e2b04a"/><circle cx="60" cy="64" r="44" fill="#8a3f4a"/><circle cx="60" cy="64" r="35" fill="#fffaf0"/></g>${[...Array(12)].map((_,i)=>`<path d="M60 33v${i%3?3:7}" stroke="#2a1c22" stroke-width="2" transform="rotate(${i*30} 60 64)"/>`).join('')}${hand(t%720/720,18,5)}${hand(t%60/60,27,3)}<circle cx="60" cy="64" r="4" fill="#2a1c22"/></svg>`},
 FA_L='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
 fa_glass=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M-26 -90h52l-7 90h-38z" fill="#dff1ff99" ${FA_L}/><path d="M-22 -60h44l-5 56h-34z" fill="${c}"/></g>`,
 fa_rusk=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="6" rx="80" ry="22" fill="#fdf6e6" ${FA_L}/><rect x="-50" y="-22" width="100" height="30" rx="8" fill="#c8893f" ${FA_L}/><path d="M-30 -10h6M-4 -14h6M22 -8h6" ${FA_L}/></g>`,
 /* a tray on a stool, x 215 to 365, where the water and the rusk wait before I put them by the bed */
 fa_trayS=()=>`<g ${FA_L}><path d="M240 676v74M340 676v74" fill="none" stroke-width="9"/><path d="M215 660h150v16h-150z" fill="#c9ccd4"/></g>`;

function fastPerson(k,x,y,H){const[w,h]=META[k];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-H*w/h/2,y-H,H*w/h,H)}`}
/* a room that fills the screen, keeping a part of itself (w wide, h high, around cx,cy) between the words and the buttons */
/* head: how high up my head is, if somebody stands there. It stays below the words */
function fastRoom(k,n,x,cx,cy=520,w=640,h=520,head){easel(ROOMS[k][1],800,cx,roomPic(k,n)+(x||''));const base=shulFit;shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;Z=[cx,cy,Math.max(h,(b-t)*w/vw)];base();if(head){const e=$('#shul svg').style,z=parseFloat(e.height)/800;e.top=Math.max(parseFloat(e.top),t-head*z)+'px'}};Z=[cx,cy,h];shulFit();$('#clk').textContent=clock()}
/* fade out, move the clock on, draw the next place, fade in */
async function fastNext(gone,t,fn){const pause=ms=>wait(rewinding()?0:ms);$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=t;fn();$('#clk').textContent=clock();$('#fade').style.opacity=0;await pause(250)}

/* from bedtime to the early morning. o: gone, key (the chapter), name (of the fast), from (when it begins), usual (where my alarm stands),
   and if the chapter likes, intro [words, smaller words] and first (something to ask before the alarm). Gives back {stip, al} */
async function fastNight(o){const{gone,key,from,usual}=o,r={};let q;
 /* the bedside table, x 455 to 605. With hand set, the water and the rusk still wait on the tray, 240 to the left */
 const bedTable=()=>`<g ${FA_L}><path d="M455 660h150v16h-150z" fill="#8a5c34"/><path d="M470 676v74M590 676v74" fill="none" stroke-width="9"/></g>`,
  byBed=(k,x,art,cy,hand)=>`<g${hand?` class="twh" data-thing="${k}" tabindex="0" role="button" aria-label="${k==='glass'?'The glass of water':'The rusk'}"`:''}><g transform="translate(${x} 660) scale(.66)">${art}</g>${hand?`<rect x="${x-(k==='glass'?28:55)}" y="590" width="${k==='glass'?56:110}" height="80" fill="#0000"/>${tw_dot(x,cy)}`:''}</g>`,
  things=(x,hand)=>byBed('glass',x-33,fa_glass(0,0,'#7fc1e8'),626,hand)+byBed('rusk',x+30,fa_rusk(0,-24),640,hand),
  bedside=(set,x='',hand)=>fastRoom('bed','_n',(set?bedTable()+(hand?fa_trayS()+things(290,1):things(530)):'')+x,440,540,500,500),
  me=()=>whoAt('bed',S.who+'_stand',330,760);
 await fastNext(gone,1290,()=>fastRoom('bed','_n',me(),440,430,500,720,760-tallAt('bed',S.who+'_stand',330,760)-16));if(gone())return r;
 await okay(...(o.intro||[`It’s the night before ${o.name}. Tomorrow is a fast.`,'']),'Get ready for bed');if(gone())return r;
 if(o.first){await o.first();if(gone())return r}
 /* the alarm: earlier or later by a quarter of an hour, and then I set it. At daybreak or after is too late, and I set it again */
 const setAlarm=()=>kept(()=>new Promise(f=>{let t=usual,why='';const show=()=>{cap('I set my alarm.',`The fast begins at daybreak, at ${fa_hm(from)}.`);
   panel(`${fa_alarmS(t)}<p role="status" aria-live="polite" style="text-align:center;margin:2px 0;font-size:26px;font-weight:700" id="twt">${fa_hm(t)}</p>${why?`<p class="soft" id="wt" role="status" style="margin:0 0 6px;text-align:center">${why}</p>`:''}<div class="two"><button class="btn alt" data-al="-15">Earlier</button><button class="btn alt" data-al="15">Later</button></div><button class="btn" data-set style="margin-top:8px">Set the alarm</button>`,0);document.body.className='pan sh';shulFit&&shulFit();
   on('[data-al]',b=>{t=Math.max(180,Math.min(480,t+ +b.dataset.al));why='';A.tick();show()});
   on('[data-set]',()=>{if(t>=from){A.no();helped(key);why=`That’s too late. The fast begins at ${fa_hm(from)}, so I’d have no time to eat. I choose an earlier time.`;return show()}A.good(2);$('#panel').innerHTML='';f(t)})};show()}));
 q=await pickOne(`The fast begins at daybreak, at ${fa_hm(from)} tomorrow. Will I wake early to eat before it?`,`To eat then, I decide it before I go to sleep. My alarm is set for ${fa_hm(usual)}.`,[['yes','Yes, I’ll wake early'],['no',`No, I’ll sleep until ${fa_hm(usual)}`]]);if(gone())return r;r.stip=q==='yes'?1:0;
 if(r.stip){r.al=+await setAlarm();if(gone())return r;
  /* I put the water and the rusk by my bed myself */
  bedside(1,'',1);const asked=pickOne(`My alarm is set for ${fa_hm(r.al)}. I put water and a rusk by my bed.`,`That gives me ${from-r.al} minutes to eat and drink before the fast.`,[['put','Put them by my bed',1]]);
  let left=2;
  $$('#shul [data-thing]').forEach(e=>{const put=()=>{if(e.dataset.done)return;e.dataset.done=1;e.setAttribute('transform','translate(240 0)');e.onpointerdown=null;e.querySelector('circle').remove();A.tick();if(!--left)$('#panel [data-v=put]').click()},
   moved=tw_drag(e,p=>{if(Math.hypot(p.x-530,p.y-640)>130)return false;put();return true});
   e.onclick=()=>{if(!moved())put()};e.onkeydown=k=>k.key==='Enter'&&put()});
  await asked;if(gone())return r}
 bedside(r.stip,me());
 await okay(r.stip?'I say to myself that I may eat if I wake before the fast.':`I switch off the light and go to sleep. My alarm stays at ${fa_hm(usual)}.`,'','Sleep');if(gone())return r;

 /* what I decided comes back (7:4) */
 if(r.stip){await fastNext(gone,r.al,()=>bedside(1));if(gone())return r;A.buzz();
  /* the water and the rusk, by my bed. I take them in any order, each with its bracha, and say the brachot afterwards */
  const on={gl:1,ru:1},glass=()=>tw_glass(610,760,130,on.gl),plate=()=>tw_shade(205,752,110)+tw_foot(on.ru?'ru0':'ru2',205,760,230),
   bed9=(say,sub='')=>byHand({W:800,H:900,box:[60,330,680,500],bg:'#2b2f4a',say,sub,back:()=>bookRoom('bed',800,-560,1.25)+wood7(620,'#9a6a40')+(on.gl?'':glass())+(on.ru?'':plate()),
    things:()=>[on.gl&&{k:'glass',x:530,y:590,w:160,h:180,name:'The glass of water',art:glass(),tap:ui=>ui.done('gl')},on.ru&&{k:'rusk',x:85,y:590,w:240,h:180,name:'The rusk',art:plate(),tap:ui=>ui.done('ru')}]});
  for(let n=0;on.gl||on.ru;n++){q=await bed9(n?'':`My alarm wakes me at ${fa_hm(r.al)}, while it’s still dark.`,n?'':'I decided last night that I may eat now.');if(gone())return r;
   cap('');await sayIt(q==='gl'?'shehakol':'mezonot');if(gone())return r;on[q]=0;q==='gl'?A.glug():A.noise(900,.13,.16,0,.8)}
  cap('');await sayIt('hamichyah');if(gone())return r;await sayIt('nefashot');if(gone())return r;
  bedside(0);await okay(`I’ve had my water and my rusk before ${fa_hm(from)}, and I lie down again.`,'','Morning')}
 else{await fastNext(gone,usual,()=>fastRoom('bed','',me(),440,430,500,720,760-tallAt('bed',S.who+'_stand',330,760)-16));if(gone())return r;
  await okay(`It’s ${fa_hm(usual)}. The fast began at ${fa_hm(from)}, while I was asleep, so I don’t eat or drink now.`,'To eat before it, I had to decide last night. Without that, if I woke thirsty in the dark, I could still drink.','Get up')}
 return r}
