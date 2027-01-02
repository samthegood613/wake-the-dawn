/* A meal, from washing to bentshing, that any chapter can call. Sam: "wash hands, say a bracha, eat, bentsh", and zimun "sometimes".
   await meal({...}) inside a chapter that already has its own run; it stops by itself when I leave, and gives back {left:1}.
     at      where I sit: 'home', 'suk' (the sukkah), 'noa', 'friends' (Noa, Leah and Josh) 'many' (three men and three women),
             or 'sheva': the big hall with thirty people, fifteen of them men, for sheva brachot or a brit. hall says who is there (sheva-table.js)
     bread   'loaf' or 'challot'; leave it out for food without bread
     drink   a drink from MFOOD that I have by itself, before the food comes to the table (without bread)
     round   1 for the round challot of Rosh Hashanah (rh_cov, rh_two, rh_cut)
     food    from MFOOD. With bread: soup, chick, salad. Without: rusk, apple, salad, yoghurt
     day     any of 'shab','rc','yt','chm','chan','pur'; for 'yt' and 'chm' (Chol Hamoed), yt is one of pesach, shavuot, sukkot, shmini, rosh
     suk     1 when I eat in a sukkah: Leishev straight after Hamotzi (Sukkot 3:5 and 3:6, the Ashkenazi custom)
     ask     1 asks me what to add in bentshing, even when the rest is being taught
     men     how many men are at the table besides me; with three, there is a zimun, and lead says who leads it
     motzi   who says Hamotzi for everyone, if it isn't me
     teach   1 shows me what comes next; 0 asks me
     mayim   who does mayim acharonim before bentshing. Sam, 31 December: "Ezra does it, I don't." So it is never me
     talk    [[what is said, what is under it, my button], ...], during the food
     over    something drawn over the painting, behind the food
     k       the step that a mistake is counted under
     mid     a pause between the courses: {then:['chick'],go:async set=>{...}}. What is in then comes to the table only afterwards. set() puts the table back
     dip     async set=>{...} instead of the salt: what the chapter does with the first piece of bread before I eat it, such as honey (rosh-hashanah.js). Afterwards I have tasted it
     end     async()=>{...} after the food and before bentshing, such as counting ten men
     up      at 'sheva', who stands up with the cup to lead the zimun
     ten     1 when ten men have eaten bread: the zimun adds Eloheinu (5:5)
     zimun   'wed' for the meal of a wedding or of sheva brachot, with ten men: it also adds “in whose dwelling place is joy” (5:11, and Mishpacha 5:20).
             The words are in the siddur (Koren Ashkenaz, the zimun after a wedding or sheva brachot). Sam, 1 January 2027: "Yes, the wedding words",
             and Devai haser before them: "Add it"
   Peninei Halacha, Berakhot. 2:11 right twice, then left twice. 2:13 the bracha before drying. 2:14 no talking until Hamotzi. 3:2 both hands on the bread.
   3:4 one person says Hamotzi for everyone. 3:5 bread has salt in it now, and many add some. 3:6 Hamotzi covers the food of the meal. 4:7 Retzei and Ya'aleh veYavo in the
   third bracha, Al Hanissim in the second. 5:5 the words of the zimun. 5:7 a woman doesn't make up the three, and answers when there are three men.
   9:8 which bracha comes first: Mezonot, Hagafen, Ha'etz, Ha'adamah, Shehakol. 10:2 and 10:4 the brachot afterwards.
   4:9 and 4:10 mayim acharonim: many are lenient, and there is no bracha on it. The Hebrew is Siddur Ashkenaz, Birkat HaMazon, on Sefaria. */
