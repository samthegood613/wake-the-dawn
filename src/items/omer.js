/* ===== THE OMER: forty-nine days that I live through, and that turn out differently =====
   From Sam's book 5.11 and 5.12, checked against Peninei Halacha, Zemanim 2 to 4. The Hebrew is from Sefaria, Siddur Ashkenaz (the Metsudah siddur).
   The design is team/designs/the-omer-lived.md. What I choose marks the calendar, and at the end I can go back to an evening and live it the other way.
   Supper on the ninth evening is the shared meal (meal.js): washing, Hamotzi, soup and chicken, and bentshing. At Ezra's he does mayim acharonim and I don't
   (Sam, 31 December). If I bring the calendar, we stand up and count between the soup and the chicken (Sam, 1 January 2027: "Between the courses").
   Zemanim 2:5: it is a mitzvah to count as soon as the night begins, so that the whole day is counted. 2:3: standing. Falafel balls on Yom HaAtzmaut are Shehakol, with Borei Nefashot afterwards (Peninei Halacha, Berakhot 8:12 and 10:4).
   Sam, 1 January 2027: do, don't show. My calendar is a board of forty-nine pockets on my wall. I run my finger along each full row
   to find the weeks, open my siddur for the bracha, and turn over tonight's card as I count. Nothing is written or torn, because some of these nights are Shabbat and Yom Tov.
   Noa's living room and her album are painted. Lines cut: team/archive/omer.md.
   Pesach begins on Shabbat here, so day 1 is a Sunday, every seventh day is Shabbat, and 5 Iyar is a Friday: Yom HaAtzmaut is kept a day early, on day 19 */
SAY.omer={n:'The bracha for the Omer',he:'ספירת העומר',en:'Before counting',ph:[B1,K1,['עַל סְפִירַת הָעֹמֶר','al sefirat ha’omer','concerning the counting of the Omer.']]};
/* night: [Hebrew, transliteration, English] */
const COUNT={1:['הַיּוֹם יוֹם אֶחָד בָּעֹמֶר','Hayom yom echad ba’omer','Today is one day of the Omer.'],
 8:['הַיּוֹם שְׁמוֹנָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וְיוֹם אֶחָד בָּעֹמֶר','Hayom shemonah yamim, shehem shavua echad veyom echad ba’omer','Today is eight days, which are one week and one day of the Omer.'],
 9:['הַיּוֹם תִּשְׁעָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וּשְׁנֵי יָמִים בָּעֹמֶר','Hayom tish’ah yamim, shehem shavua echad ushnei yamim ba’omer','Today is nine days, which are one week and two days of the Omer.'],
 10:['הַיּוֹם עֲשָׂרָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וּשְׁלֹשָׁה יָמִים בָּעֹמֶר','Hayom asarah yamim, shehem shavua echad ushloshah yamim ba’omer','Today is ten days, which are one week and three days of the Omer.'],
 18:['הַיּוֹם שְׁמוֹנָה עָשָׂר יוֹם שֶׁהֵם שְׁנֵי שָׁבוּעוֹת וְאַרְבָּעָה יָמִים בָּעֹמֶר','Hayom shemonah asar yom, shehem shnei shavuot ve’arba’ah yamim ba’omer','Today is eighteen days, which are two weeks and four days of the Omer.'],
 33:['הַיּוֹם שְׁלֹשָׁה וּשְׁלֹשִׁים יוֹם שֶׁהֵם אַרְבָּעָה שָׁבוּעוֹת וַחֲמִשָּׁה יָמִים בָּעֹמֶר','Hayom shloshah ushloshim yom, shehem arba’ah shavuot vachamishah yamim ba’omer','Today is thirty-three days, which are four weeks and five days of the Omer.'],
 49:['הַיּוֹם תִּשְׁעָה וְאַרְבָּעִים יוֹם שֶׁהֵם שִׁבְעָה שָׁבוּעוֹת בָּעֹמֶר','Hayom tish’ah ve’arba’im yom, shehem shiv’ah shavuot ba’omer','Today is forty-nine days, which are seven weeks of the Omer.']};
YEAR.omer={n:'The Omer',s:'Forty-nine days',b:'Shulchan Aruch',src:'Orach Chaim 489 and 493',c:'#2c4a7c',p:[
  {h:'Seven weeks',t:['From the second night of Pesach I count forty-nine days, until Shavuot.','The count links leaving Egypt to receiving the Torah at Sinai.']},
  {h:'How I count',qt:[['ומצוה על כל אחד לספור לעצמו וצריך לספור מעומד ולברך תחל׳ וסופר הימים והשבועו׳','“It is a mitzvah for each person to count for himself. He must count standing, and say the bracha first, and he counts the days and the weeks.”','Orach Chaim 489:1']],t:['After nightfall, standing. I say the bracha, and then I count the days and the weeks.','If I forget at night, I count in the day without the bracha, and carry on as usual that evening.','If I miss a whole day, I carry on counting to the end, without the bracha.']},
  {h:'Sad weeks',t:['Rabbi Akiva’s students died in these weeks, because they did not treat one another with respect.','So there are weeks with no weddings, haircuts or live music. Some communities keep the first part of the Omer, and some keep the second.']}],go:omer};
