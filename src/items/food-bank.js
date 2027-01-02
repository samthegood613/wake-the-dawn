/* ===== THE FOOD BANK: the Rambam's eight rungs, each one done =====
   Sam, 1 January 2027: "We can do some kind of food bank tzedakah scene where you go and help out, but I need something that's educational religiously beyond that."
   The design is team/designs/giving-eruv-school.md, section 9. Mrs Levin asks for hands on a Thursday, and not for money: that was on my phone (phone-dilemmas.js) and on payday.
   Nobody who takes a box is named, and nobody says what they haven't got.
   The source: Rambam, Mishneh Torah, Gifts to the Poor 10:7 to 10:14, from the highest to the lowest. The same list is in Shulchan Aruch, Yoreh De'ah 249:6 to 249:13.
   1  10:7   "נותן לו מתנה או הלואה או עושה עמו שותפות או ממציא לו מלאכה כדי לחזק את ידו עד שלא יצטרך לבריות לשאול"
   2  10:8   "הנותן צדקה לעניים ולא ידע למי נתן ולא ידע העני ממי לקח". Near it is giving to a fund, if the one in charge is trustworthy and wise
   3  10:9   "שידע הנותן למי יתן ולא ידע העני ממי לקח", as the great Sages who left money in doorways in secret
   4  10:10  "שידע העני ממי נטל ולא ידע הנותן", as the great Sages who tied coins in their sheets and threw them behind their backs, so that nobody would be ashamed
   5  10:11  "שיתן לו בידו קודם שישאל"
   6  10:12  "שיתן לו אחר שישאל"
   7  10:13  "שיתן לו פחות מן הראוי בסבר פנים יפות"
   8  10:14  "שיתן לו בעצב"
   10:4 With a sour face even a thousand gold coins lose their merit, and I give with a pleasant face. 10:5 If I have nothing, I say kind words.
   Peninei Halacha, Likutim B 6:3: it is better to give through people who are wise and honest, and know how to help, and sometimes the help is finding work */
YEAR.bank={n:'An afternoon at the food bank',s:'Packing boxes for Shabbat, and eight ways to give',b:'The Rambam',src:'Gifts to the Poor 10:7 to 10:14',c:'#8a6a2f',own:1,p:[],go:a=>foodBank(a)};
const RUNG=[,
 {p:['He has work now,','and needn’t ask'],t:'A gift, a loan, a partnership or a job, so that somebody stands on his own feet and doesn’t need to ask.',n:7},
 {p:['I don’t know who gets it,','they don’t know who gave'],t:'Giving to a tzedakah fund is close to this, when the person in charge is honest and wise.',n:8},
 {p:['I know who gets it,','they don’t know who gave'],t:'Great Sages used to go in secret and leave money in people’s doorways.',n:9},
 {p:['They know who gave,','I don’t know who took'],t:'Great Sages tied coins in a cloth and threw it over their backs, so that people could take without being ashamed.',n:10},
 {p:['I put it in his hand','before he asks'],t:'I give before anybody has to ask me.',n:11},
 {p:['I give','after I’m asked'],t:'Somebody asks, and I give what’s needed.',n:12},
 {p:['I give less than is needed,','with a pleasant face'],t:'It isn’t enough, and I give it kindly.',n:13},
 {p:['I give with sadness'],t:'The lowest rung. It’s on the ladder, and it’s still tzedakah.',n:14}];