const MFOOD={soup:['ml_soup',165,'The soup'],chick:['ml_chick',195,'The chicken'],salad:['ml_salad',185,'The salad','haadamah'],rusk:['ru0',200,'The rusk','mezonot'],apple:['ap0',190,'The apple','haetz'],yoghurt:['yo0',200,'The yoghurt','shehakol'],water:['gl1',300,'The water','shehakol']},
 /* the picture, where things stand (bread or the first food, left, right, the cup, the salt), what I look at, and how big things are there.
    Everything stands wholly on the tray, on the cloth in front of it or on the tabletop: Sam saw food "hovering on the edge of the tray" */
 MTAB={noa:['ntab',[[442,1016],[286,1000],[602,1000],[300,1122],[600,1118]],[442,860,760],.86],friends:['ntab_gn',[[442,1016],[286,1000],[602,1000],[300,1122],[600,1118]],[442,820,800],.86],many:['ml_many',[[455,752],[322,742],[592,742],[232,744],[680,746]],[455,560,800],.74],home:['ml_home',[[450,1125],[294,1000],[612,1000],[268,1135],[656,1125]],[450,880,760],1],
  /* T[4] draws the whole hall, and T[5] is its size */
  ezn:['ez_sup',[[450,1100],[292,970],[612,970],[250,1140],[655,1130]],[450,850,800],.95],
  sheva:['sv_room',[[1370,1114],[1238,1098],[1502,1098],[1144,1120],[1592,1120]],[1370,1030,700,930,600],.56,o=>shevaPic(o.hall||{}),[2740,1690]],suk:['ml_suk',[[450,1120],[292,960],[612,960],[258,1140],[650,1130]],[450,860,800],1]},
 MORDER=['mezonot','haetz','haadamah','shehakol'],
 YTN={pesach:['חַג הַמַּצּוֹת הַזֶּה','Chag haMatzot hazeh','this festival of Matzot.'],shavuot:['חַג הַשָּׁבֻעוֹת הַזֶּה','Chag haShavuot hazeh','this festival of Shavuot.'],sukkot:['חַג הַסֻּכּוֹת הַזֶּה','Chag haSukkot hazeh','this festival of Sukkot.'],shmini:['הַשְּׁמִינִי חַג הָעֲצֶרֶת הַזֶּה','haShemini Chag ha’Atzeret hazeh','this festival of Shemini Atzeret.'],rosh:['הַזִּכָּרוֹן הַזֶּה','haZikaron hazeh','this Day of Remembrance.'],rc:['רֹאשׁ הַחֹדֶשׁ הַזֶּה','Rosh haChodesh hazeh','this Rosh Chodesh.']},
 MADD={hanis:['Al Hanissim',[['וְעַל הַנִּסִּים וְעַל הַפֻּרְקָן וְעַל הַגְּבוּרוֹת','Ve’al hanissim ve’al hapurkan ve’al hagevurot','And for the miracles, the rescue and the mighty deeds'],['שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בִּזְּמַן הַזֶּה','she’asita la’avoteinu bayamim hahem bizman hazeh','that You did for our fathers, in those days, at this time …']]],
  retzei:['Retzei',[['רְצֵה וְהַחֲלִיצֵנוּ ה׳ אֱלֹהֵינוּ בְּמִצְוֹתֶיךָ','Retzei vehachalitzeinu, Hashem Eloheinu, bemitzvotecha','Be pleased, Hashem our God, and strengthen us with Your mitzvot'],['וּבְמִצְוַת יוֹם הַשְּׁבִיעִי הַשַּׁבָּת הַגָּדוֹל וְהַקָּדוֹשׁ הַזֶּה','uvemitzvat yom hashvi’i, haShabbat hagadol vehakadosh hazeh','and with the mitzvah of the seventh day, this great and holy Shabbat …']]],
  yaaleh:['Ya’aleh veYavo',[['אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, יַעֲלֶה וְיָבֹא','Eloheinu vElohei avoteinu, ya’aleh veyavo','Our God and God of our fathers, may there rise and come'],['זִכְרוֹנֵנוּ וּפִקְדוֹנֵנוּ … בְּיוֹם','zichroneinu ufikdoneinu … beyom','the remembrance of us … on']]]};
