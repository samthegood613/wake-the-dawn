/* ===== A NEW MONTH: the month is announced, Rosh Chodesh, and Kiddush Levanah =====
   Sam's rule: "when you can do, do. When you can't, show. When you can't, tell", with choices that have consequences.
   Sam, 1 January 2027: do, don't show. My siddur is a drawn book that I use with my hands: I put Ya'aleh veYavo in its place, turn back in it, close it, and
   say Hallel from it. Its small print says what to do when I've left Ya'aleh veYavo out, before I need to know it (1:10). Lines cut: team/archive/rosh-chodesh.md.
   The calendars, the siddur, the jobs, the fish, the pudding, the night and the moon are drawn here until they are painted.
   Halachah: Peninei Halakha, Zemanim (book 5), chapter 1, each section read on ph.yhb.org.il/en and noted beside its rule as 1:N.
   Supper is the shared meal (meal.js) at my own table, as I laid it: washing, Hamotzi, and bentshing with Ya'aleh veYavo in the third bracha
   (Berakhot 2:11, 2:13, 3:2, 3:6, 4:7). Without bread, each food has its bracha, Ha'adamah before Shehakol, and Borei Nefashot afterwards (9:8, 10:4).
   Chicken, fish and chocolate are Shehakol (8:3, 8:11).
   The order the tefillin come off is the game's own (tefOff in tefillin.js). The Hebrew is from Sefaria (Siddur Ashkenaz; Psalms 118:1-4).
   The translations are ours. Sam has ruled: Rachel says Hallel, as Rosh Chodesh is a women's festival. She does not say Musaf,
   and she is not there for Kiddush Levanah, so her chapter ends after supper */
YEAR.rc={n:'Rosh Chodesh',s:w=>w==='m'?'The new month, and the blessing on the moon':'The new month',b:'Peninei Halacha',src:'Zemanim 1',c:'#2b3a6b',own:1,p:[],go:roshChodesh};
MONTHS.splice(1,0,['Every month','',['rc']]);

/* ---- the drawings ---- */
/* the moon, lit on the left as we see it in Cape Town while it grows. full: past the half */
const rc_moonS=(x,y,r,full)=>`<circle cx="${x}" cy="${y}" r="${r*1.7}" fill="#fff3c4" opacity=".12"/><path d="M${x} ${y-r}A${r} ${r} 0 0 0 ${x} ${y+r}A${r*(full?.82:.55)} ${r} 0 0 ${full?0:1} ${x} ${y-r}z" fill="#fff3c4" stroke="#e8d48a" stroke-width="2"/>`;
THUMB.rc=()=>`<svg viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice"><rect width="120" height="100" fill="#1c2752"/>${[[18,20],[34,70],[96,18],[104,64],[78,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}${rc_moonS(62,48,27)}</svg>`;
/* the night outside the shul: its wall, the open door, and the porch roof over the step */
const rc_nightS=sky=>`<rect x="-1600" y="-1900" width="4100" height="3900" fill="${sky?'#0d1e4e':'#1c2752'}"/>${[...Array(46)].map((_,i)=>`<circle cx="${(i*197)%1100-100}" cy="${(i*73)%640-60}" r="${2+i%3}" fill="#fff" opacity="${.35+(i%4)*.15}"/>`).join('')}${sky?'':`<rect x="-600" y="1080" width="2100" height="900" fill="#4a4a5e"/><path d="M-600 1150h2100M-600 1250h2100" stroke="#35354a" stroke-width="5"/><g stroke="#241c22" stroke-width="5" stroke-linejoin="round"><path d="M-600 560H250V1080H-600z" fill="#8d7a5c"/><path d="M40 1080V820q85 -100 170 0V1080z" fill="#ffd98a"/><path d="M-600 680H400l-18 44H-600z" fill="#8a4a32"/><path d="M366 724V1080" stroke="#6b452a" stroke-width="16"/></g>`}`;
/* a cloud over the moon */
const rc_cloudS=(x,y,op,c='#8b93ad')=>`<g opacity="${op}" fill="${c}"><ellipse cx="${x}" cy="${y}" rx="120" ry="46"/><ellipse cx="${x-60}" cy="${y-24}" rx="64" ry="40"/><ellipse cx="${x+45}" cy="${y-30}" rx="74" ry="46"/><animateTransform attributeName="transform" type="translate" values="-14 0;14 0;-14 0" dur="6s" repeatCount="indefinite"/></g>`;
const RCL='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
 rc_he=(x,y,t,z=36,c='#2b1c10')=>`<text x="${x}" y="${y}" font-size="${z}" direction="rtl" text-anchor="start" font-family="'Frank Ruhl Libre',serif" font-weight="600" fill="${c}">${t}</text>`,
 rc_en=(x,y,t,z=28,c='#2b1c10',w=600,a='start')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" font-family="Lexend,sans-serif" font-weight="${w}" fill="${c}">${t}</text>`,
 rc_vaseS=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="-2" rx="34" ry="8" fill="#3a2010" opacity=".28"/>${RC_BUNCH}<path d="M-30 -60h60l-8 60h-44z" fill="#4b6f8c" stroke="#24384a" stroke-width="4"/></g>`,
 RC_BUNCH='<path d="M0 -40v-90M-25 -40l-24 -70M25 -40l26 -72" stroke="#4f7a3a" stroke-width="7" stroke-linecap="round"/><g stroke="#3a2417" stroke-width="2.5"><ellipse cy="-138" rx="22" ry="21" fill="#c9486a"/><ellipse cx="-52" cy="-118" rx="20" ry="19" fill="#e8b23a"/><ellipse cx="53" cy="-120" rx="20" ry="19" fill="#f0f0f0"/></g>';
/* my supper table, as the shared meal needs it: the cloth and the flowers are there if I put them there */
const rc_tableS=has=>`<rect x="-600" y="-600" width="2100" height="2600" fill="#e9d9bd"/><path d="M-600 500H1500V2000H-600z" fill="#8a5c38"/>${has.cloth?'<path d="M180 520h840l60 330H120z" fill="#fbf7ee" stroke="#8a7a66" stroke-width="4"/>':''}${has.flowers?rc_vaseS(600,600):''}`;
/* the siddur, open at the end of the Amidah. Each bracha is a line on the page, and the red ribbon is where I am. The cover on the right closes it */
const RC_AM={av:['אָבוֹת','Avot','the beginning'],shema:['שְׁמַע קוֹלֵנוּ','Shema Koleinu','hear our voice'],retz:['רְצֵה','Retzeh','the Temple service'],modim:['מוֹדִים','Modim','thanks'],steps:['','Three steps back','the end']},
 /* where each line stands: the one after Avot has room above it for what's left out */
 rc_at=K=>Object.fromEntries(K.map((k,i)=>[k,108+i*104+(i?26:0)])),RC_K1=['av','retz','modim','steps'],RC_K2=['av','shema','retz','modim'],
 rc_wood='<path d="M-900 120h2500M-900 330h2500M-900 560h2500M-900 770h2500" stroke="#5e3d27" stroke-width="5"/>',
 rc_bookS=(head,at='',y=0,H=850)=>`${rc_wood}<path d="M14 40H690V${H-12}H14z" fill="#00000033"/><g ${RCL}><path d="M26 22H676V${H-28}H26z" fill="#26365f"/><path d="M26 22H592V${H-44}H26z" fill="#f3ead2"/><path d="M34 22H584V${H-52}H34z" fill="#fffaf0"/></g><path d="M612 46h46v${H-98}h-46z" fill="none" stroke="#c9a14a" stroke-width="4"/>${rc_en(104,76,head,30,'#6b4a1c')}<path d="M104 94H562" stroke="#c9a66b" stroke-width="3"/>${at?`<path d="M54 22h28V${y+74}l-14 -15l-14 15z" fill="#b0283a" stroke="#6b1420" stroke-width="3"/>`:''}`,
 RC_DOTS=`<path d="M310 222h10M332 222h10M354 222h10" ${RCL}/>`,
 rc_rowS=(k,[he,en,sm],y,on,tap)=>`${on?`<path d="M98 ${y}H574V${y+94}H98z" fill="#ffe2a0"/>`:''}${rc_en(tap?142:108,y+40,en,29)}${sm?rc_en(tap?142:108,y+70,sm,22,'#6b5a48',400):''}${he?rc_he(566,y+50,he,he.length>16?31:36):''}<path d="M104 ${y+96}H562" stroke="#e0d2b0" stroke-width="2"/>${tap?`<circle cx="118" cy="${y+31}" r="8" fill="#c98a1c" stroke="#ffe2a0" stroke-width="5"/>`:''}`,
 rc_small={k:'small',x:100,y:556,w:470,h:92,dot:0,name:'The small print',art:`<path d="M102 568H564V638H102z" fill="#f3ead2" stroke="#a88c5c" stroke-width="2.5" stroke-dasharray="9 7"/>${rc_en(142,612,'If I left it out…',27)}<circle cx="120" cy="603" r="8" fill="#c98a1c" stroke="#ffe2a0" stroke-width="5"/>`},
 rc_cover={k:'close',x:594,y:22,w:96,h:670,name:'The cover, to close my siddur'};
/* a slip with the words on it */
const rc_slipS=(x,y)=>`<path d="M${x-196} ${y-34}h404v82h-404z" fill="#3a241733"/><path d="M${x-200} ${y-40}h400v80h-400z" fill="#fff3c4" ${RCL}/>${rc_he(x+186,y+14,'יַעֲלֶה וְיָבוֹא',40)}${rc_en(x-186,y+11,'Ya’aleh veYavo',24)}`;
/* how the moon looks on evening d of the month: full on the 15th, and lit on the left as it grows, as we see it in Cape Town */
const rc_moonIn=(x,y,r,d)=>{const f=d===29||d<2?0:d<=15?(d-1)/14:1-(d-15)/15,lit=d<=15,q=1-2*f;return`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="#2a3560" stroke="#1c2450" stroke-width="2.5"/>${f?`<path d="M${x} ${y-r}A${r} ${r} 0 0 ${lit?0:1} ${x} ${y+r}A${Math.abs(q)*r} ${r} 0 0 ${(q>0)===lit?1:0} ${x} ${y-r}z" fill="#fff0b8"/>`:''}`},
 RC_D=['Su','Mo','Tu','We','Th','Fr','Sa'],
 /* a month on my wall */
 rc_cell=(i,h)=>[28+(i%7)*107,176+Math.floor(i/7)*(h+5)],
 rc_calS=(n,t,h)=>`<path d="M-900 -900h2600v3000h-2600z" fill="#e9d9bd"/><path d="M18 30h772v${160+n*(h+5)}h-772z" fill="#3a241740"/><path d="M8 18h784v${170+n*(h+5)}h-784z" fill="#fffaf0" ${RCL}/><path d="M8 18h784v88h-784z" fill="#2f4f86" ${RCL}/>${[...Array(12)].map((_,i)=>`<path d="M${52+i*63} 4v28" stroke="#3a2417" stroke-width="7" stroke-linecap="round"/>`).join('')}${rc_en(400,78,t,38,'#fff6e2',600,'middle')}${RC_D.map((d,i)=>rc_en(28+i*107+51,152,d,30,'#6b5a48',600,'middle')).join('')}`,
 rc_ring=(x,y)=>`<path d="M${x-44} ${y+6}q-6 -50 46 -52q54 0 50 48q-4 48 -54 46q-44 -4 -38 -50" fill="none" stroke="#c42f3c" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="1"><animate attributeName="stroke-dashoffset" from="1" to="0" dur=".7s"/></path>`,
 rc_pencil=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-8)"><path d="M4 16h196v7h-196z" fill="#3a241733"/><path d="M0 -12h170v24h-170z" fill="#c42f3c" ${RCL}/><path d="M170 -12l36 12l-36 12z" fill="#f0d9ae" ${RCL}/></g><path d="M${x-40} ${y+18}h290v16h-290z" fill="#b98552" ${RCL}/>`;
