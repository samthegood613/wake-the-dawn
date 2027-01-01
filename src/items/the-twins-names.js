/* ===== THE TWINS GET THEIR NAMES: our daughter in shul, and our son at his brit =====
   The last part of the twins' chapter (the-twins.js calls it). Sam, 1 January 2027: "I want the player to choose the names. Also name the daughter on Shabbat so everyone's there",
   and on Shehecheyanu at the brit, "He says it". So: born on Tuesday, home on Thursday, her name on Shabbat in shul, and the brit on Tuesday, the eighth day.
   The names are a fixed list, NAMES8, and nobody else in the game has one of them. What I choose is kept in dawn_names8_<who> as two numbers, and is used everywhere afterwards.
   Peninei Halacha has nothing on how parents choose a name, or on keeping it to themselves until then, so nothing is said about it.
   Peninei Halacha, Mishpacha 8. 8:4 on the eighth day, not before and not after, even on Shabbat, and later if the baby isn't well. 8:6 the mitzvah is his father's, and
   he asks an expert to do it for him. 8:9 ten men, everyone stands, good clothes; the mohel's bracha, and then the father's two, Lehachniso and Shehecheyanu ("כל יוצאי אשכנז"); then the
   brachot over wine, and in them he gets his name. 8:10 a meal that is itself a mitzvah, and why I say when and where and don't invite anyone. 8:11 the sandek, the chair of
   Eliyahu, whoever holds the baby for the brachot, whoever says them (often a chazan), and the kvatters: a married couple, and she takes him from his mother and gives
   him to her husband, who brings him to the father.
   The day of the birth is day one: Shulchan Aruch, Yoreh De'ah 262:4. All answer "keshem shenichnas": Kitzur Shulchan Aruch 163:2, and the father puts him on the
   sandek's lap: 163:1. Berakhot 16:5: a mother says Hagomel once she is strong again, usually after seven days, in shul after the
   reading of the Torah if that suits her, or before the ten men at her son's brit. Shabbat is only the fifth day, so Rachel says it at the brit, a full seven days after the birth.
   Peninei Halacha has nothing on naming a girl. That she is named in shul when the Torah is read, and all the Hebrew here, are from the Koren siddur (Ashkenaz), on Sefaria:
   the prayer with her name is in its Shabbat Torah reading. Peninei Halacha, Shabbat 5:6: seven are called up on Shabbat. The blessing of the children is in the
   same siddur, before Shalom Aleichem: "On the evenings of Shabbat and Yom Tov, many have the custom to bless their children". I found nothing on it in Peninei Halacha, Shabbat.
   Sam, 1 January 2027: "When the twins are born and we have Shabbat we bless them on Friday night and have help to push the pram to shul". There's no eruv in our neighbourhood (Sam).
   Shabbat 21:13 "אסור לשאת תינוק שאינו יכול ללכת ברשות הרבים או כרמלית", and of a wheelchair, in the same line, "ולצורך מצווה ולצורך גדול מותר לבקש מגוי שיוליך את הנכה בכסאו". 25:4 the same for wine for
   Kiddush and siddurim for shul. 25:1 asking before Shabbat is no more lenient than asking on it, so the permission is the mitzvah. 9:11 it is for a rare need, "אבל אסור להשתית את סדרי השבת על
   היתרים כאלה", so the book says that it isn't for every week. Pieter, who pushes the pram, lives next door. Nothing medical is shown or said: the mohel stands with his back to us.
   Drawn here: the baskets, the baby on a cushion, the chair of Eliyahu, the diary. The people are the guests from the wedding. The briefs are in the report */