Object.assign(SAY,{
 mzim1:{plain:1,n:'I answer',ph:[['יְהִי שֵׁם ה׳ מְבֹרָךְ מֵעַתָּה וְעַד עוֹלָם','Yehi shem Hashem mevorach me’atah ve’ad olam','May the name of Hashem be blessed, now and for ever.']]},
 mzim2:{plain:1,n:'I answer',ph:[['בָּרוּךְ שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ חָיִינוּ','Baruch she’achalnu mishelo uvetuvo chayinu','Blessed is He whose food we have eaten, and through whose goodness we live.']]},
 mzim10:{plain:1,n:'I answer',ph:[['בָּרוּךְ אֱלֹהֵינוּ שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ חָיִינוּ','Baruch Eloheinu she’achalnu mishelo uvetuvo chayinu','Blessed is our God, whose food we have eaten, and through whose goodness we live.']]},
 mzimw:{plain:1,n:'I answer',ph:[['בָּרוּךְ אֱלֹהֵינוּ שֶׁהַשִּׂמְחָה בִמְעוֹנוֹ','Baruch Eloheinu shehasimchah vim’ono','Blessed is our God, in whose dwelling place is joy,'],['שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ חָיִינוּ','she’achalnu mishelo uvetuvo chayinu','whose food we have eaten, and through whose goodness we live.']]}});
/* what the leader says: who have eaten (three, ten, or ten at a wedding), and the answer to it */
const MZIM={3:['נְבָרֵךְ שֶׁאָכַלְנוּ מִשֶּׁלּוֹ','nevarech she’achalnu mishelo','let us bless Him whose food we have eaten.','mzim2'],
 10:['נְבָרֵךְ אֱלֹהֵינוּ שֶׁאָכַלְנוּ מִשֶּׁלּוֹ','nevarech Eloheinu she’achalnu mishelo','let us bless our God, whose food we have eaten.','mzim10','Ten men make this zimun, so we add “our God”.'],
 wed:['נְבָרֵךְ אֱלֹהֵינוּ שֶׁהַשִּׂמְחָה בִמְעוֹנוֹ וְשֶׁאָכַלְנוּ מִשֶּׁלּוֹ','nevarech Eloheinu shehasimchah vim’ono veshe’achalnu mishelo','let us bless our God, in whose dwelling place is joy, and whose food we have eaten.','mzimw','Ten men make this zimun, so we add “our God”, and the words for a wedding.']};
MZIM.brit=[...MZIM[10]];
/* the zimun of a brit begins with these, from the linear Siddur Sefard (Sefaria), Birkat Hamazon for a brit. Everyone answers Nodeh leshimcha again after each line. The three Harachaman after it are for the parents, the sandek and the baby: Sefaria, HaRachaman of Brit Milah */
const ZBRIT=[['נוֹדֶה לְשִׁמְךָ בְּתוֹךְ אֱמוּנַי, בְּרוּכִים אַתֶּם לַה׳','Nodeh leshimcha betoch emunai, beruchim atem laHashem','We thank Your name among those who are faithful to me. Blessed are you to Hashem.'],['בִּרְשׁוּת אֵל אָיוֹם וְנוֹרָא, מִשְׂגָּב לְעִתּוֹת בַּצָּרָה','Birshut El ayom venora, misgav le’itot batzarah','With the leave of God, awesome and mighty, a shelter in times of trouble.'],['בִּרְשׁוּת הַתּוֹרָה הַקְּדוֹשָׁה, טְהוֹרָה הִיא וְגַם פְּרוּשָׁה','Birshut haTorah hakedoshah, tehorah hi vegam perushah','With the leave of the holy Torah, which is pure and clear.']],
 HBRIT=[['Harachaman, for his parents.',[['הָרַחֲמָן הוּא יְבָרֵךְ אֲבִי הַיֶּלֶד וְאִמּוֹ','Harachaman hu yevarech avi hayeled ve’imo','May the Merciful One bless the child’s father and mother,'],['וְיִזְכּוּ לְגַדְּלוֹ וּלְחַנְּכוֹ וּלְחַכְּמוֹ','veyizku legadlo ulechancho ulechakmo','and may they bring him up, teach him and make him wise.']]],
  ['Harachaman, for the sandek.',[['הָרַחֲמָן הוּא יְבָרֵךְ בַּעַל בְּרִית הַמִּילָה','Harachaman hu yevarech ba’al brit hamilah','May the Merciful One bless the master of the brit,'],['אֲשֶׁר שָׂשׂ לַעֲשׂוֹת צֶדֶק בְּגִילָה','asher sas la’asot tzedek begilah','who was glad to do what is right with joy.']]],
  ['Harachaman, for the baby.',[['הָרַחֲמָן הוּא יְבָרֵךְ רַךְ הַנִּמּוֹל לִשְׁמוֹנָה','Harachaman hu yevarech rach hanimol lishmonah','May the Merciful One bless the little one who had his brit at eight days,'],['וְיִהְיוּ יָדָיו וְלִבּוֹ לָאֵל אֱמוּנָה','veyihyu yadav velibo la’El emunah','and may his hands and his heart be faithful to God.']]]];