const NTHR=['','top','second','third','fourth','fifth','sixth','seventh','lowest'];
/* the grain of the boards, all the way down a tall screen: a floor or a table that is drawn in code goes on below the picture */
const grainFB=(y0,c)=>[...Array(64)].map((_,i)=>{const x=-420+(i*197)%1640,y=y0+14+(i*61)%880;return`<path d="M${x} ${y}q${34+i%3*14} ${i%2?-9:9} ${74+i%4*22} ${i%3-1}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`}).join('');
function foodBank(a){const my=++run,gone=()=>my!==run;(async()=>{a=await pickUp('bank','I was at the food bank.',a,1);if(gone())return;
 const K='bank',W=S.who==='w',did={},I=INK7,Is=INK7s;let q,c,s;S.t=900;S.L=S.Ls=1;S.pose='up';
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:500);if(gone())return;$('#panel').innerHTML='';cap('');if(fn)fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  me=(...p)=>whoAt(p[0],W?'w_stand':'m_stand',p[1],p[2]),
  /* ----- what is drawn here, until Painter has painted it. Each stands on x,y ----- */
  sh=(x,y,r)=>`<ellipse cx="${x}" cy="${y-2}" rx="${r}" ry="${Math.max(4,r*.1)}" fill="#3a2010" opacity=".26"/>`,
  txt=(x,y,t,z=24,f='#33261a')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="700" font-family="Lexend,sans-serif" fill="${f}">${t}</text>`,
  /* a tin with its label. ok: it has a hechsher on it */
  tin=(x,y,n,f,ok)=>`${sh(x,y,40)}<g ${I}><path d="M${x-38} ${y-92}V${y-8}Q${x} ${y+6} ${x+38} ${y-8}V${y-92}Z" fill="#d5d8dc"/><path d="M${x-38} ${y-80}Q${x} ${y-68} ${x+38} ${y-80}V${y-18}Q${x} ${y-5} ${x-38+76} ${y-18}Q${x} ${y-5} ${x-38} ${y-18}Z" fill="${f}"/><ellipse cx="${x}" cy="${y-92}" rx="38" ry="10" fill="#eceef0"/></g>${txt(x,y-52,n,20,'#fffaf0')}${ok?`<circle cx="${x}" cy="${y-30}" r="14" fill="#fffaf0" stroke="#3a2417" stroke-width="2"/>${bd_he(x,y-24,'כשר',15)}`:''}`,
  nap=(x,y)=>`${sh(x,y,62)}<g ${I}><path d="M${x-60} ${y-86}Q${x} ${y-100} ${x+60} ${y-86}L${x+56} ${y-4}H${x-56}Z" fill="#a9d3de"/><path d="M${x-36} ${y-66}H${x+36}V${y-46}Q${x+14} ${y-46} ${x+12} ${y-22}H${x-12}Q${x-14} ${y-46} ${x-36} ${y-46}Z" fill="#fffdf6"/></g><path d="M${x-30} ${y-57}h12M${x+18} ${y-57}h12" stroke="#e0a43c" stroke-width="5"/>`,
  ball=(x,y,r=38)=>`${sh(x,y,r)}<g ${I}><circle cx="${x}" cy="${y-r}" r="${r}" fill="#e2574c"/><path d="M${x-r} ${y-r}Q${x} ${y-r*1.7} ${x+r} ${y-r}Q${x} ${y-r*.3} ${x-r} ${y-r}Z" fill="#ffd977"/><path d="M${x} ${y-2*r}V${y}" /></g>`,
  rice=(x,y)=>`${sh(x,y,46)}<g ${I}><path d="M${x-44} ${y-100}Q${x} ${y-112} ${x+44} ${y-100}L${x+48} ${y-4}Q${x} ${y+4} ${x-48} ${y-4}Z" fill="#fbf7ec"/><path d="M${x-44} ${y-100}L${x-40} ${y-116}H${x+40}L${x+44} ${y-100}Z" fill="#4f8fa0"/><path d="M${x-34} ${y-76}H${x+34}V${y-42}H${x-34}Z" fill="#4f8fa0"/></g>${txt(x,y-51,'Rice',22,'#fffaf0')}<path d="M${x-30} ${y-26}l7 3M${x-12} ${y-22}l8 -3M${x+8} ${y-26}l7 3M${x+26} ${y-22}l7 -3M${x-20} ${y-13}l8 -2M${x+4} ${y-13}l8 2" stroke="#c9b88f" stroke-width="4" stroke-linecap="round"/>`,
  carr=(x,y)=>`${sh(x,y,56)}${[[-26,0,-8],[0,-6,0],[26,0,8]].map(([d,e,r])=>`<g transform="translate(${x+d} ${y+e-2}) rotate(${r})"><path d="M0 -58Q-22 -96 -12 -112Q-4 -96 0 -60Q-2 -106 6 -120Q12 -98 0 -58Q12 -92 24 -106Q24 -82 0 -58Z" fill="#6f9a4a" ${Is}/><path d="M-15 -52Q0 -66 15 -52Q12 -20 0 0Q-12 -20 -15 -52Z" fill="#e8873a" ${Is}/><path d="M-10 -40h9M1 -28h8M-7 -18h7" stroke="#b9602a" stroke-width="2.5"/></g>`).join('')}`,
  chick=(x,y)=>`${sh(x,y,64)}<g ${I}><path d="M${x-66} ${y-26}H${x+66}L${x+56} ${y-2}H${x-56}Z" fill="#fffdf6"/><path d="M${x-50} ${y-28}Q${x-52} ${y-66} ${x-16} ${y-64}Q${x+4} ${y-62} ${x+6} ${y-28}Z" fill="#f0c9a0"/><path d="M${x} ${y-28}Q${x-2} ${y-62} ${x+28} ${y-62}Q${x+56} ${y-60} ${x+52} ${y-28}Z" fill="#f4d3ae"/></g>${txt(x,y-8,'Chicken',17)}`,
  bag=(x,y,f,full)=>`${sh(x,y,52)}<g data-near="1">${pic(f==='#b8433f'?'hw_bagr':'hw_bagb',x-62,y-136,128,136)}</g>${full?txt(x-14,y-28,full,20,'#fffaf0'):''}`,
  orange=(x,y,r=17)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f0973a" ${Is}/><path d="M${x-r*.5} ${y-r*.3}q${r*.3} ${-r*.4} ${r*.7} ${-r*.3}" stroke="#ffd9a0" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="${x+r*.2}" cy="${y-r*.7}" r="2.500" fill="#4d6b2f"/>`,
  /* a wooden crate with n oranges left in it, and my name on it */
  crate=(x,y,n,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${sh(0,0,104)}<path d="M-96 -84H96V-60H-96Z" fill="#6b4526" ${I}/>${[...Array(n)].map((_,i)=>{const r=i<5?0:i<9?1:2,j=i<5?i:i<9?i-5:i-9;return orange(-70+r*18+j*35,-76-r*24)}).join('')}<g ${I}><path d="M-100 -72H100V-42H-100Z" fill="#c99a63"/><path d="M-100 -36H100V-4H-100Z" fill="#c99a63"/><path d="M-100 -76H-84V0H-100ZM84 -76H100V0H84Z" fill="#a87843"/></g><path d="M-58 -62H58V-20H-58Z" fill="#fff6e2" ${Is}/>${txt(0,-34,W?'Rachel':'Daniel',26)}</g>`,
  /* a cardboard box: an open one is its back, whatever is in it, and its front. carton is a shut one. n is the number on it */
  cartB=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${sh(0,4,190)}<path d="M-176 -170L-150 -232H150L176 -170Z" fill="#a87843" ${I}/><path d="M-176 -172H176V-100H-176Z" fill="#5f3f22"/></g>`,
  num=n=>n?`<circle cx="112" cy="-58" r="42" fill="#fffaf0" ${I}/>${txt(112,-40,n,50)}`:'',
  cartF=(x,y,k,n)=>`<g transform="translate(${x} ${y}) scale(${k})"><g ${I}><path d="M-180 -172H180V0H-180Z" fill="#d2a870"/><path d="M-180 -172L-226 -124H-192L-180 -138ZM180 -172L226 -124H192L180 -138Z" fill="#e0bb88"/></g>${num(n)}</g>`,
  carton=(x,y,n,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${sh(0,4,190)}<g ${I}><path d="M-180 -172H180V0H-180Z" fill="#d2a870"/><path d="M-180 -172L-150 -206H150L180 -172Z" fill="#e0bb88"/></g><path d="M0 -204V-112" stroke="#c0803a" stroke-width="24" opacity=".55"/>${num(n)}</g>`,
  /* the ladder on the wall, with a card on every rung that I've done. The lowest has one already */
  ladder=(x,y,w,h)=>{const z=h/8.4;return`<g ${I}><path d="M${x} ${y}H${x+14}V${y+h}H${x}ZM${x+w-14} ${y}H${x+w}V${y+h}H${x+w-14}Z" fill="#a5713f"/>${[...Array(8)].map((_,i)=>`<path d="M${x+14} ${y+z*(i+.62)}H${x+w-14}V${y+z*(i+.62)+12}H${x+14}Z" fill="#c08a52"/>`).join('')}</g>`+[...Array(8)].map((_,i)=>did[i+1]||i===7?`<path d="M${x+24} ${y+z*(i+.1)}H${x+w-24}V${y+z*(i+.1)+z*.56}H${x+24}Z" fill="${i===7?'#e7dcc6':'#ffe9a8'}" ${Is}/><path d="M${x+34} ${y+z*(i+.28)}h${w-68}M${x+34} ${y+z*(i+.46)}h${w-90}" stroke="#8a7a66" stroke-width="3"/>`:'').join('')},
  wallF='<rect x="-2000" y="-2000" width="4800" height="2700" fill="#ece0c8"/><rect x="-2000" y="700" width="4800" height="9000" fill="#b9a58a"/><path d="M-2000 760H2800M-2000 850H2800M-2000 980H2800" stroke="#9c886c" stroke-width="3" opacity=".6"/><path d="M-2000 688H2800V706H-2000Z" fill="#d8c8a8" stroke="#3a2417" stroke-width="3"/>'+grainFB(716,'#9c886c');

 /* ================= Thursday afternoon: Mrs Levin phones ================= */
 {let ans=0;const room=()=>roomPic('living','')+`<g class="st7" fill="none" stroke="#ffc75e" stroke-width="5" stroke-linecap="round"><path d="M548 596q-12 -16 0 -32M652 596q12 -16 0 -32"/></g>`;
  await byHand({W:1200,H:800,box:[330,230,520,560],bg:'#c9a678',say:'Thursday afternoon. My phone is ringing.',back:()=>room()+grainFB(810,'#a07c4c'),things:()=>[{k:'phone',x:555,y:545,w:90,h:72,name:'My phone',art:thingAt('living','phone',600,606),tap:ui=>{if(!ans){ans=1;A.tick();ui.done()}}}]});if(gone())return;
  await okay('Mrs Levin: “We’re packing boxes for Shabbat behind the shul, and I’m short of two hands. Are yours free?”','','“I’m on my way”');if(gone())return}

 /* ----- the room behind the shul. Everything in it can be done in any order, and when number seven is packed I can go home ----- */
 let boxed=0,went=0,note=0,c0='Mrs Levin: “The boxes go out before Shabbat. Number seven is still empty.”',s0='';
 const room=()=>`<g id="fb_room">${wallF}</g><g ${I}><path d="M26 352H186V700H26Z" fill="#8a5c34"/><path d="M40 366H172V700H40Z" fill="#6f9aa0"/><path d="M54 384H158V510H54ZM54 536H158V680H54Z" fill="#82adb2"/><ellipse cx="156" cy="526" rx="6" ry="6" fill="#e0b15a"/></g>
   <path d="M214 176H560V188H214ZM214 288H560V300H214Z" fill="#b98957" ${I}/>${[240,290,340].map((x,i)=>`<g transform="translate(${x} 176) scale(.55)">${tin(0,0,'',['#5f8a4a','#c95f43','#3f6f92'][i])}</g>`).join('')}<g transform="translate(420 176) scale(.6)">${rice(0,0)}</g><g transform="translate(500 176) scale(.6)">${nap(0,0)}</g>${[266,370].map(x=>`<g transform="translate(${x} 288) scale(.25)">${carton(0,0,'')}</g>`).join('')}<g transform="translate(450 288) scale(.55)">${rice(0,0)}</g><g transform="translate(515 288) scale(.55)">${tin(0,0,'','#8a5a86')}</g>
   <path d="M206 322H344V478H206Z" fill="#8a5c34" ${I}/><path d="M218 334H332V458H218Z" fill="#cfe3ea" ${I}/><path d="M198 458H352V476H198Z" fill="#c99a63" ${I}/><path d="M256 456Q256 428 275 426Q294 428 294 456Z" fill="#e0b15a" ${Is}/><circle cx="275" cy="424" r="4" fill="#3a2417"/>${ladder(600,90,180,600)}
   <g ${I}><path d="M38 690V880H58V690ZM252 690V880H272V690Z" fill="#8a5c34"/><path d="M20 640H290V690H20Z" fill="#c99a63"/></g>`,
  paper=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k}) rotate(-5)"><path d="M-36 -48H36V48H-36Z" fill="#fffdf6" ${Is}/><path d="M-24 -28h48M-24 -12h48M-24 4h48M-24 20h30" stroke="#3f6f92" stroke-width="3.500"/></g>`,
  hub=()=>byHand({W:800,H:980,box:[6,84,788,836],say:c0,sub:s0,back:()=>room()+whoAt('fb_room','fw3',520,872)+me('fb_room',402,886),things:()=>[
   boxed?note===1?{k:'note',x:60,y:520,w:190,h:150,name:'A box that came back, with a note on it',art:carton(155,676,'12',.5)+paper(112,622,.7)}:0:{k:'box',x:60,y:520,w:190,h:150,name:'Box number seven, still empty',art:cartB(155,676,.5)+cartF(155,676,.5,'7')},
   did[4]?0:{k:'crate',x:16,y:786,w:190,h:104,name:'My crate of oranges',art:crate(110,888,12,.84)},
   did[7]?0:{k:'hatch',x:198,y:322,w:154,h:160,name:'The bell at the hatch',art:'<g class="st7" fill="none" stroke="#c98a1c" stroke-width="5" stroke-linecap="round"><path d="M246 420q-8 -12 0 -24M304 420q8 -12 0 -24"/></g>'},
   {k:'ladder',x:602,y:90,w:176,h:330,name:'The ladder on the wall'},
   boxed&&!went?{k:'go',x:560,y:764,w:232,h:146,name:'Two boxes to take to people',art:carton(620,896,'3',.32)+carton(733,906,'12',.32)}:0,
   boxed?{k:'door',x:26,y:352,w:160,h:160,name:'The door, to go home'}:0].filter(Boolean).map(t=>({...t,tap:ui=>{A.tick();ui.done(t.k)}}))});

 /* ----- number seven: everything a family needs for Shabbat ----- */
 async function pack(){const inn=[],bags={red:'',blue:''},z=4.2,P=(n,x,y)=>`<g data-cm="${z}">${nearAt(z,n,x,y)}</g>`,sc=(f,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${f}</g>`,
   /* where it stands, where it goes in the box, its name, its picture, and what I say as it goes in */
   T={challot:[112,200,300,752,182,112,'The challot',(x,y)=>P('sh_challot',x,y),'Challot, for the meals of Shabbat.'],candles:[290,200,500,752,118,160,'The candles',(x,y)=>P('sh_candles0',x,y),'Two candles, to light before Shabbat.'],juice:[414,200,420,762,84,96,'The grape juice',(x,y)=>P('p_juice',x,y),'Grape juice, for Kiddush.'],
    rice:[530,200,556,770,96,108,'The rice',(x,y)=>sc(rice(0,0),x,y,.84),'Rice, for a meal.'],nap:[688,200,362,742,136,108,'The nappies',(x,y)=>nap(x,y),'Nappies. There’s a baby.'],
    soup:[82,352,0,0,88,104,'A tin of soup',(x,y)=>tin(x,y,'Soup','#c95f43')],beans:[196,352,250,772,88,104,'A tin of beans',(x,y)=>tin(x,y,'Beans','#5f8a4a',1),'This tin has a hechsher.'],spud:[326,352,300,730,104,80,'The potatoes',(x,y)=>P('bf_potato',x,y),'Potatoes, for a meal.'],carr:[462,352,470,772,110,124,'The carrots',(x,y)=>carr(x,y),'Carrots, for the soup.'],
    ball:[600,352,530,756,88,90,'A ball',(x,y)=>ball(x,y),'A ball isn’t on the list. There’s a space for it.'],
    chick:[108,520,0,0,140,84,'The chicken',(x,y)=>chick(x,y)],chee:[278,520,0,0,108,84,'The cheese',(x,y)=>P('p_chee',x,y)],red:[460,520,352,764,118,142,'The red bag',(x,y)=>bag(x,y,'#b8433f',bags.red&&'Meat'),'The red bag goes in, with the chicken.'],blue:[634,520,560,764,118,142,'The blue bag',(x,y)=>bag(x,y,'#3f6f9a',bags.blue&&'Milk'),'The blue bag goes in, with the cheese.']};
   S.t=910;
   await byHand({W:800,H:980,box:[4,70,792,860],say:'Number seven. I read the card, and pack.',
    back:()=>`<rect x="-2000" y="-2000" width="4800" height="2640" fill="#ece0c8"/>${[200,352,520].map(y=>`<path d="M-2000 ${y-4}H2800V${y+14}H-2000Z" fill="#b98957" ${I}/>`).join('')}<rect x="-2000" y="640" width="4800" height="9000" fill="#c99a63"/><path d="M-2000 640H2800" stroke="#3a2417" stroke-width="5"/>${grainFB(650,'#a87843')}${cartB(400,912,1.12)}${inn.map(k=>T[k][7](T[k][2],T[k][3])).join('')}`,
    front:()=>`<g pointer-events="none">${cartF(400,912,1.12,'')}<g transform="translate(400 818)"><path d="M-150 -66H150V76H-150Z" fill="#fffdf6" ${Is}/><path d="M-10 -78h20v20h-20z" fill="#e2574c" ${Is}/>${txt(-106,18,'7',66,'#8a3b2a')}<path d="M-62 -48V60" stroke="#cdbb9a" stroke-width="3"/>${txt(44,-18,'Five people',26)}${txt(44,16,'and a baby.',26)}${txt(44,52,'For Shabbat',26)}</g></g>`,
    things:()=>Object.keys(T).filter(k=>!inn.includes(k)&&!(k==='chick'&&bags.red)&&!(k==='chee'&&bags.blue)).map(k=>{const[x,y,,,w,h,n,f]=T[k];return{k,x:x-w/2,y:y-h,w,h:h+4,name:n+(bags[k]?', full':''),dot:0,art:f(x,y)}}),
    places:k=>({...(k==='chick'||k==='chee'?{red:[394,372,132,152,'The red bag',1],blue:[568,372,132,152,'The blue bag',1]}:{}),in:[200,650,400,270,'Box number seven']}),
    drop:(k,p,ui)=>{const no=t=>{helped(K);ui.say(t,'',1);return false};
     if(k==='soup')return no('There’s no hechsher on this tin, so it stays out.');
     if(k==='chick'){if(p!=='red')return no(p==='in'?'Raw chicken can drip. It goes in a bag of its own first.':'The blue bag is for the cheese. Meat and milk go in two bags.');bags.red=1;A.cloth();ui.say('The chicken is in the red bag, and the bag goes in the box.');return true}
     if(k==='chee'){if(p!=='blue')return no(p==='in'?'The cheese goes in a bag of its own first, away from the chicken.':'The red bag is for the chicken. Meat and milk go in two bags.');bags.blue=1;A.cloth();ui.say('The cheese is in the blue bag, and the bag goes in the box.');return true}
     if(k in bags&&!bags[k])return no(k==='red'?'This bag is still empty. It’s for the chicken.':'This bag is still empty. It’s for the cheese.');
     inn.push(k);A.cloth();ui.say(T[k][8]);if(inn.length===11){ui.busy=1;setTimeout(()=>{A.good(2);ui.done()},rewinding()?0:1300)}return true}});if(gone())return;
   let on=0;await next();if(gone())return;
   await byHand({W:800,H:980,box:[30,150,740,760],say:'The box is full, and shut. What goes on the front?',back:()=>`<g id="fb_room">${wallF}</g><path d="M-2000 720H2800V9000H-2000Z" fill="#c99a63"/><path d="M-2000 720H2800" stroke="#3a2417" stroke-width="5"/>${whoAt('fb_room','fw3',640,912).replace('<ellipse','<ellipse opacity="0"')}<path d="M-2000 716H2800V9000H-2000Z" fill="#c99a63" ${I}/>${grainFB(730,'#a87843')}${carton(330,740,on?'7':'',1)}`,
    things:()=>on?[]:[{k:'num',x:130,y:790,w:120,h:116,name:'The number seven',dot:0,art:`<circle cx="190" cy="848" r="48" fill="#fffaf0" ${I}/>${txt(190,868,'7',56)}`},{k:'mine',x:330,y:796,w:240,h:104,name:'A card with my name',dot:0,art:`<path d="M336 804H564V892H336Z" fill="#fff6e2" ${I}/>${txt(450,838,'With love from',22)}${txt(450,874,W?'Rachel':'Daniel',32)}`}],
    places:()=>({front:[150,530,360,210,'The front of the box']}),drop:(k,p,ui)=>{if(k==='mine'){helped(K);ui.say('Then they’d know who packed it. Only the number goes on.','',1);return false}on=1;ui.say('');ui.busy=1;setTimeout(()=>{A.good(2);ui.done()},rewinding()?0:900);return true}});if(gone())return;
   boxed=1;did[2]=1;c0='Mrs Levin: “I know who number seven is for. You don’t, and they won’t know who packed it.” She puts a card on the ladder.';s0='The second rung. Gifts to the Poor 10:8'}

 /* ----- my oranges, and my back to them ----- */
 async function oranges(){let on=0,n=12;const tab=()=>`<g id="fb_room">${wallF}</g><g ${I}><path d="M60 250H270V700H60Z" fill="#8a5c34"/><path d="M76 266H254V700H76Z" fill="#6f9aa0"/><path d="M94 288H236V450H94ZM94 490H236V670H94Z" fill="#82adb2"/><ellipse cx="232" cy="470" rx="8" ry="8" fill="#e0b15a"/></g><g ${I}><path d="M330 640V860H354V640ZM696 640V860H720V640Z" fill="#8a5c34"/><path d="M306 596H744V650H306Z" fill="#c99a63"/></g>`;
   await byHand({W:800,H:980,box:[20,210,760,720],say:'I’ve brought a crate of oranges. People take from the table by the door.',back:()=>tab()+(on?crate(526,622,12):''),things:()=>on?[]:[{k:'crate',x:130,y:780,w:220,h:140,name:'My crate of oranges',art:crate(240,912,12)}],places:()=>({table:[310,470,430,170,'The table by the door']}),
    drop:(k,p,ui)=>{on=1;A.cloth();ui.busy=1;setTimeout(()=>ui.done(),rewinding()?0:700);return true}});if(gone())return;
   await next();if(gone())return;
   const f=[0,0,0],X=[150,400,650],W1=['Behind me the door opens, and closes.','Somebody says thank you. I don’t turn round.','The door again.'];
   await byHand({W:800,H:980,box:[20,210,760,720],say:'Mrs Levin: “I never watch that table.” I turn my back to it, and fold boxes.',back:()=>`<g id="fb_room">${wallF}</g><svg x="250" y="150" width="300" height="320" viewBox="0 0 300 320">${pic('view_d',-90,0,480,320)}</svg><path d="M350 150V470M450 150V470" stroke="#fffaf0" stroke-width="12"/><path d="M250 150H550V470H250Z" fill="none" stroke="#b98957" stroke-width="16"/>${me('fb_room',400,800)}<path d="M-2000 690H2800V9000H-2000Z" fill="#c99a63" ${I}/>${grainFB(704,'#a87843')}${f.map((v,i)=>v?carton(X[i],880,'',.58):'').join('')}`,
    things:()=>f.map((v,i)=>v?0:{k:'flat'+i,x:X[i]-105,y:790,w:210,h:100,name:'A flat box',art:`<path d="M${X[i]-96} 880L${X[i]-70} 806H${X[i]+96}L${X[i]+70} 880Z" fill="#d2a870" ${I}/><path d="M${X[i]-30} 880L${X[i]-6} 806M${X[i]+28} 880L${X[i]+50} 806" stroke="#a87843" stroke-width="4"/>`,tap:ui=>{f[i]=1;const k=f.filter(Boolean).length;A.cloth();if(!rewinding())A.door();ui.say(W1[k-1]);ui.draw();if(k===3){ui.busy=1;setTimeout(()=>ui.done(),rewinding()?0:1500)}}}).filter(Boolean)});if(gone())return;
   n=5;await next();if(gone())return;
   await byHand({W:800,H:980,box:[20,210,760,720],say:'I turn round.',back:tab,things:()=>[{k:'crate',x:416,y:470,w:220,h:154,name:'My crate of oranges',art:crate(526,622,n),tap:ui=>{A.good(2);ui.done()}}]});if(gone())return;
   did[4]=1;c0='Seven oranges are gone. They know whose they were, and I don’t know who took them.';s0='The fourth rung. Gifts to the Poor 10:10'}

 /* ----- somebody asks ----- */
 async function asks(){const out1=[];let flour=0;const bagF=(x,y)=>`${sh(x,y,40)}<g ${I}><path d="M${x-38} ${y-96}H${x+38}L${x+42} ${y-4}H${x-42}Z" fill="#fffaf0"/><path d="M${x-38} ${y-96}L${x-30} ${y-116}H${x+30}L${x+38} ${y-96}Z" fill="#e6d8b8"/><path d="M${x-40} ${y-74}H${x+40}V${y-36}H${x-41}Z" fill="#c98a1c"/></g>${txt(x,y-48,'Flour',21,'#fffaf0')}`,
    IT={tea:[270,'The tea',(x,y)=>`<g data-cm="6">${nearAt(6,'tea_tin',x,y)}</g>`],coffee:[400,'The coffee',(x,y)=>`<g data-cm="6">${nearAt(6,'tea_jar',x,y)}</g>`],flour:[530,'The last bag of flour',bagF],rice:[660,'The rice',(x,y)=>`<g transform="translate(${x} ${y})">${rice(0,0)}</g>`]},
    back=()=>`<g id="fb_hatch"><rect x="-2000" y="-2000" width="4800" height="3000" fill="#e6d8bd"/></g><path d="M180 262H760V280H180Z" fill="#b98957" ${I}/>${me('fb_hatch',520,800)}<path d="M-2000 570H2800V640H-2000Z" fill="#c99a63" ${I}/><path d="M-2000 640H2800V900H-2000Z" fill="#8a5c34" ${I}/><path d="M-2000 900H2800V9000H-2000Z" fill="#b9a58a"/><path d="M-2000 900H2800" stroke="#3a2417" stroke-width="4"/>${grainFB(912,'#9c886c')}${whoAt('fb_hatch','gw3',170,960)}${out1.map(([k,x])=>IT[k][2](x,612)).join('')}`,
    say='A woman at the hatch: “Is there any coffee today?”',want=()=>flour?'flour':'coffee';
   await byHand({W:800,H:980,box:[20,110,760,800],say,back,things:()=>Object.keys(IT).filter(k=>!out1.some(o=>o[0]===k)).map(k=>({k,x:IT[k][0]-62,y:140,w:124,h:128,name:IT[k][1],art:IT[k][2](IT[k][0],262)})),places:()=>({hatch:[270,500,190,130,'The counter, in front of her']}),
    drop:(k,p,ui)=>{if(k!==want()){helped(K);ui.say(flour?'She asked for flour.':'She asked for coffee.','',1);return false}A.cloth();if(!flour){out1.push([k,310]);flour=1;ui.say('“Thank you. And two bags of flour, please.” There’s only one on the shelf.')}else{out1.push([k,420]);ui.say('');ui.busy=1;setTimeout(()=>ui.done(),rewinding()?0:500)}return true}});if(gone())return;
   did[6]=1;box7(800,980,back(),[40,350,700,300]);c='I give her the one bag. What do I say?';s='';
   for(;;){q=await pickOne(c,s,[['no','“That’s all there is. Next, please.”'],['ok','“There’s one today. More comes on Monday, and I’ll keep you another.”']]);if(gone())return;if(q==='ok')break;A.no();helped(K);wrongCap();c='Even a big gift loses its worth when it’s given with a sour face. I say it again.';s='Gifts to the Poor 10:4'}
   A.good(2);did[7]=1;c0='She asked, and I gave. Then there was less than she needed, and I said it kindly.';s0='The sixth rung and the seventh. Gifts to the Poor 10:12, 10:13'}

 /* ----- two front doors ----- */
 async function out(){S.t+=25;let on=0,rang=0,man=0,given=0,lem=0;
  const front=(wall,door,open,plant)=>`<rect x="-2000" y="-2000" width="4800" height="2760" fill="${wall}"/><path d="M-2000 130H2800V160H-2000Z" fill="#c98a5c" ${I}/><g id="fb_door"><path d="M276 226H524V700H276Z" fill="#fff6e2" ${I}/><path d="M298 250H502V700H298Z" fill="${open?'#5f4630':door}" ${I}/>${open?'<path d="M350 290H480V620H350Z" fill="#e9c98a" opacity=".35"/><path d="M298 250L342 274V684L298 700Z" fill="'+door+'" '+I+'/>':`<path d="M320 276H480V440H320ZM320 470H480V672H320Z" fill="none" ${I} opacity=".6"/><circle cx="480" cy="462" r="9" fill="#e0b15a" ${Is}/>`}</g>
    <rect x="-2000" y="738" width="4800" height="9000" fill="#c9bda6"/><path d="M-2000 738H2800" stroke="#3a2417" stroke-width="4"/>${grainFB(760,'#a89878')}<path d="M230 700H570V726H230Z" fill="#e6dccb" ${I}/><path d="M206 726H594V758H206Z" fill="#d6cab4" ${I}/><path d="M300 758L180 1000M500 758L620 1000" stroke="#a89878" stroke-width="4"/>${plant}<g ${I}><path d="M640 560H2800V800H640Z" fill="#d9a878"/><path d="M628 540H2800V566H628Z" fill="#e9c4a0"/></g>`,
   bush=(x,c)=>`<g ${I}><path d="M${x-50} 740L${x-40} 680H${x+40}L${x+50} 740Z" fill="#b8663f"/><path d="M${x-30} 684Q${x-76} 660 ${x-58} 618Q${x-66} 560 ${x-16} 556Q${x+26} 530 ${x+48} 574Q${x+78} 610 ${x+52} 646Q${x+48} 680 ${x+26} 684Z" fill="#6f9a4a"/></g>${[[-24,600],[24,596],[-2,640],[34,636]].map(([a,b])=>`<circle cx="${x+a}" cy="${b}" r="9" fill="${c}" ${Is}/>`).join('')}`,
   bell='<g '+I+'><path d="M566 452H606V516H566Z" fill="#e0b15a"/><circle cx="586" cy="484" r="11" fill="#fffaf0"/></g>',B=[20,190,760,740];
  await byHand({W:800,H:980,box:B,say:'The first house. I know who lives here, and they won’t know who came.',back:()=>front('#efe2cc','#3f7f86',0,bush(120,'#e2574c'))+(on?carton(400,724,'3',.4):'')+(rang?'<g class="st7" fill="none" stroke="#c98a1c" stroke-width="5" stroke-linecap="round"><path d="M556 456q-16 26 0 52M616 456q16 26 0 52"/></g>':''),
   things:()=>[on?0:{k:'box',x:90,y:794,w:170,h:124,name:'Box number three',art:carton(175,912,'3',.44)},{k:'bell',x:540,y:430,w:92,h:108,name:'The bell',art:bell,tap:ui=>{if(!on){helped(K);return ui.say('If I ring now, the door opens while I’m still holding the box.','',1)}rang=1;if(!rewinding())A.tone(660,.5,.08);ui.say('It rings. Somebody’s coming.');ui.draw()}},{k:'door',x:298,y:250,w:204,h:280,name:'The front door',tap:ui=>{helped(K);ui.say(rang?'If I wait here, they’ll see who brought it.':'I don’t need to go in.','',1)}},{k:'corner',x:640,y:560,w:138,h:210,name:'Round the corner',tap:ui=>{if(!on||!rang){helped(K);return ui.say(on?'The food would stand in the sun. I ring first.':'I’m still holding the box.','',1)}A.tick();ui.done()}}].filter(Boolean),
   places:()=>({step:[270,590,230,140,'The step']}),drop:(k,p,ui)=>{on=1;ui.say('It’s on the step.');return true}});if(gone())return;
  did[3]=1;await next(()=>box7(800,980,front('#efe2cc','#3f7f86',0,bush(120,'#e2574c'))+bell,B));if(gone())return;
  await okay('From round the corner I hear the door open and close. The step is empty.','The third rung. Gifts to the Poor 10:9','On to the next house');if(gone())return;
  const lemon=(x,y)=>`<path d="M${x-24} ${y}q-7 -2 -7 -5q3 -5 8 -4q6 -15 24 -15t23 15q6 -1 8 4q-1 4 -8 5q-5 15 -23 15t-25 -15z" fill="#f6d84a" ${Is}/>`,
   lem4=(x,y)=>lemon(x-30,y-18)+lemon(x+30,y-18)+lemon(x,y-42)+`<path d="M${x-76} ${y-26}H${x+76}Q${x+66} ${y+16} ${x} ${y+16}T${x-76} ${y-26}Z" fill="#8fb0c9" ${I}/>`+'',
   two=(b='')=>front('#f2d9c2','#4f6f9a',1,bush(120,'#f6d84a'))+whoAt('fb_door','fm0',400,704)+(given?carton(556,770,'12',.34):'')+b;
  await next();if(gone())return;
  await byHand({W:800,H:980,box:B,say:'The second house. A man opens the door before I’ve knocked.',back:()=>two(),things:()=>given?[]:[{k:'box',x:90,y:794,w:170,h:124,name:'Box number twelve',art:carton(175,912,'12',.44)}],places:()=>({man:[310,300,180,400,'Into his hands']}),drop:(k,p,ui)=>{given=1;A.cloth();ui.busy=1;setTimeout(()=>ui.done(),rewinding()?0:500);return true}});if(gone())return;
  did[5]=1;box7(800,980,two(),[150,230,500,540]);c='I put it in his hands before he says a word, and he puts it down beside him. What do I say?';s='';
  for(;;){q=await pickOne(c,s,[['ok','“Shabbat shalom! How are you?”'],['no','“This is yours. I’ve got more to do.”']]);if(gone())return;if(q==='ok')break;A.no();helped(K);wrongCap();c='I give with a pleasant face, and I stop to talk. I say it again.';s='Gifts to the Poor 10:4'}
  A.good(2);
  await byHand({W:800,H:980,box:B,say:'“Shabbat shalom! Wait a moment. My lemon tree has had a good year. Take these.”',back:()=>two(),things:()=>lem?[]:[{k:'lemons',x:310,y:604,w:180,h:116,name:'Four lemons from his tree',art:lem4(400,690),tap:ui=>{lem=1;A.cloth();ui.say('I take four, and thank him.');ui.draw();ui.busy=1;setTimeout(()=>ui.done(),rewinding()?0:1300)}}]});if(gone())return;
  went=1;note=1;c0='I’m back, with four lemons. One of the other boxes has come back too, with a note on it.';s0='The fifth rung was the man at his door. Gifts to the Poor 10:11'}

 /* ----- the top rung ----- */
 async function job(){let up=0;const board=()=>`<g id="fb_room">${wallF}</g><path d="M330 150H760V470H330Z" fill="#c9995c" ${I}/><path d="M330 150H760V470H330Z" fill="none" stroke="#8a5c34" stroke-width="14"/>${paper(420,260,1.2)}<circle cx="420" cy="204" r="8" fill="#e2574c" ${Is}/>${up?ad(630,310):''}${whoAt('fb_room','fw3',190,900)}<path d="M330 760H2800V9000H330Z" fill="#c99a63" ${I}/><path d="M360 800q60 12 130 0M640 930q50 -10 110 2M380 1010q70 10 140 0M600 1120q60 -12 130 0M360 1230q60 10 130 0" fill="none" stroke="#a87843" stroke-width="4"/>`,
   ad=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-92 -74H92V74H-92Z" fill="#fffdf6" ${I}/>${txt(0,-34,'Work wanted?',23)}${txt(0,0,'Front desk,',23)}${txt(0,30,'five mornings',23)}<path d="M-56 52h112" stroke="#3f6f92" stroke-width="4"/>${up?'<circle cy="-64" r="8" fill="#3f6f92" stroke="#3a2417" stroke-width="2.5"/>':''}</g>`;
  box7(800,980,board(),[20,120,760,800]);
  await okOn('The note says: “Thank you for every box. I started work on Monday, so please give this one to somebody else.”','','Mrs Levin',[105,435,168,464]);if(gone())return;
  await byHand({W:800,H:980,box:[20,120,760,800],say:'Mrs Levin: “Somebody in shul needed a driver, and told me. That’s the top of the ladder.” My work needs somebody at the front desk.',sub:'',back:board,things:()=>up?[]:[{k:'ad',x:470,y:776,w:200,h:140,name:'The notice from my work',art:ad(570,848).replace('Work wanted?','We need help')}],places:()=>({board:[520,220,220,200,'Mrs Levin’s board']}),drop:(k,p,ui)=>{up=1;A.good(3);ui.say('“I know two people I can show this to.”');ui.busy=1;setTimeout(()=>ui.done(),rewinding()?0:2000);return true}});if(gone())return;
  note=2;did[1]=1;c0='There’s a card on the top rung.';s0='Gifts to the Poor 10:7'}

 /* ----- I stand in front of the ladder, and read any card on it ----- */
 async function look(){const X=70,w=660,z=100,y0=96;
  await byHand({W:800,H:960,box:[20,92,760,884],bg:'#ece0c8',say:'The Rambam’s ladder. The higher the rung, the better the giving.',back:()=>`<rect x="-2000" y="890" width="4800" height="9000" fill="#b9a58a"/><path d="M-2000 890H2800" stroke="#3a2417" stroke-width="4"/>${grainFB(900,'#9c886c')}<g ${I}><path d="M${X} 70H${X+26}V${y0+8*z+14}H${X}ZM${X+w-26} 70H${X+w}V${y0+8*z+14}H${X+w-26}Z" fill="#a5713f"/>${RUNG.slice(1).map((_,i)=>`<path d="M${X+26} ${y0+i*z+76}H${X+w-26}V${y0+i*z+92}H${X+26}Z" fill="#c08a52"/>`).join('')}</g>`,
   things:()=>[{k:'back',x:230,y:884,w:340,h:114,dot:0,name:'Back to the boxes',art:`${carton(276,970,'7',.3)}${txt(468,948,'Back to the boxes',25)}`,tap:ui=>{A.tick();ui.done()}},...RUNG.slice(1).map((r,i)=>{const n=i+1,y=y0+i*z,d=did[n]||n===8;return{k:'r'+n,x:X+34,y:y-10,w:w-68,h:100,dot:0,name:d?r.p.join(' '):`The ${NTHR[n]} rung`,art:`<path d="M${X+40} ${y}H${X+w-40}V${y+74}H${X+40}Z" fill="${d?n===8?'#e7dcc6':'#ffe9a8':'#fffaf0'}" ${d?I:'stroke="#a89878" stroke-width="3" stroke-dasharray="10 8"'}/><circle cx="${X+84}" cy="${y+37}" r="26" fill="${d?'#8a6a2f':'#fffaf0'}" ${Is}/>${txt(X+84,y+48,n,32,d?'#fffaf0':'#8a7a66')}${d?r.p.map((t,j)=>`<text x="${X+128}" y="${y+(r.p[1]?31+j*32:47)}" font-size="28" font-weight="600" font-family="Lexend,sans-serif" fill="#33261a">${t}</text>`).join(''):''}`,
    tap:ui=>{A.page();ui.say((d?'':'I haven’t done this one today. ')+(d||n===1?'':r.p.join(' ')+'. ')+r.t,'Gifts to the Poor 10:'+r.n)}}})]});
  c0='';s0=''}

 await next();if(gone())return;
 for(;;){S.t+=6;q=await hub();if(gone())return;
  if(q==='door'){if(went)break;q=await pickOne('There are two boxes here to take to people.','',[['go','I’ll take them',1],['ok','I need to go home now']]);if(gone())return;if(q==='ok')break}
  await next();if(gone())return;await({box:pack,crate:oranges,hatch:asks,go:out,note:job,ladder:look})[q]();if(gone())return;await next();if(gone())return}
 A.door();shulFit=()=>{};
 yearEnd('The food bank',['I packed a box for Shabbat, and I don’t know who it’s for.',did[3]?'I left one box on a step, and gave one into a man’s hands.':'',did[4]?'People took my oranges while my back was turned.':'',did[1]?'I passed on a job from my work.':''].filter(Boolean),'Help again',()=>openYear(S.who,'bank'))})()}
