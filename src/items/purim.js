/* ===== PURIM: the four mitzvot, from nightfall to the afternoon =====
   From Sam's book 5.6. The verses are Esther 2:17, 3:5, 3:6, 7:6 and 8:16 (Sefaria, Tanach with Nikkud).
   The reading is Rabbi Hillel Ḥayyim Lavery-Yisraëli's (audio/README.md): keep his credit on the first line.
   Al Hanissim is from Sefaria, Daat Siddur Ashkenaz.
   The meal is played with the parts of the shared meal (meal.js): the cup and the water, Netilat Yadayim, the towel, Hamotzi, and the four brachot
   of bentshing with Al Hanissim in the second. Peninei Halacha, Berakhot 2:11, 2:13, 3:2, 3:6 and 4:7.
   After the fast: the biscuit is Mezonot and comes before the apple's Ha'etz (9:8); afterwards Al Hamichyah and Borei Nefashot (10:2, 10:4) */
SAY.hanis={n:'Al Hanissim, for Purim',he:'על הניסים',en:'In bentshing',part:'These are the first lines of the part for Purim.',ph:[['בִּימֵי מָרְדְּכַי וְאֶסְתֵּר בְּשׁוּשַׁן הַבִּירָה','Bimei Mordechai ve’Ester beShushan habirah','In the days of Mordechai and Esther, in Shushan the capital,'],['כְּשֶׁעָמַד עֲלֵיהֶם הָמָן הָרָשָׁע','keshe’amad aleihem Haman harasha','when the wicked Haman rose up against them …'],['וְאַתָּה בְּרַחֲמֶיךָ הָרַבִּים, הֵפַרְתָּ אֶת עֲצָתוֹ','ve’atah berachamecha harabim, hefarta et atzato','And You, in Your great mercy, upset his plan.']]};
/* he: the words the reader says. A word marked * is Haman's name */
const MEG={crown:['וַיָּשֶׂם כֶּתֶר מַלְכוּת בְּרֹאשָׁהּ וַיַּמְלִיכֶהָ תַּחַת וַשְׁתִּי','The king put the royal crown on Esther’s head, and made her queen instead of Vashti.'],
 angry:['וַיַּרְא *הָמָן כִּי אֵין מָרְדֳּכַי כֹּרֵעַ וּמִשְׁתַּחֲוֶה לוֹ וַיִּמָּלֵא *הָמָן חֵמָה','Haman saw that Mordechai would not bow down to him, and he was filled with anger.'],
 plan:['וַיְבַקֵּשׁ *הָמָן לְהַשְׁמִיד אֶת כָּל הַיְּהוּדִים','Haman wanted to destroy all the Jews.'],
 esther:['וַתֹּאמֶר אֶסְתֵּר אִישׁ צַר וְאוֹיֵב *הָמָן הָרָע הַזֶּה','Esther said, “An enemy who hates us: this wicked Haman!”'],
 light:['לַיְּהוּדִים הָיְתָה אוֹרָה וְשִׂמְחָה וְשָׂשֹׂן וִיקָר','The Jews had light and gladness, joy and honour.']};