const BOY8=['','','#7fa9c9','#f2e7c9'],GIRL8=['','','#d9a441','#cfe0c6'],
 /* [the name, how it's said, who had it or what it means]. Shmuel II 7:2. Melachim I 5:11. Shmuel I 18:1. Shoftim 6 to 8. Melachim I 19:19. Rut 2. Tehillim 50 and 73 to 83. Shemot 31:2.
    Devorah: Shoftim 4:4. Chana: Shmuel I 1, and Berakhot 31a. Avigayil: Shmuel I 25. Yael: Shoftim 4. Hadassah: Esther 2:7. Rivka: Bereishit 24 */
 NAMES8={b:[['נָתָן','Natan','A prophet in King David’s time.'],['אֵיתָן','Eitan','It means strong and lasting.'],['יוֹנָתָן','Yonatan','King Shaul’s son, David’s friend.'],['גִּדְעוֹן','Gidon','He won with three hundred men.'],['אֱלִישָׁע','Elisha','The prophet after Eliyahu.'],['בֹּעַז','Boaz','The farmer in the book of Rut.'],['אָסָף','Asaf','A Levi. Twelve psalms are his.'],['בְּצַלְאֵל','Betzalel','He made the ark and the Menorah.']],
  g:[['תָּמָר','Tamar','It means a date palm.'],['דְּבוֹרָה','Devorah','A prophet and a judge.'],['חַנָּה','Chana','We learn how to daven from her.'],['אֲבִיגַיִל','Avigayil','King David’s wife.'],['יָעֵל','Yael','It means a mountain goat.'],['הֲדַסָּה','Hadassah','Queen Esther’s other name.'],['רִבְקָה','Rivka','She gave water to ten camels.'],['שׁוֹשַׁנָּה','Shoshana','It means a lily.']]},
 KOH8=[['יְבָרֶכְךָ ה׳ וְיִשְׁמְרֶךָ','Yevarechecha Hashem veyishmerecha','May Hashem bless you and guard you.'],['יָאֵר ה׳ פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ','Ya’er Hashem panav eilecha vichuneka','May Hashem shine His face on you, and be kind to you.'],['יִשָּׂא ה׳ פָּנָיו אֵלֶיךָ, וְיָשֵׂם לְךָ שָׁלוֹם','Yisa Hashem panav eilecha, veyasem lecha shalom','May Hashem turn His face to you, and give you peace.']],
 name8=(who,k,i)=>{const n=NAMES8[k][i]||NAMES8[k][0];[who[0],who[1]]=n},
 /* a page of the book of names. I tap a name, and then say that it's the one. Gives back its number */
 pageOfNames=(k,h)=>kept(()=>new Promise(f=>{let on8=-1;cap('');panel(`<div class="page pg7 nm8" style="--c:#4e7a5a"><small>A book of names</small><h3>${h}</h3><div>${NAMES8[k].map(([he,n,t],i)=>`<button data-nm="${i}" aria-pressed="false"><span class="he">${he}</span><b>${n}</b><i>${t}</i></button>`).join('')}</div></div><button class="btn" data-ch disabled>Tap a name</button>`,0);document.body.className='pan sh';shulFit&&shulFit();
  on('[data-nm]',b=>{on8=+b.dataset.nm;A.tick();$$('#panel [data-nm]').forEach(e=>e.setAttribute('aria-pressed',e===b));const c=$('#panel [data-ch]');c.disabled=false;c.textContent=NAMES8[k][on8][1]});
  on('[data-ch]',()=>{if(on8<0)return;A.page();$('#panel').innerHTML='';f(on8)})}));