/* the four brachot of bentshing, each by its opening words, with what today adds */
function mealBentsh(add,o){const pg=[],put1=(part,ph)=>pg.push([part,ph]),D=o.day||[];
 if(['shab','yt','chm'].some(z=>D.includes(z)))put1('Before bentshing, Shir Hama’alot.',[['שִׁיר הַמַּעֲלוֹת','Shir hama’alot','A song of going up.'],['בְּשׁוּב ה׳ אֶת שִׁיבַת צִיּוֹן, הָיִינוּ כְּחֹלְמִים','Beshuv Hashem et shivat Tzion, hayinu kecholmim','When Hashem brought back those who returned to Tzion, we were like dreamers …']]);
 put1('The first bracha, for food.',[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['הַזָּן אֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ','hazan et ha’olam kulo betuvo','who feeds the whole world in His goodness …']]);
 put1('The second, for the land.',[['נוֹדֶה לְּךָ ה׳ אֱלֹהֵינוּ','Nodeh lecha, Hashem Eloheinu','We thank You, Hashem our God,'],['עַל שֶׁהִנְחַלְתָּ לַאֲבוֹתֵינוּ אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה','al shehinchalta la’avoteinu eretz chemdah tovah urechavah','for giving our fathers a lovely, good and wide land …']]);
 if(add.includes('hanis'))put1('In the second bracha, Al Hanissim.',MADD.hanis[1]);
 put1('The third, for Yerushalayim.',[['רַחֵם ה׳ אֱלֹהֵינוּ עַל יִשְׂרָאֵל עַמֶּךָ','Rachem, Hashem Eloheinu, al Yisrael amecha','Have mercy, Hashem our God, on Israel Your people'],['וְעַל יְרוּשָׁלַיִם עִירֶךָ','ve’al Yerushalayim irecha','and on Yerushalayim Your city …']]);
 if(add.includes('retzei'))put1('In the third bracha, Retzei.',MADD.retzei[1]);
 if(add.includes('yaaleh'))put1('In the third bracha, Ya’aleh veYavo.',[...MADD.yaaleh[1],YTN[D.includes('yt')||D.includes('chm')?o.yt:'rc']]);
 put1('The fourth, for Hashem’s goodness.',[['הַמֶּלֶךְ הַטּוֹב וְהַמֵּטִיב לַכֹּל','haMelech hatov vehameitiv lakol','the King who is good and does good to all …']]);
 if(o.zimun==='brit')HBRIT.forEach(q=>put1(...q));
 SAY.mbent={plain:1,n:'Birkat Hamazon',he:'ברכת המזון',part:pg.map((q,i)=>q[0]+(i?'':' All of it is in the siddur.')),ph:pg.flatMap(q=>q[1])};PAGES.mbent=pg.map(q=>q[1].length);return sayIt('mbent')}
/* the cup, the water, and two hands to tap: right, right, left, left */
function mealWash(teach,k){return kept(()=>new Promise(f=>{let n=0,lock=0;
 panel(`<h2>Washing for bread</h2><p class="soft" id="wt" role="status">${teach?'Twice on the right hand, then twice on the left.':'Which hand first?'}</p>${POUR()}<div class="mlh">${['L','R'].map((h,i)=>`<button data-h="${h}" aria-label="${i?'Right':'Left'} hand"><img src="${IMG['h'+h]}" alt=""><span>${i?'Right':'Left'}</span><svg viewBox="0 0 32 12" width="32" height="12" aria-hidden="true">${[0,1].map(q=>`<circle class="d${h}" cx="${8+q*16}" cy="6" r="5" fill="#5a669f"/>`).join('')}</svg></button>`).join('')}</div>`,0);document.body.className='pan sh';cap('');if(shulFit)shulFit();
 on('[data-h]',async b=>{if(lock)return;const h=b.dataset.h;if(h!==(n<2?'R':'L')){A.no();helped(k);shake(b);$('#wt').textContent=n?'For bread, I finish the right hand and then do the left.':'I start with the right hand.';return}
  lock=1;if(!await pourOn(h))return;$$('#panel .d'+h)[n%2].setAttribute('fill','#ffc75e');n++;lock=0;$('#wt').textContent=!teach?'':n<2?'Again on the right.':n===2?'Now the left.':'Again on the left.';if(n>3){await wait(250);shut();document.body.className='pan sh';f('ok')}})}))}
