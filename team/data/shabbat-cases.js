/* 17 everyday Shabbat cases from the Melachah game. Sam checked and approved them there. Rulings from Peninei Halakha, Shabbat (chapter:section). */
const CASES=[
 {id:"c1",av:"dash",q:"At Friday night dinner you squeeze a lemon over your fried fish.",r:"Permitted. Juice squeezed straight onto food to flavour it counts as part of the food, even though the fish does not absorb it.",src:"12:8"},
 {id:"c2",av:"dash",q:"You want lemonade, so you squeeze lemons into an empty jug.",r:"Squeeze them onto the sugar instead, so the sugar absorbs the juice and it passes from food to food. (The Shulchan Aruch permits squeezing into an empty jug, since no one drinks pure lemon juice.)",src:"12:8"},
 {id:"c3",av:"tochen",q:"You mash an avocado with a fork to eat straight away.",r:"Permitted, because it is for immediate eating and a fork is not a tool made for grinding.",src:"12:2"},
 {id:"c4",av:"tochen",q:"On Friday night you dice the salad very finely for tomorrow's lunch.",r:"Not in advance. Right before the meal it is permitted, and even then it is better not to cut it especially finely.",src:"12:2"},
 {id:"c5",av:"tochen",q:"You scrape dried mud off your Shabbat shoes, and it crumbles as you do.",r:"If it will certainly crumble, do not scrape it off normally. When needed, remove it with a change, such as the back of the hand or rubbing one shoe against the other.",src:"12:1"},
 {id:"c6",av:"borer",q:"After lunch you sort the cutlery drawer: forks here, knives there.",r:"Forbidden. You may dry each piece as it comes to hand and put it in its place, and set the right cutlery by each plate shortly before a meal.",src:"11:16"},
 {id:"c7",av:"borer",q:"The children have mixed the pieces of two board games and want to play one of them now.",r:"They may take out the pieces of the game they are about to play, since that is how a game begins. Sorting them for later is forbidden.",src:"11:16"},
 {id:"c8",av:"kotev",q:"You fill in the crossword in the weekend paper.",r:"Forbidden. Games that involve writing are not played on Shabbat.",src:"24:7"},
 {id:"c9",av:"memachek",q:"You wash your hands with a bar of soap.",r:"The custom is to avoid bar soap, since using it smooths the bar's surface. Liquid soap is fine.",src:"14:6"},
 {id:"c10",av:"ofeh",q:"You make a cup of tea on Shabbat morning with a tea bag and water from the urn.",r:"Tea may cook very easily, so use a kli shlishi: pour from the urn into a cup, from that cup into a second, and only then add the tea bag.",src:"10:8"},
 {id:"c11",av:"melaben",q:"Ketchup drips onto your shirt, so you dab it with a wet napkin.",r:"Forbidden. Removing even a single stain is a Torah prohibition, whether with water, spit or any cleaning agent.",src:"13:3"},
 {id:"c12",av:"tzovea",q:"Red wine spills at Kiddush and you mop it up with a white cloth napkin.",r:"Permitted. You mean to clean the table, not to dye the cloth, and staining it is not real dyeing.",src:"13:5"},
 {id:"c13",av:"boneh",q:"It starts raining on the way home from shul, so you open your umbrella.",r:"The universal custom is to forbid it, because an open umbrella is like making a tent (ohel).",src:"15:5"},
 {id:"c14",av:"hotzaah",q:"You walk to a friend's house outside the eruv with your house key in your pocket.",r:"Forbidden. Without an eruv, a key may only go out as part of what you wear, such as the buckle of a belt.",src:"21:15"},
 {id:"c15",av:"gozez",q:"Sitting in shul, you bite your nails.",r:"Forbidden. With clippers it is a Torah prohibition; with your teeth it is rabbinic.",src:"14:1"},
 {id:"c16",av:"zorea",q:"The garden looks dry, so you water it after lunch.",r:"Forbidden. Watering helps plants grow, which is zorei'a. A sprinkler set on a timer before Shabbat is the usual solution.",src:"ch. 19"},
 {id:"c17",av:"kotzer",q:"You pick a lemon off the tree in the garden for your tea.",r:"Forbidden. Detaching anything from where it grows, like fruit from a tree, is kotzer.",src:"ch. 19"}
];
export {CASES};
