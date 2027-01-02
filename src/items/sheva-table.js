/* A big meal in a hall: thirty people, and fifteen of them are men. Sam, 1 January 2027: "Sheva Brachot we need 10 men remember? Much bigger meal, like 20 people or more."
   One long table with the two of us in the middle and twenty guests, and two family tables in front. I drag to look along it, or press an arrow.
   The pictures are made by tools/prep_sheva_hall.py. How another chapter uses it (the meal of a brit, say):

     const hall={names:{groom:'Josh'},out:['norm']};            who is there. names: what I call somebody here. out: who didn't come
     shevaHall(hall);                                           draws it, and looks at the middle
     await meal({at:'sheva',hall,men:12,ten:1,lead:'The Rabbi',up:'rb',bread:'loaf',food:['soup','chick'],teach:1,
       mid:{then:['chick'],go:()=>shevaRound(gone,hall,{mumd:['“Thank you for coming.”']})},   between the courses I go round the tables
       end:()=>shevaTen(gone,hall,'eat')});                     before bentshing I count ten men

     hall.up      who has come forward with a cup: ezra, chaz, norm, bow, dadd, dadr, or rb (the Rabbi)
     hall.on      1 when Uncle Norman has his own dish, hall.kcup where the cup of bentshing stands on the table (2255 is in front of the Rabbi), hall.bag 1 for the suitcase, hall.day 1 for daylight in the windows,
     hall.over   anything else that stands on the floor in front of the table
     hall.tags    {ezra:'Ezra'}: names over heads, hall.tap ['ezra']: who can be tapped
     await shevaMix(gone,hall)   after the bracha on the wine I mix the wine of the two cups, and then everybody drinks
     shevaLook(x)    looks along the table; SHP[key][0] is where somebody sits
   meal() with ten:1 has the zimun of ten men; zimun:'wed' adds the words of a wedding. */
/* Nobody's neighbour on the outer side may come forward if his own picture is cut there: dadd, norm, noa, bow and moust sit beside somebody who stays.
   Where the head is, where the head is in the picture, turned round or not, a man, woman or child, and the name. The groom counts in the ten (Even Ha'ezer 62:4) */
const SHP={old:[137,103,0,'m','My great-uncle'],green:[253,102,0,'w','My aunt'],card:[485,95,0,'w','A neighbour'],chaz:[369,94,0,'m','The chazan'],moust:[601,144,0,'m','A friend from shul'],leah:[717,139,0,'w','Leah'],bro:[833,109,0,'m','Rachel’s brother'],gran:[949,89,0,'w','Gran'],dadr:[1065,94,0,'m','Rachel’s dad'],mumr:[1181,107,0,'w','Rachel’s mom'],bride:[1297,84,0,'w','Rachel'],
  groom:[1443,114,0,'m','Daniel'],mumd:[1559,141,1,'w','Daniel’s mom'],dadd:[1675,162,1,'m','Daniel’s dad'],rb:[2255,94,0,'m','The Rabbi'],noa:[2023,127,1,'w','Noa'],norm:[1907,168,1,'m','Uncle Norman'],ezra:[2371,109,1,'m','Ezra'],gold:[2139,122,1,'w','Ezra’s mother'],pink:[1791,127,1,'w','A friend from work'],bow:[2487,142,1,'m','Grandpa'],teal:[2603,105,1,'m','A cousin'],
  /* the two tables in front: the middle of the face */
  f1:[95,0,0,'m','The girls’ father',1092],f2:[330,0,0,'w','The girls’ mother',1148],f3:[2215,0,0,'w','The boy’s mother',1165],f4:[2352,0,0,'m','The boy’s father',1130],f5:[2655,0,0,'m','The boy’s grandpa',1095],f6:[2606,0,0,'c','The boy',1292]},
 SVW=2740,SVH=1690;