/* the jobs of Monday evening */
const RC_JOB={knit:`<g ${RCL}><path d="M14 30L64 -66M34 36L88 -44" stroke="#c9a66b" stroke-width="10"/><ellipse rx="50" ry="46" fill="#b8476b"/><path d="M-38 -22q38 26 74 6M-44 8q36 22 84 0M-22 36q30 -40 20 -78" stroke="#e9a8bd" fill="none"/></g>`,
 sew:`<g ${RCL}><path d="M-64 -44l34 -18q30 20 60 0l34 18l-18 34l-16 -8v72h-60v-72l-16 8z" fill="#7f9fc0"/><path d="M0 -50v100" stroke-width="3"/><ellipse cy="-20" rx="6" ry="6" fill="#fff"/></g><path d="M0 24q26 -12 38 6t30 -6" stroke="#b0283a" stroke-width="4" fill="none"/><path d="M68 24l16 -26" stroke="#6b6f7c" stroke-width="6" stroke-linecap="round"/>`,
 paint:`<g ${RCL}><path d="M-46 -34q46 -44 92 0" fill="none"/><path d="M-46 -34h92v76h-92z" fill="#e6e0d4"/><ellipse cy="-34" rx="46" ry="13" fill="#4f9a8c"/><path d="M-46 -6h92v26h-92z" fill="#4f9a8c"/><path d="M58 46l16 -62" stroke="#c9a66b" stroke-width="13"/><path d="M68 -12l16 4l8 -34l-20 -5z" fill="#4f9a8c"/></g>`},
 rc_machS=on=>`<ellipse cx="190" cy="452" rx="150" ry="14" fill="#3a201044"/><g ${RCL}><path d="M50 110h280v340H50z" fill="#f4f5f7"/><path d="M50 166h280"/><path d="M220 124h84v28h-84z" fill="${on?'#8fd0c8':'#cfd4de'}"/><ellipse cx="88" cy="138" rx="14" ry="14" fill="#cfd4de"/><ellipse cx="190" cy="302" rx="100" ry="100" fill="#cfd4de"/><ellipse cx="190" cy="302" rx="76" ry="76" fill="${on?'#9fd0e6':'#eef3f6'}"/></g><g>${on?'<animateTransform attributeName="transform" type="rotate" from="0 190 302" to="360 190 302" dur="1.6s" repeatCount="indefinite"/>':''}<path d="M140 320q24 -44 56 -14t50 -18q-4 66 -56 70q-40 0 -50 -38z" fill="#c9486a"/><path d="M150 300q30 -40 70 -14l-30 26z" fill="#e8b23a"/></g>`,
 rc_hobS=on=>`<ellipse cx="690" cy="452" rx="160" ry="14" fill="#3a201044"/><g ${RCL}><path d="M540 220h300v230H540z" fill="#dfe2e8"/><path d="M576 290h228v130H576z" fill="#4a4d5c"/><path d="M540 220h300v-20h-300z" fill="#3a3d48"/><path d="M620 90h140v106h-140z" fill="#c8705a"/><path d="M620 124h-26M760 124h26" stroke-width="12"/><path d="M612 90h156" stroke-width="12"/><ellipse cx="690" cy="76" rx="12" ry="9" fill="#3a2417"/></g>${on?'<path d="M640 202q8 -14 14 0M682 202q8 -14 14 0M724 202q8 -14 14 0" stroke="#3f8fd0" stroke-width="6" fill="none"/><path d="M660 56q-14 -20 0 -40M700 50q-14 -20 0 -40M736 56q-14 -20 0 -40" stroke="#8fa6b4" stroke-width="7" fill="none" stroke-linecap="round"/>':''}`,
 rc_baskS=`<ellipse cx="450" cy="784" rx="170" ry="14" fill="#3a201055"/><g ${RCL}><path d="M282 638q168 46 336 0l-34 130q-134 34 -268 0z" fill="#c08a4a"/><path d="M296 684q154 40 308 0M308 726q142 36 284 0M360 652l10 126M450 662v124M540 652l-10 126" fill="none" stroke="#8a5c2c"/></g>`;
