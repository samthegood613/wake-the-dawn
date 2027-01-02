/* ===== TWO MORE FASTS THAT BEGIN AT DAYBREAK: the Fast of Gedaliah and the Tenth of Tevet =====
   team/designs/not-taught-yet.md, item 25. mfGedaliah() opens the Ten Days (elul.js), and mfTevet() is a week after Chanukah (chanukah.js).
   The night before is fastNight() in fast-alarm.js, as on the other fasts. Then what happened, by touching it, and then the stars and my glass.
   From Rabbi Melamed, Peninei Halacha, Zemanim, read on ph.yhb.org.il on 1 January 2027:
   6:2  10 Tevet: the king of Babylon came and laid siege to Jerusalem, and that was the beginning of the First Temple's destruction. The day also remembers the death of Ezra (9 Tevet)
        and the forced translation of the Torah into Greek (8 Tevet). The Chief Rabbinate of Israel made it the day of Kaddish for those murdered in the Shoah whose day of death isn't known.
   6:5  3 Tishrei: Gedaliah ben Achikam, governor of the Jews who stayed in the land after the destruction. They worked their fields and vineyards. He was warned, and didn't believe it. Yishmael ben Netanyah
        killed him while they ate together at Mitzpah (Yirmiyahu 41:1 to 41:3), and with that the last Jewish rule in the land ended.
   7:3  from daybreak until three stars are out.   7:6  I forgot and drank: I go on fasting, and I needn't fast on another day instead.
   Times: daybreak is worked out the same way as the Cape Beth Din's times for the Fast of Esther and 17 Tammuz in 2027 (the sun 16.1 degrees below the horizon, which gives both of theirs to the minute).
   Sam to check these two against the Beth Din's own list */
const MF_GED=304, /* 05:04 in Cape Town, on Monday 4 October 2027 */
 MF_TEV=255,      /* 04:15 in Cape Town, on Sunday 9 January 2028 */
 mf_tent=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" ${TW_INK}><ellipse cy="-2" rx="108" ry="14" fill="#3a2417" opacity=".28" stroke="none"/><path d="M0 -128L-96 0H96z" fill="#a8553f"/><path d="M0 -128L-26 0H26z" fill="#3a2417"/><path d="M0 -128L-26 0L-52 0zM0 -128L26 0L52 0z" fill="#d9b98a"/><path d="M0 -128v-34" fill="none"/><path d="M0 -162l38 11l-38 12z" fill="#2c3d60"/></g>`,
 /* a row of vines on a wire between two posts, 220 wide */
 mf_vine=(x,y,full)=>`<g transform="translate(${x} ${y})"><g ${TW_INK}><path d="M-104 0v-74M104 0v-74" stroke="#3a2417" stroke-width="10" fill="none"/><path d="M-110 -66h220M-110 -36h220" fill="none" stroke-width="3"/>${[-62,0,62].map(q=>`<path d="M${q} 0q-9 -24 3 -42t-2 -26" fill="none" stroke="#3a2417" stroke-width="11"/><path d="M${q} 0q-9 -24 3 -42t-2 -26" fill="none" stroke="#7a5534" stroke-width="6"/>`).join('')}${full?'<path d="M-112 -52q4 -26 26 -22q12 -20 32 -6q16 -18 34 -2q16 -16 34 0q18 -14 34 2q24 -14 34 4q24 0 28 24q-16 18 -36 8q-16 16 -36 2q-20 14 -36 0q-20 14 -36 0q-22 12 -38 0q-24 10 -40 -10z" fill="#6f9a4a"/>':''}</g>${full?[-74,-28,24,72].map(q=>[[0,0],[12,0],[6,11]].map(([a,b])=>`<circle cx="${q-6+a}" cy="${-36+b}" r="7.500" fill="#6a3f74" stroke="#3a2417" stroke-width="2.500"/>`).join('')).join(''):''}</g>`;