const shulView=(night)=>{easel(1024,1536,512,shulInner(S.who,F().out||'')+(night?'<rect x="-50" y="-50" width="1124" height="1636" fill="#0c1545" opacity=".36"/>':''));$$('#shul .bk').forEach(e=>e.setAttribute('class','bk po-sit'));shulFit=shulNear;shulFit()};
/* one line of the Megillah. The reader stops at Haman's name until I've made my noise, and then goes on */
/* a real reading: each line is cut after Haman's name, and each piece is a clip of its own (meg_plan_0, meg_plan_1). Without clips there are soft notes */
const megParts=k=>{const o=[[]];MEG[k][0].split(' ').forEach((q,i,w)=>{o[o.length-1].push(q);if(q[0]==='*'&&i<w.length-1)o.push([])});return o};
function megLine(k,gone){return new Promise(done=>{const w=MEG[k][0].split(' '),pt=megParts(k);let pn=0,left=0,pace=0,i=-1,at=0,shakes=false,tm;
 panel(`<p class="he meg">${w.map(q=>`<span>${q.replace('*','')}</span>`).join(' ')}</p><p class="soft" style="text-align:center;margin:4px 0 0">${MEG[k][1]}</p>${k==='crown'&&VOX.v_meg_crown_0?'<p class="soft crd">Read by Rabbi Hillel Ḥayyim Lavery-Yisraëli, 2010. Shortened. <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></p>':''}<button class="grg" aria-label="${S.pu&&S.pu.pasta?'Shake the pasta':'Shake the gragger'}">${S.pu&&S.pu.pasta?PASTA:`<img src="${IMG.o_gragger}" alt="">`}</button><div class="mgf">${FILES[`v_meg_${k}_0`]&&!A.mute?'':'<button class="slw" data-sl></button>'}</div>`,0);document.body.className='pan sh';shulFit();
 const sp=$$('#panel .meg span'),b=$('#panel .grg'),step=async()=>{if(gone()||!b.isConnected)return;if(!left&&i<w.length-1){left=pt[pn].length;pace=0;const c=FILES[`v_meg_${k}_${pn}`]?await voice(`meg_${k}_${pn}`):null;if(c)pace=c*1000/pt[pn].join('').length;pn++;if(gone()||!b.isConnected)return}i++;left--;if(i>=w.length){b.style.display='none';$('#panel .mgf').innerHTML='<button class="btn" data-n>Go on</button>';return on('[data-n]',()=>{$('#panel').innerHTML='';done()})}
  sp[i].className='on';if(!pace)A.tone([262,294,330,294][i%4],.4,.05,0,'triangle');if(w[i][0]==='*'){at=1;sp[i].className='on hm';b.classList.add('now');tm=setTimeout(()=>{if(at&&b.isConnected&&!gone())cap('That’s Haman’s name! Now I make a noise.')},2600)}else tm=setTimeout(step,pace?pace*w[i].length:LS.get('slow',0)?1150:560)};
 const sl=$('#panel [data-sl]'),lab=()=>sl.textContent=LS.get('slow',0)?'Read at the usual pace':'Read more slowly';if(sl){lab();sl.onclick=()=>{LS.set('slow',LS.get('slow',0)?0:1);A.tick();lab()}}
 b.onclick=()=>{if(shakes)return;if(!at){A.no();return cap('Not yet. We all want to hear every word.','I make a noise only at Haman’s name.')}
  shakes=true;at=0;clearTimeout(tm);b.classList.remove('now');b.classList.add('sh');shakeIt(S.pu&&S.pu.pasta);tm=setTimeout(()=>{if(!b.isConnected)return;b.classList.remove('sh');shakes=false;cap('And quiet again.');tm=setTimeout(step,500)},1050)};
 tm=setTimeout(step,900)})}
const noaPic=(n,crown)=>{const[w,h]=META['noa'+n],W=600*w/h,x={1:385,2:345,3:420}[n],cx={1:x+W*.6,3:x+W*.47}[n];return pic('noa'+n,x,640,W,600)+(crown?`<g transform="translate(${cx} 652) rotate(4)">${CROWN}</g>`:'')};
const CROWN='<path d="M-36 8L-42 -34L-20 -14L0 -44L20 -14L42 -34L36 8Q0 16 -36 8z" fill="#e9bf55" stroke="#4a2c14" stroke-width="4" stroke-linejoin="round"/><circle cy="-6" r="6" fill="#b8455a" stroke="#4a2c14" stroke-width="2.5"/><circle cx="-22" cy="-4" r="4" fill="#5b86b5" stroke="#4a2c14" stroke-width="2"/><circle cx="22" cy="-4" r="4" fill="#5b86b5" stroke="#4a2c14" stroke-width="2"/>';
/* the parcel: at least two kinds of food, ready to eat */
const HAMAN='<svg viewBox="0 0 100 90"><path d="M50 8Q60 8 90 66Q92 82 78 82H22Q8 82 10 66Q40 8 50 8z" fill="#dca457" stroke="#5a3416" stroke-width="4" stroke-linejoin="round"/><path d="M50 34L68 66H32z" fill="#4c2036" stroke="#5a3416" stroke-width="3" stroke-linejoin="round"/><path d="M50 14L50 34M84 74L68 66M16 74L32 66" stroke="#a8702e" stroke-width="3"/></svg>',SPUD='<svg viewBox="0 0 100 90"><g stroke="#4c301a" stroke-width="4"><path d="M10 52q2 -28 30 -26q26 4 24 26q-4 24 -28 22q-26 0 -26 -22z" fill="#c39a63"/><path d="M46 60q4 -24 26 -20q22 6 18 26q-6 18 -24 16q-20 -2 -20 -22z" fill="#b1844d"/></g><path d="M24 44l4 3M44 38l4 2M34 62l4 -2M66 54l4 3M78 66l3 -3" stroke="#6b4526" stroke-width="3" stroke-linecap="round"/></svg>';
function parcel(){const IT=[['ham','Hamantaschen',HAMAN],['apple','An apple',`<img src="${IMG.ap0}" alt="">`],['yo','Yoghurt',`<img src="${IMG.yo0}" alt="">`],['spud','Raw potatoes',SPUD],['toast','Toast',`<img src="${IMG.o_toast}" alt="">`],['scarf','A scarf',`<img src="${IMG.o_scarf}" alt="">`]],in1=new Set();
 return new Promise(f=>{const draw=()=>{panel(`<h2>A parcel for Noa</h2><div class="prc">${IT.map(q=>`<button data-k="${q[0]}" class="${in1.has(q[0])?'in':''}" aria-pressed="${in1.has(q[0])}">${q[2]}<span>${q[1]}</span></button>`).join('')}</div><button class="btn" data-go>Close the parcel</button>`,0);document.body.className='pan sh';
  on('[data-k]',b=>{const k=b.dataset.k;A.tick();in1.has(k)?in1.delete(k):in1.add(k);draw();$(`#panel [data-k=${k}]`).focus({preventScroll:true})});
  on('[data-go]',()=>{const why=in1.has('spud')?'Noa would have to cook the potatoes. I send food that’s ready to eat.':in1.has('scarf')?'I could give Noa the scarf another time. Today I send food she can eat straight away.':in1.size<2?'I need at least two kinds of food.':'';if(why){A.no();return cap(why)}A.good(3);$('#panel').innerHTML='';f([...in1].map(k=>IT.find(q=>q[0]===k)[1].toLowerCase()))})};draw()})}