const shevaName=(k,h={})=>(h.names||{})[k]||SHP[k][4];
function shevaPic(h={}){const out=h.out||[],U=h.up,sp=(n,x,y,w,hh)=>pic(n,x,y,w,hh);
 const seat=k=>{const[x,d,f]=SHP[k],y=786;if(k==='rb'){const w=640*META.rb_laugh[0]/700;return`<svg x="${x-d}" y="${y}" width="${w}" height="422" viewBox="0 0 ${w} 422">${sp('rb_laugh',0,0,w,640)}</svg>`}
   const[w,H]=META['sv_'+k];return f?`<g transform="translate(${x-d+w} ${y}) scale(-1 1)">${sp('sv_'+k,0,0,w,H)}</g>`:sp('sv_'+k,x-d,y,w,H)};
 let s=sp('sv_room',0,0,SVW,SVH)+(h.day?sp('sv_day',0,214.4,SVW,569):'')+(h.cloud?duskHall():'');
 Object.keys(SHP).filter(k=>k[0]!=='f'&&!out.includes(k)&&k!==U).sort((a,b)=>Math.abs(SHP[a][0]-1370)-Math.abs(SHP[b][0]-1370)).forEach(k=>s+=seat(k));
 s+=sp('sv_table',0,890,2740,550);
 /* the dish that is added for the new face (Mishpacha 5:25), and the cup of bentshing in front of the Rabbi */
 if(h.on)s+=`<ellipse cx="1919" cy="1112" rx="44" ry="8" fill="#3a2010" opacity=".3"/>`+sp('sv_past',1876,1040,87,72);
 if(h.kcup)s+=`<ellipse cx="${h.kcup}" cy="1117" rx="26" ry="6" fill="#3a2010" opacity=".3"/>`+thingAt('sv_room','sh_kcup',h.kcup,1119);
 if(h.bag)s+='<ellipse cx="1872" cy="1412" rx="62" ry="10" fill="#2a1208" opacity=".45"/>'+sp('sv_case',1820,1222,110,192);
 s+=h.over||'';
 s+=sp('sv_fl',0,SVH-META.sv_fl[1],...META.sv_fl)+sp('sv_fr',SVW-META.sv_fr[0],SVH-META.sv_fr[1],...META.sv_fr);
 if(U){const rb=U==='rb',n=rb?'rb_cup':'sv_up_'+U,H=740,w=H*META[n][0]/META[n][1];s+=`<ellipse cx="1060" cy="1606" rx="${rb?92:170}" ry="15" fill="#2a1208" opacity=".4"/>`+sp(n,1060-w/2,1612-H,w,H)}
 return s+`<g id="svt">${shevaMarks(h)}</g>`}
