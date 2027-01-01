/* ===== THE THREE WEEKS: from 17 Tammuz to the week of Tisha B'Av =====
   Sam: "when you can, do. When you can't, show. When you can't, tell", with choices that have consequences.
   It leads up to Tisha B'Av (tisha-bav.js) and leaves that day to it.
   Rebuilt on 1 January 2027 so that it is played with my hands (team/play-not-read.md). Almost every scene is a byHand() (by-hand.js): I go in any order,
   a mistake is made with my hands too, and what the day allows is found out by trying. What belongs to this chapter: the music goes quiet. From Rosh
   Chodesh Av the game's own music stops, except on Shabbat (a <g id="hush"> does that).
   The lines that went are in team/archive/three-weeks.md. The small things without a painting are drawn here.
   Halachah: only Peninei Halakha, Zemanim (book 5), chapters 6 to 8, English, ph.yhb.org.il/en/05-CC-SS, read for this chapter.
   The section is noted beside each rule as C:S. Where Ashkenazim and Sephardim differ, this follows the Ashkenazi custom it gives.
   Sam has ruled on shaving, recorded music and the new fruit. Daniel leaves his beard from the start of the Three Weeks (8:9):
     "רבים מחמירים שלא להסתפר בכל שלושת השבועות... לדעת הרבה פוסקים אין הבדל בין תספורת לגילוח, ושניהם אסורים במשך כל שלושת השבועות... וכן נוהגים רבים מהמדקדקים במצוות"
   Recorded music, in three kinds (8:4):
     "למעשה, יש לחלק את השירים לשלושה סוגים: האחד הוא שירי שמחה, כדוגמת שירי חתונה, שמהם יש להימנע מתחילת שלושת השבועות. השני, שירים שאין בהם לא שמחה מיוחדת ולא עצב מיוחד, ובכללם רוב השירים כיום, וכן רוב היצירות הקלאסיות, ומהם יש להימנע מראש חודש אב. השלישי, שירים עצובים... שאותם מותר לשמוע גם בתשעת הימים... גם שירים שמותר לשמוע בשלושת השבועות, אין לשמוע בקול רם."
   On the new fruit: Ha'etz, and then Shehecheyanu.
   The Shehecheyanu and Havdalah words are the ones the game already has (yom-tov-kitchen.js, shabbat-day.js) */
YEAR.weeks={n:'The Three Weeks',s:'From 17 Tammuz to Tisha B’Av',b:'Peninei Halacha',src:'Zemanim 6 to 8',c:'#6b4a3a',own:1,p:[],go:threeWeeks};
MONTHS.splice(MONTHS.findIndex(q=>q[2].includes('av')),0,['Tammuz and Av','three weeks',['weeks']]);

/* ---- the times on the morning of 17 Tammuz, in minutes after midnight, for Sam ---- */
const TW_DAWN=388,  /* when the fast begins: 06:28 on the Seventeenth of Tammuz in Cape Town, from the Cape Beth Din's list of fast days and times for 2027 (Sam: "Work it out based on each fast") */
 TW_USUAL=420;      /* where my alarm stands on a winter morning: after daybreak */

/* ---- the drawings ---- */
/* the wall of Jerusalem, whole or broken through */
const tw_wallS=broken=>{let s='';for(let r=0;r<6;r++)for(let c=0;c<10;c++){const x=c*90-(r%2)*45,y=250+r*55;if(broken&&Math.abs(x+45-400)<(r<2?190-r*30:110-r*6))continue;s+=`<rect x="${x}" y="${y}" width="88" height="53" rx="8" fill="${(r+c)%3?'#d9bc86':'#c9a870'}" stroke="#4a3a2c" stroke-width="3"/>`}
 for(let c=0;c<10;c+=1){const x=c*90-15;if(!(broken&&Math.abs(x+25-400)<200))s+=`<rect x="${x}" y="212" width="50" height="40" rx="5" fill="#c9a870" stroke="#4a3a2c" stroke-width="3"/>`}
 if(broken)s+=[[330,548,-18],[402,562,9],[470,546,24],[368,520,6]].map(([x,y,a])=>`<rect x="${x-34}" y="${y-18}" width="68" height="36" rx="7" fill="#c9a870" stroke="#4a3a2c" stroke-width="3" transform="rotate(${a} ${x} ${y})"/>`).join('');
 return s};/* ---- what I do with my hand. The small things that have no painting yet, one function each, to be painted later ---- */
const TW_INK='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
 /* the white dot that shows something can be touched */
 tw_dot=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="9" fill="#fff" stroke="#ffffff66" stroke-width="8" pointer-events="none"/>`,
 tw_shade=(x,y,rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${Math.max(4,rx*.14).toFixed(1)}" fill="#3a2417" opacity=".25"/>`,
 /* part of a painting: its piece [x,y,w,h], standing with its foot in the middle at (cx,foot), w wide */
 tw_piece=(n,[a,b,c,d],cx,foot,w)=>`<svg x="${cx-w/2}" y="${foot-w*d/c}" width="${w}" height="${w*d/c}" viewBox="${a} ${b} ${c} ${d}" overflow="hidden">${pic(n,0,0,...META[n])}</svg>`,
 tw_foot=(n,cx,foot,w)=>pic(n,cx-w/2,foot-w*META[n][1]/META[n][0],w,w*META[n][1]/META[n][0]),
 tw_glass=(x,y,w,full)=>tw_shade(x,y-2,w*.5)+tw_piece(full?'gl1':'gl0',full?[140,23,140,196]:[116,23,140,196],x,y,w),
 /* a wooden top, painted, with its back edge at y. What stands on it has its foot between y+20 and y+200 */
 tw_table=(y,w=920,x=-60)=>`<svg x="${x}" y="${y}" width="${w}" height="${705*w/848}" viewBox="0 203 848 705" overflow="hidden">${pic('hv_board',0,0,848,908)}</svg>`,
 /* a painting whose ground goes on below its edge, folded over and over from its last strip */
 tw_deep=(n,w,h,e=100)=>tw_wide(`<g id="twd_${n}">${pic(n,0,0,w,h)}</g>`+[...Array(Math.ceil(h*.9/e))].map((_,i)=>`<svg x="0" y="${h-2+i*(e-1)}" width="${w}" height="${e}" viewBox="0 ${h-e-1} ${w} ${e}" overflow="hidden"><g${i%2?'':` transform="translate(0 ${2*h-e-2}) scale(1 -1)"`}><use href="#twd_${n}"/></g></svg>`).join(''),w),
 /* and on past its sides, for a screen wider than the painting */
 tw_wide=(a,w=800)=>`<g transform="translate(1 0) scale(-1 1)">${a}</g><g transform="translate(${2*w-1} 0) scale(-1 1)">${a}</g>`+a,
 /* the front of a shelf, a counter or a pew, from y down: its edge, and then panels. knob: they are cupboard doors */
 tw_front=(y,knob,h=420)=>`<path d="M-900 ${y}h2600" ${TW_INK}/>${[-2,-1,0,1,2,3,4].map(i=>`<g ${TW_INK}><rect x="${i*266+14}" y="${y+30}" width="240" height="${h}" rx="8" fill="#00000012"/><rect x="${i*266+44}" y="${y+60}" width="180" height="${h-60}" rx="6" fill="#ffffff10"/>${knob?`<circle cx="${i*266+(i%2?34:234)}" cy="${y+h*.5}" r="10" fill="#e7c98f"/>`:''}</g>`).join('')}`,
 /* a place laid at the table: a plate, a fork and a knife */
 tw_place=(x,y)=>`${tw_shade(x,y+44,112)}<g ${TW_INK}><ellipse cx="${x}" cy="${y}" rx="108" ry="50" fill="#f4f0e6"/><ellipse cx="${x}" cy="${y-5}" rx="74" ry="32" fill="#fffdf6"/><path d="M${x-142} ${y-50}v26q0 14 9 16v66h8v-66q9 -2 9 -16v-26M${x-129} ${y-50}v26" fill="none" stroke="#8a929a" stroke-width="5"/><path d="M${x+132} ${y+58}v-108q18 20 14 62h-7v46z" fill="#c9ccd4" stroke-width="3"/></g>`,
 /* my bedroom, 800 by 800, its floor going on below */
 tw_bed=n=>tw_wide(`<g id="twd_bed${n}">${pic('bed'+n,0,0,800,800)}</g>`+roomPic('bed',n)+[0,1,2,3,4,5].map(i=>`<svg x="0" y="${798+i*84}" width="800" height="85" viewBox="0 712 800 85" overflow="hidden"><g${i%2?'':' transform="translate(0 1509) scale(1 -1)"'}><use href="#twd_bed${n}"/></g></svg>`).join('')),
 tw_hour=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),
 tw_hands=(x,y,r,t)=>{const h=(a,l,w)=>`<line x1="${x}" y1="${y}" x2="${(x+l*Math.sin(a*6.2832)).toFixed(1)}" y2="${(y-l*Math.cos(a*6.2832)).toFixed(1)}" stroke="#3b3a3a" stroke-width="${w}" stroke-linecap="round"/>`;return h(t%720/720,r*.5,r*.11)+h(t%60/60,r*.8,r*.07)+`<circle cx="${x}" cy="${y}" r="${r*.1}" fill="#8a7040" stroke="#3b3a3a" stroke-width="2"/>`},
 /* my painted alarm clock with its hands where I want them. w wide, its feet at y */
 tw_clock=(x,y,w,t,ring)=>{const k=w/168,cx=x,cy=y-240*k+146*k;return tw_shade(x,y-3,w*.36)+`<g>${pic('o_clock',x-w/2,y-240*k,w,240*k)}<circle cx="${cx}" cy="${cy}" r="${43*k}" fill="#f5ebcb"/>${tw_hands(cx,cy,56*k,t)}${ring?`<animateTransform attributeName="transform" type="rotate" values="-3 ${x} ${y};3 ${x} ${y};-3 ${x} ${y}" dur=".14s" repeatCount="indefinite"/>`:''}</g>`+(ring?[-1,1].map(s=>`<path d="M${x+s*w*.56} ${y-250*k}q${s*26*k} 30 ${s*6*k} 62M${x+s*w*.68} ${y-262*k}q${s*34*k} 42 ${s*8*k} 88" fill="none" stroke="#fff6d8" stroke-width="5" stroke-linecap="round"/>`).join(''):'')},
 /* my lamp, on or off. Its foot is at y */
 tw_lamp=(x,y,lit)=>(lit?`<circle cx="${x}" cy="${y-190}" r="330" fill="url(#twl)"/>`:'')+tw_shade(x,y-2,52)+`<g ${TW_INK}><path d="M${x-44} ${y-4}q44 -26 88 0q-44 16 -88 0z" fill="#b98f52"/><path d="M${x-26} ${y-16}q-26 -60 14 -104h24q40 44 14 104z" fill="#d8cdbb"/><path d="M${x-34} ${y-238}h68l32 120h-132z" fill="${lit?'#ffe9b0':'#cfc3ad'}"/></g>`,
 TW_GLOW='<defs><radialGradient id="twl"><stop offset="0" stop-color="#ffdf95" stop-opacity=".75"/><stop offset=".5" stop-color="#ffd27a" stop-opacity=".25"/><stop offset="1" stop-color="#ffc75e" stop-opacity="0"/></radialGradient></defs>',
 /* a window with the hill outside it, by day or night */
 tw_window=(x,y,w,h,n='_n')=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${pic(n?'view'+n:viewKey(),w/2-h*.85,0,h*1.5,h)}</svg><g fill="none" stroke="#7a5836"><path d="M${x} ${y}h${w}v${h}h${-w}z" stroke-width="16"/><path d="M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}" stroke-width="8"/><path d="M${x-9} ${y-9}h${w+18}v${h+18}h${-w-18}z" stroke="#3a2417" stroke-width="3"/></g><path d="M${x-22} ${y+h+4}h${w+44}v20h${-w-44}z" fill="#a9743f" ${TW_INK}/>`,
 tw_words=(x,y,t,sz=30,c='#2a1c22',w=700)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="${w}" fill="${c}" pointer-events="none">${t}</text>`,
 /* a shirt or a top, hanging or lying open. c: its colour, creased: worn or trodden on */
 tw_shirt=(x,y,s,c,creased,hook)=>`<g transform="translate(${x} ${y}) scale(${s})">${hook?`<path d="M0 -104v-12q0 -14 12 -14q12 0 12 12" fill="none" stroke="#6b7078" stroke-width="5" stroke-linecap="round"/><path d="M-56 -74L0 -106L56 -74" fill="none" stroke="#a9743f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`:''}<path d="M-34 -84Q0 -66 34 -84L72 -66L104 34L72 48L54 0V100Q0 110 -54 100V0L-72 48L-104 34L-72 -66Z" fill="${c}" ${TW_INK}/><path d="M-34 -84Q0 -66 34 -84Q26 -50 0 -46Q-26 -50 -34 -84Z" fill="#00000018" ${TW_INK}/><path d="M0 -46V104" stroke="#3a2417" stroke-width="2.500" opacity=".6"/>${[-22,10,42,74].map(j=>`<circle cx="6" cy="${j}" r="3.500" fill="#3a2417" opacity=".55"/>`).join('')}<path d="M-54 0Q-46 50 -54 98M54 0Q46 50 54 98" fill="none" stroke="#3a2417" stroke-width="2" opacity=".35"/>${creased?'<path d="M-40 -30l26 16l-20 10M16 -20l26 -14M-38 34l30 -10l-8 20M14 48l28 -16M-30 82l24 -12M20 86l20 -8" fill="none" stroke="#5a5048" stroke-width="3.500" stroke-linecap="round" opacity=".7"/>':''}</g>`,
 /* shirts, folded in a pile. y is the foot of the pile */
 tw_folds=(x,y,w,cs)=>tw_shade(x,y-2,w*.55)+cs.map((c,i)=>`<path d="M${x-w/2+6} ${y-i*w*.24-3}q${-w*.09} ${-w*.12} 0 ${-w*.24}h${w-12}q${w*.07} ${w*.12} 0 ${w*.24}z" fill="${c}" ${TW_INK}/><path d="M${x-w/2+10} ${y-i*w*.24-w*.12}h${w*.66}" stroke="#3a2417" stroke-width="2" opacity=".4"/>`).join(''),
 tw_basket=(x,y,s,inside='')=>`<g transform="translate(${x} ${y}) scale(${s})">${tw_shade(0,-2,86)}${inside}<path d="M-88 -76h176l-20 76h-136z" fill="#c9a66b" ${TW_INK}/><path d="M-84 -52h168M-78 -28h156M-52 -76l8 76M-16 -76l4 76M22 -76l-2 76M56 -76l-8 76" fill="none" stroke="#8a5c34" stroke-width="3"/><path d="M-94 -84h188v14h-188z" fill="#b98f52" ${TW_INK}/></g>`,
 tw_heap=(cs)=>cs.map((c,i)=>`<path d="M${-74+i*34} -78q${6+i*3} -58 44 -52q40 6 32 52z" fill="${c}" ${TW_INK}/>`).join(''),
 /* a washing machine, 200 wide and 230 high, its foot at y. spin: it is running. inside: what shows through its door */
 tw_washer=(x,y,spin,cs)=>`<g transform="translate(${x} ${y})">${tw_shade(0,-2,112)}<rect x="-104" y="-236" width="208" height="232" rx="12" fill="#eef1f2" ${TW_INK}/><path d="M-104 -190h208" ${TW_INK}/><rect x="-88" y="-224" width="66" height="22" rx="4" fill="#cfd6da" stroke="#3a2417" stroke-width="2.500"/><circle cx="66" cy="-213" r="13" fill="#cfd6da" stroke="#3a2417" stroke-width="3"/><circle cx="24" cy="-213" r="6" fill="${spin?'#5fae6a':'#b9c0c4'}" stroke="#3a2417" stroke-width="2"/><circle cy="-98" r="76" fill="#b9c0c4" ${TW_INK}/><circle cy="-98" r="56" fill="${spin?'#a9d3e6':'#7d8a92'}" ${TW_INK}/>${cs?`<g><path d="M-44 -76q20 -44 46 -18q26 -20 42 12q-12 30 -44 30q-34 0 -44 -24z" fill="${cs[0]}" stroke="#3a2417" stroke-width="3"/><path d="M-20 -62q14 -24 38 -10q4 18 -18 22z" fill="${cs[1]}" stroke="#3a2417" stroke-width="3"/>${spin?'<animateTransform attributeName="transform" type="rotate" from="0 0 -98" to="360 0 -98" dur="1.4s" repeatCount="indefinite"/>':''}</g>`:''}<path d="M-38 -128q14 -22 40 -22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></g>`,
 tw_bag=(x,y,s,full)=>`<g transform="translate(${x} ${y}) scale(${s})">${tw_shade(0,-2,62)}${full?'<path d="M-34 -104q-4 -56 10 -62q16 8 6 62z" fill="#7ba05b" '+TW_INK+'/><path d="M4 -106v-44h30v44z" fill="#e6c35a" '+TW_INK+'/><circle cx="-4" cy="-112" r="18" fill="#c8553d" '+TW_INK+'/>':''}<path d="M-56 -110h112l-9 110h-94z" fill="#b98552" ${TW_INK}/><path d="M-26 -110q0 -${full?34:52} 26 -${full?34:52}t26 ${full?34:52}" fill="none" stroke="#6b452a" stroke-width="8"/></g>`,
 /* the book I daven from, open. rows: [Hebrew, English] on its right page and then its left; y is the top of the book, 760 wide */
 tw_siddur=(y,x=20,w=760)=>`<g id="tw_book"/><ellipse cx="${x+w/2}" cy="${y+w*.585}" rx="${w*.5}" ry="16" fill="#3a2417" opacity=".28"/>`+pic('sid_open',x,y,w,w*427/720),
 /* the Temple, small, in front of me or behind the wall: 200 wide and 190 high, its foot at y */
 tw_temple=(x,y,s=1,dark)=>`<g transform="translate(${x} ${y}) scale(${s})" ${TW_INK}><path d="M-100 0v-150h200v150z" fill="${dark?'#8b8378':'#fbf3dc'}"/><path d="M-112 -150v-22h224v22z" fill="${dark?'#7a6a45':'#e2b04a'}"/><path d="M-55 -172v-18h110v18z" fill="${dark?'#8b8378':'#fbf3dc'}"/><path d="M-25 0v-105h50v105z" fill="#6a4a34"/><path d="M-78 0v-128M-48 0v-128M48 0v-128M78 0v-128" fill="none" stroke="${dark?'#7a6a45':'#e2b04a'}" stroke-width="10"/></g>`;