const PU_DAWN=337,  /* when the fast begins: 05:37 on the Fast of Esther in Cape Town, from the Cape Beth Din's list of fast days and times for 2027 (Sam: "Work it out based on each fast") */
 PU_USUAL=360;     /* where my alarm stands on a weekday: after daybreak */
YEAR.purim={n:'Purim',s:'The four mitzvot',b:'Shulchan Aruch',src:'Orach Chaim 687 to 695',c:'#2c4a7c',p:[
  {h:'The Megillah',t:['I hear Megillat Esther read from a kosher scroll, at night and again by day.','I need to hear every word. Men and women are equally obligated.']},
  {h:'Two kinds of giving',t:['I send at least two kinds of ready-to-eat food to at least one friend.','I give at least one gift to each of at least two poor people, enough for a meal.']},
  {h:'The meal',t:['We eat a festive meal with bread, meat and wine. It usually starts in the afternoon.','The giving and the meal are on Purim day, not at night.']}],go:purim};
function purim(){const my=++run,gone=()=>my!==run;(async()=>{let q;const read=async ks=>{for(const k of ks){await megLine(k,gone);if(gone())return}};
 /* the night before the Fast of Esther, and the early morning (fast-alarm.js). The bedroom is lit for it, and then the evening light comes back */
 {const L=S.L,Ls=S.Ls,no=NO;S.L=S.Ls=1;NO=0;await fastNight({gone,key:'purim',name:'the Fast of Esther',from:PU_DAWN,usual:PU_USUAL});if(gone())return;
  await fastNext(gone,1020,()=>{S.L=L;S.Ls=Ls;NO=no;homeScene()});if(gone())return}
 /* the night */
 S.tv=0;const P=await beforePurim(gone);if(gone())return;
 S.t=1165;shulView(1);await okay('It’s Purim night. Everyone has come to hear the Megillah.','Tonight they’ll read the whole Megillah. I’ll follow a few lines here.','Sit down and listen');if(gone())return;
 await okay('The reader says three brachot for all of us: for the Megillah, for the miracles, and for reaching this day.','','Amen');if(gone())return;A.good(2);
 await okay(P.book==='mine'?`${S.who==='w'?'A woman':'A man'} slips in beside me without a book.`:'',P.book==='mine'?'I hold my Megillah between us.':'','Find the first page');if(gone())return;
 cap(`I follow along, with my ${P.pasta?'box of pasta':'gragger'} ready.`);await read(['crown','angry','plan']);if(gone())return;if(S.tv)cap('This is where she tells the king, as in the puppet show.');await read(['esther','light']);if(gone())return;
 await until('purim','That was the whole story. Have I finished with the Megillah?','',[['y','Yes, I’ve heard it'],['n','No, I’ll hear it again by day']],'n',{y:'Not yet. I hear it at night, and again by day.'});if(gone())return;
 if(P.snack){/* on the steps of the shul, from my bag. Stand-ins for the steps at night: the painting of the shul by day, darkened */
  const step=l=>{easel(1200,800,600,pic('out',0,0,1200,800)+'<rect x="-900" y="-900" width="3000" height="2600" fill="#0c1545" opacity=".42" pointer-events="none"/>'+[['rusk','ru0',548,'My biscuits'],['apple','ap0',652,'My apple']].filter(t=>l.includes(t[0])).map(([id,n,x,nm])=>`<g class="tp" data-g="${id}" tabindex="0" role="button" aria-label="${nm}"><ellipse cx="${x}" cy="612" rx="40" ry="7" fill="#1a1208" opacity=".4"/>${pic(n,x-46,552,92,92*META[n][1]/META[n][0])}<rect x="${x-50}" y="540" width="100" height="84" fill="transparent"/></g>`).join(''));Z=[600,560,330];shulFit()};
  S.t=1200;await nosh(gone,{k:'purim',c:'It’s dark, and I’ve heard the Megillah. The fast is over.',things:[['rusk','mezonot'],['apple','haetz']],draw:step});if(gone())return}
 /* the day */
 $('#fade').style.opacity=1;await wait(700);if(gone())return;S.t=510;shulView();$('#fade').style.opacity=0;cap('Purim morning. We read it all again, after Shacharit.');await read(['plan','light']);if(gone())return;
 const left={food:'Send food to a friend',poor:'Give to people who are poor'};let c='I’ve heard the Megillah twice. What next?',sent='';S.t=600;
 while(Object.keys(left).length){easel(1200,800,560,roomPic('living',''));q=await pickOne(c,'',[...Object.entries(left),['meal','Sit down to the meal']]);if(gone())return;
  if(q==='meal'){c='The meal is this afternoon. I’ll do my giving first.';continue}delete left[q];
  if(q==='food'){cap('What shall I put in it?');const p=await parcel();if(gone())return;sent=p.length>1?p.slice(0,-1).join(', ')+' and '+p[p.length-1]:p[0];
   view('noadoor',450,`<g id="noa">${noaPic(1,1)}</g>`);lookAt(450,860,1000);await okay('Noa: “Happy Purim!”','','Happy Purim! This is for you');if(gone())return;put('noa',noaPic(3,1));A.good(5);
   await okay(S.who==='m'?'Noa: “For me? Thank you! Leah and Josh are coming for the meal this afternoon. Will you come too?”':'Noa: “For me? Thank you! Will you come to us for the meal this afternoon?”','','I’d love to');if(gone())return;c='Mishloach manot is done. What next?'}
  else{q=await until('purim','I give through the shul, and it reaches people today. How shall I give?','',shuffle([['one','One big gift, to one person'],['two','A gift for each of two people'],['wk','A gift next week']]),'two',{one:'Today I give to at least two people.',wk:'I give on Purim itself, so that they can celebrate today too.'});if(gone())return;
   await okay('Each gift is enough for a meal. I send it from my phone.','','Send both gifts');if(gone())return;A.tone(880,.12,.08);A.tone(1175,.16,.07,.12);c=P.pasta?'My box of pasta goes in the food collection too. What next?':'The shul has my gifts for two people. What next?'}}
 /* the meal */
 $('#fade').style.opacity=1;await wait(700);if(gone())return;S.t=930;view('noadoor',450,`<g id="noa">${noaPic(1,1)}</g>`);lookAt(450,860,1000);$('#fade').style.opacity=0;await okay(S.who==='m'?'Noa: “Come in! We’ve saved you a place, next to Josh.”':'Noa: “Come in! We’ve saved you a place.”','It’s half past three, and still Purim day.'+(S.who==='m'?' Leah: “Happy Purim, Daniel!”':''),'Go in to the table');if(gone())return;view('purt',450,'');lookAt(450,760,1000);
 /* the cup stands by my place. I wash, say Hamotzi over the challah, and then take what I like */
 {const lay=(cup,x='')=>{view('purt',450,(cup?`<g class="tp" data-g="cup" tabindex="0" role="button" aria-label="The washing cup"><ellipse cx="672" cy="1029" rx="42" ry="8" fill="#3a2010" opacity=".3"/>${pic('o_natla',624,950,96,84.4)}<rect x="618" y="942" width="108" height="100" fill="transparent"/></g>`:'')+TP('chal',311,840,260,120,'The challah')+x);lookAt(450,860,760)},dish=Object.entries(DISH).filter(([k])=>k!=='chal').map(([k,d])=>TP(k,d[2]-d[4],d[3]-d[4]*.62,d[4]*2,d[4]*1.24,d[0])).join('');
  lay(1,dish);await tapFor('purim','Everyone is at the table.','',['cup'],{chal:'I wash my hands before Hamotzi.',x:'The bread comes first, and before it I wash my hands.'});if(gone())return;
  await mealWash(1,'purim');if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
  lay(0,dish);await tapFor('purim','I hold the challah in both hands.','',['chal'],{x:'First the bread.'});if(gone())return;cap('');await sayIt('hamotzi');if(gone())return;for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8)}
 await feast(gone);if(gone())return;
 await until('purim','We’ve eaten and sung. What do we add in bentshing today?','',[['h','Hallel'],['a','Al Hanissim'],['x','Nothing extra']],'a',{h:'We don’t say Hallel on Purim. Reading the Megillah is our Hallel.',x:'On Purim we thank Hashem for the miracle.'});if(gone())return;
 /* the shared bentshing, with Purim's own lines after the opening of Al Hanissim. The Purim lines should move into meal.js */
 {const base=MADD.hanis[1];MADD.hanis[1]=[...base,...SAY.hanis.ph];cap('');const p=mealBentsh(['hanis'],{day:['pur']});MADD.hanis[1]=base;await p;if(gone())return}
 yearEnd('Purim',['I heard the Megillah at night and by day.',`I sent Noa ${sent}.`,`I gave to two people, and ate the Purim meal with friends${ATE.length?'. I had '+(ATE.length>1?ATE.slice(0,-1).join(', ')+' and '+ATE[ATE.length-1]:ATE[0]):''}.`],'Purim again',purim)})()}