/* three stars, one at a time, and then my glass and a rusk, each with its bracha. at: minutes after midnight when the sun has just set */
async function mfStars(gone,at,key){const L=TW_INK,P=[[150,300,104],[575,240,100],[390,410,90]],st={gl:1,ru:1},
  star=(i,k)=>`<image href="${IMG['star'+i]}" x="${P[i][0]-P[i][2]*k/2}" y="${P[i][1]-P[i][2]*k/2}" width="${P[i][2]*k}" height="${P[i][2]*k}"/>`,
  plate=()=>tw_shade(240,1006,92)+tw_foot(st.ru?'ru0':'ru2',240,1012,196),glass=()=>tw_glass(540,1010,112,st.gl),
  sky=(got,art)=>`${pic('sky3',0,0,760,964)}<path d="M-900 940h2600v900h-2600z" fill="#a9743f" ${L}/><path d="M-900 940h2600v22h-2600z" fill="#c99a63"/>${tw_front(1075)}${[...Array(got)].map((_,i)=>star(i,1)).join('')}${art||''}`,
  box={W:760,H:1040,box:[0,130,760,910],bg:'#274f86'},
  two=f=>[{k:'glass',x:465,y:844,w:150,h:170,name:'My glass of water',art:st.gl?glass():'',tap:f('gl')},{k:'rusk',x:140,y:860,w:200,h:154,name:'A rusk on a plate',art:st.ru?plate():'',tap:f('ru')}];
 let out=0,got=0,q;
 await tw_scene(gone,at,{...box,say:'The sun has set.',sub:'The fast lasts until three stars are out.',
  start:ui=>{const more=()=>{if(gone()||out>2)return;if(out===got){out++;ui.draw()}setTimeout(more,1300)};setTimeout(more,2200)},
  back:()=>sky(got),
  things:()=>[out>got&&{k:'star',x:P[got][0]-62,y:P[got][1]-62,w:124,h:124,dot:0,name:'A star',art:`<g>${star(got,.75)}<animate attributeName="opacity" values="0;.75" dur="1.2s"/></g>`,tap:ui=>{A.tone(880+got*110,.6,.05);got++;S.t=at+got*8;$('#clk').textContent=clock();if(got===3)return ui.done(1);ui.say(['','One.','Two.'][got]);ui.draw()}},
   ...two(()=>ui=>{helped(key);ui.say('Not yet. The fast lasts until three stars are out.','Peninei Halacha, Zemanim 7:3',1)})]});if(gone())return;
 S.t=at+24;
 for(let n=0;st.gl||st.ru;n++){
  q=await byHand({...box,say:n?'':'Three stars. The fast is over.',back:()=>sky(3,(st.gl?'':glass())+(st.ru?'':plate())),things:()=>two(k=>ui=>ui.done(k)).filter(z=>st[z.k==='glass'?'gl':'ru']),bar:()=>n?['In to supper',ui=>ui.done('x')]:null});if(gone())return;
  if(q==='x')break;cap('');await sayIt(q==='gl'?'shehakol':'mezonot');if(gone())return;st[q]=0;q==='gl'?A.glug():A.noise(900,.13,.16,0,.8)}
 cap('')}

/* the alarm and bed, in a room that is lit as at home */
async function mf_night(gone,o){const l=S.L,ls=S.Ls,n=NO;S.L=S.Ls=1;NO=0;await fastNight({gone,usual:420,...o});if(gone())return;S.L=l;S.Ls=ls;NO=n}