/* how each square was kept: c with the bracha, h without it, g not at all */
const markOf=(o,i)=>i===9?o.nine||'c':(i===8&&o.trap)||(i>9&&o.nine==='g')?'h':'c';
/* my board: seven cards in a row, and a row is a week. An empty pocket is a night I haven't counted; after the count its card goes in. Painter's board. cur: how many evenings have gone */
const om_xy=i=>[30+((i-1)%7)*106,26+Math.floor((i-1)/7)*86],
/* a card standing in its pocket, in front of the back of the pocket and behind its edge. f: how it was counted, or g for an empty pocket */
 om_card=(i,f)=>{const[a,b]=om_xy(i),n=(y,z,c)=>`<text x="${a+50}" y="${b+y}" font-size="${z}" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="600" fill="${c}">${i}</text>`;
  return f==='g'?`<g class="om0">${n(62,34,'#6b3d14')}</g>`:`<g class="om_${f}"><path d="M${a+8} ${b+72}V${b-1}q0 -6 6 -6h72q6 0 6 6v73z" fill="${f==='h'?'#f4ead0':'#f3b93a'}" stroke="#3a2417" stroke-width="3.5"/>${n(46,44,'#2b1c10')}<path d="M${a+5} ${b+56}q45 15 90 0v12q0 8 -8 8h-74q-8 0 -8 -8z" fill="#d6974a" stroke="#5f3413" stroke-width="3"/><path d="M${a+11} ${b+63}q39 11 78 0" fill="none" stroke="#f5dca4" stroke-width="2.5" stroke-dasharray="6 5"/></g>`},
 om_board=(o,cur,lit=0)=>pic('om_brd',-14,-19,828,679)+[...Array(49)].map((_,q)=>om_card(q+1,q<cur?markOf(o,q+1):'g')).join('')+(lit?`<rect x="${om_xy(lit)[0]-3}" y="${om_xy(lit)[1]-5}" width="106" height="88" rx="11" fill="none" stroke="#fff" stroke-width="9"><animate attributeName="opacity" values="1;.35;1" dur="1.8s" repeatCount="indefinite"/></rect>`:''),
 om_wall=`<path d="M-900 -900h2600v3200h-2600z" fill="#3c3a4c"/>`;
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`,NUM6=['no','one','two','three','four','five','six','seven'],say6=(w,d)=>{const t=[w&&plural(NUM6[w],'week').replace(/weeks?$/,w===1?'week':'weeks'),d&&NUM6[d]+(d===1?' day':' days')].filter(Boolean).join(' and ');return t?t[0].toUpperCase()+t.slice(1)+'.':''};
/* before the bracha: my board, and my siddur on the shelf under it. I find the weeks and the days with my finger, and then I open the siddur, or count straight away. why: the reason when I choose the other one */
const ready=(n,br,o,c,s,why)=>{const W=n/7|0,D=n%7,rg=new Set();let d=0;const full=()=>n<7||(rg.size===W&&d===D);return byHand({W:800,H:790,bg:'#3c3a4c',box:[-10,-16,820,802],say:c,sub:s,
 back:()=>om_wall+om_board(o,n-1,n)+'<path d="M200 768h420v18h-420z" fill="#8a6440" stroke="#3a2417" stroke-width="4"/>',
 things:()=>[...[...Array(W)].map((_,r)=>rg.has(r)||n<7?null:{k:'w'+(r+1),x:24,y:26+r*86,w:746,h:82,dot:0,name:`Row ${r+1}, a full row`,tap:ui=>{rg.add(r);A.tone(262+rg.size*30,.3,.07,0,'triangle');ui.say(say6(rg.size,d));ui.draw()}}),
  ...[...Array(n<7?0:D)].map((_,q)=>{const i=W*7+q+1,[x,y]=om_xy(i);return q<d?null:{k:'d'+(q+1),x,y,w:100,h:82,dot:0,name:'Day '+i,tap:ui=>{d=q+1;A.tone(392+d*24,.25,.06,0,'triangle');ui.say(say6(rg.size,d));ui.draw()}}}),
  full()?{k:'card',x:om_xy(n)[0]-4,y:om_xy(n)[1]-4,w:108,h:90,dot:0,name:`Tonight’s card, ${n}`,tap:ui=>{if(br){helped('omer');return ui.say(why||'The bracha comes first, and then I count.','',1)}ui.done('card')}}:null,
  {k:'sid',x:300,y:640,w:200,h:142,dot:full()?1:0,name:'My siddur, for the bracha',art:pic('o_siddur',326,640,142,137),tap:ui=>{if(!full()){helped('omer');return ui.say(rg.size<W?'First I work out the number. Each full row is a week.':'First I work out the number. The cards left over are days.','',1)}if(!br){helped('omer');return ui.say(why,'',1)}A.page();ui.done('sid')}}],
 front:()=>`<g pointer-events="none">${[...rg].map(r=>`<rect x="24" y="${22+r*86}" width="750" height="88" rx="13" fill="#fff6d022" stroke="#fff3c0" stroke-width="7"/>`).join('')}${[...Array(d)].map((_,q)=>{const[x,y]=om_xy(W*7+q+1);return`<rect x="${x-3}" y="${y-3}" width="106" height="86" rx="12" fill="none" stroke="#9fe0d0" stroke-width="8"/>`}).join('')}</g>`})};
/* I say the count, and put in tonight's card */
const countIt=(n,o,w)=>{const[h,t,e]=COUNT[n],r=Math.floor((n-1)/7),a=Math.max(0,Math.min(4,r-1));let on1=0;return byHand({W:800,H:660,bg:'#3c3a4c',box:[-10,Math.max(-16,a*86-8),820,298],say:w||`<span class="he" style="display:block;text-align:center;font-size:21px;line-height:1.5">${h}</span><span style="display:block;text-align:center">${t}</span>`,sub:w?'':e,
 back:()=>om_wall+om_board(o,on1?n:n-1,n),things:()=>on1?[]:[{k:'count',x:om_xy(n)[0]-4,y:om_xy(n)[1]-4,w:108,h:90,dot:0,name:`I count, and put in card ${n}`,tap:ui=>{if(ui.busy)return;ui.busy=1;on1=1;A.page();ui.draw();setTimeout(()=>{A.good(4);ui.done()},900)}}]})};
/* the words go under the picture, so that nothing covers it */
const under=(t,sub,b)=>{const q=pickOne('','',b);if($('#panel .list')){$('#panel').insertAdjacentHTML('afterbegin',`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`);shulFit()}return q},
 /* the same, and I tap a place in the picture */
 spot=(t,sub,tps)=>{const sv=$('#shul svg');$$('#shul .tp').forEach(e=>e.remove());if(sv)sv.insertAdjacentHTML('beforeend',tps);const q=pickOne('','',[]);if(!rewinding()){$('#panel').innerHTML=`<p class="und" role="status" style="margin-bottom:2px">${t}${sub?`<small>${sub}</small>`:''}</p>`;shulFit&&shulFit()}return q.then(v=>{$$('#shul .tp').forEach(e=>e.remove());return v})};

/* ---- the days that have a name ---- */
const DAY6={get 9(){return S.who==='w'?'Supper at Noa’s':'Supper at Ezra’s'},12:'Yom HaShoah',18:'Yom HaZikaron',19:'Yom HaAtzmaut',33:'Lag BaOmer',43:'Yom Yerushalayim'};
/* which days a community keeps as sad days. First part: Pesach to Lag BaOmer. Second: Rosh Chodesh Iyar until three days before Shavuot (Zemanim 3:2, 3:4 and 3:5) */
const SAD={a:n=>n<33,b:n=>n>14&&n<47&&n!==33},PART={a:'The first part',b:'The second part'};
const whyNot=(n,need)=>n<8?`Day ${n} is still Pesach. There are no weddings on the festival.`:n%7===0?`Day ${n} is Shabbat.`:need.some(k=>SAD[k](n))?`Day ${n} is in the sad weeks for ${need.length>1?'one of them':'her community'}.`:'';
/* a friend is looking for a day. I look at the calendar the way each community keeps it, and choose any day that's free */
const findDay=(q,need,start)=>{let k=start,t=0,bad=[],ring='';const col=n=>n<8?'#e8e0cc':SAD[k](n)?'#4a5078':'#fffaf0';
 return byHand({W:800,H:800,bg:'#e9d9bd',box:[0,0,800,796],say:q,back:()=>`<path d="M-900 -900h2600v3000h-2600z" fill="#e9d9bd"/><path d="M14 112h784v684h-784z" fill="#3a241740"/><path d="M6 102h788v686h-788z" fill="#f6f2ea" stroke="#3a2417" stroke-width="4"/>${['S','M','T','W','T','F','Sh'].map((d,i)=>`<text x="${71+i*110}" y="140" font-size="30" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="600" fill="#565b78">${d}</text>`).join('')}`,
 things:()=>[...['a','b'].map((j,i)=>({k:'k'+j,x:10+i*394,y:6,w:386,h:90,dot:0,name:PART[j]+' of the Omer is sad',art:`<path d="M${14+i*394} 102V34q0 -22 22 -22h334q22 0 22 22V102z" fill="${j===k?'#4a5078':'#d8cdb4'}" stroke="#3a2417" stroke-width="4"/><text x="${203+i*394}" y="68" font-size="33" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="600" fill="${j===k?'#fff':'#3a2417'}">${PART[j]}</text>`,tap:ui=>{A.page();k=j;ui.draw()}})),
  ...[...Array(49)].map((_,i)=>{const n=i+1,x=18+(i%7)*110,y=152+Math.floor(i/7)*90,f=col(n),free=t>2&&!whyNot(n,need);return{k:'n'+n,x,y,w:105,h:85,dot:0,name:`Day ${n}${DAY6[n]?', '+DAY6[n]:''}`,art:`<rect x="${x}" y="${y}" width="105" height="85" rx="8" fill="${free?'#ffe08a':f}" stroke="${free?'#c98a1c':'#3a2417'}" stroke-width="${free?6:2}"/><text x="${x+52}" y="${y+56}" font-size="38" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="600" fill="${f==='#4a5078'&&!free?'#fff':'#1d2140'}" opacity="${bad.includes(n)?.45:1}">${n}</text>${bad.includes(n)?`<path d="M${x+20} ${y+64}L${x+85} ${y+20}" stroke="#c42f3c" stroke-width="6" stroke-linecap="round"/>`:''}`,
   tap:ui=>{if(ui.busy)return;const w=whyNot(n,need);if(!w){ui.busy=1;ring=`<path pointer-events="none" d="M${x+6} ${y+48}q-4 -46 48 -46q54 0 50 44q-4 42 -54 40q-44 -2 -40 -44" fill="none" stroke="#c42f3c" stroke-width="8" stroke-linecap="round"/>`;A.noise(2400,.3,.08,0,.9);ui.draw();setTimeout(()=>{A.good(3);ui.done(n)},700);return}
    helped('omer');t++;bad.push(n);if(need.length===1&&t>1)k=need[0];ui.say(w+(t>2?' The free days are shining now.':t>1?(need.length>1?' I need a day that’s light on both calendars.':' The dark squares are the sad days.'):''),'',1);ui.draw()}}})],front:()=>ring}).then(Number)};
/* where the flags hang in shul, from the men's side and from the women's */
const FLAG6={m:[590,846,420,116],w:[14,846,420,116]};
/* a telephone, as big as my hand. tiles: what is on its screen */
const om_phone=(x,y,h,inner)=>`<g transform="translate(${x} ${y}) scale(${h/600})"><rect x="8" y="12" width="330" height="600" rx="44" fill="#3a241744"/><rect width="330" height="600" rx="44" fill="#1c1d26" stroke="#3a2417" stroke-width="4"/><rect x="16" y="18" width="298" height="564" rx="30" fill="#eef1f7"/><rect x="118" y="30" width="94" height="18" rx="9" fill="#1c1d26"/>${inner}</g>`,
 om_t=(x,y,t,z=30,c='#1d2140',w=600)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="${w}" fill="${c}">${t}</text>`,
 om_desk='<path d="M-900 -900h2600v3200h-2600z" fill="#8a6440"/><path d="M-900 130h2600M-900 380h2600M-900 640h2600" stroke="#6e4d30" stroke-width="5"/>',
 om_face=(k,x,y,r)=>`<clipPath id="f6${k}"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}"/></clipPath><image href="${IMG['av_'+k]}" x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" clip-path="url(#f6${k})" preserveAspectRatio="xMidYMid slice"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="none" stroke="#3a2417" stroke-width="4"/>`,
 om_clockS=(x,y,r)=>`<g stroke="#3a2417" stroke-width="5" stroke-linecap="round"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="#fffaf0"/><path d="M${x} ${y}V${y-r*.62}M${x} ${y}L${x+r*.45} ${y+r*.2}" fill="none"/><path d="M${x-r*.9} ${y-r*.75}l${r*.3} -${r*.3}M${x+r*.9} ${y-r*.75}l-${r*.3} -${r*.3}" stroke-width="12"/></g>`;

