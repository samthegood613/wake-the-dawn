/* selling my desk. Sam's book, 6.16: no hidden fault and no false impression. Peninei Halacha, Geneivat Da'at 3:3, from Choshen Mishpat 228:6. From ChatGPT's design */
BOOKS.find(b=>b.id==='sa').l.push({id:'desk',t:'Honest buying and selling',src:'Choshen Mishpat 228:6',p:[
 {he:'אסור לרמות בני אדם במקח וממכר או לגנוב דעתם',en:'It is forbidden to cheat people when we buy and sell, or to mislead them.'},
 {h:'When something has a fault',t:['I tell the buyer about it before they decide.','Even if the price is fair, I don’t hide the fault. That would give a false impression, which is called geneivat da’at.']},
 {h:'More than words',t:['I can mislead someone by what I do, and not only by what I say.','If the buyer doesn’t know the usual price, I don’t ask for one that’s far from it.']}]});
OPENS.desk={w:'Someone wants to buy my old desk, and the bottom drawer sticks. I’d like to know what I have to tell her.',go:'Answer the message',f:()=>phone('desk'),if:()=>late().includes('desk')&&!closed('desk')};
LATE[2].push('desk');
ASKS.desk={n:'Thandi',av:['T','#7a6a2f','desk'],m:'Hello! I saw your desk for sale. Is it in good condition? I’m in Muizenberg, and I can collect it this afternoon.',
 s:[{say:1,th:'The bottom drawer sticks, and in my photo it’s shut. What shall I say?',o:[['Yes, it’s in perfect condition',0,'I had to lift the bottom drawer again this morning. “Perfect” gives her the wrong impression.'],['Yes, and I’ve taken R100 off',0,'I know why I’ve dropped the price. She still doesn’t know about the drawer.'],['Yes, but the bottom drawer sticks. I have to lift it to open it.','Thank you for telling me before I drove over! It’s for my daughter, and she needs drawers that open easily. I’ll leave it, thank you.']]}],
 get end(){return'She didn’t buy it, and that’s all right. She knows what she’d have been getting. I’ve added the drawer to my advert.'}};/* no pin yet: there's no real choice here until a wrong answer can stand. pinNow('honest') in badges.js */
TAKES.desk=2;STEPN.desk='telling a buyer about the sticking drawer';
