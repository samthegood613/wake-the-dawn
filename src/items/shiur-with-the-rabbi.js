/* ===== A SHIUR WITH THE RABBI: how a verse reaches my kettle =====
   From Sam's book 2.5, "From Sinai to your Rabbi". The urn is Peninei Halacha, Shabbat 10:17. Shemot 20:10 and Devarim 17:11.
   The table starts empty. I find which book comes next, and each one adds a line to the answer. The picture is cut by tools/prep40.py */
BOOKS.find(b=>b.id==='chumash').l.push({id:'road',t:'From a verse to my kettle',src:'Shemot 20:10',p:[
 {he:'לֹא תַעֲשֶׂה כָל מְלָאכָה',en:'You shall not do any melachah.'},
 {h:'How it reaches me',t:[],q:[['The Torah','the command'],['The Mishnah and Gemara','what melachah is'],['The Rambam','the rules, set out in order'],['The Shulchan Aruch','what we do'],['The Mishnah Berurah','each rule explained'],['Peninei Halacha','my own time']]},
 {h:'My own Rabbi',he:'עַל פִּי הַתּוֹרָה אֲשֶׁר יוֹרוּךָ',en:'According to the teaching they teach you. (Devarim 17:11)',t:['The same question can have different answers in different communities.','My Rabbi gives the ruling for me.']}]});
DV.road={q:'How does a verse in the Torah reach my kettle?',me:'I wanted to know about my kettle on Shabbat, and the Rabbi took out six books.',say:'The Torah says, “You shall not do any melachah.” The Mishnah and the Gemara explain what that means, and each book after them carries it a little further, up to my own Rabbi.',take:['When I see a rule, I’d like to ask where it comes from.','I’d like to learn a few lines of one of those books.'],noa:'So somebody was thinking about hot water all that time ago?'};
/* name, when, what it adds, and where its book lies on the table */
const ROAD6=[['The Torah','','',4,894],
 ['The Mishnah and Gemara','from more than 1,500 years ago','“The Mishnah lists 39 kinds of melachah, and cooking is one of them.”',134,876],
 ['The Rambam','from about 850 years ago','“The Rambam gathers it all and sets it out in order: what counts as cooking, and what doesn’t.”',284,866],
 ['The Shulchan Aruch','from 1565','“The Shulchan Aruch tells us what to do. The Rema adds what Ashkenazim do.”',446,856],
 ['The Mishnah Berurah','from about 120 years ago','“The Mishnah Berurah goes through it line by line, and explains.”',612,843],
 ['Peninei Halacha','from our own time','“And this one was written in our own time. It talks about electric urns.”',798,824]];
/* how a 900 by 1350 scene lies on this screen: its scale, where its top is, how much of its width shows, and how far down the Rabbi sits so that the words never cover him */
const fit6=()=>{const room=vh-(bigScreen()?210:165),s=vw>vh?room/1350:Math.max(room/1350,vw/900),top=Math.min(0,room-1350*s);return{s,top,V:Math.min(900,vw/s),d:Math.max(130,((bigScreen()?222:180)-top)/s-261)}};
/* the same table with four others round it. The Rabbi sits in the chair at its head, behind the edge of the table */
const study6=d=>easel(900,1350,450,`<defs><clipPath id="hd6"><path d="M200 0H700V527H200Z"/></clipPath></defs><g transform="translate(0 ${d})"><g transform="scale(1 -1)">${pic('study',0,-2,900,1350)}</g>${pic('study',0,0,900,1350)}<g clip-path="url(#hd6)">${pic('rb_sit',341,182,233,640)}</g></g>`);
function shiurAt(who,tale){run++;S=fresh(who,2);S.yr='shiur';S.tale=tale;S.pose='up';S.t=1185;F().dressed=1;busy=false;tx=null;clearHint();$('#title').classList.remove('on');$('#lids').className='open';shiur6()}
function shiur6(){const my=++run,gone=()=>my!==run;(async()=>{let q;const k=900/1024,d6=fit6().d,
 land=i=>{const[,,,x,y]=ROAD6[i],[w,h]=META['bk6_'+i];$('#shul #bks').insertAdjacentHTML('beforeend',`<g class="lnd">${pic('bk6_'+i,450+(x*k-450)*.84,y*k-(d6>250?60:0),w*k*.84,h*k*.84)}</g>`);A.cloth();A.tone(140,.12,.12)};
 view6();function view6(){easel(900,1350,450,`<g transform="translate(0 ${d6})"><g transform="scale(1 -1)">${pic('rabbi6',0,-2,900,1350)}</g>${pic('rabbi6',0,0,900,1350)}<g id="bks"></g></g>`)}
 study6(d6);await okay('The Rabbi: “Come and sit. There’s tea. What’s your question?”','A few others are already sitting round the table.','May I boil my kettle on Shabbat?');if(gone())return;
 view6();land(0);await okay('“Good. We start here. ‘You shall not do any melachah.’”','Shemot 20:10.','It doesn’t mention a kettle');if(gone())return;
 for(let i=1;i<6;i++){const later=ROAD6.slice(i+1).map((_,j)=>i+1+j),opt=shuffle([i,...shuffle(later).slice(0,2)]);let c=i===1?'“It doesn’t. So which book do we open next?”':'“And after that?”';
  if(opt.length>1)for(;;){q=await pickOne(c,'',opt.map(n=>[n,ROAD6[n][0]]));if(gone())return;if(+q===i)break;A.no();c=`“That one is ${ROAD6[q][1]}. There’s an older one here.”`}
  land(i);if(i===1){await okay(ROAD6[1][2],'From more than 1,500 years ago','When is water cooked?');if(gone())return;await okay('“The Gemara asks that too. When it’s so hot that you pull your hand away.”','Shabbat 40b','What comes next?');if(gone())return;continue}
  await okay(ROAD6[i][2],ROAD6[i][0]+', '+ROAD6[i][1],i<5?'What comes next?':'So what about my kettle?');if(gone())return}
 await until('shiur','“You tell me. May you boil it on Shabbat?”','',shuffle([['urn','No, I boil the water before Shabbat'],['no','Yes, the Torah doesn’t mention kettles'],['ask','Yes, if I don’t cook anything in it']]),'urn',{no:'“It says ‘melachah’, and the Mishnah and Gemara tell us what that is. Boiling water is cooking.”',ask:'“The water itself is what gets cooked.”'});if(gone())return;A.good(4);
 await okay('“Boil it before Shabbat, and an electric urn can keep it hot.”','Peninei Halacha, Shabbat 10:17','I can still have tea');if(gone())return;
 q=await pickOne('“Now ask me something.”','',[['dis','What if two books disagree?'],['me','Which one do I follow?']]);if(gone())return;
 await okay(q==='dis'?'“They do! The same question can have different answers in different communities. Your Rabbi gives the ruling for you.”':'“The Torah says, ‘According to the teaching they teach you, and the ruling they tell you, you shall act.’ So ask your Rabbi.”',q==='dis'?'':'Devarim 17:11','Thank you');if(gone())return;
 if(!knows('road'))LS.set('learnt_'+S.who,[...learnt(),'road']);
 yearEnd('The Rabbi’s shiur',['I asked about my kettle, and we went through six books to find the answer.','I boil my water before Shabbat, and an urn can keep it hot.','The page is on my bookshelf now, in the Chumash.'],'Sit down again',()=>shiurAt(S.who))})()}
