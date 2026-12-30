/* a work meeting. Sam's book, 6.16: gossip, and when I should speak up. Peninei Halacha, Likutim B 1:11 to 13. From ChatGPT's design and painting */
const workMessage=['Work · Megan','Morning! We’re having a short planning meeting this morning. Can you come?',[['I’ll be there','Thanks! We’ll have the coffee ready.'],['I’ll come after breakfast','Of course. See you a bit later.']]];
BOOKS.splice(BOOKS.findIndex(b=>b.id==='mb')+1,0,{id:'cc',n:'Chafetz Chaim',he:'חפץ חיים',c:'#8a5a2b',l:[
 {id:'work',t:'Speaking about other people',src:'Vayikra 19:16',p:[
  {he:'לֹא תֵלֵךְ רָכִיל בְּעַמֶּיךָ, לֹא תַעֲמֹד עַל דַּם רֵעֶךָ',en:'Do not go about carrying tales among your people. Do not stand by your neighbour’s blood.'},
  {h:'Lashon hara',t:['Lashon hara is saying something true that makes people think less of someone, without a good reason.','I don’t listen to it either, and believing it is worse.']},
  {h:'When I may speak',t:['I may speak to protect someone from harm. I say only what’s true and what I saw myself. I don’t exaggerate, and I don’t say more than they need.','Before I speak about someone who isn’t there, I ask what the words are for.']}]}]});
OPENS.work={w:'At work, people sometimes talk about someone who isn’t there. I’d like to know what I can say.',go:'Go to the meeting',f:()=>mission('work'),if:()=>F().davened&&going('work')};
async function atWork(gone){const g=t=>S.day===1?t:'';
 view('work',450,'');lookAt(450,800,1000);
 await okay('Megan, Sipho, Adam and Leila are already here. We’re planning the week.','','Sit down');if(gone())return;
 await until('work','Megan: “Did you hear why Lior wasn’t here yesterday? You won’t believe it!”','',shuffle([['ask','“What happened?”'],['quiet','“I won’t tell anyone. Go on.”'],['plan','“Shall we get back to the plan?”']]),'plan',{ask:'Lior isn’t here. I don’t need to know why, and listening isn’t allowed either.',quiet:'Even if I don’t repeat it, I’d still be listening to lashon hara.'});if(gone())return;
 await okay('Megan: “You’re right, sorry. Where were we?”','','Look at the next thing');if(gone())return;
 await okay('Adam: “The office needs painting. I’ve found a painter, and he wants the deposit today.”','I know this painter. Last year I paid him a deposit. He didn’t come, and I haven’t had my money back.','What do I do?');if(gone())return;
 await until('work','They’re about to pay the painter. What are my words for?','',shuffle([['help','To protect them. I’ll tell them'],['no','It’s lashon hara. I’ll say nothing']]),'help',{no:'They could lose their money. I may speak to protect someone from harm.'});if(gone())return;
 await until('work','How do I say it?','',shuffle([['fact','“I paid him a deposit last year. He didn’t come, and he hasn’t paid it back.”'],['all','“He cheats everybody!”'],['more','“He never came. And you should see his house!”']]),'fact',{all:'I only know what happened to me. I don’t exaggerate.',more:'His house has nothing to do with it. I say only what they need to know.'});if(gone())return;
 await okay('Leila: “Thank you for telling us. I’ll speak to him before we pay anything.”','','Finish the plan');if(gone())return;
 A.good(4);await okay('The plan is done. Lior and I will choose the paint tomorrow.','','Go home')}
