/* ===== THE WEDDING OF DANIEL AND RACHEL =====
   The order is Sam's book 7.3. The halachot are Peninei Halacha, Mishpacha 4:4 (a plain ring), 4:5 (two witnesses who aren't family), 4:6 (the ketubah),
   5:2 and 5:3 (the two cups and the brachot), 5:10 (the fathers lead him, the mothers lead her), 5:12 (the veil), 5:13 (seven circles, and she stands on his right),
   5:14 (everyone stands), 5:15 (the glass) and 5:17 (dancing). The brachot are from Sefaria (Metsudah), and the verse is Tehillim 137:5 and 6.
   It can be played from either side. Pictures: tools/prep45.py */
Object.assign(SAY,{
 harei:{n:'The words of the ring',he:'הרי את מקודשת לי',en:'As I give it to her',ph:[['הֲרֵי אַתְּ מְקֻדֶּשֶׁת לִי','Harei at mekudeshet li','You are consecrated to me'],['בְּטַבַּעַת זוֹ','betaba’at zo','with this ring,'],['כְּדַת מֹשֶׁה וְיִשְׂרָאֵל','kedat Moshe veYisrael','according to the law of Moshe and Israel.']]},
 imesh:{n:'If I forget you, Yerushalayim',he:'אם אשכחך ירושלים',en:'Before the glass',ph:[['אִם אֶשְׁכָּחֵךְ יְרוּשָׁלָיִם תִּשְׁכַּח יְמִינִי','Im eshkachech Yerushalayim, tishkach yemini','If I forget you, Yerushalayim, let my right hand forget.'],['תִּדְבַּק לְשׁוֹנִי לְחִכִּי אִם לֹא אֶזְכְּרֵכִי','tidbak leshoni lechiki im lo ezkerechi','Let my tongue stick to my mouth if I don’t remember you,'],['אִם לֹא אַעֲלֶה אֶת יְרוּשָׁלַיִם עַל רֹאשׁ שִׂמְחָתִי','im lo a’aleh et Yerushalayim al rosh simchati','if I don’t put Yerushalayim above my greatest joy.']]}});
Object.assign(PAGES,{harei:[3],imesh:[1,2]});
const SEVEN=[['The Rabbi','בּוֹרֵא פְּרִי הַגָּפֶן','borei peri hagafen','who creates the fruit of the vine.'],
 ['The Rabbi','שֶׁהַכֹּל בָּרָא לִכְבוֹדוֹ','shehakol bara lichvodo','who created everything for His glory.'],
 ['Grandpa','יוֹצֵר הָאָדָם','yotzer ha’adam','who forms human beings.'],
 ['Ezra’s father','אֲשֶׁר יָצַר אֶת הָאָדָם בְּצַלְמוֹ','asher yatzar et ha’adam betzalmo','who formed people in His image.'],
 ['My uncle','מְשַׂמֵּחַ צִיּוֹן בְּבָנֶיהָ','mesame’ach Tzion bevaneha','who makes Tzion happy with her children.'],
 ['Ezra','מְשַׂמֵּחַ חָתָן וְכַלָּה','mesame’ach chatan vechalah','who makes the groom and the bride happy.'],
 ['The chazan','קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה','kol sason vekol simchah, kol chatan vekol kalah','the sound of joy and the sound of gladness, the voice of a groom and the voice of a bride.']];