/* tefillin with their strap. turns: how much of it is wound */
const rc_tefS=(x,y,turns,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="4" cy="34" rx="92" ry="12" fill="#3a201044"/>${turns<3?`<path d="M58 18q${86-turns*26} 6 ${74-turns*20} 44t-${60-turns*16} 30q-50 0 -40 30" fill="none" stroke="#141216" stroke-width="13" stroke-linecap="round"/>`:''}<g stroke="#000" stroke-width="4" stroke-linejoin="round"><path d="M-66 4h132v26h-132z" fill="#2a272e"/><path d="M-38 -62h76v66h-76z" fill="#1c1a1e"/></g><path d="M-30 -54h22v50" fill="none" stroke="#56525c" stroke-width="4"/>${[...Array(turns)].map((_,i)=>`<path d="M${-58+i*15} 0v34M${58-i*15} 0v34" stroke="#0c0b0e" stroke-width="12"/><path d="M${-62+i*15} 2v30M${54-i*15} 2v30" stroke="#5a5660" stroke-width="2"/>`).join('')}</g>`;
/* supper: what isn't painted yet */
const rc_dishS=s=>`<ellipse cx="100" cy="112" rx="96" ry="34" fill="#fffaf0" stroke="#3a5a86" stroke-width="6"/><g stroke="#3a2417" stroke-width="4">${s}</g>`,
 rc_loafS=(x,y)=>`<g ${RCL}><ellipse cx="${x}" cy="${y-6}" rx="92" ry="16" fill="#b98552"/><path d="M${x-80} ${y-12}q-12 -66 40 -70h80q52 4 40 70z" fill="#d9a058"/><path d="M${x-42} ${y-76}l18 30M${x-4} ${y-80}l18 32M${x+34} ${y-78}l16 30" fill="none" stroke="#8a5a2c"/></g>`;

/* ---- the Hebrew, from Sefaria ---- */
Object.assign(SAY,{
 rcyaaleh:{n:'Ya’aleh veYavo',ph:[['אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, יַעֲלֶה וְיָבֹא וְיַגִּיעַ וְיֵרָאֶה וְיֵרָצֶה וְיִשָּׁמַע','Eloheinu vElohei avoteinu, ya’aleh veyavo veyagia veyera’eh veyeratzeh veyishama','Our God and God of our fathers, may there rise and come, reach, be seen, be accepted and be heard,'],['וְיִפָּקֵד וְיִזָּכֵר זִכְרוֹנֵנוּ וּפִקְדוֹנֵנוּ וְזִכְרוֹן אֲבוֹתֵינוּ','veyipaked veyizacher zichroneinu ufikdoneinu vezichron avoteinu','be counted and remembered, our memory and that of our fathers,'],['וְזִכְרוֹן מָשִׁיחַ בֶּן דָּוִד עַבְדֶּךָ, וְזִכְרוֹן יְרוּשָׁלַיִם עִיר קָדְשֶׁךָ','vezichron mashiach ben David avdecha, vezichron Yerushalayim ir kodshecha','of the Mashiach son of David, and of Jerusalem Your holy city,'],['וְזִכְרוֹן כָּל עַמְּךָ בֵּית יִשְׂרָאֵל לְפָנֶיךָ','vezichron kol amcha beit Yisrael lefanecha','and of all Your people, before You,'],['לִפְלֵיטָה לְטוֹבָה לְחֵן וּלְחֶסֶד וּלְרַחֲמִים לְחַיִּים וּלְשָׁלוֹם','lifleitah letovah, lechen ulechesed ulerachamim, lechayim uleshalom','for rescue and good, grace, kindness and mercy, life and peace,'],['בְּיוֹם רֹאשׁ הַחֹדֶשׁ הַזֶּה','beyom rosh hachodesh hazeh','on this day of the new month.'],['זָכְרֵנוּ ה׳ אֱלֹהֵינוּ בּוֹ לְטוֹבָה, וּפָקְדֵנוּ בוֹ לִבְרָכָה, וְהוֹשִׁיעֵנוּ בוֹ לְחַיִּים','Zochreinu Hashem Eloheinu bo letovah, ufokdeinu vo livrachah, vehoshi’einu vo lechayim','Remember us on it for good, Hashem, keep us in mind for blessing, and save us for life.'],['וּבִדְבַר יְשׁוּעָה וְרַחֲמִים חוּס וְחָנֵּנוּ וְרַחֵם עָלֵינוּ וְהוֹשִׁיעֵנוּ','uvidvar yeshuah verachamim, chus vechonenu, verachem aleinu vehoshi’einu','With salvation and mercy, spare us, be gracious to us and save us.'],['כִּי אֵלֶיךָ עֵינֵינוּ, כִּי אֵל מֶלֶךְ חַנּוּן וְרַחוּם אָתָּה','ki elecha eineinu, ki El melech chanun verachum atah','Our eyes are on You, gracious and merciful King.']]},
 rchallel:{n:'The bracha before Hallel',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],[KID,KIDt,'who made us holy with His mitzvot and commanded us'],['לִקְרֹא אֶת הַהַלֵּל','likro et haHallel','to read the Hallel.']]},
 rcmoon:{n:'The blessing on the moon',ph:[['בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בְּמַאֲמָרוֹ בָּרָא שְׁחָקִים, וּבְרוּחַ פִּיו כָּל צְבָאָם',BAt+', asher bema’amaro bara shechakim, uveru’ach piv kol tzeva’am','Blessed are You, Hashem our God, King of the universe, who made the skies with His word, and all they hold with His breath.'],['חֹק וּזְמַן נָתַן לָהֶם שֶׁלֹּא יְשַׁנּוּ אֶת תַּפְקִידָם, שָׂשִׂים וּשְׂמֵחִים לַעֲשׂוֹת רְצוֹן קוֹנָם','chok uzman natan lahem shelo yeshanu et tafkidam, sasim usmeichim la’asot retzon konam','He gave them a law and a time, not to change their task. They are glad to do their Maker’s will.'],['פּוֹעֵל אֱמֶת שֶׁפְּעֻלָּתוֹ אֱמֶת, וְלַלְּבָנָה אָמַר שֶׁתִּתְחַדֵּשׁ, עֲטֶרֶת תִּפְאֶרֶת לַעֲמוּסֵי בָטֶן','po’el emet shepe’ulato emet, velalevanah amar shetitchadesh, ateret tiferet la’amusei vaten','He works in truth. He told the moon to renew itself, a crown of glory for those He has carried from the womb,'],['שֶׁהֵם עֲתִידִים לְהִתְחַדֵּשׁ כְּמוֹתָהּ, וּלְפָאֵר לְיוֹצְרָם עַל שֵׁם כְּבוֹד מַלְכוּתוֹ','shehem atidim lehitchadesh kemotah, ulefa’er leyotzram al shem kevod malchuto','who will one day be renewed like it, and will praise the One who formed them.'],['בָּרוּךְ אַתָּה ה׳ מְחַדֵּשׁ חֳדָשִׁים','Baruch atah Hashem, mechadesh chodashim','Blessed are You, Hashem, who renews the months.']]}});
/* said three times, rising a little each time, as at a wedding (1:16; Rama 426:2). Siddur Ashkenaz, Birkat HaLevanah, on Sefaria */
const RC_ROKED=['כְּשֵׁם שֶׁאֲנִי רוֹקֵד כְּנֶגְדֵּךְ וְאֵינִי יָכוֹל לִנְגּוֹעַ בָּךְ','“Just as I dance before you and can’t touch you…”'];
PAGES.rcyaaleh=[1,1,1,1,1,1,1,1,1];PAGES.rchallel=[1,1,1];PAGES.rcmoon=[1,1,1,1,1];

function roshChodesh(a){const my=++run,gone=()=>my!==run;(async()=>{const o={bread:0,home:0,treat:'',night:''},W=S.who==='w';let q;
 const clk=()=>$('#clk').textContent=clock(),later=(ms,fn)=>setTimeout(()=>{if(!gone())fn()},ms),
  next=async(t,fn)=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await wait(600);if(gone())return;S.t=t;fn();clk();$('#fade').style.opacity=0;await wait(250)},
  /* a picture that keeps a part of itself (w by h, around cx,cy) between the words and the buttons */
  scene1=(Wd,Hd,cx,cy,w,h,inner)=>{easel(Wd,Hd,cx,inner);const base=shulFit;shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;Z=[cx,cy,Math.max(h,(b-t)*w/vw)];base()};Z=[cx,cy,h];shulFit()},
  room=(n,x,cx=600,cy=520,w=640,h=520)=>scene1(ROOMS.living[1],800,cx,cy,w,h,roomPic('living',n)+(x||'')),
  drawing=(s,cy=680,w=640,h=460)=>scene1(1200,1350,600,cy,w,h,s),
  dim=(a,c='#0c1545')=>`<rect x="-3000" y="-3000" width="9000" height="9000" fill="${c}" opacity="${a}" pointer-events="none"/>`,
  man=(k,x,floor,H,flip)=>`<ellipse cx="${x}" cy="${floor}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${figW(k,x,floor,H,flip)}`,
  me=(x,floor,H,flip)=>man(S.who+'_stand',x,floor,H,flip),
  atShul=(night,lv)=>{shulView(0,lv);if(night)$('#shul svg').insertAdjacentHTML('beforeend',dim(.32))},
  wrong=()=>{A.no();helped('rc')},
  sheet=(h,c,sub='')=>{cap(c,sub);panel(h,0);document.body.className='pan sh';shulFit&&shulFit()},
  page=(he,en,src='')=>`<div class="page mz5" style="--c:#2b3a6b"><p class="he">${he}</p><p class="tr">${en}</p>${src?`<p class="tr" style="opacity:.7;font-size:.86em">${src}</p>`:''}</div>`,
  read=(c,h,b,sub='')=>kept(()=>new Promise(f=>{sheet(h+`<button class="btn" data-n style="margin-top:8px">${b}</button>`,c,sub);on('[data-n]',()=>{A.page();$('#panel').innerHTML='';f(1)})})),
  /* in my living room: the window on the left, my siddur open on the table, the front door on the right */
  DOOR=()=>TP('door',1030,180,125,470,'The front door'),BOOK=()=>TP('book',450,430,140,90,'My siddur, on the table'),WIN=()=>TP('win',60,130,155,380,'The window'),
  left=(n,x='')=>room(n,me(700,760,430)+x,450,430,780,560),right=(n,x='')=>room(n,me(820,760,430)+x,820,470,720,560),
  tapOn=async(c,sub='')=>{const r=await pickOne(c,sub,[]);if(!gone())$$('#shul .tp').forEach(e=>e.remove());return r},
  /* in shul I tap myself to stand up */
  rise=async(c,sub='')=>{$('#shul svg').insertAdjacentHTML('beforeend',TP('me',W?-6:850,1150,W?146:150,190,'Me, in my seat'));await tapOn(c,sub);if(gone())return;standUp();A.cloth();await wait(900)},
  /* my phone buzzes in my pocket */
  buzz=(x,floor=760)=>`<g stroke="#ffc75e" stroke-width="5" fill="none" stroke-linecap="round"><path d="M${x-52} ${floor-236}q-14 24 0 48M${x-68} ${floor-246}q-20 34 0 68M${x+52} ${floor-236}q14 24 0 48M${x+68} ${floor-246}q20 34 0 68"><animate attributeName="opacity" values="1;.2;1" dur=".7s" repeatCount="indefinite"/></path></g>${TP('phone',x-70,floor-290,140,160,'My phone, in my pocket')}`,
  /* the siddur at the Amidah. at: where I am. right: the line I go to, or 'close'. why: what each other line says */
  siddur=(c,sub,at,right,why,print,Y=rc_at(RC_K1))=>byHand({W:700,H:710,bg:'#7a5236',box:[14,16,676,674],say:c,sub,back:()=>rc_bookS('The Amidah',at,Y[at],710)+RC_K1.filter(k=>k!==right&&!why[k]).map(k=>rc_rowS(k,RC_AM[k],Y[k],k===at)).join('')+RC_DOTS,
   things:()=>[...RC_K1.filter(k=>k===right||why[k]).map(k=>({k,x:100,y:Y[k],w:474,h:98,dot:0,name:RC_AM[k][1],art:rc_rowS(k,RC_AM[k],Y[k],k===at,1)})),rc_cover,rc_small].map(g=>({...g,tap:ui=>{if(g.k==='small'){A.page();return ui.say(print,'The small print in my siddur')}if(g.k!==right){helped('rc');return ui.say(why[g.k]||'I haven’t finished with it yet.','',1)}A.page();A.good(3);ui.done(g.k)}}))}),
  PRINT={night:'At Ma’ariv I don’t go back for it, because the new month wasn’t declared at night. If I notice before saying Hashem’s name at the end of Retzeh, I say it there.',
   day:'Straight after Retzeh, I say it there. Once I’ve begun Modim, I go back to Retzeh. Once I’ve stepped back, I say the whole Amidah again.',
   sure:'If I can’t remember, most likely I left it out, and I say the Amidah again. If I thought about it in the middle, and meant to add it, I take it that I did.'};
 a=await pickUp('rc','I was in the middle of the new month.',a,1);if(gone())return;

 /* ======== 1. The Shabbat before: the new month is announced, standing (1:8) ======== */
 S.L=S.Ls=1;NO=0;
 await next(630,()=>atShul(0,'sh'));if(gone())return;
 await rise('Shabbat morning. The chazan takes the Torah scroll in his arms to announce the new month.','We stand for this, as people once stood before the court that declared it.');if(gone())return;
 await read('He asks for a good month, and we all join in.',page('יְחַדְּשֵׁהוּ הַקָּדוֹשׁ בָּרוּךְ הוּא עָלֵינוּ וְעַל כָּל עַמּוֹ בֵּית יִשְׂרָאֵל… לְטוֹבָה וְלִבְרָכָה','May the Holy One, blessed be He, renew it for us and for all His people Israel, for good and for blessing.'),'Amen');if(gone())return;
 await okay('He gives the molad, the moment the new moon appears. “Rosh Chodesh Shevat will be on Tuesday.”','It’s said on Shabbat, when everyone is here to hear it.','Go home');if(gone())return;
 /* the calendar on my wall: I ring the day myself, once Shabbat is out */
 {const C=[['s21',21],['s22',22],['s23',23],['s24',24],['s25',25],['s26',26],['s27',27],['s28',28],['s29',29],['tue',1],['we',2],['th',3],['fr',4],['sa',5]],
   no={s27:'That’s the Shabbat that’s just ending. He told us about a day that’s still coming.',s29:'The 29th of Tevet is the last day of the old month. He said Tuesday.'};let ring='';
  await next(1230,()=>easel(800,720,400,rc_calS(2,'Tevet and Shevat',170)));if(gone())return;
  await byHand({W:800,H:720,bg:'#e9d9bd',box:[0,0,800,690],say:'Shabbat is out, and I can write. I ring Rosh Chodesh on my calendar.',
   back:()=>rc_calS(2,'Tevet and Shevat',170)+rc_pencil(300,622),
   things:()=>C.map(([k,n],i)=>{const[x,y]=rc_cell(i,170);return{k,x,y,w:102,h:170,dot:0,name:`${RC_D[i%7]} ${n} ${n>20?'Tevet':'Shevat'}`,art:`<path d="M${x} ${y}h102v170h-102z" fill="${n>20?'#f3ead2':'#e6eefb'}" stroke="#b9a88a" stroke-width="2.5"/>${rc_en(x+51,y+84,n,46,'#2b1c10',600,'middle')}${n===1||k==='s21'?rc_en(x+51,y+150,n===1?'Shevat':'Tevet',23,'#2f4f86',600,'middle'):''}`,
    tap:ui=>{if(ui.busy)return;if(k==='tue'){ui.busy=1;A.noise(2400,.3,.08,0,.9);ring=rc_ring(x+51,y+68);ui.draw();return later(1100,()=>{A.good(4);ui.done('tue')})}helped('rc');ui.say(no[k]||(n<6?'He said Tuesday.':'He said Tuesday. The new month begins where the numbers start again at one.'),'',1)}}}),front:()=>ring})}if(gone())return;
 await okay('Tuesday, the 1st of Shevat.','The day begins the evening before, so for me it starts on Monday night.','Go to Monday evening');if(gone())return;

 /* ======== 2. The moon I can't see yet, and Ma’ariv: Ya’aleh veYavo left out is not gone back for, unless caught before Hashem's name at the end of Retzeh (1:10) ======== */
 const sky=()=>scene1(1200,900,600,430,960,800,`<path d="M-3000 -3000h9000v9000h-9000z" fill="#4a3322"/><clipPath id="rcw"><path d="M140 40H1060V820H140z"/></clipPath><g clip-path="url(#rcw)"><image href="${IMG.view_n}" x="-20" y="20" width="1240" height="826" preserveAspectRatio="xMidYMid slice"/></g><g stroke="#8a6440" stroke-width="28" fill="none"><path d="M140 40H1060V820H140z"/><path d="M600 40V820M140 430H1060" stroke-width="16"/></g>`);
 await next(1170,()=>left('_n',WIN()));if(gone())return;
 await tapOn('Monday evening. Rosh Chodesh is beginning. Is there a moon?');if(gone())return;
 A.cloth();sky();
 await okay('No moon. It’s up there, with its dark side to us. In a day or two there’ll be a thin line of light.','','Time for Ma’ariv');if(gone())return;
 right('_n',DOOR()+(W?BOOK():''));q=await tapOn(W?'Shall I daven in shul, or at home?':'I go to shul for Ma’ariv.');if(gone())return;o.home=q==='book'?1:0;
 if(!o.home){A.door();await next(1175,()=>atShul(1));if(gone())return;await rise('The gabbai calls out “Ya’aleh veYavo!” to remind us of the extra words for today.','I stand up for the Amidah.');if(gone())return}
 else A.page();
 await siddur('I take my three steps back, and then it comes to me: I left out Ya’aleh veYavo.','I can turn back in my siddur, or close it. There’s small print on the page.','steps','close',{retz:'At Shacharit or Mincha I’d go back. At Ma’ariv I don’t, because the new month wasn’t declared at night.',av:'Not at Ma’ariv. I don’t repeat the Amidah, or even one bracha, for it.'},PRINT.night);if(gone())return;

 /* ======== 7. The women's custom: some work is left, and no big job is planned (1:7). Some leave all that is left on Chol Hamoed; cooking and the washing machine stay permitted ======== */
 if(W){const bask=new Set(),did=new Set(),AT={knit:[150,480],sew:[450,470],paint:[750,484]},IN={knit:[362,638],sew:[458,626],paint:[548,626]},
   SAYS={knit:'The needles go into the basket until the day is over.',sew:'The button can wait until the day is over.',paint:'A big job like painting isn’t even planned for Rosh Chodesh.'},
   back=()=>`<path d="M-900 -900h2700v1300h-2700z" fill="#dfe6df"/><path d="M-900 380h2700v1700h-2700z" fill="#a5764a" ${RCL}/><path d="M-900 460h2700M-900 580h2700M-900 720h2700" stroke="#8f6239" stroke-width="4"/>`;
  await next(1230,()=>easel(900,810,450,back()));if(gone())return;
  await byHand({W:900,H:810,bg:'#dfe6df',box:[30,20,840,780],say:'Home again. On Rosh Chodesh women have a custom of leaving some work, so that the day feels different.',sub:'Sewing and knitting, for example. What waits goes into my basket.',back,
   things:()=>[...[{k:'wash',x:50,y:30,w:280,h:350,dot:did.has('wash')?0:1,name:'The washing machine',art:`<g transform="translate(0 -72)">${rc_machS(did.has('wash'))}</g>`,tap:ui=>{did.add('wash');A.water();ui.say('The washing machine is allowed. It takes almost no effort.');ui.draw()}},
     {k:'cook',x:540,y:20,w:300,h:360,dot:did.has('cook')?0:1,name:'The pot on the stove',art:`<g transform="translate(0 -20)">${rc_hobS(did.has('cook'))}</g>`,tap:ui=>{did.add('cook');A.glug();ui.say('Cooking is allowed on Rosh Chodesh. I warm up my soup.');ui.draw()}},
     ].map(z=>({...z,art:`<clipPath id="jb_${z.k}"><path d="M0 -60h900v438h-900z"/></clipPath><g clip-path="url(#jb_${z.k})">${z.art}</g>`})),...Object.keys(AT).filter(k=>!bask.has(k)).map(k=>({k,x:AT[k][0]-80,y:AT[k][1]-80,w:160,h:140,name:{knit:'My knitting',sew:'The shirt with a button to sew on',paint:'The paint for the bookshelf'}[k],art:`<ellipse cx="${AT[k][0]}" cy="${AT[k][1]+50}" rx="70" ry="12" fill="#3a201044"/><g transform="translate(${AT[k]})">${RC_JOB[k]}</g>`}))],
   places:()=>({bask:[250,570,400,220,'My basket']}),
   drop:(k,p,ui)=>{if(!AT[k]){helped('rc');ui.say(k==='wash'?'The washing machine can stay. It’s allowed, because it takes almost no effort.':'Cooking is allowed on Rosh Chodesh.','',1);return false}bask.add(k);A.cloth();ui.say(SAYS[k],bask.size===1?'Some leave every kind of work that isn’t done on Chol Hamoed. Going out to earn a living is allowed.':'');return true},
   front:()=>[...bask].map(k=>`<g transform="translate(${IN[k]}) scale(.9)">${RC_JOB[k]}</g>`).join('')+rc_baskS,
   bar:()=>bask.size?['Done for tonight',ui=>ui.done([...bask].join(','))]:null})}
 else{await next(1230,()=>right('_n',buzz(820)));if(gone())return;
  A.buzz();await tapOn('Home again. My phone buzzes in my pocket.');if(gone())return;
  await chatWith('Noa',['N','#8c5a7a','noa'],'Chodesh tov! My knitting stays in the basket tonight. It’s our custom for Rosh Chodesh. The washing machine’s still going, that one’s fine.',[{th:'What do I write?',o:[['Chodesh tov!','I will. No big jobs for me until it’s over.'],['Is supper allowed?','It is! Cooking and baking are fine.']]}],'Put my phone down')}
 if(gone())return;

 /* ======== 3. Shacharit: a knock as the reminder (1:10), and I put Ya'aleh veYavo into Retzeh (1:10) ======== */
 await next(420,()=>right('',DOOR()+(W?BOOK():'')));if(gone())return;
 q=await tapOn('Tuesday, Rosh Chodesh.',W?'In shul, or at home?':'');if(gone())return;o.home=q==='book'?1:0;
 if(!o.home){A.door();await next(435,()=>atShul());if(gone())return;A.tone(90,.12,.3);await wait(320);if(gone())return;A.tone(90,.12,.3);
  await rise((W?'':'My tefillin are on. ')+'Just before the Amidah: two bangs on the bimah. They mean Ya’aleh veYavo.','Nobody talks at this point of Shacharit, so a knock does it.');if(gone())return}
 else A.page();
 const Y2=rc_at(RC_K2),page2=at=>rc_bookS('The Amidah',at,Y2[at],612)+RC_K2.map(k=>rc_rowS(k,RC_AM[k],Y2[k],k===at)).join('')+RC_DOTS;
 await byHand({W:700,H:730,bg:'#7a5236',box:[14,16,676,704],say:o.home?'Nobody will remind me at home, so I mark the place first. Where do the words go?':'Where in the Amidah do the words go?',
  back:()=>page2(''),
  things:()=>[{k:'slip',x:140,y:616,w:420,h:96,name:'Ya’aleh veYavo',dot:0,art:rc_slipS(350,662)}],
  places:()=>Object.fromEntries(['shema','retz','modim'].map(k=>[k,[100,Y2[k],474,98,RC_AM[k][1]]])),
  drop:(k,p,ui)=>{if(p==='retz'){A.good(4);ui.done('retz');return true}helped('rc');ui.say(p==='shema'?'We ask for many things here, but these words go with the Temple. In Retzeh we ask for its service to come back, and with it the offerings of Rosh Chodesh.':'Modim is for thanks. These words belong just before it, where we ask for the Temple service to come back.','',1);return false}});if(gone())return;
 cap('');await sayIt('rcyaaleh');if(gone())return;

 /* the slip: what I do depends on how far I've got (1:10). The ribbon goes down the page by itself, and I put the words in as it passes */
 await next(440,()=>{if(o.home)room('',me(600,760,430));else{atShul();standUp()}});if(gone())return;
 await okay('Another Rosh Chodesh, months later. I’m davening quickly.','','Begin the Amidah');if(gone())return;
 {const ST=['av','shema','retz','retz','modim'];let i=0,over=0;
  q=await byHand({W:700,H:730,bg:'#7a5236',box:[14,16,676,704],say:'The ribbon shows where I am. I put the words in when I get to their place.',
   back:()=>page2(ST[i]),
   things:()=>[{k:'slip',x:140,y:616,w:420,h:96,name:'Ya’aleh veYavo',dot:0,art:rc_slipS(350,662),tap:ui=>{if(over)return;if(i<2){A.tick();return ui.say('Not yet. I’m still at '+RC_AM[ST[i]][1]+'.')}over=1;ui.done('quick')}}],
   start:ui=>{const go=()=>{if(over)return;i++;A.page();ui.draw();if(i===3)ui.say('“…who brings His presence back to Zion.” That’s the end of Retzeh.');if(i===4){over=1;return later(900,()=>ui.done('late'))}later(2600,go)};later(2600,go)}})}if(gone())return;
 if(q==='quick'){A.good(3);await okay('Retzeh, and I say Ya’aleh veYavo right here before I go on to Modim.','','A month later');if(gone())return}
 await siddur(q==='quick'?'This time I miss it. I’ve begun Modim when I notice.':'“Modim anachnu lach…” I’ve begun Modim, and now I notice.','Where do I go from here?','modim','retz',{modim:'Once I’ve started Modim it can’t just go in here. I go back to Retzeh.',av:'Not as far as that. Until I’ve stepped back at the end, I only go back to Retzeh.'},PRINT.day);if(gone())return;
 await siddur('I say Retzeh again, and go on to the end. Another month, I only notice after I’ve stepped back.','','steps','av',{retz:'My feet have moved back, so that Amidah is finished. I say it all again.',close:'At Shacharit and Mincha it has to be said. I say the Amidah again.'},PRINT.day);if(gone())return;
 /* unsure: assume it was left out, unless I meant in the middle to add it (1:10, note 13) */
 await siddur('And once, I finish and can’t remember whether I said it.','','steps','av',{close:'Habit is strong, and most likely I left it out. I daven again.',retz:'I’ve stepped back, so I don’t go back into the middle. I say it all again.'},PRINT.sure);if(gone())return;

 /* ======== 4. Hallel: standing (1:13), shortened and with a bracha for Ashkenazim (1:12), in order (1:13), Hodu answered (1:13) ======== */
 await next(465,()=>{if(o.home)left('',BOOK());else atShul()});if(gone())return;
 {const c='Straight after Shacharit comes Hallel, psalms of praise.'+(W?' Rosh Chodesh is a women’s festival.':''),s='I stand, because Hallel is giving witness, and witnesses stand. Someone who is ill may sit.';
  if(o.home){await tapOn(c,s);A.page()}else await rise(c,s)}if(gone())return;
 {const A1={bra:['בָּרוּךְ אַתָּה ה׳','The bracha','before Hallel'],113:['הַלְלוּיָהּ','Psalm 113','Praise, you servants of Hashem'],114:['בְּצֵאת יִשְׂרָאֵל','Psalm 114','When Israel came out of Egypt'],'115a':['לֹא לָנוּ','Psalm 115, 1 to 11','not said on Rosh Chodesh'],'115b':['ה׳ זְכָרָנוּ','Psalm 115, from 12','Hashem has remembered us']},
   B1={'116a':['אָהַבְתִּי','Psalm 116, 1 to 11','not said on Rosh Chodesh'],'116b':['מָה אָשִׁיב','Psalm 116, from 12','How can I repay Hashem?'],117:['הַלְלוּ אֶת ה׳','Psalm 117','Praise Hashem, all you nations'],118:['הוֹדוּ לַה׳','Psalm 118','Give thanks to Hashem']};
  /* I say each paragraph by tapping it, in order. What is left out on Rosh Chodesh is grey */
  const hal=(P,keys,order,c,s='',n=0)=>byHand({W:700,H:850,bg:'#7a5236',box:[14,16,676,810],say:c,sub:s,back:()=>rc_bookS('Hallel'),
   things:()=>keys.map((k,i)=>{const y=108+i*134,out=/5a|6a/.test(k),at=order.indexOf(k),done=at>-1&&at<n;return{k:'h'+k,x:98,y,w:476,h:122,dot:0,name:P[k][1],art:`<g opacity="${out?.5:1}">${done?`<path d="M98 ${y}h476v126h-476z" fill="#ffe2a0"/>`:''}${rc_en(out?108:142,y+84,P[k][1],26)}${rc_en(out?108:142,y+112,P[k][2],22,'#6b5a48',400)}${rc_he(562,y+48,P[k][0],40)}<path d="M104 ${y+128}H562" stroke="#e0d2b0" stroke-width="2"/></g>${out||done?'':`<circle cx="118" cy="${y+76}" r="8" fill="#c98a1c" stroke="#ffe2a0" stroke-width="5"/>`}`,
     tap:ui=>{if(done||ui.busy)return;if(k===order[n]){n++;A.tone([262,294,330,392][n%4],.6,.07,0,'triangle');ui.say('');if(n===order.length){ui.busy=1;later(650,()=>ui.done(k))}return ui.draw()}helped('rc');ui.say(out?'On Rosh Chodesh we leave out two paragraphs. It shows that today’s Hallel is a custom, and not an obligation.':order[n]==='bra'?'The Ashkenazi custom is to say the bracha first, even when saying Hallel alone.':'Hallel is said in order, from beginning to end.','',1)}}})});
  const K=['bra','113','114','115a','115b'];
  await hal(A1,K,['bra'],'I open at Hallel.');if(gone())return;cap('');await sayIt('rchallel');if(gone())return;
  await hal(A1,K,['bra','113','114','115b'],'I say it in order, and I don’t stop to talk.','',1);if(gone())return;A.page();
  await hal(B1,['116a','116b','117','118'],['116b','117','118'],'I turn the page.');if(gone())return;A.page()}
 /* the four verses of Psalm 118: Ashkenazim answer each with the first (1:13) */
 {const L=[['הוֹדוּ לַה׳ כִּי טוֹב','Give thanks to Hashem, for He is good'],['יֹאמַר נָא יִשְׂרָאֵל','Let Israel say it'],['יֹאמְרוּ נָא בֵית אַהֲרֹן','Let the house of Aharon say it'],['יֹאמְרוּ נָא יִרְאֵי ה׳','Let those who fear Hashem say it']];let n=0;
  await byHand({W:700,H:850,bg:'#7a5236',box:[14,16,676,810],say:o.home?'I read each verse, and after it I say “Hodu”.':'The leader sings a verse, and we all answer “Hodu”.',back:()=>rc_bookS('Psalm 118')+L.map(([h,e],i)=>{const y=108+i*114;return`<g opacity="${i>n?.45:1}">${i===n?`<path d="M98 ${y}h476v108h-476z" fill="#ffe2a0"/>`:''}${rc_he(562,y+48,h,38)}${rc_en(108,y+90,e,22,'#6b5a48',400)}</g>`}).join(''),
   things:()=>[{k:'hodu',x:56,y:580,w:516,h:200,dot:0,name:'Hodu laShem ki tov, ki le’olam chasdo',art:`<path d="M60 584h508v190h-508z" fill="#dfe9fb" ${RCL}/>${rc_he(548,640,'הוֹדוּ לַה׳ כִּי טוֹב',42)}${rc_he(548,692,'כִּי לְעוֹלָם חַסְדּוֹ',42)}${rc_en(314,746,'His kindness is for ever',25,'#3a3f58',600,'middle')}`,
    tap:ui=>{if(ui.busy)return;[262,330,392].forEach((f,i)=>A.tone(f*[1,1.12,1.25,1][n],.5,.07,i*.16,'triangle'));if(n===3){ui.busy=1;return later(700,()=>ui.done())}n++;ui.draw()}}]})}if(gone())return;
 if(!o.home){/* the Torah is read, with four people called up, from the daily offering to the offerings of Rosh Chodesh, Bamidbar 28:1-15 (1:14). Hebrew runs from right to left */
  let n=0;const X=[790,630,480,345],T=['A Kohen is called up first. We hear about the offering of every morning and every afternoon.','Then a Levi.','A third person.','And a fourth, because it’s Rosh Chodesh. The reading ends with the offerings for the beginning of each month.'],
   yad=()=>{const i=Math.max(0,n-1);return`<g pointer-events="none" transform="translate(${X[i]+60} ${n?330+i*30:236}) rotate(28)"><path d="M0 4l-9 -22h18z" fill="#eceef3" ${RCL}/><path d="M-7 -18h14v-130h-14zM-13 -174h26v26h-26z" fill="#c9ccd6" ${RCL}/></g>`};
  await next(475,()=>view('bimah',640,''));if(gone())return;
  await byHand({W:1200,H:800,box:[310,90,640,570],say:'The Torah is open on the bimah. Four people are called up today, one after another.',sub:'I follow the yad.',
   back:()=>`<image href="${IMG.bimah}" width="1200" height="800"/>`+X.slice(0,n).map((x,i)=>`<path d="M${x} ${205+i*36}l118 -28l30 300l-118 30z" fill="#ffc75e" opacity=".3"/>`).join(''),
   things:()=>X.map((x,i)=>i<n?null:{k:'c'+(i+1),x:x-4,y:180+i*36,w:140,h:330,name:['The first','The second','The third','The fourth'][i]+' part of the reading',tap:ui=>{if(i!==n){helped('rc');return ui.say('Hebrew runs from right to left, so the next part is further to the right.','',1)}n++;A.tone([330,370,392,440][i],.6,.07,0,'triangle');ui.say(T[i]);ui.draw()}}),
   front:yad,bar:()=>n===4?['The reading is finished',ui=>ui.done()]:null});if(gone())return}

 /* ======== 5. Before Musaf the tefillin come off, and are put away first (1:14). Musaf's middle bracha (1:14) ======== */
 if(!W){
  const off=[],ORD=['hand','head','arm'],N={hand:'The windings on my hand',head:'The head tefillin',arm:'The arm tefillin'},CR={hand:280,head:170,arm:210},
   seat=y=>`<path d="M-900 -900h2700v2900h-2700z" fill="#e6cfa4"/><path d="M-900 ${y}h2700v1500h-2700z" fill="#b5834c" ${RCL}/><path d="M-900 ${y+80}h2700M-900 ${y+190}h2700" stroke="#94683a" stroke-width="4"/>`;
  await next(480,()=>easel(900,900,450,seat(560)));if(gone())return;
  await byHand({W:900,H:900,bg:'#e6cfa4',box:[10,20,880,840],say:'Next is Musaf, the extra Amidah for today. First my tefillin come off.',sub:'Musaf is itself a sign of the day, so I don’t wear the sign of tefillin for it.',
   back:()=>seat(560)+(off.length?'<path d="M60 700q40 -60 90 -10t90 -14t70 30" fill="none" stroke="#141216" stroke-width="15" stroke-linecap="round"/>':'')+(off.includes('head')?rc_tefS(460,660,0):'')+(off.includes('arm')?rc_tefS(720,660,0):''),
   things:()=>['arm','head','hand'].map((k,i)=>{const x=20+i*295;return off.includes(k)?null:{k,x,y:40,w:270,h:470,name:N[k],art:`<clipPath id="tf_${k}"><rect x="${x}" y="40" width="270" height="470" rx="22"/></clipPath><g clip-path="url(#tf_${k})"><image href="${IMG['t_'+k]}" x="${x-45}" y="${40-CR[k]*.6}" width="360" height="660"/></g><rect x="${x}" y="40" width="270" height="470" rx="22" fill="none" ${RCL}/>`,
    tap:ui=>{if(ui.busy)return;if(k!==ORD[off.length]){helped('rc');return ui.say(k==='head'?'I go in the opposite order to putting them on. The last thing I wound was my hand.':'The arm went on first, so it comes off last.','',1)}off.push(k);A.cloth();ui.say({hand:'I loosen the strap from my fingers and hand.',head:'Then the head.',arm:'And last the arm, turn by turn.'}[k]);if(off.length===3){ui.busy=1;later(1100,()=>ui.done())}ui.draw()}}})});if(gone())return;
  {const T={head:0,arm:0},bag=new Set(),AT={head:[220,220],arm:[600,220]};
   await byHand({W:900,H:760,bg:'#b5834c',box:[30,60,840,690],say:'They go into their bag before Musaf. I wind each strap round its box.',
    back:()=>`<path d="M-900 -900h2700v2900h-2700z" fill="#b5834c"/><path d="M-900 120h2700M-900 380h2700M-900 640h2700" stroke="#94683a" stroke-width="4"/><ellipse cx="290" cy="708" rx="200" ry="20" fill="#3a201055"/>${[...bag].map((k,i)=>rc_tefS(230+i*130,470,3,.72)).join('')}${pic('o_tefillin',80,430,400,287)}`,
    things:()=>[...['head','arm'].filter(k=>!bag.has(k)).map(k=>({k,x:AT[k][0]-130,y:AT[k][1]-100,w:280,h:230,name:k==='head'?'The head tefillin':'The arm tefillin',art:rc_tefS(...AT[k],T[k],1.5),tap:T[k]<3?ui=>{T[k]++;A.cloth();if(T[k]===3)ui.say('The strap is wound. Into the bag.');ui.draw()}:null})),
     {k:'sid',x:600,y:430,w:250,h:250,name:'My siddur, for Musaf',still:1,art:`<ellipse cx="730" cy="672" rx="118" ry="14" fill="#3a201055"/>${pic('o_siddur',606,440,238,229)}`,tap:ui=>{if(bag.size<2){helped('rc');return ui.say('They’d lie here all through Musaf, and that isn’t respectful to them. They go into their bag first.','',1)}A.page();ui.done()}}],
    places:k=>k==='sid'?{}:{bag:[80,420,400,300,'The tefillin bag']},
    drop:(k,p,ui)=>{if(T[k]<3){helped('rc');ui.say('First I wind the strap round it.','',1);return false}bag.add(k);A.cloth();ui.say(bag.size===2?'Both are away. Now Musaf.':'');return true}})}if(gone())return;
  await next(490,()=>atShul());if(gone())return;await rise('Musaf. I stand up again.');if(gone())return;
  await read('It has one bracha in the middle, about Rosh Chodesh. It ends like this.','<div class="page mz5" style="--c:#2b3a6b"><p class="tr">“Blessed are You, Hashem, who makes holy Israel and the beginnings of the months.”</p></div>','Finish Musaf');if(gone())return}
 else if(!o.home){await next(480,()=>atShul());if(gone())return;await okay('Across the mechitza the men take off their tefillin and pack them away before Musaf.','Musaf is itself a sign of the day, so they don’t wear the sign of tefillin for it.','Go home');if(gone())return}

 /* ======== 6. No fasting (1:6). A special dish is the main way; bread is a mitzvah, not a duty; a respectful table (1:6). Bentching (1:11) ======== */
 standIn('rc_fish',200,150,rc_dishS('<g fill="#9fb8c4"><path d="M30 100q60 -50 120 0q-60 50 -120 0z"/><path d="M150 100l34 -24v48z"/><circle cx="56" cy="93" r="4" fill="#222"/></g>'));standIn('rc_pud',200,150,rc_dishS('<path d="M58 106q0 -70 42 -70t42 70z" fill="#7a4526"/><circle cx="100" cy="34" r="10" fill="#b8343c"/>'));
 const T={};
 {const on1=new Set(),SP=['chick','fish','pud'],N={chick:'Roast chicken',fish:'A piece of fish',pud:'Chocolate pudding',salad:'Salad',loaf:'A loaf of bread'},
   IMGK={chick:['ml_chick',176],fish:['rc_fish',166],pud:['rc_pud',158],salad:['ml_salad',180]},IN={chick:[305,452],fish:[545,452],salad:[305,678],pud:[545,678],loaf:[424,898]},OUT={salad:[215,1085],chick:[424,1085],fish:[424,1085],pud:[424,1085],loaf:[634,1075]},
   dish=(k,x,y)=>{if(k==='loaf')return rc_loafS(x,y);const[n,w]=IMGK[k],[a1,b]=META[n],h=w*b/a1;return`<ellipse cx="${x}" cy="${y-6}" rx="${w*.46}" ry="12" fill="#3a201044"/>`+pic(n,x-w/2,y-h+(k==='salad'?12:4),w,h)},
   back=()=>`<path d="M-2000 -2000h5000v5000h-5000z" fill="#ecd9b4"/>${pic('fr_open',0,0,848,1264)}${['juice','milk','yog','cheese','salad','pot','apples'].map(k=>{const[w,h,x,y]=META['fr_no_'+k];return pic('fr_no_'+k,x,y,w,h)}).join('')}<path d="M-400 912h1648v1900h-1648z" fill="#b5834c" ${RCL}/><path d="M-400 1000h1648M-400 1110h1648" stroke="#94683a" stroke-width="3"/>${T.cloth?'<path d="M140 930h568l92 290H48z" fill="#fbf7ee" stroke="#8a7a66" stroke-width="4"/><path d="M128 966h592M82 1110h684" stroke="#c9d6e6" stroke-width="5"/>':''}${T.flowers?rc_vaseS(424,962):''}`;
  await next(1000,()=>easel(848,1210,424,back()));if(gone())return;
  q=await byHand({W:848,H:1210,bg:'#ecd9b4',box:[108,300,632,905],say:'Nobody fasts on Rosh Chodesh. I make supper while it’s still day.',sub:'I usually have a salad.',back,
   things:()=>[T.flowers?null:{k:'flowers',x:530,y:1080,w:210,h:130,still:1,name:'Flowers',art:`<g transform="translate(560 1160) rotate(82)">${RC_BUNCH}</g>`,tap:ui=>{T.flowers=1;A.tick();ui.draw()}},
     T.cloth?null:{k:'cloth',x:110,y:1075,w:220,h:130,still:1,name:'A tablecloth',art:`<path d="M150 1110h128v80h-128z" fill="#fbf7ee" ${RCL}/><path d="M150 1136h128M150 1162h128" stroke="#c9d6e6" stroke-width="5"/>`,tap:ui=>{T.cloth=1;A.cloth();ui.draw()}},
     ...Object.keys(N).map(k=>{const s=on1.has(k),[x,y]=s?OUT[k]:IN[k];return{k,x:x-88,y:y-130,w:176,h:138,name:N[k],art:dish(k,x,y),dot:s?0:1}})],
   places:k=>on1.has(k)?{fridge:[200,300,440,600,'The fridge']}:{table:[60,920,730,280,'The table']},
   drop:(k,p,ui)=>{if(p==='fridge'){on1.delete(k);ui.say('');return true}if(SP.includes(k))SP.forEach(z=>on1.delete(z));on1.add(k);ui.say(k==='loaf'?'On Rosh Chodesh bread is a mitzvah, but I don’t have to. It brings washing and bentshing.':SP.includes(k)?'Something special, for the day.':'');return true},
   bar:()=>on1.size?['Sit down to eat',ui=>{const s=SP.find(k=>on1.has(k));if(!s){helped('rc');return ui.say('I honour the day by adding a special dish to what I usually eat.','',1)}ui.done([s,on1.has('loaf')?'loaf':'',T.cloth?'cloth':'',T.flowers?'flowers':'',on1.has('salad')?'salad':''].join(','))}]:null});if(gone())return;
  const z=q.split(',');o.treat=z[0];o.bread=z[1]?1:0;T.cloth=z[2]?1:0;T.flowers=z[3]?1:0;
  /* the table as I laid it, drawn, with the paintings of the meal standing on it. The fish and the pudding are drawings until they are painted */
  const F3={chick:['ml_chick',195],fish:['rc_fish',170],pud:['rc_pud',150]}[o.treat],tab=standIn('rc_tab'+(T.cloth?1:0)+(T.flowers?1:0),1200,1350,rc_tableS(T)),food=['rc_treat',...(z[4]?['salad']:[])];
  MFOOD.rc_treat=[F3[0],F3[1],{chick:'The chicken',fish:'The fish',pud:'The chocolate pudding'}[o.treat],'shehakol'];
  MTAB.rc=[tab,[[600,822],[468,706],[732,706],[436,836],[768,832]],[600,650,760],.82];
  const r=await meal(o.bread?{at:'rc',bread:'loaf',food,day:['rc'],teach:1,k:'rc'}:{at:'rc',food,teach:1,k:'rc'});if(gone()||r.left)return;
  /* left out in bentshing, it isn't gone back for (1:11) */
  if(o.bread){await byHand({W:700,H:850,bg:'#7a5236',box:[14,16,676,810],say:'Another month I finish bentshing, and see that I left Ya’aleh veYavo out.',sub:'I can turn back, or close the book.',back:()=>rc_bookS('Birkat Hamazon','z',566)+rc_rowS('z',['','The end','I have just finished'],566,1),
    things:()=>[{k:'top',x:100,y:128,w:474,h:86,dot:0,name:'The beginning',art:rc_rowS('top',['בָּרוּךְ אַתָּה ה׳','The beginning','who feeds the world'],128,0,1),tap:ui=>{helped('rc');ui.say('On Rosh Chodesh I don’t have to eat bread, so I don’t repeat bentshing for it. Shabbat and Yom Tov are different.','',1)}},
     {k:'mid',x:100,y:344,w:474,h:86,dot:0,name:'The third bracha',art:rc_rowS('mid',['רַחֵם','The third bracha','where it goes'],344,0,1),tap:ui=>{helped('rc');ui.say('I’ve finished bentshing. On Rosh Chodesh I don’t go back for it, because I don’t have to eat bread.','',1)}},
     {...rc_cover,name:'The cover, to close the book',tap:ui=>{A.page();A.good(3);ui.done()}}]});if(gone())return}}
 /* ======== what happened. Rachel's chapter ends here; moon is Daniel's line ======== */
 const done=moon=>yearEnd('Rosh Chodesh',[
  o.home?'I davened at home on Rosh Chodesh.':'I was in shul for Rosh Chodesh.',
  o.bread?'Supper had a special dish, and bread.':'I added a special dish to my supper.',
  ...(moon?[moon]:[])],
  'Live this month again',()=>openYear(S.who,'rc'));
 if(W)return done();

 /* ======== 8. Kiddush Levanah. Saturday night after three days, nicely dressed (1:16, 1:18); under the open sky, standing (1:16); the moon in sight (1:17) ======== */
 const shab=(x,floor,H)=>man('m_shab',x,floor,H),
  suit=`<g transform="translate(540 750)"><ellipse cy="4" rx="74" ry="12" fill="#0a0f2a55"/><g ${RCL}><path d="M-64 -36h128v36h-128z" fill="#6f7a86"/><path d="M-60 -66h120v32h-120z" fill="#8a95a2"/><path d="M-60 -52h120M-64 -18h128" stroke="#fff" stroke-width="5"/></g></g>`;
 await next(1230,()=>room('_n',shab(820,760,430)+suit+TP('old',460,660,160,110,'My old tracksuit')+DOOR(),760,470,800,560));if(gone())return;
 {let c='Saturday night, after Havdalah. At shul they’re going outside to bless the new moon.',s='More than three days have passed since it appeared.';
  for(;;){q=await pickOne(c,s,[]);if(gone())return;if(q==='door')break;wrong();c='I stay as I am. It’s said after Shabbat on purpose, while we’re still happy and nicely dressed.';s=''}A.door()}
 const AT={door:190,out:480};
 /* Painter's yard of the shul at night. In the doorway I'm farther away, so I'm smaller */
 const yard9=()=>`${rc_nightS(1)}<g transform="translate(110 361) scale(.9)">${pic('rc_yard',0,0,1024,1536)}<g transform="translate(2046 0) scale(-1 1)">${pic('rc_yard',0,0,1024,1536)}</g><g transform="scale(-1 1)">${pic('rc_yard',0,0,1024,1536)}</g></g>`;
 /* the clouds go past by themselves. What the moon looks like now is in data-seen: 0 covered, 1 through a veil, 2 clear */
 const yard=(st,who=1,x='')=>`${yard9()}${rc_moonS(560,440,62,st.full)}<g id="rcl" data-seen="${st.thick?0:2}">${st.thick?rc_cloudS(545,462,1)+rc_cloudS(590,428,1)+rc_cloudS(690,465,.95):st.drift?`<g id="rc0">${rc_cloudS(0,0,1)}</g><g id="rc1">${rc_cloudS(0,0,.42,'#aab4cf')}</g>`:''}</g>${st.men?[['fm0',640],['fm1',735]].map(([k,z])=>man(k,z,1225,330,1)).join(''):''}${who?st.at==='door'?shab(192,1042,200):shab(AT[st.at],1240,360):''}${x}`,
  outside=(thick,full,men)=>{const st={at:'door',thick,full,men,drift:!thick},t0=performance.now();let looked=0;
   const drift=()=>{if(gone()||!$('#rc0'))return;const t=((performance.now()-t0)/1000)%14,a0=510+t*62,b0=a0-520,g=$('#rcl');$('#rc0').setAttribute('transform',`translate(${a0} 440)`);$('#rc1').setAttribute('transform',`translate(${b0} 440)`);g.dataset.seen=a0<750?0:Math.abs(b0-560)<170?1:2;requestAnimationFrame(drift)};
   return byHand({W:900,H:1350,bg:'#1c2752',box:[150,320,640,980],say:full?'I go out again. There are clouds, and they’re moving.':'I’m in the shul doorway. I go out to find the moon.',back:()=>yard(st),start:()=>{if(!thick)requestAnimationFrame(drift)},
    things:()=>[st.at!=='out'?{k:'out',x:420,y:1090,w:130,h:170,name:'The open ground',tap:ui=>{st.at='out';A.step();later(220,()=>A.step());ui.say('Nothing over my head but the sky.');ui.draw()}}:null,
     {k:'moon',x:450,y:330,w:220,h:220,dot:st.at==='out'?1:0,name:'The moon',tap:ui=>{if(st.at!=='out'){helped('rc');return ui.say('There’s still a roof over me. We go out under the sky, as if to greet a king.','',1)}
       const seen=+$('#rcl').dataset.seen;if(!seen){if(thick){looked=1;ui.say('I can’t see any of it. Said with the moon covered, it doesn’t count: I need to see it and get something from its light.','We go in, and wait for another night.')}else ui.say('It’s behind the cloud. I wait for it to pass.');return ui.draw()}
       A.good(4);ui.done(seen===1?'veil':'clear')}},
     looked?{k:'home',x:152,y:800,w:130,h:300,name:'The door, to go in',tap:ui=>{A.step();ui.done('home')}}:null]})};
 await next(1240,()=>easel(900,1350,450,yard({at:'door',thick:1,men:1})));if(gone())return;
 await outside(1,0,1);if(gone())return;
 {/* until the end of the night of the 15th, taking care about the 14th; not on Friday night if it can wait; a weeknight if waiting may lose it (1:16, 1:18). Each square is an evening, with its moon */
  const C=[29,...[...Array(20)].map((_,i)=>i+1)];let ring='';
  await next(1250,()=>easel(800,800,400,rc_calS(3,'The evenings of Shevat',150)));if(gone())return;
  o.night=await byHand({W:800,H:800,bg:'#e9d9bd',box:[0,0,800,790],say:'Which evening shall we try again?',sub:'Saturday night is best, but a weeknight is better than missing it.',back:()=>rc_calS(3,'The evenings of Shevat',150)+rc_pencil(330,732),
   things:()=>C.map((n,i)=>{const[x,y]=rc_cell(i,150);return{k:'n'+n,x,y,w:102,h:150,dot:0,name:`The evening of ${RC_D[i%7]}, ${n} ${n===29?'Tevet':'Shevat'}`,art:`<path d="M${x} ${y}h102v150h-102z" fill="${n===6?'#ffe2a0':n<6||n===29?'#dccfb0':'#f7f2e6'}" stroke="#b9a88a" stroke-width="2.5"/>${rc_moonIn(x+51,y+56,38,n)}${rc_en(x+51,y+136,n===6?'tonight':n,n===6?25:30,'#2b1c10',600,'middle')}`,
    tap:ui=>{if(ui.busy)return;const w=n===6?'That’s tonight, and the cloud is here to stay.':n<6||n===29?'That evening has passed.':n===12?'The custom is not on Friday night, unless we might miss it otherwise. There are other evenings.':n>15?'Too late. After the night of the 15th the moon is getting smaller, and the blessing can’t be said.':'';
     if(w){helped('rc');return ui.say(w,'',1)}ui.busy=1;A.noise(2400,.3,.08,0,.9);ring=rc_ring(x+51,y+68);ui.draw();later(1100,()=>{A.good(4);ui.done('n'+n)})}}}),front:()=>ring})}if(gone())return;
 const weekend=o.night==='n13'?1:0,late=+o.night.slice(1)>13,full=1;
 await okay(weekend?'Next Saturday night, then. The moon will be bigger, and we’ll be in our Shabbat clothes.':late?'It’s still in time, though there’s little to spare if it’s cloudy again.':'A weeknight, then, in case we lose it by waiting. There may be fewer of us.','','That night');if(gone())return;
 await next(1240,()=>easel(900,1350,450,yard({at:'door',full,thick:1,men:weekend})));if(gone())return;
 q=await outside(0,full,weekend);if(gone())return;
 /* I look at it once, close to; then my eyes go to the siddur */
 await byHand({W:900,H:1000,bg:'#1c2752',box:[60,110,780,830],say:q==='veil'?'There’s a thin veil over it, and I can see its whole outline. It may be said like this. Clear is better still.':'There it is.',sub:'I look for a moment, and enjoy its light. While I say the words, the custom is not to stare at it.',
  back:()=>`<path d="M-3000 -3000h9000v9000h-9000z" fill="#1c2752"/>${[...Array(40)].map((_,i)=>`<ellipse cx="${(i*197)%1300-200}" cy="${(i*89)%1300-100}" rx="${2+i%3}" ry="${2+i%3}" fill="#fff" opacity="${.35+(i%4)*.15}"/>`).join('')}${rc_moonS(450,380,170,full)}${q==='veil'?`<g transform="translate(450 420) scale(2.4)">${rc_cloudS(0,0,.34,'#aab4cf')}</g>`:''}<path d="M-2000 900h5000v3000h-5000z" fill="#8d7a5c" ${RCL}/>`,
  things:()=>[{k:'sid',x:320,y:690,w:260,h:240,name:'My siddur',art:`<ellipse cx="460" cy="926" rx="116" ry="14" fill="#3a201066"/>${pic('o_siddur',330,700,238,229)}`,tap:ui=>{A.page();ui.done()}}]});if(gone())return;
 cap('');await sayIt('rcmoon');if(gone())return;
 /* rising three times (1:16) */
 {let n=0;const st={at:'out',full,men:weekend};
  await byHand({W:900,H:1350,bg:'#1c2752',box:[150,320,640,980],say:`<span class="he" style="display:block;text-align:center;font-size:21px">${RC_ROKED[0]}</span>`,sub:RC_ROKED[1]+' I say it three times, and rise a little on my toes.',back:()=>yard(st,0),
   things:()=>[{k:'me',x:AT.out-70,y:880,w:140,h:370,name:'Me',dot:n<3?1:0,art:`<g id="rcme">${shab(AT.out,1240,360)}</g>`,tap:ui=>{if(ui.busy)return;ui.busy=1;n++;[392,494,587].slice(0,n).forEach((f,i)=>A.tone(f,.4,.07,i*.08,'triangle'));const e=$('#rcme');e.style.transition='transform .22s ease-out';e.style.transform='translateY(-34px)';later(360,()=>{const g=$('#rcme');if(g)g.style.transform='';later(280,()=>{ui.busy=0;if(n===3)return ui.done();ui.say(['','Once.','Twice.'][n],RC_ROKED[1])})})}}]})}if(gone())return;
 await read('Together we add the words for David, whose kingdom is like the moon.',page('דָּוִד מֶלֶךְ יִשְׂרָאֵל חַי וְקַיָּם','David, king of Israel, lives and endures.','Said three times, in the Siddur'),'David Melech Yisrael, chai vekayam!');if(gone())return;
 /* the greeting is in the Siddur: to three people, and they answer */
 const P=[['fm3',245],['fm0',640],['fm1',745]],they=P.map(([k,x])=>man(k,x,1225,330,x>500)),st={at:'out',full};
 {const hi=new Set(),bub=(x,y)=>`<g><path d="M${x-112} ${y-62}h224v56h-94l-14 20l-10 -20h-106z" fill="#fff" ${RCL}/>${rc_en(x,y-25,'Aleichem shalom',23,'#2b1c10',600,'middle')}</g>`;
  await byHand({W:900,H:1350,bg:'#1c2752',box:[150,320,660,980],say:'“Shalom aleichem!” I say it to three people.',back:()=>yard(st),
   things:()=>P.map(([,x],i)=>({k:'abc'[i],x:x-52,y:890,w:104,h:340,dot:hi.has(i)?0:1,name:'Greet him',art:they[i],tap:ui=>{if(hi.has(i))return;hi.add(i);A.tone(523+i*60,.25,.07);if(hi.size===3){ui.busy=1;later(1300,()=>ui.done())}ui.draw()}})),front:()=>[...hi].map(i=>bub([275,600,690][i],[885,885,810][i])).join('')})}if(gone())return;
 easel(900,1350,450,yard(st)+they.join(''));Z=[470,820,650];shulFit();
 await until('rc','One of them turns to me. “Shalom aleichem!”','',shuffle([['back','“Aleichem shalom”'],['night','“Good night”']]),'back',{night:'The answer turns his words round, and gives the peace back to him.'});if(gone())return;
 {let on2=0;const ring=()=>[['fm0',330],['m_shab',360],['fm1',330],['fm3',330]].map(([k,h],i)=>`<g>${man(k,0,0,h,i>1)}<animateMotion dur="6s" begin="${-i*1.5}s" repeatCount="indefinite" path="M300 1225A165 30 0 1 1 630 1225A165 30 0 1 1 300 1225"/></g>`).join('');
  await byHand({W:900,H:1350,bg:'#1c2752',box:[130,320,660,980],say:'Somebody starts to sing, and arms go round shoulders. It’s a custom to dance after the blessing.',back:()=>yard(st,0)+(on2?ring():[['fm3',400],['fm0',500],['fm1',610]].map(([k,x],i)=>man(k,x,1225,330,i>1)).join('')+shab(230,1240,360)),
   things:()=>[on2?null:{k:'dance',x:400,y:920,w:220,h:330,name:'The circle',tap:ui=>{on2=1;[523,587,659,587,523,659,784].forEach((f,i)=>A.tone(f,.3,.06,i*.22,'triangle'));ui.say('');ui.draw()}},{k:'home',x:620,y:1120,w:160,h:110,name:'The way home',tap:ui=>{A.step();ui.done()}}]})}if(gone())return;
 done(weekend?'I blessed the moon the next Saturday night.':'I blessed the moon on a weeknight.')})()}
