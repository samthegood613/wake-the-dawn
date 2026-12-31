/* ===== A NEW MONTH: the month is announced, Rosh Chodesh, and Kiddush Levanah =====
   Sam's rule: "when you can do, do. When you can't, show. When you can't, tell", with choices that have consequences.
   Built in wireframe: the rooms, the shul and the people we have stand in, and the calendar, the table, the night and the moon are drawn here.
   Halachah: Peninei Halakha, Zemanim (book 5), chapter 1, each section read on ph.yhb.org.il/en and noted beside its rule as 1:N.
   The order the tefillin come off is the game's own (tefOff in tefillin.js). The Hebrew is from Sefaria (Siddur Ashkenaz; Psalms 118:1-4).
   The translations are ours. Left open for Sam: whether women say Hallel, Musaf and Kiddush Levanah (the chapter doesn't say) */
YEAR.rc={n:'A new month',s:'Rosh Chodesh and the moon',b:'Peninei Halacha',src:'Zemanim 1',c:'#2b3a6b',own:1,p:[],go:roshChodesh};
MONTHS.splice(1,0,['Every month','',['rc']]);

/* ---- the drawings ---- */
/* the moon, lit on the left as we see it in Cape Town while it grows. full: past the half */
const rc_moonS=(x,y,r,full)=>`<circle cx="${x}" cy="${y}" r="${r*1.7}" fill="#fff3c4" opacity=".12"/><path d="M${x} ${y-r}A${r} ${r} 0 0 0 ${x} ${y+r}A${r*(full?.82:.55)} ${r} 0 0 ${full?0:1} ${x} ${y-r}z" fill="#fff3c4" stroke="#e8d48a" stroke-width="2"/>`;
THUMB.rc=()=>`<svg viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice"><rect width="120" height="100" fill="#1c2752"/>${[[18,20],[34,70],[96,18],[104,64],[78,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}${rc_moonS(62,48,27)}</svg>`;
/* the night outside the shul: its wall, the open door, and the porch roof over the step */
const rc_nightS=()=>`<rect x="-600" y="-900" width="2100" height="2900" fill="#1c2752"/>${[...Array(46)].map((_,i)=>`<circle cx="${(i*197)%1100-100}" cy="${(i*73)%640-60}" r="${2+i%3}" fill="#fff" opacity="${.35+(i%4)*.15}"/>`).join('')}<rect x="-600" y="1080" width="2100" height="900" fill="#4a4a5e"/><path d="M-600 1150h2100M-600 1250h2100" stroke="#35354a" stroke-width="5"/><g stroke="#241c22" stroke-width="5" stroke-linejoin="round"><path d="M-600 560H250V1080H-600z" fill="#8d7a5c"/><path d="M40 1080V820q85 -100 170 0V1080z" fill="#ffd98a"/><path d="M-600 680H400l-18 44H-600z" fill="#8a4a32"/><path d="M366 724V1080" stroke="#6b452a" stroke-width="16"/></g>`;
/* a cloud over the moon */
const rc_cloudS=(x,y,op,c='#8b93ad')=>`<g opacity="${op}" fill="${c}"><ellipse cx="${x}" cy="${y}" rx="120" ry="46"/><ellipse cx="${x-60}" cy="${y-24}" rx="64" ry="40"/><ellipse cx="${x+45}" cy="${y-30}" rx="74" ry="46"/><animateTransform attributeName="transform" type="translate" values="-14 0;14 0;-14 0" dur="6s" repeatCount="indefinite"/></g>`;
/* my supper table. has: what is on it so far */
const rc_tableS=has=>`<rect x="-600" y="-600" width="2100" height="2600" fill="#e9d9bd"/><path d="M-600 500H1500V2000H-600z" fill="#8a5c38"/>${has.cloth?'<path d="M180 520h840l60 330H120z" fill="#fbf7ee" stroke="#8a7a66" stroke-width="4"/>':''}${has.plate?'<ellipse cx="600" cy="690" rx="150" ry="84" fill="#fff" stroke="#3a5a86" stroke-width="8"/><ellipse cx="555" cy="680" rx="55" ry="34" fill="#d9a441"/><ellipse cx="650" cy="700" rx="48" ry="30" fill="#7aa05a"/>':''}${has.treat==='chick'?'<g stroke="#3a2417" stroke-width="4"><ellipse cx="380" cy="640" rx="100" ry="54" fill="#c97f36"/><path d="M440 610l60 -30M330 610l-55 -34" stroke-width="14" stroke="#c97f36"/></g>':has.treat==='fish'?'<g stroke="#3a2417" stroke-width="4" fill="#9fb8c4"><path d="M290 645q90 -70 180 0q-90 70 -180 0z"/><path d="M470 645l50 -34v68z"/><circle cx="325" cy="635" r="6" fill="#222"/></g>':has.treat==='pud'?'<g stroke="#3a2417" stroke-width="4"><path d="M320 660q0 -90 65 -90t65 90z" fill="#7a4526"/><ellipse cx="385" cy="662" rx="96" ry="26" fill="#fff"/><circle cx="385" cy="562" r="14" fill="#b8343c"/></g>':''}${has.bread?'<g stroke="#8a5a2c" stroke-width="4" fill="#d9a058"><ellipse cx="825" cy="650" rx="90" ry="48"/><path d="M780 630l30 40M815 622l30 44M850 624l26 40" fill="none"/></g>':''}${has.flowers?'<g><path d="M600 560v-90M575 560l-24 -70M625 560l26 -72" stroke="#4f7a3a" stroke-width="7"/><path d="M570 540h60l-8 60h-44z" fill="#4b6f8c" stroke="#24384a" stroke-width="4"/><circle cx="600" cy="462" r="22" fill="#c9486a"/><circle cx="548" cy="482" r="20" fill="#e8b23a"/><circle cx="653" cy="480" r="20" fill="#f0f0f0"/></g>':''}`;
/* the arm or head box, with its strap going round */
const rc_boxS=turns=>`<rect x="-600" y="-600" width="2100" height="2600" fill="#d9c39a"/><g stroke="#000" stroke-width="5" stroke-linejoin="round"><path d="M500 640h200v130H500z" fill="#1c1a1e"/><path d="M470 770h260v50H470z" fill="#26232a"/>${[...Array(turns)].map((_,i)=>`<path d="M492 ${750-i*28}h216v20H492z" fill="#111"/>`).join('')}${turns<4?`<path d="M708 ${750-turns*28+10}q110 30 60 ${110+turns*24}t70 170" fill="none" stroke="#111" stroke-width="20" stroke-linecap="round"/>`:''}</g>`;
/* the things on my evening list, drawn on the table */
const rc_jobsS=left=>`<g transform="translate(600 600)" stroke="#3a2417" stroke-width="4"><g transform="translate(-170 0)" opacity="${left==='knit'?.35:1}"><circle r="46" fill="#b8476b"/><path d="M-10 30L44 -72M14 34L68 -50" stroke="#c9a66b" stroke-width="9" stroke-linecap="round"/><path d="M-34 -22q34 26 66 6M-38 6q30 22 70 2" stroke="#e39ab4" fill="none"/></g><g transform="translate(0 0)" opacity="${left==='sew'?.35:1}"><path d="M-50 -40h100l-10 90h-80z" fill="#6f8fb0"/><circle cx="24" cy="-4" r="13" fill="#f3e7c9"/></g><g transform="translate(170 0)"><rect x="-52" y="-52" width="104" height="104" rx="12" fill="#eef0f2"/><circle r="30" fill="#8fc0d8"/></g></g>`;

