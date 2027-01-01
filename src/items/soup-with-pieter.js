/* ===== SOUP WITH PIETER: who lights the flame, and the bread that is left over =====
   Two things that happen in a kitchen on an ordinary evening, in "Keeping kosher" after the two sides of my kitchen.
   Peninei Halacha (Hebrew, ph.yhb.org.il/BB-CC-SS). Kashrut (17):
   28:8 food is kosher when a Jew has a part in the cooking: putting it on the fire, lighting the fire under it, or stirring it while it cooks. Ashkenazim hold that lighting the fire beforehand is enough
        for everything cooked on it: "כל התבשילים שהגוי יבשל אחר כך על אותה אש יהיו כשרים. וכך הוא מנהג יוצאי אשכנז". Sephardim need a Jew to put the pot on, or to add to the fire, while the food is there.
        Since everybody lives together, he teaches everybody to do that too where they can, and afterwards relies on the lenient view. So both are said in my book, and I can do both.
        Note 8: the Jew's part has to last until the food can be eaten at a pinch. If the flame goes out before that, it is for me to light it again.
   28:9 it is the same in a Jewish home.
   Berakhot (10):
   13:3 I don't have to finish what is on my plate once I'm full: "אין מצווה ואף לא מידת חסידות שיסיים את האוכל שבצלחתו".
   13:4 what can be eaten is kept for another meal. What can't may go in the bin, and bread is wrapped first: "ואת הלחם ראוי לעטוף, כדי שלא יתבזה". People who leave bread beside the bins or on garden
        walls are mistaken. Crumbs smaller than an olive may be thrown away, and it isn't right to leave them, or drop them, where people tread: they are picked up, and go outside or in the bin.
   Pieter is the neighbour from the-twins-names.js. He cooks, he is thanked, and nothing is said about who he is. He takes his soup home in a tub, so none of my dishes goes with him.
   The meat pot, the lentils, the bread, the foil and the soup are painted. Drawn until they are painted: the gas ring, chicken, carrots, tub, bread tin, bin, mouldy crust */