/* I choose what I eat. The dishes are the ones in the painting, and what I take goes onto my plate */
let ATE=[];
const DISH={chick:['The roast chicken','chicken',460,790,150,''],beet:['The beetroot','beetroot',248,838,76,''],salad:['The green salad','salad',347,722,80,''],carrot:['The carrots','carrots',635,730,76,''],chal:['More challah','more challah',441,900,130,'']};
async function feast(gone){ATE=[];const id=k=>`<clipPath id="pc_${k}"><ellipse rx="${DISH[k][4]*.92}" ry="${DISH[k][4]*.5}"/></clipPath>`,
 plate=()=>`<svg viewBox="0 0 320 124" class="plt" role="img" aria-label="${ATE.length?'My plate: '+ATE.join(', '):'My plate is empty'}"><ellipse cx="160" cy="66" rx="152" ry="52" fill="#fffaf0" stroke="#5a3a24" stroke-width="3"/><ellipse cx="160" cy="63" rx="116" ry="37" fill="#f3e9d6" stroke="#cdb48f" stroke-width="2"/>${got.map((k,i)=>{const d=DISH[k],n=got.length,x=160+(i-(n-1)/2)*(n>3?46:60),s=(n>3?36:44)/d[4];return `<g transform="translate(${x} ${60+(i%2)*9}) scale(${s})"><defs>${id(k)}</defs><g clip-path="url(#pc_${k})"><image href="${IMG.purt}" x="${-d[2]}" y="${-d[3]}" width="900" height="1350"/></g></g>`}).join('')}</svg>`;
 let c='Hamotzi covers everything I eat with the bread.',s='';const got=[];
 for(;;){view('purt',450,Object.entries(DISH).filter(([k])=>!got.includes(k)).map(([k,d])=>TP(k,d[2]-d[4],d[3]-d[4]*.62,d[4]*2,d[4]*1.24,d[0])).join('')+(got.includes('ham')?'':TP('ham',352,952,164,116,'The hamantaschen')));document.body.className='pan sh';
  const p=pickOne(c,s,got.length?[['x',got.length>2?'I’ve had plenty':'That’s enough for me',1]]:[]);$('#panel').insertAdjacentHTML('afterbegin',plate());lookAt(450,860,760);const q=await p;if(gone()||q==='x')return;s='';
  if(q==='ham'){A.tick();got.ham=1;c='I’ll take two hamantaschen home with me.';s='Noa wraps them in a napkin.';continue}
  got.push(q);ATE.push(DISH[q][1]);for(let i=0;i<2;i++)A.noise(1500,.1,.12,i*.18,.8);A.good(got.length);c=got.length<5?'What else?':'';s=''}}