/* ---- the Hebrew, from Sefaria ---- */
Object.assign(SAY,{
 rcyaaleh:{n:'Ya’aleh veYavo',ph:[['אֱלֹקֵינוּ וֵאלֹקֵי אֲבוֹתֵינוּ, יַעֲלֶה וְיָבֹא וְיַגִּיעַ וְיֵרָאֶה וְיֵרָצֶה וְיִשָּׁמַע','Elokeinu vElokei avoteinu, ya’aleh veyavo veyagia veyera’eh veyeratzeh veyishama','Our God and God of our fathers, may there rise and come, reach, be seen, be accepted and be heard,'],['וְיִפָּקֵד וְיִזָּכֵר זִכְרוֹנֵנוּ וּפִקְדוֹנֵנוּ וְזִכְרוֹן אֲבוֹתֵינוּ','veyipaked veyizacher zichroneinu ufikdoneinu vezichron avoteinu','be counted and remembered, our memory and that of our fathers,'],['וְזִכְרוֹן מָשִׁיחַ בֶּן דָּוִד עַבְדֶּךָ, וְזִכְרוֹן יְרוּשָׁלַיִם עִיר קָדְשֶׁךָ','vezichron mashiach ben David avdecha, vezichron Yerushalayim ir kodshecha','of the Mashiach son of David, and of Jerusalem Your holy city,'],['וְזִכְרוֹן כָּל עַמְּךָ בֵּית יִשְׂרָאֵל לְפָנֶיךָ','vezichron kol amcha beit Yisrael lefanecha','and of all Your people, before You,'],['לִפְלֵיטָה לְטוֹבָה לְחֵן וּלְחֶסֶד וּלְרַחֲמִים לְחַיִּים וּלְשָׁלוֹם','lifleitah letovah, lechen ulechesed ulerachamim, lechayim uleshalom','for rescue and good, grace, kindness and mercy, life and peace,'],['בְּיוֹם רֹאשׁ הַחֹדֶשׁ הַזֶּה','beyom rosh hachodesh hazeh','on this day of the new month.'],['זָכְרֵנוּ ה׳ אֱלֹקֵינוּ בּוֹ לְטוֹבָה, וּפָקְדֵנוּ בוֹ לִבְרָכָה, וְהוֹשִׁיעֵנוּ בוֹ לְחַיִּים','Zochreinu Hashem Elokeinu bo letovah, ufokdeinu vo livrachah, vehoshi’einu vo lechayim','Remember us on it for good, Hashem, keep us in mind for blessing, and save us for life.'],['וּבִדְבַר יְשׁוּעָה וְרַחֲמִים חוּס וְחָנֵּנוּ וְרַחֵם עָלֵינוּ וְהוֹשִׁיעֵנוּ','uvidvar yeshuah verachamim, chus vechonenu, verachem aleinu vehoshi’einu','With salvation and mercy, spare us, be gracious to us and save us.'],['כִּי אֵלֶיךָ עֵינֵינוּ, כִּי אֵל מֶלֶךְ חַנּוּן וְרַחוּם אָתָּה','ki elecha eineinu, ki El melech chanun verachum atah','Our eyes are on You, gracious and merciful King.']]},
 rchallel:{n:'The bracha before Hallel',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],[KID,KIDt,'who made us holy with His mitzvot and commanded us'],['לִקְרֹא אֶת הַהַלֵּל','likro et haHallel','to read the Hallel.']]},
 rcmoon:{n:'The blessing on the moon',ph:[['בָּרוּךְ אַתָּה ה׳ אֱלֹקֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בְּמַאֲמָרוֹ בָּרָא שְׁחָקִים, וּבְרוּחַ פִּיו כָּל צְבָאָם',BAt+', asher bema’amaro bara shechakim, uveru’ach piv kol tzeva’am','Blessed are You, Hashem our God, King of the universe, who made the skies with His word, and all they hold with His breath.'],['חֹק וּזְמַן נָתַן לָהֶם שֶׁלֹּא יְשַׁנּוּ אֶת תַּפְקִידָם, שָׂשִׂים וּשְׂמֵחִים לַעֲשׂוֹת רְצוֹן קוֹנָם','chok uzman natan lahem shelo yeshanu et tafkidam, sasim usmeichim la’asot retzon konam','He gave them a law and a time, not to change their task. They are glad to do their Maker’s will.'],['פּוֹעֵל אֱמֶת שֶׁפְּעֻלָּתוֹ אֱמֶת, וְלַלְּבָנָה אָמַר שֶׁתִּתְחַדֵּשׁ, עֲטֶרֶת תִּפְאֶרֶת לַעֲמוּסֵי בָטֶן','po’el emet shepe’ulato emet, velalevanah amar shetitchadesh, ateret tiferet la’amusei vaten','He works in truth. He told the moon to renew itself, a crown of glory for those He has carried from the womb,'],['שֶׁהֵם עֲתִידִים לְהִתְחַדֵּשׁ כְּמוֹתָהּ, וּלְפָאֵר לְיוֹצְרָם עַל שֵׁם כְּבוֹד מַלְכוּתוֹ','shehem atidim lehitchadesh kemotah, ulefa’er leyotzram al shem kevod malchuto','who will one day be renewed like it, and will praise the One who formed them.'],['בָּרוּךְ אַתָּה ה׳ מְחַדֵּשׁ חֳדָשִׁים','Baruch atah Hashem, mechadesh chodashim','Blessed are You, Hashem, who renews the months.']]}});
