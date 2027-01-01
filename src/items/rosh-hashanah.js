/* ===== ROSH HASHANAH: the night meal, and hearing the shofar =====
   From Sam's book 5.15, checked against Peninei Halacha, Yamim Nora'im 4:2 to 4:12. The brachot are from the Metsudah Machzor, Ashkenaz, and the
   Rambam (Laws of Teshuvah 3:4) is in Rabbi Touger's translation, both on Sefaria.
   The night meal is the shared meal (meal.js), with what Rosh Hashanah adds. Peninei Halacha, Festivals 2:2: the candles are lit before sunset, the
   bracha comes before lighting, and Shehecheyanu is best said at Kiddush. Yamim Nora'im 3:12: many dip the challah of Hamotzi in honey, and salt may
   simply stand on the table; an apple is dipped in honey. 3:13: Kiddush, washing and the challah come first, then the fruit, which has its own Ha'etz
   because it isn't part of the meal; I eat a little before the Yehi Ratzon, so that nothing comes between the bracha and the eating. 3:13 also puts
   dates before the apple when both are there: this table has only the apple. Kiddush is the Metsudah Machzor's, and the Yehi Ratzon is as in
   Kitzur Shulchan Arukh 129:9, both on Sefaria. Bentshing has Ya'aleh veYavo (Berakhot 4:7, as in meal.js).
   A teruah is at least nine short sounds, and may be more if they don't stop (4:11). The tekiah is at least as long as what it surrounds (4:12) */
YEAR.rosh={n:'Rosh Hashanah',s:'The night meal, and hearing the shofar',b:'Shulchan Aruch',src:'Orach Chaim 585 to 592',c:'#2c4a7c',p:[
 {h:'A day of shofar',t:['Rosh Hashanah is the start of the year, and the day of judgment. We crown Hashem as our King.','The Torah’s mitzvah for the day is to hear the shofar.']},
 {h:'Hearing it',qt:[['קודם שיתקע יברך לשמוע קול שופר','“Before he blows, he says the bracha ‘to hear the sound of the shofar’.”','Orach Chaim 585:2']],t:['The mitzvah is to hear. One person blows, and says the brachot, for everyone.','I hear each sound from beginning to end, and don’t talk.']},
 {h:'Three sounds',t:['Tekiah is one long, steady sound. Shevarim is three sighs. Teruah is a run of at least nine short sobs.','A tekiah always comes before and after.']}],go:rosh};
/* the sounds are a real shofar (audio/README.md). The bars follow the recording: [start, length] in seconds */
const SHO={tek:[[0,2.7]],tekl:[[0,4.9]],ged:[[0,9]],shev:[[0,.6],[.97,.6],[1.83,.65]],ter:Array.from({length:20},(_,i)=>[i*.112,.075])};
SHO.both=[...SHO.shev,...SHO.ter.map(([a,l])=>[a+2.65,l])];
const BLAST={tek:'Tekiah',tekl:'Tekiah',shev:'Shevarim',ter:'Teruah',both:'Shevarim and teruah',ged:'Tekiah gedolah'},endOf=p=>p.at(-1)[0]+p.at(-1)[1];
const barsOf=(p,T,live)=>`<div class="bars${live?' live':''}" aria-hidden="true">${p.map(([a,l])=>`<i style="left:${a/T*100}%;width:${l/T*100}%;--a:${a}s;--l:${l}s"></i>`).join('')}</div>`;
const sound1=k=>voice('shofar_'+k);
/* it is blown, and I listen. The bars fill as it sounds */
async function blow(k,gone,named){const p=SHO[k],T=endOf(p);
 $('#panel').innerHTML=`<div class="blast"><img src="${IMG.o_shofar}" alt=""><p role="status">${named?BLAST[k]:'I listen'}</p>${barsOf(p,T,1)}</div>`;document.body.className='pan sh';shulFit&&shulFit();$('#panel .blast').classList.add('on');sound1(k);await wait(T*1000+900);return!gone()}