/* drag a thing on the picture. It stays where I let go only if drop(point) says so. A tap without moving is left to the click */
const tw_drag=(e,drop)=>{const sv=$('#shul svg'),pt=v=>new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());let s0,held=0,moved=0;
 e.style.cursor='grab';e.style.touchAction='none';
 e.onpointerdown=v=>{held=1;moved=0;s0=pt(v);try{e.setPointerCapture(v.pointerId)}catch(x){}v.preventDefault()};
 e.onpointermove=v=>{if(!held)return;const p=pt(v),x=p.x-s0.x,y=p.y-s0.y;if(Math.hypot(x,y)>8)moved=1;if(moved)e.setAttribute('transform',`translate(${x} ${y})`)};
 e.onpointerup=e.onpointercancel=v=>{if(!held)return;held=0;if(moved&&!(v.type==='pointerup'&&drop(pt(v))))e.removeAttribute('transform')};
 return()=>moved};
THUMB.weeks=()=>`<svg viewBox="0 0 800 660" preserveAspectRatio="xMidYMid slice"><rect x="-200" y="-200" width="1200" height="1100" fill="#e8b878"/>${tw_wallS(1)}<rect x="-200" y="580" width="1200" height="300" fill="#8d6a4a"/></svg>`;

/* a scene for my hands, after the lights have gone down and come up again. t: the time it is then. Gives back what byHand() gives */
async function tw_scene(gone,t,o){const pause=ms=>wait(rewinding()?0:ms);$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await pause(600);if(gone())return;if(t!=null)S.t=t;
 const p=byHand(o);$('#clk').textContent=clock();$('#fade').style.opacity=0;return p}