PAGES.rcyaaleh=[1,1,1,1,1,1,1,1,1];PAGES.rchallel=[1,1,1];PAGES.rcmoon=[1,1,1,1,1];

function roshChodesh(){const my=++run,gone=()=>my!==run;(async()=>{const o={bread:0,home:0,job:'',treat:'',night:''},W=S.who==='w';let q;
 const clk=()=>$('#clk').textContent=clock(),
  next=async(t,fn)=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await wait(600);if(gone())return;S.t=t;fn();clk();$('#fade').style.opacity=0;await wait(250)},
  /* a picture that keeps a part of itself (w by h, around cx,cy) between the words and the buttons */
  scene1=(Wd,Hd,cx,cy,w,h,inner)=>{easel(Wd,Hd,cx,inner);const base=shulFit;shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;Z=[cx,cy,Math.max(h,(b-t)*w/vw)];base()};Z=[cx,cy,h];shulFit()},
  room=(n,x,cx=600,cy=520,w=640,h=520)=>scene1(ROOMS.living[1],800,cx,cy,w,h,roomPic('living',n)+(x||'')),
  drawing=(s,cy=680,w=640,h=460)=>scene1(1200,1350,600,cy,w,h,s),
  dim=(a,c='#0c1545')=>`<rect x="-3000" y="-3000" width="9000" height="9000" fill="${c}" opacity="${a}" pointer-events="none"/>`,
  man=(k,x,floor,H,flip)=>`<ellipse cx="${x}" cy="${floor}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${figW(k,x,floor,H,flip)}`,
  me=(x,floor,H,flip)=>man(S.who+'_stand',x,floor,H,flip),
  atShul=(night,x='')=>{shulView();$('#shul svg').insertAdjacentHTML('beforeend',(night?dim(.32):'')+x)},
  wrong=()=>{A.no();helped('rc')},
  ask=(c,sub,b,right,why)=>until('rc',c,sub,b,right,why),
  sheet=(h,c,sub='')=>{cap(c,sub);panel(h,0);document.body.className='pan sh';shulFit&&shulFit()},
  /* one button, and what it does */
  press=(c,sub,t)=>kept(()=>new Promise(f=>{sheet(`<button class="btn" data-n>${t}</button>`,c,sub);on('[data-n]',()=>{A.tick();$('#panel').innerHTML='';f(1)})})),
  page=(he,en,src='')=>`<div class="page mz5" style="--c:#2b3a6b"><p class="he">${he}</p><p class="tr">${en}</p>${src?`<p class="tr" style="opacity:.7;font-size:.86em">${src}</p>`:''}</div>`,
  read=(c,h,b,sub='')=>kept(()=>new Promise(f=>{sheet(h+`<button class="btn" data-n style="margin-top:8px">${b}</button>`,c,sub);on('[data-n]',()=>{A.page();$('#panel').innerHTML='';f(1)})})),
  /* a month drawn as a calendar. cells: [key, number, small word]. A wrong day says why */
  calendar=(c,sub,head,cells,right,why,start)=>kept(()=>new Promise(f=>{const D=['Su','Mo','Tu','We','Th','Fr','Sa'];
   sheet(`<p class="soft" style="margin:0 0 4px;text-align:center">${head}</p><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center">${D.map(d=>`<small class="soft">${d}</small>`).join('')}${cells.map(([k,n,s])=>`<button class="btn alt" data-d="${k}" aria-label="${D[cells.findIndex(x=>x[0]===k)%7]} ${n}${s?', '+s:''}" style="grid-column:auto;min-height:42px;padding:0;border-radius:9px;justify-content:center;flex-direction:column;gap:0;font-size:15px${s==='today'?';outline:3px solid var(--gold)':''}">${n}<small style="font-size:9px;display:block">${s||''}</small></button>`).join('')}</div><p class="soft why1" id="why" role="status" style="margin-bottom:0">${start}</p>`,c,sub);
   on('[data-d]',b=>{const d=b.dataset.d;if(right.includes(d)){A.good(4);$('#panel').innerHTML='';return f(d)}wrong();shake(b);$('#why').textContent=why(d)})}));

 /* ======== 1. The Shabbat before: the new month is announced, standing (1:8) ======== */
 S.L=S.Ls=1;NO=0;
 await next(630,()=>atShul());if(gone())return;
 await okay('A Shabbat morning in shul. Rosh Chodesh, the new month of Shevat, is coming this week.','The month is announced on the Shabbat before, when everyone is here to hear it.','Listen');if(gone())return;
 await ask('The chazan takes the Torah scroll in his arms, and people start getting up. What do I do?','',shuffle([['stand','Stand with everyone'],['sit','Stay in my seat until he’s done']]),'stand',{sit:'We stand for this, as people once stood before the court that declared the new month.'});if(gone())return;
 standUp();A.cloth();
 await read('He asks for a good month, and we all join in.',page('יְחַדְּשֵׁהוּ הַקָּדוֹשׁ בָּרוּךְ הוּא עָלֵינוּ וְעַל כָּל עַמּוֹ בֵּית יִשְׂרָאֵל… לְטוֹבָה וְלִבְרָכָה','May the Holy One, blessed be He, renew it for us and for all His people Israel, for good and for blessing.'),'Amen');if(gone())return;
 await okay('He gives the molad, the moment the new moon appears. Then: “Rosh Chodesh Shevat will be on Tuesday.”','I want to remember that.','Mark my calendar');if(gone())return;
 await next(720,()=>room('',me(600,752,430)));if(gone())return;
 {const C=[['s21',21],['s22',22],['s23',23],['s24',24],['s25',25],['s26',26],['s27',27,'today'],['s28',28],['s29',29],['tue',1],['we',2],['th',3],['fr',4],['sa',5]];
  await calendar('At home. Which day do I circle?','The chazan said Tuesday.','The end of Tevet, and the start of Shevat',C,['tue'],d=>d==='s27'?'That’s today. He told us about a day that’s still coming.':d==='s29'?'That’s the 29th of Tevet, the last day of the old month. He said Tuesday.':'He said Tuesday. I look along for the day where the numbers start again.','I tap a day.')}if(gone())return;
 await okay('Tuesday, the 1st of Shevat. The numbers start again at one.','The new day begins the evening before, so for me it starts on Monday night.','Go to Monday evening');if(gone())return;

 /* ======== 2. Ma’ariv: Ya’aleh veYavo left out is not gone back for, unless caught before Hashem's name at the end of Retzeh (1:10) ======== */
 await next(1170,()=>room('_n',me(600,752,430)));if(gone())return;
 if(W){q=await pickOne('Monday evening. Rosh Chodesh is beginning. Where shall I daven Ma’ariv?','',[['shul','In shul'],['home','At home']]);if(gone())return;o.home=q==='home'?1:0}
 else{await okay('Monday evening. Rosh Chodesh is beginning, and I go to shul for Ma’ariv.','','Walk to shul');if(gone())return}
 await next(1175,()=>{if(o.home)room('_n',me(600,752,430));else atShul(1)});if(gone())return;
 await okay(o.home?'I open my siddur by the lamp and begin the Amidah. It’s been a long day.':'The gabbai calls out “Ya’aleh veYavo!” to remind us. My mind is still on work.',o.home?'':'I begin the Amidah.','Daven');if(gone())return;
 A.page();await okay('Retzeh… Modim… Sim Shalom. I take my three steps back. Then it comes to me: I left out Ya’aleh veYavo.','','What now?');if(gone())return;
 await ask('This is Ma’ariv. What do I do?','',shuffle([['on','Leave it. I don’t go back'],['retz','Go back to Retzeh'],['all','Say the whole Amidah again']]),'on',{retz:'At Shacharit or Mincha I’d have to. At Ma’ariv I don’t go back, because the new month wasn’t declared at night.',all:'Not at Ma’ariv. I don’t repeat the Amidah, or even one bracha, for it.'});if(gone())return;
 await okay('I leave it, and I’ll listen for it in the morning.','Had I caught it before saying Hashem’s name at the end of Retzeh, I’d have said it there.','Go home');if(gone())return;

 /* ======== 7. The women's custom: some work is left, and no big job is planned (1:7). Some leave all that is left on Chol HaMo'ed; cooking and the washing machine stay permitted ======== */
 if(W){await next(1230,()=>room('_n',rc_jobsS(''),600,590,460,240));if(gone())return;
  await okay('Home again. On Rosh Chodesh women have a custom of leaving some work, so that the day feels different.','On my list tonight: knitting, a button to sew on, the washing, and repainting a bookshelf.','Look at my list');if(gone())return;
  let c='Which one do I leave for another day?',sub='';
  for(;;){q=await pickOne(c,sub,[['knit','My knitting'],['sew','Sew the button'],['wash','Washing machine'],['paint','Paint the shelf'],['cook','Cook supper']]);if(gone())return;
   if(q!=='wash'&&q!=='cook')break;wrong();c=q==='wash'?'The washing machine is allowed on Rosh Chodesh. It takes almost no effort. What do I leave?':'Cooking is allowed on Rosh Chodesh. What do I leave?';sub=''}
  o.job=q;A.cloth();room('_n',rc_jobsS(q),600,590,460,240);
  await okay({knit:'The needles go back into the basket until the day is over.',sew:'The button can wait in its saucer until the day is over.',paint:'The paint stays in the cupboard. A big job isn’t even planned for Rosh Chodesh.'}[q],'Some women leave every kind of work that isn’t done on Chol HaMo’ed, such as sewing, knitting and mending. Going out to earn a living is allowed.','Put the washing on')}
 else{await next(1230,()=>room('_n',me(600,752,430)));if(gone())return;
  A.tone(880,.12,.08);await okay('Home again. My phone buzzes. It’s Noa.','','Read it');if(gone())return;
  await chatWith('Noa',['N','#8c5a7a','noa'],'Chodesh tov! My knitting stays in the basket tonight. It’s our custom for Rosh Chodesh. The washing machine’s still going, that one’s fine.',[{th:'What do I write?',o:[['Chodesh tov! Enjoy the quiet.','I will. No big jobs for me until it’s over.'],['Is supper allowed?','It is! Cooking and baking are fine. Come hungry one of these days.']]}],'Put my phone down')}
 if(gone())return;

 /* ======== 3. Shacharit: a knock as the reminder (1:10), Ya'aleh veYavo in Retzeh (1:10) ======== */
 await next(420,()=>room('',me(600,752,430)));if(gone())return;
 if(W){q=await pickOne('Tuesday, Rosh Chodesh. Where shall I daven?','',[['shul','In shul'],['home','At home']]);if(gone())return;o.home=q==='home'?1:0}else o.home=0;
 await next(435,()=>{if(o.home)room('',me(600,752,430));else atShul()});if(gone())return;
 if(o.home){await okay('Nobody will remind me here, so I put my bookmark where the extra words go.','','Open my siddur')}
 else{A.tone(90,.12,.3);await wait(260);if(gone())return;A.tone(90,.12,.3);
  await ask(W?'Just before the silent Amidah: two bangs on the bimah. What are they for?':'My tefillin are on. Just before the silent Amidah: two bangs on the bimah. What are they for?','',shuffle([['rem','To remind us of Ya’aleh veYavo'],['sit','To tell us to sit down'],['end','To say davening is over']]),'rem',{sit:'We stand for the Amidah. The knock is a reminder of the extra words for today.',end:'It’s only just beginning. The knock is a reminder of the extra words for today.'});if(gone())return;
  await okay('At this point of Shacharit nobody interrupts, so a knock does the calling.','','Begin the Amidah')}
 if(gone())return;standUp();
 await ask('Where in the Amidah does Ya’aleh veYavo go?','',[['shema','In Shema Koleinu, where we ask to be heard'],['retz','In Retzeh, about the Temple service'],['modim','In Modim, where we give thanks']],'retz',{shema:'That’s a good place for asking, but not for this. We ask in Retzeh for the Temple service to come back, and with it the offerings of Rosh Chodesh.',modim:'Modim is for thanks. These words belong just before it, where we ask for the Temple service to come back.'});if(gone())return;
 cap('');await sayIt('rcyaaleh');if(gone())return;
 await okay('I finish Retzeh, and carry on to Modim.','','Finish the Amidah');if(gone())return;

 /* the slip: what I do depends on how far I've got (1:10) */
 await next(440,()=>{if(o.home)room('',me(600,752,430));else atShul()});if(gone())return;standUp();
 await okay('Another Rosh Chodesh, months later. I’m davening quickly, and Ya’aleh veYavo goes right past me.','','Go back to that moment');if(gone())return;
 q=await kept(()=>new Promise(f=>{sheet(`<div style="height:14px;border-radius:8px;background:#ffffff22;overflow:hidden;margin-bottom:8px" aria-hidden="true"><i id="bar7" style="display:block;height:100%;width:100%;background:var(--gold);transition:width 7s linear"></i></div>${page('הַמַּחֲזִיר שְׁכִינָתוֹ לְצִיּוֹן','“…who brings His presence back to Zion.” That’s the end of Retzeh. Modim is next.')}<button class="btn" data-fix style="margin-top:8px">Stop! Ya’aleh veYavo</button>`,'I’ve just reached the end of Retzeh. Quickly!');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const b=$('#bar7');if(b)b.style.width='0'}));let fin=0;const end=v=>{if(fin||gone())return;fin=1;$('#panel').innerHTML='';f(v)};on('[data-fix]',()=>end('quick'));setTimeout(()=>end('late'),7200)}));if(gone())return;
 if(q==='quick'){A.good(3);await okay('I’ve only just finished Retzeh. I say Ya’aleh veYavo right here, and then go on to Modim.','','And if I’d been later?');if(gone())return}
 await ask(q==='quick'?'Say I’d already begun Modim when I noticed. What then?':'“Modim anachnu lach…” I’ve begun Modim, and now I notice. What do I do?','',shuffle([['back','Go back to the start of Retzeh'],['here','Say it here, in Modim'],['all','Start the whole Amidah again']]),'back',{here:'Once I’ve started Modim it can’t just go in here. I go back to Retzeh.',all:'Not yet. Until I’ve stepped back at the end, I only go back as far as Retzeh.'});if(gone())return;
 await ask('Say I only remember after stepping back at the end. What then?','',shuffle([['all','Say the whole Amidah again'],['back','Go back to Retzeh'],['fine','Leave it']]),'all',{back:'My feet have moved back, so that Amidah is finished. I say it all again.',fine:'At Shacharit and Mincha it has to be said. I say the Amidah again.'});if(gone())return;
 /* unsure: assume it was left out, unless I meant in the middle to add it (1:10, note 13) */
 await ask('And if I finish, and can’t remember whether I said it?','',shuffle([['again','Say the Amidah again'],['fine','I probably did']]),'again',{fine:'Habit is strong, and most likely I left it out. I daven again.'});if(gone())return;
 await okay('Had I been thinking about it in the middle, meaning to add it, I could take it that I did.','','On to Hallel');if(gone())return;

 /* ======== 4. Hallel: standing (1:13), shortened and with a bracha for Ashkenazim (1:12), in order (1:13), Hodu answered (1:13) ======== */
 await next(465,()=>{if(o.home)room('',me(600,752,430));else atShul()});if(gone())return;
 await okay('Straight after Shacharit comes Hallel, psalms of praise.','','Find the page');if(gone())return;
 await ask('How do I say Hallel?','',shuffle([['stand','Standing'],['sit','Sitting comfortably']]),'stand',{sit:'Hallel is like giving witness, and witnesses stand. Someone who is ill may sit.'});if(gone())return;
 standUp();A.cloth();
 await ask('The whole Hallel today, or half?','',[['whole','Whole Hallel'],['half','Half Hallel']],'half',{whole:'On Rosh Chodesh we leave out two paragraphs. It shows that today’s Hallel is a custom, and not an obligation.'});if(gone())return;
 await ask('And a bracha first?','My family is Ashkenazi.',shuffle([['yes','Say the bracha'],['no','Begin without one']]),'yes',{no:'Communities differ here. The Ashkenazi custom is to say the bracha, even when saying Hallel alone.'});if(gone())return;
 cap('');await sayIt('rchallel');if(gone())return;
 await kept(()=>new Promise(f=>{const P=[['113','Halleluyah. Praise, you servants of Hashem.'],['114','When Israel came out of Egypt.'],['115','Its first part is left out today. I turn past it and go on.',1],['116','Its first part is left out too.',1],['117','Praise Hashem, all you nations.']];let i=0;
  const draw=()=>{sheet(`<div style="display:flex;gap:4px;justify-content:center;margin-bottom:8px" aria-hidden="true">${[113,114,115,116,117,118].map((n,j)=>`<span style="padding:3px 7px;border-radius:6px;font-size:13px;background:${j===i?'var(--gold)':'#ffffff1c'};color:${j===i?'var(--goldink)':'inherit'};opacity:${j<i?.45:1}">${n}</span>`).join('')}</div><div class="page mz5" style="--c:#2b3a6b;transform-origin:left;animation:rcturn .45s ease"><style>@keyframes rcturn{from{transform:rotateY(-70deg);opacity:.2}}</style><p class="tr" style="margin:0"><b>Psalm ${P[i][0]}</b><br>${P[i][2]?`<s style="opacity:.5">verses 1 to 11</s><br>`:''}${P[i][1]}</p></div><button class="btn" data-n style="margin-top:8px">Turn the page</button>`,'I say it in order, and don’t stop to talk.');
   on('[data-n]',()=>{A.page();if(++i<P.length)return draw();$('#panel').innerHTML='';f(1)})};draw()}));if(gone())return;
 /* the four verses of Psalm 118: Ashkenazim answer each with the first (1:13) */
 await kept(()=>new Promise(f=>{const HODU='הוֹדוּ לַה׳ כִּי־טוֹב כִּי לְעוֹלָם חַסְדּוֹ',L=[[HODU,'Give thanks to Hashem, for He is good, His kindness is for ever.'],['יֹאמַר־נָא יִשְׂרָאֵל כִּי לְעוֹלָם חַסְדּוֹ','Let Israel say it: His kindness is for ever.'],['יֹאמְרוּ־נָא בֵית־אַהֲרֹן כִּי לְעוֹלָם חַסְדּוֹ','Let the house of Aharon say it: His kindness is for ever.'],['יֹאמְרוּ־נָא יִרְאֵי ה׳ כִּי לְעוֹלָם חַסְדּוֹ','Let those who fear Hashem say it: His kindness is for ever.']];let i=0;
  const draw=()=>{sheet(`${page(L[i][0],L[i][1])}<button class="btn" data-n style="margin-top:8px"><span class="he" style="font-size:19px">${HODU}</span></button>`,o.home?`Psalm 118, verse ${i+1}. I read it, and then “Hodu”.`:`The leader sings verse ${i+1}. I answer “Hodu”.`);
   on('[data-n]',()=>{A.tone([262,294,330,392][i],.5,.07,0,'triangle');if(++i<4)return draw();$('#panel').innerHTML='';f(1)})};draw()}));if(gone())return;
 await okay('I finish Hallel, slowly to the end.',o.home?'':'Then the Torah is read, with four people called up, about the offerings of this day.','Go on');if(gone())return;

 /* ======== 5. Before Musaf the tefillin come off, and are put away first (1:14). Musaf's middle bracha (1:14) ======== */
 if(!W){
  await okay('Next is Musaf, the extra Amidah for today. First my tefillin come off.','Musaf is itself a sign of the day, so I don’t wear the sign of tefillin for it.','Start to unwind');if(gone())return;
  near('t_hand');await ask('What comes off first?','I go in the opposite order to putting them on.',shuffle([['hand','The windings on my hand'],['head','The head tefillin'],['arm','The arm tefillin']]),'hand',{head:'I start with the last thing I put on. That was my hand.',arm:'The arm went on first, so it comes off last.'});if(gone())return;
  await press('I loosen the strap from my fingers and hand.','','Unwind my hand');if(gone())return;A.cloth();
  near('t_head');await press('Then the head tefillin.','','Lift it off');if(gone())return;A.cloth();
  near('t_arm');await press('Last, the arm, turn by turn.','','Unwind my arm');if(gone())return;A.cloth();
  drawing(rc_boxS(0),700,520,420);
  await ask('The Kaddish before Musaf is done. My tefillin are lying on the seat.','',shuffle([['away','Wrap them and put them away first'],['later','Start Musaf, and tidy up after']]),'away',{later:'They’d lie there all through Musaf, which isn’t respectful to them. They go in their bag first.'});if(gone())return;
  await kept(()=>new Promise(f=>{let n=0;sheet('<button class="btn" data-n>Wind the strap round</button>','I wind the strap neatly round the box.');on('[data-n]',b=>{A.cloth();if(n<4){drawing(rc_boxS(++n),700,520,420);if(n===4)b.textContent='Into the bag';shulFit()}else{$('#panel').innerHTML='';f(1)}})}));if(gone())return}
 else if(!o.home){await okay('Across the mechitza the men are taking off their tefillin and packing them away.','Musaf is itself a sign of the day, so they don’t wear the sign of tefillin for it.','Go on');if(gone())return}
 await next(490,()=>{if(o.home)room('',me(600,752,430));else atShul()});if(gone())return;standUp();
 await read('Musaf has one bracha in the middle, about Rosh Chodesh. It ends like this.','<div class="page mz5" style="--c:#2b3a6b"><p class="tr">“Blessed are You, Hashem, who makes holy Israel and the beginnings of the months.”</p></div>','Finish Musaf');if(gone())return;

 /* ======== 6. No fasting (1:6). A special dish is the main way; bread is a mitzvah, not a duty; a respectful table (1:6). Bentching (1:11) ======== */
 await next(1000,()=>drawing(rc_tableS({}),660,900,420));if(gone())return;
 await ask('The afternoon has run away with me, and it’s still Rosh Chodesh. What about food?','',shuffle([['make','Make an early supper while it’s still day'],['fast','Make it a fast until tonight']]),'make',{fast:'It’s a day for being glad. We don’t fast on Rosh Chodesh, even for a few hours on purpose.'});if(gone())return;
 {let c='What’s for supper?',sub='I usually have eggs and vegetables.';
  for(;;){q=await pickOne(c,sub,[['usual','Just my usual'],['chick','My usual, and roast chicken'],['fish','My usual, and a piece of fish'],['pud','My usual, and chocolate pudding']]);if(gone())return;if(q!=='usual')break;wrong();c='The main way to honour the day is to add a special dish to what I usually eat. What’s for supper?';sub=''}}
 o.treat=q;const T={treat:q,plate:1};drawing(rc_tableS(T),660,900,420);
 q=await pickOne('Bread too?','On Rosh Chodesh bread is a mitzvah, but I don’t have to.',[['yes','A roll, with bread’s washing and bentching'],['no','No bread tonight']]);if(gone())return;o.bread=T.bread=q==='yes'?1:0;drawing(rc_tableS(T),660,900,420);
 {const set=new Set();await kept(()=>new Promise(f=>{sheet(`<div class="list duo sm6"><button class="btn alt" data-it="cloth" aria-pressed="false">Spread a cloth</button><button class="btn alt" data-it="flowers" aria-pressed="false">Add flowers</button></div><button class="btn" data-go style="margin-top:8px">Sit down to eat</button>`,'I set the table nicely, for the day.');
  on('[data-it]',b=>{const k=b.dataset.it;set.has(k)?set.delete(k):set.add(k);b.setAttribute('aria-pressed',set.has(k));T[k]=set.has(k);A.tick();drawing(rc_tableS(T),660,900,420)});on('[data-go]',()=>{A.tick();$('#panel').innerHTML='';f(1)})}))}if(gone())return;
 if(o.bread){await okay('I wash, say hamotzi and eat. The sun is still up.','','Bentch');if(gone())return;
  await ask('In bentching, where does today’s Ya’aleh veYavo go?','',[['first','In the first bracha, about food'],['rachem','In Rachem, asking for mercy'],['good','In the last one, HaTov vehameitiv']],'rachem',{first:'That one thanks for the food. Ya’aleh veYavo is a request, so it joins Rachem, which is one too.',good:'That one is about Hashem’s goodness. Ya’aleh veYavo is a request, so it joins Rachem, which is one too.'});if(gone())return;
  await ask('Another time I finish bentching, and see I left it out. Do I say it all again?','',shuffle([['no','No'],['yes','Yes']]),'no',{yes:'On Rosh Chodesh I don’t have to eat bread, so I don’t repeat bentching for it. Shabbat and Yom Tov are different.'});if(gone())return}
 else{await okay('I enjoy it slowly. With no bread there’s no bentching, and the day is honoured all the same.','','Clear the table');if(gone())return}

 /* ======== 8. Kiddush Levanah. Saturday night after three days, nicely dressed (1:16, 1:18); under the open sky, standing (1:16); the moon in sight (1:17) ======== */
 await next(1230,()=>room('_n',me(600,752,430)));if(gone())return;
 await okay('Saturday night, the week’s end. More than three days of the new moon have passed, and Havdalah is made.','After davening, people are going outside to bless the moon.','Get ready');if(gone())return;
 await ask('What do I wear?','',shuffle([['nice','Stay in my Shabbat clothes'],['old','Change into my old tracksuit first']]),'nice',{old:'It’s said after Shabbat on purpose, while we’re still happy and nicely dressed.'});if(gone())return;
 const others=W?[['fw0',625],['fw2',720]]:[['fm0',625],['fm1',720],['fm3',350]];
 /* where: how far out from the door I am. sky: what is over the moon */
 const yard=(at,sky,full,with1,extra='')=>scene1(900,1350,450,800,600,720,`${rc_nightS()}${rc_moonS(560,640,62,full)}<g id="sky">${sky}</g>${with1?others.filter(p=>p[0]!=='fm3').map(([k,x])=>man(k,x,1085,330,1)).join(''):''}<g id="me">${me(at,1100,360)}</g>${dim(.2)}${extra}`);
 const AT=[190,280,400,520];
 const stepOut=async(sky,full)=>{let n=0;yard(AT[0],sky,full,0);
  await kept(()=>new Promise(f=>{sheet(`<div class="list duo"><button class="btn" data-s>Take a step</button><button class="btn alt" data-b>${W?'Stop here':'Begin here'}</button></div>`,W?'The others go out under the open sky, and I go with them.':'I’m in the shul doorway. I go out under the open sky.');
   on('[data-s]',()=>{if(n<3){n++;A.step();const e=$('#me');if(e)e.innerHTML=me(AT[n],1100,360);cap(n<3?'The porch roof is still over my head.':'Nothing over my head now.');shulFit()}});
   on('[data-b]',()=>{if(n<3){wrong();cap('There’s still a roof over me. We go out under the sky, as if to greet a king.');return shulFit()}$('#panel').innerHTML='';A.good(3);f(1)})}))};
 const thick=rc_cloudS(560,640,1);
 await next(1240,()=>yard(AT[0],thick,0,0));if(gone())return;
 await stepOut(thick,0);if(gone())return;yard(AT[3],thick,0,1);
 await okay('The sky is wide, and a fat cloud is sitting right where the moon should be.','We wait in our nice clothes, looking up.','Look again');if(gone())return;
 yard(AT[3],rc_cloudS(540,635,1)+rc_cloudS(690,665,.9),0,1);
 await ask('Still nothing of the moon at all. What do we do?','',shuffle([['wait','Wait for another night'],['say','Say it now, we know it’s up there']]),'wait',{say:'Said with the moon covered, it doesn’t count. I need to see it and get something from its light.'});if(gone())return;
 await next(1250,()=>room('_n',me(600,752,430)));if(gone())return;
 {/* until the end of the night of the 15th, taking care about the 14th; not on Friday night if it can wait; a weeknight if waiting may lose it (1:16, 1:18). Each square is an evening */
  const C=[['n29',29,'gone'],['n1',1,'gone'],['n2',2,'gone'],['n3',3,'gone'],['n4',4,'gone'],['n5',5,'gone'],['n6',6,'today'],...[7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(n=>['n'+n,n,n===12?'Fri night':n===13?'Sat night':''])];
  o.night=await calendar('Which night shall we try again?','Saturday night is best, but a weeknight is better than missing it.','Shevat: the date that begins each evening',C,['n7','n8','n9','n10','n11','n13','n14','n15'],d=>{const n=+d.slice(1);return n===6?'That’s tonight, and the cloud is here to stay.':n<6||n===29?'That evening has passed.':n===12?'The custom is not on Friday night, unless we might miss it otherwise. There are other nights.':'Too late. After the night of the 15th the moon is getting smaller, and the blessing can’t be said.'},'I tap a night.')}if(gone())return;
 const weekend=o.night==='n13',late=+o.night.slice(1)>13;
 await okay(weekend?'Next Saturday night, then. The moon will be bigger, and we’ll be in our Shabbat clothes.':late?'It’s still in time, though there’s little to spare if it’s cloudy again.':'A weeknight, then, in case we lose it by waiting. There may be fewer of us.','','That night');if(gone())return;
 const thin=rc_cloudS(560,640,.38,'#aab4cf'),full=1;
 await next(1240,()=>yard(AT[0],thick,full,0));if(gone())return;
 await stepOut(thick,full);if(gone())return;yard(AT[3],thick,full,weekend?1:0);
 await press('Cloud again. I wait and watch it move.','','Look again');if(gone())return;yard(AT[3],thin,full,weekend?1:0);A.cloth();
 q=await pickOne('A thin veil is left. I can see the whole outline of the moon.','It may be said like this. Clear is better still.',[['now','Begin now'],['clear','Wait for it to clear']]);if(gone())return;
 if(q==='clear'){yard(AT[3],'',full,weekend?1:0);await okay('A minute later the veil slides off, and there it is, bright.','','Go on');if(gone())return}else yard(AT[3],thin,full,weekend?1:0);
 if(!W){
  await ask('How do I say it?','',shuffle([['stand','Standing'],['sit','Sitting on the low wall']]),'stand',{sit:'It’s said standing. Someone who finds that hard may lean on a stick or a friend, or sit.'});if(gone())return;
  await press('First I look at the moon for a moment, and enjoy its light. While I say the words, the custom is not to stare at it.','','Look at the moon');if(gone())return;A.good(3);
  cap('');await sayIt('rcmoon');if(gone())return;
  await read('Together we add the words for David, whose kingdom is like the moon.',page('דָּוִד מֶלֶךְ יִשְׂרָאֵל חַי וְקַיָּם','David, king of Israel, lives and endures.','Said three times, in the Siddur'),'Turn to the others');if(gone())return;
  /* the greeting is in the Siddur: to three people, and they answer */
  const F3=[['fm3',250],['fm0',605],['fm1',712]],left=new Set(['a','b','c']),greet=()=>yard(470,thin,full,0,F3.map(([k,x])=>man(k,x,1085,330,x>500)).join('')+[...left].map(k=>{const x=F3['abc'.indexOf(k)][1];return TP(k,x-48,760,96,300,'Greet him')}).join(''));
  while(left.size){greet();q=await pickOne(`“Shalom aleichem!” I say it to three people. ${left.size===3?'I tap one.':left.size+' to go.'}`,'Each answers “Aleichem shalom.”',[]);if(gone())return;left.delete(q);A.tone(523,.2,.06)}
  greet();
  await ask('Then Josh turns to me. “Shalom aleichem!”','',shuffle([['back','“Aleichem shalom”'],['night','“Good night”']]),'back',{night:'The answer turns his words round, and gives the peace back to him.'});if(gone())return;
  q=await pickOne('Somebody starts to sing, and arms go round shoulders. It’s a custom to dance after the blessing.','',[['dance','Join the circle'],['watch','Stand and sing along']]);if(gone())return;
  if(q==='dance'){A.good(5);yard(470,'',full,0,`<g>${[['fm0',250],['fm1',660],['fm3',350]].map(([k,x],i)=>`<g>${man(k,x+i*30,1085,330,i===1)}<animateTransform attributeName="transform" type="translate" values="0 0;26 -26;0 0;-26 -20;0 0" dur="${1.3+i*.1}s" repeatCount="indefinite"/></g>`).join('')}</g>`)}
  await okay(q==='dance'?'Round we go, laughing, under the moon.':'I sing from the side, and watch them go round under the moon.','','Walk home')}
 else{
  /* Peninei Halacha's chapter says nothing about women and this blessing, so Rachel is shown it and nothing is claimed */
  await okay('I stand with the others and listen while the blessing is said.','I’ll ask my Rabbi one day what women do. Tonight I look up and listen.','Listen');if(gone())return;
  await read('Across the path the words for David go up, three times.',page('דָּוִד מֶלֶךְ יִשְׂרָאֵל חַי וְקַיָּם','David, king of Israel, lives and endures.'),'Look up');if(gone())return;
  await okay('“Shalom aleichem!” “Aleichem shalom!” Then singing. It’s a custom to dance after the blessing.','','Walk home')}
 if(gone())return;

 /* ======== what happened ======== */
 yearEnd('A new month',[
  o.home?'I davened at home on Rosh Chodesh.':'I was in shul for Rosh Chodesh.',
  o.bread?'Supper had a special dish, and bread.':'I added a special dish to my supper.',
  W?(weekend?'I stood under the moon on Saturday night.':'I stood under the moon on a weeknight.'):(weekend?'I blessed the moon the next Saturday night.':'I blessed the moon on a weeknight.')],
  'Live this month again',()=>openYear(S.who,'rc'))})()}