YEAR.psoup={n:'Soup with Pieter',s:'Who lights the flame, and bread that is left over',b:'Peninei Halacha',src:'Kashrut 28 and Berakhot 13',c:'#8a5a3c',own:1,p:[],go:()=>soupWithPieter()};
function soupWithPieter(){const my=++run,gone=()=>my!==run,K='psoup',W=S.who==='w',o={};(async()=>{let q;
 const still=()=>{shulFit=()=>{}},scene=(t,a)=>tw_scene(gone,t,a),no=(ui,t,s='')=>{helped(K);ui.say(t,s,1);return false},T=(k,name,x,y,w,h,art,m={})=>({k,name,x,y,w,h,art,...m}),
  say=async k=>{cap('');still();await sayIt(k)},clockTo=m=>{S.t=m;$('#clk').textContent=clock()},
  sh=(x,y,w)=>`<ellipse cx="${x}" cy="${y-4}" rx="${w*.5}" ry="${Math.max(6,w*.07)}" fill="#3a2010" opacity=".27" pointer-events="none"/>`,
  /* ---- our kitchen, with my counter in front and the two of us behind it. The painting is 1.35 times its size, and we stand 913 down in it ---- */
  Z8=1.35,OY=-217,FY=913,YS=FY*Z8+OY,big=(n,x)=>tallAt('kit',n,x,FY,1)*Z8,
  me=x=>{const n=S.who+'_stand',h=big(n,x),[w,H]=META[n];return`<g pointer-events="none" transform="translate(${2*x} 0) scale(-1 1)">${pic(n,x-w*h/H/2,YS-h,w*h/H,h)}</g>`},
  piet=x=>`<g pointer-events="none">${PIET8(x,YS,big('pieter',x)/261).replace(/stroke-width="([\d.]+)"/g,(s,w)=>`stroke-width="${w>24?22.4:w>19?w:w*.5}"`)}</g>`,
  kitch=`<rect x="-3000" y="-3000" width="7000" height="5000" fill="#f3e6cd"/><g transform="translate(-180 ${OY}) scale(${Z8})"><rect x="0" y="-700" width="1200" height="710" fill="#f3e6cd"/>${roomPic('kit','')}</g>`,
  top8=`<path d="M-3000 606H4000V4000H-3000Z" fill="#c9975f" ${INK7}/>${[40,104,190,290,400,520,660].map(d=>`<path d="M-3000 ${606+d}H4000" stroke="#8a5a30" stroke-width="3" opacity=".28"/>`).join('')}<path d="M-3000 1096H4000V1128H-3000Z" fill="#a06f3f" ${INK7}/><path d="M-3000 1128H4000V4000H-3000Z" fill="#b98550"/>${[-560,-130,300,730,1160].map(x=>`<rect x="${x-196}" y="1152" width="392" height="104" rx="8" fill="#c69359" ${INK7s}/><path d="M${x-34} 1204H${x+34}" stroke="#5a3a22" stroke-width="11" stroke-linecap="round"/><rect x="${x-196}" y="1276" width="392" height="700" rx="8" fill="#c69359" ${INK7s}/><path d="M${x+150} 1340V1400" stroke="#5a3a22" stroke-width="11" stroke-linecap="round"/>`).join('')}`,
  cm=x=>`<g data-cm="9" pointer-events="none">${x}</g>`,pot=(x,y,full)=>{const h=cmOf('k_pot')*9,w=h*META.k_pot[0]/META.k_pot[1];return sh(x-8,y,w*.72)+cm(pic('k_pot',x-w/2,y-h,w,h))+`<g pointer-events="none" transform="translate(${x-w/2} ${y-h}) scale(${w/331})">${full?`<ellipse cx="121" cy="42" rx="84" ry="${full>2?17:12}" fill="${full>3?'#dd9a35':'#e9d3a0'}"/>${full>3?'<circle cx="84" cy="40" r="11" fill="#ef7f22"/><circle cx="136" cy="46" r="12" fill="#ef7f22"/><path d="M106 34q8 -7 14 0M154 36q8 -7 14 0" stroke="#4f8a3a" stroke-width="5" fill="none"/>':''}`:''}<rect x="68" y="112" width="76" height="46" rx="7" fill="#b3262e" stroke="#3a2417" stroke-width="3"/><text x="106" y="144" text-anchor="middle" font-size="27" font-weight="700" fill="#fff">Meat</text></g>`},
  RX=404,RY=806,ring=()=>`${sh(RX,RY+62,430)}<g pointer-events="none"><path d="M${RX-196} ${RY-4}H${RX+196}L${RX+208} ${RY+60}H${RX-208}Z" fill="#4c505b" ${INK7}/><path d="M${RX-150} ${RY-4}V${RY-20}H${RX+150}V${RY-4}M${RX-90} ${RY-20}V${RY-4}M${RX+90} ${RY-20}V${RY-4}" fill="none" stroke="#23252c" stroke-width="11" stroke-linecap="round"/></g>`,
  flames=lit=>`<g pointer-events="none">${lit?[-112,-76,-40,-4,32,68,104].map((x,j)=>`<path class="st7" style="animation-delay:-${j*.3}s" d="M${RX+x} ${RY-2}q-18 -22 0 -48q18 26 0 48z" fill="#4d9fe6" stroke="#2c6fb5" stroke-width="2"/>`).join(''):''}</g>`,
  knob=lit=>`<g pointer-events="none" transform="translate(${RX} ${RY+28}) rotate(${lit?90:0})"><circle r="27" fill="#e8e2d6" ${INK7}/><path d="M0 -20V4" stroke="#b3262e" stroke-width="9" stroke-linecap="round"/></g>`,
  FOODS={chicken:['The chicken',118,x=>`${cm(thing9('k_bowl',x,1046))}`,1],carrots:['The carrots',306,x=>`${sh(x,1044,150)}<g pointer-events="none">${[[-26,-6,-12],[10,4,8],[-6,-34,-2]].map(([a,b,r])=>`<g transform="translate(${x+a} ${1020+b}) rotate(${r})"><path d="M-62 0Q-30 -20 40 -17Q56 -10 54 4Q50 16 38 16Q-30 16 -62 0Z" fill="#ee8326" ${INK7s}/><path d="M50 -6q22 -18 34 -14M52 0q24 -4 36 4M50 4q18 10 30 18" stroke="#4f8a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-20 -8v10M6 -10v9" stroke="#b85c12" stroke-width="3"/></g>`).join('')}</g>`],lentils:['The lentils',486,x=>cm(thing9('bf_lentils',x,1046))]},
  legs=x=>`<g pointer-events="none">${[[-28,-64,-20],[26,-60,24],[0,-86,2]].map(([a,b,r])=>`<g transform="translate(${x+a} ${1046+b}) rotate(${r})"><path d="M-7 10L-4 44Q-14 56 -2 56Q8 60 8 48L8 10Z" fill="#fff6e6" ${INK7s}/><path d="M-26 -12Q-24 -44 2 -44Q28 -42 26 -10Q20 18 0 18Q-20 18 -26 -12Z" fill="#f3b8a4" ${INK7s}/><path d="M-12 -26q8 -8 18 -4" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g>`).join('')}</g>`;
 function thing9(n,x,y){const h=cmOf(n)*9*(cmOf(n)<16?1.3:1),w=h*META[n][0]/META[n][1];return sh(x,y,w*.8)+pic(n,x-w/2,y-h,w,h)}
 const food=(k,x=FOODS[k][1])=>k==='chicken'?FOODS[k][2](x)+`<clipPath id="ck9"><path d="M${x-200} 600H${x+200}V945H${x+96}Q${x+80} 1010 ${x} 1014Q${x-80} 1010 ${x-96} 945H${x-200}Z"/></clipPath><g clip-path="url(#ck9)" transform="translate(0 -14)">${legs(x)}</g><path d="M${x-94} 934Q${x} 968 ${x+94} 934L${x+64} 1014Q${x} 1030 ${x-64} 1014Z" fill="#dcebf2" opacity=".4" pointer-events="none"/>`:FOODS[k][2](x),
  steam=x=>`<g transform="translate(${x} 610) scale(1.5)" pointer-events="none">${steam7(0,0)}</g>`,BX=[20,170,770,900],PX=176,MX=650,
  book=(x,y,t,c)=>`${sh(x,y,190)}<g transform="translate(${x} ${y-84}) rotate(-3)" pointer-events="none"><path d="M-92 -82H84V82H-92Z" fill="${c}" ${INK7}/><path d="M84 -82L98 -70V94L84 82ZM-92 82L-78 94H98L84 82Z" fill="#f3ead2" ${INK7s}/><path d="M-78 -68H70V68H-78Z" fill="none" stroke="#d9b35a" stroke-width="3"/><text x="-4" y="-4" text-anchor="middle" font-size="36" font-weight="700" fill="#f3e3b3">${t}</text><path d="M-44 20H36" stroke="#d9b35a" stroke-width="4"/></g>`,
  pietT=tap=>T('piet','Pieter',PX-120,300,240,310,'',{still:1,dot:0,tap}),K8=(a)=>({W:800,H:1100,box:BX,bg:'#f3e6cd',...a});
 S.L=S.Ls=1;NO=0;S.t=1010;
 await pickUp(K,'Carry on with the soup?',0,1);if(gone())return;

 /* ================= 1. Pieter has come to cook, and my book is on the counter ================= */
 const room8=x=>kitch+piet(PX)+me(MX)+top8+x;
 await scene(1010,K8({say:'Pieter from next door is cooking with me tonight.',sub:'Chicken soup. He has the recipe, and I have a question for my book.',back:()=>room8(ring(0)+knob(0)+pot(660,1046,0)+food('chicken')+food('carrots')),
  things:()=>[pietT(ui=>ui.say('Pieter: “It’s my ouma’s recipe. She made it every winter.”','Everything in it comes from my fridge and my cupboard.')),T('book','My book on kashrut',386,860,206,186,book(486,1046,'Kashrut','#3f6b4c'),{still:1,tap:ui=>ui.done(1)})]}));if(gone())return;
 A.page();still();await pages7('#8a5a3c',[{b:'Peninei Halacha, Kashrut 28:8',h:'Cooking together',t:'<p>The Sages said that a Jew should have a part in cooking our food. So when I cook with somebody who isn’t Jewish, one of the steps is mine.</p><p>I light the flame, or I put the pot on it, or I stir while it cooks.</p><p>It’s the same in my own kitchen.</p>'},
  {b:'Kashrut 28:8',h:'The flame',t:'<p><b>For Ashkenazim, lighting the flame is enough.</b> Anybody can cook on it after that.</p><p>Sephardim also need a Jew to put the pot on, or to stir. It’s good to do that too, so that everybody can eat.</p><p>If the flame goes out before the food can be eaten, I light it again.</p>'}],'Start cooking');if(gone())return;

 /* ================= 2. the soup: what goes in, the flame, the stirring. Whoever does a thing, the picture shows it ================= */
 {const st={in:[],hob:0,lit:0,out:0,phase:'fill'},left=()=>Object.keys(FOODS).filter(k=>!st.in.includes(k)),
   spoon=(x,y,r=0,s=.62)=>`<g pointer-events="none" transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-162 -180)">${pic('k_spoon_b',0,0,324,360)}<path d="M121 196L152 216L114 261L79 238Z" fill="#b3262e" stroke="#3a2417" stroke-width="5" stroke-linejoin="round"/></g>`,
   /* the bowl of the spoon is in the soup, and the handle is towards whoever stirs */
   stirs=p=>{const h=cmOf('k_pot')*9,k=h/227,x=RX+8+(121-165.5)*k,y=RY-22-h+46*k,a=(p?62:118)*Math.PI/180;return`<clipPath id="st9"><path d="M-3000 -3000H4000V${y}H${x+84*k}A${84*k} ${13*k} 0 0 1 ${x-84*k} ${y}H-3000Z"/></clipPath><g clip-path="url(#st9)">${spoon(x-84*Math.cos(a),y-84*Math.sin(a),p?110:166,.7)}</g>`},
   on=()=>st.hob&&st.lit&&!st.out,
   cook=async ui=>{if(!(st.hob&&st.lit))return;ui.busy=1;ui.draw();A.noise(500,1.4,.07,0,.5);await ui.wait(2300);if(gone())return;clockTo(1045);st.phase='stir';ui.busy=0;ui.say('It’s beginning to cook. Somebody stirs.');ui.draw()},
   stirred=async(ui,who)=>{ui.busy=1;st.stir=who;A.noise(420,.5,.12,0,.6);ui.say(who==='p'?'Pieter stirs, and tastes the salt.':'I stir, and that’s a part in the cooking too.');ui.draw();await ui.wait(2600);if(gone())return;
    st.phase='wind';st.out=1;st.stir='';A.noise(260,1.3,.2,0,.4);ui.busy=0;ui.say('Wind from the window, and the flame is out.','The chicken is still raw.');ui.draw()},
   light=async ui=>{if(st.phase==='wind'){st.out=0;st.phase='end';A.click();A.noise(1800,.3,.12,.1,.6);ui.busy=1;ui.say('The flame is mine again.');ui.draw();await ui.wait(2600);if(gone())return;clockTo(1115);ui.say('It’s ready.');ui.draw();await ui.wait(1500);if(gone())return;ui.done(st.by||'m');return}
    if(st.lit)return;st.lit=1;A.click();A.noise(1800,.3,.12,.1,.6);ui.say('I light the flame. Now anybody can cook on it.',st.hob?'':'Who puts the pot on?');ui.draw();await cook(ui)},
   lift=async(ui,who)=>{st.hob=1;st.by=who;A.tone(700,.16,.07);ui.say(who==='p'?'Pieter puts the pot on. My flame is under it.':st.lit?'I put the pot on my flame.':'The pot is on. The flame is still off.');ui.draw();await cook(ui)};
  o.by=await byHand(K8({say:'Chicken, carrots and lentils.',sub:'We both cook. I can do a thing, or Pieter can.',
   back:()=>room8(ring()+(st.phase==='wind'?'<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85" pointer-events="none"><path d="M760 690q-60 -26 -110 0t-120 0M790 746q-80 -24 -140 0t-130 2M720 640q-40 -14 -80 0"/></g>':'')+(st.hob?pot(RX+8,RY-22,on()&&st.phase==='end'?4:3):'')+flames(st.lit&&!st.out)+(on()?steam(RX-20):'')+(st.stir?stirs(st.stir==='p'):'')),
   things:()=>[...left().map(k=>T(k,FOODS[k][0],FOODS[k][1]-88,910,176,150,food(k))),st.hob?null:T('pot','The meat pot',548,850,230,206,pot(660,1046,st.in.length),{dot:left().length?0:1,...(left().length?{still:1,tap:ui=>ui.say('First the soup goes in it.')}:{})}),
    T('knob','The knob of the gas',RX-80,RY-22,160,114,knob(st.lit&&!st.out),{still:1,dot:st.lit&&!st.out?0:1,tap:ui=>{if(st.phase==='stir')return ui.say('It’s burning well. Somebody stirs.');light(ui)}}),
    st.phase==='stir'&&!st.stir?T('spoon','The wooden spoon',540,890,230,130,`<ellipse cx="655" cy="982" rx="112" ry="10" fill="#3a2010" opacity=".27"/>`+spoon(650,960,48,.62),{still:1,tap:ui=>stirred(ui,'m')}):null,
    pietT(ui=>{if(st.phase==='stir')return stirred(ui,'p');
     if(st.phase==='wind')return no(ui,'The soup can’t be eaten yet, so it still needs my part. I light the flame again.','Peninei Halacha, Kashrut 28:8');
     if(left().length){const k=left()[0];st.in.push(k);A.water();ui.say(`Pieter puts in ${FOODS[k][0].toLowerCase()}.`);return ui.draw()}
     if(!st.lit)return ui.say('Pieter: “Shall I light it?” “I’ll light it, and then it’s your soup.”','When the flame is mine, I have a part in it. Kashrut 28:8');
     if(!st.hob)lift(ui,'p')})],
   places:k=>k==='pot'?{ring:[RX-170,RY-200,340,200,'The gas ring']}:{pot:[548,850,230,206,'The pot',1]},
   drop:(k,p,ui)=>{if(k==='pot'){lift(ui,'m');return true}st.in.push(k);A.water();ui.say(left().length?'':'Now the flame, and the pot goes on it.');return true}}));if(gone())return}

 /* ================= 3. soup for two homes ================= */
 {const st={mine:0,his:0,gave:0},tub=(x,f,l)=>`${sh(x,1040,190)}<g pointer-events="none"><path d="M${x-92} 920H${x+92}L${x+78} 1040H${x-78}Z" fill="#f4f7f8" opacity=".96" ${INK7}/>${f?`<path d="M${x-86} 944H${x+86}L${x+75} 1032H${x-75}Z" fill="#e3a23e"/><circle cx="${x-34}" cy="984" r="14" fill="#ef7f22"/><circle cx="${x+26}" cy="1000" r="14" fill="#ef7f22"/>`:''}${l?`<path d="M${x-102} 902H${x+102}V926H${x-102}Z" fill="#3f7d7a" ${INK7}/>`:''}</g>`,
   bowl=f=>f?cm(thing9('ml_soup',200,1046)):`${sh(200,1046,170)}<g pointer-events="none"><path d="M90 930Q100 1032 160 1034V1046H240V1034Q300 1032 310 930Z" fill="#fbf1e2" ${INK7}/><ellipse cx="200" cy="930" rx="110" ry="30" fill="#f1e0c6" ${INK7}/><path d="M112 978Q200 1006 288 978" stroke="#4a78a8" stroke-width="7" fill="none" stroke-dasharray="16 9"/></g>`;
  await byHand(K8({say:'Soup for my table, and soup for Pieter’s.',sub:'I fill the bowl and the tub.',back:()=>room8(ring(0)+knob(0)+pot(RX+8,RY-22,4)+steam(RX-20)+(st.gave?`<g transform="translate(${PX-500+14} -430)">${tub(500,1,1)}</g>`:'')),
   things:()=>[T('bowl','My bowl',80,880,240,176,bowl(st.mine),{still:1,dot:st.mine?0:1,tap:ui=>{if(st.mine)return;st.mine=1;A.water();ui.say('');ui.draw()}}),
    st.gave?null:T('tub',st.his?'The tub of soup, for Pieter':'The tub',392,890,216,160,tub(500,st.his,st.his),st.his?{}:{still:1,tap:ui=>{st.his=1;A.water();ui.say('I give it to him.');ui.draw()}})],
   places:k=>k==='tub'&&st.his?{piet:[PX-130,300,260,300,'Pieter']}:{},
   drop:(k,p,ui)=>{st.gave=1;A.cloth();ui.say('“Thank you, Pieter. It smells just right.”','Pieter: “Ouma would say it needs more pepper. Good night!”');return true},
   bar:()=>st.gave&&st.mine?['Sit down to supper',ui=>ui.done(1)]:null}));if(gone())return}

 /* ================= 4. supper, with bread. I stop when I've had enough ================= */
 const P9=pic('ml_home',0,0,900,1342),tab=x=>`<rect x="-3000" y="-3000" width="7000" height="3900" fill="#f4e6cb"/><rect x="-3000" y="890" width="7000" height="306" fill="#dcae75"/><rect x="-3000" y="1196" width="7000" height="44" fill="#a06a3e"/><rect x="-3000" y="1240" width="7000" height="3000" fill="#8a5c34"/><g transform="matrix(-1 0 0 1 1 0)">${P9}</g><g transform="matrix(-1 0 0 1 1799 0)">${P9}</g>${P9}`+x,
  TB=()=>deepBox([70,800,760,460],1342),table=a=>({W:900,H:1342,box:TB(),bg:'#f4e6cb',...a}),at=(n,x,y)=>`<g pointer-events="none">${thingAt('ml_home',n,x,y)}</g>`,
  board=(x,y)=>`<g pointer-events="none"><ellipse cx="${x}" cy="${y+4}" rx="176" ry="20" fill="#3a2010" opacity=".25"/><path d="M${x-150} ${y-50}H${x+150}L${x+172} ${y-8}H${x-172}Z" fill="#b9824c" ${INK7}/><path d="M${x-172} ${y-8}H${x+172}V${y+6}H${x-172}Z" fill="#96652f" ${INK7s}/></g>`,
  /* the painted loaf and slice have air round them: this puts their lowest ink on the board, or on the plate */
  loaf=(k,x,y)=>`<g pointer-events="none">${thingAt('ml_home',k,x,y)}</g>`,
  plate=(x,y,w=230)=>`<g pointer-events="none"><ellipse cx="${x}" cy="${y+8}" rx="${w/2+6}" ry="${w*.2}" fill="#3a2010" opacity=".25"/><ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${w*.2}" fill="#fffaf0" ${INK7}/><ellipse cx="${x}" cy="${y-2}" rx="${w*.36}" ry="${w*.135}" fill="none" stroke="#8fb3c4" stroke-width="5"/></g>`,
  slice=(x,y,s=.74)=>`<g pointer-events="none"><svg x="${x-150*s}" y="${y-112*s}" width="${300*s}" height="${216*s}" viewBox="0 0 560 404">${pic('br2',0,0,560,404)}</svg></g>`,
  soup=m=>T('soup','The soup',550,838,190,150,at('ml_soup',644,980),m);
 await scene(1125,table({say:'Soup and bread.',sub:'What do I do first?',back:()=>tab(board(270,970)),things:()=>[T('bread','The bread',140,830,270,146,loaf('br0',270,962),{still:1,tap:ui=>no(ui,'I wash my hands before Hamotzi.')}),soup({still:1,tap:ui=>no(ui,'The bread comes first, and before it I wash my hands.')}),
  T('natla','The washing cup',90,1000,170,190,sh(176,1180,120)+at('o_natla',176,1180),{still:1,tap:ui=>ui.done(1)})]}));if(gone())return;
 cap('');still();await mealWash(1,K);if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
 await byHand(table({say:'I hold the bread, and say Hamotzi.',back:()=>tab(board(270,970)),things:()=>[soup({still:1,tap:ui=>no(ui,'First Hamotzi, on the bread.')}),T('bread','The bread',140,830,270,146,loaf('br0',270,962),{still:1,tap:ui=>ui.done(1)})]}));if(gone())return;await say('hamotzi');if(gone())return;
 {let n=0,s=0;const bite=(h=1500)=>{for(let i=0;i<3;i++)A.noise(h,.12,.14,i*.2,.8)};
  await byHand(table({say:'Hamotzi covers the soup too.',back:()=>tab(board(270,970)+plate(430,1130)),
   things:()=>[T('bread','The bread. I cut a slice',140,830,270,146,loaf('br1',270,962),{still:1,tap:ui=>{if(n)return ui.say('I still have bread on my plate.');n=1;A.cloth();ui.say('');ui.draw()}}),n?T('slice','My slice of bread',330,1046,200,130,slice(430,1104),{still:1,tap:ui=>{if(n>2)return ui.say('I’ve had enough. I don’t have to finish what’s on my plate.','Peninei Halacha, Berakhot 13:3');n++;bite();ui.say('');ui.draw()}}):null,
    soup({still:1,dot:s>2?0:1,tap:ui=>{if(s>2)return ui.say('I’ve had enough soup.');s++;bite(500);ui.say('');ui.draw()}})],
   bar:()=>n>1?['Bentsh',ui=>ui.done(1)]:null}));if(gone())return}
 cap('');still();await mealBentsh([],{});if(gone())return;

 /* ================= 5. what is left of the bread ================= */
 const crumb=(x,y)=>`<g pointer-events="none">${[[-40,4,9],[-18,-8,6],[2,6,10],[26,-4,7],[44,8,6],[-4,-18,5],[18,16,6],[-28,18,5]].map(([a,b,r],i)=>`<path d="M${x+a-r} ${y+b}q${r*.4} ${-r*1.3} ${r} ${-r}t${r} ${r}q${-r} ${r} ${-2*r} 0z" fill="${i%2?'#e3b56c':'#f4dca6'}" stroke="#8a5a30" stroke-width="2.5"/>`).join('')}</g>`,
  crust=(x,y)=>`${sh(x,y,130)}<g pointer-events="none" transform="translate(${x} ${y-44})"><path d="M-62 30Q-76 -30 -30 -42Q30 -54 60 -18Q74 20 52 38Q0 48 -62 30Z" fill="#a9783f" ${INK7}/><path d="M-44 20Q-52 -18 -20 -26Q24 -34 42 -8Q50 16 34 24Q-4 32 -44 20Z" fill="#d9c493" ${INK7s}/>${[[-20,0,13],[14,-8,11],[22,12,8]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#7f9f86" stroke="#4f6f5a" stroke-width="2.5"/><circle cx="${a-2}" cy="${b-2}" r="${r*.4}" fill="#c9dccb"/>`).join('')}</g>`,
  parcel=(x,y)=>`${sh(x,y,130)}<g pointer-events="none" transform="translate(${x} ${y-40})"><path d="M-66 30L-58 -24L-20 -38L34 -34L64 -14L66 28L20 40H-34Z" fill="#cfd6dc" ${INK7}/><path d="M-58 -24L-16 -4L34 -34M-16 -4L-34 40M-16 -4L64 -14M20 40L10 6" stroke="#8b949c" stroke-width="4" fill="none"/></g>`,
  tin=(n)=>`${sh(210,962,280)}<g pointer-events="none"><path d="M76 830H344V958H76Z" fill="#35685b" ${INK7}/><path d="M66 800Q210 776 354 800V836H66Z" fill="#4c8a78" ${INK7}/><path d="M186 792q24 -18 48 0" stroke="#3a2417" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="134" y="862" width="152" height="62" rx="9" fill="#fff6e2" ${INK7s}/><text x="210" y="906" text-anchor="middle" font-size="40" font-weight="700" fill="#2a1c22">Bread</text></g>`,
  bin=`<g pointer-events="none"><ellipse cx="730" cy="1390" rx="120" ry="16" fill="#2a1408" opacity=".35"/><path d="M618 1150H842L820 1390H640Z" fill="#7d8a80" ${INK7}/><path d="M676 1200L686 1380M730 1200V1380M784 1200L774 1380" stroke="#5b665e" stroke-width="7"/><ellipse cx="730" cy="1150" rx="122" ry="34" fill="#3c453f" ${INK7}/></g>`,
  foil=`<g pointer-events="none">${sh(560,962,170)}${at('bk_foil',560,960)}</g>`,
  st={tin:[],crust:'table',crumbs:0},all=()=>st.tin.length===2&&st.crust==='bin'&&st.crumbs,BB=()=>deepBox([50,770,800,620],1420),
  board2=x=>tab(tin()+foil+(st.tin.includes('loaf')?'':board(330,1120).replace('<path','<path data-b="1"'))+(st.tin.includes('slice')?'':'')+bin+x),
  EV={loaf:'the loaf',slice:'the slice'};
 const tidy=a=>({W:900,H:1420,box:BB(),bg:'#f4e6cb',...a});
 await scene(1160,tidy({say:'There’s bread left over, and an old crust from last week.',sub:'My book has a page about it.',back:()=>board2(loaf('br1',330,1112)+crust(730,962)+crumb(520,1160)),things:()=>[T('book','My book about brachot',76,1010,206,188,book(168,1190,'Brachot','#35608a'),{still:1,tap:ui=>ui.done(1)})]}));if(gone())return;
 A.page();still();await pages7('#35608a',[{b:'Peninei Halacha, Berakhot 13:3 and 13:4',h:'Bread that is left over',t:'<p><b>Bread I can still eat, I keep</b> for another meal.</p><p><b>Bread nobody can eat may go in the bin.</b> I wrap it first, out of respect for it. I don’t leave it on a wall outside.</p><p><b>Crumbs</b> I pick up, so that nobody walks on them.</p>'}],'Clear the table');if(gone())return;
 await byHand(tidy({say:'Now I clear the table.',back:()=>board2(st.tin.includes('slice')?'':plate(160,1160,212)),
  things:()=>[st.tin.includes('loaf')?null:T('loaf','What is left of the loaf',210,980,250,140,loaf('br1',330,1112)),st.tin.includes('slice')?null:T('slice','The slice I didn’t finish',70,1080,180,110,slice(160,1138,.68)),
   st.crust==='table'?T('crust','An old crust, with mould on it',660,868,150,106,crust(730,962)):st.crust==='foil'?T('crust','The crust, wrapped in foil',660,868,150,106,parcel(730,962)):null,
   st.crumbs?null:T('crumbs','The crumbs',450,1110,140,90,crumb(520,1160))],
  places:()=>({tin:[70,780,290,180,'The bread tin'],foil:[470,850,180,120,'The foil'],bin:[612,1110,236,210,'The bin',1],floor:[250,1250,320,120,'The floor']}),
  drop:(k,p,ui)=>{
   if(p==='floor')return no(ui,k==='crumbs'?'People would walk on them. I pick crumbs up.':'People would walk on it. Bread doesn’t lie on the floor.','Peninei Halacha, Berakhot 13:4');
   if(k==='loaf'||k==='slice'){if(p==='tin'){st.tin.push(k);A.tone(620,.14,.06);ui.say(st.tin.length>1?'Toast tomorrow.':'');return true}
    if(p==='foil'){ui.say('It’s for tomorrow, so the tin is enough.');return false}return no(ui,'I can still eat this. It goes in the tin for tomorrow.')}
   if(k==='crumbs'){if(p!=='bin'){ui.say(p==='tin'?'They’re too small to keep.':'They’re very small. They don’t need wrapping.');return false}st.crumbs=1;A.noise(2400,.2,.1,0,.7);ui.say('Crumbs this small may go in the bin.');return true}
   if(p==='tin')return no(ui,'There’s mould on it. Nobody can eat it, and it would spoil the good bread.');
   if(p==='foil'){if(st.crust==='foil'){ui.say('It’s wrapped. Now it can go in the bin.');return false}st.crust='foil';A.cloth();A.noise(4200,.3,.1,0,.5);ui.say('Wrapped. Now it can go in the bin.');return true}
   if(st.crust!=='foil')return no(ui,'I wrap bread before it goes in the bin, out of respect for it.','Peninei Halacha, Berakhot 13:4');st.crust='bin';A.tone(300,.2,.08);ui.say('');return true},
  bar:()=>all()?['The table is clear',ui=>ui.done(1)]:null}));if(gone())return;
 still();yearEnd('Soup with Pieter',['I lit the flame, and lit it again when the wind blew it out.',o.by==='p'?'Pieter put the pot on.':'I put the pot on too.','The good bread is in the tin for tomorrow. I wrapped the old crust before I threw it away.'],'Cook it again',()=>openYear(S.who,'psoup'))})()}
