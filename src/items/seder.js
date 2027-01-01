/* ===== A SEDER WITH FRIENDS: the first night, as a guest at a Sephardi family's table =====
   From Sam's book 5.7 and 5.8, and Peninei Halacha, Pesach 9:1 and 9:2 (kitniyot) and chapter 16 (the seder); the section is beside each step below.
   The Hebrew is from Sefaria's Pesach Haggadah. The home, the family and the table are the paintings S1 to S6. The front door from inside is drawn here until it is painted.
   Sam, 1 January 2027: do, don't show. The lines this replaced are in team/archive/seder.md.
   And later that day: they meet here, but the seder I do in full is the Ashkenazi one, on the second night (second-seder.js). So here I'm a guest. I take part, and I watch,
   and what stays in full is what Ezra's family do their own way */
Object.assign(SAY,{
 /* the Sephardi order and words: dipping, matzah, maror, leaning. Sefaria, Pesach Haggadah Edot Hamizrah, Magid, Four Questions. Sam, 1 January 2027: "Yes" */
 nishtanah:{n:'Mah Nishtanah',he:'מה נשתנה',en:'The four questions',part:'Ezra’s sister asks, and I sing along.',ph:[['מַה נִּשְׁתַּנָּה הַלַּיְלָה הַזֶּה מִכָּל הַלֵּילוֹת','Mah nishtanah halailah hazeh mikol haleilot?','Why is this night different from all other nights?'],
  ['שֶׁבְּכָל הַלֵּילוֹת אֵין אֲנַחְנוּ מְטַבְּלִין אֲפִילוּ פַּעַם אַחַת, וְהַלַּיְלָה הַזֶּה שְׁתֵּי פְעָמִים','Shebechol haleilot ein anachnu metabelin afilu pa’am achat, vehalailah hazeh shtei fe’amim.','On other nights we don’t dip even once. Tonight, twice.'],
  ['שֶׁבְּכָל הַלֵּילוֹת אֲנַחְנוּ אוֹכְלִין חָמֵץ אוֹ מַצָּה, וְהַלַּיְלָה הַזֶּה כֻּלּוֹ מַצָּה','Shebechol haleilot anachnu ochlin chametz o matzah, vehalailah hazeh kulo matzah.','On other nights we eat chametz or matzah. Tonight, only matzah.'],
  ['שֶׁבְּכָל הַלֵּילוֹת אֲנַחְנוּ אוֹכְלִין שְׁאָר יְרָקוֹת, וְהַלַּיְלָה הַזֶּה מָרוֹר','Shebechol haleilot anachnu ochlin she’ar yerakot, vehalailah hazeh maror.','On other nights we eat all kinds of vegetables. Tonight, maror.'],
  ['שֶׁבְּכָל הַלֵּילוֹת אֲנַחְנוּ אוֹכְלִין וְשׁוֹתִין בֵּין יוֹשְׁבִין וּבֵין מְסֻבִּין, וְהַלַּיְלָה הַזֶּה כֻּלָּנוּ מְסֻבִּין','Shebechol haleilot anachnu ochlin veshotin bein yoshvin uvein mesubin, vehalailah hazeh kulanu mesubin.','On other nights we eat and drink sitting up or leaning. Tonight, we all lean.']]},
 maror:{n:'Al Achilat Maror',he:'על אכילת מרור',en:'Before the maror',ph:[B1,K1,['עַל אֲכִילַת מָרוֹר','al achilat maror','concerning the eating of maror.']]},
 /* from here on, the words of Ezra's family are from Sefaria's Pesach Haggadah Edot Hamizrah, under the name of each step. Sam, 1 January 2027: this seder is Sephardi.
    Korech there, and Peninei Halacha, Pesach 16:28: "Zecher lamikdash ... keHillel" */
 hillel:{n:'Like Hillel',he:'זכר למקדש כהלל',en:'Before the sandwich',ph:[['מַצָּה וּמָרוֹר בְּלֹא בְרָכָה','Matzah umaror belo verachah','Matzah and maror, without a bracha.'],['זֵכֶר לַמִּקְדָּשׁ, בְּיָמֵינוּ יְחֻדָּשׁ','Zecher lamikdash, beyameinu yechudash','To remember the Beit Hamikdash. May it be renewed in our days.'],['כְּהִלֵּל הַזָּקֵן, שֶׁהָיָה כּוֹרְכָן וְאוֹכְלָן בְּבַת אַחַת','keHillel hazaken, shehayah korchan ve’ochlan bevat achat','Like Hillel the Elder, who wrapped them and ate them together,'],['לְקַיֵּם מַה שֶּׁנֶּאֱמַר: עַל מַצּוֹת וּמְרֹרִים יֹאכְלֻהוּ','lekayem ma shene’emar: al matzot umerorim yochluhu','to do what the Torah says: “They shall eat it with matzot and maror.”']]},
 /* Barech, the zimun for three. Peninei Halacha, Berakhot 5:5, note 6, gives the same opening and the same answer, "Shamayim", as the custom of many Sephardim */
 szim:{plain:1,n:'I answer',ph:[['בָּרוּךְ שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ הַגָּדוֹל חָיִינוּ','Baruch she’achalnu mishelo uvetuvo hagadol chayinu','Blessed is He whose food we have eaten, and through whose great goodness we live.']]},
 skid:{plain:1,n:'Kiddush for Pesach',he:'קידוש',en:'Over the first cup',part:'Ezra’s father says it, and I answer Amen.',ph:[B1,['בּוֹרֵא פְּרִי הַגֶּפֶן','borei pri hagefen','who creates the fruit of the vine.'],B1,['אֲשֶׁר בָּחַר בָּנוּ מִכָּל עָם','asher bachar banu mikol am','who chose us from all the peoples …'],['אֶת יוֹם חַג הַמַּצּוֹת הַזֶּה, וְאֶת יוֹם טוֹב מִקְרָא קֹדֶשׁ הַזֶּה, זְמַן חֵרוּתֵנוּ','et yom chag hamatzot hazeh, ve’et yom tov mikra kodesh hazeh, zeman cheruteinu','this festival of Matzot and this holy Yom Tov, the time of our freedom …'],['בָּרוּךְ אַתָּה ה׳, מְקַדֵּשׁ יִשְׂרָאֵל וְהַזְּמַנִּים','Baruch atah Hashem, mekadesh Yisrael vehazemanim','Blessed are You, Hashem, who makes Israel and the festivals holy.'],B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who kept us alive, looked after us, and brought us to this time.']]},
 sgeula:{plain:1,n:'Ga’al Yisrael',he:'גאל ישראל',en:'Over the second cup',part:'Each of us holds a cup.',ph:[B1,['אֲשֶׁר גְּאָלָנוּ וְגָאַל אֶת אֲבוֹתֵינוּ מִמִּצְרַיִם','asher ge’alanu vega’al et avoteinu miMitzrayim','who set us free, and set our fathers free from Egypt,'],['וְהִגִּיעָנוּ הַלַּיְלָה הַזֶּה לֶאֱכוֹל בּוֹ מַצָּה וּמָרוֹר','vehigi’anu halailah hazeh le’echol bo matzah umaror','and brought us to this night, to eat matzah and maror on it …'],['בָּרוּךְ אַתָּה ה׳, גָּאַל יִשְׂרָאֵל','Baruch atah Hashem, ga’al Yisrael','Blessed are You, Hashem, who set Israel free.']]},
 smatzah:{plain:1,n:'Al Achilat Matzah',he:'על אכילת מצה',en:'Before the matzah',part:'Ezra’s father says it, and I answer Amen.',ph:[B1,K1,['עַל אֲכִילַת מַצָּה','al achilat matzah','concerning the eating of matzah.']]},
 /* the Sephardi text has no line like this at the end, only "next year in the Land of Israel" in Ha Lachma Anya, so this one is from the general Haggadah */
 nextyear:{n:'Next year in Yerushalayim',he:'לשנה הבאה',en:'At the end of the seder',ph:[['לְשָׁנָה הַבָּאָה בִּירוּשָׁלַיִם הַבְּנוּיָה','Leshanah haba’ah biYerushalayim habenuyah','Next year in rebuilt Yerushalayim!']]}});
Object.assign(PAGES,{nishtanah:[1,2,2],skid:[2,4,2]});
const SEDER15=[['קַדֵּשׁ','Kadesh'],['וּרְחַץ','Urchatz'],['כַּרְפַּס','Karpas'],['יַחַץ','Yachatz'],['מַגִּיד','Maggid'],['רָחְצָה','Rachtzah'],['מוֹצִיא','Motzi'],['מַצָּה','Matzah'],['מָרוֹר','Maror'],['כּוֹרֵךְ','Korech'],['שֻׁלְחָן עוֹרֵךְ','Shulchan Orech'],['צָפוּן','Tzafun'],['בָּרֵךְ','Barech'],['הַלֵּל','Hallel'],['נִרְצָה','Nirtzah']];
/* for the calendar, until the family's own picture is ready: matzah and a cup of wine on the white cloth */
const sederThumb=()=>`<rect width="120" height="100" fill="#f1e7d2"/><path d="M0 84H120V100H0z" fill="#33508a"/><g stroke="#5e3a1c" stroke-width="2" stroke-linejoin="round"><path d="M12 34l50 -7l6 45l-50 7z" fill="#e9c98a"/><path d="M18 28l50 -7l6 45l-50 7z" fill="#f0d596"/><path d="M27 34l37 -5M29 44l37 -5M31 54l37 -5M33 63l37 -5" stroke-width="1.6" stroke-dasharray="1.5 5" fill="none"/><path d="M80 26h26q1 24 -13 27q-14 -3 -13 -27z" fill="#c9ced8"/><path d="M93 53v16M82 72q11 -6 22 0z" fill="#c9ced8"/><ellipse cx="93" cy="27" rx="13" ry="4" fill="#7c1f35"/></g>`;
YEAR.seder={n:'A seder with friends',s:'Fifteen steps',row:'The seder',rows:'At which table? Ashkenazi, or Sephardi',b:'Shulchan Aruch',src:'Orach Chaim 453 and 472 to 481',c:'#2c4a7c',p:[
  {h:'The seder',t:['The seder has fifteen steps, and each one has a name.','We drink four cups of wine, eat matzah and maror, and tell the story of how we left Egypt.']},
  {h:'Leaning like free people',qt:[['כשהוא מיסב לא יטה על גבו ולא על פניו ולא על ימינו אלא על שמאלו','“When he leans, he should not lean on his back, nor on his front, nor on his right, but on his left.”','Orach Chaim 472:3']],t:['I lean to the left when I drink the four cups, and when I eat the matzah, the korech and the afikoman.','I don’t lean for the maror. It reminds us of being slaves.']},
  {h:'Kitniyot',t:['Kitniyot are rice, beans, corn and foods like them. They aren’t chametz.','The Ashkenazi custom is not to eat them on Pesach. Most Sephardi communities do. Each of us keeps the custom we’ve received.']}],go:seder};
/* ----- my place at their table. The pictures are S1 to S6 in originals/, cut by tools/prep_seder.py. The size is that of the painting, 1024 by 1536 ----- */
const sedMini=(src,x,y,w,cx,cy,rx,ry,id)=>{const h=w*META[src][1]/META[src][0];return`<defs><clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath></defs><g clip-path="url(#${id})">${pic(src,x-w*cx,y-h*cy,w,h)}</g><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#3a2417" stroke-width="2" opacity=".55"/>`};
/* beyond the painting: their blue and cream tiles, in the shade under the table */
const sedFloor=`<defs><pattern id="sfl" width="150" height="104" patternUnits="userSpaceOnUse"><path d="M0 0H150V104H0z" fill="#d9a877"/><path d="M75 0L150 52L75 104L0 52z" fill="#3f5c94" stroke="#8a5a3a" stroke-width="3"/></pattern></defs><rect x="-3000" y="-3000" width="7000" height="4400" fill="#7a4526"/><rect x="-3000" y="1400" width="7000" height="3200" fill="url(#sfl)"/><rect x="-3000" y="1400" width="7000" height="3200" fill="#5a2f1a" opacity=".38"/>`;
const SED=(()=>{const I='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
 hi=(n,w)=>w*META[n][1]/META[n][0],
 /* how wide a thing is where it stands on the table: src/items/sizes.js */
 wd=(n,x,y)=>tallAt('se_mine',n,x,y)*META[n][0]/META[n][1],
 /* a thing with its foot on the cloth at x,y, and its shadow under it */
 at=(n,x,y,w,o={})=>(w=w||wd(n,x,y),o.flat?'':`<ellipse cx="${x+w*.03}" cy="${y-w*.03}" rx="${w*.5}" ry="${w*.13}" fill="#5a2f1a" opacity=".22"/>`)+`<g${o.rot?` transform="rotate(${o.rot} ${x} ${y-hi(n,w)/2})"`:''}>${pic(n,x-w/2,y-hi(n,w),w,hi(n,w))}</g>`,
 name=(x,y,t,sz=23)=>`<g pointer-events="none"><rect x="${x-t.length*sz*.29-9}" y="${y-sz*.95}" width="${t.length*sz*.58+18}" height="${sz*1.32}" rx="${sz*.6}" fill="#fffdf6f2" stroke="#3a2417" stroke-width="2"/><text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="#2a2140">${t}</text></g>`,
 /* the six bowls of the painted plate, each with its name */
 ON={egg:['Egg',.274,.305],karpas:['Karpas',.504,.212],zeroa:['Zeroa',.742,.325],maror:['Maror',.241,.56],charoset:['Charoset',.754,.57],chaz:['Lettuce',.482,.705]},
 P=[270,910,400,320],bowl=k=>[P[0]+P[2]*ON[k][1],P[1]+P[3]*ON[k][2]],
 /* where each thing stands on the cloth */
 W={matz:[172,1215],salt:[752,1075],cup:[772,1290],dish:[430,1378],sauc:[640,1266],book:[640,1404],cush:[130,1516],eli:[772,1034],wine:[700,1150]},
 rect=(n,[x,y,w],p=8)=>{w=w||wd(n,x,y);const h=hi(n,w),b=Math.max(w,96),c=Math.max(h,96);return[x-b/2-p/2,y-h/2-c/2-p/2,b+p,c+p]},
 spot=(k,n)=>{const[x,y]=bowl(k);return[x-52,y-44,104,88,n||ON[k][0]]};
 return{I,hi,wd,at,name,ON,P,bowl,W,rect,spot}})();
/* the table as it is now. T: whose table, SED or the one in second-seder.js. st: step, cup (full?), mz (cov, whole, two: with the broken one between, one, gone), salt, dish, on (what's on my dish), sau (drops in the small plate), eli, cush, hid (the afikoman is behind my cushion),
   tags (the names on the plate that I know), taken (the lettuce is in my hand), lean. hide: things I'm holding, drawn by byHand() */
function sedBoard(st,hide=[],T=SED){const A_=T.at,V=T.W,no=k=>hide.includes(k),[he,en]=SEDER15[st.step-1]||[''];
 const on=(k,i,n)=>{const x=V.dish[0]+(n>1?[-52,46,-4,40][i]:0),y=1306+(n>1?[-4,-8,20,20][i]:0);return k==='karpas'?A_('se_spud',x,y+28):k==='matzah'?A_('se_big',x,y+42):k==='maror'?A_('se_leaf',x,y+36):k==='mor'?A_('se_leaf',x,y+36)+sedDip(x,y):k==='korech'?A_('se_korech',x,y+44,140):k==='kordip'?A_('se_korech',x,y+44,140)+sedDip(x+34,y+22):
   k==='chick'?sedMini('se_chick',x,y,152,.5,.3,48,30,'mn1'):k==='salad'?sedMini('se_salad',x,y,142,.5,.42,48,30,'mn2'):k==='spud'?A_('se_spud',x,y+28):''};
 return`${T.back(st)}
 ${T.plate(st)}${st.taken&&!st.meal?`<ellipse cx="${T.bowl('chaz')[0]}" cy="${T.bowl('chaz')[1]}" rx="55" ry="38" fill="#ecd3ac"/>`+A_('se_leaf',T.bowl('chaz')[0]-12,T.bowl('chaz')[1]+22,42,{flat:1}):''}
 ${(st.meal?[]:st.tags||[]).map(k=>{const[x,y]=T.bowl(k);return T.name(x,y+(k==='chaz'?52:48),T.ON[k][0],22)}).join('')}
 ${no('matz')||st.mz==='gone'?'':st.mz==='cov'?A_('se_matzot',V.matz[0],V.matz[1]-6)+A_('se_cover',V.matz[0],V.matz[1]+4):st.mz==='two'?A_('se_matza',V.matz[0]+4,V.matz[1])+A_('se_small',V.matz[0]+44,V.matz[1]-16)+A_('se_matza',V.matz[0]-6,V.matz[1]-34):A_(st.mz==='one'?'se_matza':'se_matzot',...V.matz)}
 ${st.salt&&!no('salt')?A_('se_salt',...V.salt):''}${st.eli?A_(st.eli>1?'se_cup1':'se_cup0',...V.eli)+T.name(V.eli[0],V.eli[1]+22,'Eliyahu',20):''}
 ${st.sau!=null?A_('se_sauc',...V.sauc)+`<g id="drops">${[...Array(st.sau)].map((_,i)=>dropAt(i)).join('')}</g>`:''}
 ${no('book')?'':A_('se_book',...V.book)}${no('dish')?'':A_('se_dish',...V.dish)+(st.on||[]).map((k,i,a)=>on(k,i,a.length)).join('')}
 ${no('cup')?'':A_(st.cup?'se_cup1':'se_cup0',...V.cup)}
 ${T.chairs||`<g ${T.I}>${[28,776].map(x=>`<path d="M${x} 1552V1522Q${x} 1494 ${x+28} 1494H${x+208}Q${x+236} 1494 ${x+236} 1522V1552Q${x+118} 1566 ${x} 1552z" fill="#33508a"/>${[0,1,2,3,4].map(i=>`<path d="M${x+30+i*44} 1534q0 -18 12 -18q12 0 12 18q-12 -8 -24 0z" fill="#d9a441" stroke="none"/>`).join('')}`).join('')}</g>`}
 ${st.hid?A_('se_afik',222,1500):''}${st.cush&&!no('cush')?A_('se_cush',...V.cush):''}
 ${en?`<g pointer-events="none"><path d="M292 1440h456v62h-456l16 -31z" fill="#fdf8ea" ${T.I}/><text x="330" y="1481" font-size="27" font-weight="700" fill="#2a2140">${st.step} · ${en}</text><text x="728" y="1483" text-anchor="end" font-family="'Frank Ruhl Libre','David',serif" font-size="${he.length>12?27:33}" font-weight="700" fill="#2a2140" direction="ltr">${he}</text></g>`:''}
 ${st.lean?`<style>#shul svg:not(svg svg){rotate:-5deg;animation:sdl .8s ease-in-out}@keyframes sdl{from{rotate:0deg}}@media (prefers-reduced-motion:reduce){#shul svg:not(svg svg){animation:none}}</style>`:''}`}
/* Ezra's table: the painted room with the family round it, and the painted plate. At the meal the plate moves back, to make room for the food */
SED.back=()=>`<defs><clipPath id="sgc"><path d="M560 500H1200V1536H905L850 1290L818 1170L808 1118L770 1118Z"/></clipPath></defs>${sedFloor}${pic('se_mine',0,0,1024,1536)}<g clip-path="url(#sgc)">${sedSeat('se_mine')}</g>${SED.at('se_cup1',178,1052)+SED.at('se_cup1',694,965)}`;
SED.plate=st=>st.meal?pic('se_plate',258,850,296,237):pic('se_plate',...SED.P);
/* Daniel or Rachel on the chair beside Noa. They sit, so they are 128 from the head to the floor */
const sedSeat=room=>{const n=S.who==='w'?'se_m':'se_w',h=tallAt(room,n,900,1385,1),w=h*META[n][0]/META[n][1];return pic(n,930-w/2,1385-h,w,h)};
/* charoset on what I've just dipped */
const sedDip=(x,y)=>`<path d="M${x-40} ${y+18}q10 -16 28 -8q18 -14 36 0q16 2 16 14q-20 14 -42 8q-28 6 -38 -14z" fill="#6b3a20" stroke="#3a2417" stroke-width="3" stroke-linejoin="round"/><path d="M${x-22} ${y+16}l6 4M${x+2} ${y+14}l6 5M${x+18} ${y+20}l6 2" stroke="#b9825a" stroke-width="4" stroke-linecap="round"/>`;
/* a picture with one part of it (box) kept between the words and the buttons */
function sedSee(inner,box,W=1024,H=1536){easel(W,H,W/2,inner);const sv=$('#shul svg');Z=[0,0,0];
 shulFit=()=>{const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=box,s=Math.max(vw/W,Math.min(vw/w,Math.max(60,b-t)/h,2));
  sv.style.cssText=`width:${W*s}px;height:${H*s}px;left:${vw/2-(x+w/2)*s}px;top:${(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();$('#clk').textContent=clock()}
/* the whole room, as it was painted: the family round the table, leaning, telling the story, and at the meal. The seat beside Noa has Daniel or Rachel in it */
const sedRoom=n=>`${sedFloor}<defs><clipPath id="sgc"><path d="M560 500H1200V1536H905L850 1290L818 1170L808 1118L770 1118Z"/></clipPath></defs>${pic(n,0,0,1024,1536)}${n==='se_story'?sedBare():''}${n==='se_door'?'':`<g clip-path="url(#sgc)">${sedSeat(n)}</g>`}`;
/* while the story is told the matzot are uncovered (Pesach 16:19), but in the painting they're covered. So the same cloth, from the painting of my place, is laid over the cover, and the matzot from my place stand there */
const sedBare=()=>{const M=`<path d="M320 1040Q318 890 472 890Q622 890 624 1012L598 1014L588 1036Q472 1060 320 1040Z"`;return`<defs><filter id="sbl"><feGaussianBlur stdDeviation="3"/></filter><mask id="sbm" maskUnits="userSpaceOnUse" x="280" y="860" width="400" height="220">${M} fill="#fff" filter="url(#sbl)"/></mask></defs><g mask="url(#sbm)"><svg x="290" y="865" width="370" height="205" viewBox="290 1115 370 205">${pic('se_mine',0,0,1024,1536)}</svg></g>`
 +SED.at('se_matza',474,1034)+SED.at('se_small',500,1024)+SED.at('se_matza',466,1010)};
const ROOMBOX=[120,660,820,560];
/* three weeks before: Ezra invites me, I ask before I bring someone, and I invite Noa */
async function invited(gone){S.t=1125;S.L=S.Ls=.35;A.buzz();
 await byHand({W:1200,H:800,bg:'#3d4c66',box:deepBox([400,300,400,330],800),say:'Pesach is in three weeks. There’s a message on my phone.',back:()=>roomPic('living'),things:()=>[{k:'phone',x:545,y:432,w:110,h:80,name:'My phone',art:`${pic('phone',582,462,36,27)}`,tap:ui=>{A.tick();ui.done()}}]});if(gone())return;easel(1200,800,560,roomPic('living'));cap('');
 await chatWith('Ezra',['E','#b07a2a','ezra'],'Will you come to us for seder? It’ll be my parents, my sister, my grandmother and me.',[
  {th:'Choose a reply',o:[['Thank you, I’d love to!','Wonderful! I’ll tell my mother.']]},
  {th:'Noa has just moved here. She may have nowhere to go.',o:[['I’ll bring Noa with me',0,'It’s their home, and they’re doing the cooking. I ask first.'],['May I invite my friend Noa too?','Of course! There’s always room. Please ask her.']]},
  {th:'I don’t want to come with empty hands.',o:[['I’ll bake a cake',0,'On Pesach the food and the kitchen need special care. I ask what would help.'],['What can we bring?','Only yourselves. But my mother loves flowers. Send them before Yom Tov!']]}],'Write to Noa');if(gone())return;
 await chatWith('Noa',['N','#5b7f56','noa'],'',[
  {th:'How shall I invite her?',o:[['I’m going to a seder. You can come if you want',0,'I want her to know that she’s really welcome. I’ll ask her properly.'],['Would you come with me to seder at Ezra’s family? They’d love to have you.','I’d love to! I had nowhere to go on the first night. And will you come with me on the second? My aunt and uncle have asked me to bring a friend.']]},
  {th:'Choose a reply',o:[['Thank you, I’d love to. Ezra’s family is Sephardi, so the first night will be new to me too','Then we’ll learn together.']]}],'Put my phone away');if(gone())return;
 $('#fade').style.opacity=1;await wait(700);if(gone())return;$('#fade').style.opacity=0}
/* ----- the helpers of the long steps ----- */
/* a line from the Haggadah on a page, with who says it above and one button below */
const sederLine=(who,he,tl,en,btn)=>kept(()=>new Promise(f=>{cap('');panel(`<div class="page wdp"><small>${who}</small><p class="he">${he}</p><p class="tl">${tl}</p><p class="tr">${en}</p></div><button class="btn" data-am>${btn}</button>`,0);document.body.className='pan sh';shulFit();on('[data-am]',()=>{A.tick();$('#panel').innerHTML='';f('ok')})}));
/* the cup and the water, twice on the right hand and twice on the left: Urchatz, and again at Rachtzah */
const sederWash=(h,sub)=>kept(()=>new Promise(f=>{let n=0,lock=0;
 panel(`<h2>${h}</h2><p class="soft" id="wt" role="status">${sub}</p>${POUR()}<div class="mlh">${['L','R'].map((x,i)=>`<button data-h="${x}" aria-label="${i?'Right':'Left'} hand"><img src="${IMG['h'+x]}" alt=""><span>${i?'Right':'Left'}</span><svg viewBox="0 0 32 12" width="32" height="12" aria-hidden="true">${[0,1].map(z=>`<circle class="d${x}" cx="${8+z*16}" cy="6" r="5" fill="#5a669f"/>`).join('')}</svg></button>`).join('')}</div>`,0);document.body.className='pan sh';cap('');shulFit();
 on('[data-h]',async b=>{if(lock)return;const x=b.dataset.h;if(x!==(n<2?'R':'L')){A.no();helped('seder');shake(b);$('#wt').textContent=n?'I finish the right hand, and then do the left.':'I start with the right hand.';return}
  lock=1;if(!await pourOn(x))return;$$('#panel .d'+x)[n%2].setAttribute('fill','#ffc75e');n++;lock=0;if(n>3){await wait(250);shut();document.body.className='pan sh';f('ok')}})}));
/* sixteen drops, as the Haggadah counts them (Sefaria, Magid, The Ten Plagues): three, the ten plagues, and Rabbi Yehudah's three words */
const DROPS=[['“Blood, and fire, and pillars of smoke”','דָּם','Dam','Blood'],['“Blood, and fire, and pillars of smoke”','וָאֵשׁ','va’esh','and fire'],['“Blood, and fire, and pillars of smoke”','וְתִימְרוֹת עָשָׁן','vetimrot ashan','and pillars of smoke'],
 ...[['דָּם','Dam','Blood'],['צְפַרְדֵּעַ','Tzefardea','Frogs'],['כִּנִּים','Kinim','Lice'],['עָרוֹב','Arov','Wild animals'],['דֶּבֶר','Dever','Pestilence'],['שְׁחִין','Shechin','Boils'],['בָּרָד','Barad','Hail'],['אַרְבֶּה','Arbeh','Locusts'],['חֹשֶׁךְ','Choshech','Darkness'],['מַכַּת בְּכוֹרוֹת','Makat Bechorot','The striking of the firstborn']].map(q=>['The ten plagues',...q]),
 ['Rabbi Yehudah’s three words for them','דְּצַ״ךְ','Detzach','The first three'],['Rabbi Yehudah’s three words for them','עֲדַ״שׁ','Adash','The next three'],['Rabbi Yehudah’s three words for them','בְּאַחַ״ב','Be’achav','The last four']];
const dropAt=i=>`<ellipse cx="${616+(i*37)%50}" cy="${1222+(i*23)%18}" rx="6" ry="4" fill="#7c1f34"/>`;
const sederDrops=()=>kept(()=>new Promise(f=>{let i=0;const my=run,tp=$('#shul [data-g=w]'),
  draw=()=>{const[g,he,tl,en]=DROPS[i];panel(`<div class="page wdp"><small>${g} · ${i+1} of 16</small><p class="he">${he}</p><p class="tl">${tl}</p><p class="tr">${en}</p></div>`,0);document.body.className='pan sh';shulFit()},
  hit=()=>{if(my!==run||i>15)return;A.tone(660-i*14,.3,.07,0,'sine');const d=$('#shul #drops');if(d)d.insertAdjacentHTML('beforeend',dropAt(i));i++;if(i<16)return draw();$('#panel').innerHTML='';setTimeout(()=>f('ok'),rewinding()?0:500)};
 cap('A drop of wine comes out of my cup at each of these.','Tap my cup.');draw();if(tp){tp.onclick=hit;tp.onkeydown=e=>e.key==='Enter'&&hit()}}));
/* a front door from inside, drawn until it is painted. Nothing opens it on the first night now: it's the door of the second table (second-seder.js). c: its colours */
const sederDoor=(open,c={})=>sedSee(`<defs><filter id="wc" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="8" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter></defs><g transform="translate(0 -320)">${c.floor||sedFloor}</g><rect x="-1500" y="-1900" width="4000" height="2980" fill="${c.wall||'#efe2c6'}"/><g filter="url(#wc)" stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M-1500 1080H2500" stroke-width="6"/><rect x="290" y="240" width="420" height="840" fill="#8a5a36"/><rect x="312" y="262" width="376" height="818" fill="${open?'#16214a':c.door||'#a9733f'}"/>${open?[[380,360],[520,330],[610,450],[430,520],[560,610],[350,700]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${4+i%3}" fill="#fff6d0" stroke="none"/>`).join('')+`<path d="M312 940q190 -40 376 0v140h-376z" fill="#2c3a2a"/><path d="M312 262L196 318V1130L312 1080z" fill="${c.door||'#a9733f'}"/><circle cx="220" cy="720" r="13" fill="#e3bd5a"/>`:`<rect x="350" y="310" width="300" height="300" rx="8" fill="${c.panel||'#b98552'}"/><rect x="350" y="660" width="300" height="360" rx="8" fill="${c.panel||'#b98552'}"/><circle cx="650" cy="700" r="15" fill="#e3bd5a"/>`}</g>${TP('door',290,240,420,840,'The front door')}`,[200,225,600,890],1000,1300);
/* what my hands do at a seder, at either table. T: the table (SED, or the one in second-seder.js). st: the table as it is now (sedBoard). k: the chapter. room(n): the people, with the table in front of them.
   Peninei Halacha, Pesach 16:10 to 16:12 and 16:27: leaning */
function sederKit(gone,T,st,{k,bg,room,shape}){const B=[56,690,856,850],K={TABLE:B,
  pause:ms=>wait(rewinding()?0:ms),
  oops:(ui,t)=>{helped(k);ui.say(t,'',1);return false},
  /* the table with nothing for me to do on it, behind a page or a line of words */
  show:(o={},box=B)=>{Object.assign(st,o);sedSee(sedBoard(st,[],T),box)},room,
  th:(k,n,name,p,o={})=>{const[x,y,w,h]=T.rect(n,p);return{k,x,y,w,h,name,art:T.at(n,p[0],p[1],p[2]||0,o),...o}},
  /* something to do at my place. d.hide: what I'm handling, which isn't on the table meanwhile */
  hand:d=>byHand({W:1024,H:1536,bg,box:deepBox(d.box||B,1536,d.bar),say:d.say,sub:d.sub,things:d.things,places:d.places,drop:d.drop,bar:d.bar,start:d.start,front:d.front,over:d.over,back:()=>sedBoard(st,d.hide?d.hide():[],T)+(d.extra?d.extra():'')}),
  cushT:(o={})=>K.th('cush','se_cush','My cushion',T.W.cush,o),cupT:(o={})=>K.th('cup',st.cup?'se_cup1':'se_cup0','My cup',T.W.cup,o),
  CHEW:()=>{for(let i=0;i<3;i++)A.noise(2600,.07,.16,i*.24,1.2)},
  /* what is on my plate, to tap */
  plateT:(name,tap)=>{const[x,y]=T.W.dish;return{k:'dish',x:x-110,y:y-140,w:220,h:140,name,art:'',tap}},
  /* leaning is done with the cushion: a tap on it, and the room tips to the left */
  recline:(say,sub,up,thing)=>K.hand({say,sub,hide:()=>['cush',...(thing.hide||[])],things:()=>[K.cushT({tap:ui=>{st.lean=st.lean?0:1;A.cloth();ui.say(st.lean?'I lean to the left.':'I sit up.');ui.draw()}}),{...thing.t(),tap:ui=>{if(!st.lean&&!st.sit)return K.oops(ui,up);ui.done()}}]}),/* st.sit: Rachel has chosen to sit up, and the cushion is still there if she wants it */
  sip:async()=>{const up=st.sit&&!st.lean;st.lean=0;if(!rewinding()){cap('');room(up?'':'lean');A.noise(500,.25,.12,0,.7);A.noise(430,.25,.12,.35,.7);await K.pause(1700);if(gone())return}K.show({cup:0})},
  drink:async(c,s='')=>{await K.recline(c,s,'I sit up straight on other nights. Tonight I lean, like a free person.',{hide:['cup'],t:()=>K.cupT()});if(gone())return;await K.sip()},
  bite:async(c,s,up)=>{await K.recline(c,s,up,{hide:[],t:()=>K.plateT('What’s on my plate')});if(gone())return;K.CHEW();await K.pause(900);st.lean=0;st.on=[]},
  /* the bottle goes to my cup, and once to Eliyahu's cup as well */
  pour:async(c,s)=>{st.cup=0;const two=st.eli;await K.hand({say:c,sub:s,things:()=>[K.th('wine','sh_wine','The wine',T.W.wine)],places:()=>({...(st.cup?{}:{cup:[...T.rect('se_cup0',T.W.cup),'My cup']}),...(two&&st.eli<2?{eli:[708,890,128,150,'The cup of Eliyahu']}:{})}),
   drop:(k,to,ui)=>{A.pour();if(to==='cup')st.cup=1;else st.eli=2;if(st.cup&&(!two||st.eli>1)){ui.busy=1;ui.draw();ui.wait(700).then(()=>{A.clink(1.15);ui.done()})}return true}});st.cup=1;if(two)st.eli=2},
  /* the three places for dipping */
  DIP:()=>({salt:[...T.rect('se_salt',T.W.salt),'The salt water'],c:T.spot('charoset','The charoset'),cup:[...T.rect('se_cup1',T.W.cup),'My wine']}),
  dip:(say,sub,n,name,right,why)=>K.hand({say,sub,hide:()=>[],things:()=>[K.th('held',n,name,[T.W.dish[0],1350])],places:K.DIP,
   drop:(k,to,ui)=>to===right?(right==='salt'?A.water():A.noise(420,.2,.14,0,.8),ui.done(),true):K.oops(ui,why[to])}),
  /* a person at the table, to tap when it's their turn */
  person:(n,say,sub,P,right,why)=>byHand({W:1024,H:1536,bg,box:deepBox(shape.box,1536),say,sub,back:()=>shape.draw(n),things:()=>P.map(([k,x,y,w,h,name])=>({k,x,y,w,h,name,tap:ui=>k===right?ui.done():K.oops(ui,why)}))}),
  /* the washing cup */
  JUG:o=>({k:'jug',x:580,y:1136,w:130,h:132,name:'The washing cup',art:T.at('o_natla',645,1262),...o})};return K}
/* the version of each seder's questions (where-i-stopped.js). A change in what is asked, or in its order, needs a higher number, and the page where I choose the table reads it here as well.
   seder 7: the shorter first night. seder2 2: Rachel chooses whether to lean */
const SEDN={seder:7,seder2:2};
async function seder(again){const my=++run,gone=()=>my!==run,W=S.who==='w',T=SED;let q;
 const st={step:1,cup:1,mz:'cov',salt:1,on:[],tags:[],cush:1},BG='#7a4526',SEE={lean:'se_lean'},
  room=n=>sedSee(sedRoom(SEE[n]||n),ROOMBOX),
  {pause,oops,show,th,hand,cushT,cupT,sip,drink,pour,DIP,dip,person,CHEW,plateT,JUG}=sederKit(gone,T,st,{k:'seder',bg:BG,room,shape:{box:ROOMBOX,draw:sedRoom}}),
  /* I lean with the cushion for the first cup. After that the cup is enough, and everyone in the room leans with me */
  cup=async(c,s='')=>{await hand({say:c,sub:s,hide:()=>['cup'],things:()=>[cupT({tap:ui=>{A.clink(1.1);ui.done()}})]});if(gone())return;await sip()},
  eat=async(c,s,lean)=>{await hand({say:c,sub:s,things:()=>[plateT('What’s on my plate',ui=>{if(lean){st.lean=1;A.cloth()}ui.done()})]});if(gone())return;show();CHEW();await pause(1100);if(gone())return;st.lean=0;st.on=[];show()},
  DAD=['dad',180,640,150,240,'Ezra’s father'],SIS=['sis',520,650,120,220,'Ezra’s sister'],
  /* Peninei Halacha, Pesach 16:21 and 16:35: Ashkenazim say Hagafen over each of the four cups, Sephardim over the first and the third.
     Sam, 1 January 2027: at this table, the "Sephardi way". So nobody says it over the second and the fourth, and I am told why */
  PH21='Peninei Halacha, Pesach 16:21';
 again=await pickUp('seder','I stopped in the middle of the seder.',again,SEDN.seder);if(gone())return;
 if(again!==1){await invited(gone);if(gone())return}
 S.t=1175;S.L=S.Ls=1;A.murmur();
 {let met=0;const hi=(a,b)=>ui=>{met=1;A.good(1);ui.say(a,b);ui.draw()};
 await byHand({W:1024,H:1536,bg:BG,box:deepBox([60,400,960,860],1536,1),say:'It’s the first night of Pesach, and Noa and I are at Ezra’s home. His family is Sephardi, and we’re Ashkenazi.',sub:'It’s after nightfall.',back:()=>sedRoom('se_door'),
  things:()=>[{k:'mum',x:760,y:500,w:250,h:560,name:'Ezra’s mother',tap:hi('Ezra’s mother: “Come in, come in! Your flowers are on the table.”','')},{k:'ezra',x:150,y:400,w:170,h:640,name:'Ezra',tap:hi('Ezra: “Come and meet everyone.”','')}],bar:()=>met&&['“Chag sameach!”',ui=>{A.door();ui.done()}]});if(gone())return}
 /* Sam, 30 December: they meet at Ezra's seder, and Noa introduces them */
 room('se_table');shulFit();cap('');sedSee(sedRoom('se_table'),[330,660,690,560]);await okay(W?'Noa: “Rachel, this is Daniel. He’s a friend of Ezra’s.”':'Noa: “Daniel, this is my friend Rachel.”','','“Chag sameach”');if(gone())return;
 /* Sam's wife: the things on the plate weren't easy to tell apart. So the plate is seen close here, and each one gets its name as I tap it. 16:3; horseradish and lettuce are both maror: 16:27 */
 {const SAY6={egg:['An egg. It reminds us of the offering of the festival.'],karpas:['Karpas, a vegetable. In Ezra’s family it’s celery.'],zeroa:['The zeroa, a roasted bone. It reminds us of the Pesach offering.'],maror:['Maror, bitter herbs. This one is horseradish.'],charoset:['Charoset: fruit, nuts and wine, ground up to look like mortar.'],chaz:['Lettuce. It’s maror too, and it’s the one we’ll eat.']};
 await hand({box:[56,880,640,500],say:'This is my place at the table. What’s on the seder plate?',sub:'I open my Haggadah when I’m ready.',hide:()=>['book'],things:()=>[...Object.keys(T.ON).map(k=>{const[x,y,w,h,n]=T.spot(k);return{k,x,y,w,h,name:n,art:'',dot:st.tags.includes(k)?0:1,tap:ui=>{if(!st.tags.includes(k))st.tags.push(k);A.tick();ui.say(SAY6[k][0]);ui.draw()}}}),
   {k:'matz',x:70,y:1060,w:200,h:150,name:'The matzot, under their cover',art:'',tap:ui=>{A.cloth();ui.say('Three matzot, under their cover.')}},th('book','se_book','My Haggadah',T.W.book,{tap:ui=>{A.page();ui.done()}})]});if(gone())return;st.tags=Object.keys(T.ON)}
 /* 1 Kadesh: 16:5. The words, with "Savri maranan" and "Lechaim", are Sefaria's Pesach Haggadah Edot Hamizrah, Kadesh. The matzot are covered: 16:3 */
 await hand({say:'Ezra’s father says Kiddush for all of us, over the first cup.',sub:'Men and women all drink the four cups.',hide:()=>['cup'],things:()=>[cupT({tap:ui=>{A.clink(1.1);ui.done()}})]});if(gone())return;
 room('se_table');await okay('Ezra’s father: “Savri maranan.”','Everyone at the table answers “Lechaim”: to life.','“Lechaim”');if(gone())return;cap('');await sayIt('skid');if(gone())return;
 await drink('Ezra’s mother has put a cushion on my left. I lean on it, and drink most of the cup.','We lean like free people.');if(gone())return;
 /* 2 Urchatz: 16:14. We wash as for bread, and leave out the bracha, to keep both opinions */
 S.t+=10;st.step=2;await hand({say:'We all wash our hands.',sub:'We wash because the karpas is dipped, and some hold that this washing isn’t needed today. So we wash, and leave out the bracha.',things:()=>[JUG({tap:ui=>{A.water();ui.done()}})]});if(gone())return;
 /* 3 Karpas: 16:15 */
 S.t+=3;st.step=3;await dip('What do I dip the potato in?','Ezra: “We usually have celery. My mother made potato for you.”','se_spud','My piece of potato','salt',{c:'The charoset is for the maror, later on.',cup:'The wine is for the four cups. I use the salt water.'});if(gone())return;
 show({on:['karpas']});await pause(500);if(gone())return;await sayIt('haadamah');if(gone())return;await eat('I eat only a small piece, and I don’t lean.','I also had the maror in mind when I said that bracha.');if(gone())return;
 /* 4 Yachatz: 16:16. At this table I watch. On the second night I do it */
 st.step=4;await person('se_story','Ezra’s father uncovers the matzot, and takes the one in the middle.','',[DAD],'dad','');if(gone())return;A.noise(3200,.12,.3,0,1);st.mz='two';show();
 await okay('He breaks it in two. Ezra’s sister wraps the bigger piece in a napkin, and hides it until the end.','That piece is the afikoman.','Listen to the story');if(gone())return;
 /* 5 Maggid. The order is 16:17: Ha Lachma Anya, the second cup is filled, the questions, and then the answer. 16:19: a little wine is taken from the cup sixteen times.
    The words are Sefaria's Pesach Haggadah Edot Hamizrah, Magid. Dayenu, the three things I point to and the covering of the matzot are in my hands on the second night */
 st.step=5;await person('se_story','Now the story. Ezra’s father holds up the matzah, and begins.','',[DAD],'dad','');if(gone())return;
 await sederLine('Ezra’s father reads, with the matzot in front of him','הָא לַחְמָא עַנְיָא דִּי אֲכָלוּ אַבְהָתָנָא בְּאַרְעָא דְמִצְרָיִם. כָּל דִכְפִין יֵיתֵי וְיֵכוּל','Ha lachma anya di achalu avhatana be’ar’a deMitzrayim. Kol dichfin yeitei veyechul.','This is the bread of poverty that our fathers ate in the land of Egypt. All who are hungry, come and eat.','Go on');if(gone())return;
 await pour('The second cup is filled now, so that the whole story is told over a cup of wine.','');if(gone())return;
 await person('se_story','The story starts with questions, and the youngest at the table asks them.','In Ezra’s family the first question is about dipping. At home we start with the matzah.',[DAD,SIS,['gran',390,640,110,230,'Ezra’s grandmother']],'sis','The youngest here is Ezra’s sister.');if(gone())return;cap('');await sayIt('nishtanah');if(gone())return;
 await person('se_story','And who answers her?','',[DAD],'dad','');if(gone())return;
 await sederLine('Ezra’s father answers her','עֲבָדִים הָיִינוּ לְפַרְעֹה בְּמִצְרָיִם, וַיּוֹצִיאֵנוּ ה׳ אֱלֹהֵינוּ מִשָּׁם','Avadim hayinu leFar’oh beMitzrayim, vayotzi’enu Hashem Eloheinu misham','We were slaves to Pharaoh in Egypt, and Hashem our God took us out of there.','Go on');if(gone())return;
 S.t+=40;Object.assign(st,{sau:16});for(let i=0;i<3;i++)A.tone(660-i*40,.3,.07,i*.3,'sine');show({},[56,900,856,640]);await okay('Everyone takes drops of wine out of the cup for the plagues, sixteen in all.','I do it with them.','Go on');if(gone())return;
 room('se_story');await sederLine('We all say','בְּכָל דּוֹר וָדוֹר חַיָּב אָדָם לְהַרְאוֹת אֶת עַצְמוֹ כְּאִלּוּ הוּא יָצָא מִמִּצְרַיִם','Bechol dor vador chayav adam lehar’ot et atzmo ke’ilu hu yatza miMitzrayim','In every generation a person must show himself as if he came out of Egypt.','Go on');if(gone())return;
 st.mz='cov';await hand({say:'We cover the matzot, lift our cups, and sing the first part of Hallel: “When Israel came out of Egypt.”',sub:'The second part comes after the meal.',hide:()=>['cup'],things:()=>[cupT({tap:ui=>{A.clink(1.1);A.good(2);ui.done()}})]});if(gone())return;
 room('se_table');cap('');await sayIt('sgeula');if(gone())return;st.mz='two';show();
 await okay('Ezra: “We don’t say Hagafen again now. The bracha on the first cup covers the second, because we’ve had the seder in mind all along.”',PH21,'“We say it over all four”');if(gone())return;
 await okay('Ezra: “That’s the Ashkenazi custom. Ours is to say it over the first and the third.”','','“Then I’ll do it your way”');if(gone())return;S.t+=35;await cup('The second cup. I lean again.');if(gone())return;
 /* 6 to 8: 16:26 */
 st.step=6;st.sau=null;await hand({say:'We wash our hands for the matzah, and this time I say the bracha.',things:()=>[JUG({tap:ui=>{A.water();ui.done()}})]});if(gone())return;show();await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
 st.step=7;await person('se_story','Ezra’s father holds up all three matzot and says Hamotzi for everyone.','',[DAD],'dad','');if(gone())return;await okay('Ezra’s father: “Hamotzi lechem min ha’aretz.”','','“Amen”');if(gone())return;
 cap('He puts down the bottom one, and says the bracha for the mitzvah.');await pause(900);if(gone())return;cap('');await sayIt('smatzah');if(gone())return;st.step=8;st.on=['matzah'];await eat('Now I lean, and eat the matzah.','Matzah is the food of freedom.',1);if(gone())return;
 /* 9 Maror: 16:27. Lettuce is the choicest, and horseradish is maror too. Nobody leans */
 st.step=9;{const[bx,by]=T.bowl('chaz');
 await hand({say:'Now the maror. I take some, and dip it.',hide:()=>[],things:()=>[{k:'leaf',x:bx-54,y:by-46,w:108,h:92,name:'The lettuce',art:T.at('se_leaf',bx,by+44,0,{flat:1})},(()=>{const[x,y,w,h]=T.spot('maror');return{k:'hr',x,y,w,h,name:'The horseradish',art:'',still:1,tap:ui=>ui.say('Horseradish is maror too. At this table we eat the lettuce.')}})()],places:DIP,
  drop:(k,to,ui)=>to==='c'?(A.noise(420,.2,.14,0,.8),ui.done(),true):oops(ui,to==='salt'?'The salt water was for the karpas. The maror goes in the charoset.':'The wine is for the four cups. The maror goes in the charoset.')});if(gone())return;st.taken=1;
 show({on:['maror']});await sayIt('maror');if(gone())return;await eat('And now I eat it, sitting up.','The maror reminds us of slavery, so I don’t lean.');if(gone())return}
 /* 10 Korech: dipped in charoset first, and then the words. Pesach 16:28, and the Edot Hamizrah Haggadah, Korech */
 st.step=10;show({on:['kordip']});await okay('It’s bitter! Ezra makes me a korech: matzah and maror together, dipped in the charoset.','Hillel used to eat them together like this.','Say it with them');if(gone())return;
 cap('');await sayIt('hillel');if(gone())return;await eat('I eat it all together, leaning.','',1);if(gone())return;
 /* 11 the meal: everything but the kitniyot. Peninei Halacha, Pesach 9:1 and 9:2 */
 S.t+=15;st.step=11;st.mz='gone';st.salt=0;{
 await byHand({W:1024,H:1536,bg:BG,box:deepBox([140,690,760,640],1536,1),say:'The meal! Ezra’s mother offers me her rice.',back:()=>sedRoom('se_meal'),things:()=>[{k:'rice',x:510,y:985,w:190,h:130,name:'The rice',tap:ui=>{helped('seder');ui.say('Rice is kitniyot, and I keep the Ashkenazi custom. There’s plenty of other food.','',1);ui.draw()}},{k:'mum',x:615,y:695,w:140,h:200,name:'Ezra’s mother',tap:ui=>ui.done()}],
  bar:()=>['“It looks lovely. What’s your custom?”',ui=>ui.done()]});if(gone())return;
 await okay('Ezra’s mother: “My family has always eaten rice on Pesach. Before Pesach I check it three times, in case a grain of wheat is hiding in it.”','','“And the others?”');if(gone())return;
 await okay('Ezra: “Some Sephardi families don’t eat rice either. My uncle’s family doesn’t.”','','“Thank you for telling me”');if(gone())return;
 st.meal=1;const ate=[],F={chick:['se_chick','The chicken in sauce',[262,1196],'chicken'],salad:['se_salad','The salad',[660,1170],'salad'],spud:['se_potato','The potatoes',[206,1350],'potatoes'],beans:['se_beans','The beans',[700,1356],'beans']};
 await hand({box:[60,870,850,610],say:'What shall I have?',hide:()=>['book','cup'],things:()=>Object.entries(F).filter(([k])=>!ate.includes(k)).map(([k,[a,n,p]])=>th(k,a,n,p)),places:()=>({dish:[310,1236,240,146,'My plate']}),
  drop:(k,to,ui)=>{if(k==='beans')return oops(ui,'Beans are kitniyot, and I keep the Ashkenazi custom.');ate.push(k);st.on=ate.slice();A.good(ate.length);ui.say(ate.length>2?'That’s plenty for me.':`I take some ${F[k][3]}. What else?`);return true},bar:()=>ate.length>1&&['I leave room for the afikoman',ui=>ui.done(ate.join())]});if(gone())return;CHEW();st.on=[];st.meal=0}
 /* 12 Tzafun: 16:33 and 16:34. The matzah that was put away comes back, and nothing is eaten after it */
 S.t+=45;st.step=12;await person('se_table','We end the meal with the afikoman. Who hid it?','',[DAD,SIS],'sis','Ezra’s father broke it. Somebody else hid it.');if(gone())return;st.on=['matzah'];
 await eat('Everyone gets a piece. I lean, and it’s the last thing I eat tonight.','',1);if(gone())return;
 /* 13 Barech: three men have eaten together, so there is a zimun. Tonight is Yom Tov, so Ya'aleh veYavo is added (Peninei Halacha, Berakhot 4:7) */
 S.t+=5;st.step=13;await pour('The third cup is filled, and we bentsh over it.','');if(gone())return;room('se_table');
 await okay('Ezra’s father: “Hav lan venivrich lemalka ila’ah kadisha.”','Let us bless the high and holy King. At home, the zimun starts “Rabotai, nevarech”.','“Shamayim”');if(gone())return;
 await okay('Ezra’s father: “Birshut malka ila’ah kadisha, uvirshut yoma tava ushpiza kadisha, uvirshutchem, nevarech she’achalnu mishelo.”','By leave of the holy King, of our holy guest, Yom Tov, and of you all, let us bless Him whose food we have eaten.','Answer');if(gone())return;cap('');await sayIt('szim');if(gone())return;
 await hand({say:'I bentsh from my Haggadah, with Ya’aleh veYavo for Yom Tov.',sub:'I sit up straight for bentshing.',hide:()=>['book'],things:()=>[th('book','se_book','My Haggadah, for bentshing',T.W.book,{tap:ui=>{A.page();A.good(2);ui.done()}})]});if(gone())return;S.t+=8;
 await hand({say:'Everyone says Hagafen over the third cup.',sub:'Bentshing was the bracha after the first two cups, so this one needs its own.',hide:()=>['cup'],things:()=>[cupT({tap:ui=>{A.clink(1.1);ui.done()}})]});if(gone())return;show();cap('');await sayIt('hagafen');if(gone())return;await sip();if(gone())return;
 /* 14 Hallel: 16:35 */
 S.t+=10;st.step=14;st.cup=1;await hand({say:'The fourth cup is filled. We sing the second part of Hallel, and then Nishmat.',sub:'Ezra’s family ends it with “Yehalelucha”. Ashkenazim end with “Yishtabach”.',hide:()=>['book'],things:()=>[th('book','se_book','My Haggadah, for Hallel',T.W.book,{tap:ui=>{A.page();A.good(2);ui.done()}})]});if(gone())return;S.t+=20;
 await cup('The fourth cup. There’s no Hagafen over it here: the bracha on the third covers it.',PH21);if(gone())return;cap('');await sayIt('algefen');if(gone())return;
 /* 15 Nirtzah: "Next year", and then the songs, in the order of the Haggadah */
 st.step=15;room('se_table');A.dawn();await sayIt('nextyear');if(gone())return;
 {const SONG=SEDSONG,sung=[];
  while(sung.length<3){q=await pickOne(sung.length?'Ezra: “Another one?”':'Ezra: “Now the songs. Which do you sing at home?”','',[...Object.entries(SONG).filter(([k])=>!sung.includes(k)).map(([k,v])=>[k,v[0]]),...(sung.length?[['x','Thank you for having us',1]]:[])]);if(gone())return;if(q==='x')break;if(!SONG[q])continue;sung.push(q);A.good(sung.length);await sederLine('We sing',...SONG[q].slice(1),sung.length<3?'Sing':'Sing, and thank them');if(gone())return}}
 yearEnd('A seder with friends',['I was a guest at Ezra’s family’s table. I drank four cups, ate matzah and maror, and heard how we left Egypt.','Ezra’s family ate rice and beans, and I kept the Ashkenazi custom. We sat at one table.','Noa had nowhere to go for the first night, and I invited her. Tomorrow night I’m going with her to her aunt and uncle.'],'Have the seder again',()=>seder(1))}
/* the songs at the end, from the Haggadah */
const SEDSONG={adir:['Adir Hu','אַדִּיר הוּא יִבְנֶה בֵיתוֹ בְּקָרוֹב','Adir Hu, yivneh veito bekarov','He is mighty. May He build His house soon.'],echad:['Echad Mi Yodea','אֶחָד מִי יוֹדֵעַ? אֶחָד אֲנִי יוֹדֵעַ: אֶחָד אֱלֹהֵינוּ שֶׁבַּשָּׁמַיִם וּבָאָרֶץ','Echad mi yodea? Echad ani yodea: echad Eloheinu shebashamayim uva’aretz','Who knows one? I know one: one is our God, in heaven and on earth.'],gadya:['Chad Gadya','חַד גַּדְיָא, חַד גַּדְיָא דְּזַבִּין אַבָּא בִּתְרֵי זוּזֵי','Chad gadya, chad gadya, dezabin aba bitrei zuzei','One little goat, one little goat, that Father bought for two zuzim.']};