async function mfGedaliah(gone,key){const L=TW_INK;
 await mf_night(gone,{key,name:'the Fast of Gedaliah',from:MF_GED,intro:['Rosh Hashanah is over. Tomorrow is the Fast of Gedaliah.','']});if(gone())return;
 /* what happened, in its order. Each thing that I touch changes the picture */
 {let i=0;const T=[['tem','The Temple was destroyed, and most of the people were taken away to Babylon.'],['vine','The king of Babylon made Gedaliah governor of those who stayed. They worked their fields and vineyards again.'],['note','He was warned: “Yishmael is coming to kill you.” He didn’t believe it.'],['table','Yishmael came, ate with him at Mitzpah, and killed him there. It was the end of Jewish rule in the land.']],
   go=k=>ui=>{const n=T.findIndex(z=>z[0]===k);if(n<i)return ui.say(T[n][1]);i++;k==='table'?A.noise(420,.4,.16,0,.8):k==='note'?A.page():A.tone([165,262,0,0][n],.8,.08,0,'triangle');ui.say(T[n][1],k==='table'?'Yirmiyahu 41:1 to 41:3':'');ui.draw()},
   cup=(x,y,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})" ${L}><path d="M-22 -58h44q2 34 -16 40v10h12v8h-36v-8h12v-10q-18 -6 -16 -40z" fill="${c}"/></g>`;
  await tw_scene(gone,540,{W:800,H:1000,box:[10,120,780,860],bg:'#ecd9b0',say:'Long ago, after the First Temple was destroyed, something happened on this day.',
   /* the hills and the field of Ruth, painted */
   back:()=>`<rect x="-900" y="-900" width="2600" height="900" fill="#5f9ce0"/><rect x="-900" y="1400" width="2600" height="1400" fill="#b9793a"/>${[0,1,2].map(i=>`<g transform="${['translate(-299 0) scale(-1 1)','translate(1899 0) scale(-1 1)',''][i]}">${pic('ruth',-150,-170,1100,1100*META.ruth[1]/META.ruth[0])}</g>`).join('')}`,
   things:()=>[
    {k:'tem',x:520,y:216,w:210,h:170,name:'The Temple',dot:i===0?1:0,art:i>0?`<g transform="translate(492 79) scale(.8)"><g ${L}><path d="M70 372v-70l26 -22l14 30l34 -12l10 44l30 -20l16 26l34 -8l20 32z" fill="#8b8378"/><path d="M110 372v-44M196 372v-34" fill="none"/></g>${[110,200].map((x,j)=>`<path d="M${x} 288q-24 -26 2 -50t-2 -48" fill="none" stroke="#5a5048" stroke-width="12" stroke-linecap="round" opacity=".35"/>`).join('')}</g>`:tw_temple(625,378,.8),tap:go('tem')},
    i>0&&{k:'vine',x:320,y:476,w:470,h:186,name:'The vineyard',dot:i===1?1:0,art:[[430,560],[654,556],[510,650],[734,650]].map(([x,y])=>mf_vine(x,y,i>1)).join(''),tap:go('vine')},
    i>1&&{k:'note',x:40,y:560,w:220,h:150,name:'The warning, on a scroll',dot:i===2?1:0,art:tw_shade(150,704,92)+(i>2?`<g ${L}><path d="M66 610h168v84h-168z" fill="#fbf0d2"/><path d="M58 600h20v104h-20zM222 600h20v104h-20z" fill="#c9a06a"/><path d="M96 632h108M96 652h108M96 672h66" fill="none" stroke-width="5" opacity=".6"/></g>`:`<g ${L}><path d="M70 664h160v40h-160z" fill="#fbf0d2"/><path d="M58 658h16v52h-16zM226 658h16v52h-16z" fill="#c9a06a"/><path d="M140 664h20v40h-20z" fill="#8a2f1f"/></g>`),tap:go('note')},
    i>2&&{k:'table',x:190,y:740,w:420,h:220,name:'The table at Mitzpah',dot:i===3?1:0,art:`${tw_shade(400,952,220)}<g ${L}><path d="M200 830h400v26h-400z" fill="#8a5c34"/><path d="M226 856h24v94h-24zM550 856h24v94h-24z" fill="#8a5c34"/></g>${tw_foot('br0',400,834,112)}${i>3?cup(300,812,'#b9bfc7',-96)+'<path d="M206 826q40 -12 78 2l-10 4h-62z" fill="#7a1f33"/>':cup(290,830,'#b9bfc7')}${cup(510,830,'#c9a04a')}`,tap:go('table')}],
   bar:()=>i===4?['Start my day',ui=>ui.done(1)]:null});if(gone())return}
 /* a cup by habit (7:6) */
 {let no1=0,out=0;const MUG=(x,y)=>tw_shade(x,y-3,66)+tw_foot('k_mug',x,y,214)+(out?'':`<ellipse cx="${x-25}" cy="${y-156}" rx="65" ry="14" fill="#5a3520"/>`);
  await tw_scene(gone,640,{W:800,H:900,box:[20,160,760,660],bg:'#e9dcc2',say:'I made coffee the way I do every morning, and I’ve drunk some. Then I remember the fast. What now?',
   back:()=>`<rect x="-900" y="-900" width="2600" height="1600" fill="#e9dcc2"/><path d="M-900 400h2600M-900 250h2600" stroke="#cdbb98" stroke-width="3"/>${tw_table(560,2000,-600)}<g ${L}><path d="M420 560h340v34h-340z" fill="#cfd6dc"/><path d="M442 578h296v26q0 90 -60 90h-176q-60 0 -60 -90z" fill="#aab4bd"/><path d="M584 562v-130q0 -50 -50 -50t-50 44v16h26v-12q0 -22 24 -22t24 26v128z" fill="#dfe5ea"/><ellipse cx="590" cy="668" rx="20" ry="7" fill="#5a646e"/></g>${out?'<path d="M540 604q20 40 46 62" stroke="#5a3520" stroke-width="13" fill="none" stroke-linecap="round" opacity=".75"/>':''}<g ${L}><rect x="60" y="226" width="270" height="200" rx="6" fill="#fbf4e2"/><path d="M60 226h270v54h-270z" fill="#8a3f4a"/></g>${tw_words(195,264,'Tishrei',30,'#fff6e2')}${tw_words(195,328,'3',48)}${tw_words(195,370,'Fast of Gedaliah',28)}${tw_words(195,408,no1?'4':'until the stars',25,'#6a5540',500)}`,
   things:()=>[{k:'mug',x:95,y:606,w:212,h:204,name:'My coffee',art:MUG(200,800),dot:out?0:1,tap:out?ui=>ui.say(''):undefined},
    {k:'cal',x:60,y:226,w:270,h:200,dot:0,name:'The calendar on my wall',still:1,tap:ui=>{helped(key);ui.say('I don’t need to fast on another day instead. The fast belongs to this day.','Peninei Halacha, Zemanim 7:6')}}],
   places:()=>out?{}:{sink:[430,500,320,200,'The sink'],me:[20,430,370,170,'I drink the rest']},
   drop:(k,p,ui)=>{if(p==='me'){helped(key);ui.say('I forgot, and it’s still a fast day. I don’t drink any more.','Peninei Halacha, Zemanim 7:6',1);return false}out=1;A.water();ui.say('I forgot. I go on fasting until the stars are out.','Peninei Halacha, Zemanim 7:6');return true},
   bar:()=>out?['Carry on with my day',ui=>ui.done(1)]:null});if(gone())return}
 await mfStars(gone,1134,key)}