function omer(a){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w';let q;
 const me=(H=470)=>{const[w,h]=META[S.who+'_stand'],x=880;return`<ellipse cx="${x}" cy="762" rx="82" ry="11" fill="#0a0f2a66"/>${pic(S.who+'_stand',x-H*w/h/2,762-H,H*w/h,H)}`},
  /* my board hangs on the living room wall, and shows the evenings I have counted */
  onWall=()=>`<path d="M716 262v14" stroke="#3a2417" stroke-width="5" stroke-linecap="round"/><g transform="translate(664 274) scale(.13)">${om_board(o,o.cur||0)}</g>`,
  BOARD=()=>TP('board',644,258,144,118,'My Omer calendar, on the wall'),DOOR=()=>TP('door',1030,180,125,470,'The front door'),SEAT=()=>TP('seat',60,480,200,130,'The window seat'),
  home=(t=1170,n='_n',x='',z=[820,480,640,560])=>{S.t=t;easel(1200,800,720,roomPic('living',n)+(o.out?'':onWall())+me()+x);const fit=shulFit;/* the part I need stays between the words and the buttons */shulFit=()=>{const c=$('#cap').getBoundingClientRect(),q=$('#panel'),e=q.getBoundingClientRect(),a=$('#cap').innerText&&c.height?c.bottom+6:62,b=q.innerHTML&&e.height?e.top-6:vh-90;Z=[z[0],z[1],Math.max(z[3]||560,(b-a)*z[2]/vw)];fit()};shulFit()},
  all=[610,440,1150,560],
  ring6=x=>`<g stroke="#ffc75e" stroke-width="5" fill="none" stroke-linecap="round"><path d="M828 524q-14 24 0 48M812 514q-20 34 0 68M932 524q14 24 0 48M948 514q20 34 0 68"><animate attributeName="opacity" values="1;.2;1" dur=".7s" repeatCount="indefinite"/></path></g>${TP('phone',810,470,140,160,'My phone, in my pocket')}`,
  tapOn=async(c,s='')=>{const r=await pickOne(c,s,[]);if(!gone())$$('#shul .tp').forEach(e=>e.remove());return r},
  noas=(t,n,x='')=>{S.t=t;const[w,h]=META['noa'+n];view('nr_kit',450,`<g>${pic('noa'+n,345,560,540*w/h,540)}</g>${x}<rect width="900" height="1350" fill="#141a45" opacity=".3"/>`);lookAt(450,780,1050)},
  /* Daniel has supper with Ezra, just the two of us, in Ezra's kitchen: the night kitchen turned the other way round, with soup on the table */
  ezras=(t,n,done)=>{S.t=t;const[w,h]=META['ez'+n],H=500,bowl=x=>`<ellipse cx="${x}" cy="640" rx="74" ry="20" fill="#f4efe4" stroke="#3a2417" stroke-width="4"/><ellipse cx="${x}" cy="636" rx="54" ry="12" fill="${done?'#e6decd':'#d99a3a'}"/>`;easel(1200,800,600,`<g transform="translate(1200 0) scale(-1 1)">${roomPic('kit')}</g>`+pic('ez'+n,600-H*w/h/2,210,H*w/h,H)+`<path d="M180 560H1020V900H180z" fill="#8a6440" stroke="#3a2417" stroke-width="6"/><path d="M188 580H1012" stroke="#b98e5c" stroke-width="9"/>`+bowl(420)+bowl(780)+'<rect x="-900" y="-900" width="3000" height="2600" fill="#141a45" opacity=".25" pointer-events="none"/>');Z=[600,480,640];shulFit()},
  /* supper on the ninth evening: whose it is */
  sup=W?noas:ezras,pal=W?'Noa':'Ezra',
  /* we sit down to it. Ezra's table isn't painted yet, so for Daniel the plain table stands in */
  supper=async(food,mid)=>{const r=await meal({at:W?'noa':'home',bread:'loaf',food,mid,teach:1,k:'omer',men:W?0:1,...(W?{}:{mayim:'Ezra'})});return!r||r.left},

  next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:650);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  night=async(n,br,c,s='',why=br?'':'I missed a whole day, so I count to the end without the bracha.')=>{await ready(n,br,o,c||'',s,why);if(gone())return;if(br){cap('');await sayIt('omer');if(gone())return}await countIt(n,o);if(gone())return;o.cur=n};

 /* ---- the ninth evening: whether I count, and when, is up to me ---- */
 const ninth=async()=>{o.nine='';await next(()=>{o.cur=8;home(1020,'')});if(gone())return;A.buzz();
  await chatWith(pal,W?AV.friend:['E','#7a4a2c','ezra'],'Do you want to come for supper tonight? Come at five, while it’s still light.',[{th:'',o:[['I’d love to','Come hungry.']]}],'Put it away');if(gone())return;
  home(1020,'',BOARD()+DOOR()+SEAT(),all);q=await tapOn('Tonight is a new day of the Omer, and I can only count after dark.',`I can take the calendar to ${pal}, sit at home until it’s dark, or go now and count when I get back.`);if(gone())return;A.tick();q={board:'bag',seat:'stay',door:'late'}[q];
  if(q==='stay'){await next(()=>home(1130));if(gone())return;await night(9,1,'It’s dark now.');if(gone())return;o.nine='c';await next(()=>sup(1185,1));if(gone())return;await okay(pal+': “There you are. I kept you a plate.”','I missed the beginning, and the soup.','Sit down');if(gone())return;if(await supper(['chick']))return;sup(1230,1);await okay('','','Go home');return}
  if(q==='bag'){o.out=1;await next(()=>sup(1025,1));if(gone())return;await okay(pal+': “Come in. Is that a calendar?”','','“For tonight’s count.”');if(gone())return;S.t=1070;
   /* the soup, the count, and then the chicken */
   if(await supper(['soup','chick'],{then:['chick'],go:async set=>{await next(()=>sup(1130,1,W?'':1));if(gone())return;await okay(pal+': “It’s dark now, and I haven’t counted either.”','We stand up between the soup and the chicken.','Count together');if(gone())return;await night(9,1,'We’ve put the calendar up on the counter.');if(gone())return;o.nine='c';await next(()=>sup(1135,1,W?'':1));if(gone())return;
    await okay(pal+': “I’m putting mine on the fridge tomorrow.”','','Sit down again');if(gone())return;S.t=1140;await next(set)}}))return;
   await next(()=>sup(1200,3,W?'':1));if(gone())return;await okay('','','Go home');o.out=0;return}
  await next(()=>sup(1025,1));if(gone())return;await okay(pal+': “Come in. It’s all ready.”','','Sit down');if(gone())return;if(await supper(['soup','chick']))return;
  await next(()=>sup(1215,3));if(gone())return;
  if(o.rem==='card')await okay('There was something I wanted to do tonight. What was it?','','I’ll remember later');
  else{if(o.rem==='alarm'){A.buzz();q=await byHand({W:800,H:640,bg:'#8a6440',box:[140,10,520,620],say:'My phone buzzes in my bag.',back:()=>om_desk+om_phone(235,16,600,om_t(165,110,'20:15',64)+om_clockS(165,210,46)+om_t(165,318,'Count the Omer',32)),
     things:()=>[['now','Count now','#2f7a56',352],['no','Later','#565b78',462]].map(([k,t,c,y])=>({k,x:262,y:y+6,w:278,h:96,dot:0,name:t,art:`<rect x="266" y="${y+16}" width="268" height="84" rx="42" fill="${c}"/>${om_t(400,y+70,t,34,'#fff')}`,tap:ui=>{A.tick();ui.done(k)}}))})}
   else q=await pickOne(pal+': “We said we’d remind each other. Have you counted?”','',[['now','“Not yet. Let’s count now.”'],['no','“I’ll do it at home.”']]);if(gone())return;
   if(q==='now'){await night(9,1,'We stand up to count.');if(gone())return;o.nine='c';await okay('','','Go home');return}}
  if(gone())return;await next(()=>home(1405,'_n',BOARD()+SEAT(),all));if(gone())return;
  q=await tapOn('I’m home, and it’s late. I could lie down for a minute.','Tonight’s pocket is still empty.');if(gone())return;
  if(q==='board'){await night(9,1,'It’s late, but it’s still night.');if(gone())return;o.nine='c';return}
  A.cloth();await next(()=>home(430,'',BOARD()+DOOR()));if(gone())return;A.bird();
  q=await tapOn('It’s light outside. I fell asleep on the window seat, in my clothes.','I’m late for work, and the pocket is still empty.');if(gone())return;
  if(q==='board'){o.nine='h';await night(9,0,'The night has gone, but the day hasn’t.','','In the day I count without the bracha.');if(gone())return;await okay('I counted it in the day, so I haven’t missed it.','','Off to work');return}
  A.door();await next(()=>home(1140,'_n',BOARD()));if(gone())return;o.nine='g';A.tone(220,.5,.1);await tapOn('It’s dark, and I’ve just remembered. Yesterday’s pocket stays empty.','I missed a whole day. I don’t stop: I carry on counting to the end, without the bracha.')};

 /* ---- Yom HaShoah: two places, and I can only be at one. The words here are ours, and Sam reads them first ---- */
 const shoah=async()=>{await next(()=>home(1095));if(gone())return;
  o.sho=await byHand({W:800,H:640,bg:'#8a6440',box:[20,6,760,628],say:'Tonight is Yom HaShoah. There are two places I could be, and I can’t be at both.',back:()=>om_desk,
   things:()=>[{k:'com',x:30,y:30,w:360,h:580,name:'The notice: the community’s ceremony',art:`<path d="M46 46h340v560h-340z" fill="#3a241755"/><path d="M36 34h340v560h-340z" fill="#f6f2ea" stroke="#3a2417" stroke-width="4"/>${[0,1,2,3,4,5].map(i=>`<path d="M${76+i*52} 200c15 -20 17 -34 0 -60c-17 26 -15 40 0 60z" fill="#e6a23c" stroke="#8a4a1c" stroke-width="3"/><path d="M${64+i*52} 204h24v34h-24z" fill="#8d8a88" stroke="#3a2417" stroke-width="3"/>`).join('')}${om_t(206,110,'Yom HaShoah',42)}${om_t(206,330,'The community',33)}${om_t(206,372,'remembers',33)}${om_t(206,470,'19:30, outside,',30,'#565b78',400)}${om_t(206,510,'at the memorial',30,'#565b78',400)}`,tap:ui=>{A.page();ui.done('com')}},
    {k:'sal',x:440,y:30,w:330,h:580,name:'Noa’s message: Zikaron BaSalon',art:om_phone(452,34,560,om_face('noa',165,140,56)+om_t(165,250,'Noa',34)+'<rect x="32" y="278" width="266" height="238" rx="22" fill="#fff" stroke="#c9ccd6" stroke-width="3"/>'+['Zikaron BaSalon','tonight, at my','place. There will','be ten of us.'].map((t,i)=>om_t(165,326+i*46,t,29,'#1d2140',i?400:600)).join('')),tap:ui=>{A.tick();ui.done('sal')}}]});if(gone())return;
  if(o.sho==='com'){await next(memorial);if(gone())return;
   await spot('The whole community has come together to remember the victims of the Holocaust, and to honour its heroes.','Survivors and their families light six flames.',TP('ok',240,520,520,120,'The six flames'));if(gone())return;
   q=await spot('Someone begins to read names.','I can look at the flames and listen, or look at who’s around me.',TP('nam',240,520,520,290,'The flames, while I listen')+TP('ppl',80,900,840,300,'The people around me'));if(gone())return;
   await under(q==='nam'?'They read them slowly. Some of the names have the same surname, one after another.':'The boy in front of me is holding his grandfather’s hand.',q==='nam'?'A family.':'',[['ok','We go out quietly',1]]);if(gone())return}
  else{/* quiet: every tap here does one small thing, and none of them can be wrong. Her living room and the album are painted */
   const salon=(lit,pages=1)=>`<image href="${IMG.zik}" width="768" height="1152"/>${lit?'<ellipse class="gl7" cx="379" cy="750" rx="150" ry="150" fill="#ffc75e" pointer-events="none"/>':pic('zik_out',330,698,98,130)}${pages?`<g style="mix-blend-mode:multiply" opacity=".9">${pic('zik_p1',296,538,92,94)}${pic('zik_p2',402,538,92,94)}</g>`:''}`,
    sit=(c,s,things,lit=1)=>{let on1=lit;return byHand({W:768,H:1152,bg:'#d9a877',box:[10,350,748,660],say:c,sub:s,back:()=>salon(on1),things:()=>on1&&!lit?[]:things.map(z=>({...z,tap:ui=>{if(ui.busy)return;if(z.k==='cand'){ui.busy=1;on1=1;A.fire&&A.noise(1800,.12,.05);ui.draw();setTimeout(()=>ui.done('cand'),1500)}else{A.page();ui.done(z.k)}}}))})};
   await next(()=>{S.t=1155;easel(768,1152,384,salon(0))});if(gone())return;
   /* a true story. Fred Lessing and his bear: yadvashem.org/artifacts/featured/teddy-bear-fred-lessing. Only what the sources agree on */
   await sit('Ten of us are sitting close together. Noa asks me to light the candle.','Zikaron BaSalon means “remembrance in the living room”.',[{k:'cand',x:326,y:690,w:106,h:140,name:'The candle'}],0);if(gone())return;
   await sit('Noa: “Fred Lessing was a little Jewish boy in Delft, in Holland. The Nazis were taking Jews away to be killed, so in 1942 his family left home to hide.”','She holds out her album.',[{k:'album',x:280,y:522,w:238,h:132,name:'Noa’s album'}]);if(gone())return;
   {const page=(i,c,s,things,corner)=>byHand({W:600,H:640,bg:'#d9a877',box:[6,6,588,628],say:c,sub:s,back:()=>`<path d="M-900 -900h2400v2600h-2400z" fill="#7a5236"/><path d="M26 34h566v592h-566z" fill="#3a241766"/><path d="M14 18h572v596h-572z" fill="#6b4a2c" stroke="#3a2417" stroke-width="5"/>${pic('zik_p'+i,20,24,560,584,'preserveAspectRatio="none"')}`,
      things:()=>[...things,{k:'turn',x:440,y:470,w:146,h:146,name:corner,art:'<path d="M580 530V608H498Q520 600 530 580Q560 570 580 530z" fill="#e9d3a8" stroke="#8a6440" stroke-width="3.5"/>',tap:ui=>{A.page();ui.done('turn')}}]});
    await page(1,'Noa: “He took his teddy bear with him, inside his coat.”','',[],'The next page');if(gone())return;
    await page(2,'It’s a small bear, and its head doesn’t match.','',[{k:'head',x:180,y:110,w:210,h:150,name:'The bear’s head',tap:ui=>ui.say('Noa: “A dog tore its head off. So Fred’s mother cut a piece from his own jacket, and sewed the bear a new one.”')},{k:'bear',x:160,y:280,w:270,h:190,name:'The bear',tap:ui=>ui.say('Noa: “It went with him from one hiding place to the next. It’s the only thing he still had from when he was small.”')}],'The next page');if(gone())return;
    await page(3,'Noa: “It’s at Yad Vashem now, the museum in Yerushalayim. Fred lived, and grew up, and many years later he gave it to them.”','',[],'Close the album, and pass it on');if(gone())return}
   await sit('About a million and a half Jewish children were killed.','I pass the album to the person next to me.',[{k:'pass',x:505,y:385,w:190,h:300,name:'The person next to me'}]);if(gone())return;
   await okay('We each say one name before we go home.','','Thank you, Noa');if(gone())return}
  await next(()=>home(480,''));if(gone())return;A.buzz();
  await okay(o.sho==='com'?'Noa: “There were ten of us, and one candle.”':'Ezra: “There were hundreds of us, standing outside in the cold. They lit six flames, and then they read the names.”','They were at the other one. I ask, and I hear a little about it.','The days go on')};

 /* ---- Yom HaAtzmaut. Three friends ask me, and each of them means it. Each one speaks for what they do, and nobody speaks about the others.
    The game shows how communities keep the day, and doesn't tell anyone which to choose (team/designs/the-omer-lived.md, book 5.12, Zemanim 4:1) ---- */
 const atz=async()=>{await next(()=>home(1075));if(gone())return;A.buzz();
  await kept(()=>new Promise(f=>{cap('');panel('<p class="und" style="margin:0 2px 6px">Yom HaAtzmaut is tonight.</p>'+[['ezra','Ezra','You’ve never been to our tefillah chagigit! The whole shul sings. I’ll keep you a seat.'],['dovi','Dovi','We daven as usual, and then a few of us learn about the Land of Israel. I’d love you to come.'],['noa','Noa','I’m making falafel, and everyone’s coming. There’ll be Israeli songs. Bring a chair!']].map(([,n,t])=>`<p style="background:#fff;color:#1d2140;border-radius:14px;padding:6px 12px;margin:0 0 6px;font-size:15px;line-height:1.28"><b style="display:block">${n}</b>${t}</p>`).join('')+'<button class="btn" data-n>Put my phone down</button>',0);document.body.className='pan sh';shulFit();on('[data-n]',()=>{A.tick();$('#panel').innerHTML='';f(1)})}));if(gone())return;
  home(1080,'_n',DOOR()+TP('chair',600,500,142,205,'A chair, to bring to Noa’s')+TP('shelf',322,160,168,390,'A book, to learn with Dovi'),all);q=await tapOn('Where will I go?','A chair for Noa’s, a book to learn with Dovi, or straight out of the door to shul.');if(gone())return;A.tick();o.atz={door:'shul',chair:'eat',shelf:'learn'}[q];
  if(o.atz==='shul'){await next(()=>{S.t=1150;S.full=1;shulView();S.full=0;$('#shul svg').insertAdjacentHTML('beforeend',pic('flags',...FLAG6[S.who]))});if(gone())return;await spot(`The shul is full, with flags across the front. There’s a place for me next to ${W?'Leah':'Ezra'}.`,'',TP('me',W?-6:850,1150,W?146:150,190,'My place'));if(gone())return;standUp();A.cloth();
   await under('We sing our thanks to Hashem for the State of Israel, and we ask Him to look after it.',`${W?'Leah':'Ezra'}: “In the morning we say Hallel. My grandfather was there in 1948. He never missed it.”`,[['ok','Sing with them',1]])}
  else if(o.atz==='learn'){await next(()=>{S.t=1150;shulView()});if(gone())return;
   /* Bamidbar 33:53 and Tehillim 122:6, from Sefaria */
   const book=(head,he,en,c,s,after)=>{let n=0;return byHand({W:700,H:710,bg:'#7a5236',box:[14,16,676,674],say:c,sub:s,back:()=>rc_bookS(head,'',0,710),
    things:()=>[{k:'verse',x:96,y:180,w:478,h:250,dot:n?0:1,name:en,art:`${n?'<path d="M96 180h478v250h-478z" fill="#ffe2a0"/>':''}${he.map((t,i)=>rc_he(560,260+i*64,t,42)).join('')}${om_t(335,262+he.length*64,en,27,'#6b5a48',400)}`,tap:ui=>{n=1;[262,330,392].forEach((f,i)=>A.tone(f,.5,.06,i*.16,'triangle'));ui.say(after);ui.draw()}},{...rc_cover,dot:n?1:0,tap:ui=>{if(!n)return ui.say('I read it first.');A.page();ui.done()}}]})};
   await book('Bamidbar 33:53',['וְהוֹרַשְׁתֶּם אֶת הָאָרֶץ','וִישַׁבְתֶּם בָּהּ'],'“…and live in it”','We’ve davened Ma’ariv as usual, and opened our books.','','The Ramban says that living in the Land is a mitzvah in every generation.');if(gone())return;
   await book('Tehillim 122:6',['שַׁאֲלוּ שְׁלוֹם יְרוּשָׁלָיִם'],'Pray for the peace of Jerusalem','And then we say Tehillim.','','Dovi: “My sister’s in Bnei Brak, with six children. I say this one every day.”');if(gone())return}
  else{await next(()=>noas(1170,1));if(gone())return;await okay('Noa has made falafel.','','Sit down');if(gone())return;
   /* a drawing of the plate, until it is painted */
   MFOOD.om_falafel=[standIn('om_falafel',220,150,'<ellipse cx="110" cy="108" rx="104" ry="36" fill="#fffaf0" stroke="#3a5a86" stroke-width="6"/><g fill="#a8702e" stroke="#4a2c14" stroke-width="4">'+[[62,92],[110,84],[158,92],[86,66],[134,66],[110,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="24"/>`).join('')+'</g>'),200,'The falafel','shehakol'];
   const r=await meal({at:'friends',food:['om_falafel'],teach:1,k:'omer'});if(gone()||r.left)return;noas(1200,1);
   await okay('Many who keep this day put the sad customs aside for it, so tonight there’s music.','','Sing with them')}
  if(gone())return;o.day19=1};

 /* ---- the bonfire. Josh remembers how I answered him ---- */
 const fire6=async()=>{let n=0,pot=0;const scene=()=>{const[w,h]=META.josh_st,H=430;return bonfire()+`<g id="sp6"></g><ellipse cx="520" cy="1426" rx="70" ry="10" fill="#0a0f1a77"/>${pic('josh_st',520-H*w/h/2,1428-H,H*w/h,H)}<rect x="${520-H*w/h/2}" y="${1428-H}" width="0" height="0"/>`};
  await next(()=>{S.t=1185;easel(...META.bonf,310,scene());Z=[310,1110,760];shulFit()});if(gone())return;
  const flare=k=>{A.fire(1);A.noise(1400,.12,.2,0,.8);$('#sp6').innerHTML=`<ellipse class="gl6" cx="325" cy="1030" rx="${200+k*50}" ry="${260+k*60}" fill="#ffb347"/>`+[...Array(14+k*8)].map((_,i)=>`<circle class="spk" cx="${325+(Math.random()-.5)*150}" cy="${930+Math.random()*90}" r="${3+Math.random()*4}" style="--dx:${((Math.random()-.5)*280).toFixed(0)}px;animation-delay:${(i*.05).toFixed(2)}s"/>`).join('')},
   ST=[[100,1462,-2],[134,1434,6],[92,1404,-8]],PO=[[344,1474],[276,1466],[310,1436]],
   logS=([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cy="14" rx="76" ry="7" fill="#0a0f1a77"/><path d="M-76 -9L70 -13Q82 0 72 11L-74 10z" fill="#8a5c34" stroke="#2c1a0e" stroke-width="4"/><path d="M-10 -11l22 -26l12 4l-14 22z" fill="#7a4f2c" stroke="#2c1a0e" stroke-width="4"/><ellipse cx="71" cy="-1" rx="8" ry="11" fill="#d9a873" stroke="#2c1a0e" stroke-width="3"/></g>`,
   potS=([x,y])=>`<g transform="translate(${x} ${y}) scale(1.3)"><ellipse cy="16" rx="30" ry="6" fill="#0a0f1a77"/><ellipse rx="28" ry="19" fill="#c9ccd6" stroke="#3a3d48" stroke-width="4"/><path d="M-18 -4l12 -6l8 8l12 -8M-10 9l12 -4" fill="none" stroke="#eef1f7" stroke-width="4"/></g>`;
  const left6=m=>ST.slice(0,Math.max(0,m-n)).map(logS).join('')+PO.slice(0,Math.max(0,m-pot)).map(potS).join('');
  q=await byHand({W:META.bonf[0],H:META.bonf[1],bg:'#15130f',box:[10,880,600,625],say:'Lag BaOmer! On this day Rabbi Akiva’s students stopped dying.',sub:'There’s wood to throw on, and potatoes in foil for the coals. Josh is here too.',back:()=>scene()+left6(2),
   things:()=>[n<3?{k:'log'+(n+1),x:14,y:1376,w:200,h:120,name:'A branch',art:logS(ST[2-n])}:null,pot<3?{k:'pot'+(pot+1),x:232,y:1396,w:160,h:120,name:'A potato in foil',art:potS(PO[2-pot])}:null,
     n+pot?{k:'stay',x:0,y:880,w:110,h:400,name:'The people by the fire. I stay with them',tap:ui=>ui.done('stay')}:null,{k:'josh',x:455,y:1000,w:135,h:370,name:'Josh',tap:ui=>{A.step();ui.done('josh')}}],
   places:()=>({fire:[190,800,270,500,'The fire']}),drop:(k,p,ui)=>{if(k[0]==='l'){n++;setTimeout(()=>!gone()&&$('#sp6')&&flare(n),30);ui.say('The sparks fly up.')}else{pot++;A.noise(900,.15,.1);ui.say(pot===3?'All the potatoes are in. Now they need an hour.':'Into the coals.')}return true},
   });if(gone())return;
  easel(...META.bonf,310,scene()+left6(3));Z=[310,1180,640];shulFit();
  o.met=q==='josh';if(!o.met){q=await under({cross:'Josh looks at me once. He doesn’t say anything.',ask:'Josh lifts his hand and smiles. His father has come too.',fine:'Josh is laughing with somebody. The boxes are still in my hall.'}[o.josh],'',[...(o.josh==='ask'?[['dad','Go over and meet his father',1]]:[]),['ok','Stay until the fire is low',o.josh!=='ask']]);if(gone())return;if(q!=='dad')return;o.met=true}
  if(o.josh==='ask'){await under('Josh: “This is my father. He came home on Sunday.”','“You were the only one who asked.” Asking was my part of these weeks.',[['ok','Shake his father’s hand',1]]);return}
  if(o.josh==='cross'){q=await under('We both look at the fire. “Hi,” says Josh.','',[['sorry','“I was sharp with you. I’m sorry.”'],['nice','“Good fire.”']]);if(gone())return;o.made=q==='sorry';
   await under(q==='sorry'?'Josh: “My father was in hospital. I didn’t know how to say it.”':'“Yes,” he says. After a while he goes to find his coat.',q==='sorry'?'On the day the students stopped dying, we’ve put it right between us.':'',[['ok',q==='sorry'?'Stay with him':'Go home',1]]);return}
  q=await under('Josh: “You said it was no problem. Was it?”','',[['true','“It was, a bit.”'],['no','“No, really.”']]);if(gone())return;o.made=q==='true';
  await under(q==='true'?'Josh: “Thank you for telling me. My father was in hospital. I’ll come on Sunday, with the bakkie.”':'“Good,” he says, and looks away. The boxes are still in my hall.',q==='true'?'These weeks ask us to treat one another with respect. Telling him the truth was mine.':'',[['ok','Go on',1]])};

 a=await pickUp('omer','I was in the middle of the Omer.',a,5);if(gone())return;
 /* the first night. It's still Yom Tov, so no phone */
 /* at the second seder I've already counted the first night (second-seder.js), so here I only put in its card. In practice the chapter begins with the first night, as it always did */
 if(await kept(()=>!LS.pr&&LS.get('omer1_'+S.who,0)?'1':'0')==='1'){o.cur=0;home(1000,'',BOARD());await tapOn('Last night, at the seder, we counted one. I have a board at home for the rest.','Forty-nine pockets, and a row is a week.');if(gone())return;await countIt(1,o,'We’ve counted this one already. I turn it over, and tonight there’ll be another.');if(gone())return;o.cur=1}
 else{o.cur=0;home(1170,'_n',BOARD());await tapOn('It’s the second night of Pesach, and it’s dark outside. Tonight I begin to count.',W?'Women don’t have to count the Omer. I’ve chosen to, and by Ashkenazi custom I may say the bracha.':'');if(gone())return;
 await night(1,1,'I stand up. Every pocket is empty, and tonight the first card goes in.','My siddur is on the shelf.');if(gone())return}
 await next(()=>home(1000,''));if(gone())return;
 o.rem=await byHand({W:800,H:640,bg:'#eadfca',box:[14,10,772,610],say:'One day, and forty-eight to go. The first days of Pesach are over. How will I remember every evening?',
  back:()=>'<path d="M-900 -900h2600v3200h-2600z" fill="#eadfca"/><path d="M-900 540h2600v1600h-2600z" fill="#b98552" stroke="#3a2417" stroke-width="5"/><path d="M-900 572h2600" stroke="#94683a" stroke-width="5"/><ellipse cx="200" cy="566" rx="170" ry="14" fill="#3a201055"/><ellipse cx="582" cy="566" rx="190" ry="14" fill="#3a201055"/>'+om_phone(50,16,550,''),
  things:()=>[{k:'alarm',x:76,y:84,w:250,h:210,name:'An alarm on my phone',art:om_clockS(201,160,56)+om_t(201,268,'An alarm',32),tap:ui=>{A.buzz();ui.done('alarm')}},{k:'noa',x:76,y:308,w:250,h:216,name:`${W?'Noa':'Ezra'} and I remind each other`,art:om_face(W?'noa':'ezra',201,390,58)+om_t(201,496,(W?'Noa':'Ezra')+' and I',32),tap:ui=>{A.tick();ui.done('noa')}},
   {k:'card',x:390,y:240,w:390,h:330,name:'My calendar, where I’ll see it',art:`<g transform="translate(396 256) scale(.48)">${om_board(o,1)}</g>`,tap:ui=>{A.tick();ui.done('card')}}]});if(gone())return;
 /* the eighth: a question that's easy to answer too quickly (Zemanim 2:10) */
 await next(()=>{o.cur=7;home(1170,'_n',ring6())});if(gone())return;A.buzz();await tapOn('The eighth evening. My phone buzzes.');if(gone())return;
 const say8=await chatWith('Ezra',['E','#7a4a2c','ezra'],'Quick question! Which day of the Omer is it tonight?',[{th:'I haven’t counted yet.',o:[['Tonight is eight days: one week and one day','Thanks! Going to count now.'],['Last night was seven','Clever! So tonight I know.'],['I’ll tell you in a minute','No need, I’ve found it on the shul calendar. Thanks!']]}],'Put it away');if(gone())return;
 o.trap=/^Tonight/.test(say8);o.cur=8;
 if(o.trap){await okay('Oh. I’ve just told Ezra the days and the weeks, so I’ve already counted.','I can’t say the bracha tonight any more. People often say last night’s number instead. Tomorrow I say the bracha as usual.','I’ll remember that')}
 else await night(8,1,'I work out the number before I say the bracha.','Each full row is a week. I tap the rows, and then the days left over.');if(gone())return;
 await ninth();if(gone())return;
 if(o.nine==='h'){await next(()=>home(1170,'_n',BOARD()));if(gone())return;await tapOn('It’s evening again. I counted yesterday in the day.');if(gone())return;await night(10,1,'Do I say the bracha tonight?','I open my siddur for it, or go straight to the card.','I counted in the day, so I haven’t missed any. I carry on with the bracha.');if(gone())return}
 if(o.nine==='g'){await night(10,0,'And tonight I count the tenth.');if(gone())return}
 await shoah();if(gone())return;
 /* a message on an ordinary morning */
 await next(()=>home(500,'',ring6()));if(gone())return;A.buzz();await tapOn('My phone buzzes.');if(gone())return;
 const j=await chatWith('Josh',['J','#4b5fb5','josh'],'Sorry, I can’t help you with those boxes today after all.',[{th:'It’s the third time he’s cancelled. In these weeks we remember students who didn’t treat one another with respect.',o:[['That’s the third time. Forget it.','OK.'],['I was counting on you. Is everything all right?','Not really. My father’s in hospital. I should have told you.'],['No problem!','You’re a star.']]}],'Put it away');if(gone())return;
 o.josh=/^That/.test(j)?'cross':/^I was/.test(j)?'ask':'fine';
 /* the eighteenth */
 await next(()=>{o.cur=17;home(1170,'_n',BOARD())});if(gone())return;await tapOn('The eighteenth evening.');if(gone())return;await night(18,markOf(o,18)==='c','Two weeks have gone, and a bit.');if(gone())return;
 await next(()=>home(1175,'_n',ring6()));if(gone())return;A.buzz();await tapOn('My cousin Tal is ringing, from Haifa.');if(gone())return;
 home(1175,'_n',TP('st',800,300,160,460,'Me, standing still'));q=await pickOne('It’s Yom HaZikaron, the day for Israel’s fallen soldiers and victims of terror.','“The siren’s about to start,” she says. “Everyone stands still.”',[['who','“Who are you thinking of?”']]);if(gone())return;$$('#shul .tp').forEach(e=>e.remove());
 if(q==='st'){A.siren();cap('I stand up in my living room, and I hear it down the phone.','');$('#panel').innerHTML='';await kept(()=>wait(5200));if(gone())return;await okay('','','Thank you, Tal')}
 else await okay('“A boy from my class,” she says.','','I’m glad you told me');if(gone())return;
 await atz();if(gone())return;
 /* the two parts of the Omer, and a day for a wedding */
 await next(()=>home(620,''));if(gone())return;A.buzz();
 await chatWith('Noa',AV.friend,'Help! Two of my cousins are getting married, and they both want a band. Can you find them days before Shavuot?',[{th:'It depends which sad weeks they keep.',o:[['Which part of the Omer do they keep?','Shira’s community keeps the first part, until Lag BaOmer. Dina’s keeps the second part, from Rosh Chodesh Iyar until just before Shavuot.']]}],'Look at my calendar');if(gone())return;
 const d1=await findDay('Shira’s community keeps the first part. Which day could she have?',['a'],'b');if(gone())return;
 const d2=await findDay(`Day ${d1} for Shira. Dina’s community keeps the second part. Which day for her?`,['b'],'a');if(gone())return;
 A.buzz();await okay('Noa: “They’ve just had a better idea. One big wedding! Is there a day that works for both?”','','Look again');if(gone())return;
 o.day=await findDay('One day that’s free for both communities.',['a','b'],'a');if(gone())return;
 await okay(o.day===33?'Noa: “Lag BaOmer! Of course. With a bonfire.”':`Noa: “Day ${o.day}! That’s nearly Shavuot.”`,'','Mazal tov!');if(gone())return;
 /* Lag BaOmer */
 await next(()=>{o.cur=32;home(1110,'_n',BOARD())});if(gone())return;await tapOn('Another evening.');if(gone())return;await night(33,markOf(o,33)==='c','The thirty-third night.');if(gone())return;
 await fire6();if(gone())return;
 await haircut(next,gone);if(gone())return;
 await next(()=>{o.cur=48;home(1170,'_n',BOARD())});if(gone())return;await tapOn('One card is left.');if(gone())return;await night(49,markOf(o,49)==='c','The last night.');if(gone())return;
 /* my own forty-nine days. I can go back to an evening, and live it the other way */
 const again={9:ninth,12:shoah,19:atz,33:fire6};
 for(;;){S.t=1200;o.cur=49;o.out=0;const n=+await byHand({W:800,H:730,bg:'#3c3a4c',box:[-10,-16,820,742],say:'Forty-nine days. These are mine.',sub:'Tap a shining day to go back and choose differently.',back:()=>om_wall+om_board(o,49)+[['#f3b93a','with the bracha',34],['#f4ead0','without',392],['#d6974a','missed',604]].map(([c,t,x])=>`<rect x="${x}" y="668" width="42" height="36" rx="7" fill="${c}" stroke="#1c1b26" stroke-width="3"/><text x="${x+54}" y="697" font-size="32" font-family="Lexend,sans-serif" fill="#f3ecdc">${t}</text>`).join(''),
   things:()=>[...Array(49)].map((_,q)=>{const i=q+1,[x,y]=om_xy(i);return{k:'n'+i,x:x-3,y:y-3,w:106,h:86,dot:0,name:`Day ${i}${DAY6[i]?', '+DAY6[i]:''}`,art:again[i]?`<rect class="om6s" x="${x-2}" y="${y-2}" width="104" height="84" rx="11" fill="none" stroke="#fff" stroke-width="14"><animate attributeName="opacity" values="1;.35;1" dur="1.8s" repeatCount="indefinite"/></rect>`:'',tap:ui=>{if(again[i]){A.tick();return ui.done(i)}ui.say(DAY6[i]?`Day ${i}: ${DAY6[i]}.`:`Day ${i}.`,'Tap a shining day to go back and choose differently.')}}}),
   bar:()=>['On to Shavuot',ui=>ui.done(0)]});if(gone())return;
  if(!n)break;await again[n]();if(gone())return}
 yearEnd('Forty-nine days',[{c:'I counted every night.',h:'I forgot one night, and counted in the day.',g:'I missed a whole day, and I carried on to the end.'}[o.nine],
  o.sho==='com'?'On Yom HaShoah I stood with the whole community, and we remembered.':'On Yom HaShoah I sat with ten people and one candle.',
  o.met&&(o.josh==='ask'||o.made)?'On Lag BaOmer, Josh and I talked properly.':'Josh and I still have something to talk about.','Tomorrow night is Shavuot, when we received the Torah.'],'Live it again',()=>omer(1))})()}
/* the community's ceremony on Yom HaShoah, outside at the memorial. Everyone stands together, seen from the back */
const memorial=()=>{S.t=1155;const men=LOOKS.m.map((q,i)=>q[0]%2?-1:i).filter(i=>i>=0),row=(y,h,n,off,c)=>[...Array(n)].map((_,i)=>{const w=(i+off)%2?'w':'m',v=w==='m'?men[(i*5+off*3)%men.length]:(i*7+off*5)%26,k='k'+w+LOOKS[w][v][0]+c,W=h*.36,x=500+(i-(n-1)/2)*(1060/n)+((i*37+off*11)%17-8);return`<image data-cr="${w}|${v}|${c}" href="${IMG[k+'_x']||IMG[k]}" x="${x-W/2}" y="${y-h-((i*29)%5)*h*.014}" width="${W}" height="${h}"/>`}).join('');
 easel(1000,1500,500,`<image href="${IMG.view_n}" x="-500" y="-90" width="1600" height="1067" preserveAspectRatio="xMidYMid slice"/><path d="M-10 800Q500 740 1010 800V1510H-10z" fill="#27382f" stroke="#141f1c" stroke-width="5"/><path d="M400 1510L470 800H530L600 1510z" fill="#4b4a4c"/>
 <g id="six6"><path d="M250 812V640Q500 560 750 640V812z" fill="#8d8a88" stroke="#2b2a30" stroke-width="6"/><path d="M262 700H738M262 756H738M370 640V700M620 640V700M330 700V756M500 700V756M670 700V756M420 756V812M580 756V812" stroke="#6b686a" stroke-width="4"/><rect x="225" y="808" width="550" height="26" rx="4" fill="#a5a19d" stroke="#2b2a30" stroke-width="5"/>
 ${[0,1,2,3,4,5].map(i=>`<g transform="translate(${285+i*86} 590)"><path d="M-15 20H15L10 62H-10z" fill="#54525a" stroke="#1f1e26" stroke-width="4"/><g class="fl6" style="animation-delay:${1+i*1.3}s"><circle cy="-8" r="62" fill="#ffc75e" opacity=".2"/><path d="M0 -46c17 22 20 38 0 66c-20 -28 -17 -44 0 -66z" fill="#ffc75e" stroke="#c8661f" stroke-width="4"/></g></g>`).join('')}</g>
 ${row(985,205,10,0,'l')}${row(1075,250,9,1,'l')}<rect width="1000" height="1500" fill="#0d1236" opacity=".16"/>${row(1240,350,6,2,'l')}`);Z=[500,790,880];dressAll();shulFit()};
/* the painted bonfire */
const bonfire=()=>pic('bonf',0,0,...META.bonf);
/* the siren, heard down a phone */
A.siren=function(){if(!this.ctx)return;for(let i=0;i<10;i++){this.tone(392,.7,.035,i*.5,'sine');this.tone(394.5,.7,.03,i*.5,'triangle')}};