/* the day before: I learn to tell the three sounds apart */
const threeSounds=()=>new Promise(f=>{const heard=new Set();cap('I’ll learn the three sounds first, so that I know what I’m hearing.','');
 panel(`<div class="tri">${['tek','shev','ter'].map(k=>{const p=SHO[k];return`<button data-s="${k}"><b>${BLAST[k]}</b>${barsOf(p,2.7)}<small>${{tek:'one long, steady sound',shev:'three sighs',ter:'a run of short sobs'}[k]}</small></button>`}).join('')}</div><button class="btn" data-n style="display:none">Lay the table</button><p class="soft crd">Shofar blown by Tom A. Fürstenberg, 2011. Edited. <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a></p>`,0);document.body.className='pan sh';
 let on1=0;on('[data-s]',async b=>{if(on1)return;on1=1;const k=b.dataset.s;b.classList.add('on');$$('i',b).forEach(e=>e.style.animation='none');void b.offsetWidth;$$('i',b).forEach(e=>e.style.animation='');b.querySelector('.bars').classList.add('live');sound1(k);await wait(3100);on1=0;if(!b.isConnected)return;b.classList.remove('on');b.querySelector('.bars').classList.remove('live');b.classList.add('hd');heard.add(k);if(heard.size===3)$('#panel [data-n]').style.display=''});
 on('[data-n]',()=>{A.tick();$('#panel').innerHTML='';f()})});