async function mfTevet(gone,key){const L=TW_INK;
 await mf_night(gone,{key,name:'the Tenth of Tevet',from:MF_TEV,intro:['Chanukah was a week ago. Tomorrow is the Tenth of Tevet, a fast.','']});if(gone())return;
 /* the siege: a camp at each road, until the city is shut in */
 {const up=new Set(),T={a:'The king of Babylon came to Jerusalem with his army.',b:'They camped all round the city.',c:'Nobody could go out, and no food could come in.'},C={a:[150,1040,.95],b:[420,1010,.85],c:[640,1130,1.1]};
  await tw_scene(gone,510,{W:800,H:1192,box:[0,420,800,772],bg:'#e9b98e',say:'The Tenth of Tevet, in the days of the First Temple. The roads to Jerusalem are still open.',
   back:()=>tw_deep('tw_wall',800,1192)+`<g fill="none" stroke="#ecca92" stroke-width="34" stroke-linecap="round" opacity=".75"><path d="M150 1030q20 -60 90 -90M420 1000q0 -40 -20 -70M640 1120q-20 -110 -90 -170"/></g>`,
   things:()=>Object.keys(C).map(k=>{const[x,y,z]=C[k];return{k,x:x-100*z,y:y-165*z,w:200*z,h:175*z,dot:up.has(k)?0:1,name:up.has(k)?'The army’s tents':'A road to the city',art:up.has(k)?mf_tent(x-62*z,y-34*z,z*.72)+mf_tent(x+34*z,y,z):'',tap:ui=>{if(!up.has(k)){up.add(k);A.noise(160,.35,.3,0,.8);A.noise(160,.3,.2,.35,.8)}ui.say(up.size===3?'Every road is shut. This siege was the beginning of the destruction of the Temple.':Object.values(T)[up.size-1],up.size===3?'Peninei Halacha, Zemanim 6:2':'');ui.draw()}}}),
   bar:()=>up.size===3?['Start my day',ui=>ui.done(1)]:null});if(gone())return}
 /* what else the day remembers. On my table, whatever I like */
 {const seen=new Set(),look=(k,c)=>ui=>{if(!seen.has(k)){seen.add(k);k==='can'?A.noise(3000,.2,.08,0,.7):A.page()}ui.say(c);ui.draw()};
  await tw_scene(gone,720,{W:800,H:900,box:[30,230,740,580],bg:'#e9dcc2',say:'We remember other sad things on this day too.',
   back:()=>`<rect x="-900" y="-900" width="2600" height="1600" fill="#e9dcc2"/>${tw_window(290,150,220,250,'')}${tw_table(560,2000,-600)}`,
   things:()=>[
    {k:'gr',x:40,y:510,w:220,h:200,name:'A Greek book',dot:seen.has('gr')?0:1,art:`${tw_shade(150,700,100)}<g ${L}>${seen.has('gr')?'<path d="M44 580q56 -26 106 0q50 -26 106 0v116q-56 -24 -106 0q-50 -24 -106 0z" fill="#fbf0d2"/><path d="M150 580v116" fill="none"/>':'<path d="M70 530h160v168h-160z" fill="#3f6f8a"/>'}</g>${seen.has('gr')?tw_words(97,646,'ΑΒΓ',36)+el_he(203,646,'אבג',40):tw_words(150,626,'ΑΒΓ',44,'#fdf3d4')}`,tap:look('gr','8 Tevet: a king forced us to translate the Torah into Greek.')},
    {k:'ez',x:290,y:510,w:220,h:200,name:'The book of Ezra',dot:seen.has('ez')?0:1,art:`${tw_shade(400,700,100)}<g ${L}>${seen.has('ez')?'<path d="M294 580q56 -26 106 0q50 -26 106 0v116q-56 -24 -106 0q-50 -24 -106 0z" fill="#fbf0d2"/><path d="M400 580v116" fill="none"/>':'<path d="M320 530h160v168h-160z" fill="#7a2f3e"/>'}</g>${seen.has('ez')?el_he(453,646,'עֶזְרָא',36)+tw_words(347,646,'Ezra',34):el_he(400,612,'עֶזְרָא',44,'#fdf3d4')+tw_words(400,660,'Ezra',32,'#fdf3d4')}`,tap:look('ez','9 Tevet: Ezra the Scribe died. He helped to build the Second Temple, and taught the people Torah.')},
    {k:'can',x:560,y:510,w:190,h:200,name:'A memorial candle',dot:seen.has('can')?0:1,art:`${tw_shade(655,700,62)}<g ${L}><path d="M604 590h102l-8 108h-86z" fill="#dff1ff99"/><path d="M610 626h90l-6 68h-78z" fill="#fbf4e2"/><path d="M655 626v-16" fill="none"/></g>${seen.has('can')?pic('flame',636,556,38,60):''}`,tap:look('can','In Israel, today is the day to say Kaddish for those murdered in the Shoah whose day of death isn’t known.')}],
   bar:()=>seen.size===3?['Carry on with my day',ui=>ui.done(1)]:null});if(gone())return}
 await mfStars(gone,1211,key)}

/* the Tenth of Tevet by itself: from the page that asks which night it is, and from the opening page when it's near */
function chanTevet(){const my=++run,gone=()=>my!==run;S.L=S.Ls=1;NO=0;(async()=>{await mfTevet(gone,'chan');if(gone())return;
 yearEnd('The Tenth of Tevet',['I fasted from daybreak until three stars were out.','I said a bracha, and then I drank and ate.'],'Live this day again',chanTevet)})()}
/* no row of its own: it belongs to Chanukah's. This is only so that the opening page can go straight to it */
YEAR.tevet={n:'The Tenth of Tevet',s:'A fast, a week after Chanukah',b:'Peninei Halacha',src:'Zemanim 6 and 7',c:'#4a5f86',own:1,p:[],go:chanTevet};
