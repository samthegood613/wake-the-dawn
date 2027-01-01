/* tefillin. Sam's book, 6.4, and his rulings. Weekdays, in shul, before davening. A friend stands beside me, and the windings are not taught.
   The Hebrew is from the Ashkenazi siddur on Sefaria */
Object.assign(SAY,{
 tefyad:{n:'Lehaniach Tefillin',he:'להניח תפילין',en:'Before tightening the arm tefillin',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],[KID,KIDt,'who made us holy with His mitzvot and commanded us'],['לְהָנִיחַ תְּפִלִּין','lehaniach tefillin','to put on tefillin.']]},
 tefrosh:{n:'Al Mitzvat Tefillin',he:'על מצות תפילין',en:'For the head tefillin',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],[KID,KIDt,'who made us holy with His mitzvot and commanded us'],['עַל מִצְוַת תְּפִלִּין','al mitzvat tefillin','concerning the mitzvah of tefillin.'],['בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד','Baruch shem kevod malchuto le’olam va’ed','Blessed is the name of His glorious kingdom for ever and ever.']]},
 erast:{n:'The verses from Hoshea',he:'וארשתיך לי',en:'While winding the strap round the hand',ph:[['וְאֵרַשְׂתִּיךְ לִי לְעוֹלָם','ve’erastich li le’olam','I will betroth you to Me for ever.'],['וְאֵרַשְׂתִּיךְ לִי בְּצֶדֶק וּבְמִשְׁפָּט וּבְחֶסֶד וּבְרַחֲמִים','ve’erastich li betzedek uvemishpat, uvechesed uverachamim','I will betroth you to Me with righteousness and justice, with kindness and mercy.'],['וְאֵרַשְׂתִּיךְ לִי בֶּאֱמוּנָה וְיָדַעַתְּ אֶת ה׳','ve’erastich li be’emunah, veyada’at et Hashem','I will betroth you to Me with faithfulness, and you will know Hashem.']]}});
PAGES.tefrosh=[3,1];
/* Daniel, standing on the clear floor behind the last pew, as tall as the ruler says */
const inShul=(k,y)=>{const[w,H]=META[k],h=tallAt('shul3','m_stand',650,y,1)*(k==='t_carry'?1.05:1);view('shul3',512,`<ellipse cx="650" cy="${y-6}" rx="${h*.17}" ry="${h*.024}" fill="#2a1830" opacity=".35"/>`+pic(k,650-h*w/H/2,y-h,h*w/H,h));lookAt(650,y-h*.5,h*1.12)},
 near=k=>{view(k,300,'');lookAt(300,480,900)},guided=t=>S.day===1?t:'';
async function tefillin(gone){
 inShul('m_stand'+(F().out||''),1504);
 await okay('There’s time before we begin, so I put on my tefillin. A friend stands beside me to help.','We wear tefillin on weekdays, and I put them on standing up.','Open the tefillin bag');if(gone())return;
 await until('tef','Which do I put on first?',guided('The arm tefillin goes on first.'),shuffle([['arm','The arm tefillin'],['head','The head tefillin']]),'arm',{head:'The arm comes first, and then the head.'});if(gone())return;
 await until('tef','I’m right-handed. Which arm do I put it on?',guided('It goes on my weaker arm.'),[['left','My left arm'],['right','My right arm']],'left',{right:'My right arm is the stronger one. It goes on the weaker arm, so for me that’s the left.'});if(gone())return;
 await until('tef','Where does the box sit?',guided('It sits on the muscle of my upper arm, turned in towards my heart.'),shuffle([['heart','Turned towards my heart'],['out','Facing outwards']]),'heart',{out:'I turn it in a little, towards my heart.'});if(gone())return;
 await okay('The box is in place, and the strap is still loose. Now I say the bracha, and then I tighten it.','','Say the bracha');if(gone())return;await sayIt('tefyad');if(gone())return;A.cloth();
 near('t_arm');await okay('I tighten the strap, and my friend helps me wind it seven times round my forearm.','My Rabbi showed me which way.','Now the head');if(gone())return;
 await until('tef','Someone behind me says, “Morning, Daniel!” What do I do?',guided('I don’t speak between the two brachot.'),shuffle([['nod','Smile, and answer later'],['talk','Say good morning']]),'nod',{talk:'I don’t speak between the arm and the head. I can say good morning in a minute.'});if(gone())return;
 await until('tef','Where does the head tefillin go?',guided('The whole box sits above my hairline, in the middle.'),shuffle([['hair','Above my hairline'],['brow','On my forehead']]),'hair',{brow:'That’s too low. The whole box sits above the hairline, in line with the space between my eyes.'});if(gone())return;
 await sayIt('tefrosh');if(gone())return;A.cloth();
 near('t_head');await okay('The box is above my hairline, and the knot sits at the base of my skull.','','Finish my hand');if(gone())return;await sayIt('erast');if(gone())return;A.cloth();
 near('t_hand');await okay('I wind the strap round my hand, my middle finger and my ring finger.','','I’m ready to daven');if(gone())return;
 A.good(5);F().tef=1;did('tef');save()}
/* after hagbah, on a Monday */
async function carryTorah(gone){inShul('t_carry',1504);await okay('I’m asked to carry the Torah back to the ark. I hold it close, and everyone stands.','','Walk to the ark');if(gone())return;A.good(4)}
/* after davening, in the opposite order */
async function tefOff(gone){near('t_hand');
 await until('tef','Davening is over, and I take off my tefillin. What comes off first?',guided('I go in the opposite order, and I stay standing.'),shuffle([['hand','The windings on my hand'],['head','The head tefillin'],['arm','The arm tefillin']]),'hand',{head:'I start with the last thing I put on. That was my hand.',arm:'The arm went on first, so it comes off last.'});if(gone())return;A.cloth();
 near('t_head');await okay('Next, the head tefillin.','','Take it off');if(gone())return;A.cloth();
 near('t_arm');await okay('Last, the arm.','','Take it off');if(gone())return;A.cloth();F().tef=2;save()}