Object.assign(SAY,{
 ali8:{plain:1,n:'My aliyah',he:'עלייה לתורה',part:['I call, everyone answers, and I say their answer after them.','Then the bracha before the reading.'],ph:[['בָּרְכוּ אֶת ה׳ הַמְבֹרָךְ','Barchu et Hashem hamevorach','Bless Hashem, who is blessed.'],['בָּרוּךְ ה׳ הַמְבֹרָךְ לְעוֹלָם וָעֶד','Baruch Hashem hamevorach le’olam va’ed','Blessed is Hashem, who is blessed for ever.'],
  [BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['אֲשֶׁר בָּחַר בָּנוּ מִכָּל הָעַמִּים וְנָתַן לָנוּ אֶת תּוֹרָתוֹ','asher bachar banu mikol ha’amim venatan lanu et Torato','who chose us from all the peoples and gave us His Torah.'],['בָּרוּךְ אַתָּה ה׳ נוֹתֵן הַתּוֹרָה','Baruch atah Hashem, noten haTorah','Blessed are You, Hashem, giver of the Torah.']]},
 alj8:{plain:1,n:'After the reading',he:'ברכה אחרונה',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['אֲשֶׁר נָתַן לָנוּ תּוֹרַת אֱמֶת וְחַיֵּי עוֹלָם נָטַע בְּתוֹכֵנוּ','asher natan lanu Torat emet vechayei olam nata betocheinu','who gave us the Torah of truth, and planted everlasting life among us.'],['בָּרוּךְ אַתָּה ה׳ נוֹתֵן הַתּוֹרָה','Baruch atah Hashem, noten haTorah','Blessed are You, Hashem, giver of the Torah.']]},
 brit8:{plain:1,n:'Lehachniso',he:'להכניסו',part:'The mohel does the mitzvah for me, and I say this bracha.',ph:[B1,K1,['לְהַכְנִיסוֹ בִּבְרִיתוֹ שֶׁל אַבְרָהָם אָבִינוּ','lehachniso bivrito shel Avraham avinu','to bring him into the covenant of Avraham, our father.']]},
 shem8:{plain:1,n:'Shehecheyanu',he:'שהחיינו',ph:SAY.sheh8?SAY.sheh8.ph:[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who has kept us alive, sustained us, and brought us to this time.']]},
 kesh8:{plain:1,n:'We all answer',he:'כשם שנכנס',ph:[['אָמֵן. כְּשֵׁם שֶׁנִּכְנַס לַבְּרִית','Amen. Keshem shenichnas labrit','Amen. Just as he has come into the covenant,'],['כֵּן יִכָּנֵס לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים','ken yikanes leTorah ulechuppah ulema’asim tovim','so may he come to Torah, to the chuppah and to good deeds.']]},
 bg8:{plain:1,n:'I bless our daughter',he:'ברכת הבנים',part:['My hands are on her head.','Then the blessing of the Kohanim.'],ph:[['יְשִׂימֵךְ אֱלֹהִים כְּשָׂרָה רִבְקָה רָחֵל וְלֵאָה','Yesimech Elohim keSarah, Rivkah, Rachel veLeah','May God make you like Sarah, Rivkah, Rachel and Leah.'],...KOH8]},
 bb8:{plain:1,n:'I bless our son',he:'ברכת הבנים',part:['My hands are on his head.','Then the blessing of the Kohanim.'],ph:[['יְשִׂמְךָ אֱלֹהִים כְּאֶפְרַיִם וְכִמְנַשֶּׁה','Yesimcha Elohim ke’Efrayim vechi’Menashe','May God make you like Efrayim and Menashe.'],...KOH8]},
 gom8:{plain:1,n:'Hagomel',he:'הגומל',part:'I’m strong again, and ten men are here.',ph:[B1,['הַגּוֹמֵל לְחַיָּבִים טוֹבוֹת','hagomel lechayavim tovot','who does good to those who don’t deserve it,'],['שֶׁגְּמָלַנִי כָּל טוֹב','shegemalani kol tov','and who has done all good to me.']]},
 goa8:{plain:1,n:'We all answer her',ph:[['אָמֵן. מִי שֶׁגְּמָלֵךְ כָּל טוֹב','Amen. Mi shegemalech kol tov','Amen. May He who has done all good to you'],['הוּא יִגְמְלֵךְ כָּל טוֹב, סֶלָה','Hu yigmelech kol tov, selah','go on doing all good to you, selah.']]}});
PAGES.ali8=[2,3];PAGES.bg8=PAGES.bb8=[1,3];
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

/* the pram with the two of them in it, or only our son, facing right (or left), its wheels at x,y */
const TWINP8=(x,y,k,one,left)=>`<g transform="translate(${x} ${y}) scale(${left?k:-k} ${k})">${[[2,BOY8],[46,GIRL8]].slice(0,one?1:2).map(([q,[,,a]])=>`<ellipse cx="${q}" cy="-106" rx="21" ry="20" fill="#f0c3a0" ${INK7s}/><path d="M${q-22} -108Q${q-20} -130 ${q} -130Q${q+20} -130 ${q+22} -108Q${q} -118 ${q-22} -108Z" fill="${a}" ${INK7s}/>`).join('')}${PRAM8}</g>`,
 /* Pieter from next door, 250 tall, facing right. push: both hands out in front of him, on the handle */
 PIET8=(x,y,k,push)=>{const arm=(a,c)=>`<path d="${a}" fill="none" stroke="#3a2417" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path d="${a}" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`,hand=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="8" fill="#e9b692" ${INK7s}/>`;
  return`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="4" cy="-2" rx="52" ry="7" fill="#2a1408" opacity=".3"/>${push?arm('M10 -184L36 -146L62 -116','#35685b')+hand(70,-112):''}
   <path d="M-22 -118L-30 -8H-6L4 -112Z" fill="#46587a" ${INK7s}/><path d="M-8 -118L14 -8H38L24 -118Z" fill="#53688f" ${INK7s}/><path d="M-32 -12H-4Q12 -8 12 0H-32ZM12 -12H40Q56 -8 56 0H12Z" fill="#6a452c" ${INK7s}/>
   <path d="M-28 -108Q-36 -188 -12 -202Q4 -208 20 -200Q32 -182 29 -108Q0 -100 -28 -108Z" fill="#3f7a6a" ${INK7s}/><path d="M-28 -118Q0 -110 29 -118" fill="none" stroke="#2c5a4d" stroke-width="3"/>
   <path d="M-6 -202L2 -214H16L20 -198Q8 -190 -6 -202Z" fill="#fffdf6" ${INK7s}/><path d="M-18 -232Q-18 -252 6 -252Q30 -252 29 -230Q36 -222 29 -219Q28 -204 10 -203Q-14 -204 -18 -232Z" fill="#e9b692" ${INK7s}/>
   <path d="M-19 -240Q-24 -222 -12 -212Q-6 -218 -4 -236Z" fill="#b9bcc2" ${INK7s}/><path d="M-22 -240Q-16 -262 8 -261Q28 -259 40 -242Q20 -247 -22 -240Z" fill="#7c6a54" ${INK7s}/><ellipse cx="-3" cy="-226" rx="5" ry="7" fill="#e3a982" ${INK7s}/>
   <circle cx="19" cy="-230" r="7" fill="#ffffff66" stroke="#3a2417" stroke-width="2"/><path d="M12 -231L1 -229" stroke="#3a2417" stroke-width="2"/><circle cx="20" cy="-230" r="2" fill="#3a2417"/><path d="M14 -212q6 4 12 0" fill="none" stroke="#a5644a" stroke-width="2.5" stroke-linecap="round"/>
   ${push?arm('M-4 -184L20 -142L58 -114','#3f7a6a')+hand(67,-110):arm('M0 -184L-4 -146L6 -112','#3f7a6a')+hand(8,-102)}</g>`},
 /* close up: a twin lying in the basket, seen from behind its hood, and my two hands coming down on to the hat */
 BLESS8=([,,a,b])=>{const W1=S.who==='w',[w,h]=META.hR,W=126,H=W*h/w,y=416;return`<g transform="translate(400 760) scale(1.9)"><path d="M-138 -96Q-150 -190 -76 -214H76Q150 -190 138 -96Z" fill="#fffdf6" ${INK7}/>${BABE8(a,b)}<path d="M-140 -104Q0 -66 140 -104Q138 8 96 22H-96Q-138 8 -140 -104Z" fill="#d9b57c" ${INK7}/><path d="M-128 -62Q0 -28 128 -62M-116 -24Q0 6 116 -24" fill="none" stroke="#a87c42" stroke-width="5" stroke-dasharray="16 9"/><path d="M-142 -110Q0 -70 142 -110V-88Q0 -48 -142 -88Z" fill="#fffdf6" ${INK7s}/></g>${[['hR',342,-8],['hL',458,8]].map(([n,x,t])=>`<path d="M${x+t*1.6-36} ${y-H+14}L${x+t*34-64} -900H${x+t*34+64}L${x+t*1.6+36} ${y-H+14}Z" fill="${W1?'#e6d9bd':'#fffefa'}" ${INK7}/><g transform="rotate(${180+t} ${x} ${y-H/2})">${pic(n,x-W/2,y-H,W,H)}</g>`).join('')}`};

/* somebody's words, in smaller letters on a small phone */
const line8=(who,...a)=>lineW(`<span class="w8">${who}</span>`,...a);
document.head.insertAdjacentHTML('beforeend','<style>@media(max-height:620px){.page.wdp:has(.w8){padding:7px 12px!important}.wdp:has(.w8) .he{font-size:20px;line-height:1.32;margin:1px 0}.wdp:has(.w8) p:not(.he){font-size:14px;line-height:1.25;margin:3px 0}}.page.nm8{padding-left:16px;padding-right:10px}.nm8>div{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding-bottom:8px}.nm8 button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;min-height:64px;padding:3px 6px 6px;border:2px solid #cdb98e;border-radius:12px;background:#fffdf6;color:#33261a;text-align:center}.nm8 button[aria-pressed=true]{border-color:#4e7a5a;background:#dfeedd}.nm8 b{font-size:16px;line-height:1.2}.nm8 .he{font-size:22px;line-height:1.25;margin:0}.nm8 i{font-style:normal;font-size:13px;line-height:1.2}@media(max-height:620px){.nm8 small{display:none}.page.nm8{padding-top:5px}.nm8>div{gap:4px;padding-bottom:4px}.nm8 button{min-height:56px;padding:0 3px 2px}.nm8 b{font-size:14.5px;line-height:1.1}.nm8 .he{font-size:18px;line-height:1.2}.nm8 i{font-size:12px;line-height:1.1}}</style>');

async function twinsNamed(gone,next,us){const W=S.who==='w',K='twins',mum=W?'Daniel’s mother':'My mother',dad=W?'his father':'my father',pal=W?'Noa':'Ezra';let q;
 /* the picture keeps its size behind a page of words, and doesn't shrink into the corner */
 const still=()=>{const fit=shulFit;shulFit=()=>{if($('#panel').offsetHeight<vh*.45)fit()}};
 /* ================= 1. at home: what has to be known, the day, and a message ================= */
 const room=(inner,fit)=>box7(800,920,`<rect x="-2000" y="-2000" width="4800" height="2560" fill="#f3e6cf"/><rect x="-2000" y="560" width="4800" height="2500" fill="#c49a68"/>${[620,700,800,930].map(y=>`<path d="M-2000 ${y}H2800" stroke="#9c7443" stroke-width="3" opacity=".6"/>`).join('')}<path d="M-2000 548H2800V566H-2000Z" fill="#fff6e2" ${INK7s}/>`+inner,fit)||still(),
  tal8=(x,y,h)=>IMG.m_tal&&LS.get('tal','b')==='b'?stand7('m_tal',x,y,h*470/440):stand7('m_stand',x,y,h)+tallitOn(x,y,h,1),
  /* at home with the two baskets. on: what I'm to tap. o.nm: their names, by the baskets. o.night: Friday night, with the candles lit and no telephone, and a twin to tap. o.done: who has been blessed */
  nest=(on,o={})=>{const sp=(k,x)=>on===k?dot7(x,340):'',wx=W?345:457,mx=W?457:345;return room(`<path d="M40 70H330V330H40Z" fill="#dff0f6" ${INK7}/><clipPath id="wn8"><path d="M52 82H318V318H52Z"/></clipPath><image clip-path="url(#wn8)" href="${IMG.view}" x="-20" y="60" width="420" height="280" preserveAspectRatio="none"/>${o.night?'<path d="M52 82H318V318H52Z" fill="#141a45" opacity=".72"/>':''}<path d="M185 76V324M40 70H330V330H40Z" fill="none" stroke="#b98957" stroke-width="14"/>
   <path d="M374 392H780V414H374Z" fill="#b98957" ${INK7}/><path d="M410 414v34M744 414v34" stroke="#7a4a22" stroke-width="10"/>`+stand7('w_stand',wx,862,372)+stand7('m_stand',mx,862,400)
   +thing7('names','The book of names',380,262,126,134,`<ellipse cx="443" cy="388" rx="54" ry="8" fill="#3a2010" opacity=".28"/><path d="M392 284Q392 276 400 276H484Q494 276 494 286V390H400Q392 390 392 382Z" fill="#4e7a5a" ${INK7}/><path d="M406 276V390" stroke="#33563e" stroke-width="5"/><path d="M416 304H484V344H416Z" fill="#fff6e2" ${INK7s}/><text x="450" y="331" text-anchor="middle" font-size="19" font-weight="700" fill="#2a1c22">Names</text>`+sp('names',450))
   +thing7('book','My siddur and my books',512,262,126,134,prop7('o_siddur',574,394,104)+sp('book',574))+(o.night?prop7('sh_candles1',706,394,96):thing7('phone','My phone',648,262,126,134,prop7('phone',712,394,112)+sp('phone',712)))
   +[['boy','Our son',150,BOY8],['girl','Our daughter',646,GIRL8]].map(([k,t,x,w])=>{const c=BASK8(x,750,.82,w);return o.night&&!o.done[k]?thing7(k,t,x-116,530,232,330,c+dot7(x,760)):c}).join('')+(o.nm?tag7(150,842,BOY8[1],36)+tag7(646,842,GIRL8[1],36):''),[30,255,750,620])},
  DAYS=['Tuesday','Wednesday','Thursday','Friday','Shabbat','Sunday','Monday','Tuesday','Wednesday'],NTH=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth'],
  diary=on=>room(`<path d="M52 196H748V838H52Z" fill="#7c6bb0" ${INK7}/><path d="M66 184H734V820H66Z" fill="#fffdf6" ${INK7}/>${[0,1,2].map(i=>`<ellipse cx="${200+i*200}" cy="184" rx="11" ry="20" fill="none" stroke="#55505a" stroke-width="7"/>`).join('')}`+DAYS.map((d,i)=>{const x=80+i%3*214,y=216+(i/3|0)*198,n=i+1,mark=n===1?'Born':n===3?'Home':on&&n===5?'Shul':on&&n===8?'Brit':'',inn=`<path d="M${x} ${y}h206v190h-206z" fill="${n===1?'#f2e7c9':on&&(n===5||n===8)?'#dfe6f4':'#fff'}" ${INK7s}/><text x="${x+103}" y="${y+46}" text-anchor="middle" font-size="33" font-weight="700" fill="#2a1c22">${d}</text>${mark?`<text x="${x+103}" y="${y+124}" text-anchor="middle" font-size="42" font-weight="700" fill="#7c4a8a">${mark}</text>`:''}`;
    return on||n===1?inn:thing7('d'+n,d,x,y,206,190,inn)}).join(''),[46,160,708,690]);
 S.t=640;await next(()=>nest('book'));if(gone())return;
 await tap7(K,'The twins are home.','I look up how they get their names.',['book'],{phone:'First I look up which day it is. Then I can tell everyone.',names:'First I look up when each of them gets a name.'});if(gone())return;A.page();
 await pages7('#7c6bb0',[
  {b:'Peninei Halacha, Mishpacha 8:4',h:'When a brit is',t:'<p><b>On the eighth day</b>, and not before it or after it, even if it’s Shabbat.</p><p><b>The day he was born is day one.</b></p><p>If a baby isn’t well, his brit waits until he is.</p><small class="sr">The counting: Shulchan Aruch, Yoreh De’ah 262:4</small>'},
  {b:'Peninei Halacha, Mishpacha 8:6 and 8:11',h:'Who does what',t:'<p>The mitzvah is his father’s. He asks a <b>mohel</b>, who is trained, to do it for him.</p><p>A married couple bring the baby in: the <b>kvatters</b>.</p><p>He is laid on the <b>chair of Eliyahu</b>, and then on the lap of the <b>sandek</b>.</p>'},
  {b:'Peninei Halacha, Mishpacha 8:9',h:'What is said',t:'<p>The mohel says his bracha. Then the father says two: <b>Lehachniso</b>, to bring his son into the covenant of Avraham, and <b>Shehecheyanu</b>. Everyone answers.</p><p>There are brachot over a cup of wine, and in them the baby gets his <b>name</b>.</p>'},
  {b:'The siddur, and Berakhot 16:5',h:'Our daughter, and her mother',t:'<p>A girl gets her name <b>in shul, when the Torah is read</b>. Her father is called up, and the gabbai says a prayer with her name in it.</p><p>Her mother says <b>Hagomel</b> when she is strong again, usually after seven days. She says it with ten men there, in shul or at her son’s brit.</p>'}],'Close my book');if(gone())return;
 await next(()=>diary());if(gone())return;
 await tap7(K,'They were born on Tuesday. Which day is the brit?','',['d8'],Object.fromEntries([2,3,4,5,6,7,9].map(n=>['d'+n,`${n===9?'That':DAYS[n-1]} is the ${NTH[n]} day. I count Tuesday, when he was born, as day one.`])));if(gone())return;A.good(2);diary(1);
 await okay('Tuesday is the eighth day.','Our daughter gets her name on Shabbat, when everyone is in shul.','Choose their names');if(gone())return;
 /* the names, hers first because hers is first in shul */
 nest('names');await tap7(K,W?'Daniel and I choose their names.':'Rachel and I choose their names.','',['names'],{book:'I’ve looked up the days. Now the names.',phone:'First we choose the names.'});if(gone())return;A.page();
 const g8=await pageOfNames('g','A name for our daughter');if(gone())return;name8(GIRL8,'g',g8);const b8=await pageOfNames('b','A name for our son');if(gone())return;name8(BOY8,'b',b8);LS.set('names8_'+S.who,{g:g8,b:b8});
 nest('',{nm:1});await okay(`${GIRL8[1]} and ${BOY8[1]}.`,'','Tell everyone the days');if(gone())return;
 nest('phone');await tap7(K,`I write to ${pal}.`,'',['phone'],{book:'I know the days now. I write the message.',names:'We’ve chosen their names. I write the message.'});if(gone())return;cap('');
 await chatWith(pal,W?AV.friend:['E','#7a4a2c','ezra'],'Mazal tov! When is the brit?',[{th:'How do I say it?',o:[['You’re invited to the brit on Tuesday.','','Going to the meal at a brit is a mitzvah, and nobody should have to say no. So we only say when and where it is.'],['Our daughter gets her name in shul on Shabbat. The brit is on Tuesday at nine, at our house.','Thank you for telling me. I’ll be there for both.']]}],'Put it away');if(gone())return;

 /* ================= 2. Friday: how the twins come to shul, and Pieter next door ================= */
 const street8=(x='')=>box7(1190,898,street7()+x,[170,500,800,370],1)||still(),meS=(x,y,h)=>stand7(W?'w_stand':'m_stand',x,y,h*(W?.93:1));
 S.t=600;await next(()=>nest('book'));if(gone())return;
 await tap7(K,'Friday. Tomorrow we all go to shul, and the twins come too.','I look up the pram.',['book'],{names:'We’ve chosen their names. I look in my other book.',phone:'First I look up the pram.'});if(gone())return;A.page();
 await pages7('#7c6bb0',[
  {b:'Peninei Halacha, Shabbat 21:13 and 25:4',h:'A pram on Shabbat',t:'<p>There’s no eruv here, so on Shabbat I don’t carry a baby in the street, and I don’t push a pram.</p><p>Going to shul to name our daughter is a mitzvah. <b>For a mitzvah I may ask somebody who isn’t Jewish to push it.</b></p><p>That’s for a special day. It isn’t a plan for every week.</p><small class="sr">Not for every week: Shabbat 9:11</small>'},
  {b:'The siddur, for Friday night',h:'Blessing our children',t:'<p>Many bless their children on Friday night, before Shalom Aleichem and Kiddush.</p><p>I put both hands on my child’s head, and say the words for a girl or for a boy. Then I say the blessing of the Kohanim.</p>'}],'Close my book');if(gone())return;
 await next(()=>street8(meS(390,846,262)+thing7('piet','Pieter',590,566,120,286,`<g transform="translate(1300 0) scale(-1 1)">${PIET8(650,846,1)}</g>`+dot7(650,712))));if(gone())return;
 await tap7(K,'Pieter lives next door. He isn’t Jewish, and he knows that we keep Shabbat.','I go and ask him.',['piet'],{});if(gone())return;
 await okay('“Tomorrow our daughter gets her name in shul. We don’t push the pram on Shabbat. Could you push it for us?”','','Ask him');if(gone())return;
 await okay('Pieter: “Of course. What time?”','','“At nine, please. Thank you”');if(gone())return;

 /* ================= Friday night: I bless them both ================= */
 const bl={};S.t=1140;await next(()=>nest('',{night:1,done:bl}));if(gone())return;
 let c8=`Friday night. ${W?'Daniel is':'I’m'} home from shul.`,s8='I bless them before Kiddush. Who is first?';
 while(!bl.girl||!bl.boy){nest('',{night:1,done:bl});q=await pickOne(c8,s8,[]);if(gone())return;if(q!=='girl'&&q!=='boy'){A.no();helped(K);wrongCap();c8='No books now. I bless the twins.';s8='';continue}
  const g=q==='girl';A.cloth();room(BLESS8(g?GIRL8:BOY8),[130,120,540,700]);await okay(`I put my hands on ${g?'her':'his'} head.`,'',`Bless ${g?'her':'him'}`);if(gone())return;cap('');await sayIt(g?'bg8':'bb8');if(gone())return;bl[q]=1;A.good(2);c8=`Now our ${g?'son':'daughter'}.`;s8=''}
 nest('',{night:1,done:bl});await okay('I’ve blessed them both.','Next we sing Shalom Aleichem, and then comes Kiddush.','“Shabbat shalom”');if(gone())return;

 /* ================= Shabbat morning: the pram, and our daughter's name in shul ================= */
 const gate=on=>{const pr=TWINP8(700,846,.8),pi=PIET8(on?536:470,846,1,on);
  street8((W?stand7('w_stand',300,846,244)+tal8(214,846,262):tal8(300,846,262)+stand7('w_stand',214,846,244))+(on?pi+pr:thing7('piet','Pieter',394,566,160,286,pi+dot7(470,712))+thing7('pram','The pram',566,690,232,166,pr+dot7(592,728))))};
 S.t=535;await next(()=>gate(0));if(gone())return;
 await tap7(K,'Shabbat morning. The twins are in the pram, and Pieter has come.','Who pushes it?',['piet'],{pram:'There’s no eruv, so I don’t push it in the street, not even a short way. We asked Pieter.'});if(gone())return;A.good(1);gate(1);
 await okay('Pieter: “Good morning! They’re both asleep.”','My hands are empty. Pieter pushes, and we walk beside him.','“Thank you, Pieter”');if(gone())return;
 /* his side, with Daniel in his tallit in his own place. Her side, with the pram inside, where there's no street */
 const shul8=()=>{shulView();const y=$('#shul #you .bk');if(y)y.outerHTML=back('m',1).replace('class="bk"','class="bk po-sit"');Z=[1];/* so that it moves up for the buttons, and Daniel is in sight */
  const sv=$('#shul svg'),f=shulFit;sv.insertAdjacentHTML('beforeend',`<image href="${IMG.shul3}" width="1024" height="1536" transform="translate(0 3070) scale(1 -1)"/>`);/* the same floor again, below the painting */shulFit=()=>{f();sv.style.overflow='visible'};shulFit();still()},
  shulW=up=>box7(1024,1536,shulInner('w',F().out||'')+`<image href="${IMG.shul3}" width="1024" height="1536" transform="translate(1024 3070) scale(-1 -1)"/>`+(up?hold8('w_stand',250,1330,430,GIRL8,1)+`${TWINP8(440,1336,1.1,1,1)}`:stand7('w_stand',250,1330,430)+thing7('pram','The pram',330,1130,230,220,`${TWINP8(440,1336,1.1,0,1)}`+dot7(430,1230))),[90,850,520,520],1)||still();
 S.t=600;
 if(W){await next(()=>shulW(0));if(gone())return;
  await tap7(K,'Everyone is here for Shabbat. Seven people are called up to the Torah, and now it’s Daniel.','I pick up our daughter.',['pram'],{});if(gone())return;A.cloth();shulW(1);await wait(rewinding()?0:900);if(gone())return}
 else{await next(shul8);if(gone())return;await okay('Everyone is here for Shabbat. Seven people are called up, and the gabbai calls me.','','Go up');if(gone())return;
  await next(()=>{view('bimah',600,'');Z=[660,400,440];shulFit();still()});if(gone())return;
  await sayIt('ali8');if(gone())return;await okay('The reader reads, and I read along quietly.','','Go on');if(gone())return;cap('');await sayIt('alj8');if(gone())return}
 await line8('The gabbai','מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ … הוּא יְבָרֵךְ אֶת הָאִשָּׁה הַיּוֹלֶדֶת רָחֵל … וְאֶת בִּתָּהּ שֶׁנּוֹלְדָה לָהּ לְמַזָּל טוֹב','Mi sheberach avoteinu … Hu yevarech et ha’ishah hayoledet Rachel … ve’et bitah shenoldah lah lemazal tov','May He who blessed our fathers … bless the mother, Rachel …, and her daughter, who was born to her with mazal tov.','Go on');if(gone())return;
 await line8('The gabbai',`וְיִקָּרֵא שְׁמָהּ בְּיִשְׂרָאֵל ${GIRL8[0]} בַּת דָּנִיֵּאל … לְגַדְּלָהּ לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים, וְנֹאמַר אָמֵן`,`veyikare shemah beYisrael ${GIRL8[1]} bat Daniel … legadlah leTorah ulechuppah ulema’asim tovim, venomar amen`,`and let her name be called in Israel ${GIRL8[1]} bat Daniel … May they bring her up to Torah, to the chuppah and to good deeds. And let us say, Amen.`);if(gone())return;
 if(!W){await next(shul8);if(gone())return}A.good(3);
 await okay(`${GIRL8[1]} bat Daniel. Everyone says “Mazal tov!”`,'','Walk home');if(gone())return;
 S.t=735;await next(()=>gate(1));if(gone())return;await okay(`${GIRL8[1]} has her name. Pieter pushes the twins home.`,'','“Thank you, Pieter”');if(gone())return;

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
  await line8('Daniel',BA+', שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה',BAt+', shehecheyanu vekiyemanu vehigi’anu lazman hazeh','Blessed are You, Hashem our God, King of the universe, who has kept us alive, sustained us, and brought us to this time.');if(gone())return;
  cap('');await sayIt('kesh8');if(gone())return}
 else{cap('');await sayIt('brit8');if(gone())return;await sayIt('shem8');if(gone())return;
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