const mealDry=()=>kept(()=>new Promise(f=>{panel(`<h2>Washing for bread</h2><p class="soft">I dry my hands, and I don’t talk until I’ve tasted the bread.</p><button class="tow" data-t aria-label="Dry my hands on the towel"><img src="${IMG.towel}" alt=""></button>`,0);document.body.className='pan sh';
 on('[data-t]',async()=>{A.cloth();$('#panel .tow').outerHTML=`<img class="pic" src="${IMG.dry}" alt="Drying my hands">`;await wait(1400);shut();document.body.className='pan sh';f('ok')})}));
/* the covered challot stand at a slant: the cloth's fringe hangs lower in front than the bread behind it, so a flat shadow would show as a gap under the bread */
const mShade=(n,x,y,w,h)=>/^rh_(cov|two|cut)$/.test(n)?'<g/>'/* their shade is in the picture */:n==='ml_cov'?`<ellipse cx="${x+w*.06}" cy="${y-h*.2}" rx="${w*.4}" ry="${h*.1}" transform="rotate(-9 ${x+w*.06} ${y-h*.2})" fill="#3a2010" opacity=".28"/>`:'';
/* how wide a thing is on that table, by the ruler. w is for a table that has no ruler, and for the hall, which has a scale of its own */
const MBACK={};/* a table that is drawn, with the paintings in it: its name, and what draws it */
const mWide=(room,n,x,y,w)=>RULER[room]&&room!=='sv_room'&&cmOf(n)?tallAt(room,n,x,y)*META[n][0]/META[n][1]:w;
function meal(o){const my=run,gone=()=>my!==run,k=o.k||'eat',D=o.day||[],shab=D.includes('shab')||D.includes('yt'),T=MTAB[o.at||'home'],food=[...o.food||[]],st={br:o.bread==='challot'?'ml_cov':'br0',cup:!!o.bread,salt:!!o.bread,grains:0,bite:0,food:food.filter(q=>!o.mid||!o.mid.then.includes(q))};
 const thing=(id,n,label,x,y,w0,x2='')=>{/* in the hall too, the ruler says how big it is, and what lies on it grows with it */const w=o.at==='sheva'&&cmOf(n)?tallAt('sv_room',n,x,y)*META[n][0]/META[n][1]:mWide(T[0],n,x,y,w0);if(x2&&w!==w0)x2=`<g transform="translate(${x} ${y}) scale(${w/w0}) translate(${-x} ${-y})">${x2}</g>`;const h=w*META[n][1]/META[n][0];return`<g class="tp" data-g="${id}" tabindex="0" role="button" aria-label="${label}">${o.at==='sheva'?/* the hall is seen from far off, so there is a little more to tap */`<ellipse cx="${x}" cy="${y-h*.5}" rx="${w*.55}" ry="${Math.max(h*.55,w*.42)}" fill="transparent"/>`:''}${mShade(n,x,y,w,h)||`<ellipse cx="${x}" cy="${y-h*.13}" rx="${w*.4}" ry="${h*.12}" fill="#3a2010" opacity=".28"/>`}${/_cut$/.test(n)?/* the corners of this picture are empty, and a plate shows through them */`<g pointer-events="none">${pic(n,x-w/2,y-h,w,h)}</g><ellipse cx="${x}" cy="${y-h*.45}" rx="${w*.44}" ry="${h*.46}" fill="transparent"/>`:pic(n,x-w/2,y-h,w,h)}${w<96?`<rect x="${x-48}" y="${y-(T[4]?Math.max(h,96):h)}" width="96" height="${T[4]?Math.max(h,96):h}" fill="transparent"/>`:''}${x2}</g>`},
  set=()=>{const S5=T[1],sp=o.bread?S5.slice(1):S5,[W,H]=T[5]||META[T[0]];let s='';
   food.forEach((q,i)=>{if(st.food.includes(q)){const m=MFOOD[q],at=sp[i];s+=thing(q,m[0],m[2],at[0],at[1],m[1]*T[3]*(!o.bread&&i>2&&T[3]<1?.72:1))}});
   if(o.bread){const z=(st.br==='br2'?170:st.br[0]==='b'?215:235)*T[3],[x,y]=S5[0],g=st.grains?Array.from({length:16},(q,i)=>`<circle cx="${x-34+(i*37)%72}" cy="${y-74+(i*23)%34}" r="2.4" fill="#fff" stroke="#b9ad98" stroke-width=".6"/>`).join(''):'';
    if(st.br)s+=thing('bread',o.round?st.br.replace('ml_','rh_'):st.br,'The bread',x,y,z,g);if(st.cup)s+=thing('cup','o_natla','The washing cup',S5[3][0],S5[3][1],130*T[3]);if(st.salt)s+=thing('salt','ml_salt','The salt',S5[4][0],S5[4][1],78*Math.max(T[3],.8))}
   if(st.ma){const[x,y]=S5[1],z=T[3],k=META.o_natla[1]/META.o_natla[0];s+=`<g transform="translate(${x} ${y}) scale(${z*.88})"><ellipse cy="-8" rx="74" ry="16" fill="#3a2010" opacity=".28"/>${pic('o_basin',-78,-156*META.o_basin[1]/META.o_basin[0],156,156*META.o_basin[1]/META.o_basin[0])}<path class="mawt" d="M-8 -150q-10 30 -8 82" fill="none" stroke="#a9d3e6" stroke-width="7" stroke-linecap="round"/><g transform="rotate(-62 30 -175)">${pic('o_natla',-14,-175-44*k,88,88*k)}</g></g>`}
   easel(W,H,T[4]?W/2:450,(T[4]?T[4](o):MBACK[T[0]]?MBACK[T[0]]():pic(T[0],0,0,W,H)+/* the painting goes on below its edge, so no plain strip is left. A room with people in it has a floor of its own (wood-grain.js) */(FLOORS.includes(T[0])?'':`<g transform="matrix(1 0 0 -1 0 ${2*H-1})">${pic(T[0],0,0,W,H)}</g>`))+(o.over||'')+s);if(T[4]){shevaX=T[2][0];shevaPan(T[2])}else{Z=[...T[2]];shulFit()}},
  /* I choose by tapping the thing. Anything that isn't in ok gets its reason */
  tap=async(c,ok,why={})=>{let q;while(!ok.includes(q=await pickOne(c,'',[]))){if(gone())return;A.no();helped(k);wrongCap();c=why[q]||why.x||c}A.tick();return q},
  bite=()=>{for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8)},
  dish=()=>{A.tone(1250,.12,.04);A.tone(1600,.1,.03,.12)};
 return(async()=>{set();let q;
  if(o.bread){
   await tap(o.teach?'There’s bread, so I wash first.':'There’s bread. What do I do first?',['cup'],{bread:'I wash my hands before Hamotzi.',salt:'The salt is for the bread. First I wash my hands.',x:'The bread comes first, and before it I wash my hands.'});if(gone())return{left:1};
   await mealWash(o.teach,k);if(gone())return{left:1};await sayIt('netilat');if(gone())return{left:1};await mealDry();if(gone())return{left:1};
   st.cup=0;set();
   if(o.motzi){await okay(`${o.motzi} says Hamotzi for all of us.`,o.teach?'I listen, and answer Amen.':'','Amen');if(gone())return{left:1};if(st.br==='ml_cov')st.br='ml_two'}
   else{await tap(o.bread==='challot'?'I take the cover off, and hold both challot.':'I hold the bread in both hands.',['bread'],{x:'First the bread.'});if(gone())return{left:1};if(st.br==='ml_cov')st.br='ml_two';A.cloth();set();await wait(500);if(gone())return{left:1};cap('');await sayIt('hamotzi');if(gone())return{left:1};if(o.suk){await okay('I’m in the sukkah, so Leishev basukkah comes next, before I taste the bread.','','Say Leishev');if(gone())return{left:1};cap('');await sayIt('leishev');if(gone())return{left:1}}}
   st.br=o.bread==='challot'?'ml_cut':'br1';set();
   if(o.dip){await o.dip(set);if(gone())return{left:1}}else{q=await tap('The bread is cut. I can add salt, or eat it as it is.',['salt','bread'],{x:'First I taste the bread.'});if(gone())return{left:1};
   if(q==='salt'){st.grains=1;for(let i=0;i<4;i++)A.noise(5200,.05,.05,i*.11,.5);set();await tap('Our bread is baked with salt. Many add a little more, so that the first bite is at its best.',['bread'],{x:'First I taste the bread.'});if(gone())return{left:1}}}
   bite();st.grains=0;st.salt=0;if(o.bread==='loaf'){st.br='br2';set();await tap(food.length?'Hamotzi covers everything I eat with the bread.':'',['bread',...st.food]).then(z=>q=z);if(gone())return{left:1};if(q==='bread'){bite();st.br=''}else{dish();st.food=st.food.filter(z=>z!==q)}}
   set();
   const talk=[...o.talk||[]];let first=o.bread==='challot',mid=o.mid;
   while(st.food.length||mid){if(!st.food.length){const m=mid;mid=0;await m.go(set);if(gone())return{left:1};st.food=[...m.then];set();continue}
    if(talk.length&&!first){const t=talk.shift();await okay(t[0],t[1]||'',t[2]);if(gone())return{left:1}}
    q=await tap(first?'Hamotzi covers everything I eat with the bread.':'',[...st.food,'bread']);if(gone())return{left:1};first=0;if(q==='bread'){bite();if(o.bread==='loaf')st.br=''}else{dish();st.food=st.food.filter(z=>z!==q);S.t+=(o.men||0)>9?20:10/* a course takes a while */}set()}
   for(const t of talk){await okay(t[0],t[1]||'',t[2]);if(gone())return{left:1}}
   if(o.end){await o.end();if(gone())return{left:1};set()}
   if(o.mayim){st.ma=1;set();A.water();await okay(`${o.mayim} pours water over his fingers: mayim acharonim.`,'Many do this before bentshing. I don’t.','Go on');if(gone())return{left:1};st.ma=0;set()}
   /* three men who ate together, and I am one of them if I'm Daniel */
   if((o.men||0)+(M()?1:0)>=3){const L=o.lead||'The host',zm=MZIM[o.zimun||(o.ten?10:3)];
    if(T[4]&&o.up){o.hall={...o.hall,up:o.up};set();shevaPan([0,1120,800,1010]);shevaLook(1180)}
    /* the men who make the zimun stay in sight under the words, on a small phone too */
    if(T[0]==='ml_many'||T[0]==='ez_lunch'){const base=shulFit;shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;Z=[450,530,Math.max(500,(b-t)*760/vw)];base()}}
    await okay(`<span class="he" style="display:block;font-size:20px">רַבּוֹתַי נְבָרֵךְ</span>${L}: “Rabotai, nevarech.”`,'My friends, let us bentsh.'+(o.teach?(zm[4]?' '+zm[4]:' This is a zimun, because three men have eaten bread together.')+(M()?'':' I answer too.'):''),'Answer');if(gone())return{left:1};cap('');await sayIt('mzim1');if(gone())return{left:1};
    /* Koren Ashkenaz, the zimun after a wedding or sheva brachot */
    if(o.zimun==='wed')for(const[a,b,c]of[['דְּוַי הָסֵר וְגַם חָרוֹן, וְאָז אִלֵּם בְּשִׁיר יָרֹן','Devai haser vegam charon, ve’az ilem beshir yaron','Take away grief and anger, and let even those who can’t speak sing.'],['נְחֵנוּ בְמַעְגְּלֵי צֶדֶק, שְׁעֵה בִּרְכַּת בְּנֵי אַהֲרֹן','Nechenu vema’gelei tzedek, she’eh birkat benei Aharon','Lead us in the paths of what is right, and accept the blessing of the children of Aharon.']]){await okay(`<span class="he" style="display:block;font-size:20px">${a}</span>${L}: “${b}.”`,c,'Go on');if(gone())return{left:1}}
    if(o.zimun==='brit')for(const[a,b,c]of ZBRIT){await okay(`<span class="he" style="display:block;font-size:20px">${a}</span>${L}: “${b}.”`,c,'Nodeh leshimcha');if(gone())return{left:1}}
    await okay(`<span class="he" style="display:block;font-size:20px">בִּרְשׁוּת מָרָנָן וְרַבָּנָן וְרַבּוֹתַי, ${zm[0]}</span>${L}: “Birshut maranan verabanan verabotai, ${zm[1]}.”`,`With your leave, ${zm[4]?'':'teachers and friends, '}${zm[2]}`,'Answer');if(gone())return{left:1};cap('');await sayIt(zm[3]);if(gone())return{left:1}}
   const add=[];if(D.includes('chan')||D.includes('pur'))add.push('hanis');if(D.includes('shab'))add.push('retzei');if(['rc','yt','chm'].some(z=>D.includes(z)))add.push('yaaleh');
   const why={hanis:'Al Hanissim is for Chanukah and Purim.',retzei:'Retzei is for Shabbat.',yaaleh:'Ya’aleh veYavo is for Yom Tov, Chol Hamoed and Rosh Chodesh.'},dn={hanis:D.includes('pur')?'Purim':'Chanukah',retzei:'Shabbat',yaaleh:D.includes('yt')?'Yom Tov':D.includes('chm')?'Chol Hamoed':'Rosh Chodesh'};
   for(const a of add){if(o.teach&&!o.ask)await okay(`Today I add ${MADD[a][0]}, for ${dn[a]}.`,'','Bentsh');else await until(k,`What do I add in bentshing for ${dn[a]}?`,'',shuffle(['hanis','retzei','yaaleh']).map(z=>[z,MADD[z][0]]),a,why);if(gone())return{left:1}}
   cap('');await mealBentsh(add,o);if(gone())return{left:1}}
  else{const said=[];
   /* 9:8: Mezonot and Ha'etz come first only when I want both now. A drink that I want first has its Shehakol first, and the food comes after it */
   if(o.drink){const b=MFOOD[o.drink][3],was=food.splice(0,food.length,o.drink);st.food=[o.drink];set();await tap(o.thirst||'A drink first.',[o.drink]);if(gone())return{left:1};
    cap('');await sayIt(b);if(gone())return{left:1};said.push(b);sipIt();st.food=[];set();await wait(700);if(gone())return{left:1};food.splice(0,1,...was);st.food=food.slice();set()}
   for(const b of MORDER){const has=food.filter(q=>MFOOD[q][3]===b);if(!has.length)continue;const w={};food.forEach(z=>{const m=MFOOD[z];w[z]=st.food.includes(z)?`${m[2]} is ${SAY[m[3]].n}.`:''});
    q=await tap(o.teach||st.food.length<2?`${SAY[b].n}${st.food.length>1?' comes first here':''}. Which food is it for?`:'Which food do I start with?',has,o.teach?w:Object.fromEntries(food.map(z=>[z,`${SAY[b].n} comes before ${SAY[MFOOD[z][3]].n}.`])));if(gone())return{left:1};
    cap('');await sayIt(b);if(gone())return{left:1};said.push(b);
    while(st.food.some(z=>has.includes(z))){dish();bite();st.food=st.food.filter(z=>z!==q);set();const l=st.food.filter(z=>has.includes(z));if(l.length){q=await tap(`${SAY[b].n} covers this too.`,l);if(gone())return{left:1}}}}
   for(const t of o.talk||[]){await okay(t[0],t[1]||'',t[2]);if(gone())return{left:1}}
   const end=[...said.includes('mezonot')?['hamichyah']:[],...said.some(b=>b!=='mezonot')?['nefashot']:[]];
   cap('');for(const a of end){await sayIt(a);if(gone())return{left:1}}}
  A.good(3);return{done:1}})()}
document.head.insertAdjacentHTML('beforeend','<style>#panel:has(.mlh) .pour{width:min(290px,27vh)}.mlh{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mlh button{background:var(--panel2);border-radius:16px;padding:6px 6px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;font-weight:600}.mawt{animation:mawt .6s infinite alternate ease-in-out}@keyframes mawt{from{opacity:.95}to{opacity:.55}}.mlh img{height:min(74px,10vh)}</style>');
