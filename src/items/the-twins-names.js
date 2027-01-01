/* ===== THE TWINS GET THEIR NAMES: our daughter in shul, and our son at his brit =====
   The last part of the twins' chapter (the-twins.js calls it). Sam, 1 January 2027: "I want the player to choose the names. Also name the daughter on Shabbat so everyone's there",
   and on Shehecheyanu at the brit, "He says it". So: born on Tuesday, home on Thursday, her name on Shabbat in shul, and the brit on Tuesday, the eighth day.
   The names are a list, NAMES8, and nobody else in the game has one of them. Then Sam, the same day: "Names book but at the end there's an option to write a hebrew name of your
   choice." So the last card is a page with Hebrew letters, and one for how it's said. What I choose is kept in dawn_names8_<who>: the number of a card, or {he,en} for one that I
   wrote. What I wrote is checked by okName8 when it's typed and again whenever it's read back. It stays in the browser, and hideNames8 keeps it out of the testers' feedback.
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
   Sam, 1 January 2027: "When the twins are born and we have Shabbat we bless them on Friday night and have help to push the pram the shul", so Pieter pushes it there and back. There's no eruv in our neighbourhood (Sam).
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
 /* a name that I wrote: Hebrew letters and single spaces, and how it's said, in English letters. Nothing else gets through, so neither can carry a tag */
 HE8=/^[א-ת]+( [א-ת]+)*$/,EN8=/^[A-Za-z]+([ ’-]?[A-Za-z]+)*’?$/,
 okName8=v=>!!v&&typeof v==='object'&&typeof v.he==='string'&&typeof v.en==='string'&&v.he.length>1&&v.he.length<15&&HE8.test(v.he)&&v.en.length>1&&v.en.length<19&&EN8.test(v.en),
 esc8=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),
 /* a card's number, or what I wrote, as [Hebrew, English, what there is to say about it] */
 asName8=(k,v)=>okName8(v)?[esc8(v.he),esc8(v.en),'']:NAMES8[k][Number.isInteger(v)&&NAMES8[k][v]?v:0],
 name8=(who,k,v)=>{const n=asName8(k,v);who[0]=n[0];who[1]=n[1];who[4]=n[2]},say8=who=>who[4]||'We chose it together.',
 /* two names are the same if their letters are, or if they're said the same */
 bare8=s=>s.normalize('NFD').replace(/[^א-ת ]/g,''),
 /* for the testers' feedback: a name that somebody wrote is taken out of it */
 hideNames8=s=>{const l=['m','w'].flatMap(w=>{const n=LS.get('names8_'+w,null)||{};return[n.g,n.b]}).filter(okName8).flatMap(v=>[v.he,v.en]).concat([[GIRL8,'g'],[BOY8,'b']].flatMap(([w,k])=>w[1]&&!NAMES8[k].some(n=>n[1]===w[1])?[w[0],w[1]]:[]));
  return l.sort((a,b)=>b.length-a.length).reduce((q,n)=>q.split(n).join('[name]'),s)},
 /* the book of names. I tap a name and then say that it's the one, or write another. cur: the one chosen already. other: [Hebrew, English] of the other twin. Gives back a card's number or {he,en} */
 pageOfNames=(k,h,cur=-1,other)=>kept(()=>new Promise(f=>{let on8=cur,he=okName8(cur)?cur.he:'',en=okName8(cur)?cur.en:'';const ask=`${k==='g'?'Our daughter':'Our son'}’s name, in Hebrew:`,ask2='How is it said? I write it in English letters.',long='That’s as long as it can be.',same='The other twin has that name.',
  put=(x,b)=>{cap('');panel(x+b,0);document.body.className='pan sh';shulFit&&shulFit()},done=v=>{A.page();$('#panel').innerHTML='';f(v)},note=x=>{const n=$('#panel .nt8');if(n)n.textContent=x},top=(h3,x,c='')=>`<div class="page pg7 nm8 ${c}" style="--c:#4e7a5a"><small>A book of names</small><h3>${h3}</h3>${x}</div>`,
   book=()=>{put(top(h,`<div class="gr8">${NAMES8[k].map(([he,n,t],i)=>`<button data-nm="${i}" aria-pressed="${on8===i}"><span class="he">${he}</span><b>${n}</b><i>${t}</i></button>`).join('')}</div>`),`<div class="two8"><button class="btn alt" data-wr>Write another name</button><button class="btn" data-ch ${on8===-1?'disabled':''}>${on8===-1?'Tap a name':asName8(k,on8)[1]}</button></div>`);
    on('[data-nm]',b=>{on8=+b.dataset.nm;A.tick();$$('#panel [data-nm]').forEach(e=>e.setAttribute('aria-pressed',e===b));const c=$('#panel [data-ch]');c.disabled=false;c.textContent=NAMES8[k][on8][1]});
    on('[data-ch]',()=>{if(on8!==-1)done(on8)});on('[data-wr]',()=>{A.page();heb()})},
   /* the Hebrew letters, for a phone that hasn't any. The phone's own keyboard works too */
   heb=()=>{put(top('Write a name',`<input class="he in8" lang="he" dir="rtl" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="The name in Hebrew letters"><p class="nt8" role="status"></p><div class="kb8" dir="rtl">${[...'אבגדהוזחטיכךלמםנןסעפףצץקרשת'].map(c=>`<button data-k8="${c}">${c}</button>`).join('')}<button data-k8="del" aria-label="Delete the last letter">⌫</button><button class="sp8" data-k8=" ">Space</button></div>`,'wr8 hb8'),'<div class="two8"><button class="btn alt" data-bk>Back</button><button class="btn" data-ok>Next</button></div>');
    const e=$('#panel .in8'),set=v=>{const c=v.normalize('NFD').replace(/[\u0591-\u05c7]/g,''),all=c.replace(/[^א-ת ]/g,'').replace(/^ +/,'').replace(/ {2,}/g,' '),z=all.slice(0,14);if(e.value!==z)e.value=z;he=z;note(/[^א-ת ]/.test(c)?'Hebrew letters only.':all.length>14?long:ask);$('#panel [data-ok]').disabled=z.trim().length<2};
    e.oninput=()=>set(e.value);set(he);on('[data-k8]',b=>{const c=b.dataset.k8;A.tick();set(c==='del'?he.slice(0,-1):he+c)});on('[data-bk]',()=>{A.page();book()});
    on('[data-ok]',()=>{he=he.trim();if(he.length<2)return;if(other&&bare8(other[0])===he)return note(same);A.page();eng()})},
   eng=()=>{put(top(`<span class="he">${esc8(he)}</span>`,`<p class="nt8" role="status"></p><input class="in8" maxlength="40" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="How the name is said, in English letters">`,'wr8'),'<div class="two8"><button class="btn alt" data-bk>Back</button><button class="btn" data-ok>This is the name</button></div>');
    const e=$('#panel .in8'),trim=z=>z.replace(/[ -]+$/,''),set=v=>{const c=v.replace(/['`‘]/g,'’'),all=c.replace(/[^A-Za-z ’-]/g,'').replace(/^[ ’-]+/,'').replace(/([ ’-])[ ’-]+/g,'$1'),z=all.slice(0,18);if(e.value!==z)e.value=z;en=z;note(/[^A-Za-z ’-]/.test(c)?'English letters only.':all.length>18?long:ask2);$('#panel [data-ok]').disabled=!okName8({he,en:trim(z)})};
    e.oninput=()=>set(e.value);set(en);on('[data-bk]',()=>{A.page();heb()});
    const go=()=>{const v={he,en:trim(en)};if(!okName8(v))return;if(other&&other[1].toLowerCase()===v.en.toLowerCase())return note(same);done(v)};on('[data-ok]',go);e.onkeydown=q=>{if(q.key==='Enter'){q.preventDefault();go()}}};
  book()}));
Object.assign(SAY,{
 ali8:{plain:1,n:'My aliyah',he:'עלייה לתורה',part:['I call, everyone answers, and I say their answer after them.','Then the bracha before the reading.'],ph:[['בָּרְכוּ אֶת ה׳ הַמְבֹרָךְ','Barchu et Hashem hamevorach','Bless Hashem, who is blessed.'],['בָּרוּךְ ה׳ הַמְבֹרָךְ לְעוֹלָם וָעֶד','Baruch Hashem hamevorach le’olam va’ed','Blessed is Hashem, who is blessed for ever.'],
  [BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['אֲשֶׁר בָּחַר בָּנוּ מִכָּל הָעַמִּים וְנָתַן לָנוּ אֶת תּוֹרָתוֹ','asher bachar banu mikol ha’amim venatan lanu et Torato','who chose us from all the peoples and gave us His Torah.'],['בָּרוּךְ אַתָּה ה׳ נוֹתֵן הַתּוֹרָה','Baruch atah Hashem, noten haTorah','Blessed are You, Hashem, giver of the Torah.']]},
 alj8:{plain:1,n:'After the reading',he:'ברכה אחרונה',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['אֲשֶׁר נָתַן לָנוּ תּוֹרַת אֱמֶת וְחַיֵּי עוֹלָם נָטַע בְּתוֹכֵנוּ','asher natan lanu Torat emet vechayei olam nata betocheinu','who gave us the Torah of truth, and planted everlasting life among us.'],['בָּרוּךְ אַתָּה ה׳ נוֹתֵן הַתּוֹרָה','Baruch atah Hashem, noten haTorah','Blessed are You, Hashem, giver of the Torah.']]},
 brit8:{plain:1,n:'Lehachniso',he:'להכניסו',part:'The mohel does the mitzvah for me, and I say this bracha.',ph:[B1,K1,['לְהַכְנִיסוֹ בִּבְרִיתוֹ שֶׁל אַבְרָהָם אָבִינוּ','lehachniso bivrito shel Avraham avinu','to bring him into the covenant of Avraham, our father.']]},
 shem8:{plain:1,n:'Shehecheyanu',he:'שהחיינו',ph:SAY.sheh8?SAY.sheh8.ph:[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who has kept us alive, sustained us, and brought us to this time.']]},
 kesh8:{plain:1,n:'We all answer',he:'כשם שנכנס',ph:[['אָמֵן. כְּשֵׁם שֶׁנִּכְנַס לַבְּרִית','Amen. Keshem shenichnas labrit','Amen. Just as he has come into the covenant,'],['כֵּן יִכָּנֵס לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים','ken yikanes leTorah ulechuppah ulema’asim tovim','so may he come to Torah, to the chuppah and to good deeds.']]},
 bg8:{plain:1,n:'I bless our daughter',he:'ברכת הבנים',part:['The words for a girl.','Then the blessing of the Kohanim.','Its second line.','And its third.'],ph:[['יְשִׂימֵךְ אֱלֹהִים כְּשָׂרָה רִבְקָה רָחֵל וְלֵאָה','Yesimech Elohim keSarah, Rivkah, Rachel veLeah','May God make you like Sarah, Rivkah, Rachel and Leah.'],...KOH8]},
 bb8:{plain:1,n:'I bless our son',he:'ברכת הבנים',part:['The words for a boy.','Then the blessing of the Kohanim.','Its second line.','And its third.'],ph:[['יְשִׂמְךָ אֱלֹהִים כְּאֶפְרַיִם וְכִמְנַשֶּׁה','Yesimcha Elohim ke’Efrayim vechi’Menashe','May God make you like Efrayim and Menashe.'],...KOH8]},
 gom8:{plain:1,n:'Hagomel',he:'הגומל',part:'I’m strong again, and ten men are here.',ph:[B1,['הַגּוֹמֵל לְחַיָּבִים טוֹבוֹת','hagomel lechayavim tovot','who does good to those who don’t deserve it,'],['שֶׁגְּמָלַנִי כָּל טוֹב','shegemalani kol tov','and who has done all good to me.']]},
 goa8:{plain:1,n:'We all answer her',ph:[['אָמֵן. מִי שֶׁגְּמָלֵךְ כָּל טוֹב','Amen. Mi shegemalech kol tov','Amen. May He who has done all good to you'],['הוּא יִגְמְלֵךְ כָּל טוֹב, סֶלָה','Hu yigmelech kol tov, selah','go on doing all good to you, selah.']]}});
PAGES.ali8=[2,3];PAGES.bg8=PAGES.bb8=[1,1,1,1];
/* a baby lying on a white cushion: its bottom edge in the middle is 0,0, and it is 200 wide. Without the cushion, in a blanket */
const CUSH8=([,,cap8,wrap],bare)=>`${bare?`<path d="M-84 -6Q-96 -64 -50 -84Q20 -104 82 -62Q92 -18 70 2Q0 18 -84 -6Z" fill="${wrap}" ${INK7}/>`:`<path d="M-100 -20Q-112 -58 -84 -54Q0 -40 84 -54Q112 -58 100 -20Q110 14 82 6Q0 -4 -82 6Q-110 14 -100 -20Z" fill="#fffdf6" ${INK7}/><path d="M-84 -38Q0 -26 84 -38" fill="none" stroke="#c9b98f" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/>`}
 <path d="M-34 -42Q-28 -88 22 -86Q70 -78 84 -52Q34 -32 -34 -42Z" fill="${wrap}" ${INK7s}/><path d="M-22 -50Q10 -78 74 -56" fill="none" stroke="#3a2417" stroke-width="2.5" opacity=".5"/>
 <ellipse cx="-48" cy="-64" rx="27" ry="25" fill="#f0c3a0" ${INK7s}/><path d="M-44 -89Q-78 -92 -77 -62Q-74 -48 -64 -44Q-62 -72 -44 -89Z" fill="${cap8}" ${INK7s}/><path d="M-50 -68q5 4 9 0M-36 -66q4 4 8 0" fill="none" stroke="#3a2417" stroke-width="2.6" stroke-linecap="round"/><path d="M-43 -53q5 3 9 0" fill="none" stroke="#a5644a" stroke-width="2.6" stroke-linecap="round"/>`,
 /* where a painting's hands are: across from its middle, and up from its foot, as parts of its height */
 HAND8={m_shab:[.04,.42],noa3:[.02,.43],ez3:[.02,.43],m_read:[.05,.57],w_stand:[.05,.43],fw1:[.02,.405],fm0:[.02,.365],bm_groom:[.02,.37],bm_dadr:[.01,.37],bm_dadd:[.05,.49],bm_bow:[.05,.475],bm_norm:[.07,.47],bw_bride:[.01,.45],bw_mumd:[.02,.37],bw_mumr:[.02,.37]},
 /* somebody standing with the baby. The hands in the painting are under the cushion, and the fingers come round its edge */
 hold8=(n,x,y,h,who,bare)=>{const[a,b]=HAND8[n.startsWith('w_shabs')?'w_stand':n.startsWith('m_shab')?'m_shab':n],k=h/400*.72,X=x+a*h,Y=y-b*h;return stand7(n,x,y,h)+`<g transform="translate(${X} ${Y}) scale(${k})">${CUSH8(who,bare)}${[-58,58].map(q=>`<g fill="#e5aa82" ${INK7s}>${[-12,0,12].map(i=>`<rect x="${q+i-7}" y="${bare?-16:-14}" width="13" height="25" rx="6.500"/>`).join('')}</g>`).join('')}</g>`},
 /* the chair of Eliyahu: tall, carved and covered in blue. Its foot is at x,y, and its seat is 124 up */
 ELI8=(x,y,on)=>`<g transform="translate(${x} ${y})"><ellipse cy="-4" rx="82" ry="10" fill="#2a1408" opacity=".3"/><path d="M-62 -100V0M62 -100V0" stroke="#7a4a22" stroke-width="17"/><path d="M-68 -120V-322Q-40 -322 -34 -344Q0 -384 34 -344Q40 -322 68 -322V-120Z" fill="#a06c38" ${INK7}/><path d="M-46 -130V-296Q0 -336 46 -296V-130Z" fill="#2f4f8a" ${INK7s}/><path d="M-34 -136V-288Q0 -316 34 -288V-136" fill="none" stroke="#d9b35a" stroke-width="4"/><ellipse cx="-68" cy="-330" rx="11" ry="11" fill="#d9b35a" ${INK7s}/><ellipse cx="68" cy="-330" rx="11" ry="11" fill="#d9b35a" ${INK7s}/><path d="M-80 -124H80V-96H-80Z" fill="#a06c38" ${INK7}/><path d="M-72 -138Q0 -148 72 -138V-120H-72Z" fill="#2f4f8a" ${INK7s}/>${on?`<g transform="translate(0 -134) scale(.72)">${CUSH8(BOY8)}</g>`:''}</g>`,
 /* a small table with the kiddush cup on it, empty or full */
 CUP8=(x,y,wine)=>`<ellipse cx="${x}" cy="${y-3}" rx="62" ry="9" fill="#2a1408" opacity=".3"/><path d="M${x-40} ${y-150}V${y}M${x+40} ${y-150}V${y}" stroke="#7a4a22" stroke-width="12"/><path d="M${x-62} ${y-164}H${x+62}V${y-142}H${x-62}Z" fill="#b98957" ${INK7}/><g transform="translate(${x} ${y-163}) scale(.46) translate(${-x} ${163-y})">${pic('sh_kcup',x-45,y-246,90,90)}${wine?`<ellipse cx="${x}" cy="${y-234.500}" rx="21" ry="4.500" fill="#7a1f35"/>`:''}</g>`,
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
   <ellipse cx="19" cy="-230" rx="7" ry="7" fill="#ffffff66" stroke="#3a2417" stroke-width="2"/><path d="M12 -231L1 -229" stroke="#3a2417" stroke-width="2"/><ellipse cx="20" cy="-230" rx="2" ry="2" fill="#3a2417"/><path d="M14 -212q6 4 12 0" fill="none" stroke="#a5644a" stroke-width="2.5" stroke-linecap="round"/>
   ${push?arm('M-4 -184L20 -142L58 -114','#3f7a6a')+hand(67,-110):arm('M0 -184L-4 -146L6 -112','#3f7a6a')+hand(8,-102)}</g>`},
 /* close up: a twin lying in the basket, seen from behind its hood, and my two hands coming down on to the hat */
 BLESS8=([,,a,b],hers=S.who==='w')=>{const[w,h]=META.hR,W=126,H=W*h/w,y=416,C=hers?'#efe2c6':shab8().m==='m_shab_bl'?'#bcd6f0':'#f6eedd';return`<g transform="translate(400 760) scale(1.9)"><path d="M-138 -96Q-150 -190 -76 -214H76Q150 -190 138 -96Z" fill="#fffdf6" ${INK7}/>${BABE8(a,b)}<path d="M-140 -104Q0 -66 140 -104Q138 8 96 22H-96Q-138 8 -140 -104Z" fill="#d9b57c" ${INK7}/><path d="M-128 -62Q0 -28 128 -62M-116 -24Q0 6 116 -24" fill="none" stroke="#a87c42" stroke-width="5" stroke-dasharray="16 9"/><path d="M-142 -110Q0 -70 142 -110V-88Q0 -48 -142 -88Z" fill="#fffdf6" ${INK7s}/></g>${[['hR',342,-8],['hL',458,8]].map(([n,x,t])=>{const top=y-H;return`<g transform="rotate(${180+t} ${x} ${y-H/2})">${pic(n,x-W/2,y-H,W,H)}</g><g transform="rotate(${t*.55} ${x} ${top})">`
   +(hers?/* the lace cardigan: a scalloped edge, and holes in the knitting */`<path d="M${x-50} -900V${top+34}q12 14 25 0q12 14 25 0q12 14 25 0q12 14 25 0V-900Z" fill="${C}" ${INK7}/>${[...Array(8)].map((_,r)=>[-36,-12,12,36].map(q=>`<ellipse cx="${x+q+(r%2?6:-6)}" cy="${top+14-r*26}" rx="5" ry="7" fill="#cdb98e"/>`).join('')).join('')}`
    :/* his shirt sleeve, rolled up */`<path d="M${x-46} -900V${top+6}H${x+46}V-900Z" fill="${C}" ${INK7}/><path d="M${x-52} ${top-26}Q${x} ${top-16} ${x+52} ${top-26}L${x+50} ${top+32}Q${x} ${top+42} ${x-50} ${top+32}Z" fill="${C}" ${INK7}/><path d="M${x-24} ${top-60}l10 24M${x+20} ${top-70}l-8 28" fill="none" stroke="#3a2417" stroke-width="2.5" opacity=".5"/>`)+'</g>'}).join('')}`};

/* somebody's words, in smaller letters on a small phone */
const line8=(who,...a)=>lineW(`<span class="w8">${who}</span>`,...a);
document.head.insertAdjacentHTML('beforeend','<style>@media(max-height:620px){.page.wdp:has(.w8){padding:7px 12px!important}.wdp:has(.w8) .he{font-size:20px;line-height:1.32;margin:1px 0}.wdp:has(.w8) p:not(.he){font-size:14px;line-height:1.25;margin:3px 0}}.page.nm8{padding-left:16px;padding-right:10px}.nm8 .gr8{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding-bottom:8px}.nm8 button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;min-height:64px;padding:3px 6px 6px;border:2px solid #cdb98e;border-radius:12px;background:#fffdf6;color:#33261a;text-align:center}.nm8 button[aria-pressed=true]{border-color:#4e7a5a;background:#dfeedd}.nm8 b{font-size:16px;line-height:1.2}.nm8 .he{font-size:22px;line-height:1.25;margin:0}.nm8 i{font-style:normal;font-size:13px;line-height:1.2}.two8{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.two8 .btn{margin:0;padding-left:8px;padding-right:8px;min-height:48px;line-height:1.15}.nm8 .in8{display:block;width:100%;box-sizing:border-box;min-height:46px;border:2px solid #4e7a5a;border-radius:12px;background:#fffdf6;color:#2a1c22;font-size:19px;padding:2px 12px;margin:2px 0;user-select:text;-webkit-user-select:text}.nm8 .in8.he{font-size:27px;text-align:center}.nm8 .nt8{font-size:15px;line-height:1.3;margin:4px 0 6px;min-height:20px}.nm8 h3 .he{font-size:30px}.kb8{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;padding-bottom:8px}.page.nm8 .kb8 button{display:block;min-height:42px;min-width:40px;padding:0;border-radius:9px;font-size:23px;line-height:1;font-family:inherit}.page.nm8 .kb8 .sp8{grid-column:1/-1;font-size:15px}.page.wr8{padding-left:8px;padding-right:8px}@media(max-width:350px){.kb8{grid-template-columns:repeat(6,1fr)}.page.nm8 .kb8 .sp8{grid-column:span 2}}@media(max-height:620px){.nm8 small,.wr8.hb8 h3{display:none}.page.nm8 .kb8 button{min-height:40px}.kb8{padding-bottom:4px;gap:3px}.nm8 .in8{min-height:42px}.nm8 .nt8{margin:1px 0 3px;min-height:18px}.two8{margin-top:5px}.two8 .btn{font-size:15px;min-height:44px}.page.nm8{padding-top:5px}.nm8 .gr8{gap:4px;padding-bottom:4px}.nm8 button{min-height:56px;padding:0 3px 2px}.nm8 b{font-size:14.5px;line-height:1.1}.nm8 .he{font-size:18px;line-height:1.2}.nm8 i{font-size:12px;line-height:1.1}}</style>');

async function twinsNamed(gone,next,us){const W=S.who==='w',K='twins',mum=W?'Daniel’s mother':'My mother',dad=W?'his father':'my father',pal=W?'Noa':'Ezra';let q,c;
 /* the picture keeps its size behind a page of words, and doesn't shrink into the corner */
 const still=still8;
 /* ================= 1. at home: what has to be known, the day, and a message ================= */
 const bl={},room=home8,
  tal8=(x,y,h)=>LS.get('tal','b')==='b'&&shab8().m==='m_shab'?stand7('m_shab_tal',x,y,h):stand7(shab8().m,x,y,h)+tallitOn(x,y,h,1),
  /* at home with the two baskets. on: what I'm to tap. o.nm: their names, by the baskets. o.night: Friday night, with the candles lit and no telephone, and a twin to tap. o.done: who has been blessed */
  nest=(on,o={})=>{const C=o.night?shab8():{w:'w_stand',m:'m_stand'},wx=W?345:457,mx=W?457:345;return room(`<path d="M40 70H330V330H40Z" fill="#dff0f6" ${INK7}/><clipPath id="wn8"><path d="M52 82H318V318H52Z"/></clipPath><image clip-path="url(#wn8)" href="${IMG.view}" x="-20" y="60" width="420" height="280" preserveAspectRatio="none"/>${o.night?'<path d="M52 82H318V318H52Z" fill="#141a45" opacity=".72"/>':''}<path d="M185 76V324M40 70H330V330H40Z" fill="none" stroke="#b98957" stroke-width="14"/>
   <path d="M374 392H780V414H374Z" fill="#b98957" ${INK7}/><path d="M410 414v34M744 414v34" stroke="#7a4a22" stroke-width="10"/>`+stand7(C.w,wx,862,372)+stand7(C.m,mx,862,400)
   +`<g>${[[392,52,15,'#7a4a5e'],[409,46,12,'#5a7f8c'],[423,54,17,'#a8743c'],[442,44,13,'#5f7f5a'],[457,50,15,'#4f5b86']].map(([x,h,w,c])=>`<path d="M${x} ${392-h}h${w}v${h}h-${w}z" fill="${c}" ${INK7s}/>`).join('')}</g>`+(o.night?prop7('sh_candles1',640,394,66)+(bl.four?KNER8(588,394,1,.45)+KNER8(692,394,1,.45):''):'')+DESK8
   +thing7('names','The book of names',106,880,170,150,`<ellipse cx="191" cy="1008" rx="54" ry="8" fill="#3a2010" opacity=".28"/><g transform="translate(-252 620)"><path d="M392 284Q392 276 400 276H484Q494 276 494 286V390H400Q392 390 392 382Z" fill="#4e7a5a" ${INK7}/><path d="M406 276V390" stroke="#33563e" stroke-width="5"/><path d="M416 304H484V344H416Z" fill="#fff6e2" ${INK7s}/><text x="450" y="331" text-anchor="middle" font-size="19" font-weight="700" fill="#2a1c22">Names</text></g>`+(on==='names'?dot7(191,960):''))
   +thing7('book','My siddur and my books',310,880,180,150,desk8('o_siddur',400,1014)+(on==='book'?dot7(400,960):''))+(o.night?'':thing7('phone','My phone',520,880,180,150,desk8('phone',610,1010)+(on==='phone'?dot7(610,970):'')))
   +[['boy','Our son',150,BOY8],['girl','Our daughter',646,GIRL8]].map(([k,t,x,w])=>{const c=BASK8(x,750,.82,w);return o.night&&!o.done[k]?thing7(k,t,x-116,530,232,330,c+dot7(x,760)):c}).join('')+(o.nm?tag7(150,842,BOY8[1],36)+tag7(646,842,GIRL8[1],36):''),[30,255,750,790])},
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
 /* hers first, because hers is first in shul. Until each of them is named, I can open the book again and change it */
 let g8=-1,b8=-1;const keep8=()=>{name8(GIRL8,'g',g8);name8(BOY8,'b',b8);LS.set('names8_'+S.who,{g:g8,b:b8})},
  book8=async only=>{if(only!=='b'){const v=await pageOfNames('g','A name for our daughter',g8,b8===-1?null:asName8('b',b8));if(gone())return;g8=v}
   const v=await pageOfNames('b','A name for our son',b8,asName8('g',g8));if(gone())return;b8=v;keep8()};
 await book8();if(gone())return;
 for(;;){nest('',{nm:1});q=await pickOne(`${GIRL8[1]} and ${BOY8[1]}.`,'',[['ok','Tell everyone the days',1],['ch','Change a name']]);if(gone())return;if(q==='ok')break;A.page();await book8();if(gone())return}
 nest('phone');await tap7(K,`I write to ${pal}.`,'',['phone'],{book:'I know the days now. I write the message.',names:'We’ve chosen their names. I write the message.'});if(gone())return;cap('');
 await chatWith(pal,W?AV.friend:['E','#7a4a2c','ezra'],'Mazal tov! When is the brit?',[{th:'How do I say it?',o:[['You’re invited to the brit on Tuesday.','','Going to the meal at a brit is a mitzvah, and nobody should have to say no. So we only say when and where it is.'],['Our daughter gets her name in shul on Shabbat. The brit is on Tuesday at nine, in the hall at shul.','Thank you for telling me. I’ll be there for both.']]}],'Put it away');if(gone())return;

 /* ================= 2. Friday: how the twins come to shul, and Pieter next door ================= */
 const street8=(x='')=>box7(1190,898,street7()+x,[170,500,800,370],1)||still(),meS=(x,y,h)=>stand7(W?'w_stand':'m_stand',x,y,h*(W?.93:1));
 S.t=600;await next(()=>nest('book'));if(gone())return;
 for(c='Friday. Tomorrow we all go to shul, and the twins come too.';;){q=await tap7(K,c,'I look up the pram.',['book','names'],{phone:'First I look up the pram.'});if(gone())return;A.page();if(q==='book')break;/* there's still time to change a name */await book8();if(gone())return;nest('book');c=`${GIRL8[1]} and ${BOY8[1]}.`}
 await pages7('#7c6bb0',[
  {b:'Peninei Halacha, Shabbat 21:13 and 25:4',h:'A pram on Shabbat',t:'<p>There’s no eruv here, so on Shabbat I don’t carry a baby in the street, and I don’t push a pram.</p><p>Going to shul to name our daughter is a mitzvah. <b>For a mitzvah I may ask somebody who isn’t Jewish to push it.</b></p><p>That’s for a special day. It isn’t a plan for every week.</p><small class="sr">Not for every week: Shabbat 9:11</small>'},
  {b:'The siddur, for Friday night',h:'Blessing our children',t:'<p>Many bless their children on Friday night, before Shalom Aleichem and Kiddush.</p><p>I put both hands on my child’s head, and say the words for a girl or for a boy. Then I say the blessing of the Kohanim.</p>'},
  {b:'Peninei Halacha, Shabbat 4:3',h:'How many candles',t:'<p>One candle is enough, and the custom is to light two.</p><p>Some light another one for <b>each person in the house</b>.</p>'}],'Close my book');if(gone())return;
 await next(()=>street8(meS(390,846,262)+thing7('piet','Pieter',590,566,120,286,`<g transform="translate(1300 0) scale(-1 1)">${PIET8(650,846,1)}</g>`+dot7(650,712))));if(gone())return;
 await tap7(K,'Pieter lives next door. He isn’t Jewish, and he knows that we keep Shabbat.','I go and ask him.',['piet'],{});if(gone())return;
 await okay('“Tomorrow our daughter gets her name in shul. We don’t push the pram on Shabbat. Could you push it for us?”','','Ask him');if(gone())return;
 await okay('Pieter: “Of course. What time?”','','“At nine, please. Thank you”');if(gone())return;

 /* ================= Friday night: I bless them both ================= */
 /* the candles: two, or two more for the twins. 4:3 has both */
 const Cs=shab8(),lights=(lit,tap,eyes)=>lights8(bl.four?2:0,lit,tap,eyes);
 S.t=1095;await next(()=>lights(0));if(gone())return;
 /* I put them out myself: the two are on the table, and the twins' two are beside them. 4:3 has both customs */
 {let n=0,c='We’re dressed, and it’s almost time for the candles.',s1=`Two for Shabbat. In some homes there’s one more for each child, so two more are out. ${W?'I light when the table is as we want it.':'I tap the candlesticks when the table is as we want it.'}`;
 for(;;){lights8(n,0,1,0,1);q=await pickOne(c,s1,[]);if(gone())return;
  if(q==='more'){n++;A.clink(1.2);c=n>1?'And one for our son.':'One for our daughter.';s1=n>1?(W?'Now I light them.':'Now Rachel can light them.'):'';continue}
  if(n===1){A.no();helped(K);wrongCap();c='We have two children. One more goes on the table.';s1='';continue}
  break}bl.four=n>1}
 if(W){lights(1,0,1);cap('');$('#panel').innerHTML='';await wait(rewinding()?0:1300);if(gone())return;await sayIt('nerot');if(gone())return}
 else{lights(1,0,1);cap('');$('#panel').innerHTML='';await wait(rewinding()?0:1300);if(gone())return;await line8('Rachel',BA+', אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל שַׁבָּת',BAt+', asher kideshanu bemitzvotav vetzivanu lehadlik ner shel Shabbat','Blessed are You, Hashem our God, King of the universe, who made us holy with His mitzvot and commanded us to light the Shabbat light.');if(gone())return}
 A.good(2);lights(1);await okay(`${W?'Daniel goes':'I go'} to shul to welcome Shabbat.`,'','“Shabbat shalom”');if(gone())return;
 S.t=1140;await next(()=>nest('',{night:1,done:bl}));if(gone())return;
 let c8=`${W?'Daniel is':'I’m'} home from shul.`,s8='We bless them before Kiddush. Who is first?';
 while(!bl.girl||!bl.boy){nest('',{night:1,done:bl});q=await pickOne(c8,s8,[]);if(gone())return;if(q!=='girl'&&q!=='boy'){A.no();helped(K);wrongCap();c8='No books now. I bless the twins.';s8='';continue}
  const g=q==='girl',T=g?GIRL8:BOY8,near=h=>room(BLESS8(T,h),[130,120,540,700]),her=g?'her':'him';A.cloth();near(W);await okay(`I put my hands on ${g?'her':'his'} head.`,'',`Bless ${her}`);if(gone())return;cap('');await sayIt(g?'bg8':'bb8');if(gone())return;A.good(2);
  /* and then the other one of us */
  near(!W);await okay(`${W?'Daniel':'Rachel'} blesses ${her} too, with the same words.`,'','Amen');if(gone())return;bl[q]=1;c8=`Now our ${g?'son':'daughter'}.`;s8=''}
 nest('',{night:1,done:bl});await okay('We’ve blessed them both.','','Go to the table');if(gone())return;
 if(!await twinsTable8(gone,next,bl.four)||gone())return;

 /* ================= Shabbat morning: the pram, and our daughter's name in shul ================= */
 const gate=on=>{const pr=TWINP8(700,846,.8),pi=PIET8(on?536:470,846,1,on);
  street8((W?stand7(Cs.w,316,846,244)+tal8(196,846,262):tal8(300,846,262)+stand7(Cs.w,186,846,244))+(on?pi+pr:thing7('piet','Pieter',394,566,160,286,pi+dot7(470,712))+thing7('pram','The pram',566,690,232,166,pr+dot7(592,728))))};
 S.t=535;await next(()=>gate(0));if(gone())return;
 await tap7(K,'Shabbat morning. The twins are in the pram, and Pieter has come.','Who pushes it?',['piet'],{pram:'There’s no eruv, so I don’t push it in the street, not even a short way. We asked Pieter.'});if(gone())return;A.good(1);gate(1);
 await okay('Pieter: “Good morning! They’re both asleep.”','My hands are empty. Pieter pushes, and we walk beside him.','“Thank you, Pieter”');if(gone())return;
 /* his side, with Daniel in his tallit in his own place. Her side, with the pram inside, where there's no street */
 const shul8=()=>{shulView();const y=$('#shul #you .bk');if(y)y.outerHTML=back('m',1).replace('class="bk"','class="bk po-sit"');Z=[1];/* so that it moves up for the buttons, and Daniel is in sight */
  const sv=$('#shul svg'),f=shulFit;sv.insertAdjacentHTML('beforeend',`<image href="${IMG.shul3}" width="1024" height="1536" transform="translate(0 3070) scale(1 -1)"/>`);/* the same floor again, below the painting */shulFit=()=>{f();sv.style.overflow='visible'};shulFit();still()},
  shulW=up=>box7(1024,1536,shulInner('w',F().out||'')+`<image href="${IMG.shul3}" width="1024" height="1536" transform="translate(1024 3070) scale(-1 -1)"/>`+(up?hold8(Cs.w,250,1330,430,GIRL8,1)+`${TWINP8(440,1336,1.1,1,1)}`:stand7(Cs.w,250,1330,430)+thing7('pram','The pram',330,1130,230,220,`${TWINP8(440,1336,1.1,0,1)}`+dot7(430,1230))),[90,850,520,520],1)||still();
 S.t=600;
 if(W){await next(()=>shulW(0));if(gone())return;
  await tap7(K,'Everyone is here for Shabbat. Seven people are called up to the Torah, and now it’s Daniel.','I pick up our daughter.',['pram'],{});if(gone())return;A.cloth();shulW(1);await wait(rewinding()?0:900);if(gone())return}
 else{await next(shul8);if(gone())return;await okay('Everyone is here for Shabbat. Seven people are called up, and the gabbai calls me.','','Go up');if(gone())return;
  await next(()=>{view('bimah',600,'');Z=[660,400,440];shulFit();still()});if(gone())return;
  await sayIt('ali8');if(gone())return;await okay('The reader reads, and I read along quietly.','','Go on');if(gone())return;cap('');await sayIt('alj8');if(gone())return}
 await line8('The gabbai','מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ … הוּא יְבָרֵךְ אֶת הָאִשָּׁה הַיּוֹלֶדֶת רָחֵל … וְאֶת בִּתָּהּ שֶׁנּוֹלְדָה לָהּ לְמַזָּל טוֹב','Mi sheberach avoteinu … Hu yevarech et ha’ishah hayoledet Rachel … ve’et bitah shenoldah lah lemazal tov','May He who blessed our fathers … bless the mother, Rachel …, and her daughter, who was born to her with mazal tov.','Go on');if(gone())return;
 await line8('The gabbai',`וְיִקָּרֵא שְׁמָהּ בְּיִשְׂרָאֵל ${GIRL8[0]} בַּת דָּנִיֵּאל … לְגַדְּלָהּ לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים, וְנֹאמַר אָמֵן`,`veyikare shemah beYisrael ${GIRL8[1]} bat Daniel … legadlah leTorah ulechuppah ulema’asim tovim, venomar amen`,`and let her name be called in Israel ${GIRL8[1]} bat Daniel … May they bring her up to Torah, to the chuppah and to good deeds. And let us say, Amen.`);if(gone())return;
 if(!W){await next(shul8);if(gone())return}A.good(3);
 await okay(`${GIRL8[1]} bat Daniel. Everyone says “Mazal tov!”`,'','Go to the kiddush');if(gone())return;
 if(!await twinsKiddush8(gone,next,say8)||gone())return;
 S.t=790;await next(()=>gate(1));if(gone())return;await okay(`${GIRL8[1]} has her name. Pieter pushes the twins home.`,'','“Thank you, Pieter”');if(gone())return;
 /* Monday evening: the last time that I can change his name */
 const eve=()=>room(stand7('w_stand',250,862,372)+stand7('m_stand',390,862,400)+BASK8(600,750,.82,BOY8),[30,255,750,620]);
 S.t=1170;await next(eve);if(gone())return;c='Monday evening. Our son is eight days old tomorrow.';
 for(;;){eve();q=await pickOne(c,`Our son’s name is ${BOY8[1]}.`,[['ok','Good night',1],['ch','Change his name']]);if(gone())return;if(q==='ok')break;A.page();await book8('b');if(gone())return;c='The brit is at nine tomorrow.'}

 /* ================= 3. Tuesday: the brit, in the hall next to the shul =================
   Sam, 1 January 2027: "You get to choose the sandek, either father, a grandfather, the Rabbi or uncle Norman". Nobody has two honours, so the others follow from that:
   the kvatters are Daniel's parents, or Rachel's if his father is the sandek, and Grandpa holds him for the brachot, or Uncle Norman if Grandpa is the sandek.
   Mishpacha 8:11: the sandek is usually a grandfather or a Torah scholar, and the other honours are the kvatters, the chair of Eliyahu and the brachot */
 const Y=1500,RM='sv_room',cm=q=>q*cmAt(RM,0,Y,1),wm=W?'Daniel':'Me',hallN=W?{bride:'Me',groom:'Daniel',dadr:'My dad',mumr:'My mom',bro:'My brother'}:{bride:'Rachel',groom:'Me',dadd:'My dad',mumd:'My mom'},nm=k=>shevaName(k,{names:hallN}),low=k=>nm(k).replace(/^(My|The) /,z=>z.toLowerCase()),
  ART={dadd:'bm_dadd',dadr:'bm_dadr',bow:'bm_bow',norm:'bm_norm',rb:'rb_show',ezra:'bm_ezra',bro:'bm_bro',chaz:'bm_chaz',mumd:'bw_mumd',mumr:'bw_mumr',gran:'bw_gran',groom:'bm_groom',bride:'bw_bride'};
 let SD='';const kvM=()=>SD==='dadd'?'mumr':'mumd',kvD=()=>SD==='dadd'?'dadr':'dadd',hold=()=>SD==='bow'?'norm':'bow',
  baby=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${CUSH8(BOY8)}</g>`,
  hallBg=`<rect x="-2000" y="1600" width="6800" height="3000" fill="#a5623b"/><g transform="translate(0 3378) scale(1 -1)">${pic('sv_room',0,0,2740,1690)}</g><rect x="0" y="2490" width="2740" height="1000" fill="#a5623b"/>${pic('sv_room',0,0,2740,1690)}${pic('sv_day',0,214.4,2740,569)}`,
  /* the sandek on his chair, with the baby on his lap */
  sits=(x,on)=>{const h=cm(177);if(SD==='rb')return`<ellipse cx="${x}" cy="${Y-6}" rx="140" ry="17" fill="#2a1408" opacity=".3"/>${pic('rb_sit',x-h*.182,Y-h,h*.364,h)}`+(on?baby(x-h*.05,Y-h*.318,cm(.31)):'');
   const[w,t]=META['bs_'+SD],k=h/t,m=w*k/2;return`<ellipse cx="${x}" cy="${Y-6}" rx="140" ry="17" fill="#2a1408" opacity=".3"/><g transform="translate(${2*x} 0) scale(-1 1)"><g transform="translate(${x-m} ${Y-h}) scale(${k})"><path d="M2 636V498M104 622V498" stroke="#8a5a30" stroke-width="13"/><path d="M-6 300V500" stroke="#8a5a30" stroke-width="13"/><path d="M-6 300Q-6 292 4 296L10 400H-4Z" fill="#a06c38" ${INK7s}/><path d="M-12 490H118V508H-12Z" fill="#a06c38" ${INK7s}/></g>${pic('bs_'+SD,x-m,Y-h,w*k,h)}</g>`+(on?baby(x-m*.22,Y-h*.31,cm(.31)):'')};
 /* who stands where. b: who has the baby. o.late: the chazan's brachot, with the cup */
 const brit=(b,o={})=>{const late=o.late,P=[],cap8=new Set(['groom','bride']),
   who=(k,x)=>{cap8.add(k);const n=k==='groom'&&b==='groom'&&!late?'bm_groom':ART[k],h=tallAt(RM,n,x,Y,1),f=b===k?hold8(n,x,Y,h,BOY8):whoAt(RM,n,x,Y);P.push((o.tap||[]).includes(k)?thing7(k,nm(k),x-108,Y-h-8,216,h+14,f+dot7B(x,Y-h*.62)):f)},
   put8=(k,t,x,w,h,f)=>P.push((o.tap||[]).includes(k)?thing7(k,t,x-w/2,Y-h,w,h+10,f+dot7B(x,Y-h*.5)):f),
   cupAt=x=>put8('cup','The cup',x,216,cm(112),`<g transform="translate(${x} ${Y}) scale(${cm(.44)})">${CUP8(0,0,o.wine)}</g>`);
  P.push(`<g transform="translate(300 ${Y}) scale(-1.5 1.5)">${PRAM8}</g>`);
  if(o.pick){who('bride',560);who('groom',790);SDS.forEach((k,i)=>who(k,1030+i*225))}
  else if(!late){who('bride',560);who(kvM(),790);who(kvD(),1020);who('groom',1260);put8('eli','The chair of Eliyahu',1500,210,cm(128),`<g transform="translate(1500 ${Y}) scale(${cm(.373)})">${ELI8(0,0,b==='eli')}</g>`);who('ezra',1730);cap8.add(SD);put8('sand',nm(SD),1990,230,cm(130),sits(1990,b==='sand'));
   if(!o.moh)put8('moh','The mohel',2240,216,cm(177),whoAt(RM,'gm3',2240,Y));who('chaz',2480)}
  else{who('bride',560);if(o.cupx)cupAt(790);who('groom',1020);who(hold(),1250);if(!o.cupx)cupAt(1470);who('chaz',1690);who('ezra',1920);cap8.add(SD);P.push(sits(2170,0));P.push(whoAt(RM,'gm3',2420,Y))}
  /* everyone else stands behind, and is seen between the heads of those in front */
  const back=['mumr','gran','dadr','norm','bow','rb','bro','mumd','dadd','ezra','chaz'].filter(k=>!cap8.has(k)),bk=back.map((k,i)=>whoAt(RM,ART[k],[675,905,1140,1380,1610,1845,2110,2360,450][i],1075)).join('');
  box7(2740,1690,hallBg+bk+P.join('')+(o.moh?whoAt(RM,'gm3',1790,Y+70):''),o.box||[440,800,920,760],1);still()},
  L=[440,800,910,760],MID=[1010,800,880,760],R=[1390,800,980,760],C=[900,800,930,760],SDS=['dadd','dadr','bow','rb','norm'];
 S.t=505;await next(()=>brit('',{pick:1,tap:SDS,box:[915,815,1130,730]}));if(gone())return;
 q=await tap7(K,'Tuesday, in the hall next to the shul. Who do I ask to be the sandek?','He holds our son on his lap during the brit. He’s usually a grandfather or a Torah scholar. Peninei Halacha, Mishpacha 8:11',SDS,{});if(gone())return;SD=q;A.step();
 await okay(`${nm(SD)}: ${{dadd:`“Yes! My father was the sandek for ${W?'Daniel':'you'}.”`,dadr:'“Yes. I’ve never done it before, so show me where to sit.”',bow:'“Yes. My hands are steady, and he’ll be on a cushion.”',rb:'“Yes, thank you. Put a low stool under my feet, if there is one.”',norm:'“Me? Yes! Which chair is mine?”'}[SD]}`,'','“The one next to Eliyahu’s”');if(gone())return;
 const sn=low(SD),DM=kvM(),DD=kvD(),HO=hold();
 S.t=540;await next(()=>brit('bride',{box:[1130,780,1480,780]}));if(gone())return;
 await okay('Nine o’clock. Ten men have come, and everyone stands.',`Only ${sn} sits. He’s the sandek.`,'Go on');if(gone())return;
 /* the kvatters */
 if(W){brit('bride',{box:L,tap:[DM]});await tap7(K,`${SD==='dadd'?'My mom and dad':'Daniel’s mom and dad'} are the kvatters.`,'I give our son to her.',[DM],{});if(gone())return;A.cloth();brit(DM,{box:L});await wait(rewinding()?0:1100);if(gone())return}
 else{brit(DM,{box:L});await okay(`${nm(DM)} takes our son from Rachel. She and ${low(DD)} are the kvatters.`,'','Go on');if(gone())return}
 A.cloth();brit(DD,{box:L});await okay(`She gives him to ${low(DD)}, who brings him in.`,'Everyone says: Blessed is he who comes.','“Baruch haba”');if(gone())return;
 if(!W){brit(DD,{box:[900,800,960,760],tap:[DD,'ezra']});await tap7(K,`I take him from ${low(DD)}.`,'',[DD],{ezra:`First I take our son from ${low(DD)}.`});if(gone())return;A.cloth();
  brit('groom',{box:[1140,800,980,760],tap:['ezra','sand']});await tap7(K,'Ezra will put him on the chair of Eliyahu.','I give him to Ezra.',['ezra'],{sand:`${SD==='rb'?'The Rabbi':nm(SD)} is the sandek, and he holds him later. First comes the chair of Eliyahu.`});if(gone())return}
 else{brit('groom',{box:MID});await okay('He gives him to Daniel, and Daniel gives him to Ezra.','','Go on');if(gone())return}
 A.cloth();brit('eli',{box:MID});await wait(rewinding()?0:900);if(gone())return;
 await line8('Ezra lays him on the chair, and the mohel says','זֶה הַכִּסֵּא שֶׁל אֵלִיָּהוּ הַנָּבִיא זָכוּר לַטּוֹב','Zeh hakisei shel Eliyahu haNavi, zachur latov','This is the chair of Eliyahu the prophet, who is remembered for good.','Go on');if(gone())return;
 if(!W){brit('eli',{box:R,tap:['sand','moh']});await tap7(K,'I pick him up. Whose lap do I lay him on?','',['sand'],{moh:'That’s the mohel. He stands.'});if(gone())return;A.cloth();
  brit('sand',{box:[1600,800,770,760],tap:['moh','ezra']});await tap7(K,'The mitzvah is mine, because I’m his father. Who do I ask to do it for me?','',['moh'],{ezra:'Ezra isn’t trained for it. A mohel is.'});if(gone())return;
  brit('sand',{box:R,moh:1});await okay('I stand beside the mohel.','','“Please do it for me”');if(gone())return}
 else{brit('sand',{box:R});await okay(`Daniel lays him on ${sn.replace(/^my /,'my ')}’s lap, and asks the mohel to do the mitzvah for him.`,'','Go on');if(gone())return;brit('sand',{box:R,moh:1})}
 await line8('The mohel',BA+', אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל הַמִּילָה',BAt+', asher kideshanu bemitzvotav vetzivanu al hamilah','Blessed are You, Hashem our God, King of the universe, who made us holy with His mitzvot and commanded us about the brit.');if(gone())return;
 if(W){await line8('Daniel',BA+', אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַכְנִיסוֹ בִּבְרִיתוֹ שֶׁל אַבְרָהָם אָבִינוּ',BAt+', asher kideshanu bemitzvotav vetzivanu lehachniso bivrito shel Avraham avinu','Blessed are You, Hashem our God, King of the universe, who made us holy with His mitzvot and commanded us to bring him into the covenant of Avraham, our father.');if(gone())return;
  await line8('Daniel',BA+', שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה',BAt+', shehecheyanu vekiyemanu vehigi’anu lazman hazeh','Blessed are You, Hashem our God, King of the universe, who has kept us alive, sustained us, and brought us to this time.');if(gone())return;
  cap('');await sayIt('kesh8');if(gone())return}
 else{cap('');await sayIt('brit8');if(gone())return;await sayIt('shem8');if(gone())return;
  await line8('Everyone answers','אָמֵן. כְּשֵׁם שֶׁנִּכְנַס לַבְּרִית, כֵּן יִכָּנֵס לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים','Amen. Keshem shenichnas labrit, ken yikanes leTorah ulechuppah ulema’asim tovim','Amen. Just as he has come into the covenant, so may he come to Torah, to the chuppah and to good deeds.','Go on');if(gone())return}
 /* the cup, and his name */
 await next(()=>brit(HO,{late:1,box:C,tap:W?[]:['cup',HO]}));if(gone())return;
 if(W){await okay(`The brit is done. ${nm(HO)} holds our son, and the chazan says the brachot.`,'Daniel fills the cup for him.','Go on');if(gone())return}
 else{await tap7(K,`The brit is done. ${nm(HO)} holds our son, and the chazan says the brachot.`,'I fill the cup for him.',['cup'],{[HO]:`${nm(HO)} holds him until the brachot are finished. The cup is empty.`});if(gone())return}
 A.pour&&A.pour();brit(HO,{late:1,wine:1,box:C});await wait(rewinding()?0:900);if(gone())return;
 await line8('The chazan',BA+', בּוֹרֵא פְּרִי הַגָּפֶן',BAt+', borei peri hagafen','Blessed are You, Hashem our God, King of the universe, who creates the fruit of the vine.');if(gone())return;
 await line8('The chazan','אֲשֶׁר קִדַּשׁ יְדִיד מִבֶּטֶן … בָּרוּךְ אַתָּה ה׳, כּוֹרֵת הַבְּרִית','asher kidash yedid mibeten … Baruch atah Hashem, koret habrit','who made the beloved one holy from before his birth … Blessed are You, Hashem, who makes the covenant.');if(gone())return;
 brit(HO,{late:1,wine:1,box:C});await okay('The chazan: “What is his name?”',W?`Daniel: “${BOY8[1]} ben Daniel.”`:'',W?'Go on':`“${BOY8[1]} ben Daniel”`);if(gone())return;
 await line8('The chazan',`קַיֵּם אֶת הַיֶּלֶד הַזֶּה לְאָבִיו וּלְאִמּוֹ, וְיִקָּרֵא שְׁמוֹ בְּיִשְׂרָאֵל ${BOY8[0]} בֶּן דָּנִיֵּאל … זֶה הַקָּטֹן גָּדוֹל יִהְיֶה`,`kayem et hayeled hazeh le’aviv ule’imo, veyikare shemo beYisrael ${BOY8[1]} ben Daniel … Zeh hakatan gadol yihyeh`,`Keep this child for his father and mother, and let his name be called in Israel ${BOY8[1]} ben Daniel … May this little one grow to be great.`,'Go on');if(gone())return;A.good(4);
 /* the cup for his mother, and Hagomel */
 await next(()=>brit('groom',{late:1,wine:1,cupx:1,box:L,tap:W?['cup']:['bride']}));if(gone())return;
 if(W){await tap7(K,`${BOY8[1]}. The chazan drinks, and sends the cup to me.`,'I drink from it too.',['cup'],{});if(gone())return;A.pour&&A.pour()}
 else{await tap7(K,`${BOY8[1]}. The chazan drinks, and the cup goes to his mother.`,'I take it to Rachel.',['bride'],{});if(gone())return;A.pour&&A.pour()}
 brit('bride',{late:1,cupx:1,box:L});
 if(W){await okay('Daniel gives me our son.','Ten men are still here, so now I say Hagomel.','Say it');if(gone())return;cap('');await sayIt('gom8');if(gone())return;
  await line8('Everyone answers','אָמֵן. מִי שֶׁגְּמָלֵךְ כָּל טוֹב, הוּא יִגְמְלֵךְ כָּל טוֹב, סֶלָה','Amen. Mi shegemalech kol tov, Hu yigmelech kol tov, selah','Amen. May He who has done all good to you go on doing all good to you, selah.','Go on');if(gone())return}
 else{await okay('Rachel drinks from it, and I give her our son.','Ten men are still here, so now she says Hagomel.','Listen');if(gone())return;
  await line8('Rachel',BA+', הַגּוֹמֵל לְחַיָּבִים טוֹבוֹת, שֶׁגְּמָלַנִי כָּל טוֹב',BAt+', hagomel lechayavim tovot, shegemalani kol tov','Blessed are You, Hashem our God, King of the universe, who does good to those who don’t deserve it, and who has done all good to me.','Amen');if(gone())return;cap('');await sayIt('goa8');if(gone())return}

 /* ================= 4. the meal, in the same hall ================= */
 if(!await twinsGuests8(gone,next,say8,{hallBg,brit,nm,low,cm,DM,DD,SD,RM,ART})||gone())return;
 const hall={day:1,names:hallN,over:`<g transform="translate(1880 1452) scale(-1.4 1.4)">${PRAM8}</g>`},say={
  rb:['“This meal is a mitzvah. So sit and eat, and leave the plates to somebody else.”','Peninei Halacha, Mishpacha 8:10','“I will”'],
  gran:[`“I was in shul the day ${W?'you were':'Rachel was'} named. It rained, and we all walked home under one umbrella.”`,'','“I didn’t know that”'],
  bro:['“I’ve never held a baby. Will you show me?”','','“Sit down, and put your arm under his head”'],
  norm:SD==='norm'?['“I held him, and he looked straight at me. Which of them is which, now that they’re both in the pram?”','',`“${BOY8[1]} has the blue hat”`]:['“Which of them is which?”','',`“${BOY8[1]} has the blue hat”`],
  leah:[`“${BOY8[1]} and ${GIRL8[1]}. I’ve written them both down, so that I daven for the right people.”`,'','“Thank you, Leah”'],
  bow:[SD==='bow'?'“He slept on my knees from the first bracha to the last.”':'“He’s heavier than he looks.”','','“Thank you for holding him”'],
  dadr:[SD==='dadr'?'“So that’s what a sandek does. I sat down, and everyone else stood up.”':`“${BOY8[1]}. I like saying it.”`],
  dadd:[SD==='dadd'?'“I had the best seat in the room.”':'“I carried him in, and my arms are still bent.”'],
  noa:['“I put a pot of soup in your fridge again. The other pot is still at your flat.”','','“I’ll bring it back”'],
  f6:['“Did it hurt him?”','','“A little. He’s asleep now”']};
 S.t=585;await next(()=>shevaHall(hall,1370));if(gone())return;
 const r=await meal({at:'sheva',hall,bread:'loaf',food:['soup','chick'],men:12,ten:1,zimun:'brit',lead:'The Rabbi',up:'rb',mayim:'Uncle Norman',teach:1,k:K,
  mid:{then:['chick'],go:()=>shevaRound(gone,hall,say,'Between the courses I get up, and go round the tables.')},end:()=>shevaTen(gone,hall,K)});if(gone()||(r&&r.left))return;
 S8.sandek=SD;S8.sn=sn;return 1}
const S8={};
/* the white dot on a big picture */
const dot7B=(x,y)=>`<g pointer-events="none"><circle cx="${x}" cy="${y}" r="30" fill="#fff" opacity=".55"/><circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="#3a2417" stroke-width="3.5"/></g>`;