YEAR.wed={n:'The wedding of Daniel and Rachel',s:'From the question to the dancing',b:'Shulchan Aruch',src:'Even Ha’ezer 27 to 66',c:'#8a5a6a',own:1,p:[],go:wedding};
/* somebody on the grass: a picture, where the feet are, and how tall. flip turns them round */
const figW=(n,x,y,h,flip,x2='')=>{const[w,H]=META[n],W=w*h/H;return`<g transform="translate(${x} ${y})${flip?' scale(-1 1)':''}" ${x2}>${pic(n,-W/2,-h,W,h)}</g>`};
const shadeW=(x,y,r)=>`<ellipse cx="${x}" cy="${y-3}" rx="${r}" ry="${r*.15}" fill="#1b2a12" opacity=".34"/>`;
/* the guests stand, and I see them from the back. Women on the left, men on the right */
/* no tallit at a wedding, and the men who come are in a dark jacket or a plain one */
const guestW=(w,i,x,y,h)=>figW('g'+w+i%4,x,y,h*.97,0);
/* whoever is nearer to us is bigger: the guests at the two sides, seen over their shoulders */
const guestsW=()=>[['w',0,215,1120,500],['w',3,88,1150,520],['m',0,800,1120,500],['m',1,915,1155,520],['w',2,20,1335,640],['m',3,905,1345,650]].map(q=>guestW(...q)).join('');
const FLW={p:['Proteas','#d9788a','#8c3b52'],r:['White roses','#fffaf0','#c9b98f'],w:['Wild flowers','#8d7cc9','#e0a63c']};
const petalsW=(f,n=34)=>`<g class="ptw" aria-hidden="true">${[...Array(n)].map((_,i)=>`<ellipse cx="${(i*137)%900}" cy="-20" rx="9" ry="5.5" fill="${FLW[f][1+i%2]}" stroke="#5a3a3a55" stroke-width="1" style="animation-delay:-${((i*.37)%4).toFixed(2)}s;animation-duration:${3+i%4*.6}s"/>`).join('')}</g>`;
/* seven lights along the canopy. One is lit for each circle, and later for each bracha */
const lampsW=n=>`<g id="lmw">${[...Array(7)].map((_,i)=>{const x=208+i*82,y=500+Math.sin(i/6*Math.PI)*32;return`<g class="lw${i<n?' on':''}"><path d="M${x} ${y-26}V${y-8}" stroke="#5b4630" stroke-width="3"/><circle cx="${x}" cy="${y+4}" r="30" class="gw"/><path d="M${x-10} ${y-8}h20l-3 26h-14z" fill="#fff3cf" stroke="#5b4630" stroke-width="3"/></g>`}).join('')}</g>`;
/* people standing behind the table of the ketubah */
const behindW=q=>`<g>${q}</g><clipPath id="tbw"><path d="M150 905Q170 835 250 830L250 690H335L345 822Q500 800 690 822Q835 850 835 925V1350H150z"/></clipPath><g clip-path="url(#tbw)">${pic('ketu',0,0,900,1350)}</g>`;
/* a lively tune of our own for the dancing */
/* Hava Nagila, the old nigun */
A.hora=function(){if(!this.ctx)return;const E=330,F=349,G=415,a=440,B=494,C=523,V=[[E,2],[E,3],[G,1],[F,1],[E,1],[G,2],[G,3],[B,1],[a,1],[G,1],[a,2],[a,3],[C,1],[B,1],[a,1],[G,3],[F,1],[E,4]];let t=0;for(let k=0;k<2;k++)for(const[f,n]of V){this.tone(f,.17*n,.09,t,'triangle');if(k)this.tone(f*2,.12*n,.03,t,'triangle');t+=.17*n}for(let i=0;i<32;i++){this.tone(i%2?E:E/2,.13,.05,i*.34,'triangle');if(i%2)this.noise(2400,.05,.05,i*.34,2)}};
A.smash=function(){this.noise(5200,.22,.4,0,1.2);this.noise(2600,.3,.3,.02,.9);for(let i=0;i<8;i++)this.tone(2100+Math.random()*2600,.18,.05,.04+i*.035);this.tone(90,.2,.3)};

/* I draw the veil down over her face, with a finger or the button */
const veilW=(who)=>kept(()=>new Promise(f=>{let p=0,from=null,done=false;const r=$('#vlc'),sv=$('#shul svg'),set=q=>{p=Math.max(p,Math.min(1,q));r.setAttribute('height',300*p);if(p>=1&&!done){done=true;sv.onpointerdown=sv.onpointermove=sv.onpointerup=null;A.cloth();A.good(3);$('#panel').innerHTML='';setTimeout(()=>f('v'),700)}};
 sv.onpointerdown=e=>{from=e.clientY-p*170};sv.onpointermove=e=>{if(from!=null&&e.buttons)set((e.clientY-from)/170)};sv.onpointerup=()=>from=null;
 under(who==='m'?'I draw the veil over her face.':'He draws the veil over my face.','',[['v',who==='m'?'Lower the veil':'I stand still',1]]).then(async()=>{const my=run;for(let q=p;q<1&&my===run;q+=.05){set(q);await wait(22)}if(my===run)set(1)})}));
/* seven times round him. As Rachel I lead the way with a finger, or one circle for each press. As Daniel I watch her go by */
const circlesW=who=>kept(()=>new Promise(f=>{const my=run,g=$('#brw'),bk=$('#bkw'),fr=$('#frw'),C=[450,930],R=[178,46];let a=Math.PI,tot=0,n=0,last=null,go=0,fin=false,face=1;
 const draw=d=>{const s=Math.sin(a),x=C[0]+R[0]*Math.cos(a),y=C[1]+R[1]*s,h=1+.13*s;if(d)face=-Math.sin(a)*d>=0?1:-1;g.setAttribute('transform',`translate(${x.toFixed(1)} ${(y-Math.abs(Math.sin(a*4))*3.5).toFixed(1)}) rotate(${(Math.sin(a*4)*.8).toFixed(2)}) scale(${(h*face).toFixed(3)} ${h.toFixed(3)})`);const P=s<0?bk:fr;if(g.parentNode!==P)P.appendChild(g)},
  move=d=>{if(fin)return;a+=d;tot+=d;draw(d);const k=Math.min(7,Math.floor(Math.abs(tot)/6.2832+.001));while(n<k){$$('#lmw .lw')[n].classList.add('on');A.tone([262,294,330,349,392,440,523][n],.7,.1);n++;say()}if(n>=7&&!fin){fin=true;stop();A.good(5);setTimeout(()=>my===run&&f('7'),900)}},
  say=()=>{const e=$('#panel .und');if(e)e.innerHTML=(n?`${['Once','Twice','Three times','Four times','Five times','Six times','Seven times'][n-1]}.`:who==='w'?'I walk round him seven times.':'She walks round me seven times.')+'<small>Hashem made the world in seven days, and we’re building a home.</small>'};
 const sv=$('#shul svg'),pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return Math.atan2((q.y-C[1]+90)/.5,q.x-C[0])},stop=()=>{sv.onpointerdown=sv.onpointermove=sv.onpointerup=null;clearInterval(tm)};
 if(who==='w'){sv.onpointerdown=e=>{last=pt(e);go=0};sv.onpointermove=e=>{if(last==null||!e.buttons)return;const q=pt(e);let d=q-last;d=Math.atan2(Math.sin(d),Math.cos(d));last=q;move(Math.max(-.35,Math.min(.35,d)))};sv.onpointerup=()=>last=null}else go=99;
 const tm=setInterval(()=>{if(my!==run)return stop();if(go>0){const d=.07;go-=d/6.2832;move(d)}},30);
 panel(`<p class="und" role="status"></p>${who==='w'?'<button class="btn" data-ci>Walk round him</button>':'<button class="btn" data-sm>Smile at her</button>'}`,0);document.body.className='pan sh';say();shulFit();draw(0);
 on('[data-ci]',()=>{A.step();go=Math.min(2,Math.max(0,go)+1)});on('[data-sm]',()=>{A.tone(784,.2,.06);A.tone(988,.25,.05,.1);g.classList.remove('glw');void g.getBBox();g.classList.add('glw')})}));
