/* ===== THE WEDDING OF DANIEL AND RACHEL =====
   The order is Sam's book 7.3. The halachot are Peninei Halacha, Mishpacha 4:4 (a plain ring), 4:5 (two witnesses who aren't family), 4:6 (the ketubah),
   5:2 and 5:3 (the two cups and the brachot), 5:10 (the fathers lead him, the mothers lead her), 5:12 (the veil), 5:13 (seven circles, and she stands on his right),
   5:14 (everyone stands), 5:15 (the glass) and 5:17 (dancing). The brachot are from Sefaria (Metsudah), and the verse is Tehillim 137:5 and 6.
   It can be played from either side. Pictures: tools/prep45.py
   Added from Peninei Halacha, Mishpacha (ph.yhb.org.il/11-05-SS): 5:2 the two brachot over the first cup, and the ending of Birkat Erusin;
   5:5 the witnesses see us go into the room, and food and drink are put there; 5:9 the Ashkenazi custom that the two of them fast on the day, "to come to
   their wedding seriously and knowing what they take on"; 5:25 at a meal in the seven days, with ten men, the seven brachot are said after Birkat Hamazon
   over a cup of wine, and one of those at the table is a new face, "somebody who hasn't yet shared in their simcha, and because of him there is more of it".
   For Ashkenazim one new face is enough, and on Shabbat and Yom Tov none is needed.
   Sam: "In the yichud room it's sushi or some other kind of hors d'oeuvres. I choose and get the option and say the bracha. At sheva brachot the same but
   with fancy dinner food. And people should be there including uncle Norman." "When we have the two witnesses they should be there in the frame."
   Sam, 1 January 2027: in the yichud room a bracha is said after the food too, and the zimun at the sheva brachot has the wedding's words (meal.js).
   The text that was here before is kept: git show doors:src/items/the-wedding.js */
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
YEAR.wed={n:'The wedding of Daniel and Rachel',s:'From the proposal to the dancing',b:'Shulchan Aruch',src:'Even Ha’ezer 27 to 66',c:'#8a5a6a',own:1,p:[],go:wedding};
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
/* seven bunches of the flowers she chose, along the canopy. One opens for each circle, and nods for each bracha */
const bloomsW=(n,f)=>`<g id="lmw">${[...Array(7)].map((_,i)=>{const x=190+i*87,y=506+Math.sin(i/6*Math.PI)*34,[w,h]=META['spray'+f],X=i%2?92:104;return`<g transform="translate(${x} ${y.toFixed(1)})"><g class="lw${i<n?' on':''}">${pic('spray'+f,-X/2,-X*h/w/2,X,X*h/w)}</g></g>`}).join('')}</g>`;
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
const circlesW=who=>kept(()=>new Promise(f=>{const my=run,g=$('#brw'),bk=$('#bkw'),fr=$('#frw'),C=[450,930],R=[178,46];let a=Math.PI,tot=0,n=0,last=null,go=0,fin=false,face=1,idle=0;
 const draw=d=>{const s=Math.sin(a),x=C[0]+R[0]*Math.cos(a),y=C[1]+R[1]*s-Math.abs(Math.sin(a*7))*7,h=1+.13*s;if(d)face=-Math.sin(a)*d>=0?1:-1;g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(h*face).toFixed(3)} ${h.toFixed(3)})`);const P=s<0?bk:fr;if(g.parentNode!==P)P.appendChild(g)},
  move=d=>{if(fin)return;a+=d;tot+=d;draw(d);trail();const k=Math.min(7,Math.floor(Math.abs(tot)/6.2832+.001));while(n<k){$$('#lmw .lw')[n].classList.add('on');A.tone([262,294,330,349,392,440,523][n],.7,.1);n++;say()}if(n>=7&&!fin){fin=true;stop();A.good(5);setTimeout(()=>my===run&&f('7'),900)}},
  say=()=>{const e=$('#panel .und');if(e)e.innerHTML=(n?`${['Once','Twice','Three times','Four times','Five times','Six times','Seven times'][n-1]}.`:who==='w'?'I draw my path round him with my finger, seven times.':'She walks round me seven times.')+'<small>Hashem made the world in seven days, and we’re building a home.</small>'};
 const trail=()=>{const e=$('#ptw');if(!e)return;e.setAttribute('stroke-dasharray',`${(Math.abs(tot)%6.2832/6.2832*100).toFixed(1)} 100`);e.setAttribute('transform',tot<0?'translate(0 1860) scale(1 -1)':'')};
 const sv=$('#shul svg'),pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return Math.atan2((q.y-C[1]+90)/.5,q.x-C[0])},stop=()=>{sv.onpointerdown=sv.onpointermove=sv.onpointerup=null;clearInterval(tm)};
 if(who==='w'){sv.onpointerdown=e=>{sv.setPointerCapture(e.pointerId);last=pt(e);go=0};sv.onpointermove=e=>{if(last==null||!e.buttons)return;const q=pt(e);let d=q-last;d=Math.atan2(Math.sin(d),Math.cos(d));last=q;idle=0;go=Math.max(-1.2,Math.min(1.2,go+d))};sv.onpointerup=()=>last=null}else go=1e9;
 const tm=setInterval(()=>{if(my!==run)return stop();if(who==='w'&&++idle===330){const b=$('#panel [data-ci]');if(b)b.style.display=''}if(Math.abs(go)>.004){const d=Math.sign(go)*Math.min(Math.abs(go),who==='m'?.045:.075);go-=d;move(d)}},30);
 panel(`<p class="und" role="status"></p>${who==='w'?'<button class="btn" data-ci>Take a few steps</button>':'<div class="list wdo"><button class="btn" data-sm>Smile at her</button><button class="btn alt" data-dv="0">Daven for our marriage</button><button class="btn alt" data-dv="1">Thank Hashem for this moment</button><button class="btn alt" data-dv="2">Daven for someone who needs it</button></div>'}`,0);document.body.className='pan sh';{const b=$('#panel [data-ci]');if(b)b.style.display='none'}say();shulFit();draw(0);
 on('[data-ci]',()=>{A.step();go=Math.min(1.6,Math.max(0,go)+.8)});/* Sam: under the chuppah Daniel has more to do than smile. He can daven for the marriage, give thanks, and more */
 on('[data-dv]',b=>{A.tone(523,.5,.05,0,'triangle');b.disabled=true;const e=$('#panel .und');if(e)e.innerHTML=['Please, Hashem, let our home be full of kindness and peace.','Thank You, Hashem, for bringing us to this day.','I think of someone who needs help, and ask Hashem to help them.'][+b.dataset.dv]+'<small>She is still walking round me.</small>'});on('[data-sm]',()=>{A.tone(784,.2,.06);A.tone(988,.25,.05,.1);g.classList.remove('glw');void g.getBBox();g.classList.add('glw')})}));
const PARW={m:[5,2],w:[9,4]},SAYW=[0,0,7,3,8,0,10];
/* the seven brachot. The first two go to one person, so six people are honoured */
/* a tester: the people saying them were too small. So I come in close while they are said, and step back afterwards */
const sevenW=()=>kept(()=>new Promise(f=>{let i=0;const Z0=Z,draw=()=>{const[w,he,tr,en]=SEVEN[i];cap('');{const e=$('#svw');if(e)e.innerHTML=i<2?'':`<g class="svi">${shadeW(628,978,40)}${i===5?figW('ez1',628,978,352,1):guestW('m',SAYW[i],628,978,348)}</g>`;if(i>1)A.step()}panel(`<div class="page wdp"><small>${w}</small><p class="he">${he}</p><p class="tl">${tr}</p><p class="tr">${en}</p></div><button class="btn" data-am>Amen</button>`,0);document.body.className='pan sh';Z=[585,850,520];shulFit();on('[data-am]',()=>{$$('#lmw .lw')[i].classList.add('sw');A.tone([392,440,494,523,587,659,784][i],.6,.1);i++;if(i<7)return draw();$('#panel').innerHTML='';Z=Z0;shulFit();f('7')})};draw()}));

/* a name by somebody, so that I know whom I'm tapping */
const tagW=(x,y,t,f=27)=>{const w=t.length*f*.58+26,h=f*1.55;return`<g pointer-events="none"><rect x="${(x-w/2).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h/2).toFixed(1)}" fill="#fff6e2ee" stroke="#3a2417" stroke-width="2"/><text x="${x}" y="${(y+h*.72).toFixed(1)}" text-anchor="middle" font-size="${f}" font-weight="700" fill="#2a1c22">${t}</text></g>`};
/* the words somebody says, on a page, and I answer */
const lineW=(who,he,tl,en,btn='Amen')=>kept(()=>new Promise(f=>{cap('');panel(`<div class="page wdp"><small>${who}</small><p class="he">${he}</p><p class="tl">${tl}</p><p class="tr">${en}</p></div><button class="btn" data-am>${btn}</button>`,0);document.body.className='pan sh';shulFit();on('[data-am]',()=>{A.tick();$('#panel').innerHTML='';f('ok')})}));

function wedding(a){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',o={fl:'r',ring:0};let q;
 const next=async(fn,ms=650)=>{$('#fade').style.opacity=1;await wait(rewinding()?0:ms);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:300)},
  /* the garden. mid is drawn under the canopy, and top over everyone */
  garden=(t,mid,{crowd=1,lamps=0,z=[450,790,900],top=''}={})=>{S.t=t;view('chup',450,bloomsW(lamps,o.fl)+mid+(crowd?guestsW():'')+top);Z=z;if(crowd)dressAll();shulFit()},
  /* the Rabbi is Sam */
  rabbiW=(n='rb_cup')=>`<g id="rbw">${shadeW(668,907,46)+figW(n,668,905,390,0)}</g>`,
  pair=(v=1,x2='',rb='rb_cup')=>rabbiW(rb)+shadeW(385,935,60)+shadeW(520,935,42)+figW(v?'wd_wv':'wd_w',385,935,372,0)+figW('wd_m',520,935,385,0)+x2;
 a=await pickUp('wed','I stopped halfway through the wedding.',a,4);if(gone())return;

 /* ---- the question ---- */
 S.t=1050;easel(1500,1000,820,pic('view',0,0,1500,1000));
 q=await pickOne(W?'Daniel: “I’d like to show you something this evening. Where shall we go?”':'It’s a year since we met at Ezra’s seder. I’d like to ask Rachel to marry me. Where?','',[['hill','Up the hill, at sunset'],['gate','To Ezra’s gate, where we said goodnight']]);if(gone())return;o.at=q;
 await next(()=>{S.t=q==='hill'?1100:1230;if(q==='hill')easel(1500,1000,700,pic('view',0,0,1500,1000)+'<path d="M-10 900Q400 850 760 885T1510 870V1010H-10z" fill="#6d7a3c" stroke="#33401c" stroke-width="5"/>'+shadeW(590,965,85)+shadeW(810,965,85)+figW('m_a3',610,965,470,0)+figW('w_a3',790,965,440,1)+'<rect width="1500" height="1000" fill="#f08a3c" opacity=".13"/>');
  else easel(1190,898,600,pic('street',0,0,1190,898)+'<rect width="1190" height="898" fill="#101a4a" opacity=".5"/><defs><radialGradient id="lgw"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffc75e" stop-opacity="0"/></radialGradient></defs><circle cx="505" cy="560" r="260" fill="url(#lgw)"/>'+shadeW(515,850,62)+shadeW(680,850,62)+figW('m_a3',530,850,340,0)+figW('w_a3',665,850,318,1));Z=q==='hill'?[700,700,620]:[600,640,560];shulFit()});if(gone())return;
 if(W){q=await under('Daniel goes down on one knee and holds out a ring. “Rachel, will you marry me?”','',[['y','Yes!'],['long','Yes. I hoped you would ask'],['noa','Yes. I can’t wait to tell Noa']]);if(gone())return;o.said=q;A.good(5);
  await under(q==='y'?'Daniel: “She said yes!”':q==='long'?'Daniel: “I’ve wanted to ask you since Shavuot.”':'Daniel: “Tell her tonight. She introduced us.”',q==='y'?(o.at==='hill'?'People are walking on the hill, and he says it again.':'People are passing on the road, and he says it again.'):q==='long'?'So have I.':'Yes, Daniel. Yes.',[['ok','Phone our parents',1]])}
 else{q=await under('I go down on one knee and hold out a ring. How do I say it?','',[['s','Will you marry me?'],['l','I love learning with you. Shall we do it all our lives?'],['r','You make me want to be better. Will you marry me?']]);if(gone())return;o.said=q;A.good(5);
  await under(q==='s'?'Rachel: “Yes!”':q==='l'?'Rachel: “All our lives. Yes!”':'Rachel: “Yes. You do that for me too.”',q==='r'?'She puts the ring on.':'',[['ok','Phone our parents',1]])}
 if(gone())return;

 /* ---- the ring, or the flowers ---- */
 const SILV='grayscale(1) brightness(1.18) contrast(.95)';
 if(!W){await next(()=>{S.t=660;const R={plain:[300,1010,150],stone:[600,1000,150],leaf:[300,1130,150],stones:[600,1130,150]};view('jewel',450,Object.entries(R).map(([k,[x,y,w]])=>{const[a1,b1]=META['rg_'+k],h=w*b1/a1;return`<g class="rgw" id="r_${k}">${pic('rg_'+k,x-w/2,y-h/2,w,h)}</g>`+TP(k,x-95,y-58,190,116,{plain:'A plain gold ring',stone:'A ring with a diamond',leaf:'A ring with leaves',stones:'A ring with many stones'}[k]).replace(/<circle.*?\/>/,'')}).join(''));Z=[450,800,1050];shulFit()});if(gone())return;
  const T={plain:'“Smooth gold, all the way round. What you see is what you pay for.”',stone:'“Is it a diamond, or glass? Most people can’t tell by looking.”',leaf:'“How much is for the gold, and how much for the work? You’d have to ask me.”',stones:'“I counted twenty-two. I’d have to look up the price myself.”'};
  let c='The jeweller: “For the wedding itself? Pick one up, and I’ll tell you about it.”',s='Tap a ring.';
  for(;;){q=await pickOne(c,s,[]);if(gone())return;$$('.rgw').forEach(e=>e.classList.remove('up'));const e=$('#r_'+q);if(e)e.classList.add('up');A.tone(1568,.5,.05);const k=q;q=await pickOne('The jeweller: '+T[k],'',[['take','I’ll take this one',1],['put','Look at another']]);if(gone())return;
   if(q==='take'&&k==='plain')break;if(q!=='take'){if(T[q]){}c='The jeweller: “Take your time.”';s='Tap a ring.';if(e)e.classList.remove('up');continue}
   A.no();helped('wed');c='The jeweller: “For the chuppah I sell plain ones. Rachel must know exactly what she’s being given, with no guessing.”';s='She can wear the others any other day.';if(e)e.classList.remove('up')}
  q=await pickOne('The jeweller: “A plain one. In gold, or in silver?”','Either is right for a chuppah.',[['gold','Gold'],['silver','Silver']]);if(gone())return;o.metal=q;if(q==='silver'){const e=$('#r_plain');if(e)e.style.filter=SILV}
  A.good(3);await until('wed','“Shall I wrap it now, or will you pay after the wedding?”','',[['now','I’ll pay now'],['late','After the wedding']],'now',{late:'I can only give Rachel what’s already mine. I pay for it first.'});if(gone())return}
 else{await next(()=>garden(600,figW('noa2',610,985,400,0),{crowd:0,z:[450,760,900]}));if(gone())return;q=await pickOne('Noa is my best friend, and she’s doing the flowers. “This is the garden. Which would you like on the chuppah?”','',[['p','Proteas'],['r','White roses'],['w','Wild flowers']]);if(gone())return;o.fl=q;A.good(3);
  await okay(q==='p'?'Noa: “Proteas. They’ll stay fresh all day in the sun.”':q==='r'?'Noa: “White roses. Your gran will love them.”':'Noa: “Wild flowers. I’ll pick them on the morning of the wedding.”','','Thank you, Noa');if(gone())return
  /* Sam: Rachel gives Daniel his tallit. She chooses it here, and it is the one he wears on the first morning */
  q=await pickOne('One more thing. I’m buying Daniel his tallit. He’ll wear one from the morning after the wedding.','Which stripes? Any of them is right.',[['b','Black stripes'],['u','Blue stripes'],['w','White on white']]);if(gone())return;LS.set('tal',q);A.cloth();
  await okay('It’s folded into a velvet bag. I’ll keep it hidden until the wedding is over.','','Go on');if(gone())return}

 /* ---- the week before: by Ashkenazi custom we don't see each other ---- */
 await next(()=>{S.t=640;easel(1190,898,500,pic('street',0,0,1190,898)+pic('car2_s',190,632,380,199)+`<g id="hdw">${shadeW(700,850,58)}${figW(W?'w_stand':'m_stand',700,850,W?300:318,0)}</g><g id="ohw"></g>`);Z=[520,640,620];shulFit()});if(gone())return;A.buzz();
 q=await pickOne(`This week we don’t see each other. It’s our custom. ${W?'Ezra: “Daniel’s walking down your road!”':'Noa: “Rachel’s walking down your road!”'}`,'Quick!',[['car','Hide behind the car'],['eyes','Shut my eyes'],['run','Go the long way round']]);if(gone())return;o.hid=q;
 {const h=$('#hdw');if(h)h.innerHTML=q==='car'?`<g clip-path="url(#cpw)">${figW(W?'w_stand':'m_stand',390,842,W?290:305,0)}</g>`:q==='eyes'?shadeW(700,850,58)+figW(W?'w_stand':'m_stand',700,850,W?300:318,0):'';const v=$('#shul svg');if(v&&q==='car'){v.insertAdjacentHTML('afterbegin','<defs><clipPath id="cpw"><path d="M0 0H1190V660H0z"/></clipPath></defs>');const c=h.previousElementSibling;v.insertBefore(h,c)}
  const w=$('#ohw');if(w)w.innerHTML=`<g class="wkw">${shadeW(980,868,58)}${figW(W?'m_stand':'w_stand',980,868,W?318:300,1)}</g>`;A.step()}
 await okay(q==='car'?(W?'Ezra: “He’s gone past. You can come out.”':'Noa: “She’s gone past. You can come out.”'):q==='eyes'?(W?'Ezra: “He turned at the corner. He didn’t see you.”':'Noa: “She turned at the corner. She didn’t see you.”'):'I go the long way round, past the shul.','','Only a few more days');if(gone())return;

 /* ---- the day: the ketubah for him, the guests for her ---- */
 if(!W){const inked=n=>`<g fill="none" stroke="#3b3550" stroke-linecap="round">${pic('ketx',338,882,280,116)}<g transform="translate(94 212) scale(.8)"><path class="sgw${n>0?' go':''}" pathLength="1" d="M360 1018q14 -22 20 0t22 -6t18 6t26 -10" stroke-width="4"/><path class="sgw${n>1?' go':''}" pathLength="1" d="M490 1018q10 -24 22 -2t16 -10t24 12t30 -14" stroke-width="4"/></g></g>`;
  await next(()=>{S.t=960;view('ketu',450,behindW(figW('rb_ket',560,1130,640,0))+`<g id="inkw">${inked(0)}</g>`);Z=[470,860,900];shulFit()});if(gone())return;
  await okay('It’s our wedding day. The Rabbi: “This is the ketubah: everything you’re promising Rachel. It’s written in Aramaic, which everyone spoke then.”','I promise to respect her, to feed her and to look after her.','I promise');if(gone())return;
  await okay('The Rabbi: “You and Rachel are both fasting today, until after the chuppah. That’s our custom: a groom and a bride come to their wedding seriously, knowing what they’re taking on.”','','Go on');if(gone())return;
  /* Sam: I choose by tapping the person. The four of them stand behind the table, each with his name */
  {const P={ezra:['ez1',228,'Ezra',775],dad:['fm0',372,'My dad',712],chaz:['sv_chaz',738,'The chazan',775],bro:['fm2',872,'Rachel’s brother',712]},in1=new Set(),
    names=()=>put('wtw',Object.entries(P).map(([k,[n,x,t,y]])=>TP(k,x-75,520,150,250,t)+tagW(Math.min(x,752),y,(in1.has(k)?'✓ ':'')+t)).join(''));
   view('ketu',450,behindW(Object.values(P).map(([n,x])=>n==='sv_chaz'?figW(n,x,962,392,0):figW(n,x,1130,n==='ez1'?600:560,0)).join('')+figW('rb_ket',560,1130,640,0))+`<g id="inkw">${inked(0)}</g><g id="wtw"></g>`);Z=[450,800,1250];shulFit();
   let c='The Rabbi: “Who will your two witnesses be?”',s='They’ll watch everything, and sign. Tap two of them.';
   while(in1.size<2){names();q=await pickOne(c,s,[]);if(gone())return;s='';
    if(q==='dad'||q==='bro'){A.no();helped('wed');c=q==='dad'?'The Rabbi: “Your dad has a big day too. But a witness can’t be family.”':'The Rabbi: “He’s Rachel’s family. A witness can’t be related to either of you.”';continue}
    if(P[q]&&!in1.has(q)){A.tick();in1.add(q)}c='And one more?'}
   names();$$('#wtw .tp').forEach(e=>e.remove())}
  put('inkw',inked(2));A.page();await wait(1500);if(gone())return;await okay('Ezra and the chazan have signed.','Outside, everyone has started singing.','Go to Rachel');if(gone())return}
 else{const P={noa:['Noa','“You look beautiful. I’m right here if you need anything.”','Thank you, Noa'],gran:['Gran','“My mother wore lace like that. Come closer, let me look at you.”','Look all you like, Gran']},seen=[];
  const WH={noa:[655,975],gran:[225,985]};
  await next(()=>garden(960,shadeW(430,955,75)+figW('wd_w',430,955,430,0)+shadeW(225,985,50)+figW('fw0',225,985,370,0)+figW('noa_wd',655,975,400,0)+'<g id="wtw"></g>',{crowd:0,z:[500,760,1000]}));if(gone())return;
  await okay('It’s our wedding day. Noa: “You and Daniel are fasting until after the chuppah. That’s our custom, to come to the wedding seriously. I’ve left food in the room for you both.”','','Thank you, Noa');if(gone())return;
  /* Sam: I choose by tapping the person */
  while(seen.length<2){put('wtw',Object.keys(P).filter(k=>!seen.includes(k)).map(k=>TP(k,WH[k][0]-80,WH[k][1]-360,160,330,P[k][0])+tagW(WH[k][0],WH[k][1]+10,P[k][0])).join(''));
   q=await pickOne(seen.length?'I can hear the men singing. There’s still time.':'Gran and Noa want a minute with me. Who’s first?','Tap her.',[]);if(gone())return;if(!P[q]||seen.includes(q))continue;seen.push(q);put('wtw','');await okay(`${P[q][0]}: ${P[q][1]}`,'',P[q][2]);if(gone())return}
  o.seen=seen}

 /* ---- the bedeken: he covers her face with the veil ---- */
 await next(()=>garden(1000,`<defs><clipPath id="vlp"><rect id="vlc" x="-250" y="-560" width="500" height="0"/></clipPath></defs>${shadeW(350,985,90)}${shadeW(600,985,62)}<g transform="translate(350 985)">${(()=>{const[w,h]=META.wd_w,H=540,X=w*H/h;return pic('wd_w',-X/2,-H,X,H)+`<g clip-path="url(#vlp)">${pic('wd_wv',-X/2,-H,X,H)}</g>`})()}</g>${figW('wd_m',600,985,560,0)}`,{crowd:0,z:[470,730,760]}));if(gone())return;
 if(W){q=await under('They’re dancing him in. I haven’t seen him for a week.','What do I say?',[['hi','Hello'],['tie','Your tie’s crooked'],['no','Nothing. I just look']]);if(gone())return;await under(q==='hi'?'Daniel: “Hello.”':q==='tie'?'Daniel: “My dad tied it for me.” He straightens it.':'He doesn’t say anything either.','',[['ok','I’m ready',1]])}
 else await under('There she is. I haven’t seen her for a week.','',[['ok','Walk up to her',1]]);
 if(gone())return;await veilW(S.who);if(gone())return;
 await under(W?'Our fathers bless me.':'I’m promising to look after her.',W?'':'Our fathers bless her.',[['ok','To the chuppah',1]]);if(gone())return;

 /* ---- to the chuppah ---- */
 /* each comes in from the side with their own mother and father, the way they're painted, so nobody slides */
 const comes=async(who,x0,x1)=>{const T=rewinding()?1:3600,t0=performance.now(),N=who==='m'?['wd_mw','wd_m']:['wd_wv'],H=who==='m'?385:372;put('wkw',`<ellipse cy="-3" rx="${who==='m'?40:58}" ry="8" fill="#1b2a12" opacity=".34"/>`+guestW('w',PARW[who][0],who==='m'?-92:-104,2,H-22)+guestW('m',PARW[who][1],who==='m'?92:104,2,H-8)+N.map((n,i)=>`<g data-f="${i}"${i?' style="display:none"':''}>${figW(n,0,0,H,0)}</g>`).join(''));let k=-1;
   while(!gone()){const p=Math.min(1,(performance.now()-t0)/T),st=p*11,j=Math.floor(st),g=$('#wkw');if(!g)return;g.setAttribute('transform',`translate(${(x0+(x1-x0)*p).toFixed(1)} ${(935-Math.abs(Math.sin(st*Math.PI))*4).toFixed(1)}) rotate(${who==='w'?(Math.sin(st*Math.PI)*.7).toFixed(2):0})`);if(j!==k){k=j;A.step();if(N[1])$$('#wkw [data-f]').forEach(e=>e.style.display=+e.dataset.f===(p>=1?1:j%2)?'':'none')}if(p>=1)break;await wait(16)}};
 await next(()=>{garden(1015,'<g id="wkw"></g>',{z:[450,740,860]})});if(gone())return;
 await under(W?'His mother and father walk him to the chuppah.':'My mother and father walk me to the chuppah.','Ezra and three friends from shul hold the four poles.',[['ok',W?'Watch him come':'Start walking',1]]);if(gone())return;$('#panel').innerHTML='';await comes('m',790,520);if(gone())return;
 await next(()=>garden(1020,shadeW(520,935,42)+figW('wd_m',520,935,385,0)+'<g id="wkw"></g>',{z:[450,740,860]}),350);if(gone())return;
 await under(W?'My mother and father walk with me.':'And here she comes, with her mother and father.',W?'He takes a step towards me.':'I take a step towards her.',[['ok',W?'Start walking':'Wait for her',1]]);if(gone())return;$('#panel').innerHTML='';await comes('w',110,385);if(gone())return;
 await next(()=>{const[w,h]=META.wd_wv,H=355,X=w*H/h;garden(1025,`${W?'<ellipse cx="450" cy="930" rx="178" ry="46" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity=".75"/><ellipse id="ptw" cx="450" cy="930" rx="178" ry="46" pathLength="100" fill="none" stroke="#ffd76a" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 100" style="transform-origin:450px 930px;rotate:180deg"/>':''}<g id="bkw"></g>${shadeW(450,937,44)}${figW('wd_m',450,937,385,0)}<g id="frw"><g id="brw"><ellipse cy="-3" rx="56" ry="8" fill="#1b2a12" opacity=".34"/>${pic('wd_wv',-X/2,-H,X,H)}</g></g>`,{z:[450,740,700]})},350);if(gone())return;
 await circlesW(S.who);if(gone())return;

 /* ---- the ring ---- */
 await next(()=>garden(1032,guestW('w',PARW.m[0],604,928,338)+pair(1,guestW('w',PARW.w[0],292,948,345)),{lamps:7,z:[450,740,700]}),350);if(gone())return;
 await under(W?'I stand on his right. The Rabbi lifts a cup of wine, and says two brachot.':'She stands on my right. The Rabbi lifts a cup of wine, and says two brachot.','',[['ok','Listen',1]]);if(gone())return;
 await lineW('The Rabbi, on the wine',BA+' בּוֹרֵא פְּרִי הַגָּפֶן',BAt+', borei peri hagafen','Blessed are You, Hashem our God, King of the universe, who creates the fruit of the vine.');if(gone())return;
 await lineW('The Rabbi: Birkat Erusin, the bracha of betrothal. It ends','בָּרוּךְ אַתָּה ה׳, מְקַדֵּשׁ עַמּוֹ יִשְׂרָאֵל עַל יְדֵי חֻפָּה וְקִדּוּשִׁין','Baruch atah Hashem, mekadesh amo Yisrael al yedei chuppah vekiddushin','Blessed are You, Hashem, who makes His people Israel holy through chuppah and kiddushin.');if(gone())return;
 await under(W?'My mother holds the cup for me to sip, and his mother holds it for him.':'My mother holds the cup for me to sip, and her mother holds it for her.','',[['ok','Sip the wine',1]]);if(gone())return;A.good(2);
 const FG={thumb:[2,118,58,110,'The thumb'],index:[48,18,52,160,'The forefinger'],mid:[98,0,48,160,'The middle finger'],ring:[146,14,48,160,'The ring finger'],pinky:[194,60,52,130,'The little finger']};
 await next(()=>{S.t=1035;easel(900,1350,450,`<g opacity=".9" style="filter:blur(7px)">${pic('chup',-450,-800,1800,2700)}</g><rect width="900" height="1350" fill="#fff6e6" opacity=".28"/><g transform="translate(170 250) scale(2)">${pic('hR',0,0,283,460)}<g id="rnw"></g><g id="hnw"><g id="rgd"></g></g>${W?Object.entries(FG).map(([k,[x,y,w,h,t]])=>TP(k,x,y,w,h,t).replace(/<circle.*?\/>/,'')).join(''):''}</g>`);Z=[450,700,1000];shulFit()},350);if(gone())return;
 {const why={thumb:'Not the thumb.',mid:'One finger over.',ring:'Many people wear it there afterwards. Under the chuppah it goes on another finger.',pinky:'It would fall off!'};let c='He’s holding the ring. Which finger do I hold out?',s='Tap a finger.';
  if(W)for(;;){q=await pickOne(c,s,[]);if(gone())return;if(q==='index')break;A.no();helped('wed');c=why[q]||c;s=q==='ring'||q==='mid'?'It goes on the forefinger, where the witnesses can see it.':'Which finger would the witnesses see best?'}
  else{cap('');await sayIt('harei');if(gone())return;
   /* I carry the ring to a finger, and slide it down. The picture holds on to my finger, because the ring is drawn again as it moves, and a phone lets go when that happens */
   await kept(()=>new Promise(f=>{const my=run,sv=$('#shul svg'),hn=$('#hnw'),r=$('#rgd'),home=[262,268],tip=k=>k==='index'?[66,32]:[FG[k][0]+FG[k][2]/2,FG[k][1]+16];let at=[...home],hold=0,onf=0,t=0,fin=0;
    const say=(a,b)=>{const e=$('#panel .und');if(e)e.innerHTML=a+`<small>${b}</small>`},pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(hn.getScreenCTM().inverse());return[q.x,q.y]},
     draw=()=>{r.setAttribute('transform',`translate(${at[0].toFixed(1)} ${at[1].toFixed(1)})`);r.style.filter=o.metal==='silver'?SILV:'';r.innerHTML=onf?'<ellipse rx="23" ry="8" fill="none" stroke="#7a5315" stroke-width="9"/><ellipse rx="23" ry="8" fill="none" stroke="#e9b949" stroke-width="5.5"/><path d="M-12 6q12 4 24 0" stroke="#fff2c0" stroke-width="2" fill="none" stroke-linecap="round"/>':`<image href="${IMG.rg_plain}" x="-34" y="-25" width="68" height="50"/>`},
     stop=()=>{sv.onpointerdown=sv.onpointermove=sv.onpointerup=sv.onpointercancel=null};
    sv.onpointerdown=e=>{sv.setPointerCapture(e.pointerId);const q=pt(e);hold=onf||Math.hypot(q[0]-at[0],q[1]-at[1])<90?1:0};sv.onpointerup=sv.onpointercancel=()=>{if(hold&&!onf&&!fin)for(const k in FG){const p=tip(k);if(k!=='index'&&Math.hypot(at[0]-p[0],at[1]-p[1])<30){A.no();helped('wed');say(why[k],k==='ring'||k==='mid'?'It goes on the forefinger, where the witnesses can see it.':'Which finger would the witnesses see best?');break}}hold=0;if(!onf&&!fin){at=[...home];draw()}};
    sv.onpointermove=e=>{if(!hold||fin)return;if(my!==run)return stop();const q=pt(e);
     if(onf){t=Math.max(0,Math.min(1,Math.min(t+.09,(q[1]-34)/110)));at=[66+18*t,32+112*t];draw();if(t>=.98){fin=1;stop();r.innerHTML='';f()}return}
     at=q;for(const k in FG){const p=tip(k);if(Math.hypot(q[0]-p[0],q[1]-p[1])<24){if(k==='index'){onf=1;t=0;at=[66,32];A.tick();say('It’s on the tip of her forefinger.','I slide it all the way down.');break}}}draw()};
    cap('');panel('<p class="und" role="status"></p>',0);document.body.className='pan sh';say('Her right hand. I pick up the ring and carry it to her finger.','Drag the ring.');shulFit();draw()}));if(gone())return}}
 const ringOn=`<g class="rdw"${o.metal==='silver'?` style="filter:${SILV}"`:''}><path d="M66 140q17 9 35 -2l2 10q-18 11 -36 2z" fill="#e9b949" stroke="#7a5315" stroke-width="2" stroke-linejoin="round"/><path d="M74 146q8 2 14 0" stroke="#fff2c0" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
 if(W){await okay('Daniel: “הֲרֵי אַתְּ מְקֻדֶּשֶׁת לִי בְּטַבַּעַת זוֹ כְּדַת מֹשֶׁה וְיִשְׂרָאֵל.”','“You are consecrated to me with this ring, according to the law of Moshe and Israel.”','I hold out my finger');if(gone())return}
 put('rnw',ringOn);A.tone(1318,.9,.09);A.tone(1976,1.1,.05,.12);await okay(W?'The ring is on my finger, and two witnesses saw it.':'I’ve put the ring on her finger, and two witnesses saw it.','That’s the moment that makes it a marriage.','Look up');if(gone())return;

 /* ---- the ketubah, and the seven brachot ---- */
 await next(()=>garden(1040,pair(1,`<g id="ktw" class="${W?'':'mine'}">${W?pic('keth',215,585,470,494):pic('ketf',418,728,62,68)}</g><g id="svw"></g>`,'rb_ket'),{lamps:7,z:[450,740,700]}),350);if(gone())return;
 if(W){await under('The Rabbi reads the ketubah aloud: everything Daniel promises me.','',[['take','Take it from Daniel',1]]);if(gone())return;A.page();$('#ktw').classList.add('in');$('#rbw').outerHTML=rabbiW();q=await under('It’s mine now.','Who shall keep it safe while we dance?',[['mum','Imma, my mum'],['noa','Noa']]);if(gone())return;await under(q==='mum'?'Imma puts it in her bag, and keeps the bag on her lap.':'Noa: “I’ll keep it with me all evening.”','',[['ok','Thank you',1]])}
 else await under('The Rabbi reads the ketubah aloud. It’s what I’ve promised her, so it belongs to her.','',[['ok','Give it to Rachel',1]]);
 if(gone())return;A.page();$('#rbw').outerHTML=rabbiW();$('#ktw')?.classList.add('gn');await wait(W?500:1100);if(gone())return;
 await under('Now a second cup of wine, and seven brachot.','We’ve asked six people to say them. Each one comes forward.',[['ok','Listen',1]]);if(gone())return;await sevenW();if(gone())return;
 {const e=$('#svw');if(e)e.innerHTML=guestW('m',PARW.m[1],610,950,350)+guestW('m',PARW.w[1],292,950,350)}await under(W?'This time our fathers hold the cup. Mine holds it for me, and his holds it for him.':'This time our fathers hold the cup. Mine holds it for me, and hers holds it for her.','The first cup came from our mothers. Now we’re married.',[['ok','L’chaim',1]]);if(gone())return;

 /* ---- the glass ---- */
 const fall=()=>petalsW(o.fl);
 await next(()=>garden(1046,`<g id="cpl">${rabbiW()}${shadeW(330,935,60)}${figW('wd_wv',330,935,372,0)}${shadeW(575,935,46)}${figW('wd_mw',560,935,385,0)}</g><g id="glw">${pic('gls0',430,905,86,43)}</g>`,{lamps:7,crowd:1,z:[510,740,700]}),350);if(gone())return;
 if(!W){cap('');await sayIt('imesh');if(gone())return}else{await under('Daniel: “If I forget you, Yerushalayim, let my right hand forget.”','Even today, we remember that the Beit Hamikdash isn’t rebuilt.',[['ok','Remember',1]]);if(gone())return}
 await under(W?'He lifts his foot.':'The glass is under my foot.','',[['ok',W?'Listen for it':'Stamp!',1]]);if(gone())return;
 A.smash();put('glw',pic('gls1',430,915,86,32));put('cpl',rabbiW('rb_laugh')+shadeW(330,935,60)+figW('wd_w',330,935,372,0)+shadeW(520,935,42)+figW('wd_m',520,935,385,0));$('#shul').classList.add('shw');$('#shul svg').insertAdjacentHTML('beforeend',fall());A.good(6);setTimeout(()=>{if(!gone())A.hora()},500);
 await under('MAZAL TOV!','',[['ok','Mazal tov!',1]]);if(gone())return;$('#shul').classList.remove('shw');

 /* ---- a few quiet minutes ---- */
 /* the witnesses see us go in, and then wait outside. There is food on the table, I choose by tapping it, and the bracha is said */
 const YF={rusk:['ru',545,1052,190,'mezonot','A plate of rusks'],apple:['ap',706,1100,100,'haetz','An apple'],juice:['oj',398,1004,92,'shehakol','A glass of orange juice']},ate=[],
  yroom=w=>{view('ketu',450,behindW((w?figW('sv_chaz',345,946,356,0)+figW('ez1',215,1130,590,0):'')+figW('wd_w',520,1130,600,0)+figW('wd_m',705,1130,620,0))+'<g id="yfw"></g>');Z=[470,760,1000];shulFit()},
  yfood=()=>put('yfw',Object.entries(YF).map(([k,[n,x,y,w,,t]])=>{const e=ate.includes(k),h=w*298/420;return pic(n+(e?2:0),x-w/2,y-h,w,h)+(e?'':TP(k,x-w/2,y-h,w,h,t))}).join(''));
 await next(()=>{S.t=1130;yroom(1)});if(gone())return;
 await under('Ezra and the chazan watch us go into a room by ourselves.','They are our two witnesses, and they wait outside the door.',[['ok','Close the door',1]]);if(gone())return;A.latch();yroom(0);yfood();
 const him=W?'Daniel':'Rachel',where=o.at==='hill'?'the hill':'Ezra’s gate',hid=o.hid==='car'?'hiding behind the car':o.hid==='eyes'?'standing there with my eyes shut':'going the long way round';
 {let c='We haven’t eaten all day, and there is food on the table.',s2='Tap something to eat or drink.';
  for(;;){q=await pickOne(c,s2,ate.length?[['ok','They’re calling us',1]]:[]);if(gone())return;if(q==='ok')break;if(!YF[q]||ate.includes(q))continue;cap('');await sayIt(YF[q][4]);if(gone())return;ate.push(q);yfood();A.good(2);
   c=ate.length===1?`${him}: “We’re married.”`:ate.length===2?`${him}: “I knew at ${where}. I think I knew before ${where}.”`:'The plates are empty.';s2=ate.length===2?`I tell ${W?'him':'her'} about ${hid}.`:''}
  /* the bracha afterwards, for whatever I chose: Al Hamichyah for the rusk, and one Borei Nefashot for the rest (Berakhot 10:2 and 10:4) */
  const rest=[['apple','the apple'],['juice','the juice']].filter(([k])=>ate.includes(k)).map(q=>q[1]).join(' and '),rk=ate.includes('rusk');
  await okay('Before we go out, I say the bracha for after eating.',[rk?'Al Hamichyah for the rusk':'',rest?'Borei Nefashot for '+rest:''].filter(Boolean).join(', and ')+'.','Say it');if(gone())return;
  cap('');if(rk){await sayIt('hamichyah');if(gone())return}if(rest){await sayIt('nefashot');if(gone())return}}

 /* ---- the dancing: men with him, women with her, on two sides of the flowers ---- */
/* the flowers run down the middle of the hall: women on the left, men on the right, and each side can see the other */
 const bride=S.who==='w',shd=(x,y,r)=>`<ellipse cx="${x}" cy="${y-3}" rx="${r}" ry="${r*.15}" fill="#4a230c" opacity=".34"/>`,
  /* two circles, the women's and the men's. Whoever is at the back faces us, and whoever is in front has their back to us */
  ring=(w,cx)=>`<g class="hring" data-c="${cx}"><g class="hb"></g><g class="hm"></g><g class="hf"></g>${[0,1,2,3].map(i=>`<g class="hp" data-i="${i}"><ellipse cy="-3" rx="52" ry="8" fill="#4a230c" opacity=".3"/><g>${figW('f'+w+i,0,0,370,0)}</g><g>${figW('b'+w+i,0,0,370,0)}</g></g>`).join('')}</g>`,
  duo=(k,how,a,b,h)=>`<g class="hme" data-h="${how}" data-k="${k}">${how==='chair'?`<g class="chw">${figW(k?'ch_m':'ch_w',0,0,350,0)}</g>`:`<g class="h2">${figW(b,0,0,h,0)}</g><g class="h1">${figW(a,0,0,h+8,0)}</g>`}</g>`,
  dance=(cls,up)=>{const how=up?'chair':cls;S.t=1210;view('hall',450,'<rect width="900" height="1350" fill="#2a1430" opacity=".2"/>'+`<g class="bbw">${shd(572,800,40)}${figW('rb_laugh',572,800,275,0)}</g>`+ring('w',205)+ring('m',695)+petalsW(o.fl,16));
   $$('.hring').forEach((g,k)=>g.querySelector('.hm').innerHTML=duo(k,(k===1)===!bride||how==='chair'?how:'swy',k?'dn_m':'dn_w',k?'dn_e':'dn_n',335));Z=bride?[300,870,820]:[600,870,820];dressAll();shulFit();
   const R=$$('.hring').map(g=>({cx:+g.dataset.c,b:g.querySelector('.hb'),f:g.querySelector('.hf'),m:g.querySelector('.hme'),p:[...g.querySelectorAll('.hp')]})),live=R[0].b;
   const go=t=>{if(!live.isConnected)return;const u=t/1000,hop=Math.abs(Math.sin(u*Math.PI*1.47))*13;R.forEach(q=>{const v=u*(how==='jpw'?.95:.72);q.p.forEach((e,i)=>{const a=v+i*Math.PI/2,s=Math.sin(a),z=.9+.13*s,P=s<0?q.b:q.f;e.setAttribute('transform',`translate(${(q.cx+178*Math.cos(a)).toFixed(1)} ${(1010+112*s-hop).toFixed(1)}) rotate(${(Math.sin(u*4.6+i)*2).toFixed(1)}) scale(${z.toFixed(3)})`);if(e.parentNode!==P){P.appendChild(e);e.children[1].style.display=s<0?'':'none';e.children[2].style.display=s<0?'none':''}});
     const h=q.m.dataset.h,A1=q.m.querySelector('.h1'),A2=q.m.querySelector('.h2');q.m.setAttribute('transform',`translate(${q.cx} ${h==='chair'?940:1000})`);if(!A1)return;const w=h==='spw'?u*4.2:Math.sin(u*2.3)*.25,j=h==='jpw'?Math.abs(Math.sin(u*Math.PI*1.47))*70:hop,c=Math.cos(w)*62,y=Math.sin(w)*26;A1.setAttribute('transform',`translate(${(-c).toFixed(1)} ${(y-j).toFixed(1)})`);A2.setAttribute('transform',`translate(${c.toFixed(1)} ${(-y-(h==='jpw'?j*.7+hop:hop)).toFixed(1)})`);const top=y>=0?A1:A2;if(h==='spw'&&q.m.lastElementChild!==top)q.m.appendChild(top)});requestAnimationFrame(go)};requestAnimationFrame(go)};
 /* Leah speaks after the chuppah, about something she saw at it. Sam: "She tells us something that she noticed happened during the wedding and really found beautiful."
    Mishpacha 5:13: the seven circles are the Ashkenazi custom */
 if(W){await next(()=>{S.t=1200;view('hall',450,shadeW(350,1215,72)+figW('wd_w',350,1215,430,0)+shadeW(565,1215,58)+figW('fw2',565,1215,430,1));Z=[450,1010,720];shulFit()});if(gone())return;
  await okay('Leah: “It was beautiful when you walked round Daniel seven times. It’s an Ashkenazi custom. I’ve been to Sephardi weddings, and the bride doesn’t do it there.”','','Thank you, Leah');if(gone())return}
 await next(()=>dance('swy',0));if(gone())return;A.hora();const D={spin:'Spin',jump:'Jump',chair:'Up on a chair!'},did=[];let c=W?'The women pull me into their circle, and Noa takes my hands.':'The men pull me into their circle, and Ezra takes my hands.',s='They dance a hora round us. Making us happy is their mitzvah.';
 while(did.length<3){q=await under(c,s,Object.entries(D).filter(([k])=>!did.includes(k)));if(gone())return;did.push(q);if(!rewinding()){dance({spin:'spw',jump:'jpw',chair:''}[q],q==='chair');A.hora()}
  c=q==='spin'?('Round and round!'):q==='jump'?(W?'Noa is dancing in front of me.':'Ezra is dancing in front of me.'):`They lift me up, and over the flowers I can see ${W?'Daniel on his chair':'Rachel on her chair'}.`;s=q==='chair'?'We wave to each other.':''}
 await under(c,s,[['ok','Dance until the lights go out',1]]);if(gone())return;

 /* ---- the week after, in our own home ---- */
 await next(()=>{S.t=1140;easel(1200,800,600,pic('home2',0,0,1200,800)+'<rect width="1200" height="800" fill="#f0a050" opacity=".1"/>'/* Rachel covers her hair now, and that picture isn't painted yet, so the two of them aren't shown here */);Z=[600,470,640];shulFit()});if(gone())return;
 await okay(W?'Our own home. Before supper I give Daniel a flat velvet bag. “For tomorrow morning.”':'Our own home. Before supper Rachel hands me a flat velvet bag. “For tomorrow morning.”',W?'He opens it.':'A tallit. I’ve never had one of my own.',W?'Go on':'“Thank you”');if(gone())return;
 /* ---- the first evening of the seven days: Mishpacha 5:25 ---- */
 await next(()=>{S.t=1150;easel(1200,800,600,pic('home2',0,0,1200,800)+'<rect width="1200" height="800" fill="#f0a050" opacity=".1"/>'+whoAt('home2','rb_show',330,738));Z=[520,470,640];shulFit()});if(gone())return;
 await okay('The next evening. The Rabbi: “For seven days, friends can make a meal for the two of you. After bentshing we say the sheva brachot again, over a cup of wine.”','','Go on');if(gone())return;
 await okay('The Rabbi: “We need ten men at the meal. And we need a new face: somebody who hasn’t yet shared in your simcha. Because he has come, there is more of it.”','For Ashkenazim one new face is enough. On Shabbat and Yom Tov the day itself is enough.','Come to the table');if(gone())return;
 /* the hall, sheva-table.js. Peninei Halacha, Mishpacha: 5:23 the clothes and the week, 5:24 a mitzvah and not a duty every day, 5:25 ten men, seven of them with bread, a new face and a dish for him */
 const hall={bag:1,names:W?{bride:'Me',dadr:'My dad',mumr:'My mum',bro:'My brother'}:{groom:'Me',dadd:'My dad',mumd:'My mum'}},nm=k=>shevaName(k,hall);
 await next(()=>shevaHall(hall,1370,[0,1000,1000]));if(gone())return;
 await okay('Noa and Ezra have laid the tables for thirty people.','We sit in the middle of the long table. I can drag to look along it.','Sit down');if(gone())return;
 {const K=['dadd','norm','noa'];hall.tap=K;hall.tags=Object.fromEntries(K.map(k=>[k,nm(k)]));shevaHall(hall,1850)}
 await until('wed','Uncle Norman’s plane landed this morning, so he missed the wedding. Who is the new face tonight?','Tap the new face.',[],'norm',{dadd:`${W?'Daniel’s dad':'My dad'} walked to the chuppah with ${W?'Daniel':'me'}. A new face is somebody who wasn’t at the wedding.`,noa:'Noa was at the wedding, and danced with us. A new face is somebody who wasn’t there.'});if(gone())return;
 hall.tap=[];hall.tags={norm:nm('norm')};shevaHall(hall,1907);
 await okay('Uncle Norman stands for everybody who hasn’t celebrated with us yet. Because of him we say all seven brachot tonight.','Peninei Halacha, Mishpacha 5:25','Go on');if(gone())return;
 put('svt',shevaMarks(hall)+TP('past',1985,985,120,125,'The dish of pastries'));
 await pickOne('We also add something to the meal for a new face. I’ll put a dish of pastries in front of him.','Tap the pastries.',[]);if(gone())return;
 hall.on=1;A.tone(1250,.12,.04);shevaHall(hall,1907);await okay('Uncle Norman: “I came straight from the airport. That’s my suitcase, by the table.”','','Welcome');if(gone())return;hall.tags={};
 {const say={
   rb:['“The first bracha thanks Hashem for the whole world. The next two are about people, and the fourth about Yerushalayim. The last two are for a groom and a bride.”','Then comes the bracha on the wine. Mishpacha 5:3 and 5:24'],
   noa:['“Ezra and I laid the places this afternoon. Have you had any soup?”','','“Yes, thank you”'],
   ezra:['“After bentshing I’ll fill a second cup. The Rabbi keeps the first one for the bracha on the wine.”','Shulchan Aruch, Even Ha’ezer 62:9'],
   mumr:['“You two wear your best clothes all week. Yesterday it was white, and tonight it’s this.”','For seven days a groom and a bride dress for a celebration. Mishpacha 5:23'],
   dadr:['“You don’t go back to work this week.”','A groom and a bride keep seven days free to be happy together. Mishpacha 5:23'],
   mumd:['“There doesn’t have to be a meal like this every day. It’s a mitzvah whenever somebody makes one.”','Mishpacha 5:24'],
   dadd:['“They said these brachot under the chuppah last night. I’m saying one of them tonight.”'],
   bro:['“Tomorrow night the meal is at my flat. I still need a new face, and ten men.”','','“Ask the chazan”'],
   leah:['“If you’re making one on Shabbat, you don’t need a new face.”','Shabbat and Yom Tov bring the joy themselves. Mishpacha 5:25'],
   gran:['“Did you taste the sushi? Take some before it’s finished.”','','“I will, Gran”'],
   chaz:['“I’ve looked round. More than seven of the men washed for bread, so we can say them.”','Seven of the ten eat bread, and the other three can eat fruit. Mishpacha 5:25'],
   bow:['“Call me when you want somebody for a bracha. I’ll come up to you.”','','“Thank you, Grandpa”'],
   teal:['“I’ve only had fruit. I ate before I came.”','He still counts, because more than seven have eaten bread. Mishpacha 5:25'],
   f1:['“They wanted to see the bride.”','','“I’m glad you brought them”'],
   f6:['“Am I one of the ten?”','A boy is counted after his bar mitzvah. Berakhot 5:9','“Soon”'],
   f5:['“I flew in for the wedding, and I’m staying for the week.”','','“Thank you for coming”']};
  const r=await meal({at:'sheva',hall,bread:'loaf',food:['soup','chick'],men:12,zimun:'wed',lead:'The Rabbi',up:'rb',mayim:'Ezra',teach:1,k:'wed',
   mid:{then:['chick'],go:()=>shevaRound(gone,hall,say)},end:()=>shevaTen(gone,hall,'wed')});if(gone()||(r&&r.left))return}
 /* two cups. Shulchan Aruch, Even Ha'ezer 62:9 with the Rema: the brachot on a second cup, and then the bracha on the wine over the cup of bentshing */
 hall.kcup=2255;hall.tap=[];hall.tags={};shevaHall(hall,2255);
 await okay('The Rabbi puts down the cup of bentshing. He doesn’t drink from it yet.','','Go on');if(gone())return;
 hall.up='ezra';shevaHall(hall,1180,[0,1120,800,1010]);await okay('Ezra fills a second cup for the sheva brachot.','Shulchan Aruch, Even Ha’ezer 62:9','Go on');if(gone())return;
 {const MEN=['ezra','norm','dadd','dadr','chaz','bow'],done=[];let c='I invite a different person for each bracha. Who says the first one?',s='Tap one of the men with a name over his head. I can drag to see them all.',cam=1370;
  while(done.length<6){hall.up='';hall.tap=MEN.filter(k=>!done.includes(k));hall.tags=Object.fromEntries(hall.tap.map(k=>[k,nm(k)]));shevaHall(hall,cam);q=await pickOne(c,s,[]);if(gone())return;if(!hall.tap.includes(q))continue;
   cam=shevaX;hall.up=q;hall.tap=[];hall.tags={};A.step();shevaHall(hall,1180,[0,1120,800,1010]);await okay(`${nm(q)} comes to us with the cup.`,'','Listen');if(gone())return;await shevaSay(nm(q),done.length);if(gone())return;done.push(q);s='';c=done.length===5?'And the last one before the wine?':'And the next one?'}}
 hall.up='rb';hall.kcup=0;hall.tap=[];hall.tags={};shevaHall(hall,1180,[0,1120,800,1010]);
 await okay('Now the Rabbi lifts the cup of bentshing again.','The seventh bracha is the one on the wine.','Listen');if(gone())return;await shevaSay('The Rabbi',6);if(gone())return;
 /* the two cups are mixed, and then whoever led drinks (Sam, 1 January 2027: "Yes, mix them", "At the meal"). The groom drinks, and gives it to the bride: Mishpacha 5:3, of the cup under the chuppah */
 await shevaMix(gone,hall);if(gone())return;shevaHall(hall,1180,[0,1120,800,1010]);await okay('The Rabbi drinks first.','','Go on');if(gone())return;
 hall.up='';hall.kcup=1443;shevaHall(hall,1370);await okay(W?'The cup comes to Daniel, and he drinks.':'The cup comes to me, and I drink.','','Go on');if(gone())return;
 hall.kcup=1297;shevaHall(hall,1370);await okay(W?'And then it comes to me.':'And then it comes to Rachel.','','L’chaim');if(gone())return;
 yearEnd('The wedding of Daniel and Rachel',[o.at==='hill'?'It began on the hill, at sunset.':'It began at Ezra’s gate.',W?`${FLW[o.fl][0]} on the chuppah, seven circles, and a ring on my forefinger.`:`A plain ${o.metal==='silver'?'silver':'gold'} ring, seven circles, and one broken glass.`,'We remembered Yerushalayim, and then everyone danced.'],'The wedding again',()=>wedding(1))})()}
