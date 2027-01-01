/* ===== THE TWINS GET THEIR NAMES: our daughter in shul, and our son at his brit =====
   The last part of the twins' chapter (the-twins.js calls it). The two names were picked because nobody else in the game has them, and nothing is said about why.
   Peninei Halacha, Mishpacha 8. 8:4 on the eighth day, not before and not after, even on Shabbat, and later if the baby isn't well. 8:6 the mitzvah is his father's, and
   he asks an expert to do it for him. 8:9 ten men, everyone stands, good clothes; the mohel's bracha, and then the father's two (the second is SHE8, below); then the
   brachot over wine, and in them he gets his name. 8:10 a meal that is itself a mitzvah, and why I say when and where and don't invite anyone. 8:11 the sandek, the chair of
   Eliyahu, whoever holds the baby for the brachot, whoever says them (often a chazan), and the kvatters: a married couple, and she takes him from his mother and gives
   him to her husband, who brings him to the father.
   The day of the birth is day one: Shulchan Aruch, Yoreh De'ah 262:4. All answer "keshem shenichnas": Kitzur Shulchan Aruch 163:2, and the father puts him on the
   sandek's lap: 163:1. Berakhot 16:5: a mother says Hagomel once she is strong again, and she may say it before the ten men at her son's brit.
   Peninei Halacha has nothing on naming a girl. That she is named in shul when the Torah is read, and all the Hebrew here, are from the Koren siddur (Ashkenaz), on Sefaria.
   She is named on a Monday, so nobody carries anything in the street on Shabbat. Nothing medical is shown or said: the mohel stands with his back to us.
   Drawn here: the baskets, the baby on a cushion, the chair of Eliyahu, the diary. The people are the guests from the wedding. The briefs are in the report */
const SHE8=1, /* Shehecheyanu at the brit: Peninei Halacha says every Ashkenazi father says it. The Koren siddur says "in Israel, and some outside Israel too". For Sam */
 BOY8=['נָתָן','Natan','#7fa9c9','#f2e7c9'],GIRL8=['תָּמָר','Tamar','#d9a441','#cfe0c6'];