/* the seven brachot. The first two go to one person, so six people are honoured */
const sevenW=()=>kept(()=>new Promise(f=>{let i=0;const draw=()=>{const[w,he,tr,en]=SEVEN[i];cap('');panel(`<div class="page wdp"><small>${w}</small><p class="he">${he}</p><p class="tl">${tr}</p><p class="tr">${en}</p></div><button class="btn" data-am>Amen</button>`,0);document.body.className='pan sh';shulFit();on('[data-am]',()=>{$$('#lmw .lw')[i].classList.add('on');A.tone([392,440,494,523,587,659,784][i],.6,.1);i++;if(i<7)return draw();$('#panel').innerHTML='';f('7')})};draw()}));

function wedding(a){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',o={fl:'r',ring:0};let q;
 const next=async(fn,ms=650)=>{$('#fade').style.opacity=1;await wait(rewinding()?0:ms);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:300)},
  /* the garden. mid is drawn under the canopy, and top over everyone */
  garden=(t,mid,{crowd=1,lamps=0,z=[450,790,900],top=''}={})=>{S.t=t;view('chup',450,lampsW(lamps)+mid+(crowd?guestsW():'')+top);Z=z;if(crowd)dressAll();shulFit()},
  /* the Rabbi is Sam */
  rabbiW=(n='rb_cup')=>shadeW(668,907,46)+figW(n,668,905,356,0),
  pair=(v=1,x2='',rb='rb_cup')=>rabbiW(rb)+shadeW(385,935,60)+shadeW(520,935,42)+figW(v?'wd_wv':'wd_w',385,935,372,0)+figW('wd_m',520,935,385,0)+x2;
 a=await pickUp('wed','I stopped halfway through the wedding.',a);if(gone())return;

 /* ---- the question ---- */
 S.t=1050;easel(1500,1000,820,pic('view',0,0,1500,1000));
 q=await pickOne(W?'Daniel: “I’d like to show you something this evening. Where shall we go?”':'It’s a year since we met at Ezra’s seder. I’d like to ask Rachel to marry me. Where?','',[['hill','Up the hill, at sunset'],['gate','To Ezra’s gate, where we said goodnight']]);if(gone())return;o.at=q;
 await next(()=>{S.t=q==='hill'?1100:1230;if(q==='hill')easel(1500,1000,700,pic('view',0,0,1500,1000)+'<path d="M-10 900Q400 850 760 885T1510 870V1010H-10z" fill="#6d7a3c" stroke="#33401c" stroke-width="5"/>'+shadeW(590,965,85)+shadeW(810,965,85)+figW('m_stand',590,965,470,0)+figW('w_stand',810,965,440,0)+'<rect width="1500" height="1000" fill="#f08a3c" opacity=".13"/>');
  else easel(1190,898,600,pic('street',0,0,1190,898)+'<rect width="1190" height="898" fill="#101a4a" opacity=".5"/><defs><radialGradient id="lgw"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffc75e" stop-opacity="0"/></radialGradient></defs><circle cx="505" cy="560" r="260" fill="url(#lgw)"/>'+shadeW(515,850,62)+shadeW(680,850,62)+figW('m_stand',515,850,340,0)+figW('w_stand',680,850,318,0));Z=q==='hill'?[700,700,620]:[600,640,560];shulFit()});if(gone())return;
 if(W){q=await under('Daniel: “Rachel, will you marry me?”','',[['y','Yes!'],['long','Yes. What took you so long?'],['noa','Can I tell Noa first?']]);if(gone())return;o.said=q;A.good(5);
  await under(q==='y'?'Daniel: “She said yes!”':q==='long'?'Daniel: “I practised on the stairs. For three weeks.”':'Daniel: “You could tell me first.”',q==='y'?'There’s nobody here but us, and he says it again.':q==='long'?'So that’s who my neighbours could hear.':'Yes, Daniel. Yes.',[['ok','Phone our parents',1]])}
 else{q=await under('This is the moment. How do I say it?','',[['s','Will you marry me?'],['l','I love learning with you. Shall we do it all our lives?'],['r','I’ve written down my reasons. There are forty.']]);if(gone())return;o.said=q;A.good(5);
  await under(q==='s'?'Rachel: “Yes!”':q==='l'?'Rachel: “All our lives. Yes!”':'Rachel: “Yes. Now read me all forty.”',q==='r'?'It takes a while. Number twelve is about soup.':'We both forget what we were going to say next.',[['ok','Phone our parents',1]])}
 if(gone())return;

 /* ---- the ring, or the flowers ---- */
 if(!W){await next(()=>{S.t=660;const R={plain:[300,1010,150],stone:[600,1000,150],leaf:[300,1130,150],stones:[600,1130,150]};view('jewel',450,Object.entries(R).map(([k,[x,y,w]])=>{const[a1,b1]=META['rg_'+k],h=w*b1/a1;return`<g class="rgw" id="r_${k}">${pic('rg_'+k,x-w/2,y-h/2,w,h)}</g>`+TP(k,x-95,y-58,190,116,{plain:'A plain gold ring',stone:'A ring with a diamond',leaf:'A ring with leaves',stones:'A ring with many stones'}[k]).replace(/<circle.*?\/>/,'')}).join(''));Z=[450,800,1050];shulFit()});if(gone())return;
  const T={plain:'“Smooth gold, all the way round. What you see is what you pay for.”',stone:'“Is it a diamond, or glass? Most people can’t tell by looking.”',leaf:'“How much is for the gold, and how much for the work? You’d have to ask me.”',stones:'“I counted twenty-two. I’d have to look up the price myself.”'};
  let c='The jeweller: “For the wedding itself? Pick one up, and I’ll tell you about it.”',s='Tap a ring.';
  for(;;){q=await pickOne(c,s,[]);if(gone())return;$$('.rgw').forEach(e=>e.classList.remove('up'));const e=$('#r_'+q);if(e)e.classList.add('up');A.tone(1568,.5,.05);const k=q;q=await pickOne('The jeweller: '+T[k],'',[['take','I’ll take this one',1],['put','Look at another']]);if(gone())return;
   if(q==='take'&&k==='plain')break;if(q!=='take'){if(T[q]){}c='The jeweller: “Take your time.”';s='Tap a ring.';if(e)e.classList.remove('up');continue}
   A.no();helped('wed');c='The jeweller: “For the chuppah I sell plain ones. Rachel must know exactly what she’s being given, with no guessing.”';s='She can wear the others any other day.';if(e)e.classList.remove('up')}
  A.good(3);await until('wed','“A plain one. Shall I wrap it now, or will you pay after the wedding?”','',[['now','I’ll pay now'],['late','After the wedding']],'now',{late:'I can only give Rachel what’s already mine. I pay for it first.'});if(gone())return}
 else{await next(()=>garden(600,figW('noa2',610,985,400,0),{crowd:0,z:[450,760,900]}));if(gone())return;q=await pickOne('Noa: “This is the garden! Which flowers do you want on the chuppah?”','',[['p','Proteas'],['r','White roses'],['w','Wild flowers']]);if(gone())return;o.fl=q;A.good(3);
  await okay(q==='p'?'Noa: “Very Cape Town. I’ll fight the sunbirds for them.”':q==='r'?'Noa: “White roses. Your gran will cry.”':'Noa: “I’ll pick them myself. Don’t ask me where.”','','Thank you, Noa');if(gone())return}

 /* ---- the week before: by Ashkenazi custom we don't see each other ---- */
 await next(()=>{S.t=640;easel(1190,898,500,pic('street',0,0,1190,898)+pic('car2_s',190,632,380,199)+`<g id="hdw">${shadeW(700,850,58)}${figW(W?'w_stand':'m_stand',700,850,W?300:318,0)}</g><g id="ohw"></g>`);Z=[520,640,620];shulFit()});if(gone())return;A.buzz();
 q=await pickOne(`This week we don’t see each other. It’s our custom. ${W?'Ezra: “Daniel’s walking down your road!”':'Noa: “Rachel’s walking down your road!”'}`,'Quick!',[['car','Hide behind the car'],['eyes','Shut my eyes'],['run','Go the long way round']]);if(gone())return;o.hid=q;
 {const h=$('#hdw');if(h)h.innerHTML=q==='car'?`<g clip-path="url(#cpw)">${figW(W?'w_stand':'m_stand',390,842,W?290:305,0)}</g>`:q==='eyes'?shadeW(700,850,58)+figW(W?'w_stand':'m_stand',700,850,W?300:318,0):'';const v=$('#shul svg');if(v&&q==='car'){v.insertAdjacentHTML('afterbegin','<defs><clipPath id="cpw"><path d="M0 0H1190V660H0z"/></clipPath></defs>');const c=h.previousElementSibling;v.insertBefore(h,c)}
  const w=$('#ohw');if(w)w.innerHTML=`<g class="wkw">${shadeW(980,868,58)}${figW(W?'m_stand':'w_stand',980,868,W?318:300,1)}</g>`;A.step()}
 await okay(q==='car'?(W?'Ezra: “He’s gone. Rachel, I can see your hair above the roof.”':'Noa: “She’s gone. Daniel, I can see your kippah above the roof.”'):q==='eyes'?(W?'Ezra: “That isn’t how hiding works.”':'Noa: “That isn’t how hiding works.”'):'I go round four blocks and past the shul twice.',q==='run'?'I meet everyone I know. Nobody asks why I’m running.':'I heard footsteps, and somebody trying not to laugh.','Only a few more days');if(gone())return;

 /* ---- the day: the ketubah for him, the guests for her ---- */
 if(!W){const inked=n=>`<g fill="none" stroke="#3b3550" stroke-linecap="round">${[...Array(7)].map((_,i)=>`<path d="M${345+(i%2)*4} ${872+i*18}q20 -5 40 0t40 0t40 0t40 0t${40-(i===6?30:0)} 0" stroke-width="3" opacity=".55"/>`).join('')}<path class="sgw${n>0?' go':''}" pathLength="1" d="M360 1018q14 -22 20 0t22 -6t18 6t26 -10" stroke-width="4"/><path class="sgw${n>1?' go':''}" pathLength="1" d="M490 1018q10 -24 22 -2t16 -10t24 12t30 -14" stroke-width="4"/></g>`;
  await next(()=>{S.t=960;view('ketu',450,behindW(figW('rb_read',560,1130,640,0))+`<g id="inkw">${inked(0)}</g>`);Z=[470,860,900];shulFit()});if(gone())return;
  await okay('It’s our wedding day. The Rabbi: “This is the ketubah: everything you’re promising Rachel. It’s written in Aramaic, which everyone spoke then.”','I promise to respect her, to feed her and to look after her.','I promise');if(gone())return;
  q=await kept(()=>new Promise(f=>{const P=[['ezra','Ezra'],['dad','My dad'],['chaz','The chazan'],['bro','Rachel’s brother']],in1=new Set();const draw=c=>{cap(c||'The Rabbi: “Who will your two witnesses be?”',c?'':'They’ll watch everything, and sign.');panel(`<div class="list duo">${P.map(([k,t])=>`<button class="btn alt" data-wt="${k}" aria-pressed="${in1.has(k)}">${t}</button>`).join('')}</div>`,0);document.body.className='pan sh';shulFit();
   on('[data-wt]',b=>{const k=b.dataset.wt;if(k==='dad'||k==='bro'){A.no();return draw(k==='dad'?'The Rabbi: “Your dad has a big day too. But a witness can’t be family.”':'The Rabbi: “He’s Rachel’s family. A witness can’t be related to either of you.”')}A.tick();in1.add(k);if(in1.size===2){$('#panel').innerHTML='';return f('ok')}draw('And one more?')})};draw()}));if(gone())return;
  put('inkw',inked(2));A.page();await wait(1500);if(gone())return;await okay('Ezra and the chazan have signed.','Outside, everyone has started singing.','Go to Rachel');if(gone())return}
 else{const P={noa:['Noa','“I’ve got tissues, safety pins and a sandwich. What do you need?”','A sandwich, please'],gran:['Gran','“My mother wore lace like that. Come closer, let me look at you.”','Look all you like, Gran'],leah:['Leah','“I nearly didn’t come. I’m so glad I did.”','I’m glad too']},seen=[];
  await next(()=>garden(960,shadeW(450,955,75)+figW('wd_w',450,955,430,0)+figW('noa_wd',690,975,400,0),{crowd:0,z:[500,740,860]}));if(gone())return;
  while(seen.length<2){q=await pickOne(seen.length?'I can hear the men singing. There’s time for one more.':'It’s our wedding day, and everyone wants a minute with me. Who’s first?','',Object.keys(P).filter(k=>!seen.includes(k)).map(k=>[k,P[k][0]]));if(gone())return;seen.push(q);await okay(`${P[q][0]}: ${P[q][1]}`,'',P[q][2]);if(gone())return}
  o.seen=seen}

 /* ---- the bedeken: he covers her face with the veil ---- */
 await next(()=>garden(1000,`<defs><clipPath id="vlp"><rect id="vlc" x="-250" y="-560" width="500" height="0"/></clipPath></defs>${shadeW(350,985,90)}${shadeW(600,985,62)}<g transform="translate(350 985)">${(()=>{const[w,h]=META.wd_w,H=540,X=w*H/h;return pic('wd_w',-X/2,-H,X,H)+`<g clip-path="url(#vlp)">${pic('wd_wv',-X/2,-H,X,H)}</g>`})()}</g>${figW('wd_m',600,985,560,0)}`,{crowd:0,z:[470,730,760]}));if(gone())return;
 if(W){q=await under('They’re dancing him in. I haven’t seen him for a week.','What do I say?',[['hi','Hello'],['tie','Your tie’s crooked'],['no','Nothing. I just look']]);if(gone())return;await under(q==='hi'?'Daniel: “Hello.”':q==='tie'?'Daniel: “My dad tied it. Twice.”':'He doesn’t say anything either.',q==='hi'?'We’ve both forgotten every other word.':'',[['ok','I’m ready',1]])}
 else await under('There she is. I haven’t seen her for a week.','Everyone stops singing.',[['ok','Walk up to her',1]]);
 if(gone())return;await veilW(S.who);if(gone())return;
 await under(W?'Everything looks soft now, like early morning.':'I’m promising to look after her.','Our fathers bless her.',[['ok','To the chuppah',1]]);if(gone())return;

 /* ---- to the chuppah ---- */
 /* my own walk is through my own eyes: the canopy comes nearer with every step. The other one comes in from the side, the way they're painted, so nobody slides */
 const mine=async(x)=>{const T=rewinding()?1:4200,t0=performance.now();let k=0;while(!gone()){const p=Math.min(1,(performance.now()-t0)/T),st=p*9;Z=[450+(x-450)*p,800-60*p-Math.abs(Math.sin(st*Math.PI))*7,980-560*p];shulFit();if(st>=k){k++;A.step()}if(p>=1)break;await wait(16)}},
  comes=async(who,x0,x1)=>{const T=rewinding()?1:3600,t0=performance.now(),N=who==='m'?['wd_mw','wd_m']:['wd_wv'],H=who==='m'?385:372;put('wkw',`<ellipse cy="-3" rx="${who==='m'?40:58}" ry="8" fill="#1b2a12" opacity=".34"/>`+N.map((n,i)=>`<g data-f="${i}"${i?' style="display:none"':''}>${figW(n,0,0,H,0)}</g>`).join(''));let k=-1;
   while(!gone()){const p=Math.min(1,(performance.now()-t0)/T),st=p*11,j=Math.floor(st),g=$('#wkw');if(!g)return;g.setAttribute('transform',`translate(${(x0+(x1-x0)*p).toFixed(1)} ${(935-Math.abs(Math.sin(st*Math.PI))*4).toFixed(1)}) rotate(${who==='w'?(Math.sin(st*Math.PI)*.7).toFixed(2):0})`);if(j!==k){k=j;A.step();if(N[1])$$('#wkw [data-f]').forEach(e=>e.style.display=+e.dataset.f===(p>=1?1:j%2)?'':'none')}if(p>=1)break;await wait(16)}};
 await next(()=>{garden(1015,W?'<g id="wkw"></g>':'',{z:W?[450,740,860]:[450,800,980]})});if(gone())return;
 await under(W?'His father and my father walk with him as far as the canopy.':'My father and Rachel’s father walk with me.','',[['ok',W?'Watch him come':'Start walking',1]]);if(gone())return;$('#panel').innerHTML='';if(W)await comes('m',790,520);else await mine(520);if(gone())return;
 await next(()=>garden(1020,shadeW(520,935,42)+figW('wd_m',520,935,385,0)+(W?'':'<g id="wkw"></g>'),{z:W?[450,800,980]:[450,740,860]}),350);if(gone())return;
 await under(W?'My mother and his mother walk with me.':'And here she comes, with our mothers.',W?'He takes a step towards me.':'I take a step towards her.',[['ok',W?'Start walking':'Wait for her',1]]);if(gone())return;$('#panel').innerHTML='';if(W)await mine(450);else await comes('w',110,385);if(gone())return;
 await next(()=>{const[w,h]=META.wd_wv,H=355,X=w*H/h;garden(1025,`<g id="bkw"></g>${shadeW(450,937,44)}${figW('wd_m',450,937,385,0)}<g id="frw"><g id="brw"><ellipse cy="-3" rx="56" ry="8" fill="#1b2a12" opacity=".34"/>${pic('wd_wv',-X/2,-H,X,H)}</g></g>`,{z:[450,740,700]})},350);if(gone())return;
 await circlesW(S.who);if(gone())return;

 /* ---- the ring ---- */
 await next(()=>garden(1032,pair(),{lamps:7,z:[450,740,700]}),350);if(gone())return;
 await under(W?'I stand on his right. The Rabbi says two brachot over a cup of wine.':'She stands on my right. The Rabbi says two brachot over a cup of wine.','We each take a sip.',[['ok','Amen',1]]);if(gone())return;A.good(2);
 const FG={thumb:[2,118,58,110,'The thumb'],index:[48,18,52,160,'The forefinger'],mid:[98,0,48,160,'The middle finger'],ring:[146,14,48,160,'The ring finger'],pinky:[194,60,52,130,'The little finger']};
 await next(()=>{S.t=1035;easel(900,1350,450,`<g opacity=".9" style="filter:blur(7px)">${pic('chup',-450,-800,1800,2700)}</g><rect width="900" height="1350" fill="#fff6e6" opacity=".28"/><g transform="translate(170 250) scale(2)">${pic('hR',0,0,283,460)}<g id="rnw"></g>${Object.entries(FG).map(([k,[x,y,w,h,t]])=>TP(k,x,y,w,h,t).replace(/<circle.*?\/>/,'')).join('')}</g>`);Z=[450,700,1000];shulFit()},350);if(gone())return;
 {const why={thumb:'Not the thumb.',mid:'One finger over.',ring:'Many people wear it there afterwards. Under the chuppah it goes on another finger.',pinky:'It would fall off!'};let c=W?'He’s holding the ring. Which finger do I hold out?':'Her right hand. Which finger does the ring go on?',s='Tap a finger.';
  for(;;){q=await pickOne(c,s,[]);if(gone())return;if(q==='index')break;A.no();helped('wed');c=why[q]||c;s=q==='ring'||q==='mid'?'It goes on the forefinger, where the witnesses can see it.':'Which finger would the witnesses see best?'}}
 const ringOn=`<g class="rdw"><path d="M66 140q17 9 35 -2l2 10q-18 11 -36 2z" fill="#e9b949" stroke="#7a5315" stroke-width="2" stroke-linejoin="round"/><path d="M74 146q8 2 14 0" stroke="#fff2c0" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
 if(W){await okay('Daniel: “הֲרֵי אַתְּ מְקֻדֶּשֶׁת לִי בְּטַבַּעַת זוֹ כְּדַת מֹשֶׁה וְיִשְׂרָאֵל.”','“You are consecrated to me with this ring, according to the law of Moshe and Israel.”','I hold out my finger');if(gone())return}
 else{cap('The words come first.');await sayIt('harei');if(gone())return}
 put('rnw',ringOn);A.tone(1318,.9,.09);A.tone(1976,1.1,.05,.12);await okay(W?'The ring is on my finger, and two witnesses saw it.':'The ring is on her finger, and two witnesses saw it.','That’s the moment that makes it a marriage.','Look up');if(gone())return;

 /* ---- the ketubah, and the seven brachot ---- */
 await next(()=>garden(1040,pair(1,`<g id="ktw" class="${W?'':'mine'}"><rect x="425" y="730" width="54" height="70" rx="4" fill="#fffaf0" stroke="#8a4a3a" stroke-width="5"/><path d="M437 748h30M437 760h30M437 772h30" stroke="#6b6070" stroke-width="3"/></g>`,'rb_read'),{lamps:0,z:[450,740,700]}),350);if(gone())return;
 if(W){q=await under('The Rabbi reads the ketubah aloud, and Daniel gives it to me. It’s mine.','Who shall keep it safe while we dance?',[['mum','My mom'],['noa','Noa']]);if(gone())return;await under(q==='mum'?'Mom puts it in her bag, and zips the bag, and holds the zip.':'Noa: “I won’t even put it down to eat. I’ll put it down to eat.”','',[['ok','Thank you',1]])}
 else await under('The Rabbi reads the ketubah aloud. It’s what I’ve promised her, so it belongs to her.','',[['ok','Give it to Rachel',1]]);
 if(gone())return;A.page();$('#ktw')?.classList.add('gn');await wait(500);if(gone())return;
 await under('Now a second cup of wine, and seven brachot.','We’ve asked six people to say them.',[['ok','Listen',1]]);if(gone())return;await sevenW();if(gone())return;
 await under(W?'Daniel drinks, and then he gives me the cup.':'I drink, and then I give Rachel the cup.',W?'The first time, my mother gave it to me. Now we’re married.':'The first time, her mother gave it to her. Now we’re married.',[['ok','L’chaim',1]]);if(gone())return;

 /* ---- the glass ---- */
 const fall=()=>petalsW(o.fl);
 await next(()=>garden(1046,`<g id="cpl">${rabbiW()}${shadeW(330,935,60)}${figW('wd_wv',330,935,372,0)}${shadeW(575,935,46)}${figW('wd_mw',560,935,385,0)}</g><g id="glw">${pic('gls0',430,905,86,43)}</g>`,{lamps:7,crowd:1,z:[510,740,700]}),350);if(gone())return;
 if(!W){cap('');await sayIt('imesh');if(gone())return}else{await under('Daniel: “If I forget you, Yerushalayim, let my right hand forget.”','Even today, we remember that the Beit Hamikdash isn’t rebuilt.',[['ok','Remember',1]]);if(gone())return}
 await under('Everyone goes quiet.',W?'He lifts his foot.':'The glass is under my foot.',[['ok',W?'Listen for it':'Stamp!',1]]);if(gone())return;
 A.smash();put('glw',pic('gls1',430,915,86,32));put('cpl',rabbiW('rb_laugh')+shadeW(330,935,60)+figW('wd_w',330,935,372,0)+shadeW(520,935,42)+figW('wd_m',520,935,385,0));$('#shul').classList.add('shw');$('#shul svg').insertAdjacentHTML('beforeend',fall());A.good(6);setTimeout(()=>{if(!gone())A.hora()},500);
 await under('MAZAL TOV!','',[['ok','Mazal tov!',1]]);if(gone())return;$('#shul').classList.remove('shw');

 /* ---- a few quiet minutes ---- */
 await next(()=>{S.t=1130;view('ketu',450,behindW(figW('wd_w',455,1130,600,0)+figW('wd_m',655,1130,620,0)));Z=[480,740,900];shulFit()});if(gone())return;
 q=await under('The door closes. Two witnesses stand outside, and for the first time today it’s quiet.','What do we do first?',[['eat','Eat something'],['talk','Remember how it began'],['sit','Just sit down']]);if(gone())return;
 const him=W?'Daniel':'Rachel',where=o.at==='hill'?'the hill':'Ezra’s gate',hid=o.hid==='car'?'hiding behind the car':o.hid==='eyes'?'standing there with my eyes shut':'running round four blocks';
 await under(q==='eat'?`${him}: “I’ve never been so hungry in my life.”`:q==='talk'?`${him}: “I knew at ${where}. I think I knew before ${where}.”`:`${him}: “We’re married.”`,q==='eat'?'There’s one sandwich. We’re very fair about it.':q==='talk'?`I tell ${W?'him':'her'} about ${hid}.`:'We say it a few times, to hear how it sounds.',[['ok','They’re calling us',1]]);if(gone())return;

 /* ---- the dancing: men with him, women with her, on two sides of the flowers ---- */
/* the flowers run down the middle of the hall: women on the left, men on the right, and each side can see the other */
 const bride=S.who==='w',shd=(x,y,r)=>`<ellipse cx="${x}" cy="${y-3}" rx="${r}" ry="${r*.15}" fill="#4a230c" opacity=".34"/>`,
  /* two circles, the women's and the men's. Whoever is at the back faces us, and whoever is in front has their back to us */
  ring=(w,cx)=>`<g class="hring" data-c="${cx}"><g class="hb"></g><g class="hm"></g><g class="hf"></g>${[0,1,2,3].map(i=>`<g class="hp" data-i="${i}"><ellipse cy="-3" rx="52" ry="8" fill="#4a230c" opacity=".3"/><g>${figW('f'+w+i,0,0,370,0)}</g><g>${figW('b'+w+i,0,0,370,0)}</g></g>`).join('')}</g>`,
  duo=(k,how,a,b,h)=>`<g class="hme" data-h="${how}" data-k="${k}">${how==='chair'?`<g class="chw">${figW(k?'ch_m':'ch_w',0,0,350,0)}</g>`:`<g class="h2">${figW(b,0,0,h,0)}</g><g class="h1">${figW(a,0,0,h+8,0)}</g>`}</g>`,
  dance=(cls,up)=>{const how=up?'chair':cls;S.t=1210;view('hall',450,'<rect width="900" height="1350" fill="#2a1430" opacity=".2"/>'+`<g class="bbw">${shd(450,775,40)}${figW('rb_laugh',450,775,265,0)}</g>`+ring('w',205)+ring('m',695)+petalsW(o.fl,16));
   $$('.hring').forEach((g,k)=>g.querySelector('.hm').innerHTML=duo(k,(k===1)===!bride||how==='chair'?how:'swy',k?'dn_m':'dn_w',k?'dn_e':'dn_n',335));Z=bride?[300,870,820]:[600,870,820];dressAll();shulFit();
   const R=$$('.hring').map(g=>({cx:+g.dataset.c,b:g.querySelector('.hb'),f:g.querySelector('.hf'),m:g.querySelector('.hme'),p:[...g.querySelectorAll('.hp')]})),live=R[0].b;
   const go=t=>{if(!live.isConnected)return;const u=t/1000,hop=Math.abs(Math.sin(u*Math.PI*1.47))*13;R.forEach(q=>{const v=u*(how==='jpw'?.95:.72);q.p.forEach((e,i)=>{const a=v+i*Math.PI/2,s=Math.sin(a),z=.9+.13*s,P=s<0?q.b:q.f;e.setAttribute('transform',`translate(${(q.cx+178*Math.cos(a)).toFixed(1)} ${(1010+112*s-hop).toFixed(1)}) rotate(${(Math.sin(u*4.6+i)*2).toFixed(1)}) scale(${z.toFixed(3)})`);if(e.parentNode!==P){P.appendChild(e);e.children[1].style.display=s<0?'':'none';e.children[2].style.display=s<0?'none':''}});
     const h=q.m.dataset.h,A1=q.m.querySelector('.h1'),A2=q.m.querySelector('.h2');q.m.setAttribute('transform',`translate(${q.cx} ${h==='chair'?940:1000})`);if(!A1)return;const w=h==='spw'?u*4.2:Math.sin(u*2.3)*.25,j=h==='jpw'?Math.abs(Math.sin(u*Math.PI*1.47))*70:hop,c=Math.cos(w)*62,y=Math.sin(w)*26;A1.setAttribute('transform',`translate(${(-c).toFixed(1)} ${(y-j).toFixed(1)})`);A2.setAttribute('transform',`translate(${c.toFixed(1)} ${(-y-(h==='jpw'?j*.7+hop:hop)).toFixed(1)})`);const top=y>=0?A1:A2;if(h==='spw'&&q.m.lastElementChild!==top)q.m.appendChild(top)});requestAnimationFrame(go)};requestAnimationFrame(go)};
 await next(()=>dance('swy',0));if(gone())return;A.hora();const D={spin:'Spin',jump:'Jump',chair:'Up on a chair!'},did=[];let c=W?'The women pull me into their circle, and Noa takes my hands.':'The men pull me into their circle, and Ezra takes my hands.',s='Making us happy is their mitzvah, and they’re very good at it.';
 while(did.length<3){q=await under(c,s,Object.entries(D).filter(([k])=>!did.includes(k)));if(gone())return;did.push(q);if(!rewinding()){dance({spin:'spw',jump:'jpw',chair:''}[q],q==='chair');A.hora()}
  c=q==='spin'?(W?'Round and round! My veil flies out behind me.':'Round and round! I’m holding on to my kippah.'):q==='jump'?(W?'Noa jumps higher than anyone. Her shoe nearly comes off.':'Ezra jumps higher than anyone. His shoe nearly comes off.'):`They lift me up, and over the flowers I can see ${W?'Daniel on his chair':'Rachel on her chair'}.`;s=q==='chair'?'We wave. Then we both hold on very tightly.':''}
 await under(c,s,[['ok','Dance until the lights go out',1]]);if(gone())return;

 /* ---- the week after, in our own home ---- */
 await next(()=>{S.t=1140;easel(1200,800,600,pic('home2',0,0,1200,800)+'<rect width="1200" height="800" fill="#f0a050" opacity=".1"/>'/* Rachel covers her hair now, and that picture isn't painted yet, so the two of them aren't shown here */);Z=[600,470,640];shulFit()});if(gone())return;
 await until('wed','Our own home! For a week, friends make us supper, and after bentching they say the sheva brachot again. We have a minyan. Who else must come?','',[['us','Only the two of us'],['ez','Ezra. He knows all the tunes'],['un','Uncle Norman, whose plane was late']],'un',{us:'It’s a celebration, so we need company.',ez:'He’s coming! But we need somebody who wasn’t at the wedding, so that the joy is new.'});if(gone())return;
 yearEnd('The wedding of Daniel and Rachel',[o.at==='hill'?'It began on the hill, at sunset.':'It began at Ezra’s gate, under the stars.',W?`${FLW[o.fl][0]} on the chuppah, seven circles, and a ring on my forefinger.`:'A plain gold ring, seven circles, and one broken glass.','We remembered Yerushalayim, and then everyone danced.'],'The wedding again',()=>wedding(1))})()}