/* names over heads, higher and lower by turns so that two neighbours can both be read; and whom I can tap */
const shevaMarks=h=>{let n=0;return(h.tap||[]).filter(k=>k!==h.up).map(k=>{const[x,,,,,y]=SHP[k];return TP(k,x-58,y?y-70:796,116,y?190:206,shevaName(k,h))}).join('')+Object.entries(h.tags||{}).sort((a,b)=>SHP[a[0]][0]-SHP[b[0]][0]).map(([k,t])=>{const[x,,,,,y]=SHP[k];const hw=t.length*7.6+20;return tagW(Math.max(hw,Math.min(SVW-hw,x)),(y?y-120:742)-(n++%2?46:0),t,26)}).join('')};
/* looking along the table. The place I'm looking at is kept while the picture is drawn again */
let shevaX=1370;
function shevaPan(z){const sv=$('#shul svg'),fit=shulFit;let x0=null,l0=0,mv=0,s=1;
 const half=()=>innerWidth/2/s,keep=x=>Math.max(Math.min(half(),1370),Math.min(Math.max(SVW-half(),1370),x)),
  go=(x,still)=>{shevaX=x;const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;
   /* z: where I look across and down, how much height I see, the highest I look when a page of words is up ('f' keeps the front tables in sight), and the least width I see on a phone.
      never so small that a person is less than 44 pixels wide to tap */
   const hh=Math.min(Math.max(z[2],vw<vh&&z[4]?(b-t)*z[4]/vw:0),(b-t)/.42),q=Math.max(innerWidth/SVW,(b-t)/hh);Z=[x,Math.max(Math.min(z[1],SVH-(vh-(t+b)/2)/q),z[3]==='f'?Math.min(1060,Math.max(930,1395-(b-t)/2/q)):Math.min(z[1],z[3]||930)),hh];
   /* on a wide screen whoever says a bracha stands beside the page, and not behind it */
   if(vw>vh&&$('#panel .sv7')){const k=vh/1000;Z=[1060+vw*.34/k,1210-(vh-t-b)/2/k,(b-t)/k]}fit();s=sv.getBoundingClientRect().width?parseFloat(sv.style.width)/SVW:1;const k=keep(x);if(k!==x&&!$('#panel .sv7')){shevaX=k;Z[0]=k;fit()}if(still)sv.style.transition='none';
   $$('#shul .svl').forEach((e,i)=>{e.style.top=b-56+'px';e.style.display=(i?shevaX<SVW-half()-4:shevaX>half()+4)?'':'none'})};
 $('#shul').insertAdjacentHTML('beforeend',['left','right'].map((d,i)=>`<button class="svl" style="${d}:8px" aria-label="Look further ${d}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${i?'M9 5l7 7-7 7':'M15 5l-7 7 7 7'}" fill="none" stroke="#2a1c22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join(''));
 $$('#shul .svl').forEach((e,i)=>e.onclick=q=>{q.stopPropagation();go(shevaX+(i?1:-1)*half()*1.4)});
 shulFit=()=>go(shevaX);shulFit();
 sv.onpointerdown=e=>{x0=e.clientX;l0=shevaX;mv=0};sv.onpointerup=sv.onpointercancel=sv.onpointerleave=()=>{x0=null};
 sv.onpointermove=e=>{if(x0==null)return;const d=e.clientX-x0;if(Math.abs(d)>8)mv=1;if(mv)go(l0-d/s,1)};
 sv.addEventListener('click',e=>{if(mv){e.stopPropagation();mv=0}},true)}
const shevaLook=x=>{shevaX=x;if(shulFit)shulFit()};
function shevaHall(h={},x,z){if(x!=null)shevaX=x;easel(SVW,SVH,1370,shevaPic(h));shevaPan(z||[0,1040,820,(h.tap||[]).some(k=>k[0]==='f')?'f':0])}
document.head.insertAdjacentHTML('beforeend','<style>body:has(#panel h2,#panel .lines,#panel .page,#panel .mlh,#panel .tow) .svl{display:none!important}.svl{position:absolute;z-index:2;width:48px;height:48px;border-radius:50%;background:#fff6e2e8;border:2px solid #3a2417;display:flex;align-items:center;justify-content:center;padding:0}.sv7 .he{font-size:22px;line-height:1.45;margin:2px 0}.sv7 p:not(.he){margin:2px 0}@media(max-height:620px){.page.sv7{padding:7px 12px!important}.sv7 .he{font-size:19px;line-height:1.3}.sv7 p:not(.he){font-size:14px;line-height:1.25}}</style>');

/* I go from person to person, in any order, and go back to my seat when I like. say: {key:[what they say, what is under it, my button]}
   Where I answer, the button has my words. Where I only listen, what they said stays up until I tap the next person */
async function shevaRound(gone,h,say,c='I get up between the courses, and go round the tables.',s='I tap somebody to talk to them. I drag to see who else is here.'){const done=[];let said='';h.tags={};
 while(said||done.length<Object.keys(say).length){h.tap=Object.keys(say).filter(k=>!done.includes(k));h.tags=said?{[said]:shevaName(said,h)}:{};shevaHall(h);const q=await pickOne(c,s,[['seat','Back to my seat']]);if(gone())return;if(q==='seat')break;if(!say[q])continue;
  done.push(q);const[t,u]=say[q],b=say[q][2]||(vh<640&&(t+(u||'')).length>90?'Go on':'');/* long words leave no room to tap anybody on the smallest phone */c=`${shevaName(q,h)}: ${t}`;s=u||'';if(!b){said=q;shevaX=SHP[q][0];continue}
  said='';h.tap=[];h.tags={[q]:shevaName(q,h)};shevaHall(h,SHP[q][0]);await okay(c,s,b);if(gone())return;c='Who else?';s=''}
 h.tap=[];h.tags={};shevaHall(h,1370)}

/* I count ten men. People aren't counted by number, so each man gets a word of a pasuk that has ten (Kitzur Shulchan Aruch 15:3; Tehillim 28:9).
   Ten men make the zimun and the sheva brachot: Berakhot 5:5, Mishpacha 5:24 and 5:25. A woman doesn't make up the number, and answers: Berakhot 5:7. A boy before his bar mitzvah: 5:9 */
const TENW=['Hoshia','et','amecha','uvarech','et','nachalatecha','ure’em','venas’em','ad','ha’olam'];
async function shevaTen(gone,h,k,c='We need ten men who have eaten with us. Who is here?'){const got=[];let s='We don’t count people by number. I give each man a word of a pasuk that has ten words.';const all=Object.keys(SHP).filter(z=>!(h.out||[]).includes(z));
 h.tags={};
 while(got.length<10){h.tap=all.filter(z=>!got.includes(z));put('svt',shevaMarks(h));if(!got.length){shevaHall(h)}const q=await pickOne(c,s,[]);if(gone())return;if(!SHP[q]||got.includes(q))continue;const m=SHP[q][3];
  if(m!=='m'){A.no();helped(k);wrongCap();c=m==='c'?'He joins the ten after his bar mitzvah.':'It takes ten men. She answers the zimun with us.';s=m==='c'?'Peninei Halacha, Berakhot 5:9':'Peninei Halacha, Berakhot 5:7';continue}
  h.tags[q]=TENW[got.length];got.push(q);A.tone(392+got.length*36,.5,.06,0,'triangle');c=TENW.slice(0,got.length).join(' ')+(got.length<10?' …':'.');s=got.length<3?'And the next man.':''}
 h.tap=[];put('svt',shevaMarks(h));A.good(3);
 await okay('<span class="he" style="display:block;font-size:20px">הוֹשִׁיעָה אֶת עַמֶּךָ וּבָרֵךְ אֶת נַחֲלָתֶךָ וּרְעֵם וְנַשְּׂאֵם עַד הָעוֹלָם</span>Ten words, and ten men.','Save Your people and bless Your inheritance; look after them and carry them for ever. Tehillim 28:9','Go on');if(gone())return;h.tags={}}

/* The seven brachot in full, in the order they are said at a meal: Siddur Ashkenaz (Koren), "beginning with the second blessing, 'who has created all', and ending with the first blessing, that over the wine".
   What each one is about: Peninei Halacha, Mishpacha 5:3 and 5:24 */
const SHEVA7=(()=>{const B=[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],H='בָּרוּךְ אַתָּה ה׳, ',Ht='Baruch atah Hashem, ',He='Blessed are You, Hashem, ';return[
 ['For the whole world',[[B,['שֶׁהַכֹּל בָּרָא לִכְבוֹדוֹ','shehakol bara lichvodo','who created everything for His glory.']]]],
 ['For making people',[[B,['יוֹצֵר הָאָדָם','yotzer ha’adam','who forms human beings.']]]],
 ['For the man and the woman',[[B,['אֲשֶׁר יָצַר אֶת הָאָדָם בְּצַלְמוֹ','asher yatzar et ha’adam betzalmo','who formed people in His image,']],[['בְּצֶלֶם דְּמוּת תַּבְנִיתוֹ','betzelem demut tavnito','in the image and likeness of His form,'],['וְהִתְקִין לוֹ מִמֶּנּוּ בִּנְיַן עֲדֵי עַד','vehitkin lo mimenu binyan adei ad','and from him made for him a building for all time.']],[[H+'יוֹצֵר הָאָדָם',Ht+'yotzer ha’adam',He+'who forms human beings.']]]],
 ['For Yerushalayim',[[['שׂוֹשׂ תָּשִׂישׂ וְתָגֵל הָעֲקָרָה','Sos tasis vetagel ha’akarah','May the city that was childless be glad and rejoice'],['בְּקִבּוּץ בָּנֶיהָ לְתוֹכָהּ בְּשִׂמְחָה','bekibutz baneha letochah besimchah','when her children are gathered into her with joy.']],[[H+'מְשַׂמֵּחַ צִיּוֹן בְּבָנֶיהָ',Ht+'mesame’ach Tzion bevaneha',He+'who makes Tzion happy with her children.']]]],
 ['For the two of us',[[['שַׂמֵּחַ תְּשַׂמַּח רֵעִים הָאֲהוּבִים','Same’ach tesamach re’im ha’ahuvim','Make these loving friends happy,'],['כְּשַׂמֵּחֲךָ יְצִירְךָ בְּגַן עֵדֶן מִקֶּדֶם','kesamechacha yetzircha beGan Eden mikedem','as You made the ones You formed happy, long ago in Gan Eden.']],[[H+'מְשַׂמֵּחַ חָתָן וְכַלָּה',Ht+'mesame’ach chatan vechalah',He+'who makes the groom and the bride happy.']]]],
 ['For joy in our home, and in Yerushalayim',[[B,['אֲשֶׁר בָּרָא שָׂשׂוֹן וְשִׂמְחָה, חָתָן וְכַלָּה','asher bara sason vesimchah, chatan vechalah','who created joy and gladness, groom and bride,']],[['גִּילָה, רִנָּה, דִּיצָה וְחֶדְוָה','gilah, rinah, ditzah vechedvah','delight, song, cheer and happiness,'],['אַהֲבָה וְאַחֲוָה וְשָׁלוֹם וְרֵעוּת','ahavah ve’achavah veshalom vere’ut','love and closeness, peace and friendship.']],[['מְהֵרָה ה׳ אֱלֹהֵינוּ יִשָּׁמַע','Meherah, Hashem Eloheinu, yishama','Soon, Hashem our God, may there be heard'],['בְּעָרֵי יְהוּדָה וּבְחוּצוֹת יְרוּשָׁלַיִם','be’arei Yehudah uvechutzot Yerushalayim','in the towns of Yehudah and the streets of Yerushalayim']],[['קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה','kol sason vekol simchah, kol chatan vekol kalah','the sound of joy and of gladness, the voice of a groom and of a bride,']],[['קוֹל מִצְהֲלוֹת חֲתָנִים מֵחֻפָּתָם','kol mitzhalot chatanim mechupatam','grooms singing under their chuppah'],['וּנְעָרִים מִמִּשְׁתֵּה נְגִינָתָם','une’arim mimishteh neginatam','and young people at their feasts of song.']],[[H+'מְשַׂמֵּחַ הֶחָתָן עִם הַכַּלָּה',Ht+'mesame’ach hechatan im hakalah',He+'who makes the groom happy with the bride.']]]],
 ['For the wine',[[B,['בּוֹרֵא פְּרִי הַגָּפֶן','borei peri hagafen','who creates the fruit of the vine.']]]]]})();
/* one of the seven, a page at a time, said by whoever has come forward. I answer Amen at the end */
const shevaSay=(who,i)=>kept(()=>new Promise(f=>{const[t,P7]=SHEVA7[i],pg=vh<700?P7.flat().map(q=>[q]):P7;let n=0;cap('');/* on a small phone one line at a time, so that whoever says it stays in sight */const draw=()=>{const last=n===pg.length-1;panel(`<div class="page wdp sv7"><small>${who} · ${i+1} of 7${n?'':' · '+t}</small>${pg[n].map(([a,b,c])=>`<p class="he">${a}</p><p class="tl">${b}</p><p class="tr">${c}</p>`).join('')}</div><button class="btn" ${last?'data-am':'data-nx'}>${last?'Amen':'Go on'}</button>`,0);document.body.className='pan sh';shulFit();
 on('[data-nx]',()=>{A.tone(330+n*30,.6,.05,0,'triangle');n++;draw()});on('[data-am]',()=>{A.tone([392,440,494,523,587,659,784][i],.6,.1);$('#panel').innerHTML='';f('ok')})};draw()}));

/* Two cups, one from bentshing and one from the sheva brachot. Sam, 1 January 2027: "Yes, mix them", "At the meal". So after Hagafen, and before anyone drinks, I pour from one into the other and back.
   Only at the meals: under the chuppah there are no two cups at once */
async function shevaMix(gone,h={}){const X={ben:290,shv:610},Y=560,NM={ben:['The cup of','bentshing'],shv:['The cup of the','sheva brachot']},L={ben:.9,shv:.9};let first='',air=null;
 const cup=(x,y,l,t=0)=>`<g data-near transform="translate(${x} ${y}) rotate(${t})"><svg x="-150" y="-262" width="300" height="300" viewBox="0 0 200 200" overflow="visible"><defs><clipPath id="svc${x}"><path d="M40 0H160V22L156 32L140 148Q138 165 102 166Q66 165 64 148L44 32L40 22Z"/></clipPath><clipPath id="svr${x}"><ellipse cx="100" cy="21" rx="52" ry="15"/></clipPath></defs><g clip-path="url(#svc${x})">${pic('sh_kcup',0,0,200,200)}</g>${l>.02&&Math.abs(t)<30?`<g clip-path="url(#svr${x})"><ellipse cx="100" cy="${24+(1-l)*26}" rx="${52-(1-l)*6}" ry="15" fill="#6d1b33"/><path d="M64 ${22+(1-l)*26}q20 -8 44 -8" stroke="#b0566c" stroke-width="3" fill="none" stroke-linecap="round"/></g>`:''}</svg></g>`,
  dish=x=>`<ellipse cx="${x}" cy="${Y+8}" rx="138" ry="34" fill="#3a2010" opacity=".22"/><ellipse cx="${x}" cy="${Y-4}" rx="132" ry="32" fill="#dfe1e0" stroke="#3a2417" stroke-width="5"/><ellipse cx="${x}" cy="${Y-8}" rx="92" ry="20" fill="#c3c7c8" stroke="#8b8f90" stroke-width="3"/>`,
  lab=(x,t)=>t.map((q,i)=>`<text x="${x}" y="${Y+78+i*34}" text-anchor="middle" font-size="29" font-weight="600" fill="#3a2417">${q}</text>`).join(''),
  cloth=()=>`<g data-near transform="translate(-1468 -1255) scale(1.4)">${shevaPic({...h,up:'',kcup:0,tap:[],tags:{}})}</g><rect x="-2700" y="250" width="6300" height="3000" fill="#f3e3c8"/><path d="M-2700 250H3600" stroke="#3a2417" stroke-width="5"/>${[-3,-2,-1,0,1,2,3,4].map(i=>`<path d="M${i*420-60} 262Q${i*420+30} 560 ${i*420-120} 1500" stroke="#e2cca6" stroke-width="10" fill="none"/>`).join('')}${[[95,330],[805,330]].map(([x,y])=>`<ellipse cx="${x}" cy="${y+6}" rx="120" ry="27" fill="#3a2010" opacity=".18"/><ellipse cx="${x}" cy="${y}" rx="120" ry="26" fill="#fffaf0" stroke="#3a2417" stroke-width="4"/><ellipse cx="${x}" cy="${y-2}" rx="80" ry="15" fill="none" stroke="#cdbb97" stroke-width="3"/>`).join('')}`,
  /* while it pours: the cup that is tipped, over the one that stands */
  pour=()=>{if(!air)return'';const[a,b]=air,m=a==='ben'?1:-1,rim=X[b]-m*16;return`<path d="M${rim-m*9} ${Y-306}Q${rim+m*7} ${Y-296} ${rim+m*7} ${Y-222}" stroke="#6d1b33" stroke-width="13" fill="none" stroke-linecap="round"/>`+cup(rim-m*243,Y-324,0,m*75)},
  back=()=>cloth()+dish(X.ben)+dish(X.shv)+lab(X.ben,NM.ben)+lab(X.shv,NM.shv)+(air?cup(X[air[1]],Y,L[air[1]]):'')+pour(),
  rect=k=>[X[k]-130,Y-300,260,330];
 await byHand({W:900,H:900,box:[130,70,640,600],bg:'#5b3a22',back,things:()=>air?[]:['ben','shv'].map(k=>{const[x,y,w,h]=rect(k);return{k,x,y,w,h,art:cup(X[k],Y,L[k]),name:NM[k].join(' '),dot:k===first?0:1}}),
  places:k=>({[k==='ben'?'shv':'ben']:[...rect(k==='ben'?'shv':'ben'),'The other cup']}),
  drop:(k,p,ui)=>{if(k===first){ui.say('I’ve poured from that one. Now from the other cup, back into this one.','',1);return false}
   ui.busy=1;const last=!!first;first=k;air=[k,p];A.water();(async()=>{await ui.wait(1500);if(gone())return;L[k]=last?.9:.45;L[p]=last?.9:1;air=null;ui.draw();if(!last){ui.busy=0;ui.say('And now back again.');return}ui.say('Now there’s wine from both in each cup.');await ui.wait(1700);if(!gone())ui.done('mixed')})();return true},
  say:'Before anyone drinks, I mix the wine of the two cups.',sub:'I pour from one into the other, and then back.'})}
