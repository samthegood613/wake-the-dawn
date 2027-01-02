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
 ['br','מְשַׂמֵּחַ צִיּוֹן בְּבָנֶיהָ','mesame’ach Tzion bevaneha','who makes Tzion happy with her children.'],
 ['Ezra','מְשַׂמֵּחַ חָתָן וְכַלָּה','mesame’ach chatan vechalah','who makes the groom and the bride happy.'],
 ['The chazan','קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה','kol sason vekol simchah, kol chatan vekol kalah','the sound of joy and the sound of gladness, the voice of a groom and the voice of a bride.']];
YEAR.wed={n:'The wedding of Daniel and Rachel',s:'From the proposal to the dancing',b:'Shulchan Aruch',src:'Even Ha’ezer 27 to 66',c:'#8a5a6a',own:1,p:[],go:wedding};
/* somebody on the grass: a picture, where the feet are, and how tall. flip turns them round */
const figW=(n,x,y,h,flip,x2='')=>{const[w,H]=META[n],W=w*h/H;return`<g transform="translate(${x} ${y})${flip?' scale(-1 1)':''}" ${x2}>${pic(n,-W/2,-h,W,h)}</g>`};
/* the same, as tall as the ruler says for that room (sizes.js) */
const figR=(room,n,x,y,flip)=>figW(n,x,y,tallAt(room,n,x,y,1),flip);
const shadeW=(x,y,r)=>`<ellipse cx="${x}" cy="${y-3}" rx="${r}" ry="${r*.15}" fill="#1b2a12" opacity=".34"/>`;
/* the guests stand, and I see them from the back. Women on the left, men on the right */
/* no tallit at a wedding, and the men who come are in a dark jacket or a plain one */
const guestW=(w,i,x,y)=>figR('chup','g'+w+i%4,x,y,0);
/* whoever is nearer to us is bigger: the guests at the two sides, seen over their shoulders */
const guestsW=()=>[['w',3,75,1150],['m',1,915,1155],['w',2,20,1335],['m',3,905,1345]].map(q=>guestW(...q)).join('');
const FLW={p:['Proteas','#d9788a','#8c3b52'],r:['White roses','#fffaf0','#c9b98f'],w:['Wild flowers','#8d7cc9','#e0a63c']};
const petalsW=(f,n=34)=>`<g class="ptw" aria-hidden="true">${[...Array(n)].map((_,i)=>`<ellipse cx="${(i*137)%900}" cy="-20" rx="9" ry="5.5" fill="${FLW[f][1+i%2]}" stroke="#5a3a3a55" stroke-width="1" style="animation-delay:-${((i*.37)%4).toFixed(2)}s;animation-duration:${3+i%4*.6}s"/>`).join('')}</g>`;
/* seven bunches of the flowers she chose, along the canopy. One opens for each circle, and nods for each bracha */
const bloomsW=(n,f,hung)=>`<g id="lmw">${[...Array(7)].map((_,i)=>{if(hung&&i>=n)return'';const x=190+i*87,y=506+Math.sin(i/6*Math.PI)*34,[w,h]=META['spray'+f],X=i%2?92:104,on=i<n;return`<g transform="translate(${x} ${y.toFixed(1)})"><g class="lw${on?' on':''}"${on?'':' style="opacity:1;transform:scale(.62)"'}>${pic('spray'+f,-X/2,-X*h/w/2,X,X*h/w)}</g></g>`}).join('')}</g>`;
/* people standing behind the table of the ketubah */
/* the window of that room is painted at night. In the afternoon it has the mountain by day, cut from the garden's own painting */
const dayW=`<clipPath id="dyw"><path d="M441 373H698V591H640Q646 568 622 566Q590 552 566 566Q538 566 540 591H441V546L464 532L450 510L466 502L442 480L452 464L441 458zM708 373H731V591H708z"/></clipPath><g clip-path="url(#dyw)"><svg x="441" y="373" width="290" height="218" viewBox="458 8 396 298" preserveAspectRatio="none">${pic('chup',0,0,900,1350)}</svg></g>`;
const behindW=(q,day)=>`${day?dayW:''}<g>${q}</g><clipPath id="tbw"><path d="M150 905Q170 835 250 830L250 690H335L345 822Q500 800 690 822Q835 850 835 925V1350H150z"/></clipPath><g clip-path="url(#tbw)">${pic('ketu',0,0,900,1350)}</g>`;
/* a lively tune of our own for the dancing */
/* Hava Nagila, the old nigun */
A.hora=function(){if(!this.ctx)return;const E=330,F=349,G=415,a=440,B=494,C=523,V=[[E,2],[E,3],[G,1],[F,1],[E,1],[G,2],[G,3],[B,1],[a,1],[G,1],[a,2],[a,3],[C,1],[B,1],[a,1],[G,3],[F,1],[E,4]];let t=0;for(let k=0;k<2;k++)for(const[f,n]of V){this.tone(f,.17*n,.09,t,'triangle');if(k)this.tone(f*2,.12*n,.03,t,'triangle');t+=.17*n}for(let i=0;i<32;i++){this.tone(i%2?E:E/2,.13,.05,i*.34,'triangle');if(i%2)this.noise(2400,.05,.05,i*.34,2)}};
/* the band plays from the moment the dancing starts until the lights go out. Sam asked for Siman Tov uMazal Tov: a recording of it in audio/v_simantov.mp3 plays instead of the hora as soon as it is there */
A.band=function(still){const u=FILES.v_simantov;if(u){const a=new Audio(u);a.loop=true;a.volume=.5;const t=setInterval(()=>{if(!still()){clearInterval(t);return a.pause()}if(this.mute||this.quiet||document.hidden)a.pause();else if(a.paused)a.play().catch(()=>{})},300);return}
 const go=()=>{if(!still())return;if(!this.quiet&&!this.mute&&!document.hidden)this.hora();setTimeout(go,10950)};go()};
A.smash=function(){this.noise(5200,.22,.4,0,1.2);this.noise(2600,.3,.3,.02,.9);for(let i=0;i<8;i++)this.tone(2100+Math.random()*2600,.18,.05,.04+i*.035);this.tone(90,.2,.3)};

/* the veil comes down over her face: as Daniel I draw it with a finger, or tap it. As Rachel I watch him do it */
const veilW=(who,spots)=>kept(()=>new Promise(f=>{let p=0,from=null,done=false,auto=0;const my=run,r=$('#vlc'),sv=$('#shul svg'),set=q=>{p=Math.max(p,Math.min(1,q));r.setAttribute('height',300*p);if(p>=1&&!done){done=true;sv.onpointerdown=sv.onpointermove=sv.onpointerup=null;spots();A.cloth();A.good(3);setTimeout(()=>f('v'),900)}},
  self=async()=>{if(auto)return;auto=1;A.cloth();for(let q=p;q<1&&my===run&&!done;q+=.03){set(q);await wait(28)}if(my===run)set(1)};
 cap(who==='m'?'I draw the veil over her face.':'He draws the veil over my face.',who==='m'?'I pull it down with my finger.':'');$('#panel').innerHTML='';document.body.className='pan sh';shulFit();
 if(who==='w'){wait(900).then(self);return}
 spots(['veil',265,650,170,180,'The veil']);$('#wtw .tp').onclick=()=>p<.06&&self();$('#wtw .tp').onkeydown=e=>e.key==='Enter'&&self();
 sv.onpointerdown=e=>{from=e.clientY-p*170;try{sv.setPointerCapture(e.pointerId)}catch(x){}};sv.onpointermove=e=>{if(from!=null&&e.buttons)set((e.clientY-from)/170)};sv.onpointerup=e=>{if(p<.06&&from!=null)self();from=null}}));