Object.assign(SAY,{
 ali8:{plain:1,n:'My aliyah',he:'עלייה לתורה',part:['I call, everyone answers, and I say their answer after them.','Then the bracha before the reading.'],ph:[['בָּרְכוּ אֶת ה׳ הַמְבֹרָךְ','Barchu et Hashem hamevorach','Bless Hashem, who is blessed.'],['בָּרוּךְ ה׳ הַמְבֹרָךְ לְעוֹלָם וָעֶד','Baruch Hashem hamevorach le’olam va’ed','Blessed is Hashem, who is blessed for ever.'],
  [BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['אֲשֶׁר בָּחַר בָּנוּ מִכָּל הָעַמִּים וְנָתַן לָנוּ אֶת תּוֹרָתוֹ','asher bachar banu mikol ha’amim venatan lanu et Torato','who chose us from all the peoples and gave us His Torah.'],['בָּרוּךְ אַתָּה ה׳ נוֹתֵן הַתּוֹרָה','Baruch atah Hashem, noten haTorah','Blessed are You, Hashem, giver of the Torah.']]},
 alj8:{plain:1,n:'After the reading',he:'ברכה אחרונה',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['אֲשֶׁר נָתַן לָנוּ תּוֹרַת אֱמֶת וְחַיֵּי עוֹלָם נָטַע בְּתוֹכֵנוּ','asher natan lanu Torat emet vechayei olam nata betocheinu','who gave us the Torah of truth, and planted everlasting life among us.'],['בָּרוּךְ אַתָּה ה׳ נוֹתֵן הַתּוֹרָה','Baruch atah Hashem, noten haTorah','Blessed are You, Hashem, giver of the Torah.']]},
 brit8:{plain:1,n:'Lehachniso',he:'להכניסו',part:'The mohel does the mitzvah for me, and I say this bracha.',ph:[B1,K1,['לְהַכְנִיסוֹ בִּבְרִיתוֹ שֶׁל אַבְרָהָם אָבִינוּ','lehachniso bivrito shel Avraham avinu','to bring him into the covenant of Avraham, our father.']]},
 shem8:{plain:1,n:'Shehecheyanu',he:'שהחיינו',ph:SAY.sheh8?SAY.sheh8.ph:[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who has kept us alive, sustained us, and brought us to this time.']]},
 kesh8:{plain:1,n:'We all answer',he:'כשם שנכנס',ph:[['אָמֵן. כְּשֵׁם שֶׁנִּכְנַס לַבְּרִית','Amen. Keshem shenichnas labrit','Amen. Just as he has come into the covenant,'],['כֵּן יִכָּנֵס לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים','ken yikanes leTorah ulechuppah ulema’asim tovim','so may he come to Torah, to the chuppah and to good deeds.']]},
 gom8:{plain:1,n:'Hagomel',he:'הגומל',part:'I’m strong again after the birth, and ten men are here.',ph:[B1,['הַגּוֹמֵל לְחַיָּבִים טוֹבוֹת','hagomel lechayavim tovot','who does good to those who don’t deserve it,'],['שֶׁגְּמָלַנִי כָּל טוֹב','shegemalani kol tov','and who has done all good to me.']]},
 goa8:{plain:1,n:'We all answer her',ph:[['אָמֵן. מִי שֶׁגְּמָלֵךְ כָּל טוֹב','Amen. Mi shegemalech kol tov','Amen. May He who has done all good to you'],['הוּא יִגְמְלֵךְ כָּל טוֹב, סֶלָה','Hu yigmelech kol tov, selah','go on doing all good to you, selah.']]}});
PAGES.ali8=[2,3];
/* a baby lying on a white cushion: its bottom edge in the middle is 0,0, and it is 200 wide. Without the cushion, in a blanket */
const CUSH8=([,,cap8,wrap],bare)=>`${bare?`<path d="M-84 -6Q-96 -64 -50 -84Q20 -104 82 -62Q92 -18 70 2Q0 18 -84 -6Z" fill="${wrap}" ${INK7}/>`:`<path d="M-100 -20Q-112 -58 -84 -54Q0 -40 84 -54Q112 -58 100 -20Q110 14 82 6Q0 -4 -82 6Q-110 14 -100 -20Z" fill="#fffdf6" ${INK7}/><path d="M-84 -38Q0 -26 84 -38" fill="none" stroke="#c9b98f" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/>`}
 <path d="M-34 -42Q-28 -88 22 -86Q70 -78 84 -52Q34 -32 -34 -42Z" fill="${wrap}" ${INK7s}/><path d="M-22 -50Q10 -78 74 -56" fill="none" stroke="#3a2417" stroke-width="2.5" opacity=".5"/>
 <ellipse cx="-48" cy="-64" rx="27" ry="25" fill="#f0c3a0" ${INK7s}/><path d="M-44 -89Q-78 -92 -77 -62Q-74 -48 -64 -44Q-62 -72 -44 -89Z" fill="${cap8}" ${INK7s}/><path d="M-50 -68q5 4 9 0M-36 -66q4 4 8 0" fill="none" stroke="#3a2417" stroke-width="2.6" stroke-linecap="round"/><path d="M-43 -53q5 3 9 0" fill="none" stroke="#a5644a" stroke-width="2.6" stroke-linecap="round"/>`,
 /* where a painting's hands are: across from its middle, and up from its foot, as parts of its height */
 HAND8={m_read:[.05,.57],w_stand:[.05,.43],fw1:[.02,.405],fm0:[.02,.365]},
 /* somebody standing with the baby. The hands in the painting are under the cushion, and the fingers come round its edge */
 hold8=(n,x,y,h,who,bare)=>{const[a,b]=HAND8[n],k=h/400*.72,X=x+a*h,Y=y-b*h;return stand7(n,x,y,h)+`<g transform="translate(${X} ${Y}) scale(${k})">${CUSH8(who,bare)}${[-58,58].map(q=>`<g fill="#e5aa82" ${INK7s}>${[-12,0,12].map(i=>`<rect x="${q+i-7}" y="${bare?-16:-14}" width="13" height="25" rx="6.500"/>`).join('')}</g>`).join('')}</g>`},
 /* the chair of Eliyahu: tall, carved and covered in blue. Its foot is at x,y, and its seat is 124 up */
 ELI8=(x,y,on)=>`<g transform="translate(${x} ${y})"><ellipse cy="-4" rx="82" ry="10" fill="#2a1408" opacity=".3"/><path d="M-62 -100V0M62 -100V0" stroke="#7a4a22" stroke-width="17"/><path d="M-68 -120V-322Q-40 -322 -34 -344Q0 -384 34 -344Q40 -322 68 -322V-120Z" fill="#a06c38" ${INK7}/><path d="M-46 -130V-296Q0 -336 46 -296V-130Z" fill="#2f4f8a" ${INK7s}/><path d="M-34 -136V-288Q0 -316 34 -288V-136" fill="none" stroke="#d9b35a" stroke-width="4"/><circle cx="-68" cy="-330" r="11" fill="#d9b35a" ${INK7s}/><circle cx="68" cy="-330" r="11" fill="#d9b35a" ${INK7s}/><path d="M-80 -124H80V-96H-80Z" fill="#a06c38" ${INK7}/><path d="M-72 -138Q0 -148 72 -138V-120H-72Z" fill="#2f4f8a" ${INK7s}/>${on?`<g transform="translate(0 -134) scale(.72)">${CUSH8(BOY8)}</g>`:''}</g>`,
 /* a small table with the kiddush cup on it, empty or full */
 CUP8=(x,y,wine)=>`<ellipse cx="${x}" cy="${y-3}" rx="62" ry="9" fill="#2a1408" opacity=".3"/><path d="M${x-40} ${y-150}V${y}M${x+40} ${y-150}V${y}" stroke="#7a4a22" stroke-width="12"/><path d="M${x-62} ${y-164}H${x+62}V${y-142}H${x-62}Z" fill="#b98957" ${INK7}/>${pic('sh_kcup',x-45,y-246,90,90)}${wine?`<ellipse cx="${x}" cy="${y-234.500}" rx="21" ry="4.500" fill="#7a1f35"/>`:''}`,
 /* a basket on its stand, with a baby in it */
 BASK8=(x,y,k,[,,a,b])=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="128" rx="120" ry="12" fill="#2a1408" opacity=".3"/><path d="M-96 126L70 6M96 126L-70 6" stroke="#9a6a3a" stroke-width="14" stroke-linecap="round"/><path d="M-138 -96Q-150 -262 0 -262Q150 -262 138 -96Z" fill="#d9b57c" ${INK7}/><path d="M-112 -92Q-120 -232 0 -232Q120 -232 112 -92Z" fill="#fffdf6" ${INK7s}/>${BABE8(a,b)}<path d="M-140 -104Q0 -66 140 -104Q138 8 96 22H-96Q-138 8 -140 -104Z" fill="#d9b57c" ${INK7}/><path d="M-128 -62Q0 -28 128 -62M-116 -24Q0 6 116 -24" fill="none" stroke="#a87c42" stroke-width="5" stroke-dasharray="16 9"/><path d="M-142 -110Q0 -70 142 -110V-88Q0 -48 -142 -88Z" fill="#fffdf6" ${INK7s}/></g>`;

/* somebody's words, in smaller letters on a small phone */
const line8=(who,...a)=>lineW(`<span class="w8">${who}</span>`,...a);
document.head.insertAdjacentHTML('beforeend','<style>@media(max-height:620px){.page.wdp:has(.w8){padding:7px 12px!important}.wdp:has(.w8) .he{font-size:20px;line-height:1.32;margin:1px 0}.wdp:has(.w8) p:not(.he){font-size:14px;line-height:1.25;margin:3px 0}}</style>');

async function twinsNamed(gone,next,us){const W=S.who==='w',K='twins',mum=W?'Daniel’s mother':'My mother',dad=W?'his father':'my father',pal=W?'Noa':'Ezra';let q;
 /* the picture keeps its size behind a page of words, and doesn't shrink into the corner */
 const still=()=>{const fit=shulFit;shulFit=()=>{if($('#panel').offsetHeight<vh*.45)fit()}};
 /* ================= 1. at home: what has to be known, the day, and a message ================= */
 const room=(inner,fit)=>box7(800,920,`<rect x="-2000" y="-2000" width="4800" height="2560" fill="#f3e6cf"/><rect x="-2000" y="560" width="4800" height="2500" fill="#c49a68"/>${[620,700,800,930].map(y=>`<path d="M-2000 ${y}H2800" stroke="#9c7443" stroke-width="3" opacity=".6"/>`).join('')}<path d="M-2000 548H2800V566H-2000Z" fill="#fff6e2" ${INK7s}/>`+inner,fit)||still(),
  nest=on=>room(`<path d="M40 70H330V330H40Z" fill="#dff0f6" ${INK7}/><clipPath id="wn8"><path d="M52 82H318V318H52Z"/></clipPath><image clip-path="url(#wn8)" href="${IMG.view}" x="-20" y="60" width="420" height="280" preserveAspectRatio="none"/><path d="M185 76V324M40 70H330V330H40Z" fill="none" stroke="#b98957" stroke-width="14"/>
   <path d="M500 392H780V414H500Z" fill="#b98957" ${INK7}/><path d="M536 414v34M744 414v34" stroke="#7a4a22" stroke-width="10"/>`+us(345,457,862,400)
   +thing7('book','My book',506,262,130,134,prop7('o_siddur',572,394,104)+(on==='book'?dot7(572,330):''))+thing7('phone','My phone',644,262,130,134,prop7('phone',710,394,112)+(on==='phone'?dot7(710,340):''))+BASK8(150,750,.82,BOY8)+BASK8(646,750,.82,GIRL8),[30,255,750,620]),
  DAYS=['Tuesday','Wednesday','Thursday','Friday','Shabbat','Sunday','Monday','Tuesday','Wednesday'],NTH=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth'],
  diary=on=>room(`<path d="M52 196H748V838H52Z" fill="#7c6bb0" ${INK7}/><path d="M66 184H734V820H66Z" fill="#fffdf6" ${INK7}/>${[0,1,2].map(i=>`<ellipse cx="${200+i*200}" cy="184" rx="11" ry="20" fill="none" stroke="#55505a" stroke-width="7"/>`).join('')}`+DAYS.map((d,i)=>{const x=80+i%3*214,y=216+(i/3|0)*198,n=i+1,mark=n===1?'Born':n===3?'Home':on&&n===7?'Shul':on&&n===8?'Brit':'',inn=`<path d="M${x} ${y}h206v190h-206z" fill="${n===1?'#f2e7c9':on&&n>6&&n<9?'#dfe6f4':'#fff'}" ${INK7s}/><text x="${x+103}" y="${y+46}" text-anchor="middle" font-size="33" font-weight="700" fill="#2a1c22">${d}</text>${mark?`<text x="${x+103}" y="${y+124}" text-anchor="middle" font-size="42" font-weight="700" fill="#7c4a8a">${mark}</text>`:''}`;
    return on||n===1?inn:thing7('d'+n,d,x,y,206,190,inn)}).join(''),[46,160,708,690]);
 S.t=640;await next(()=>nest('book'));if(gone())return;
 await tap7(K,'The twins are home.','I look up how they get their names.',['book'],{phone:'First I look up which day it is. Then I can tell everyone.'});if(gone())return;A.page();
 await pages7('#7c6bb0',[
  {b:'Peninei Halacha, Mishpacha 8:4',h:'When a brit is',t:'<p><b>On the eighth day</b>, and not before it or after it, even if it’s Shabbat.</p><p><b>The day he was born is day one.</b></p><p>If a baby isn’t well, his brit waits until he is.</p><small class="sr">The counting: Shulchan Aruch, Yoreh De’ah 262:4</small>'},
  {b:'Peninei Halacha, Mishpacha 8:6 and 8:11',h:'Who does what',t:'<p>The mitzvah is his father’s. He asks a <b>mohel</b>, who is trained, to do it for him.</p><p>A married couple bring the baby in: the <b>kvatters</b>.</p><p>He is laid on the <b>chair of Eliyahu</b>, and then on the lap of the <b>sandek</b>.</p>'},
  {b:'Peninei Halacha, Mishpacha 8:9',h:'What is said',t:`<p>The mohel says his bracha. Then the father says ${SHE8?'two: <b>Lehachniso</b>, to bring his son into the covenant of Avraham, and <b>Shehecheyanu</b>':'<b>Lehachniso</b>, to bring his son into the covenant of Avraham'}. Everyone answers.</p><p>There are brachot over a cup of wine, and in them the baby gets his <b>name</b>.</p>`},
  {b:'The siddur, and Berakhot 16:5',h:'Our daughter, and her mother',t:'<p>A girl gets her name <b>in shul, when the Torah is read</b>. Her father is called up, and the gabbai says a prayer with her name in it.</p><p>Her mother says <b>Hagomel</b> when she is strong again, with ten men there. She may say it at her son’s brit.</p>'}],'Close my book');if(gone())return;
 await next(()=>diary());if(gone())return;
 await tap7(K,'They were born on Tuesday. Which day is the brit?','',['d8'],Object.fromEntries([2,3,4,5,6,7,9].map(n=>['d'+n,`${n===9?'That':DAYS[n-1]} is the ${NTH[n]} day. I count Tuesday, when he was born, as day one.`])));if(gone())return;A.good(2);diary(1);
 await okay('Tuesday is the eighth day.','The Torah is read on Monday, so our daughter gets her name first.','Tell everyone');if(gone())return;
 nest('phone');await tap7(K,`I write to ${pal}.`,'',['phone'],{book:'I know the day now. I write the message.'});if(gone())return;cap('');
 await chatWith(pal,W?AV.friend:['E','#7a4a2c','ezra'],'Mazal tov! When is the brit?',[{th:'How do I say it?',o:[['You’re invited to the brit on Tuesday.','','Going to the meal at a brit is a mitzvah, and nobody should have to say no. So we only say when and where it is.'],['The brit is on Tuesday at nine, at our house.','Thank you for telling me. I’ll be there.']]}],'Put it away');if(gone())return;

 /* ================= 2. Monday, in shul: our daughter's name ================= */
 const shulW=up=>box7(1024,1536,shulInner('w',F().out||'')+`<image href="${IMG.shul3}" width="1024" height="1536" transform="translate(1024 3070) scale(-1 -1)"/>`/* the same floor again, below the painting */+(up?hold8('w_stand',250,1330,430,GIRL8,1)+`<g transform="translate(440 1336) scale(1.1)">${PRAM8}</g>`:stand7('w_stand',250,1330,430)+thing7('pram','The pram',330,1130,230,220,`<g transform="translate(440 1336) scale(1.1)">${PRAM8}</g>`+dot7(430,1230))),[90,850,520,520],1)||still();
 S.t=440;
 if(W){await next(()=>shulW(0));if(gone())return;
  await tap7(K,'Monday morning. The Torah is being read, and Daniel has been called up.','I pick up our daughter.',['pram'],{});if(gone())return;A.cloth();shulW(1);await wait(rewinding()?0:900);if(gone())return}
 else{await next(()=>shulView());if(gone())return;
  await okay('Monday morning. We take out the Torah, and the gabbai calls me up.','','Go up');if(gone())return;
  await next(()=>{view('bimah',600,'');Z=[660,400,440];shulFit();still()});if(gone())return;
  await sayIt('ali8');if(gone())return;await okay('The reader reads, and I read along quietly.','','Go on');if(gone())return;cap('');await sayIt('alj8');if(gone())return}
 await line8('The gabbai','מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ … הוּא יְבָרֵךְ אֶת הָאִשָּׁה הַיּוֹלֶדֶת רָחֵל … וְאֶת בִּתָּהּ שֶׁנּוֹלְדָה לָהּ לְמַזָּל טוֹב','Mi sheberach avoteinu … Hu yevarech et ha’ishah hayoledet Rachel … ve’et bitah shenoldah lah lemazal tov','May He who blessed our fathers … bless the mother, Rachel …, and her daughter, who was born to her with mazal tov.','Go on');if(gone())return;
 await line8('The gabbai',`וְיִקָּרֵא שְׁמָהּ בְּיִשְׂרָאֵל ${GIRL8[0]} בַּת דָּנִיֵּאל … לְגַדְּלָהּ לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים, וְנֹאמַר אָמֵן`,`veyikare shemah beYisrael ${GIRL8[1]} bat Daniel … legadlah leTorah ulechuppah ulema’asim tovim, venomar amen`,`and let her name be called in Israel ${GIRL8[1]} bat Daniel … May they bring her up to Torah, to the chuppah and to good deeds. And let us say, Amen.`);if(gone())return;
 if(!W){await next(()=>shulView());if(gone())return}A.good(3);
 await okay(`${GIRL8[1]}. Our daughter has her name.`,'“Mazal tov!”','Go home');if(gone())return;

 /* ================= 3. Tuesday, at home: the brit ================= */
 const H=400,Y=772,wm=W?'Daniel':'Me',
  /* who stands where. b: who has the baby. early: before the cup, with the chair of Eliyahu and the sandek */
  brit=(b,o={})=>{const has=(k,n,x,h=H)=>b===k?hold8(n,x,Y,h,BOY8):stand7(n,x,Y,h),P={},put8=(k,t,x,s,w=122)=>{P[k]=(o.tap||[]).includes(k)?thing7(k,t,x-w/2,Y-H-6,w,H+10,s+dot7(x,Y-H*.5)):s},early=!o.late;
   put8('pram','The pram',214,`<g transform="translate(${o.cupx?214:232} ${Y}) scale(-.86 .86)">${PRAM8}</g>`);
   put8('rach',W?'Me':'Rachel',100,has('rach','w_stand',100,H*.93));
   if(early){put8('mum',mum,350,has('mum','fw1',350,H*.95));put8('dad',W?'His father':'My father',464,has('dad','fm0',464));put8('dan',wm,590,has('dan',b==='dan'?'m_read':'m_stand',590));
    put8('eli','The chair of Eliyahu',722,ELI8(722,Y,b==='eli'),140);put8('ez','Ezra',822,stand7('ez3',826,Y-6,H),96);
    put8('rab','The Rabbi',944,`<ellipse cx="940" cy="${Y-4}" rx="86" ry="11" fill="#2a1408" opacity=".3"/>${pic('rb_sit',944-255*.3,Y-420,255*.6,420)}`+(b==='rab'?`<g transform="translate(928 ${Y-420*.3}) scale(.72)">${CUSH8(BOY8)}</g>`:''),140);
    put8('moh','The mohel',1070,o.moh?'':stand7('gm3',1070,Y,H));put8('chaz','The chazan',1160,o.wide?stand7('fm1',1168,Y,H):'')}
   else{put8('cup','The cup',o.cupx||826,CUP8(o.cupx||826,Y,o.wine),130);if(!o.cupx)put8('dan',wm,540,has('dan','m_stand',540));else put8('dan',wm,520,has('dan',b==='dan'?'m_read':'m_stand',520));
    put8('dad',W?'His father':'My father',670,o.cupx?'':has('dad','fm0',670));put8('chaz','The chazan',950,o.cupx?'':stand7('fm1',950,Y,H));put8('ez','Ezra',1075,o.cupx?'':stand7('ez3',1075,Y,H));put8('bro','Rachel’s brother',1165,o.cupx?'':stand7('fm2',1165,Y,H))}
   box7(1200,800,`<rect x="-1500" y="-1500" width="4200" height="1510" fill="#efe2cc"/><rect x="-1500" y="790" width="4200" height="1500" fill="#c9975f"/>${pic('home2',0,0,1200,800)}<path d="M0 800H1200M0 860H1200M0 930H1200" stroke="#a87845" stroke-width="3" opacity=".6"/>`
    +['pram','rach','mum','dad','dan','eli','ez','cup','chaz','bro','moh','rab'].map(k=>P[k]||'').join('')+(o.moh?stand7('gm3',930,Y+34,H+20):'')+(o.wide?stand7('gm0',700,900,H)+stand7('gm1',560,900,H)+stand7('gm2',1010,900,H)+stand7('fm2',440,900,H):''),o.box||[30,350,640,440],1);still()},
  L=[28,350,640,440],MID=[400,350,660,450],R=[560,350,640,450],C=[480,350,640,440];
 S.t=540;await next(()=>brit('rach',{wide:1,box:[10,340,1180,570]}));if(gone())return;
 await okay('Tuesday, nine o’clock. Ten men have come, and everyone stands.','Only the Rabbi sits. He’s the sandek.','Go on');if(gone())return;
 /* the kvatters */
 if(W){brit('rach',{box:L,tap:['mum']});await tap7(K,'Daniel’s mother and father are the kvatters.','I give our son to her.',['mum'],{});if(gone())return;A.cloth();brit('mum',{box:L});await wait(rewinding()?0:1100);if(gone())return}
 else{brit('mum',{box:L});await okay('My mother takes our son from Rachel. She and my father are the kvatters.','','Go on');if(gone())return}
 A.cloth();brit('dad',{box:L});await okay(`She gives him to ${W?'her husband':'my father'}, who brings him in.`,'Everyone says: Blessed is he who comes.','“Baruch haba”');if(gone())return;
 if(!W){brit('dad',{box:[280,350,640,440],tap:['dad','ez']});await tap7(K,'I take him from my father.','',['dad'],{ez:'First I take our son from my father.'});if(gone())return;A.cloth();
  brit('dan',{box:MID,tap:['ez','rab']});await tap7(K,'Ezra will put him on the chair of Eliyahu.','I give him to Ezra.',['ez'],{rab:'The Rabbi is the sandek, and he holds him later. First comes the chair of Eliyahu.'});if(gone())return}
 else{brit('dan',{box:MID});await okay('He gives him to Daniel, and Daniel gives him to Ezra.','','Go on');if(gone())return}
 A.cloth();brit('eli',{box:MID});await wait(rewinding()?0:900);if(gone())return;
 await line8('Ezra lays him on the chair, and the mohel says','זֶה הַכִּסֵּא שֶׁל אֵלִיָּהוּ הַנָּבִיא זָכוּר לַטּוֹב','Zeh hakisei shel Eliyahu haNavi, zachur latov','This is the chair of Eliyahu the prophet, who is remembered for good.','Go on');if(gone())return;
 if(!W){brit('eli',{box:R,tap:['rab','moh']});await tap7(K,'I pick him up. Whose lap do I lay him on?','',['rab'],{moh:'That’s the mohel. He stands.'});if(gone())return;A.cloth();
  brit('rab',{box:R,tap:['moh','ez']});await tap7(K,'The mitzvah is mine, because I’m his father. Who do I ask to do it for me?','',['moh'],{ez:'Ezra isn’t trained for it. A mohel is.'});if(gone())return;
  brit('rab',{box:R,moh:1});await okay('I stand beside the mohel.','','“Please do it for me”');if(gone())return}
 else{brit('rab',{box:R});await okay('Daniel lays him on the Rabbi’s lap, and asks the mohel to do the mitzvah for him.','','Go on');if(gone())return;brit('rab',{box:R,moh:1})}
 await line8('The mohel',BA+', אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל הַמִּילָה',BAt+', asher kideshanu bemitzvotav vetzivanu al hamilah','Blessed are You, Hashem our God, King of the universe, who made us holy with His mitzvot and commanded us about the brit.');if(gone())return;
 if(W){await line8('Daniel',BA+', אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַכְנִיסוֹ בִּבְרִיתוֹ שֶׁל אַבְרָהָם אָבִינוּ',BAt+', asher kideshanu bemitzvotav vetzivanu lehachniso bivrito shel Avraham avinu','Blessed are You, Hashem our God, King of the universe, who made us holy with His mitzvot and commanded us to bring him into the covenant of Avraham, our father.');if(gone())return;
  if(SHE8){await line8('Daniel',BA+', שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה',BAt+', shehecheyanu vekiyemanu vehigi’anu lazman hazeh','Blessed are You, Hashem our God, King of the universe, who has kept us alive, sustained us, and brought us to this time.');if(gone())return}
  cap('');await sayIt('kesh8');if(gone())return}
 else{cap('');await sayIt('brit8');if(gone())return;if(SHE8){await sayIt('shem8');if(gone())return}
  await line8('Everyone answers','אָמֵן. כְּשֵׁם שֶׁנִּכְנַס לַבְּרִית, כֵּן יִכָּנֵס לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים','Amen. Keshem shenichnas labrit, ken yikanes leTorah ulechuppah ulema’asim tovim','Amen. Just as he has come into the covenant, so may he come to Torah, to the chuppah and to good deeds.','Go on');if(gone())return}
 /* the cup, and his name */
 await next(()=>brit('dad',{late:1,box:C,tap:W?[]:['cup','dad']}));if(gone())return;
 if(W){await okay('The brit is done. Daniel’s father holds our son, and the chazan says the brachot.','Daniel fills the cup for him.','Go on');if(gone())return}
 else{await tap7(K,'The brit is done. My father holds our son, and the chazan says the brachot.','I fill the cup for him.',['cup'],{dad:'My father holds him until the brachot are finished. The cup is empty.'});if(gone())return}
 A.pour&&A.pour();brit('dad',{late:1,wine:1,box:C});await wait(rewinding()?0:900);if(gone())return;
 await line8('The chazan',BA+', בּוֹרֵא פְּרִי הַגָּפֶן',BAt+', borei peri hagafen','Blessed are You, Hashem our God, King of the universe, who creates the fruit of the vine.');if(gone())return;
 await line8('The chazan','אֲשֶׁר קִדַּשׁ יְדִיד מִבֶּטֶן … בָּרוּךְ אַתָּה ה׳, כּוֹרֵת הַבְּרִית','asher kidash yedid mibeten … Baruch atah Hashem, koret habrit','who made the beloved one holy from before his birth … Blessed are You, Hashem, who makes the covenant.');if(gone())return;
 brit('dad',{late:1,wine:1,box:C});await okay('The chazan: “What is his name?”',W?`Daniel: “${BOY8[1]} ben Daniel.”`:'',W?'Go on':`“${BOY8[1]} ben Daniel”`);if(gone())return;
 await line8('The chazan',`קַיֵּם אֶת הַיֶּלֶד הַזֶּה לְאָבִיו וּלְאִמּוֹ, וְיִקָּרֵא שְׁמוֹ בְּיִשְׂרָאֵל ${BOY8[0]} בֶּן דָּנִיֵּאל … זֶה הַקָּטֹן גָּדוֹל יִהְיֶה`,`kayem et hayeled hazeh le’aviv ule’imo, veyikare shemo beYisrael ${BOY8[1]} ben Daniel … Zeh hakatan gadol yihyeh`,`Keep this child for his father and mother, and let his name be called in Israel ${BOY8[1]} ben Daniel … May this little one grow to be great.`,'Go on');if(gone())return;A.good(4);
 /* the cup for his mother, and Hagomel */
 await next(()=>brit('dan',{late:1,wine:1,cupx:376,box:L,tap:W?['cup']:['rach']}));if(gone())return;
 if(W){await tap7(K,`${BOY8[1]}. The chazan drinks, and sends the cup to me.`,'I drink from it too.',['cup'],{});if(gone())return;A.pour&&A.pour()}
 else{await tap7(K,`${BOY8[1]}. The chazan drinks, and the cup goes to his mother.`,'I take it to Rachel.',['rach'],{});if(gone())return;A.pour&&A.pour()}
 brit('rach',{late:1,cupx:376,box:L});
 if(W){await okay('Daniel gives me our son.','Ten men are still here, so now I say Hagomel.','Say it');if(gone())return;cap('');await sayIt('gom8');if(gone())return;
  await line8('Everyone answers','אָמֵן. מִי שֶׁגְּמָלֵךְ כָּל טוֹב, הוּא יִגְמְלֵךְ כָּל טוֹב, סֶלָה','Amen. Mi shegemalech kol tov, Hu yigmelech kol tov, selah','Amen. May He who has done all good to you go on doing all good to you, selah.','Go on');if(gone())return}
 else{await okay('Rachel drinks from it, and I give her our son.','Ten men are still here, so now she says Hagomel.','Listen');if(gone())return;
  await line8('Rachel',BA+', הַגּוֹמֵל לְחַיָּבִים טוֹבוֹת, שֶׁגְּמָלַנִי כָּל טוֹב',BAt+', hagomel lechayavim tovot, shegemalani kol tov','Blessed are You, Hashem our God, King of the universe, who does good to those who don’t deserve it, and who has done all good to me.','Amen');if(gone())return;cap('');await sayIt('goa8');if(gone())return}

 /* ================= 4. the meal. The painting is an evening with a suitcase in it, so the window is made lighter and the pram stands at the suitcase ================= */
 const over=`<path d="M4 42L104 92V398L4 470Z" fill="#8fc0d8" opacity=".62" style="mix-blend-mode:screen"/><g transform="translate(188 944) scale(-1.28 1.28)">${PRAM8}</g>`;
 S.t=585;await next(()=>{const[w,h]=META.ml_many;easel(w,h,450,pic('ml_many',0,0,w,h)+over);Z=[455,560,800];shulFit()});if(gone())return;
 const r=await meal({at:'many',bread:'loaf',food:['salad','yoghurt'],men:3,ten:1,lead:'Uncle Norman',mayim:'Uncle Norman',teach:1,k:K,over,talk:[['Uncle Norman: “Which of them is which?”','',`“${BOY8[1]} has the blue hat”`]]});if(gone()||(r&&r.left))return;
 return 1}
