/* ===== MUSSAF ON ROSH HASHANAH: three things we say about Hashem =====
   Sam's book 5.15, and Peninei Halacha, Yamim Nora'im 3:6, 3:10 and 4:4. The pesukim are the ones in the Ashkenaz machzor (Metsudah, on Sefaria).
   I look through the machzor before Mussaf begins, because the three parts themselves are always said in order (3:10).
   A pasuk is [its part, Hebrew, how it sounds, the word to look for, how that sounds, English, where it's from] */
const MUS={at:[['mel','מלך','Malchuyot','Hashem is King'],['zik','זכר','Zichronot','Hashem remembers'],['sho','שופר','Shofarot','The shofar']],
 c:{yim:['mel','ה׳ יִמְלֹךְ לְעֹלָם וָעֶד','Hashem yimloch le’olam va’ed','יִמְלֹךְ','yimloch','Hashem will be King for ever and ever.','Shemot 15:18'],
  kav:['mel','מִי הוּא זֶה מֶלֶךְ הַכָּבוֹד','Mi hu zeh Melech hakavod','מֶלֶךְ','Melech','Who is this King of glory?','Tehillim 24:10'],
  noa:['zik','וַיִּזְכֹּר אֱלֹקִים אֶת נֹחַ','Vayizkor Elokim et Noach','וַיִּזְכֹּר','Vayizkor','Hashem remembered Noach.','Bereishit 8:1'],
  ne:['zik','זָכַרְתִּי לָךְ חֶסֶד נְעוּרַיִךְ','Zacharti lach chesed ne’urayich','זָכַרְתִּי','Zacharti','I remember the kindness of your youth.','Yirmiyahu 2:2'],
  cho:['sho','תִּקְעוּ בַחֹדֶשׁ שׁוֹפָר','Tik’u vachodesh shofar','שׁוֹפָר','shofar','Blow the shofar at the new month.','Tehillim 81:4'],
  gad:['sho','יִתָּקַע בְּשׁוֹפָר גָּדוֹל','Yitaka beshofar gadol','בְּשׁוֹפָר','beshofar','A great shofar will be blown.','Yeshayahu 27:13']}};
const roshMussaf=async gone=>{let q;
 await okay('Mussaf is next, and it’s the longest Amidah of the year. It has three parts that we say only today.','While I wait, I look through my machzor.','Open my machzor');if(gone())return;
 const{s:sc,top,V}=fit6(),o=Math.max(0,((bigScreen()?222:172)-top)/sc-400),g=10,w=(V-24-g*2)/3,W=Math.min(V-40,620),X=i=>(900-V)/2+12+(w+g)*i,
  he=(t,x,y,f,c,b=600)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="rtl" font-size="${f}" font-weight="${b}" fill="${c}" font-family="'Frank Ruhl Libre',serif">${t}</text>`,
  en=(t,x,y,f,c,b=400)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="${b}" fill="${c}">${t}</text>`,
  /* the machzor: a column for each part, the pesukim I've found, and the one I'm reading */
  book=(done,h)=>{const cols=MUS.at.map(([id,r,n,t],i)=>{const m=X(i)+w/2,mine=done.filter(c=>MUS.c[c][0]===id);
    return `<rect x="${X(i)}" y="${400+o}" width="${w}" height="420" rx="14" fill="#fbf1da" stroke="#6b4a24" stroke-width="4"/>${he(r,m,462+o,62,'#8a2f3c',700)}${en(n,m,506+o,Math.min(34,w/5.4),'#2b2118',700)}${en(t,m,540+o,Math.min(27,w/8.2),'#5a4630')}`
     +mine.map((c,j)=>`<g class="lnd"><rect x="${X(i)+10}" y="${564+j*122+o}" width="${w-20}" height="108" rx="10" fill="#fff" opacity=".7"/>${he(MUS.c[c][3],m,634+j*122+o,Math.min(52,w/3.8),'#2c4a7c')}</g>`).join('')}).join(''),
   hold=h?`<g id="hold" class="hold" role="img" aria-label="${MUS.c[h][2]}"><rect x="${455-W/2}" y="${868+o}" width="${W}" height="176" rx="12" fill="#1c0d05" opacity=".4"/><rect x="${450-W/2}" y="${860+o}" width="${W}" height="176" rx="12" fill="#fffaf0" stroke="#6b4a24" stroke-width="4"/>${he(MUS.c[h][1],450,938+o,Math.min(56,W/10.5),'#2b2118')}${en(MUS.c[h][2],450,1000+o,Math.min(34,W/16),'#5a4630')}</g>`:'';
   easel(900,1350,450,`<image href="${IMG.shul3}" x="-1100" y="-3560" width="3300" height="4950"/><rect x="-2000" y="-300" width="4900" height="2700" fill="#2a1408" opacity=".45"/>`+cols+MUS.at.map(([id,,n],i)=>TP(id,X(i),400+o,w,420,n)).join('')+hold);
   $$('#shul .tp').forEach(e=>e.classList.add('quiet'));if(h)carryIt()};
 const done=[];let s='Each part has its own word. I find it in the pasuk.';
 for(const c of[...shuffle(['yim','noa','cho']),...shuffle(['kav','ne','gad'])]){const m=MUS.c[c];
  for(;;){book(done,c);q=await pickOne('Which part is this pasuk from?',s,[]);if(gone())return;if(q===m[0])break;A.no();helped('rosh');s=`I look again. The word is ${m[4]}.`}
  done.push(c);A.cloth();s=`“${m[5]}” ${m[6]}`}
 book(done);$$('#shul .tp').forEach(e=>e.remove());A.good(3);await okay('Three words, three parts. Now I’ll know where we are.',s,'Go on');if(gone())return;
 await until('rosh','Malchuyot ends with a pasuk that doesn’t have the word “King” in it: Shema Yisrael. Why is it here?','',shuffle([['acc','Saying it accepts Hashem as King'],['kno','Everybody knows it']]),'acc',{kno:'We do all know it. But it’s here because of what it does: when I say it, I accept Hashem as my King.'});if(gone())return;
 $('#fade').style.opacity=1;await wait(600);if(gone())return;S.t=715;$('#clk').textContent=clock();shulView();$('#shul svg').insertAdjacentHTML('beforeend','<g id="hush"/>');standUp();$('#fade').style.opacity=0;
 await okay('We’ve each said Mussaf quietly. Now the chazan says it aloud, and the shofar is blown after each part.','Malchuyot. Hashem is King over all the earth.','Listen');if(gone())return;
 for(const k of['tek','both','tek'])if(!await blow(k,gone,1))return;
 q=await pickOne('Zichronot. Hashem remembers everything that everyone has done.','What would I like Him to remember from my year?',[['kind','Something kind that nobody saw'],['try','Something hard that I kept trying'],['own','That’s between me and Hashem']]);if(gone())return;
 cap('I think of it, and I listen.','');for(const k of['tek','shev','tek'])if(!await blow(k,gone))return;
 await okay('Shofarot. There was a shofar when the Torah was given at Sinai.','We ask for another: “Blow the great shofar for our freedom.”','Listen');if(gone())return;
 for(const k of['tek','ter','tek'])if(!await blow(k,gone))return;
 await okay('By the end of the morning, we’ve heard a hundred sounds.','','Shanah tovah')};