const SHB=[B1,K1,['לִשְׁמֹעַ קוֹל שׁוֹפָר','lishmo’a kol shofar','to hear the sound of the shofar.']],SHH=[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who kept us alive, looked after us, and brought us to this time.']];
const heardBracha=(h,ph)=>new Promise(f=>{cap(h,'');panel(`<div class="page" style="--c:#2c4a7c"><p class="he">${ph.map(q=>q[0]).join(' ')}</p><p class="tr">${ph.map(q=>q[2]).join(' ')}</p></div><div class="list" style="margin-top:10px"><button class="btn" data-n>Amen</button></div>`,0);document.body.className='pan sh';shulFit();on('[data-n]',()=>{A.good(2);$('#panel').innerHTML='';f()})});
/* everybody stands. In a painted shul they all sit, so the drawn crowd takes its place (crowd.js) */
const standUp=()=>{const e=$('#shul #lvl');if(e){e.outerHTML=shulUp(S.who,F().out||'',e.dataset.was);shulFit&&shulFit()}$$('#shul .bk').forEach(e=>e.setAttribute('class','bk'))};
function rosh(){const my=++run,gone=()=>my!==run;(async()=>{
 S.t=1020;S.L=S.Ls=.8;easel(1200,800,330,roomPic('living','')+'<g id="hush"/>');await threeSounds();if(gone())return;
 $('#fade').style.opacity=1;await wait(700);if(gone())return;await roshNight(gone);if(gone())return;
 cap('');$('#panel').innerHTML='';$('#fade').style.opacity=1;await wait(700);if(gone())return;S.t=620;$('#clk').textContent=clock();shulView(0,'hh');$('#shul svg').insertAdjacentHTML('beforeend','<g id="hush"/>');$('#fade').style.opacity=0;
 await okay('It’s the morning of Rosh Hashanah, and the shul is full. We’ve read from the Torah.','Now it’s time for the shofar.','Stand up');if(gone())return;standUp();A.cloth();
 await until('rosh','One person will blow for all of us, and say the brachot first. What do I do?','',shuffle([['say','Say the brachot with him'],['hear','Listen, and answer Amen'],['wait','Wait until I hear the shofar']]),'hear',{say:'He says them for all of us. I listen to every word, and answer Amen.',wait:'The brachot are for me too. I listen, and answer Amen.'});if(gone())return;
 await heardBracha('The first bracha, on the mitzvah.',SHB);if(gone())return;await heardBracha('The second, for reaching this day.',SHH);if(gone())return;
 await until('rosh','The man beside me leans over. “Shanah tovah! How’s your new job?”'.replace('The man',S.who==='w'?'The woman':'The man'),'',shuffle([['talk','Tell him about it'.replace('him',S.who==='w'?'her':'him')],['smile','Smile, and stay quiet']]),'smile',{talk:'We’ve said the brachot, so I don’t talk until all the shofar blowing is over, after Mussaf.'});if(gone())return;
 cap('He begins. I listen to each sound from beginning to end.','');
 for(const k of['tekl','both','tekl'])if(!await blow(k,gone,1))return;
 for(const m of['shev','ter']){cap('This time I listen for what’s in the middle.','');for(const k of['tek',m,'tek'])if(!await blow(k,gone))return;
  await until('rosh','What did I hear in the middle?','I think it, and don’t say it aloud.',shuffle([['shev','Shevarim, three sighs'],['ter','Teruah, a run of short sobs']]),m,{shev:'Those were short and quick, like sobbing. That’s teruah.',ter:'Those were longer, and only three, like sighing. That’s shevarim.'});if(gone())return}
 await okay('We hear each set three times. That makes thirty sounds, and there are more during Mussaf.','The last one is the longest of all.','Listen');if(gone())return;
 cap('Tekiah gedolah.','');if(!await blow('ged',gone,1))return;
 const q=await pickOne('What did it sound like?','',[['wake','It woke me up'],['cry','It sounded like crying'],['king','It sounded like a king arriving']]);if(gone())return;
 await okay({wake:'The Rambam heard that too. He says it’s as if the shofar is calling, “Wake up you sleepy ones from your sleep.”',cry:'The Sages heard that too. Shevarim is like sighing, and teruah is like sobbing.',king:'On Rosh Hashanah we crown Hashem as our King, and the shofar is part of that.'}[q],q==='wake'?'Laws of Teshuvah 3:4':'','Go on');if(gone())return;
 yearEnd('Shanah tovah',['I made Kiddush, and dipped challah and an apple in honey.','I stood and heard the shofar.','I listened to the brachot, answered Amen, and stayed quiet until the last sound.'],'Hear it again',rosh)})()}
/* ===== What the shared meal doesn't have yet. All of this should move into meal.js =====
   Kiddush before the meal, on the meal's own table: I tap the wine to fill the cup, and the cup to say it. The challot stay covered (Peninei Halacha, Shabbat 6:8).
   The Hebrew of the Yom Tov Kiddush is the Pesach Haggadah's Kadesh, with the name of each day from Siddur Ashkenaz (the Amidah of the three festivals),
   and Rosh Hashanah's is the Metsudah Machzor's, all on Sefaria */
const mThing=(id,n,label,x,y,w,x2='')=>{const h=w*META[n][1]/META[n][0];return`<g class="tp" data-g="${id}" tabindex="0" role="button" aria-label="${label}">${mShade(n,x,y,w,h)||`<ellipse cx="${x}" cy="${y-Math.min(h*.13,w*.2)}" rx="${w*.4}" ry="${Math.min(h*.12,w*.16)}" fill="#3a2010" opacity=".28"/>`}${pic(n,x-w/2,y-h,w,h)}${w<96?`<rect x="${x-48}" y="${y-h}" width="96" height="${h}" fill="transparent"/>`:''}${x2}</g>`},
 /* a thing of my own drawing that can be tapped: x is its middle and y its foot */
 mDrawn=(id,label,x,y,w,h,inner)=>`<g class="tp" data-g="${id}" tabindex="0" role="button" aria-label="${label}"><rect x="${x-Math.max(w,96)/2}" y="${y-h}" width="${Math.max(w,96)}" height="${h}" fill="transparent"/>${inner}</g>`,
 /* I choose by tapping the thing. Anything that isn't in ok gets its reason */
 mTap=async(gone,k,c,ok,why={},sub='')=>{let q;while(!ok.includes(q=await pickOne(c,sub,[]))){if(gone())return;A.no();helped(k);wrongCap();c=why[q]||why.x||c;sub=''}A.tick();return q};
const KIDA=['אֲשֶׁר בָּחַר בָּנוּ מִכָּל עָם וְרוֹמְמָנוּ מִכָּל לָשׁוֹן, וְקִדְּשָׁנוּ בְּמִצְוֹתָיו','asher bachar banu mikol am, veromemanu mikol lashon, vekideshanu bemitzvotav','who chose us from every people, raised us above every tongue, and made us holy with His mitzvot.'],
 KIDM=['מִקְרָא קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם','mikra kodesh, zecher litzi’at Mitzrayim','a holy gathering, to remember leaving Egypt.'],
 KIDB=['כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים','Ki vanu vacharta ve’otanu kidashta mikol ha’amim','You chose us and made us holy among all peoples,'],
 KIDF=['וַתִּתֶּן לָנוּ ה׳ אֱלֹהֵינוּ בְּאַהֲבָה מוֹעֲדִים לְשִׂמְחָה, חַגִּים וּזְמַנִּים לְשָׂשׂוֹן','Vatiten lanu, Hashem Eloheinu, be’ahavah mo’adim lesimchah, chagim uzmanim lesason','In love, Hashem our God, You gave us festivals for gladness, feasts and seasons for joy:'],
 KIDZ=[['וּמוֹעֲדֵי קָדְשֶׁךָ בְּשִׂמְחָה וּבְשָׂשׂוֹן הִנְחַלְתָּנוּ','umo’adei kodshecha besimchah uvesason hinchaltanu','and gave us Your holy festivals in gladness and joy.'],['בָּרוּךְ אַתָּה ה׳, מְקַדֵּשׁ יִשְׂרָאֵל וְהַזְּמַנִּים','Baruch atah Hashem, mekadesh Yisrael vehazmanim','Blessed are You, Hashem, who makes Israel and the festive seasons holy.']],
 /* the bracha on the day, in two pages, and what the day is called */
 KIDDAY={rosh:['Rosh Hashanah',[['וַתִּתֶּן לָנוּ ה׳ אֱלֹהֵינוּ בְּאַהֲבָה אֶת יוֹם הַזִּכָּרוֹן הַזֶּה','Vatiten lanu, Hashem Eloheinu, be’ahavah et Yom haZikaron hazeh','In love, Hashem our God, You gave us this Day of Remembrance,'],['יוֹם תְּרוּעָה, מִקְרָא קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם','yom teruah, mikra kodesh, zecher litzi’at Mitzrayim','a day of sounding the shofar, a holy gathering, to remember leaving Egypt.']],
   [KIDB,['וּדְבָרְךָ אֱמֶת וְקַיָּם לָעַד','udevarcha emet vekayam la’ad','and Your word is true and stands for ever.'],['בָּרוּךְ אַתָּה ה׳, מֶלֶךְ עַל כָּל הָאָרֶץ, מְקַדֵּשׁ יִשְׂרָאֵל וְיוֹם הַזִּכָּרוֹן','Baruch atah Hashem, melech al kol ha’aretz, mekadesh Yisrael veYom haZikaron','Blessed are You, Hashem, King over all the earth, who makes Israel and the Day of Remembrance holy.']]],
  sukkot:['Sukkot',[KIDF,['אֶת יוֹם חַג הַסֻּכּוֹת הַזֶּה, זְמַן שִׂמְחָתֵנוּ','et yom Chag haSukkot hazeh, zman simchatenu','this day of the festival of Sukkot, the time of our gladness,']],[KIDM,KIDB,...KIDZ]],
  shmini:['Shemini Atzeret',[KIDF,['אֶת יוֹם הַשְּׁמִינִי חַג הָעֲצֶרֶת הַזֶּה, זְמַן שִׂמְחָתֵנוּ','et yom haShemini Chag ha’Atzeret hazeh, zman simchatenu','this eighth day, the festival of Atzeret, the time of our gladness,']],[KIDM,KIDB,...KIDZ]]};
/* the words of Kiddush for one night: the wine, the day, and then each of tail, which is [[what the page is, its lines], ...] */
function kidWords(id,yt,tail){const D=KIDDAY[yt],pg=[['The bracha on the wine.',SAY.hagafen.ph],['The bracha on the day.',[B1,KIDA,...D[1]]],['',D[2]],...tail];
 SAY[id]={plain:1,n:'Kiddush for '+D[0],he:'קידוש',en:'Over a full cup',part:pg.map(q=>q[0]),ph:pg.flatMap(q=>q[1])};PAGES[id]=pg.map(q=>q[1].length)}
/* the table before the meal: the challot under their cover, the wine and the cup. o.back() draws what else stands there */
function kidTable(o,full){const T=MTAB[o.at||'home'],S5=T[1],z=T[3],[W,H]=META[T[0]];
 easel(W,H,450,pic(T[0],0,0,W,H)+(o.back?o.back():'')+mThing('bread','ml_cov','The challot',S5[0][0],S5[0][1],mWide(T[0],'ml_cov',...S5[0],235*z))+mThing('wine','sh_wine','The wine',S5[1][0],S5[1][1],mWide(T[0],'sh_wine',...S5[1],74*z))+mThing('cup',full?'hv_cup1':'sh_kcup','The Kiddush cup',S5[2][0],S5[2][1],mWide(T[0],full?'hv_cup1':'sh_kcup',...S5[2],118*z)));Z=[...T[2]];shulFit()}
/* o: at, as in meal(); id, the words from kidWords(); k, the step a mistake is counted under; c and sub, what is said first; why, reasons for other things
   on the table; ask(), a question of the chapter's own once the cup is full */
async function kiddushAt(o,gone){const why={bread:'The challot stay covered until after Kiddush.',...o.why||{}};
 kidTable(o,0);await mTap(gone,o.k,o.c||'Kiddush comes before the meal. I fill the cup.',['wine'],{cup:'The cup is empty. First the wine.',...why},o.sub||'');if(gone())return;
 A.water();kidTable(o,1);if(o.ask){await o.ask();if(gone())return;kidTable(o,1)}
 await mTap(gone,o.k,'I pick up the cup.',['cup'],{wine:'The cup is full.',...why});if(gone())return;
 cap('');await sayIt(o.id);if(gone())return;kidTable(o,0);A.good(3);await wait(rewinding()?0:900)}

/* ----- the night of Rosh Hashanah, at my own table ----- */
/* more stands on this table than at a weekday meal, so I see more of it: everything is between 150 and 750 across */
MTAB.rosh=['ml_home',[[486,1130],[245,1010],[655,1010],[655,1015],[186,1150]],[450,700,1000],1];
SAY.rhyehi={plain:1,n:'Yehi Ratzon',he:'יהי רצון',en:'With the apple in honey',ph:[['יְהִי רָצוֹן שֶׁתְּחַדֵּשׁ עָלֵינוּ שָׁנָה טוֹבָה וּמְתוּקָּה','Yehi ratzon shetechadesh aleinu shanah tovah umetukah','May it be Your will to renew for us a good and sweet year.']]};
/* stand-ins until they're painted: a dish of honey, and an apple cut into slices */
const honeyS=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#3a2417" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><ellipse cy="-6" rx="50" ry="11" fill="#3a2010" opacity=".28" stroke="none"/><path d="M-48 -50Q-46 -4 -22 -2H22Q46 -4 48 -50z" fill="#f3e9d2"/><ellipse cy="-50" rx="48" ry="13" fill="#e9a72c"/><ellipse cx="-12" cy="-52" rx="20" ry="5" fill="#f6c95a" stroke="none"/><path d="M14 -52L50 -92" stroke="#8a5a2c" stroke-width="8"/></g>`,
 slicesS=(x,y,n,dip)=>`<g transform="translate(${x} ${y})" stroke="#3a2417" stroke-width="2.5" stroke-linejoin="round"><ellipse cy="-4" rx="62" ry="12" fill="#3a2010" opacity=".28" stroke="none"/><ellipse cy="-12" rx="62" ry="17" fill="#e8dcc0"/>${[...Array(n)].map((_,i)=>`<g transform="translate(${(i-(n-1)/2)*36} ${-14-(i%2)*6}) rotate(${(i-(n-1)/2)*16})"><path d="M-25 0Q0 -58 25 0Q0 12 -25 0z" fill="#fbf3d6"/><path d="M-25 0Q0 -58 25 0" fill="none" stroke="#c8352b" stroke-width="7"/><path d="M0 -10v-9" stroke="#6b4320" stroke-width="2.5" stroke-linecap="round"/>${dip&&!i?'<path d="M-17 -10Q0 -40 17 -10Q0 2 -17 -10z" fill="#e9a72c" stroke="#b9791c" stroke-width="1.5"/>':''}</g>`).join('')}</g>`;
async function roshNight(gone){const S5=MTAB.rosh[1],[W,H]=META.ml_home,st={lit:0,night:0,br:'ml_cov',nat:1,hon:0,ap:0,dip:0,sl:3,food:[]};
 const extras=()=>(st.night?`<rect width="${W}" height="${H}" fill="#141a45" opacity=".2"/>`:'')+mThing('cand',st.lit?'sh_candles1':'sh_candles0','The candles',450,972,mWide('ml_home','sh_candles0',450,972))+mDrawn('honey','The honey',296,1150,110,100,honeyS(296,1150))+(st.ap?st.sl?mDrawn('apple','The apple',684,1150,124,96,slicesS(684,1150,st.sl,st.dip)):'':mThing('apple','ap0','The apple',684,1150,mWide('ml_home','ap0',684,1150))),
  ko={at:'rosh',id:'rhkid',k:'rosh',back:extras,why:{honey:'The honey is for the challah and the apple, after Kiddush.',apple:'The apple comes after the challah.',cand:'The candles are lit.'}},
  tbl=()=>{const[bx,by]=S5[0],drops=st.hon?[...Array(9)].map((_,i)=>`<circle cx="${bx-46+(i*29)%92}" cy="${by-70+(i*17)%30}" r="6" fill="#e9a72c" stroke="#b9791c" stroke-width="1.5"/>`).join(''):'',sw=mWide('ml_home','ml_salt',...S5[4]),sh=sw*META.ml_salt[1]/META.ml_salt[0];
   easel(W,H,450,pic('ml_home',0,0,W,H)+extras()+st.food.map((q,i)=>mThing(q,MFOOD[q][0],MFOOD[q][2],S5[i+1][0],S5[i+1][1],mWide('ml_home',MFOOD[q][0],...S5[i+1]))).join('')+mThing('bread',st.br,'The challot',bx,by,mWide('ml_home',st.br,bx,by),drops)+(st.nat?mThing('cup','o_natla','The washing cup',S5[3][0],S5[3][1],mWide('ml_home','o_natla',...S5[3])):'')+`<ellipse cx="${S5[4][0]}" cy="${S5[4][1]-8}" rx="28" ry="9" fill="#3a2010" opacity=".28"/>`+pic('ml_salt',S5[4][0]-sw/2,S5[4][1]-sh,sw,sh));Z=[...MTAB.rosh[2]];shulFit()},
  bite=()=>{for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8)};
 kidWords('rhkid','rosh',[['And Shehecheyanu, for reaching this day.',SHH]]);
 /* before sunset: the bracha, and then the candles */
 S.t=1085;kidTable(ko,0);$('#fade').style.opacity=0;
 await mTap(gone,'rosh','Rosh Hashanah begins at sunset. I say the bracha, and then I light the candles.',['cand'],{x:'The candles come first, before sunset.'},'Peninei Halacha, Festivals 2:2');if(gone())return;
 cap('');await sayIt('ytNer');if(gone())return;st.lit=1;A.noise(3000,.35,.06,0,.8);kidTable(ko,0);cap('');await wait(1300);if(gone())return;
 $('#fade').style.opacity=1;await wait(700);if(gone())return;S.t=1170;st.night=1;kidTable(ko,0);$('#fade').style.opacity=0;
 await kiddushAt(ko,gone);if(gone())return;
 /* washing and Hamotzi, as at every meal, and the challah goes into the honey */
 tbl();await mTap(gone,'rosh','There’s bread, so I wash first.',['cup'],{bread:'I wash my hands before Hamotzi.',x:'First I wash my hands.'});if(gone())return;
 await mealWash(1,'rosh');if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;st.nat=0;tbl();
 await mTap(gone,'rosh','I take the cover off, and hold both challot.',['bread'],{x:'First the bread.'});if(gone())return;st.br='ml_two';A.cloth();tbl();await wait(500);if(gone())return;cap('');await sayIt('hamotzi');if(gone())return;
 st.br='ml_cut';tbl();await mTap(gone,'rosh','On Rosh Hashanah many dip the challah in honey, for a good and sweet year.',['honey'],{x:'First the challah, with honey.'},'Peninei Halacha, Yamim Nora’im 3:12');if(gone())return;
 st.hon=1;tbl();await mTap(gone,'rosh','',['bread'],{x:'First I taste the challah.'});if(gone())return;bite();st.hon=0;tbl();
 /* the apple: its own bracha, a bite, and then the Yehi Ratzon */
 await mTap(gone,'rosh','The apple has its own bracha, because it isn’t part of the meal.',['apple'],{x:'Now the apple.'},'Peninei Halacha, Yamim Nora’im 3:13');if(gone())return;st.ap=1;tbl();
 await mTap(gone,'rosh','I dip a slice in the honey.',['honey'],{x:'First the honey.'});if(gone())return;st.dip=1;tbl();cap('');await sayIt('haetz');if(gone())return;
 await mTap(gone,'rosh','I eat a little before the Yehi Ratzon, so that nothing comes between the bracha and the eating.',['apple'],{x:'First a bite of the apple.'},'Peninei Halacha, Yamim Nora’im 3:13');if(gone())return;bite();st.sl=2;st.dip=0;tbl();
 cap('');await sayIt('rhyehi');if(gone())return;
 /* and the meal itself */
 st.food=['soup','chick'];tbl();let first=1;
 while(st.food.length){const q=await mTap(gone,'rosh',first?'Hamotzi covers the soup and the chicken, because they are the meal.':'',[...st.food,'bread','apple']);if(gone())return;first=0;
  if(q==='apple'){bite();st.sl--}else if(q==='bread')bite();else{A.tone(1250,.12,.04);A.tone(1600,.1,.03,.12);st.food=st.food.filter(z=>z!==q)}tbl()}
 await okay('Today I add Ya’aleh veYavo, for Rosh Hashanah.','','Bentsh');if(gone())return;cap('');await mealBentsh(['yaaleh'],{day:['yt'],yt:'rosh'});if(gone())return;A.good(3)}