function threeWeeks(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Noa':'Ezra',face=W?['N','#8c5a7a','noa']:['E','#3f6f5a','ezra'],top=W?'top':'shirt',o={},L=TW_INK,HUSH='<g id="hush"/>';let q;
 const scene=(t,a)=>tw_scene(gone,t,a),
  pause=ms=>wait(rewinding()?0:ms),
  no=(ui,c,s='')=>{helped('weeks');ui.say(c,s,1);return false},
  next=(t,fn)=>fastNext(gone,t,fn),
  room=fastRoom,person=fastPerson,
  /* me in that room, as tall as the ruler says (sizes.js). z: how much bigger than the room's own measures the painting is drawn */
  me=(room,x,y=744,k=S.who+'_stand',z=1)=>person(k,x,y,z*tallAt(room,k,x/z,y/z,1)),
  /* a thing: where its foot is, how wide and high my finger's place is, and its picture */
  thing=(k,x,foot,w,h,art,name,tap,more)=>({k,x:x-w/2,y:foot-h,w,h,art,name,tap,...more}),
  JH=tallAt('bed',S.who+'_stand',330,770,1)/440,/* how big I am beside what was drawn for me at 440 */
  TOPS=W?['#d8a9a0','#9ab8d8','#c9d3a9']:['#f4f0e6','#9ab8d8','#d9c9a8'],
  /* my phone rings on the table in my living room, and I pick it up */
  rings=async(t,hush='')=>{const a={W:1200,H:800,box:[270,230,560,560],bg:'#3a2417',back:()=>hush+tw_deep('living',1200,800,60)+me('living',420,760),
    things:()=>[thing('phone',600,510,150,120,`<g transform="translate(600 462)">${tw_shade(2,26,40)}<g>${pic('phone',-27,-20,54,40)}<animateTransform attributeName="transform" type="rotate" values="-4;4;-4;4;0;0;0" dur="1.1s" repeatCount="indefinite"/></g><path d="M-62 -34q-16 22 -4 44M62 -40q18 22 8 48" fill="none" stroke="#ffc75e" stroke-width="6" stroke-linecap="round"/></g>`,'My phone, ringing',ui=>{A.tick();ui.done(1)})]};A.buzz();await(t!=null?scene(t,a):byHand(a));if(gone())return;const e=$('#shul svg'),c=e.style.cssText;shulFit=()=>{e.style.cssText=c};$$('#shul .tp').forEach(e=>e.removeAttribute('tabindex'))},

  /* ---- the music on my phone (8:4). late: it's the Nine Days. Asked once before Rosh Chodesh Av and once after. Each record plays a little of itself, and then I turn it down ---- */
  COVER={none:'<rect width="120" height="84" fill="#cdd3da"/><path d="M48 54V26l30 -6v28" fill="none" stroke="#5a6470" stroke-width="5"/><ellipse cx="41" cy="55" rx="9" ry="7" fill="#5a6470"/><ellipse cx="71" cy="49" rx="9" ry="7" fill="#5a6470"/><path d="M28 72L94 12" stroke="#8a1f33" stroke-width="6" stroke-linecap="round"/>',
   sad:'<rect width="120" height="84" fill="#4a5f86"/><circle cx="92" cy="20" r="11" fill="#dfe6f2"/><path d="M0 62q30 -18 60 -4t60 -6v32H0z" fill="#2c3d60"/><path d="M34 62q-4 -30 16 -36q16 8 8 36z" fill="#c98a45" stroke="#2a1c22" stroke-width="3"/><path d="M50 26V8M46 30v28M52 30v28" stroke="#2a1c22" stroke-width="2.500"/>',
   classical:'<rect width="120" height="84" fill="#7d3f3a"/><path d="M22 66V34q22 -16 44 4q20 12 34 0v28z" fill="#1d1a1c" stroke="#f0dfb8" stroke-width="2.500"/><path d="M22 66h78v8H22z" fill="#fff8e6" stroke="#1d1a1c" stroke-width="2"/><path d="M32 66v6M42 66v6M52 66v6M62 66v6M72 66v6M82 66v6M92 66v6" stroke="#1d1a1c" stroke-width="2"/>',
   dance:'<rect width="120" height="84" fill="#e0913c"/><circle cx="60" cy="36" r="22" fill="#f6e3b0" stroke="#2a1c22" stroke-width="3"/><path d="M38 36h44M60 14v44M44 21q16 10 32 0M44 51q16 -10 32 0" fill="none" stroke="#2a1c22" stroke-width="2"/><path d="M14 74l12 -20M106 74l-12 -20M10 22l10 8M110 22l-10 8" stroke="#fff3cf" stroke-width="5" stroke-linecap="round"/>'},
  TUNE={none:()=>{},sad:v=>[294,277,247,220].forEach((f,i)=>A.tone(f,.9,.1*v,i*.55,'triangle')),classical:v=>[262,330,392,523,392,330].forEach((f,i)=>A.tone(f,.5,.09*v,i*.24,'triangle')),dance:v=>[392,392,494,587,494,587,784].forEach((f,i)=>A.tone(f,.16,.09*v,i*.17,'square'))},
  music=async late=>{const fine=late?['none','sad']:['none','sad','classical'],tried=new Set(),
    WHY=late?{classical:'Most classical music waits from Rosh Chodesh Av.',dance:'Dance music has waited since the Three Weeks began.'}:{dance:'Dance music is joyful, like wedding music. It waits from the start of the Three Weeks.'},
    FINE={none:'With no music, there’s nothing that has to wait.',sad:late?'Sad songs are allowed even in the Nine Days.':'Sad songs are allowed all through the Three Weeks.',classical:'Most classical music is allowed until Rosh Chodesh Av.'},
    NAME={none:'No music',sad:'Sad music',classical:'Classical',dance:'Dance music'},
    player=(line,bad,on1,vol)=>{cap('');panel(`<div class="dev"><div class="pscr" style="height:min(520px,calc(100vh - 176px))">${bar(1)}<div class="app"><div class="phd"><b>Music</b></div><p id="mw" role="status" style="margin:0;padding:6px 14px;min-height:3.1em;font-size:14px;line-height:1.3;color:${bad?'#8a1f33':'#1d2140'}">${line}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:2px 12px">${Object.keys(NAME).map(k=>`<button data-m="${k}" aria-label="${NAME[k]}" style="padding:0;border-radius:12px;overflow:hidden;background:#fff;color:#1d2140;box-shadow:0 2px 6px #0003${on1===k?';outline:4px solid #5fae6a':''}${tried.has(k)||on1&&on1!==k?';opacity:.35':''}"${tried.has(k)||on1?' disabled':''}><svg viewBox="0 0 120 84" style="display:block;width:100%;height:min(84px,10.5vh)" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${COVER[k]}</svg><small style="display:block;padding:4px;font-size:13px;font-weight:600">${NAME[k]}</small></button>`).join('')}</div>${on1?(on1==='none'?'':`<label style="display:block;padding:8px 16px 0;font-size:13px">How loud<input type="range" id="mv" min="0" max="100" value="${vol}" aria-label="How loud the music is" style="width:100%;height:40px"></label>`)+'<div class="rs"><button data-m="x">Put my phone down</button></div>':`<button class="ln" data-m="rav" style="padding:4px 14px;min-height:44px;margin-top:6px">${avDot(['R','#3a4a7a','rabbi']).replace('class="av" style="','class="av" style="width:30px;height:30px;')}<b>Ask my Rabbi</b></button>`}</div></div></div>`,0);document.body.className='pan sh';shulFit&&shulFit()};
   let line='What shall I put on?',bad=0,q;
   for(;;){q=await kept(()=>new Promise(f=>{player(line,bad);on('[data-m]',b=>{A.tick();f(b.dataset.m)})}));if(gone())return;
    if(q==='rav'){$('#panel').classList.add('tall');await chatWith('My Rabbi',['R','#3a4a7a','rabbi'],'',[{th:'What do I write?',o:[['Which music may I listen to now?','Rabbi Melamed’s Peninei Halacha says joyful songs, like wedding and dance music, wait from the start of the Three Weeks. Other songs and most classical music wait from Rosh Chodesh Av, and sad songs are allowed even in the Nine Days. Whatever you play, keep it quiet.']]}],'Back to my music');$('#panel').classList.remove('tall');if(gone())return;line='What shall I put on?';bad=0;continue}
    TUNE[q](1);if(fine.includes(q))break;A.no();helped('weeks');line=WHY[q];bad=1;tried.add(q)}
   /* it starts as loud as last time, and I turn it down */
   await kept(()=>new Promise(f=>{let v=85;const show=(l,b)=>{player(l,b,q,v);const e=$('#mv');if(e){e.oninput=()=>v=+e.value;e.onchange=()=>{v=+e.value;TUNE[q](v/85)}}on('[data-m=x]',()=>{if(q!=='none'&&v>40){A.no();helped('weeks');return show('That’s loud. Even music that’s allowed is kept low in these weeks.',1)}A.tick();$('#panel').innerHTML='';f(1)})};show(FINE[q]+(q==='none'?'':' I turn it down.'),0)}))};

 /* ================= 1. The night before 17 Tammuz: the Three Weeks begin now (8:1, note 1); water and food before dawn (7:4).
    My clock, my lamp, the water and the rusks are on the table beside my bed. Each tap moves the alarm a quarter of an hour ================= */
 S.L=S.Ls=1;NO=0;
 const LEAF=`<g transform="rotate(-1 590 250)"><rect x="452" y="118" width="276" height="250" rx="6" fill="#fbf4e2" ${L}/><path d="M452 118h276v58h-276z" fill="#8a3f4a" ${L}/>${tw_words(590,159,'17 Tammuz',36,'#fff6e2')}${tw_words(590,222,'A fast day',32)}${tw_words(590,272,'from 06:28',32)}${tw_words(590,318,'until the stars',32)}</g>`,
  CLOCK=[400,690,128],
  bedside=(t,c={})=>`<g id="tw_bedside"/>${TW_GLOW}<rect x="-900" y="-900" width="2600" height="1500" fill="#e9dcc2"/>${tw_window(90,110,250,300,c.day?'':'_n')}${LEAF}${tw_table(520,1100,-150)}`,
  dark=c=>c.day?'':`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#101848" opacity="${c.lit?.3:.58}" pointer-events="none"/>`,
  drink=(x,y,st)=>st===0?'':tw_glass(x,y,76,st===1),
  plate=(x,y,st)=>st===0?'':tw_foot(st===1?'ru0':'ru2',x,y,204);
 {const st={t:TW_USUAL,gl:0,ru:0};
  q=await scene(1290,{W:800,H:800,bg:'#e9dcc2',say:'Tonight the Three Weeks begin, and tomorrow is a fast.',sub:'If I want to eat before daybreak, I decide it tonight and set my alarm.',
   back:()=>bedside(st.t,{lit:1})+dark({lit:1})+tw_lamp(655,640,1)+tw_clock(...CLOCK,st.t)+tw_words(400,758,tw_hour(st.t),44,'#fff6e2'),
   things:()=>[thing('early',345,690,106,240,`<path d="M296 592q-34 -16 -28 24" fill="none" stroke="#ffc75e" stroke-width="9" stroke-linecap="round"/><path d="M252 604l16 26l22 -18z" fill="#ffc75e"/>`,'The alarm clock, a quarter of an hour earlier',ui=>{if(st.t>300){st.t-=15;A.tick();ui.say('');ui.draw()}}),
    thing('late',455,690,106,240,`<path d="M504 592q34 -16 28 24" fill="none" stroke="#ffc75e" stroke-width="9" stroke-linecap="round"/><path d="M548 604l-16 26l-22 -18z" fill="#ffc75e"/>`,'The alarm clock, a quarter of an hour later',ui=>{if(st.t<480){st.t+=15;A.tick();ui.say('');ui.draw()}}),
    thing('rusks',120,690,120,160,tw_shade(120,688,54)+tw_foot('rjar',120,690,108),'The jar of rusks',ui=>{if(!st.ru){st.ru=1;A.noise(900,.13,.16,0,.8)}ui.say('');ui.draw()},{dot:st.ru?0:1}),
    thing('jug',655,790,140,150,tw_shade(648,786,52)+tw_piece('jug',[150,9,198,214],655,790,136),'The jug of water',ui=>{if(!st.gl){st.gl=1;A.water()}ui.say('');ui.draw()},{dot:st.gl?0:1}),
    thing('lamp',655,610,130,210,'','My lamp. I switch it off and go to sleep',ui=>{const early=st.t!==TW_USUAL;
     if(st.t>=TW_DAWN&&early)return no(ui,`${tw_hour(st.t)} is too late. The fast begins at 06:28, so I’d have no time to eat.`);
     if(!early&&(st.gl||st.ru))return no(ui,`My alarm is set for ${tw_hour(st.t)}, and the fast begins at 06:28. I set it earlier, or I’d have no time to eat.`);
     if(early&&!st.gl&&!st.ru)return ui.say('I’ll be up before daybreak. I put water and a rusk by my bed.');
     ui.done(early?`${st.t},${st.gl},${st.ru}`:'sleep')})],
   front:()=>plate(232,770,st.ru)+drink(520,780,st.gl)});if(gone())return}
 A.tick();o.stip=q!=='sleep';const[al,gl,ru]=q.split(',').map(Number);
 /* what I decided comes back (7:4) */
 if(o.stip){const st={gl,ru,off:0};let t0=al,bz=setInterval(()=>{if(gone()||st.off)return clearInterval(bz);A.buzz()},1600);
  for(let first=1;;first=0){if(first)A.buzz();
   const a={W:800,H:800,bg:'#e9dcc2',say:first?'':`The fast begins at 06:28.`,sub:first?'':'I decided last night that I’d eat, so until then I may.',
    back:()=>bedside(t0)+dark({lit:st.off})+tw_lamp(655,640,st.off)+(st.off?tw_clock(...CLOCK,t0):'')+tw_words(400,758,tw_hour(t0),44,'#fff6e2'),
    things:()=>!st.off?[thing('clock',400,690,220,320,tw_clock(...CLOCK,t0,1),'The alarm clock, ringing',ui=>{st.off=1;clearInterval(bz);A.tick();ui.say('The fast begins at 06:28.','I decided last night that I’d eat, so until then I may.');ui.draw()})]
     :[st.ru===1&&thing('rusk',232,780,150,130,plate(232,770,1),'The rusk',ui=>ui.done('rusk')),st.gl===1&&thing('water',520,790,110,130,drink(520,780,1),'The glass of water',ui=>ui.done('water')),thing('lamp',655,610,130,210,'','My lamp. I lie down again',ui=>ui.done('lamp'))],
    front:()=>(st.ru===2||!st.off?plate(232,770,st.ru):'')+(st.gl===2||!st.off?drink(520,780,st.gl):'')};
   q=first?await scene(al,a):await byHand(a);if(gone())return;
   if(q==='lamp')break;cap('');await sayIt(q==='rusk'?'mezonot':'shehakol');if(gone())return;if(q==='rusk'){st.ru=2;A.noise(900,.13,.16,0,.8);o.ate=1}else{st.gl=2;A.glug();o.drank=1}t0=Math.min(t0+5,TW_DAWN-1);S.t=t0;
   if(st.ru!==1&&st.gl!==1)break}
  if(o.ate){cap('');await sayIt('hamichyah');if(gone())return}if(o.drank){cap('');await sayIt('nefashot');if(gone())return}A.tick()}
 else{let bz=setInterval(()=>{if(gone()||o.up)return clearInterval(bz);A.buzz()},1600);
  await scene(TW_USUAL,{W:800,H:800,bg:'#e9dcc2',say:'The fast began at 06:28, while I was asleep.',sub:'To eat before it I had to decide last night. If I’d woken thirsty in the dark, I could still have had water.',
   back:()=>bedside(0,{day:1})+tw_lamp(655,640,0)+tw_shade(120,688,54)+tw_foot('rjar',120,690,108)+tw_shade(648,786,52)+tw_piece('jug',[150,9,198,214],655,790,136),
   things:()=>[thing('clock',400,690,220,320,tw_clock(...CLOCK,TW_USUAL,1),'The alarm clock, ringing',ui=>{o.up=1;A.tick();ui.done(1)})]});if(gone())return}

 /* ================= 2. 17 Tammuz: what happened on it (6:3). I look at each of the five, and the picture shows it ================= */
 {const seen=new Set(),WHAT={tab:'The Tablets were broken.',lamb:'The daily offering in the Temple stopped.',idol:'An idol was put in the Temple.',scroll:'A Torah scroll was burnt.',wall:'The city wall was broken through. The fast was set for this.'},
   has=k=>seen.has(k),look=k=>ui=>{if(has(k))return ui.say(WHAT[k]);seen.add(k);if(k==='wall'){A.noise(200,.6,.3,0,.7);A.noise(420,.4,.16,.2,.8)}else if(k==='tab')A.noise(900,.2,.2,0,.9);else if(k==='scroll')A.noise(700,.7,.12,0,.5);else A.tone(165,1,.09,0,'triangle');ui.say(WHAT[k]);ui.draw()};
  await scene(510,{W:800,H:1192,box:[0,420,800,772],bg:'#e9b98e',say:'The 17th of Tammuz. Five hard things happened on this day, long ago.',
   back:()=>`<clipPath id="twb"><rect x="380" y="200" width="420" height="308"/></clipPath>${tw_deep('tw_wall'+(has('wall')?'1':''),800,1192)}<g clip-path="url(#twb)">${tw_temple(660,512,.82,has('idol'))}</g>`,
   things:()=>[
    thing('wall',400,760,200,220,'','The wall of Jerusalem',look('wall')),
    thing('idol',660,505,190,170,'','The Temple, behind the wall',look('idol')),
    thing('tab',130,1130,190,190,`${tw_shade(130,1126,84)}<g ${L}>${[60,134].map(x=>`<path d="M${x} 1126v-98a33 32 0 0 1 66 0v98z" fill="#c4beb4"/>`).join('')}${has('tab')?'<path d="M66 1052l26 22l-14 20l22 30M196 1044l-24 24l16 18l-20 38" fill="none" stroke-width="7"/><path d="M52 1130l26 -18l20 20zM170 1134l24 -20l22 18z" fill="#aaa49a"/>':'<path d="M76 1030h34M76 1052h34M76 1074h34M150 1030h34M150 1052h34M150 1074h34" stroke-width="3" opacity=".5"/>'}</g>`,'The Tablets',look('tab')),
    thing('lamb',400,1130,200,200,`${tw_shade(400,1126,92)}<g ${L}><path d="M318 1126v-84h164v84z" fill="#cdb083"/><path d="M304 1042h192v-22H304z" fill="#dcc39a"/><path d="M318 1020v-16h20v16M462 1020v-16h20v16" fill="#dcc39a"/></g>${has('lamb')?'<path d="M360 1016q40 -16 80 0z" fill="#8b8378" '+L+'/>':`${pic('flame',372,938,56,92)}<path d="M400 936q-22 -24 0 -46t-2 -44" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".6"/>`}`,'The altar',look('lamb')),
    thing('scroll',660,1130,200,190,`${tw_shade(660,1126,92)}<g ${L}><path d="M600 966v160M720 966v160" stroke-width="12"/><path d="M584 986h34v120h-34zM702 986h34v120h-34z" fill="#e7c98f"/><path d="M618 990q42 14 84 0v112q-42 14 -84 0z" fill="${has('scroll')?'#a8845a':'#fbf0d2'}"/><path d="M632 1014h56M632 1036h56M632 1058h56M632 1080h40" stroke-width="3" opacity=".5"/></g>${has('scroll')?pic('flame',626,930,70,130)+pic('flame',676,970,44,90):''}`,'A Torah scroll',look('scroll'))],
   bar:()=>seen.size===5?['Start my day',ui=>ui.done(1)]:null});if(gone())return}

 /* ================= 3. What waits today, and what doesn't (7:2, 7:5). On the basin and the shelf, whatever I like ================= */
 {const st={wash:0,soap:0,shoes:0};
  await scene(540,{W:800,H:1200,box:[120,350,660,700],bg:'#e9dcc8',say:'I get ready for the day.',sub:'Someone who is ill doesn’t fast. Nor does a woman who is pregnant or nursing.',
   back:()=>tw_deep('bath',800,1200)+(st.wash?'<path d="M400 600q4 30 0 44" stroke="#8fc6e0" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="400" cy="640" rx="44" ry="9" fill="#b9dff0"/>':'')+me('bath',620,1010,st.shoes?undefined:S.who+'_pstand',1.5),
   things:()=>[thing('basin',402,690,130,120,'','The basin and its taps',ui=>{st.wash=1;A.water();ui.say('I may wash my face and hands.');ui.draw()}),
    thing('soap',712,545,110,110,'','The soap on the shelf',ui=>{st.soap=1;A.cloth();ui.say('Soap too.')}),
    thing('drink',300,686,84,110,tw_glass(300,684,40,1),'A glass of water',ui=>no(ui,'That’s drinking. Today I don’t eat or drink until the stars come out.')),
    !st.shoes&&thing('shoes',330,1000,160,150,tw_shade(330,992,70)+tw_foot(W?'o_flats':'o_shoes',330,1000,W?104:124),'My leather shoes',ui=>{st.shoes=1;A.step();ui.say('I get dressed, and wear my leather shoes. They wait only on Tisha B’Av and Yom Kippur.');ui.draw()})],
   bar:()=>st.wash&&st.shoes?['Start my day',ui=>ui.done(1)]:null});if(gone())return}

 /* ================= 4. Mincha: Aneinu (7:10). I put the slip into the siddur at its place ================= */
 {const ROWS={shema:[[420,262,316,196],'שְׁמַע קוֹלֵנוּ','Hear our voice'],retzei:[[420,458,316,160],'רְצֵה','Accept our prayer'],modim:[[64,262,316,196],'מוֹדִים','We thank You'],sim:[[64,458,316,160],'שִׂים שָׁלוֹם','Give us peace']};let put1=0;
  const LESS={retzei:'Here we ask Hashem to accept our davening, and to come back to Zion.',modim:'Modim is for thanks.',sim:'Here we ask for peace.'};
  await scene(1035,{W:800,H:860,box:[20,210,760,640],bg:'#7a5533',say:'Mincha in shul. On a fast day I add Aneinu to my Amidah.',sub:'It goes into the bracha that asks Hashem to hear us.',
   back:()=>`<g opacity=".9">${pic('shul3',-112,-560,1024,1536)}</g><rect x="-900" y="-900" width="2600" height="3000" fill="#2b1a10" opacity=".45"/><path d="M-900 640h2600v1200h-2600z" fill="#8a5c34" ${L}/>${tw_front(880)}${tw_siddur(200)}${Object.entries(ROWS).map(([,[[x,y,w,h],he,en]])=>`<text x="${x+w/2}" y="${y+h/2-4}" text-anchor="middle" font-size="44" fill="#2a1c22" direction="rtl" font-family="Frank Ruhl Libre,serif">${he}</text>${tw_words(x+w/2,y+h/2+38,en,25,'#6a5540',500)}`).join('')}${put1?`<g transform="rotate(-2 578 440)"><rect x="438" y="410" width="280" height="62" rx="5" fill="#ffeeb0" ${L}/><text x="578" y="453" text-anchor="middle" font-size="38" fill="#2a1c22" direction="rtl" font-family="Frank Ruhl Libre,serif">עֲנֵנוּ</text></g>`:''}`,
   things:()=>put1?[]:[thing('slip',400,812,320,120,`${tw_shade(400,808,150)}<rect x="250" y="704" width="300" height="100" rx="6" fill="#ffeeb0" ${L}/><text x="400" y="752" text-anchor="middle" font-size="42" fill="#2a1c22" direction="rtl" font-family="Frank Ruhl Libre,serif">עֲנֵנוּ</text>${tw_words(400,788,'Aneinu: answer us',25,'#6a5540',500)}`,'Aneinu, on a slip of paper')],
   places:()=>Object.fromEntries(Object.entries(ROWS).map(([k,[r,,en]])=>[k,[...r,en]])),
   drop:(k,p,ui)=>{if(p!=='shema')return no(ui,LESS[p],'I look for the bracha that asks to be heard.');put1=1;A.page();A.good(3);ui.say('In Shema Koleinu. Ashkenazim say it in their own Amidah only at Mincha.');return true},
   bar:()=>put1?['Daven Mincha',ui=>ui.done(1)]:null});if(gone())return}

 /* ================= 5. The stars, and then my glass (7:3) ================= */
 {let out=0,got=0,late=0;const P=[[150,300,104],[575,240,100],[390,410,90]],star=(i,k)=>`<image href="${IMG['star'+i]}" x="${P[i][0]-P[i][2]*k/2}" y="${P[i][1]-P[i][2]*k/2}" width="${P[i][2]*k}" height="${P[i][2]*k}"/>`;
  await scene(1090,{W:760,H:1040,box:[0,130,760,910],bg:'#274f86',say:'The sun has set.',sub:'The fast lasts until three stars are out.',
   start:ui=>{const more=()=>{if(gone()||out>2)return;if(out===got){out++;ui.draw()}setTimeout(more,1300)};setTimeout(more,2200)},
   back:()=>`${pic('sky3',0,0,760,964)}<path d="M-900 940h2600v900h-2600z" fill="#a9743f" ${L}/><path d="M-900 940h2600v22h-2600z" fill="#c99a63"/>${tw_front(1075)}${[...Array(got)].map((_,i)=>star(i,1)).join('')}`,
   things:()=>[out>got&&thing('star',P[got][0],P[got][1]+62,124,124,`<g>${star(got,.75)}<animate attributeName="opacity" values="0;.75" dur="1.2s"/></g>`,'A star',ui=>{A.tone(880+got*110,.6,.05);got++;S.t=1090+got*9;$('#clk').textContent=clock();ui.say(['','One.','Two.','Three stars. The fast is over.'][got]);ui.draw()},{dot:0}),
    thing('glass',540,1014,150,170,tw_glass(540,1010,112,1),'My glass of water',ui=>got<3?no(ui,'Not yet. The fast lasts until three stars are out.'):ui.done(1))],
   front:()=>tw_shade(270,1008,96)+tw_foot('br0',270,1012,190)});if(gone())return;
  {const css=$('#shul svg').style.cssText;cap('');await sayIt('shehakol');if(gone())return;A.glug();
  easel(760,1040,380,`<rect x="-900" y="-900" width="2600" height="2800" fill="#274f86"/>${pic('sky3',0,0,760,964)}<path d="M-900 940h2600v900h-2600z" fill="#a9743f" ${L}/>${tw_front(1075)}${[0,1,2].map(i=>star(i,1)).join('')}${tw_glass(540,1010,112,0)}${tw_shade(270,1008,96)}${tw_foot('br0',270,1012,190)}`);shulFit=()=>{$('#shul svg').style.cssText=css};shulFit();cap('Cold water first, and then supper.');await pause(2300);if(gone())return}}

 /* ================= 6. A wedding in another community (8:3): theirs marry until the end of Tammuz, and I may go and dance. And a concert (8:2, 8:5) ================= */
 await rings(780);if(gone())return;
 cap('');await chatWith(pal,face,'My cousin’s wedding is next Thursday, before Rosh Chodesh Av. Her family is Sephardi, and they marry until the end of Tammuz. Will you come?',[{th:'What do I write?',o:[
  ['I can’t. It’s the Three Weeks.','','Our custom is not to marry in these weeks. Theirs allows it until the end of Tammuz, and I may go to their wedding.'],
  ['I’ll come, but I won’t dance.','','I may dance too. The joy at a wedding is the joy of a mitzvah.'],
  ['I’d love to come.','Wonderful. And I’ve got a spare ticket for the concert on Sunday. A live band! Are you in?']]},
  {th:'What do I write?',o:[
  ['I’m in! What time?','','Concerts and dancing wait until after Tisha B’Av.'],
  ['Is it sad music? Then yes.','','A concert is a festive night out, even when the music is sad. It waits.'],
  ['Not in the Three Weeks. Coffee instead?','Of course. I’d forgotten what week it is. Coffee on Sunday.']]}],'Put my phone down');if(gone())return;

 /* ---- my calendar: I move what has to wait (8:2 dancing and classes, 8:3 the wedding, 8:10 and 8:11 haircuts, 8:21 swimming).
    17 Tammuz is a Tuesday here, so Rosh Chodesh Av is a Monday and Tisha B'Av the Tuesday after ---- */
 {const ICO={wed:'<circle cx="-13" cy="2" r="19" fill="none" stroke="#c79a2b" stroke-width="8"/><circle cx="13" cy="2" r="19" fill="none" stroke="#e2b04a" stroke-width="8"/>',
    hair:'<path d="M-16 -24L10 14M16 -24L-10 14" stroke="#8a929a" stroke-width="7" stroke-linecap="round"/><circle cx="-14" cy="20" r="9" fill="none" stroke="#8a3f4a" stroke-width="6"/><circle cx="14" cy="20" r="9" fill="none" stroke="#8a3f4a" stroke-width="6"/>',
    gym:'<path d="M-22 0h44" stroke="#5a6470" stroke-width="8"/><path d="M-26 -18v36M26 -18v36M-36 -10v20M36 -10v20" stroke="#3b4650" stroke-width="9" stroke-linecap="round"/>',
    dance:'<path d="M-10 16V-20l26 -6v34" fill="none" stroke="#7a3f6a" stroke-width="6"/><ellipse cx="-17" cy="17" rx="10" ry="8" fill="#7a3f6a"/><ellipse cx="9" cy="10" rx="10" ry="8" fill="#7a3f6a"/>',
    swim:'<circle cx="12" cy="-12" r="9" fill="#e8b98a" stroke="#3a2417" stroke-width="3"/><path d="M-30 2l24 -16l18 16" fill="none" stroke="#e8b98a" stroke-width="9" stroke-linecap="round"/><path d="M-36 14q9 -9 18 0t18 0t18 0t18 0M-36 27q9 -9 18 0t18 0t18 0t18 0" fill="none" stroke="#3f7fc4" stroke-width="5"/>'},
   CARDS={hair:['Haircut',0,4],gym:['Exercise',1,1],dance:[W?'Dancing':'Music',1,3],wed:['Wedding',1,4],swim:['Swim',2,3]},
   WHY={hair:`Ashkenazim don’t cut their hair from 17 Tammuz until after Tisha B’Av. A ${W?'trim':'tidy'} is a haircut too.`,dance:W?'Dancing, and dance classes, wait until after Tisha B’Av.':'An evening of playing and singing together waits, as concerts do.',swim:'From Rosh Chodesh Av, Ashkenazim don’t swim, even to keep healthy. Someone whose doctor has them swim may.'},
   STAY={gym:'Exercise is for my health. It’s fine until Av, with the music turned down.',wed:'Theirs is before Av, when her family still marries. I may go, and dance.'},moved=[],
   X=c=>46+c*102,Y=r=>122+r*92,day=(r,c)=>{const n=15+r*7+c;return n<30?[n,'T']:[n-29,'A']},
   card=(k,x,y)=>`<g transform="translate(${x+51} ${y+45})"><rect x="-48" y="-43" width="96" height="86" rx="8" fill="#fffdf4" ${L}/><g transform="translate(0 -12) scale(.92)">${ICO[k]}</g><text y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#2a1c22">${CARDS[k][0]}</text></g>`,
   at=k=>{const i=moved.indexOf(k);return i<0?[X(CARDS[k][2]),Y(CARDS[k][1])]:[X(1+i*2),Y(4)]};
  await scene(800,{W:800,H:600,box:[20,20,760,580],bg:'#e4d3b4',say:'I move whatever has to wait until after Tisha B’Av.',sub:'17 Tammuz to 9 Av: no haircuts, concerts or dancing. From 1 Av: no swimming.',
   back:()=>`<rect x="26" y="28" width="748" height="566" rx="10" fill="#fbf4e2" ${L}/><path d="M26 38q0 -10 10 -10h728q10 0 10 10v42h-748z" fill="#8a3f4a" ${L}/>${tw_words(400,67,'Tammuz and Av',36,'#fff6e2')}${['Su','Mo','Tu','We','Th','Fr','Sa'].map((d,c)=>tw_words(X(c)+50,112,d,26,'#6a5540')).join('')}
     ${[0,1,2,3,4].flatMap(r=>[0,1,2,3,4,5,6].map(c=>{const[n]=day(r,c),i=r*7+c,f=i===2||i===23;return`<rect x="${X(c)+1}" y="${Y(r)}" width="100" height="90" rx="6" fill="${i<2?'#efe6d0':f?'#c9786a':i<15?'#f6dcb4':i<23?'#eeb98e':'#dcebc8'}" stroke="#3a241766" stroke-width="2"/><text x="${X(c)+9}" y="${Y(r)+24}" font-size="22" font-weight="700" fill="${f?'#fff':'#5a4630'}">${n}</text>${f?tw_words(X(c)+51,Y(r)+62,'Fast',28,'#fff'):i===15?tw_words(X(c)+51,Y(r)+62,'1 Av',26,'#7a3f2a'):''}`})).join('')}`,
   things:()=>Object.keys(CARDS).map(k=>{const[x,y]=at(k);return{k,x,y,w:102,h:92,art:card(k,x,y),name:CARDS[k][0],dot:0}}),
   places:k=>moved.includes(k)?{back:[X(CARDS[k][2]),Y(CARDS[k][1]),102,92,'Its own day']}:{after:[X(0),Y(4),714,92,'After Tisha B’Av']},
   drop:(k,p,ui)=>{if(p==='back'){moved.splice(moved.indexOf(k),1);ui.say('');return true}if(STAY[k])return no(ui,STAY[k]);moved.push(k);A.page();ui.say(WHY[k]);return true},
   bar:()=>['That’s my calendar',ui=>{const l=Object.keys(WHY).find(k=>!moved.includes(k));if(l)return no(ui,`${CARDS[l][0]} is still there. ${WHY[l]}`);ui.done(1)}]});if(gone())return}

 /* ---- recorded music, before Rosh Chodesh Av (8:4) ---- */
 await next(1140,()=>room('living','_n',me('living',430),600,540,600,480));if(gone())return;await music(0);if(gone())return;

 /* ================= 7. Something new: no Shehecheyanu on a weekday (8:7, 8:8). The fridge is the one from breakfasts.js, with my table in front of it ================= */
 const bare=(night,cloth)=>`<rect x="-2000" y="-2000" width="5000" height="4000" fill="#ecd9b4"/>${pic('fr_open',0,0,848,1264)}${['juice','milk','yog','cheese','salad','pot'].map(k=>{const[w,h,x,y]=META['fr_no_'+k];return pic('fr_no_'+k,x,y,w,h)}).join('')}${night?'<rect x="-2000" y="-2000" width="5000" height="2850" fill="#141a45" opacity=".26" pointer-events="none"/>':''}<path d="M-400 850h1648v70h-1648z" fill="${cloth?'#fffaf0':'#c99a63'}" ${L}/><path d="M-400 870h1648v1900h-1648z" fill="${cloth?'#f6eedd':'#d9ae78'}"/>${cloth?'<path d="M-400 1130q824 60 1648 0" fill="none" stroke="#c9b78e" stroke-width="6"/>':'<path d="M-400 940h1648M-400 1030h1648M-400 1110h1648" stroke="#b98552" stroke-width="3" fill="none"/>'}${tw_place(224,1290)}${tw_place(624,1290)}`,
  FBOX=[114,290,620,890];
 {let inn=0;await scene(900,{W:848,H:1180,bg:'#ecd9b4',box:FBOX,say:'The first guavas of the winter. I haven’t had one since last year.',
   back:()=>bare()+`<g ${L}><ellipse cx="560" cy="1012" rx="104" ry="52" fill="#f4f0e6"/><ellipse cx="560" cy="1006" rx="72" ry="34" fill="#fffdf6"/></g><path d="M696 940v66" stroke="#8a5c34" stroke-width="14" stroke-linecap="round"/><path d="M696 1002q14 50 -4 86l-8 -4z" fill="#c9ccd4" stroke="#3a2417" stroke-width="3"/>`,
   things:()=>[{k:'guavas',x:inn?420:150,y:inn?556:900,w:inn?200:250,h:inn?120:150,art:inn?tw_foot('tw_guavas',520,674,172):tw_shade(275,1040,110)+tw_foot('tw_guavas',275,1046,206),name:'The plate of guavas',dot:inn?0:1}],
   places:()=>inn?{}:{eat:[440,930,280,210,'My own plate'],fridge:[200,300,440,520,'The fridge']},
   drop:(k,p,ui)=>{if(p==='eat')return no(ui,'A new fruit brings Shehecheyanu, and in the Three Weeks we don’t say it on a weekday. On Shabbat I may.');inn=1;A.good(3);ui.say('They’ll keep until Shabbat.','If they would spoil before then, I’d eat one now and say Shehecheyanu.');return true},
   bar:()=>inn?['Out to the shops',ui=>ui.done(1)]:null});if(gone())return}

 /* ---- the shop: new clothes (8:7). I may buy until Av begins, and wear it only when Shehecheyanu may be said ---- */
 {const got=new Set(),ON={jersey:[170,690],socks:[330,690]};
  q=await scene(960,{W:800,H:860,box:[0,60,800,1000],bg:'#f1e4c8',say:'It’s cold, and I need something warm.',
   back:()=>`<path d="M-900 680h2600v900h-2600z" fill="#d9b98a"/>${pic('tw_rail0',16,166,588,588*476/520)}${person(S.who+'_stand',700,724,594)}<path d="M-900 780h2600v900h-2600z" fill="#a9743f" ${L}/><path d="M-900 730h2600v56h-2600z" fill="#c99a63" ${L}/>${tw_front(790,1)}`,
   things:()=>[{k:'jersey',...(got.has('jersey')?{x:60,y:640,w:200,h:140}:{x:96,y:180,w:210,h:300}),art:got.has('jersey')?tw_folds(160,780,150,['#3f6a45']):pic('tw_jersey',112,184,180,293),name:'A warm jersey',dot:got.has('jersey')?0:1},
    {k:'socks',...(got.has('socks')?{x:270,y:620,w:130,h:160}:{x:392,y:180,w:140,h:170}),art:got.has('socks')?pic('tw_socks',278,634,114,145):pic('tw_socks',404,190,114,145),name:'Warm socks',dot:got.has('socks')?0:1},
    thing('till',500,780,160,160,`<g transform="translate(10 86)">${tw_shade(490,690,70)}<g ${L}><path d="M428 690v-62h124v62z" fill="#5a6470"/><path d="M440 628l12 -44h76l12 44z" fill="#8a929a"/><rect x="462" y="592" width="56" height="24" fill="#cfe8d3"/><path d="M446 660h88" /></g></g>`,'The till',ui=>{if(!got.size)return ui.say('Nothing is on the counter yet.');A.tone(1320,.25,.08);ui.done([...got].join(','))},{still:1,dot:got.size?1:0})],
   places:k=>got.has(k)?{rail:[60,120,480,460,'Back on the rail']}:{counter:[40,620,380,190,'The counter'],...(k==='jersey'?{me:[610,90,180,620,'Put it on now']}:{})},
   drop:(k,p,ui)=>{if(p==='me')return no(ui,'The first time I wear it I say Shehecheyanu, and that waits. I may buy it now and keep it.');if(p==='rail'){got.delete(k);ui.say('');return true}got.add(k);A.cloth();ui.say(k==='jersey'?'Until Av begins I may buy a jersey, if I keep it for a day when I may say Shehecheyanu.':'Socks are small, so there’s no Shehecheyanu for them.');return true}});if(gone())return;o.jersey=q.includes('jersey')?1:0}

 /* ================= 8. Daniel, on the Friday before Rosh Chodesh Av: his beard (8:9) ================= */
 if(!W){let st=0;const[w,h]=META.face_m,glass='M210 560v-340a190 190 0 0 1 380 0v340z';
  await scene(960,{W:800,H:800,box:[110,20,580,960],bg:'#a9c9bf',say:'Friday afternoon. Most weeks I trim my beard for Shabbat.',
   back:()=>`<path d="${[...Array(24)].map((_,i)=>`M${-400+i*70} -400v1100`).join('')}${[...Array(18)].map((_,i)=>`M-900 ${-400+i*70}h2600`).join('')}" stroke="#8fb5a9" stroke-width="5"/><defs><clipPath id="twm"><path d="${glass}"/></clipPath></defs><path d="${glass}" fill="#e6efec"/><image href="${IMG.face_m}" clip-path="url(#twm)" x="${400-214*w/h}" y="132" width="${428*w/h}" height="428"/><path d="M250 210q20 -90 90 -130M268 260q12 -40 26 -60" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/><path d="${glass}" fill="none" stroke="#c79a4b" stroke-width="18"/><path d="M-900 660h2600v40h-2600z" fill="#c99a63" ${L}/><path d="M-900 700h2600v700h-2600z" fill="#a9743f" ${L}/>${tw_front(700,1)}`,
   things:()=>[thing('trim',540,672,190,90,`${tw_shade(540,668,78)}<g transform="translate(540 642)" ${L}><path d="M-70 -18h104q14 0 14 18t-14 18h-104q-14 0 -14 -18t14 -18z" fill="#3b4650"/><path d="M48 -18h22v36h-22z" fill="#c9ccd4"/><path d="M54 -18v36M60 -18v36" stroke-width="2"/><circle cx="-22" r="8" fill="#c8553d"/></g>`,'The trimmer'),
    st<2&&{k:'comb',...(st?{x:330,y:390,w:150,h:110}:{x:180,y:590,w:200,h:90}),art:st?`<g transform="translate(404 440)">${combS()}<animateTransform attributeName="transform" type="translate" values="404 400;404 470;404 400;404 470;404 400;404 470" dur="1.7s" fill="freeze"/></g>`:tw_shade(280,668,90)+`<g transform="translate(280 640)">${combS()}</g>`,name:'My comb'}],
   places:()=>({beard:[316,340,180,170,'My beard']}),
   drop:(k,p,ui)=>{if(k==='trim')return no(ui,'Many don’t cut their hair in the Three Weeks, and many treat shaving and trimming the beard the same way. That’s what I do.');
    st=1;ui.busy=1;ui.say('I comb it, and leave it until after Tisha B’Av.','My moustache I may trim if it gets in the way of eating.');[0,.55,1.1].forEach(w=>A.noise(2600,.3,.07,w,.6));ui.wait(1900).then(()=>{if(gone())return;ui.busy=0;st=2;ui.draw()});return true},
   bar:()=>st===2?['Light the candles',ui=>ui.done(1)]:null});if(gone())return}
 function combS(){return`<path d="M-90 -20h180v18h-180z" fill="#7a4a2a" ${L}/><path d="${[...Array(21)].map((_,i)=>`M${-86+i*8.6} -2v24`).join('')}" stroke="#7a4a2a" stroke-width="4"/>`}

 /* ================= 9. The Shabbat before Av: Shehecheyanu may be said (8:8) ================= */
 {const shabT=st=>`<rect x="-900" y="-900" width="2600" height="2600" fill="#39406e"/>${tw_window(70,150,230,260)}<path d="M-900 520h2600v900h-2600z" fill="#fffaf0" ${L}/><path d="M-900 760q1300 60 2600 0" fill="none" stroke="#c9b78e" stroke-width="6"/>${tw_shade(190,596,110)}${tw_foot('sh_candles1',190,604,230)}${tw_place(190,1080)}${tw_place(590,1080)}<circle cx="190" cy="340" r="260" fill="url(#twl)"/>${TW_GLOW}`,
   eat=async st=>byHand({W:800,H:800,box:[40,140,720,880],bg:'#39406e',say:st?'':'Shabbat, and Av hasn’t begun. The guavas come out of the fridge.',back:()=>shabT(),
    things:()=>[thing('guavas',510,720,330,220,tw_shade(510,712,150)+tw_foot('tw_guavas',510,722,330),st?'I eat a piece of guava':'The guavas',ui=>ui.done(1))]});
  await next(1170,()=>easel(800,800,400,shabT()));if(gone())return;await eat(0);if(gone())return;
  cap('');await sayIt('haetz');if(gone())return;cap('');await sayIt('ytSheh');if(gone())return;
  await eat(1);if(gone())return;A.noise(900,.16,.16,0,.8);A.good(3)}
 if(o.jersey){/* the jersey hangs on the cupboard door: on me today, or back into the cupboard until after Tisha B'Av */
  q=await scene(540,{W:800,H:800,box:[150,150,650,640],bg:'#e9dcc2',say:'Shabbat morning. I may wear my new jersey today, or keep it for after Tisha B’Av.',
   back:()=>tw_bed('')+me('bed',330,770,shabMe()),
   things:()=>[{k:'jersey',x:648,y:312,w:150,h:236,art:pic('tw_jersey',646,294,156,254),name:'My new jersey'}],
   places:()=>({me:[240,340,180,430,'Wear it today'],cup:[680,150,120,160,'The cupboard']}),
   drop:(k,p,ui)=>{ui.done(p);return true}});if(gone())return;o.wore=q==='me'?1:0;
  if(o.wore){cap('');await sayIt('ytSheh');if(gone())return;A.cloth();await byHand({W:800,H:800,box:[90,150,710,640],bg:'#e9dcc2',say:'',back:()=>tw_bed('')+me('bed',330,770,shabMe())+tw_piece('tw_jersey',[0,62,185,239],330,Math.round(770-204*JH),(W?112:122)*JH),start:ui=>ui.wait(1800).then(()=>ui.done(1))});if(gone())return}else A.door()}

 /* ================= 10. The afternoon before Rosh Chodesh Av: no laundry or freshly washed clothes from then (8:19); stock up before (8:18).
    The clock on the wall goes round as I do things, and the day ends at 17:45. A load of washing runs by itself for an hour ================= */
 const SUNSET=1065;
 {const st={t:780,wash:0,end:0,shop:0,worn:[],on:-1};
  const DIRTY=W?['#c98a9a','#7a9a8a','#e0c79a']:['#7a8aa8','#a88a6a','#c9c3b4'],
   pass=(ui,m)=>{st.t=Math.min(SUNSET,st.t+m);S.t=st.t;$('#clk').textContent=clock();if(st.wash===1&&st.t>=st.end){st.wash=2;A.tone(1047,.3,.06);A.tone(1047,.3,.06,.45)}},
   /* the hands go round while I'm busy */
   busy=async(ui,m,each)=>{ui.busy=1;for(let i=0;i<m;i+=15){await ui.wait(190);if(gone())return;pass(ui,15);each&&each();ui.draw()}ui.busy=0;if(st.t>=SUNSET){ui.say('The sun has set, and it’s Rosh Chodesh Av.');}ui.draw()},
   sky=()=>{const k=Math.max(0,(st.t-960)/(SUNSET-960));return k<=0?'#bcdff0':k<.5?'#f2cf9a':k<1?'#e89a78':'#4a4f86'};
  q=await scene(780,{W:800,H:680,box:[20,20,760,640],bg:'#efe0c4',say:'Rosh Chodesh Av begins tonight. From then until after Tisha B’Av, no laundry and nothing freshly washed.',sub:`A ${top} I’ve worn for about an hour doesn’t count as freshly washed.`,
   back:()=>`<path d="M-900 560h2600v900h-2600z" fill="#d9b98a" ${L}/><path d="M-900 610h2600M-900 690h2600M-900 800h2600M120 560l-90 400M420 560v400M690 560l90 400" stroke="#b98552" stroke-width="3" fill="none"/>
     <rect x="44" y="50" width="160" height="180" fill="${sky()}"/><path d="M44 205q46 -56 78 -24t82 -16v65h-160z" fill="#7d9a86"/>${st.t<960?'<circle cx="166" cy="86" r="18" fill="#fff0b8"/>':st.t<SUNSET?'<circle cx="92" cy="176" r="20" fill="#ffd98a"/>':''}<g fill="none" stroke="#7a5836"><path d="M44 50h160v180h-160z" stroke-width="14"/><path d="M124 50v180M44 140h160" stroke-width="7"/></g>
     <circle cx="312" cy="130" r="74" fill="#b98f52" ${L}/><circle cx="312" cy="130" r="61" fill="#fbf4e2" stroke="#3a2417" stroke-width="3"/>${[...Array(12)].map((_,i)=>`<path d="M312 77v${i%3?6:12}" stroke="#3b3a3a" stroke-width="4" transform="rotate(${i*30} 312 130)"/>`).join('')}${tw_hands(312,130,55,st.t)}
     <path d="M424 62h346" stroke="#8a5c34" stroke-width="14" stroke-linecap="round"/><path d="M500 302h270" stroke="#8a5c34" stroke-width="14" stroke-linecap="round"/>${tw_words(597,46,`Clean ${top}s`,28,'#5a4630')}${tw_words(635,288,'Worn for an hour',27,'#5a4630')}
     ${person(S.who+'_stand',428,636,370)}`,
   things:()=>[...[0,1,2].filter(i=>!st.worn.includes(i)&&st.on!==i).map(i=>({k:'s'+i,x:424+i*116,y:66,w:114,h:190,art:tw_shirt(481+i*116,176,.68,TOPS[i],0,1),name:`Clean ${top} ${i+1}`})),
     st.wash===0&&thing('load',300,655,140,150,tw_basket(300,650,.72,tw_heap(DIRTY)),'The laundry basket'),
     thing('machine',130,640,210,240,tw_washer(130,640,st.wash===1,st.wash?DIRTY:null),'The washing machine',ui=>ui.say(st.wash===0?'It’s empty. My washing is in the basket.':st.wash===1?'It’s running.':`It’s all clean. It’s freshly washed, so for the coming days a ${top} still needs wearing for an hour.`),{dot:st.wash===0?0:1,still:1}),
     thing('shop',690,655,160,170,tw_bag(690,650,st.shop?.95:1,st.shop),'My shopping bag',ui=>{if(st.shop)return ui.say('The big shop is done.');if(st.t>=SUNSET)return;st.shop=1;A.door();ui.say('A big shop now, so that there’s none to do in the Nine Days.');busy(ui,90)},{dot:st.shop?0:1})].filter(Boolean),
   front:()=>[0,1,2].filter(i=>st.worn.includes(i)).map(i=>tw_shirt(540+i*92,396,.56,TOPS[i],1,1)).join('')+(st.on>=0?tw_shirt(428,390,.48,TOPS[st.on],0):''),
   places:k=>k==='load'?{machine:[20,400,220,250,'The washing machine']}:{me:[350,260,160,390,'Put it on']},
   drop:(k,p,ui)=>{if(st.t>=SUNSET)return false;if(k==='load'){st.wash=1;st.end=st.t+75;A.water();ui.say('');pass(ui,15);return true}
    const i=+k[1];st.on=i;A.cloth();ui.say('An hour in this one.');busy(ui,60).then(()=>{if(gone())return;st.on=-1;st.worn.push(i);if(st.t<SUNSET)ui.say(st.worn.length===3?`Three ${top}s for the coming days.`:'');ui.draw()});return true},
   bar:()=>[st.t>=SUNSET?'Rosh Chodesh Av':'That’s my afternoon',ui=>ui.done(`${st.worn.length},${st.wash?1:0},${st.shop}`)]});if(gone())return;o.worn=+q[0]}

 /* ================= 11. The Nine Days: something to wear (8:19). HUSH: the game's music stops from here, except on Shabbat ================= */
 {const st={fl:0,on:0,sock:0};
  q=await scene(450,{W:800,H:800,box:[60,150,740,650],bg:'#e9dcc2',say:`The Nine Days. I need a clean ${top}, and socks.`,
   back:()=>HUSH+tw_bed('')+me('bed',560,785,st.on?undefined:S.who+'_pstand'),
   things:()=>[!st.on&&!st.fl&&thing('fresh',410,500,170,130,tw_folds(410,498,108,[TOPS[1],'#eef4fa']),`Freshly washed ${top}s, folded`),
     !st.on&&st.fl&&thing('floor1',300,745,200,120,`<g transform="translate(300 700) rotate(-80) scale(.62 .8)">${tw_shirt(0,0,1,TOPS[1],1)}</g>`,`The ${top} on the floor`),
     !st.on&&o.worn&&thing('worn',155,600,150,150,tw_shade(150,540,60)+`<g transform="translate(156 500) rotate(-8) scale(.55)">${tw_shirt(0,0,1,TOPS[0],1)}</g>`,`A ${top} I wore for an hour`),
     !st.sock&&thing('socks',300,505,100,90,pic('tw_socks',264,426,62,78),'Clean socks'),
     !st.on&&thing('load',710,770,130,120,tw_basket(710,765,.66,tw_heap(['#7a8aa8','#c9c3b4','#a88a6a'])),'The laundry basket',ui=>no(ui,'No washing from Rosh Chodesh Av, even to wear afterwards.'),{still:1})].filter(Boolean),
   places:k=>k==='fresh'?{me:[480,350,160,440,'Put it on'],floor:[200,620,220,160,'The floor']}:{me:[480,350,160,440,'Put it on']},
   drop:(k,p,ui)=>{if(k==='socks'){st.sock=1;A.cloth();ui.say('Underwear and socks I change as usual.');return true}
    if(k==='fresh'&&p==='floor'){st.fl=1;A.cloth();ui.say('On the floor it isn’t freshly washed any more. I may even step on it.');return true}
    if(k==='fresh')return no(ui,'It’s freshly washed, and in these days I don’t wear that as it is.',o.worn?'I have one that I wore for an hour. Or I drop this one on the floor first.':'If I drop it on the floor first, it doesn’t count as freshly washed.');
    st.on=1;o.floor=k==='floor1'?1:0;A.cloth();ui.say('Fresh sheets and towels wait too.');return true},
   bar:()=>st.on?['Start my day',ui=>ui.done(k9())]:null});if(gone())return}
 function k9(){return o.floor?'floor':'worn'}

 /* ---- recorded music again, in the Nine Days (8:4) ---- */
 await rings(1050,HUSH);if(gone())return;
 cap('');await chatWith(pal,face,'I’m coming over for supper tonight! What are you listening to?',[{th:'What do I write?',o:[['Let me see what there is.','See you at half past six.']]}],'Open my music');if(gone())return;
 room('living','',HUSH+me('living',430),600,540,600,480);await music(1);if(gone())return;

 /* ================= 12. Supper: no meat or wine, from Rosh Chodesh Av (8:13, 8:14) ================= */
 const DISH={chicken:'Roast chicken',fish:'Fish',spud:'Potatoes cooked with chicken',pasta:'Pasta and vegetables',grape:'Grape juice',beer:'A beer',wine:'Wine'},
  WHYNOT={chicken:'No meat in the Nine Days, and chicken is meat. I put it away.',spud:'The potatoes have taken the taste of the chicken. They go too.',grape:'Grape juice counts as wine. It waits.'},
  ART={fish:'<path d="M-66 0q48 -50 100 0l30 -24v48l-30 -24q-52 50 -100 0z" fill="#8ea6b8" '+L+'/><path d="M-22 -16q12 16 0 32M0 -20q12 20 0 40M20 -12q8 12 0 24" fill="none" stroke="#5f7686" stroke-width="3"/><circle cx="-44" cy="-7" r="5" fill="#22303a"/>',spud:'<g fill="#c9862f" '+L+'><ellipse cx="-30" cy="8" rx="34" ry="28"/><ellipse cx="30" cy="10" rx="34" ry="27"/><ellipse cy="-24" rx="32" ry="26"/></g><path d="M-40 -2l14 -8M20 0l16 4M-8 -32l14 4" stroke="#fff3cf" stroke-width="4" stroke-linecap="round"/>',pasta:'<path d="M-72 -6q6 56 72 56t72 -56z" fill="#3f7fc4" '+L+'/><path d="M-60 -10q18 -44 36 -8t34 -12t44 16" fill="none" stroke="#e8b54a" stroke-width="12" stroke-linecap="round"/><circle cx="-14" cy="-20" r="11" fill="#d9443b"/>',beer:'<g '+L+'><path d="M-30 -55h60v105h-60z" fill="#e8b23a"/><path d="M30 -30q34 0 34 28t-34 28" fill="none"/><path d="M-34 -55q8 -26 34 -12q30 -16 34 12z" fill="#fff"/></g>'},
  tall=k=>/grape|beer|wine/.test(k),TB=[170,424,678],
  /* each dish with its foot 50 below its middle. ate: the plate is empty */
  piece=(k,x,y,z=.85,ate)=>k==='chicken'?tw_shade(x,y+44,80)+(ate?`<ellipse cx="${x}" cy="${y+14}" rx="82" ry="34" fill="#f4f0e6" ${L}/>`:tw_foot('ml_chick',x,y+50,158)):k==='grape'||k==='wine'?tw_shade(x,y+46,34)+(k==='grape'?tw_foot('p_juice',x,y+48,62):tw_foot('sh_wine',x,y+48,52)):`<g transform="translate(${x} ${y}) scale(${z})"><ellipse cy="${tall(k)?46:30}" rx="${tall(k)?40:92}" ry="${tall(k)?8:26}" fill="${tall(k)?'#3a241733':'#f4f0e6'}" ${tall(k)?'':L}/>${ate?tall(k)?'<path d="M-30 -55h60v105h-60z" fill="#eef4f6" '+L+'/><path d="M30 -30q34 0 34 28t-34 28" fill="none" '+L+'/>':'':ART[k]}</g>`,
  spot=(set,k)=>{const i=[...set].indexOf(k);return[TB[i%3],930+Math.floor(i/3)*120]},
  AT2={chicken:[300,395],spud:[545,395],pasta:[300,620],fish:[545,625],grape:[345,800],beer:[500,800],wine:[500,800]},
  /* I take the food out of the fridge and put it on the table. What can't be served goes back, with the reason */
  table=async(t,a)=>{const set=new Set();const v=await scene(t,{W:848,H:1180,bg:'#ecd9b4',box:FBOX,say:a.say,sub:a.sub,back:()=>a.back(),
   things:()=>a.food.map(k=>{const[x,y]=set.has(k)?spot(set,k):AT2[k];return{k,x:x-85,y:y-72,w:170,h:134,art:piece(k,x,y),name:DISH[k],dot:set.has(k)?0:1}}),
   places:k=>set.has(k)?{fridge:[200,300,440,540,'The fridge']}:{table:[30,870,790,290,'The table']},
   drop:(k,to,ui)=>{if(to==='fridge'){set.delete(k);ui.say('');return true}const r=a.no[k];if(r)return no(ui,r);set.add(k);ui.say((a.yes||{})[k]||'');return true},
   bar:()=>a.ready(set)?['We sit down',ui=>ui.done([...set].join(','))]:null});return new Set(String(v).split(','))};
 {const set=await table(1110,{say:`${pal} is coming for supper, in the Nine Days.`,sub:'I take it out of the fridge and put it on the table.',back:()=>HUSH+bare(),food:['chicken','fish','spud','pasta','grape','beer'],no:WHYNOT,yes:{fish:'Fish is allowed.',beer:'Beer is allowed.'},ready:s=>s.has('fish')||s.has('pasta')});if(gone())return;
  A.good(3);o.supper=set.has('fish')?'fish':'pasta';
  /* and I eat it, each food with its bracha. Mezonot comes before Shehakol */
  const ate=new Set(),said=new Set(),BR={pasta:'mezonot',fish:'shehakol',beer:'shehakol'};
  while(ate.size<set.size){q=await byHand({W:848,H:1180,bg:'#ecd9b4',box:[60,420,740,720],say:ate.size?'':`${pal} and I sit down. I say a bracha before I eat or drink.`,back:()=>HUSH+bare()+[...ate].map(k=>piece(k,...spot(set,k),.85,1)).join(''),
    things:()=>[...set].filter(k=>!ate.has(k)).map(k=>{const[x,y]=spot(set,k);return{k,x:x-90,y:y-72,w:180,h:134,art:piece(k,x,y),name:DISH[k],tap:ui=>{if(k!=='pasta'&&set.has('pasta')&&!said.has('mezonot')){A.tick();return ui.say('Pasta first. Mezonot comes before Shehakol.')}ui.done(k)}}})});if(gone())return;
   if(!said.has(BR[q])){said.add(BR[q]);cap('');await sayIt(BR[q]);if(gone())return}ate.add(q);q==='beer'?A.glug():A.noise(900,.13,.16,0,.8)}
  easel(848,1180,424,HUSH+bare()+[...ate].map(k=>piece(k,...spot(set,k),.85,1)).join(''));
  if(set.has('pasta')){cap('');await sayIt('hamichyah');if(gone())return}
  if(set.has('fish')){cap('');await sayIt('nefashot');if(gone())return}}

 /* ================= 13. Washing (8:21). I turn the tap until it's lukewarm, and then take the soap ================= */
 await (async()=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=1020;
  const p=kept(()=>new Promise(f=>{let v=92,done=0;const X=()=>262+v*2.76,mine=run,
    draw=()=>{const cold=v<36,hot=v>62,col=cold?'#3f7fc4':hot?'#e6a08a':'#8ec8d8';easel(800,900,400,`${HUSH}<rect x="-900" y="-900" width="2600" height="2800" fill="#a9c9bf"/><path d="${[...Array(37)].map((_,i)=>`M${-900+i*72} -900v2800`).join('')}${[...Array(30)].map((_,i)=>`M-900 ${-900+i*72}h2600`).join('')}" stroke="#8fb5a9" stroke-width="5"/>
      <path d="M400 20v70" stroke="#b98f52" stroke-width="18"/><path d="M286 128q114 -76 228 0z" fill="#c79a4b" ${L}/>
      <path d="M-900 850h2600v1200h-2600z" fill="#cfdcd6" ${L}/><ellipse cx="400" cy="985" rx="76" ry="22" fill="#8a929a" ${L}/><path d="M350 985h100M366 975h68M366 995h68" stroke="#3a2417" stroke-width="4"/>
      ${[...Array(7)].map((_,i)=>`<path d="M${304+i*32} 138q${(i-3)*4} 180 ${(i-3)*16} 380" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="round" stroke-dasharray="36 24"><animate attributeName="stroke-dashoffset" from="0" to="-60" dur=".5s" repeatCount="indefinite"/></path>`).join('')}
      ${hot?[0,1,2,3].map(i=>`<ellipse cx="${190+i*140}" cy="${360-i%2*130}" rx="${90+(v-62)}" ry="56" fill="#fff" opacity="${(.25+(v-62)/90).toFixed(2)}"><animate attributeName="cy" values="${380-i%2*130};${320-i%2*130};${380-i%2*130}" dur="4s" repeatCount="indefinite"/></ellipse>`).join(''):''}
      ${done?[[330,470,34],[392,500,46],[462,470,38],[424,440,26],[360,430,22]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85" stroke="#9fc3d6" stroke-width="3"/>`).join(''):''}
      <defs><linearGradient id="twh"><stop offset=".05" stop-color="#3f7fc4"/><stop offset=".5" stop-color="#dfeaf0"/><stop offset=".95" stop-color="#d9543b"/></linearGradient></defs><rect x="222" y="590" width="356" height="34" rx="17" fill="url(#twh)" ${L}/>
      ${tw_words(400,720,cold?'Cold':hot?'Hot':'Lukewarm',50,'#21443c')}
      <g class="tp" data-g="tap" tabindex="0" role="slider" aria-label="The tap, from cold to hot" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v)}" style="touch-action:none"><rect x="200" y="550" width="400" height="116" fill="#0000"/><g transform="translate(${X()} 607)"><circle r="40" fill="#c79a4b" ${L}/><circle r="25" fill="#e7c98f" stroke="#3a2417" stroke-width="2.500"/><path d="M0 -36v28" stroke="#3a2417" stroke-width="7" stroke-linecap="round"/></g></g>
      <path d="M622 470h150v20h-150z" fill="#a9743f" ${L}/><g class="tp" data-g="soap" tabindex="0" role="button" aria-label="The soap"><g ${L}><path d="M650 470v-76q0 -18 18 -18h34q18 0 18 18v76z" fill="#8fb26a"/><path d="M678 376v-26h-26v-14h44v40" fill="#f4f0e6"/><rect x="660" y="408" width="50" height="36" rx="4" fill="#fffdf4"/></g><rect x="620" y="320" width="150" height="160" fill="#0000"/>${tw_dot(685,426)}</g>
      <g class="tp" data-g="towel" tabindex="0" role="button" aria-label="The towel">${pic('towel',20,340,150,260)}<rect x="20" y="340" width="150" height="260" fill="#0000"/></g>`);
      const sv=$('#shul svg');shulFit=()=>{const c=$('#cap').getBoundingClientRect(),t=Math.max($('#cap').innerText&&c.height?c.bottom+6:62,130),b=vh-90,s=Math.min(vw/780,(b-t)/770,1.6);sv.style.cssText=`width:${800*s}px;height:${900*s}px;left:${vw/2-400*s}px;top:${(t+b)/2-375*s}px;overflow:visible`};shulFit();$('#clk').textContent=clock();wire()},
    say=(c,s,bad)=>{if(bad){A.no();helped('weeks');wrongCap()}cap(c,s||'');shulFit()},
    wire=()=>{const sv=$('#shul svg'),tap=sv.querySelector('[data-g=tap]'),pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse()).x,set=x=>{v=Math.max(0,Math.min(100,(x-262)/2.76))};
     /* the handle follows my finger; the picture is drawn again when I let go or the water changes */
     sv.onpointerdown=e=>{if(done||!e.target.closest('[data-g=tap]'))return;e.preventDefault();const mv=q=>{const was=v<36?0:v>62?2:1;set(pt(q));const now=v<36?0:v>62?2:1;$('#shul [data-g=tap]>g').setAttribute('transform',`translate(${X()} 607)`);if(was!==now)A.noise([1900,1500,1100][now],.4,.1,0,.8)},up=q=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(mine===run){cap('');draw()}};addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);mv(e)};
     tap.onkeydown=e=>{const d={ArrowLeft:-8,ArrowRight:8}[e.key];if(d){v=Math.max(0,Math.min(100,v+d));draw();$('#shul [data-g=tap]').focus()}};
     const soap=()=>{if(done)return;if(v>62)return say('A hot shower is a pleasure, and that waits. I wash to get clean.','',1);if(v<36)return say('It needn’t be cold. Lukewarm is right.','',1);done=1;A.water();A.noise(1500,1.6,.12,0,.8);draw();say('Lukewarm water, and soap. If my hair needs it, shampoo too.');wait(2400).then(()=>mine===run&&f(1))},
      dry=()=>done||say('I’m sticky from walking, and I don’t have to stay that way. I may wash to be clean.');
     for(const[k,fn]of[['soap',soap],['towel',dry]]){const e=sv.querySelector(`[data-g=${k}]`);e.onclick=fn;e.onkeydown=q=>q.key==='Enter'&&fn()}};
   $('#panel').innerHTML='';cap('It’s the Nine Days. How warm shall the water be?');draw()}));
  $('#fade').style.opacity=0;return p})();if(gone())return;

 /* ================= 14. Shabbat Chazon (8:22): what I lay out on my bed. Shaving (8:11) ================= */
 {const on=new Set(),
   dress=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" ${L}><path d="M-34 -96q34 22 68 0l30 24-18 46-14 -8 v40l56 104h-176l56 -104v-40l-14 8-18 -46z" fill="#7a3048"/><path d="M-36 2h72" fill="none" stroke="#4f1f2f" stroke-width="7"/><path d="M-20 16l-24 92M0 14v96M20 16l24 92" fill="none" stroke-width="2" opacity=".5"/></g>`,
   suit=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 20h120l8 104h-52l-16 -76l-16 76h-52z" fill="#3c4a5c" ${L}/>${tw_shirt(0,-20,.86,'#f4eedd',0)}</g>`,
   ITEM={shab:[W?'My Shabbat dress':'My Shabbat shirt and trousers',735,400,120,220,z=>(W?dress:suit)(0,-70*z,z*.72)],
    shoes:['My Shabbat shoes',620,770,110,110,z=>tw_foot(W?'o_flats':'o_shoes',0,0,z*(W?74:92))],
    week:['My weekday shoes',730,775,110,110,z=>`<g transform="scale(${z*.62})" ${L}>${[-44,44].map(a=>`<path d="M${a-30} -4q-10 -70 4 -118q26 -22 52 0q14 48 4 118q-30 16 -60 0z" fill="#6f8f8a"/><path d="M${a-16} -122q16 40 32 0v34q-16 14 -32 0z" fill="#e9e2d0"/><path d="M${a-16} -78h32M${a-16} -62h32M${a-16} -46h32" stroke="#fff" stroke-width="5"/>`).join('')}</g>`],
    old:[`The ${top} I’ve worn all week`,125,590,160,150,z=>`<g transform="translate(0 -62) rotate(-10) scale(${z*.56})">${tw_shirt(0,0,1,'#9ab8d8',1)}</g>`],
    ...(W?{}:{shaver:['My shaver',262,488,100,110,z=>`<g transform="translate(0 -34) rotate(18) scale(${z*.62})" ${L}><rect x="-22" y="-44" width="44" height="96" rx="18" fill="#3b4650"/><rect x="-26" y="-60" width="52" height="24" rx="8" fill="#c9ccd4"/><circle cy="-4" r="8" fill="#5fae6a"/></g>`]})},
   BED={shab:[420,560],shoes:[540,560],week:[540,560]};
  q=await scene(960,{W:800,H:800,box:[70,140,730,660],bg:'#e9dcc2',say:'Tomorrow is Shabbat Chazon, the Shabbat before Tisha B’Av. I lay out my clothes.',
   back:()=>HUSH+tw_bed('')+(W?'':tw_shade(262,486,26)),
   things:()=>Object.entries(ITEM).map(([k,[n,x,y,w,h,a]])=>{const b=on.has(k);if(b)[x,y]=BED[k];return{k,x:x-w/2,y:y-h+6,w,h,art:`<g transform="translate(${x} ${y})">${!b&&(k==='shoes'||k==='week')?tw_shade(0,-3,46):''}${a(1)}</g>`,name:n,dot:b?0:1}}),
   places:k=>on.has(k)?{away:k==='shab'?[690,180,110,240,'The cupboard']:[560,660,240,130,'The floor']}:{bed:[300,380,340,210,'My bed']},
   drop:(k,p,ui)=>{if(p==='away'){on.delete(k);ui.say('');return true}
    if(k==='old')return no(ui,'There’s no mourning on Shabbat. I wear clean Shabbat clothes.');
    if(k==='shaver')return no(ui,'I don’t shave or trim in the Three Weeks, not even for Shabbat.');
    if(k==='shoes')on.delete('week');if(k==='week')on.delete('shoes');on.add(k);A.cloth();
    ui.say(k==='week'?'Some leave out one thing, to remember the Temple even today.':k==='shab'?'Clean Shabbat clothes, as on any Shabbat.':'');return true},
   bar:()=>on.has('shab')&&(on.has('shoes')||on.has('week'))?['Get dressed',ui=>ui.done(on.has('week')?'one':'all')]:null});if(gone())return;o.one=q==='one'?1:0}

 /* the same fridge on Friday night: what waited all week comes out (8:15) */
 await table(1170,{say:'Friday night. What do we eat?',back:()=>bare(1,1)+tw_shade(424,838,80)+tw_foot('sh_candles1',424,852,178),food:['chicken','spud','fish','pasta','grape','wine'],no:{},
  yes:{chicken:'On Shabbat we eat meat, even in the Nine Days.',spud:'The potatoes too.',wine:'And we make Kiddush over wine, as on every Shabbat.',grape:'And we make Kiddush over grape juice, as on every Shabbat.'},ready:s=>s.has('chicken')&&(s.has('wine')||s.has('grape'))});if(gone())return;A.good(3);

 /* ================= 15. The haftarah (8:22). The usual tune twice, and then the tune of Eichah. I put my finger on the page when it changes ================= */
 await (async()=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=600;
  const p=kept(()=>new Promise(f=>{const mine=run,UP=[330,392,440,494,440,392,440,392],SAD=[262,247,220,208,220,175];let i=-1,sad=0,fin=0;
   easel(800,960,400,`${pic('shul3',-112,-500,1024,1536)}<rect x="-900" y="-900" width="2600" height="2800" fill="#2b1a10" opacity=".34"/><path d="M-900 800h2600v900h-2600z" fill="#8a5c34" ${L}/>${tw_front(960)}<rect x="40" y="120" width="720" height="210" rx="18" fill="#fbf4e2" opacity=".94" ${L}/>${[0,1,2,3].map(k=>`<path d="M70 ${168+k*38}h660" stroke="#c9b78e" stroke-width="2.500"/>`).join('')}<g id="nt"></g>
     <g class="tp" data-g="page" tabindex="0" role="button" aria-label="The page of the haftarah">${tw_siddur(400)}<text x="570" y="500" text-anchor="middle" font-size="42" font-weight="700" fill="#2a1c22" direction="rtl" font-family="Frank Ruhl Libre,serif">חֲזוֹן יְשַׁעְיָהוּ</text>${[0,1,2,3,4].map(k=>`<path d="M446 ${552+k*40}h${k===4?180:254}M86 ${490+k*50}h254" stroke="#6a5540" stroke-width="5" stroke-linecap="round" stroke-dasharray="${44-k*3} 12 ${30+k*4} 10" opacity=".55"/>`).join('')}<rect x="20" y="400" width="760" height="440" fill="#0000"/>${tw_dot(210,800)}</g>`);
   Z=null;const sv=$('#shul svg');shulFit=()=>{const c=$('#cap').getBoundingClientRect(),t=Math.max($('#cap').innerText&&c.height?c.bottom+6:62,134),b=vh-90,s=Math.min(vw/790,(b-t)/750,1.6);sv.style.cssText=`width:${800*s}px;height:${960*s}px;left:${vw/2-400*s}px;top:${(t+b)/2-475*s}px;overflow:visible`};
   cap('The haftarah is Yeshayahu’s vision, “Chazon”. Some of it is sung to the sad tune of Eichah.','I put my finger on the page when the tune changes.');shulFit();$('#clk').textContent=clock();
   const line=()=>{if(fin||mine!==run)return;i++;sad=i%4>=2?1:0;const T=sad?SAD:UP,g=$('#nt');if(!g)return;g.innerHTML='';T.forEach((h,k)=>setTimeout(()=>{if(fin||mine!==run||!g.isConnected)return;const x=100+k*(sad?108:82),y=318-(h-165)*.44;A.tone(h,sad?.8:.42,.085,0,'triangle');g.insertAdjacentHTML('beforeend',`<g fill="${sad?'#3b4a7a':'#8a5c34'}"><ellipse cx="${x}" cy="${y}" rx="15" ry="11" transform="rotate(-20 ${x} ${y})"/><path d="M${x+12} ${y-4}v-52h5v52z"/></g>`)},k*(sad?620:360)));setTimeout(line,T.length*(sad?620:360)+500)};
   const e=sv.querySelector('[data-g=page]');e.onclick=()=>{if(fin)return;if(!sad){A.no();helped('weeks');wrongCap();cap('That’s still the usual tune. I listen for it to drop.');return shulFit()}fin=1;A.good(2);cap('There. The notes go down, as they will on Tisha B’Av.');shulFit();wait(2600).then(()=>mine===run&&f(1))};e.onkeydown=k=>k.key==='Enter'&&e.onclick();
   setTimeout(line,1200)}));$('#fade').style.opacity=0;return p})();if(gone())return;

 /* ================= 16. Havdalah in the Nine Days (8:14), with the drawer from Shabbat day (shabbat-day.js). Sam, 31 December: a child of about six to nine
    drinks the wine, and with no such child the adult does ================= */
 $('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=1130;
 await new Promise(f=>{shabbatD({done:f});setTimeout(()=>$('#fade').style.opacity=0,60)});if(gone())return;
 await scene(null,{W:1200,H:800,box:[250,190,640,610],bg:'#2b2f55',say:'In the Nine Days the wine of Havdalah is given to a child of about six to nine.',sub:'There’s no child here tonight.',
  back:()=>HUSH+tw_deep('living_n',1200,800,60)+me('living',410,760,shabMe()),
  things:()=>[thing('cup',590,490,120,120,thingAt('living','hv_cup1',590,490),'The cup of Havdalah')],
  places:()=>({me:[310,330,190,430,'I drink it'],bowl:[650,390,120,110,'Pour it into the bowl']}),
  front:()=>thingAt('living','o_basin',700,490),
  drop:(k,p,ui)=>{if(p==='bowl')return no(ui,'The cup of Havdalah is drunk. With no child here, that’s me.');ui.done(1);return true}});if(gone())return;
 A.glug();A.good(4);
 await scene(null,{W:800,H:800,box:[90,150,710,650],bg:'#3a3f63',say:'I hang my Shabbat clothes away. Until after Tisha B’Av, Ashkenazim don’t wear festive clothes.',back:()=>HUSH+tw_bed('_n')+me('bed',330,770),
  things:()=>[/* on my bed */thing('shab',540,612,170,190,`<g transform="translate(540 524) scale(.72)">${W?'<g '+L+'><path d="M-34 -96q34 22 68 0l30 24-18 46-14 -8 v40l56 104h-176l56 -104v-40l-14 8-18 -46z" fill="#7a3048"/></g>':tw_shirt(0,0,.95,'#f4eedd',0)}</g>`,'My Shabbat clothes')],
  places:()=>({cup:[690,190,110,380,'The cupboard']}),drop:(k,p,ui)=>{A.door();ui.done(1);return true}});if(gone())return;

 /* ======== what happened ======== */
 yearEnd('The Three Weeks',[
  'I fasted on the 17th of Tammuz.',
  o.floor?`I dropped a clean ${top} before I wore it.`:'I had worn clothes ready for Av.',
  'I made Havdalah, and drank the wine myself.',
  'Tisha B’Av is this week.'],
  'Live these weeks again',()=>openYear(S.who,'weeks'))})()}