/* seven times round him. As Rachel I lead the way with a finger, or one circle for each press. As Daniel I watch her go by */
const circlesW=who=>kept(()=>new Promise(f=>{const my=run,g=$('#brw'),bk=$('#bkw'),fr=$('#frw'),C=[450,930],R=[178,46];let a=Math.PI,tot0=0,tot=0,n=0,last=null,go=0,fin=false,face='',idle=0;
 const draw=d=>{const s=Math.sin(a),x=C[0]+R[0]*Math.cos(a),y=C[1]+R[1]*s-Math.abs(Math.sin(a*7))*7,h=cmAt('chup',450,C[1]+R[1]*s,1)/cmAt('chup',450,C[1],1);const dx=-Math.sin(a)*(d||.01),dy=Math.cos(a)*(d||.01),k=Math.abs(dx)>Math.abs(dy)*.75?dx>0?'r':'l':dy>0?'f':'b';if(k!==face){face=k;g.querySelectorAll('[data-d]').forEach(e=>e.style.display=e.dataset.d===k?'':'none')}g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${h.toFixed(3)})`);const P=s<0?bk:fr;if(g.parentNode!==P)P.appendChild(g)},
  move=d=>{if(fin)return;a+=d;tot+=d;draw(d);trail();const k=Math.min(7,Math.floor(Math.abs(tot)/6.2832+.001));while(n<k){{const e=$$('#lmw .lw')[n];e.style.cssText='';e.classList.add('on')};A.tone([262,294,330,349,392,440,523][n],.7,.1);n++;say()}if(n>=7&&!fin){fin=true;stop();A.good(5);setTimeout(()=>my===run&&f('7'),900)}},
  say=()=>{const e=$('#panel .und');if(e)e.innerHTML=(n?`${['Once','Twice','Three times','Four times','Five times','Six times','Seven times'][n-1]}.`:who==='w'?'I draw my path round him with my finger, seven times.':'She walks round me seven times. Tap her, and I smile.')+'<small>Hashem made the world in seven days, and we’re building a home.</small>'};
 const trail=()=>{const e=$('#ptw');if(!e)return;e.setAttribute('stroke-dasharray',`${(Math.abs(tot)%6.2832/6.2832*100).toFixed(1)} 100`);e.setAttribute('transform',tot<0?'translate(0 1860) scale(1 -1)':'')};
 const sv=$('#shul svg'),pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return Math.atan2((q.y-C[1]+90)/.5,q.x-C[0])},stop=()=>{sv.onpointerdown=sv.onpointermove=sv.onpointerup=null;clearInterval(tm)};
 if(who==='w'){sv.onpointerdown=e=>{sv.setPointerCapture(e.pointerId);last=pt(e);go=0;tot0=tot};sv.onpointermove=e=>{if(last==null||!e.buttons)return;const q=pt(e);let d=q-last;d=Math.atan2(Math.sin(d),Math.cos(d));last=q;idle=0;go=Math.max(-1.2,Math.min(1.2,go+d))};sv.onpointerup=()=>{if(Math.abs(tot-tot0)<.05&&Math.abs(go)<.05){A.step();go=.8}last=null}}else go=1e9;
 const tm=setInterval(()=>{if(my!==run)return stop();if(who==='w'&&++idle===330){const b=$('#panel [data-ci]');if(b)b.style.display=''}if(Math.abs(go)>.004){const d=Math.sign(go)*Math.min(Math.abs(go),who==='m'?.045:.075);go-=d;move(d)}},30);
 panel(`<p class="und" role="status"></p>${who==='w'?'<button class="btn" data-ci>Take a few steps</button>':'<div class="list wdo"><button class="btn alt" data-dv="0">Daven for our marriage</button><button class="btn alt" data-dv="1">Thank Hashem for this moment</button><button class="btn alt" data-dv="2">Daven for someone who needs it</button></div>'}`,0);document.body.className='pan sh';{const b=$('#panel [data-ci]');if(b)b.style.display='none'}say();shulFit();draw(0);
 on('[data-ci]',()=>{A.step();go=Math.min(1.6,Math.max(0,go)+.8)});/* Sam: under the chuppah Daniel has more to do than smile. He can daven for the marriage, give thanks, and more */
 on('[data-dv]',b=>{A.tone(523,.5,.05,0,'triangle');b.disabled=true;const e=$('#panel .und');if(e)e.innerHTML=['Please, Hashem, let our home be full of kindness and peace.','Thank You, Hashem, for bringing us to this day.','I think of someone who needs help, and ask Hashem to help them.'][+b.dataset.dv]+'<small>She is still walking round me.</small>'});if(who==='m')g.onclick=()=>{A.tone(784,.2,.06);A.tone(988,.25,.05,.1);g.classList.remove('glw');void g.getBBox();g.classList.add('glw')}}));
/* a name by somebody, so that I know whom I'm tapping */
const tagW=(x,y,t,f=27)=>{const w=t.length*f*.58+26,h=f*1.55;return`<g pointer-events="none"><rect x="${(x-w/2).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h/2).toFixed(1)}" fill="#fff6e2ee" stroke="#3a2417" stroke-width="2"/><text x="${x}" y="${(y+h*.72).toFixed(1)}" text-anchor="middle" font-size="${f}" font-weight="700" fill="#2a1c22">${t}</text></g>`};
/* the words somebody says, on a page, and I answer */
const lineW=(who,he,tl,en,btn='Amen')=>kept(()=>new Promise(f=>{cap('');panel(`<div class="page wdp"><small>${who}</small><p class="he">${he}</p><p class="tl">${tl}</p><p class="tr">${en}</p></div><button class="btn" data-am>${btn}</button>`,0);document.body.className='pan sh';shulFit();on('[data-am]',()=>{A.tick();$('#panel').innerHTML='';f('ok')})}));

/* a ring box: shut, or open with a ring in it */
const boxW=(x,y,s,open,ring='')=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#1a1530" stroke-width="4" stroke-linejoin="round"><ellipse cy="2" rx="84" ry="13" fill="#1a1020" opacity=".3" stroke="none"/>${open?`<path d="M-66 -52L-74 -128Q-74 -142 -60 -142H60Q74 -142 74 -128L66 -52z" fill="#22386e"/><path d="M-54 -58L-60 -122Q-60 -130 -52 -130H52Q60 -130 60 -122L54 -58z" fill="#f4ead6"/>`:''}<path d="M-70 -54H70L66 -6Q66 0 58 0H-58Q-66 0 -66 -6z" fill="#2c4684"/>${open?`<path d="M-62 -54Q0 -74 62 -54L58 -42H-58z" fill="#f4ead6"/>${ring?pic(ring,-44,-116,88,88*META[ring][1]/META[ring][0]):''}<path d="M-70 -54H70L68 -34H-68z" fill="#2c4684"/>`:`<path d="M-72 -54V-78Q-72 -96 -54 -96H54Q72 -96 72 -78V-54z" fill="#35529a"/><circle cy="-54" r="9" fill="#e9c35a"/>`}</g>`;
/* a tallit, folded, with its stripes and one of its corners */
const foldW=(x,y,c,s=1)=>{const k={b:'#22201c',u:'#2f4f9a',w:'#d3ccb8'}[c];return`<g transform="translate(${x} ${y}) scale(${s})" stroke="#3a3530" stroke-width="3" stroke-linejoin="round"><ellipse cy="4" rx="98" ry="12" fill="#3a2417" opacity=".3" stroke="none"/><path d="M-90 0Q-98 -22 -88 -44Q-96 -66 -84 -84H84Q96 -66 88 -44Q98 -22 90 0z" fill="#fdfaf1"/><path d="M-88 -44H88" stroke-width="2"/><g stroke="none" fill="${k}"><path d="M40 -84h9V0h-9zM55 -84h16V0h-16zM77 -82h5V-2h-5z"/></g><path d="M-78 0q-4 16 2 30M-72 0q0 18 4 32M-66 0q4 14 2 30" fill="none" stroke="#fdfaf1" stroke-width="4"/><path d="M-84 -6h26" stroke="#b9b19c" stroke-width="2"/></g>`};
/* who stands where. The four with the poles, and the parents beside their own child (Mishpacha 5:10 and 5:13: she stands on his right, which is our left) */
const POLEW=[[205,1010,400,0],[715,1010,400,1],[245,872,318,0],[650,872,318,1]],
 poleW=i=>{const[x,y,h,f]=POLEW[i];return shadeW(x+(f?-10:10),y,44)+figR('chup','pl_'+(i||4),x,y,f)};
/* the lines of the ketubah that I read with the Rabbi. The words are the Ashkenazi text on Sefaria ("RCA Ketubah Text"); what they mean is Mishpacha 4:6 */
const KETW=[['day','בשלישי בשבת',186,'The day','The Rabbi: “The day, the month and the year. Ours is a Tuesday.”'],['place','כאן קייפטאון',250,'The place','The Rabbi: “And the place. Cape Town.”'],
 ['him','איך החתן דניאל',314,'My name','The Rabbi: “Here you are. The groom, Daniel.”'],['her','אמר להדא … רחל',378,'Her name','The Rabbi: “And what he said to her, to Rachel.”'],
 ['vow','ואנא אפלח ואוקיר ואזון',442,'What I promise','The Rabbi: “I will work for you, honour you, feed you and support you.”']];

/* looks at one part of the picture, near enough to see and wide enough for everyone in it, and no further up or down than the picture goes.
   sky and ground are the colours outside it */
const aimW=(cx,cy,w,h,sky='',ground='')=>{const sv=$('#shul svg'),[,,W,H]=sv.getAttribute('viewBox').split(' ').map(Number);
 sv.insertAdjacentHTML('afterbegin',(sky?`<rect x="${-W}" y="${-H}" width="${3*W}" height="${H+4}" fill="${sky}"/>`:'')+(ground?`<rect x="${-W}" y="${H-4}" width="${3*W}" height="${H}" fill="${ground}"/>`:''));Z=null;
 shulFit=()=>{sides();const c=$('#cap').getBoundingClientRect(),d=$('#panel'),t=$('#cap').innerText&&c.height?c.bottom+6:62,b=d.innerHTML?d.getBoundingClientRect().top-6:vh-88,k=Math.max(Math.min((b-t)/h,vw/Math.min(w,W)),vw<vh?vw/Math.min(W,w*1.25):0),x=Math.min(W*k<vw?(vw-W*k)/2:0,Math.max(Math.min(vw-W*k,(vw-W*k)/2),vw/2-cx*k));let y=h*k>b-t?t-(cy-h/2)*k:(t+b)/2-cy*k;
  if(H*k>=vh-60)y=Math.min(sky?t:0,Math.max(y,(ground&&(d.innerHTML||H*k<vh)?b:vh)-H*k));sv.style.cssText=`width:${W*k}px;height:${H*k}px;left:${x}px;top:${y}px;overflow:visible`};shulFit()};

function wedding(a){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',o={fl:'r',ring:0};let q;
 const next=async(fn,ms=650)=>{$('#fade').style.opacity=1;await wait(rewinding()?0:ms);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:300)},
  /* I tap something in the picture, and there are no buttons */
  tap=(c,s='')=>{const q=pickOne(c,s,[]);if(shulFit)shulFit();return q},spots=(...l)=>put('wtw',l.map(q=>TP(...q)).join('')),linger=ms=>wait(rewinding()?0:ms),
  /* the garden. mid is drawn under the canopy, and top over everyone. The guests are at the two edges, so that they hide nobody */
  garden=(t,mid,{crowd=1,lamps=0,z=[450,760,860],top=''}={})=>{S.t=t;view('chup',450,bloomsW(lamps,o.fl)+mid+(crowd?guestsW():'')+top+'<g id="wtw"></g>');if(crowd)dressAll();aimW(z[0],z[1],z[3]||640,z[2],'','#685d2f')},
  rabbiW=(n='rb_cup',x=455)=>`<g id="rbw">${shadeW(x,885,40)+figR('chup',n,x,883,0)}</g>`,
  /* everyone under the chuppah. cup: whose mother and father hold it, the mothers (m) or the fathers (f) */
  party=({v=1,rb='rb_cup',rx=455,cup='',her=1,him=1,hers=1,his=1,wide=0,mid='',mx=520,my=950}={})=>{
   const two=(s,x1,x2,f)=>{const back=cup==='f'?'m':'f',fr=cup==='f'?'f':'m',d=f?1:-1,X1=x1+d*(wide?36:0),X2=x2+d*(wide?42:0),y=wide?-38:0;return shadeW(X1,925+y,40)+figR('chup','pa_'+s+back,X1,925+y,f)+shadeW(X2,940+y,44)+figR('chup',(cup?'pc_':'pa_')+s+fr,X2,940+y,cup?0:f)};
   return poleW(2)+poleW(3)+(rb?rabbiW(rb,rx):'')+(hers?two('r',262,305,0):'')+(his?two('d',668,628,1):'')+(her?shadeW(400,950,58)+figR('chup',v?'wd_wv':'wd_w',400,950,0):'')+(him?shadeW(mx,my,42)+figR('chup','wd_m',mx,my,0):'')+mid+poleW(0)+poleW(1)};
 a=await pickUp('wed','I stopped halfway through the wedding.',a,4);if(gone())return;
 const P0=W?'r':'d'/* my own parents */,MX=W?305:628;

 /* ---- the question ---- */
 S.t=1050;view('map',330,sign(640,232,'The hill',1,-40)+sign(742,470,'Ezra',1)+TP('hill',520,70,240,200,'Up the hill, at sunset')+TP('gate',640,300,230,210,'Ezra’s gate'));aimW(640,330,420,560,'#9fcbe6');
 q=await tap(W?'Daniel: “I’d like to show you something this evening. Where shall we go?”':'It’s a year since we met at Ezra’s seder. I’d like to ask Rachel to marry me. Where?','Tap the hill, or Ezra’s gate, where we said goodnight.');if(gone())return;o.at=q;A.step();
 const hill=q==='hill',place=x=>{S.t=hill?1100:1230;if(hill)easel(1500,1000,700,pic('view',0,0,1500,1000)+'<path d="M-10 900Q400 850 760 885T1510 870V1010H-10z" fill="#6d7a3c" stroke="#33401c" stroke-width="5"/><g transform="translate(700 965)">'+x+'</g><rect width="1500" height="1000" fill="#f08a3c" opacity=".13" pointer-events="none"/><g id="wtw"></g>');
   else easel(1190,898,600,pic('street',0,0,1190,898)+'<rect width="1190" height="898" fill="#101a4a" opacity=".5"/><defs><radialGradient id="lgw"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffc75e" stop-opacity="0"/></radialGradient></defs><circle cx="505" cy="560" r="260" fill="url(#lgw)"/><g transform="translate(600 862) scale(.56)">'+x+'</g><g id="wtw"></g>');aimW(...(hill?[660,740,600,520,'#f3c98f','#6d7a3c']:[560,720,370,360,'#1a2350','#2c2f45']))},
  /* the same place, close to, for the things in our hands */
  near=(x,w=900,h=900)=>{easel(w,h,w/2,`<g style="filter:blur(9px)">${hill?pic('view',-900,-520,2700,1800):pic('street',-500,-560,1950,1471)+'<rect x="-900" y="-900" width="3000" height="3000" fill="#101a4a" opacity=".45"/>'}</g>${x}<g id="wtw"></g>`);aimW(w/2,h/2,w*.84,h*.86)},
  both=(bg=1)=>shadeW(-95,0,105)+figW('kn_m',-95,0,372,0)+shadeW(150,0,70)+figW('kn_w',150,0,440,0)+(bg?`<ellipse cx="-292" cy="0" rx="58" ry="9" fill="#1b2a12" opacity=".34"/>${pic('o_bag',-346,-78,108,80)}`:''),
  at0=(x,y,w,h)=>hill?[700+x,965+y,w,h]:[600+x*.56,862+y*.56,w*.56,h*.56];
 if(W){await next(()=>place(both()));if(gone())return;spots(['box',...at0(-20,-310,120,120),'The box in his hand']);
  await tap('Daniel goes down on one knee. He’s holding a small box.');if(gone())return;spots();A.tone(1568,.5,.05);
  q=await under('“Rachel, will you marry me?”','',[['y','Yes!'],['long','Yes. I hoped you would ask'],['noa','Yes. I can’t wait to tell Noa']]);if(gone())return;o.said=q;A.good(5);
  /* she puts it on herself: a ring that is given to marry her comes later, before two witnesses */
  await next(()=>{},350);if(gone())return;
  {const on1=()=>`<g transform="translate(96 168) rotate(-4)">${pic('rg_stone',-27,-34,54,49)}</g>`;let put1=0;
   await byHand({W:900,H:900,box:[90,60,720,780],bg:hill?'#7c6a4c':'#2a3350',say:q==='y'?'Daniel: “She said yes!”':q==='long'?'Daniel: “I’ve wanted to ask you since Shavuot.”':'Daniel: “Tell her tonight. She introduced us.”',sub:'I put the ring on.',
    back:()=>`<g style="filter:blur(9px)">${hill?pic('view',-900,-520,2700,1800):pic('street',-500,-560,1950,1471)+'<rect x="-900" y="-900" width="3000" height="3000" fill="#101a4a" opacity=".45"/>'}</g><g transform="translate(90 90) scale(1.72)">${pic('hL',0,0,289,460)}${put1?on1():''}</g>`,
    things:()=>[put1?null:{k:'ring',x:590,y:560,w:190,h:190,name:'The ring',art:boxW(685,735,1.15,1,'rg_stone')}],places:()=>({hand:[215,90,170,520,'My finger']}),
    drop:(k,p,ui)=>{put1=1;A.good(4);ui.busy=1;ui.wait(1500).then(()=>ui.done('on'));return true}});if(gone())return}}
 else{await next(()=>near(boxW(450,620,2.5,0)+`<g></g>`));if(gone())return;spots(['box',250,360,400,290,'The box']);
  await tap('I’ve had this in my pocket since the morning.','Tap the box.');if(gone())return;spots();A.latch();A.tone(1568,.7,.06,.1);A.tone(2093,.7,.04,.25);near(boxW(450,620,2.5,1,'rg_stone'));await linger(1500);if(gone())return;
  await next(()=>place(both()));if(gone())return;
  q=await under('I go down on one knee. How do I say it?','',[['s','Will you marry me?'],['l','I love learning with you. Shall we do it all our lives?'],['r','You make me want to be better. Will you marry me?']]);if(gone())return;o.said=q;A.good(5);
  spots(['box',...at0(-20,-310,120,120),'The ring']);await tap(q==='s'?'Rachel: “Yes!”':q==='l'?'Rachel: “All our lives. Yes!”':'Rachel: “Yes. You do that for me too.”','I hold out the ring to her.');if(gone())return;A.tone(1976,.7,.05);spots()}
 const sill=ph=>near(`<path d="M-900 800Q450 780 1800 800V2200H-900z" fill="#a89a86" stroke="#3a2f24" stroke-width="6"/><path d="M-900 846Q450 826 1800 846M140 842V2200M520 838V2200M860 842V2200" stroke="#6d6252" stroke-width="5" fill="none"/><g transform="translate(70 180) scale(1.34)">${pic('hL',0,0,289,460)}<g transform="translate(96 168) rotate(-4)">${pic('rg_stone',-27,-34,54,49)}</g></g><ellipse cx="655" cy="806" rx="150" ry="13" fill="#2c2418" opacity=".4"/>${ph?pic('phone',545,612,224,200):`<g data-cm="7.1">${pic('o_bag',525,620,266,199)}</g>`}`);
 await next(()=>sill(0),350);if(gone())return;spots(['bag',520,610,270,210,'My bag']);await tap(W?'Now our parents.':'She puts the ring on. Now our parents.','My phone is in the bag.');if(gone())return;sill(1);A.buzz();
 cap('“Mazal tov! Mazal tov!”',W?'My mom and dad say it, and then his.':'My mom and dad say it, and then hers.');A.good(3);await linger(2600);if(gone())return;

 /* ---- the ring, or the flowers and the tallit ---- */
 const SILV='grayscale(1) brightness(1.18) contrast(.95)';
 if(!W){await next(()=>{S.t=660});if(gone())return;
  /* Mishpacha 4:4: a plain ring, so that she knows what she is being given, and it must be his before he gives it. Gold or silver is mine to choose */
  const R={gold:[200,975,'A plain gold ring'],silver:[400,975,'A plain silver ring'],stone:[600,975,'A ring with a diamond'],leaf:[250,1120,'A ring with leaves'],stones:[470,1120,'A ring with many stones']},
   T={gold:'“Smooth gold, all the way round. What you see is what you pay for.”',silver:'“Smooth silver, all the way round. What you see is what you pay for.”',stone:'“Is it a diamond, or glass? Most people can’t tell by looking.”',leaf:'“How much is for the gold, and how much for the work? You’d have to ask me.”',stones:'“I counted twenty-two. I’d have to look up the price myself.”'},
   img=(k,x,y,w=140)=>{const n=k==='gold'||k==='silver'?'rg_plain':'rg_'+k,h=w*META[n][1]/META[n][0];return`<g${k==='silver'?` style="filter:${SILV}"`:''}>${pic(n,x-w/2,y-h/2,w,h)}</g>`};
  let held='',boxed='',paid=0;
  const ask='The jeweller: “For the wedding itself? Pick one up, and I’ll tell you about it. Then put the one you want in the box.”',
   into=(k,ui)=>{if(k!=='gold'&&k!=='silver'){helped('wed');held='';ui.say('The jeweller: “For the chuppah I sell plain ones. Rachel must know exactly what she’s being given, with no guessing.”','She can wear the others any other day.',1);return false}
    boxed=k;held='';A.good(3);ui.say('The jeweller: “A plain one. Shall I keep it for you until after the wedding?”','');return true};
  o.metal=await byHand({W:900,H:1350,bg:'#3a1c20',box:[70,190,760,1060],say:ask,back:()=>pic('jewel',0,0,900,1350)+(boxed?'':boxW(690,1180,1,1)),
   things:()=>boxed?[{k:'box',x:580,y:1040,w:220,h:150,name:'The ring in its box',art:boxW(690,1180,1,1,'rg_plain').replace('<image',`<image${boxed==='silver'?` style="filter:${SILV}"`:''}`)},paid?null:{k:'pay',x:150,y:1060,w:230,h:140,name:'My bank card',art:`<g transform="translate(265 1130) rotate(-7)" stroke="#1d2a44" stroke-width="4"><ellipse cy="58" rx="98" ry="9" fill="#1a0a10" opacity=".35" stroke="none"/><rect x="-92" y="-56" width="184" height="112" rx="13" fill="#3f7f8c"/><path d="M-92 -30H92V-6H-92z" fill="#1d2a44" stroke="none"/><rect x="-72" y="12" width="36" height="26" rx="5" fill="#e9c35a" stroke-width="2.5"/><path d="M-20 26H66" stroke="#dff1ee" stroke-width="5"/></g>`}]
     :[...Object.entries(R).map(([k,[x,y,n]])=>({k,x:x-88,y:y-62,w:176,h:124,name:n,art:held===k?`<ellipse cx="${x}" cy="${y+52}" rx="60" ry="8" fill="#12060c" opacity=".4"/>`+img(k,x,y-26,176):img(k,x,y),tap:ui=>{held=k;A.tone(1568,.5,.05);ui.say('The jeweller: '+T[k],'Shall I put it in the box?');ui.draw()}})),{k:'case',x:590,y:1030,w:210,h:160,name:'The box',still:1,tap:ui=>{if(!held)return ui.say(ask);into(held,ui);ui.draw()}}],
   places:k=>k==='pay'?{till:[250,520,420,300,'The jeweller']}:k==='box'?{me:[330,1190,300,140,'My pocket']}:{case:[590,1030,210,160,'The box']},
   drop:(k,p,ui)=>{if(k==='pay'){paid=1;A.click();A.tone(1318,.18,.06,.2);ui.say('The jeweller: “Thank you. It’s yours.”','');return true}
    if(k==='box'){if(!paid){helped('wed');ui.say('I can only give Rachel what’s already mine. I pay for it first.','',1);return false}A.cloth();ui.done(boxed);return true}
    return into(k,ui)}});if(gone())return}
 else{await next(()=>{S.t=600});if(gone())return;let n=0,f='';const X={p:150,r:300,w:450},pail=(k,x)=>{const[w,h]=META['spray'+k],u=150;return`<ellipse cx="${x}" cy="1032" rx="62" ry="10" fill="#1b2a12" opacity=".35"/><path d="M${x-50} 950H${x+50}L${x+38} 1030H${x-38}z" fill="#9fb0b8" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/>${pic('spray'+k,x-u/2,962-u*h/w,u,u*h/w)}`};
  /* Sam: "She decorates the chuppah, do those flowers actually show up? They must." So I hang every bunch, and they stay there all through the wedding */
  o.fl=await byHand({W:900,H:1350,bg:'#685d2f',box:[60,430,760,640],say:'Noa is my best friend, and she’s doing the flowers. “Which would you like on the chuppah?”',sub:'I hang them along the top.',
   back:()=>pic('chup',0,0,900,1350)+bloomsW(n,f||'r',1)+shadeW(660,1000,64)+figR('chup','noa2',660,1000,0),
   things:()=>n<7?Object.keys(X).map(k=>({k,x:X[k]-70,y:840,w:140,h:196,name:FLW[k][0],art:pail(k,X[k])})):[],places:()=>({top:[180,430,560,180,'The top of the chuppah']}),
   drop:(k,p,ui)=>{f=k;n++;A.leaf();A.tone([262,294,330,349,392,440,523][n-1],.5,.07);if(n===1)ui.say(k==='p'?'Noa: “Proteas. They’ll stay fresh all day in the sun.”':k==='r'?'Noa: “White roses. Your gran will love them.”':'Noa: “Wild flowers. I picked them this morning.”','Seven bunches.');
    if(n===7){A.good(4);ui.busy=1;ui.say('Noa: “That’s the last one.”');ui.wait(1700).then(()=>ui.done(f))}return true}});if(gone())return;
  /* Sam: Rachel gives Daniel his tallit. She chooses it here, and it is the one he wears on the first morning */
  await next(()=>{S.t=700});if(gone())return;let tal='';const TL={b:[170,'Black stripes'],u:[400,'Blue stripes'],w:[630,'White on white']};
  q=await byHand({W:900,H:1350,bg:'#5a3418',box:[40,520,820,740],say:'I’m buying Daniel his tallit. He’ll wear one from the morning after the wedding.',sub:'Any of them is right. I put it in the velvet bag.',
   back:()=>pic('jshop',0,0,900,1350)+(tal?'':`<ellipse cx="400" cy="1226" rx="104" ry="11" fill="#3a2417" opacity=".3"/>${pic('o_tallit',295,1068,210,157)}`)+`<ellipse cx="730" cy="1232" rx="92" ry="11" fill="#3a2417" opacity=".3"/>${pic('o_bag',630,1076,206,154)}`,
   things:()=>tal?[{k:'bag',x:285,y:1060,w:230,h:170,name:'The velvet bag, with the tallit in it',art:`<ellipse cx="400" cy="1226" rx="104" ry="11" fill="#3a2417" opacity=".3"/>${pic('o_tallit',290,1062,220,164)}`}]:Object.entries(TL).map(([k,[x,n]])=>({k,x:x-98,y:910,w:196,h:125,name:n,art:foldW(x,1008,k)})),
   places:()=>tal?{mine:[620,1060,220,175,'My own bag']}:{bag:[285,1055,230,175,'The velvet bag']},
   drop:(k,p,ui)=>{A.cloth();if(tal){ui.busy=1;ui.say('He won’t see it until the wedding is over.');ui.wait(1800).then(()=>ui.done(tal));tal&&(tal=tal);return true}tal=k;ui.say('Now into my own bag, where he won’t look.');return true}});if(gone())return;LS.set('tal',q)}

 /* ---- the week before: by Ashkenazi custom we don't see each other ---- */
 const mine=W?'w_stand':'m_stand',hm=tallAt('street',mine,690,850,1);
 await next(()=>{S.t=640;easel(1190,898,500,`<path d="M-1190 894H2380V1400H-1190z" fill="#98928e"/><path d="M-1190 1130H2380" stroke="#e9e2cf" stroke-width="12" stroke-dasharray="90 70"/><path d="M-1190 1390H2380V2200H-1190z" fill="#b7ab97"/><path d="M-1190 1390H2380" stroke="#5f5850" stroke-width="10"/>`+pic('street',0,0,1190,898)+`<g id="hdw">${shadeW(690,850,58)}${figW(mine,690,850,hm,0)}</g>${pic('car2_s',190,652,342,179)}<g id="ohw"></g><g id="wtw"></g>`);aimW(560,660,760,520,'#8fc0e4')});if(gone())return;A.buzz();
 spots(['car',260,670,200,140,'Behind the car'],['eyes',640,600,100,110,'My eyes'],['gate',556,610,76,130,'In at the gate']);
 q=await tap(`This week we don’t see each other. It’s our custom. ${W?'Ezra: “Daniel’s walking down your road!”':'Noa: “Rachel’s walking down your road!”'}`,'Quick! Behind the car, in at the gate, or my hands over my eyes?');if(gone())return;o.hid=q;
 const AT={car:[390,842,hm*.98],eyes:[690,850,hm],gate:[594,742,tallAt('street',mine,594,742,1)]}[q];spots();
 put('hdw',q==='car'?`<clipPath id="cpw"><path d="M0 0H1190V690H0z"/></clipPath><g clip-path="url(#cpw)">${figW(mine,...AT,0)}</g>`:q==='eyes'?shadeW(690,850,58)+figW(W?'w_kis':'m_kis',690,850,hm,0):shadeW(594,742,40)+figW(mine,...AT,0));A.step();
 put('ohw',`<g class="wkw">${shadeW(880,868,58)}${figR('street',W?'m_stand':'w_stand',880,868,1)}</g>`);cap('');await linger(2600);if(gone())return;
 put('ohw','');spots(['me',AT[0]-60,AT[1]-AT[2]-4,120,q==='car'?120:150,'Me']);
 await tap(W?'Ezra: “He’s gone past. You can come out.”':'Noa: “She’s gone past. You can come out.”',q==='eyes'?'I open my eyes. Only a few more days.':'Only a few more days.');if(gone())return;A.step();

 /* ---- the day: the ketubah for him, the guests for her ---- */
 if(!W){const inked=n=>`<g fill="none" stroke="#3b3550" stroke-linecap="round">${pic('ketx',338,882,280,116)}<g transform="translate(94 212) scale(.8)"><path class="sgw${n>0?' go':''}" pathLength="1" d="M360 1018q14 -22 20 0t22 -6t18 6t26 -10" stroke-width="4"/><path class="sgw${n>1?' go':''}" pathLength="1" d="M490 1018q10 -24 22 -2t16 -10t24 12t30 -14" stroke-width="4"/></g></g>`,read=new Set();
  await next(()=>{S.t=960});if(gone())return;
  await byHand({W:581,H:640,bg:'#8a5a36',box:[20,10,541,620],say:'It’s our wedding day, and the Rabbi shows me the ketubah. It’s written in Aramaic, which everyone spoke then.',sub:'We check it together, a line at a time. Tap a line.',
   back:()=>`<path d="M0 640h581" stroke="#3a2417" stroke-width="16" opacity=".35"/>${pic('ketp',0,0,581,640)}<path d="M140 158H446V540H140z" fill="#fbeed3"/>`,
   things:()=>KETW.map(([k,he,y,n,t])=>({k,x:132,y:y-34,w:322,h:58,name:n,dot:read.has(k)?0:1,art:`${read.has(k)?`<rect x="134" y="${y-31}" width="318" height="50" rx="9" fill="#ffd98a" opacity=".65"/>`:''}<text x="${read.has(k)?293:306}" y="${y+4}" text-anchor="middle" direction="rtl" font-family="Frank Ruhl Libre,Times New Roman,serif" font-size="${k==='vow'?28:33}" font-weight="700" fill="#2c2118">${he}</text>`,
     tap:ui=>{if(!read.has(k))A.tone([392,440,494,523,587][read.size],.5,.07);read.add(k);ui.say(t);ui.draw()}})),
   front:()=>`<text x="293" y="506" text-anchor="middle" direction="rtl" font-family="Frank Ruhl Libre,Times New Roman,serif" font-size="28" font-weight="700" fill="#2c2118" pointer-events="none">ואפרנס יתיכי ליכי</text>`,
   bar:()=>read.size===KETW.length?['“I promise”',ui=>ui.done('ok')]:null});if(gone())return;A.good(4);
  /* Sam: I choose by tapping the person. The four of them stand behind the table, each with his name. Mishpacha 4:5: two witnesses who aren't family */
  {const P={ezra:['wt_e',262,'Ezra',775],dad:['pa_df',388,'My dad',712],chaz:['wt_c',668,'The chazan',775],bro:['fm2',790,'Rachel’s brother',712]},in1=new Set(),
    names=()=>put('wtw',Object.entries(P).map(([k,[n,x,t,y]])=>(in1.has(k)?'':TP(k,x-75,520,150,250,t))+tagW(Math.min(x,702),y,(in1.has(k)?'✓ ':'')+t)).join(''));
   await next(()=>{view('ketu',450,behindW(Object.values(P).map(([n,x])=>figR('ketu',n,x,1130,x>600?1:0)).join('')+figR('ketu','rb_ket',525,1130,0),1)+`<g id="inkw">${inked(0)}</g><g id="wtw"></g>`);aimW(525,830,650,720,'','#b14b25')},350);if(gone())return;
   let c='The Rabbi: “Now your two witnesses, who watch everything and sign. They can’t be family, yours or Rachel’s. Who will they be?”',s='Tap two of them.';
   while(in1.size<2){names();q=await tap(c,s);if(gone())return;s='';
    if(q==='dad'||q==='bro'){A.no();wrongCap();helped('wed');c=q==='dad'?'The Rabbi: “Your dad has a big day too. But a witness can’t be family.”':'The Rabbi: “He’s Rachel’s family. A witness can’t be related to either of you.”';continue}
    if(P[q]&&!in1.has(q)){A.tick();in1.add(q)}c='And one more?'}
   names()}
  put('inkw',inked(2));A.page();cap('Ezra and the chazan sign.');await linger(1900);if(gone())return;
  $('#shul svg').insertAdjacentHTML('beforeend',TP('door',60,930,120,220,'The door'));aimW(400,830,650,720);
  /* 5:9 the fast, and 4:3 the finger, told before I need it */
  await tap('The Rabbi: “You and Rachel are both fasting until after the chuppah. That’s our custom, to come to the wedding seriously. And the ring goes on her forefinger, where the witnesses can see it.”','Outside, everyone is singing. I open the door.');if(gone())return;A.latch()}
 else{const P={gran:['My mother wore lace like that. Come closer, let me look at you.'],noa:['You look beautiful. You and Daniel are fasting until after the chuppah, so I’ve left food in the room for you both.']},seen=new Set();
  await next(()=>{S.t=960});if(gone())return;
  await byHand({W:900,H:1350,bg:'#685d2f',box:[110,540,680,520],say:'It’s our wedding day. We both fast, which is our custom, to come to the wedding seriously.',sub:'Gran and Noa want a minute with me. Who’s first?',
   back:()=>pic('chup',0,0,900,1350)+bloomsW(7,o.fl,1)+shadeW(450,975,75)+figR('chup','wd_w',450,975,0),
   things:()=>[{k:'gran',x:130,y:690,w:190,h:315,name:'Gran',dot:seen.has('gran')?0:1,art:shadeW(225,1000,80)+figR('chup','wgran',225,1000,0)+tagW(225,1012,'Gran')},{k:'noa',x:590,y:570,w:170,h:410,name:'Noa',dot:seen.has('noa')?0:1,art:shadeW(690,975,60)+figR('chup','noa_wd',690,975,0)+tagW(690,990,'Noa')}].map(t=>({...t,tap:ui=>{A.good(1);seen.add(t.k);ui.say(`${t.name}: “${P[t.k][0]}”`);ui.draw()}})),
   bar:()=>seen.size===2?['“I’m ready”',ui=>ui.done('ok')]:null});if(gone())return}

 /* ---- the bedeken: he covers her face with the veil (5:12) ---- */
 const BY=1075,BK=tallAt('chup','wd_w',350,BY,1)/540,bed=(x,z=[490,830,660,520],mid='')=>garden(1000,`<defs><clipPath id="vlp"><rect id="vlc" x="-250" y="-560" width="500" height="0"/></clipPath></defs>${mid}${shadeW(350,BY,76)}${shadeW(x,BY,54)}<g transform="translate(350 ${BY}) scale(${BK})">${(()=>{const[w,h]=META.wd_w,H=540,X=w*H/h;return pic('wd_w',-X/2,-H,X,H)+`<g clip-path="url(#vlp)">${pic('wd_wv',-X/2,-H,X,H)}</g>`})()}</g>${figR('chup','wd_m',x,BY,0)}`,{crowd:0,lamps:-1,z});
 await next(()=>bed(W?560:670));if(gone())return;
 if(W){q=await under('They’re dancing him in. I haven’t seen him for a week.','What do I say?',[['hi','Hello'],['tie','Your tie’s crooked'],['no','Nothing. I just look']]);if(gone())return;spots(['him',490,620,140,200,'Daniel']);await tap(q==='hi'?'Daniel: “Hello.”':q==='tie'?'Daniel: “My dad tied it for me.” He straightens it.':'He doesn’t say anything either.','Tap him when I’m ready.')}
 else{spots(['her',270,660,160,330,'Rachel']);await tap('There she is. I haven’t seen her for a week.','Tap her, and I walk up to her.')}
 if(gone())return;A.step();bed(560);await veilW(S.who,spots);if(gone())return;
 {const F={rf:[190,985,1],df:[725,985,0]},seen=new Set();await next(()=>{bed(560,[455,830,660,680],shadeW(190,985,50)+figR('chup','pa_rf',190,985,0)+shadeW(725,985,50)+figR('chup','pa_df',725,985,1));$('#vlc').setAttribute('height',560)},350);if(gone())return;
  const my1=W?'rf':'df';let c=W?'Our fathers bless me.':'I’m promising to look after her. Our fathers bless her.',s='Tap each of them.';
  while(seen.size<2){spots(...Object.keys(F).filter(k=>!seen.has(k)).map(k=>[k,F[k][0]-70,600,140,300,(k===my1?'My':W?'His':'Her')+' father']));q=await tap(c,s);if(gone())return;if(!F[q]||seen.has(q))continue;seen.add(q);A.good(seen.size);s='';
   /* Bemidbar 6:24 and 6:26 */
   c=`${q===my1?'My':W?'His':'Her'} father: “${seen.size===1?'May Hashem bless you and keep you.':'May Hashem give you peace.'}”`}
  spots();cap(c,'');await linger(2300);if(gone())return}

 /* ---- the poles, and the walk to the chuppah (5:10: each of us with our own mother and father) ---- */
 {const N=['Josh','Ari from shul','Josh’s brother','The shamash'],PX=[360,535,195,705],up=new Set();await next(()=>{S.t=1010});if(gone())return;
  await byHand({W:900,H:1350,bg:'#685d2f',box:[110,480,680,730],say:'Josh and three other friends hold the four poles.',sub:'Each one goes to his pole.',
   back:()=>pic('chup',0,0,900,1350)+bloomsW(-1,o.fl)+[2,3,0,1].filter(i=>up.has(i)).map(poleW).join(''),
   things:()=>[0,1,2,3].filter(i=>!up.has(i)).map(i=>({k:'p'+i,x:PX[i]-80,y:700,w:160,h:440,name:i?'A friend from shul':'Josh',art:shadeW(PX[i],1130,62)+figR('chup','pl_'+(i||4),PX[i],1130,i%2)})),
   places:k=>{const[x,y,h,f]=POLEW[+k[1]];return{pole:[x-60,y-h,120,h,'His pole']}},
   drop:(k,p,ui)=>{up.add(+k[1]);A.step();if(up.size===4){A.good(3);ui.say('');ui.busy=1;ui.wait(900).then(()=>ui.done('ok'))}return true}});if(gone())return}
 /* we go up between the chairs, seen from behind, so nobody walks backwards */
 /* in centimetres, and the ruler makes them smaller as they go up */
 const walkers=(who,k)=>{const s=who==='w'?'r':'d',w=(n,x)=>figW(n,x,0,cmOf(n),0);return w(`bk_${s}m${k}`,-60)+w(`bk_${s}f${k}`,60)+w(`bk_${who}${k}`,0)},
  lane=(who,x1)=>`<g id="wkw" transform="translate(450 1280) scale(${cmAt('chup',450,1280,1)})"><ellipse cy="0" rx="84" ry="5" fill="#1b2a12" opacity=".34"/><g data-f="0">${walkers(who,0)}</g><g data-f="1" style="display:none">${walkers(who,1)}</g></g>`,
  comes=async x1=>{const T=rewinding()?1:4200,t0=performance.now();let k=-1;
   while(!gone()){const p=Math.min(1,(performance.now()-t0)/T),st=p*12,j=Math.floor(st),g=$('#wkw');if(!g)return;const e=p,y=1280-325*e,s=cmAt('chup',450,y,1);g.setAttribute('transform',`translate(${(450+(x1-450)*e*e).toFixed(1)} ${(y-Math.abs(Math.sin(st*Math.PI))*4).toFixed(1)}) scale(${s.toFixed(3)})`);if(j!==k){k=j;A.step();$$('#wkw [data-f]').forEach(e=>e.style.display=+e.dataset.f===j%2?'':'none')}if(p>=1)break;await wait(16)}},
  ZW=[450,870,960];
 await next(()=>garden(1015,party({her:0,him:0,hers:0,his:0}),{lamps:-1,z:ZW,top:lane('m')}),350);if(gone())return;
 if(W)spots(['go',370,830,160,330,'Daniel']);else spots(['go',330,600,240,300,'The chuppah']);
 await tap(W?'His mother and father walk him to the chuppah.':'My mother and father walk me to the chuppah.',W?'Tap Daniel.':'Tap the chuppah, and we go.');if(gone())return;spots();await comes(530);if(gone())return;
 await next(()=>garden(1020,party({her:0,hers:0}),{lamps:-1,z:ZW,top:lane('w')}),350);if(gone())return;
 if(W)spots(['go',330,600,240,300,'The chuppah']);else spots(['go',440,930,150,90,'A step towards her']);
 await tap(W?'My mother and father walk with me.':'And here she comes, with her mother and father.',W?'Tap the chuppah, and we go. He takes a step towards me.':'I take a step towards her.');if(gone())return;
 {const t=$('#wkw');garden(1020,party({her:0,hers:0,mx:505,my:985}),{lamps:-1,z:ZW,top:lane('w')});A.step()}await comes(385);if(gone())return;
 await next(()=>{garden(1025,party({her:0,him:0,wide:1,rx:590,rb:'rb_show',mid:`${W?'<ellipse cx="450" cy="930" rx="178" ry="46" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity=".75"/><ellipse id="ptw" cx="450" cy="930" rx="178" ry="46" pathLength="100" fill="none" stroke="#ffd76a" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 100" style="transform-origin:450px 930px;rotate:180deg"/>':''}<g id="bkw"></g>${shadeW(450,937,44)}${figR('chup','wd_m',450,937,0)}<g id="frw"><g id="brw"${W?'':' class="tp" role="button" tabindex="0" aria-label="Rachel"'}><ellipse cy="-3" rx="56" ry="8" fill="#1b2a12" opacity=".34"/>${['f','b','r','l'].map(k=>`<g data-d="${k}" style="display:none">${figW('tr_'+k,0,0,tallAt('chup','tr_f',450,930,1),0)}</g>`).join('')}</g></g>`}),{lamps:0,z:[450,760,760]})},350);if(gone())return;
 await circlesW(S.who);if(gone())return;

 /* ---- the two brachot and the first cup, from our mothers ---- */
 const ZP=[450,760,800];
 await next(()=>garden(1032,party({her:0}),{lamps:7,z:ZP}),350);if(gone())return;
 spots(['side',340,600,120,340,'On his right']);await tap(W?'Seven circles. Now I stand on his right.':'Seven circles. Now she stands on my right.','Tap the place.');if(gone())return;A.step();
 garden(1032,party(),{lamps:7,z:ZP});spots(['cup',405,560,100,130,'The Rabbi’s cup']);await tap('The Rabbi lifts a cup of wine, and says two brachot.','Tap the cup.');if(gone())return;spots();
 await lineW('The Rabbi, on the wine',BA+' בּוֹרֵא פְּרִי הַגָּפֶן',BAt+', borei peri hagafen','Blessed are You, Hashem our God, King of the universe, who creates the fruit of the vine.');if(gone())return;
 await lineW('The Rabbi: Birkat Erusin, the bracha of betrothal. It ends','בָּרוּךְ אַתָּה ה׳, מְקַדֵּשׁ עַמּוֹ יִשְׂרָאֵל עַל יְדֵי חֻפָּה וְקִדּוּשִׁין','Baruch atah Hashem, mekadesh amo Yisrael al yedei chuppah vekiddushin','Blessed are You, Hashem, who makes His people Israel holy through chuppah and kiddushin.');if(gone())return;
 /* Sam: "The mothers give the wine for the first cup to their children, and the fathers give the wine for the second cup to their children. Include that in the text and also in the images." */
 const sip=async(cup,t)=>{garden(S.t,party({cup,rb:'rb_show'}),{lamps:7,z:ZP});const x=(W?305:628)-52;spots(['cup',x-50,640,130,170,cup==='m'?'The cup my mother holds':'The cup my father holds']);await tap(...t);if(gone())return;spots();A.glug();await linger(1500)};
 await sip('m',[W?'Our mothers hold the cup for us, mine for me and his for him.':'Our mothers hold the cup for us, mine for me and hers for her.','Tap the cup, and I sip.']);if(gone())return;

 /* ---- the ring ---- */
 const FG={thumb:[2,118,58,110,'The thumb'],index:[48,18,52,160,'The forefinger'],mid:[98,0,48,160,'The middle finger'],ring:[146,14,48,160,'The ring finger'],pinky:[194,60,52,130,'The little finger']};
 await next(()=>{S.t=1035;easel(900,1350,450,`<g opacity=".9" style="filter:blur(7px)">${pic('chup',-450,-800,1800,2700)}</g><rect width="900" height="1350" fill="#fff6e6" opacity=".28"/><g transform="translate(170 250) scale(2)">${pic('hR',0,0,283,460)}<g id="rnw"></g><g id="hnw"><g id="rgd"></g></g><g id="wtw"></g></g>`);aimW(450,700,620,960,'#d9d2bd','#8f9a5c')},350);if(gone())return;
 const ringOn=`<g class="rdw"${o.metal==='silver'?` style="filter:${SILV}"`:''}><path d="M66 140q17 9 35 -2l2 10q-18 11 -36 2z" fill="#e9b949" stroke="#7a5315" stroke-width="2" stroke-linejoin="round"/><path d="M74 146q8 2 14 0" stroke="#fff2c0" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
 {const why={thumb:'Not the thumb.',mid:'One finger over.',ring:'Many people wear it there afterwards. Under the chuppah it goes on another finger.',pinky:'It would fall off.'},
   fore='It goes on the forefinger, where the witnesses can see it.';
  if(W){let c='The Rabbi: “Rachel, hold out your forefinger, where the two witnesses can see it.”',s='My right hand. Tap the finger.';
   for(;;){spots(...Object.entries(FG).map(([k,v])=>[k,...v]));$$('#wtw circle').forEach(e=>{e.setAttribute('r',5);e.setAttribute('stroke-width',5)});q=await tap(c,s);if(gone())return;if(q==='index')break;A.no();wrongCap();helped('wed');c=why[q]||c;s=fore}
   spots(['index',...FG.index,'My forefinger']);$$('#wtw circle').forEach(e=>{e.setAttribute('r',5);e.setAttribute('stroke-width',5)});put('rgd',`<image href="${IMG.rg_plain}" x="40" y="-44" width="68" height="50"/>`);
   await tap('Daniel: “הֲרֵי אַתְּ מְקֻדֶּשֶׁת לִי בְּטַבַּעַת זוֹ כְּדַת מֹשֶׁה וְיִשְׂרָאֵל.”','“You are consecrated to me with this ring, according to the law of Moshe and Israel.” I keep my finger out for the ring.');if(gone())return;put('rgd','');spots()}
  else{cap('');await sayIt('harei');if(gone())return;
   /* I carry the ring to a finger, and slide it down. The picture holds on to my finger, because the ring is drawn again as it moves, and a phone lets go when that happens */
   await kept(()=>new Promise(f=>{const my=run,sv=$('#shul svg'),hn=$('#hnw'),r=$('#rgd'),home=[262,268],tip=k=>k==='index'?[66,32]:[FG[k][0]+FG[k][2]/2,FG[k][1]+16];let at=[...home],hold=0,onf=0,t=0,fin=0;
    const say=(a,b,no)=>{if(no)wrongCap();cap(a,b)},pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(hn.getScreenCTM().inverse());return[q.x,q.y]},
     draw=()=>{r.setAttribute('transform',`translate(${at[0].toFixed(1)} ${at[1].toFixed(1)})`);r.style.filter=o.metal==='silver'?SILV:'';r.innerHTML=onf?'<ellipse rx="23" ry="8" fill="none" stroke="#7a5315" stroke-width="9"/><ellipse rx="23" ry="8" fill="none" stroke="#e9b949" stroke-width="5.5"/><path d="M-12 6q12 4 24 0" stroke="#fff2c0" stroke-width="2" fill="none" stroke-linecap="round"/>':`<image href="${IMG.rg_plain}" x="-34" y="-25" width="68" height="50"/>`},
     stop=()=>{sv.onpointerdown=sv.onpointermove=sv.onpointerup=sv.onpointercancel=null};
    sv.onpointerdown=e=>{sv.setPointerCapture(e.pointerId);const q=pt(e);hold=onf||Math.hypot(q[0]-at[0],q[1]-at[1])<90?1:0};sv.onpointerup=sv.onpointercancel=()=>{if(hold&&!onf&&!fin)for(const k in FG){const p=tip(k);if(k!=='index'&&Math.hypot(at[0]-p[0],at[1]-p[1])<30){A.no();helped('wed');say(why[k],fore,1);break}}hold=0;if(!onf&&!fin){at=[...home];draw()}};
    sv.onpointermove=e=>{if(!hold||fin)return;if(my!==run)return stop();const q=pt(e);
     if(onf){t=Math.max(0,Math.min(1,Math.min(t+.09,(q[1]-34)/110)));at=[66+18*t,32+112*t];draw();if(t>=.98){fin=1;stop();r.innerHTML='';f()}return}
     at=q;for(const k in FG){const p=tip(k);if(Math.hypot(q[0]-p[0],q[1]-p[1])<24){if(k==='index'){onf=1;t=0;at=[66,32];A.tick();say('It’s on the tip of her forefinger.','I slide it all the way down.');break}}}draw()};
    $('#panel').innerHTML='';document.body.className='pan sh';say('Her right hand. I pick up the ring and carry it to her finger.','Drag the ring.');shulFit();draw()}));if(gone())return}}
 put('rnw',ringOn);A.tone(1318,.9,.09);A.tone(1976,1.1,.05,.12);cap(W?'The ring is on my finger.':'The ring is on her finger.','');await linger(1700);if(gone())return;

 /* ---- the witnesses saw it, the ketubah, and the seven brachot ---- */
 const wits=shadeW(235,1160,60)+figR('chup','wt_e',235,1160,0)+shadeW(675,1160,70)+figR('chup','wt_c',675,1160,1);
 await next(()=>garden(1037,party({rb:'rb_show'}),{lamps:7,z:[450,860,820],top:wits}),350);if(gone())return;
 {const saw=new Set();let c='Ezra and the chazan stand where they can see. Did they both see it?',s='Tap each witness.';while(saw.size<2){spots(...[['e',160,660,150,420,'Ezra'],['c',590,660,170,420,'The chazan']].filter(([k])=>!saw.has(k)));q=await tap(c,s);if(gone())return;if(!/^[ec]$/.test(q))continue;saw.add(q);A.tick();c=q==='e'?'Ezra: “I saw it.”':'The chazan: “I saw it.”';s=''}
  spots();A.good(4);cap(c,'That’s the moment that makes it a marriage.');await linger(2600);if(gone())return}
 const kt=(x,y,w=70)=>pic('ketf',x-w/2,y,w,w*1.1),noaF=shadeW(300,1180,70)+figR('chup','noa_wd',300,1180,0);
 await next(()=>garden(1040,party({rb:'rb_ket'}),{lamps:7,z:ZP}),350);if(gone())return;
 spots(['read',440,600,90,110,'The ketubah']);await tap(W?'The Rabbi reads the ketubah aloud: everything Daniel promises me.':'The Rabbi reads the ketubah aloud: everything I’ve promised her.','Tap the ketubah.');if(gone())return;A.page();
 if(W){garden(1040,party(),{lamps:7,z:ZP,top:pic('keth',235,600,430,452)});cap('Daniel gives it to me. It’s mine now.');A.cloth();await linger(2000);if(gone())return;
  garden(1040,party({mid:kt(440,770)}),{lamps:7,z:[430,850,860],top:noaF});spots(['mum',250,596,110,150,'Imma, my mom'],['noa',215,780,150,300,'Noa']);q=await tap('Who shall keep it safe while we dance?','Tap Imma or Noa.');if(gone())return;spots();A.page();
  garden(1040,party({mid:q==='mum'?kt(292,770):''}),{lamps:7,z:[430,850,860],top:noaF+(q==='noa'?kt(351,928,88):'')});cap(q==='mum'?'Imma: “I’ll keep it in my bag.”':'Noa: “I’ll keep it with me all evening.”');await linger(2200)}
 else{garden(1040,party({mid:kt(478,770)}),{lamps:7,z:ZP});spots(['her',340,600,110,340,'Rachel']);await tap('It’s what I’ve promised her, so it belongs to her.','Tap Rachel, and I give it to her.');if(gone())return;spots();A.page();garden(1040,party({mid:kt(438,770)}),{lamps:7,z:ZP});cap('');await linger(1100)}
 if(gone())return;
 /* the first two go to one person, so six people are honoured (5:8). Sam: "have them come forward and say the sheva brachot" */
 {const SB=[0,0,'sb_1','sb_2','fm2','sb_4','sb_5'],hk=party({rb:'rb_show',mid:kt(438,770)}),him=(n,x,y)=>shadeW(x,y,56)+figR('chup',n,x,y,1);
  garden(1042,party({mid:kt(438,770)}),{lamps:7,z:ZP});spots(['cup',405,560,100,130,'The Rabbi’s cup']);await tap('Now a second cup of wine, and seven brachot. The Rabbi says the first two.','Tap the cup.');if(gone())return;spots();
  for(let i=0;i<7;i++){const[w0,he,tr,en]=SEVEN[i],w=w0==='br'?(W?'My brother':'Rachel’s brother'):w0;
   if(i>1){garden(1042,SB[i]==='fm2'?party({mid:kt(438,770)}):hk,{lamps:7,z:[500,860,860],top:him(SB[i],672,1130)+tagW(672,1142,w)});spots(['who',592,720,160,400,w]);await tap(i===2?'Five more people come forward, one at a time.':'Who is next?',i===2?'Tap the one who is coming.':'');if(gone())return;A.step();spots()}
   garden(1042,i<2||SB[i]==='fm2'?party({mid:kt(438,770)}):hk,{lamps:7,crowd:0,z:[500,800,430],top:i>1?him(SB[i],612,1010):''});$$('#lmw .lw')[i].classList.add('sw');
   await lineW(w,he,tr,en);if(gone())return;A.tone([392,440,494,523,587,659,784][i],.6,.1)}}
 await sip('f',[W?'This time our fathers hold the cup. Mine holds it for me, and his holds it for him.':'This time our fathers hold the cup. Mine holds it for me, and hers holds it for her.','Tap the cup. L’chaim.']);if(gone())return;

 /* ---- the glass (5:15) ---- */
 const gl=(x,y)=>`<g id="glw">${pic('gls0',x-48,y-44,96,48)}</g>`;
 await next(()=>garden(1046,party(),{lamps:7,z:[460,790,800],top:gl(W?530:455,W?968:1020)}),350);if(gone())return;
 if(!W){spots(['glass',395,965,120,70,'The glass, wrapped in a cloth']);await tap('A glass, wrapped in a cloth, so that nobody is cut.','I put it under my foot.');if(gone())return;spots();A.clink();garden(1046,party({him:0,mid:shadeW(520,950,46)+figR('chup','wd_mw',505,950,0)}),{lamps:7,z:[460,790,800],top:gl(478,968)});
  cap('');await sayIt('imesh');if(gone())return;spots(['glass',415,900,125,85,'The glass under my foot']);await tap('Even today, we remember that the Beit Hamikdash isn’t rebuilt.','Tap the glass, and I stamp.')}
 else{spots(['him',455,590,130,360,'Daniel']);await tap('Daniel: “If I forget you, Yerushalayim, let my right hand forget.”','Even today, we remember that the Beit Hamikdash isn’t rebuilt. He lifts his foot.')}
 if(gone())return;spots();
 garden(1046,party({v:0,rb:'rb_laugh'}),{lamps:7,z:[460,790,800],top:pic('gls1',470,930,96,36)+petalsW(o.fl)});A.smash();$('#shul').classList.add('shw');A.good(6);setTimeout(()=>{if(!gone())A.hora()},500);
 await under('MAZAL TOV!','',[['ok','Mazal tov!',1]]);if(gone())return;$('#shul').classList.remove('shw');

 /* ---- a few quiet minutes (5:5) ---- */
 /* the witnesses see us go in, and then wait outside. There is food on the table, I choose by tapping it, and the bracha is said.
    The little pies are Mezonot, and Al Hamichyah afterwards, unless I make a meal of them (Berakhot 6:8). Sushi is mostly cooked rice: Mezonot, and Borei Nefashot afterwards (Berakhot 8:13).
    Each thing: its patches once I've eaten some and all of it, where they lie, its bracha, its name, and where I tap. The room is Painter's; the open door at the left is from her other room */
 const YF={pie:['yc_pie',507,779.2,123.8,'mezonot','The little pies',[508,758,132,104]],su:['yc_su',382.5,808,135.8,'mezonot','The sushi',[382,806,126,100]],bal:['yc_bal',272.5,767,120.8,'shehakol','The fish balls',[254,764,128,104]],juice:['yc_ju',373.8,720,53.5,'shehakol','My glass of orange juice',[350,702,98,100]]},ate={},
  ON_Y='<clipPath id="ytb"><path d="M240 1200L262 835Q300 800 352 786L374 782V724H426V776H479V724H532V780Q600 790 640 830L664 1200ZM268 860L274 812L300 780L312 764L352 766L362 790Z"/></clipPath>',
  yroom=w=>{view('yich',450,(w?figR('yich','wt_e',274,985,0)+figR('yich','wt_c',186,1000,0):'')+figR('yich','wd_w',350,1055,0)+figR('yich','wd_m',540,1055,0)+ON_Y+`<g clip-path="url(#ytb)">${pic('yich',0,0,900,1350)}</g><g id="yfw"></g><clipPath id="ydr"><path d="M0 0H137V925L150 1000Q172 1010 168 1040Q164 1068 137 1066V1350H0Z"/></clipPath><g clip-path="url(#ydr)">${pic('ketu',0,0,900,1350)}</g>${/* the door goes on below the painting */''}<clipPath id="ydl"><path d="M0 1348H137V2400H0Z"/></clipPath><g clip-path="url(#ydl)"><g transform="matrix(1 0 0 -1 0 2699)">${pic('ketu',0,0,900,1350)}</g></g><g id="wtw"></g>`);aimW(335,830,690,640,'','#a5623b')},
  yfood=(sid=0)=>{put('yfw',Object.entries(YF).map(([k,[n,x,y,w]])=>ate[k]?pic(n+ate[k],x,y,w,w*META[n+1][1]/META[n+1][0]):'').join('')+`<g data-cm="4.4">${nearAt(4.4,'o_siddur',226,990)}</g>`);
   spots(...Object.entries(YF).filter(([k])=>(ate[k]||0)<2&&!sid).map(([k,a])=>[k,...a[6],a[5]]),...(sid?[]:[['sid',172,880,118,124,'The siddur']]),['door',20,900,145,250,'The door'])};
 await next(()=>{S.t=1130;yroom(1);yfood();spots()});if(gone())return;
 spots(['door',20,900,145,250,'The door']);await tap('Ezra and the chazan watch us go into a room by ourselves. They’re our two witnesses, and they wait outside.','I close the door.');if(gone())return;A.latch();yroom(0);yfood();
 const him=W?'Daniel':'Rachel',where=hill?'the hill':'Ezra’s gate',hid=o.hid==='car'?'hiding behind the car':o.hid==='eyes'?'standing in the road with my eyes shut':'hiding in somebody’s garden';
 {let c='We haven’t eaten all day, and there is food on the table.',s2='Tap something to eat or drink.',n=0,said=0;
  for(;;){if(said)yfood(1);else yfood();q=await tap(c,s2);if(gone())return;
   if(q==='door'){if(said)break;if(!n){c='We fasted until now. I eat something first.';s2='';continue}A.no();wrongCap();helped('wed');c='I’ve eaten, so there’s a bracha to say before we go out.';s2='The siddur is on the chair.';continue}
   if(q==='sid'){if(!n){c='That’s for after we’ve eaten.';s2='Tap something to eat or drink.';continue}
    /* the bracha afterwards, for whatever I chose: Al Hamichyah for the pies, and one Borei Nefashot for the rest (Berakhot 10:2 and 10:4) */
    cap('');if(ate.pie){await sayIt('hamichyah');if(gone())return}if(ate.su||ate.bal||ate.juice){await sayIt('nefashot');if(gone())return}said=1;c='They’re calling us.';s2='I open the door.';continue}
   if(!YF[q]||ate[q]>1)continue;if(!ate[q]){/* one bracha covers everything that shares it */if(!Object.keys(ate).some(k=>YF[k][4]===YF[q][4])){cap('');await sayIt(YF[q][4]);if(gone())return}ate[q]=1;n++;c=n===1?`${him}: “We’re married.”`:n===2?`${him}: “I knew at ${where}. I think I knew before ${where}.”`:'';s2=n===2?`I tell ${W?'him':'her'} about ${hid}.`:n===1?'We eat. When we’ve finished, the siddur is on the chair.':''}
   else ate[q]=2;q==='juice'?A.glug():A.noise(1900,.12,.14,0,.9)}}
 A.latch();

 /* ---- the dancing: men with him, women with her, on two sides of the flowers ---- */
/* the flowers run down the middle of the hall: women on the left, men on the right, and each side can see the other */
 const bride=W,shd=(x,y,r)=>`<ellipse cx="${x}" cy="${y-3}" rx="${r}" ry="${r*.15}" fill="#4a230c" opacity=".34"/>`,
  /* two circles, the women's and the men's. Whoever is at the back faces us, and whoever is in front has their back to us */
  ring=(w,cx)=>`<g class="hring" data-c="${cx}"><g class="hb"></g><g class="hm"></g><g class="hf"></g>${[0,1,2,3].map(i=>`<g class="hp" data-i="${i}"><ellipse cy="-3" rx="40" ry="6" fill="#4a230c" opacity=".3"/><g>${figW('hf'+w+i,0,0,tallAt('hall','hf'+w+i,0,970,1),0)}</g><g>${figW('hb'+w+i,0,0,tallAt('hall','hb'+w+i,0,970,1),0)}</g></g>`).join('')}</g>`,
  duo=(k,how,a,b)=>`<g class="hme" data-h="${how}" data-k="${k}">${how==='chair'?`<ellipse cy="-4" rx="190" ry="20" fill="#4a230c" opacity=".3"/><g class="chw">${figW(k?'lf_m':'lf_w',0,0,tallAt('hall','lf_m',0,1060,1),0)}</g>`:`<g class="h2">${figW(b,0,0,tallAt('hall',b,0,965,1),0)}</g><g class="h1">${figW(a,0,0,tallAt('hall',a,0,965,1),0)}</g>`}</g>`,
  dance=(cls,up)=>{const how=up?'chair':cls;S.t=1210;view('hall',450,'<rect width="900" height="1350" fill="#2a1430" opacity=".2"/>'+`<g class="bbw">${shd(545,850,30)}${figR('hall','rb_laugh',545,850,0)}</g>`+ring('w',205)+ring('m',695)+petalsW(o.fl,16)+'<g id="wtw"></g>');
   $$('.hring').forEach((g,k)=>g.querySelector('.hm').innerHTML=duo(k,(k===1)===!bride||how==='chair'?how:'swy',k?'dn_m':'dn_w',k?'dn_e':'dn_n'));aimW(...(up?[450,860,800,640,'','#b86b33']:[bride?235:668,870,400,560,'','#b86b33']));
   const R=$$('.hring').map(g=>({cx:+g.dataset.c,b:g.querySelector('.hb'),f:g.querySelector('.hf'),m:g.querySelector('.hme'),p:[...g.querySelectorAll('.hp')]})),live=R[0].b;
   const go=t=>{if(!live.isConnected)return;const u=t/1000,hop=Math.abs(Math.sin(u*Math.PI*1.47))*10;R.forEach(q=>{const v=u*(how==='jpw'?.95:.72);q.p.forEach((e,i)=>{const a=v+i*Math.PI/2,s=Math.sin(a),z=cmAt('hall',0,970+70*s,1)/cmAt('hall',0,970,1),P=s<0?q.b:q.f;if(up&&s>0){e.style.display='none';return}e.style.display='';e.setAttribute('transform',`translate(${(q.cx+138*Math.cos(a)).toFixed(1)} ${(970+70*s-hop).toFixed(1)}) rotate(${(Math.sin(u*4.6+i)*2).toFixed(1)}) scale(${z.toFixed(3)})`);if(e.parentNode!==P){P.appendChild(e);e.children[1].style.display=s<0?'':'none';e.children[2].style.display=s<0?'none':''}});
     const h=q.m.dataset.h,A1=q.m.querySelector('.h1'),A2=q.m.querySelector('.h2');q.m.setAttribute('transform',`translate(${q.cx} ${h==='chair'?1060:965})`);if(!A1)return;const w=h==='spw'?u*4.2:Math.sin(u*2.3)*.25,j=h==='jpw'?Math.abs(Math.sin(u*Math.PI*1.47))*48:hop,c=Math.cos(w)*47,y=Math.sin(w)*19;A1.setAttribute('transform',`translate(${(-c).toFixed(1)} ${(y-j).toFixed(1)})`);A2.setAttribute('transform',`translate(${c.toFixed(1)} ${(-y-(h==='jpw'?j*.7+hop:hop)).toFixed(1)})`);const top=y>=0?A1:A2;if(h==='spw'&&q.m.lastElementChild!==top)q.m.appendChild(top)});requestAnimationFrame(go)};/* placed at once, so that nobody is seen in the corner first */go(performance.now())};
 /* Leah speaks after the chuppah, about something she saw at it. Sam: "She tells us something that she noticed happened during the wedding and really found beautiful."
    Mishpacha 5:13: the seven circles are the Ashkenazi custom */
 if(W){await next(()=>{S.t=1200;view('hall',450,shadeW(350,1215,72)+figR('hall','wd_w',350,1215,0)+shadeW(565,1215,58)+figR('hall','fw2',565,1215,1));aimW(450,1030,460,460)});if(gone())return;
  await okay('Leah: “It was beautiful when you walked round Daniel seven times. It’s an Ashkenazi custom. I’ve been to Sephardi weddings, and the bride doesn’t do it there.”','','Thank you, Leah');if(gone())return}
 let band=1;await next(()=>dance('swy',0));if(gone())return;A.band(()=>band&&!gone());
 {const cx=bride?205:695,pal=bride?'Noa':'Ezra',did=new Set(),D={spin:[cx-(bride?0:6),690,100,210,pal],jump:[cx-65,1085,130,80,'The floor'],chair:[bride?60:540,1080,130,110,'A chair']};
  let c=W?'The women pull me into their circle, and Noa takes my hands.':'The men pull me into their circle, and Ezra takes my hands.',s=`Making us happy is their mitzvah. I tap ${pal} and we spin, the floor and I jump, or a chair.`;
  for(;;){spots(...Object.entries(D).filter(([k])=>!did.has('chair')&&!did.has(k)).map(([k,v])=>[k,...v]),...(did.has('chair')&&!did.has('wave')?[['wave',(bride?695:205)-70,590,140,200,W?'Daniel on his chair':'Rachel on her chair']]:[]));
   q=await tap(c,s);if(gone())return;if(q!=='wave'&&!D[q])continue;did.add(q);
   if(q!=='wave'&&!rewinding()){dance({spin:'spw',jump:'jpw',chair:''}[q],q==='chair')}else A.good(3);
   c=q==='spin'?'Round and round!':q==='jump'?`${pal} jumps in front of me.`:q==='wave'?`${W?'Daniel':'Rachel'} waves back.`:`They lift me up, and over the flowers I can see ${W?'Daniel on his chair':'Rachel on her chair'}.`;s=q==='chair'?`I wave to ${W?'him':'her'}.`:'';
   if(q==='wave'){spots();band=0;cap(c,'“Siman tov umazal tov!” We dance until the lights go out.');await linger(2200);if(gone())return;$('#shul svg').insertAdjacentHTML('beforeend','<rect x="-900" y="-900" width="2700" height="3200" fill="#0c0820" opacity="0"><animate attributeName="opacity" to=".82" dur="1.8s" fill="freeze"/></rect>');await linger(2000);if(gone())return;break}}}

 /* ---- the same night, in our own home: the tallit ---- */
 const home=x=>{S.t=1350;easel(1200,800,600,pic('home2',0,0,1200,800)+'<rect width="1200" height="800" fill="#f0a050" opacity=".1"/>'+x+'<g id="wtw"></g>');aimW(W?670:600,W?510:470,W?560:430,W?580:380,'#e7cfb5','#d0a77e')},bagW=(x,y)=>thingAt('home2','o_tallit',x,y);
 if(!W)await next(()=>home(bagW(600,505)));if(gone())return;
 if(W){await next(()=>home(shadeW(850,770,52)+figR('home2','wd_m',850,768,0)+`${thingAt('home2','o_bag',450,501)}`),0);if(gone())return;spots(['bag',390,410,120,100,'My bag']);
  await tap('Our own home. There’s something in my bag for Daniel.','Tap the bag.');if(gone())return;A.cloth();home(shadeW(850,770,52)+figR('home2','wd_m',850,768,0)+bagW(560,500));spots(['him',780,290,140,460,'Daniel'],['bag',490,395,140,110,'The velvet bag']);
  await tap('The velvet bag. “For tomorrow morning.”','I give it to him.');if(gone())return;A.cloth();home(shadeW(850,770,52)+figR('home2','wd_m',850,768,0)+foldW(600,498,LS.get('tal','b'),.5));cap('He opens it. “A tallit. I’ve never had one of my own.”');A.good(4);await linger(3000)}
 else{spots(['bag',530,405,140,110,'The velvet bag']);await tap('Our own home. Rachel puts a flat velvet bag on the table. “For tomorrow morning.”','I open it.');if(gone())return;A.cloth();home(foldW(600,498,LS.get('tal','b'),.5));A.good(4);
  await okay('A tallit. I’ve never had one of my own.','','“Thank you”')}
 if(gone())return;
 /* ---- the first evening of the seven days: Mishpacha 5:25 ---- */
 await next(()=>{S.t=1150;easel(1200,800,600,pic('home2',0,0,1200,800)+'<rect width="1200" height="800" fill="#f0a050" opacity=".1"/>'+shadeW(330,770,52)+figR('home2','rb_show',330,768,0));aimW(480,390,560,280,'#e7cfb5','#d0a77e')});if(gone())return;
 await okay('The next evening. The Rabbi: “For seven days, friends can make a meal for the two of you. After bentshing we say the sheva brachot again, over a cup of wine.”','','Go on');if(gone())return;
 await okay('The Rabbi: “We need ten men at the meal. And we need a new face: somebody who hasn’t yet shared in your simcha. Because he has come, there is more of it.”','For Ashkenazim one new face is enough. On Shabbat and Yom Tov the day itself is enough.','Come to the table');if(gone())return;
 /* the hall, sheva-table.js. Peninei Halacha, Mishpacha: 5:23 the clothes and the week, 5:24 a mitzvah and not a duty every day, 5:25 ten men, seven of them with bread, a new face and a dish for him */
 const hall={bag:1,cloud:1,names:W?{bride:'Me',dadr:'My dad',mumr:'My mom',bro:'My brother'}:{groom:'Me',dadd:'My dad',mumd:'My mom'}},nm=k=>shevaName(k,hall);
 await next(()=>{});if(gone())return;
 /* Painter's hall: I come in and find my place beside the one I married */
 {const me=W?[532,520,126,160]:[418,520,126,160];await byHand({W:1024,H:1536,full:1,box:[0,480,1024,900],say:'Noa and Ezra have laid the tables for thirty people.',sub:'We sit in the middle of the long table.',back:()=>pic('sv_wide',0,0,1024,1536)+duskWide(),things:()=>[{k:'seat',x:me[0],y:me[1],w:me[2],h:me[3],name:'My place at the head table',tap:ui=>{A.step();ui.done(1)}}]})}if(gone())return;
 shevaHall(hall,1370,[0,1000,1000]);
 {const K=['dadd','norm','noa'];hall.tap=K;hall.tags=Object.fromEntries(K.map(k=>[k,nm(k)]));shevaHall(hall,1850)}
 await until('wed','Uncle Norman’s plane landed this morning, so he missed the wedding. Who is the new face tonight?','Tap the new face.',[],'norm',{dadd:`${W?'Daniel’s dad':'My dad'} walked to the chuppah with ${W?'Daniel':'me'}. A new face is somebody who wasn’t at the wedding.`,noa:'Noa was at the wedding, and danced with us. A new face is somebody who wasn’t there.'});if(gone())return;
 hall.tap=[];hall.tags={norm:nm('norm')};shevaHall(hall,1907);
 await okay('Uncle Norman stands for everybody who hasn’t celebrated with us yet. Because of him we say all seven brachot tonight.','Peninei Halacha, Mishpacha 5:25','Go on');if(gone())return;
 put('svt',shevaMarks(hall)+TP('past',1985,985,120,125,'The dish of pastries'));
 await pickOne('We also add something to the meal for a new face. I’ll put a dish of pastries in front of him.','Tap the pastries.',[]);if(gone())return;
 hall.on=1;A.tone(1250,.12,.04);shevaHall(hall,1907);await okay('Uncle Norman: “I came straight from the airport. That’s my suitcase, by the table.”','','Welcome');if(gone())return;hall.tags={};
 await normAsks(gone,hall,nm);if(gone())return;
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
 S.t=1290;hall.up='ezra';shevaHall(hall,1180,[0,1120,800,1010]);await okay('Ezra fills a second cup for the sheva brachot.','Shulchan Aruch, Even Ha’ezer 62:9','Go on');if(gone())return;
 {const MEN=['ezra','norm','dadd','dadr','chaz','bow'],done=[];let c='I invite a different person for each bracha. Who says the first one?',s='Tap one of the men with a name over his head. I can drag to see them all.',cam=1370;
  while(done.length<6){hall.up='';hall.tap=MEN.filter(k=>!done.includes(k));hall.tags=Object.fromEntries(hall.tap.map(k=>[k,nm(k)]));shevaHall(hall,cam);q=await pickOne(c,s,[]);if(gone())return;if(!hall.tap.includes(q))continue;
   cam=shevaX;hall.up=q;hall.tap=[];hall.tags={};A.step();shevaHall(hall,1180,[0,1120,800,1010]);await okay(`${nm(q)} comes to us with the cup.`,'','Listen');if(gone())return;await shevaSay(nm(q),done.length);if(gone())return;done.push(q);s='';c=done.length===5?'And the last one before the wine?':'And the next one?'}}
 hall.up='rb';hall.kcup=0;hall.tap=[];hall.tags={};shevaHall(hall,1180,[0,1120,800,1010]);
 await okay('Now the Rabbi lifts the cup of bentshing again.','The seventh bracha is the one on the wine.','Listen');if(gone())return;await shevaSay('The Rabbi',6);if(gone())return;
 /* the two cups are mixed, and then whoever led drinks (Sam, 1 January 2027: "Yes, mix them", "At the meal"). The groom drinks, and gives it to the bride: Mishpacha 5:3, of the cup under the chuppah */
 await shevaMix(gone,hall);if(gone())return;shevaHall(hall,1180,[0,1120,800,1010]);await okay('The Rabbi drinks first.','','Go on');if(gone())return;
 hall.up='';hall.kcup=1443;shevaHall(hall,1370);await okay(W?'The cup comes to Daniel, and he drinks.':'The cup comes to me, and I drink.','','Go on');if(gone())return;
 hall.kcup=1297;shevaHall(hall,1370);await okay(W?'And then it comes to me.':'And then it comes to Rachel.','','L’chaim');if(gone())return;
 await normSees(gone);if(gone())return;
 yearEnd('The wedding of Daniel and Rachel',[o.at==='hill'?'It began on the hill, at sunset.':'It began at Ezra’s gate.',W?`${FLW[o.fl][0]} on the chuppah, seven circles, and a ring on my forefinger.`:`A plain ${o.metal==='silver'?'silver':'gold'} ring, seven circles, and one broken glass.`,'We remembered Yerushalayim, and then everyone danced.'],'The wedding again',()=>wedding(1))})()}
