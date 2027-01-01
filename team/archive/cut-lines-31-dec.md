# Text cut or changed in the review of 31 December 2026

Sam, 1 January 2027: "keep that text archived in case I want to bring them back".

How this file was made. A script made it, not a person. For each pull request below it ran `git diff -U0 <first parent> <merge> -- src/`
(and `--word-diff=porcelain` to count the changed runs), and for every changed stretch of code it pulled out the quoted strings on the old side,
stripped tags and code punctuation, and kept those longer than 15 characters that read as words.
A string is listed when it is no longer anywhere in `src/` at the merge. So a line that only moved to another file is not listed.
"now" is the most similar new string in the same stretch of code, when one is similar enough. It is a guess: check with `git show <merge>` before trusting it.
A `…` stands for a name or value that the code fills in. Some entries are code comments or picture descriptions (alt text), not lines a player reads.
They are left in, because a full list is more use here than a tidy one. To see a line in its place: `git show <first parent>:<file>` and search for it.

In all: 519 strings.
- Pull request #311 "Fewer words": 218 strings in 28 files.
- Pull request #309 (Friday, Shabbat day and the first cuts): 225 strings in 5 files.
- Pull request #299, joined to next by #304: 76 strings in 9 files.

## Pull request #311 "Fewer words"

Merge `ed0163d`, against its first parent `e214827`. Removed runs of words in the word diff: 184.

### src/game.js

- CUT: I make the bed. The room looks lovely.
- CUT: Clean hands, and a good morning to me.
- CUT: Beautiful flowers, left over from Shabbat.
  - now: Flowers, left over from Shabbat.
- CUT: That was refreshing.
- CUT: That was a good breakfast
  - now: I’ve finished breakfast
- CUT: It’s a quiet morning. I’ll drive to shul.
  - now: I’ll drive to shul.
- CUT: My neighbours are still asleep. I won’t knock this early.
- CUT: I’m home. Lunch with the team was good.
  - now: I’m home from lunch with the team.
- CUT: The case is beautiful, but it’s empty. What goes inside?
  - now: The case is empty. What goes inside?
- CUT: Noa: “They’re all up! Now it feels like home.”
  - now: Noa: “They’re all up!”
- CUT: “Good morning, Rachel. I’m glad you came.”
  - now: “Good morning, Rachel.”

### src/items/breakfasts.js

- CUT: That was a good apple
- CUT: That was good yoghurt
  - now: I’ve finished my yoghurt
- CUT: That was a good banana
- CUT: That was a good rusk
- CUT: That was good orange juice
  - now: I’ve finished my orange juice
- CUT: That was a good breakfast
  - now: I’ve finished breakfast

### src/items/chagim.js

- CUT: It would look lovely, but nobody in the street could see it.
  - now: Nobody in the street could see it there.
- CUT: One small light, in my window.
- CUT: I think of that little jug.
- CUT: Four doughnuts, still warm.
- CUT: a doughnut under the bedside table. I had wondered where it went
  - now: a doughnut under the bedside table
- CUT: It’s burning well.

### src/items/dvar-torah.js

- CUT: We talk until the tea is finished.
- CUT: Ezra: “Thank you for the tea. Next time, I’ll have one for you.”
  - now: Ezra: “Thank you for the tea.”
- CUT: Noa: “Thank you for coming. Next time, I’ll have one for you.”
  - now: Noa: “Thank you for coming.”

### src/items/elul.js

- CUT: The shofar, saying sorry and the sea
  - now: The shofar, asking forgiveness, Selichot and Tashlich
- CUT: Behind me it begins, and the door closes on the sound.
- CUT: The last sound goes all the way down the shul, and stops.
- CUT: By the time my bag is zipped, it’s over.
- CUT: Oh, my love. I did wonder what was wrong. Of course I forgive you.
  - now: Of course I forgive you.
- CUT: … looks at the ground for a long while. “I’m still not there.”
  - now: …: “I’m still not there.”
- CUT: …: “You came back.” A long breath. “All right. I forgive you.”
  - now: …: “You came back. All right. I forgive you.”
- CUT: … is quiet for a moment. “I don’t know what it was. Thank you for coming to me. I forgive you.”
  - now: …: “I don’t know what it was. Thank you for coming to me. I forgive you.”
- CUT: Thank you. I’ve been dreading this all week.
- CUT: It’s done. I find I’m lighter as well.
- CUT: The sky is just getting light.
- CUT: The street is dark and quiet.
- CUT: A window is lit across the road.
- CUT: I can see the light from the shul.
- CUT: The shul is full of people in coats, rubbing their eyes. I’m one of them.
- CUT: The shul is busy before the day begins.
- CUT: It’s still dark outside, and every light in the shul is on.
- CUT: The sea is loud, and the wind smells of salt.
- CUT: The stream is small and clear, and I can hear it over the stones.
- CUT: Others from shul are here already.
- CUT: I watch the water for a while. I don’t have to hurry.
- CUT: I watch the others, and the water moving.
- CUT: Thank you for waiting for me to mean it.

### src/items/haircut.js

- CUT: I can see my own face again.
- CUT: It feels lighter already.
- CUT: Send Noa a picture
- CUT: Noa: “Wow! Are you off to a film premiere?”
- CUT: Noa: “Who is this handsome man, and where is Daniel?”
- CUT: Out into the sunshine

### src/items/lost-property.js

- CUT: Oh, what a relief. I’ll come round this evening. Thank you so much.
  - now: I’ll come round this evening. Thank you.
- CUT: That’s so kind of you. Now I can go and see my family. Thank you.
  - now: Now I can go and see my family. Thank you.
- CUT: We’ll be there after supper. She’s so happy. Thank you.
  - now: We’ll be there after supper. Thank you.
- CUT: You should see her face! She’ll sleep tonight. Thank you.
  - now: Now I can go and see my family. Thank you.
- CUT: Great, I’ll come past at five. You’ve saved me. Thank you.
  - now: I’ll come past at five. Thank you.
- CUT: You’re a star. I’ve been locked out of my shed all week. Thank you.
  - now: I’ve been locked out of my shed all week. Thank you.
- CUT: I’ll fetch them this afternoon. I can finish my book at last. Thank you.
  - now: I’ll fetch them this afternoon. Thank you.
- CUT: How kind, my dear. I’ll put the kettle on. Thank you.
  - now: I’ll fetch them this afternoon. Thank you.
- CUT: Thank you, I’ll come by after work. I’m so grateful.
  - now: Thank you, I’ll come by after work.
- CUT: That’s really kind of you. I was so worried. Thank you.
  - now: I’ll come past at five. Thank you.

### src/items/my-own-shopping.js

- CUT: That was a good doughnut
  - now: I’ve finished my doughnut
- CUT: Those were good crackers
  - now: I’ve finished my crackers
- CUT: That was good cheese
  - now: I’ve finished my cheese
- CUT: Those were good sweets
  - now: I’ve finished my sweets
- CUT: That was good grape juice
  - now: I’ve finished my grape juice
- CUT: That was a good bagel

### src/items/omer.js

- CUT: We talk until the candles are nearly out.
- CUT: We all go quiet for a moment.
- CUT: We both go quiet for a moment.
- CUT: I’m home, and I can hardly keep my eyes open.
  - now: I’m home, and it’s late.
- CUT: Done. And now I can sleep.
- CUT: Neither of them lets go.
- CUT: Noa: “There were ten of us, and one candle. I’ll never forget that bear.”
  - now: Noa: “There were ten of us, and one candle.”
- CUT: Noa has made falafel, and most of it stayed round.
  - now: Noa has made falafel.
- CUT: The branch cracks, and everyone steps back.
- CUT: Now I can feel it on my face.
- CUT: Then the traffic starts again, all at once.
- CUT: “A boy from my class,” she says. “He used to copy my maths.”
  - now: “A boy from my class,” she says.
- CUT: Noa: “Day …! That’s nearly Shavuot. I’ll tell them to cook fast.”
  - now: Noa: “Day …! That’s nearly Shavuot.”

### src/items/pesach-the-week-before.js

- CUT: The sun climbs a little higher.

### src/items/purim-at-home.js

- CUT: My crown is a little crooked. I like it.

### src/items/purim.js

- CUT: My copy is old and soft. Inside the cover it says “The Katz family, Purim 1961.”
- CUT: Noa: “Happy Purim! Two crowns on one doorstep!”
  - now: Noa: “Happy Purim!”
- CUT: Noa: “Happy Purim! I’m Queen Esther. Can you tell?”
  - now: Noa: “Happy Purim!”
- CUT: That’s generous. Today I give to at least two people.
  - now: Today I give to at least two people.
- CUT: It’s soft, and it smells of lemon.
- CUT: Sweet and a little sour. Someone asks me to pass it on.
- CUT: Crisp and fresh. I take some more.
- CUT: Sweet carrots, still warm.
- CUT: I tear off another piece and pass the plate.

### src/items/rosh-chodesh.js

- CUT: Rosh Chodesh and the moon
  - now: The new month, and the blessing on the moon
- CUT: I open my siddur by the lamp and begin the Amidah. It’s been a long day.
  - now: I open my siddur and begin the Amidah.
- CUT: The gabbai calls out “Ya’aleh veYavo!” to remind us. My mind is still on work.
  - now: The gabbai calls out “Ya’aleh veYavo!” to remind us.
- CUT: Chodesh tov! Enjoy the quiet.
- CUT: It is! Cooking and baking are fine. Come hungry one of these days.
  - now: It is! Cooking and baking are fine.
- CUT: The afternoon has run away with me, and it’s still Rosh Chodesh. What about food?
  - now: It’s afternoon, and still Rosh Chodesh. What about food?
- CUT: I wash, say hamotzi and eat. The sun is still up.
  - now: I wash, say hamotzi and eat.
- CUT: I enjoy it slowly. With no bread there’s no bentching, and the day is honoured all the same.
  - now: With no bread there’s no bentching, and the day is honoured all the same.
- CUT: The sky is wide, and a fat cloud is sitting right where the moon should be.
- CUT: We wait in our nice clothes, looking up.
- CUT: A minute later the veil slides off, and there it is, bright.
- CUT: Round we go, laughing, under the moon.
- CUT: I sing from the side, and watch them go round under the moon.

### src/items/rosh-hashanah.js

- CUT: We’ve said the brachot, so I don’t talk until all the shofar blowing is over, after Mussaf. A smile says enough.
  - now: We’ve said the brachot, so I don’t talk until all the shofar blowing is over, after Mussaf.
- CUT: It’s quiet again. What did it feel like?
  - now: What did it sound like?

### src/items/seder.js

- CUT: Wonderful! I’ll tell my mother. She’ll be so happy.
  - now: Wonderful! I’ll tell my mother.
- CUT: Then we’ll learn together. I can’t wait!
  - now: Then we’ll learn together.
- CUT: Noa smiles at me. I’m glad I invited her.
- CUT: It smells wonderful, but I’ll have something else.
  - now: I’ll have something else.

### src/items/shiur-with-the-rabbi.js

- CUT: Shemot 20:10. Everyone round the table leans in.

### src/items/shul-bookcase.js

- CUT: A lion? I’m more of a sleepy cat in the mornings.

### src/items/simchat-torah.js

- CUT: It’s one of the middle days of Sukkot. The shul smells of willow and etrog.
  - now: It’s one of the middle days of Sukkot.
- CUT: Each of us asking the same thing, one behind the other.
- CUT: The woman beside me sings it too.
- CUT: I hear my own voice with theirs.
- CUT: A leaf comes off.
- CUT: More leaves, all over the floor.
- CUT: The sound goes all round the shul.
- CUT: That’s enough. The floor is green.
- CUT: …: “It feels odd, not saying it.” We eat, and stay out until it gets cold.
- CUT: The Rabbi puts a scroll into my arms. It’s heavier than I expected.
  - now: The Rabbi puts a scroll into my arms.
- CUT: I show him: upright, against the right shoulder. He holds on very tight.
  - now: I show him: upright, against the right shoulder.
- CUT: Five times round, and my arms are aching. Ari is still by the wall.
  - now: Five times round. Ari is still by the wall.
- CUT: Ari takes it as if it might break. Then he starts to dance.
- CUT: Seven hakafot. My shirt is stuck to my back and my voice has nearly gone.
- CUT: I hand it back to the Rabbi. I can still feel the weight of it.
  - now: I hand it back to the Rabbi.
- CUT: She’s heavier than she looks. She waves her flag over everyone’s heads.
  - now: She waves her flag over everyone’s heads.
- CUT: Seven hakafot. My hands are stinging and my voice has nearly gone.
- CUT: Tali has fallen asleep on her mom’s shoulder, still holding the flag.
- CUT: One of them peeps out and grins at me.
- CUT: He waves harder, and bumps the tallit. Somebody pulls him gently back under.
- CUT: His whole face lights up. He forgets to look at anything else.

### src/items/sukkot.js

- CUT: “Not that one, sweet as it is. An etrog has to be at least as big as an egg.”
  - now: “Not that one. An etrog has to be at least as big as an egg.”
- CUT: I leave it plain. Just the walls, and the green overhead.
  - now: I leave it plain.
- CUT: I like that you chose the open sky.
- CUT: I like that you saw nothing is over your head by that wall.
- CUT: I like that you didn’t let a washing line put you off.
- CUT: That’s it. More shade than sun, and room for the rain. It’s a kosher sukkah. You asked, and then you fixed it.
  - now: That’s it. More shade than sun, and room for the rain. It’s a kosher sukkah.
- CUT: …: “Then it can stay and look pretty.” We talk until the candles are low.
  - now: …: “Then it can stay and look pretty.”
- CUT: When I lean back, I can see stars between the branches.
- CUT: I give her set back. “Thank you,” I say. “That was lovely.”
  - now: I give her set back. “Thank you,” I say.

### src/items/tea-at-noas.js

- CUT: Noa: “I think of you when I come home.”
- CUT: It smells wonderful.
- CUT: Noa pours the rooibos, black. It smells like home.
  - now: Noa pours the rooibos, black.
- CUT: Her mezuzot are waiting for a morning.
  - now: Her mezuzot are still in their box.

### src/items/the-night-of-shavuot.js

- CUT: I think of someone who taught me.
- CUT: We talk until the tea is cold. … is waving from the door.
  - now: … is waving from the door.
- CUT: My head is clear again.
- CUT: Tonight I was awake before the dawn.

### src/items/the-wedding.js

- CUT: From the question to the dancing
  - now: From the proposal to the dancing
- CUT: She puts the ring on, and neither of us can stop smiling.
  - now: She puts the ring on.
- CUT: We both forget what we were going to say next.
- CUT: It’s hard, and it makes the wedding day feel close.
- CUT: We’ve both forgotten every other word.
- CUT: Everyone stops singing.
- CUT: Everything looks soft now, like early morning.
- CUT: Everyone goes quiet.
- CUT: The door closes. Two witnesses stand outside, and for the first time today it’s quiet.
  - now: The door closes. Two witnesses stand outside.
- CUT: …: “I’ve never been so hungry in my life.”
- CUT: We say it a few times, to hear how it sounds.
- CUT: Round and round! My veil flies out behind me.
  - now: Round and round!
- CUT: Round and round! I’m holding on to my kippah.
  - now: Round and round!
- CUT: Noa is dancing in front of me, and she hasn’t stopped smiling.
  - now: Noa is dancing in front of me.
- CUT: Ezra is dancing in front of me, and he hasn’t stopped smiling.
  - now: Ezra is dancing in front of me.
- CUT: He opens it, and for a moment he doesn’t say anything.
- CUT: It began at Ezra’s gate, under the stars.
  - now: It began at Ezra’s gate.

### src/items/tisha-bav.js

- CUT: I didn’t bring a cushion, so I sit on the bare floor. It’s hard.
  - now: I didn’t bring a cushion, so I sit on the bare floor.
- CUT: It’s too dim to follow easily. I wish I’d brought my torch.
  - now: It’s too dim to follow easily.
- CUT: It’s a fair question to take to sleep.

### src/items/tu-bishvat.js

- CUT: Trees, fruit and a spade
  - now: No Tachanun, fruit and planting a tree
- CUT: I start with …. It’s very good.
- CUT: Noa: “In my family, everyone says one thing they hope will grow this year.”
- CUT: What do I hope will grow?
- CUT: Then we’ll learn something together. Even ten minutes.
- CUT: Then we’ll all learn something together. Even ten minutes.
- CUT: Good. You can start by having another fig with me.
- CUT: Good. You can start by having another fig with us.
- CUT: Mine too. My boxes are still not unpacked.
- CUT: She wraps up what’s left on the plate.
  - now: Noa wraps up what’s left on the plate.
- CUT: The children cheer every spadeful.
- CUT: Two. The ground is hard.
- CUT: Five. A worm comes to look.
- CUT: A small girl pushes harder than I do.
- CUT: A girl finds a stick and ties the tree to it. “Now it can learn,” she says.
  - now: A girl finds a stick and ties the tree to it.
- CUT: Nobody can tell which of us planted it.
- CUT: I water the last corner and think about ….
- CUT: I brush the soil off my hands, and think about ….
- CUT: I hope … will grow.

### src/items/wander.js

- CUT: It’s good to be home.
- CUT: The shop smells of old books and candle wax.
- CUT: Candlesticks for Shabbat. These are heavy, and cold to hold.
  - now: Candlesticks for Shabbat.
- CUT: In our shul a man starts wearing one when he marries. One day.
- CUT: They’ll wait in the drawer until Kislev.
- CUT: She fills it with cloves. I can smell them through the paper.
  - now: She fills it with cloves, cinnamon and dried orange peel.
- CUT: She fills it with cinnamon bark. I can smell it through the paper.
  - now: She fills it with cinnamon bark.
- CUT: She fills it with cloves, cinnamon and dried orange peel. I can smell it through the paper.
  - now: She fills it with cloves, cinnamon and dried orange peel.

### src/items/work-lunch.js

- CUT: … This is a good choice. ${p.map(t
- CUT: “I keep kosher, and a cold drink is fine. I wanted to be here.” Leila: “I’m glad you came.”
  - now: “I keep kosher, and a cold drink is fine. I wanted to be here.”
- CUT: It was a good lunch. We talked and laughed, and I was glad to be there.

### src/items/yom-kippur.js

- CUT: thinks about it for a moment.
- CUT: I eat at my own table, and take my time over it.
  - now: I eat at my own table.
- CUT: It’s late afternoon, and we read the book of Yonah. Hashem sends him to a city that has gone wrong. What would I have done?
  - now: It’s late afternoon, and we read the book of Yonah. Hashem sends him to a city that has gone wrong. What does Yonah do?
- CUT: Gone straight away
  - now: He goes straight away
- CUT: Wanted to run away
  - now: He goes straight away
- CUT: So did Yonah. He got on a ship going the other way.
  - now: No. He got on a ship going the other way.
- CUT: Yonah didn’t. He got on a ship going the other way.
  - now: No. He got on a ship going the other way.
- CUT: Sit here a little longer
- CUT: From outside I hear the shul go quiet.

### src/items/yom-tov-kitchen.js

- CUT: Chag sameach! Enjoy your kitchen.
- CUT: Yom Tov. The room is quiet and gold.
- CUT: A lemon would be lovely in it.
  - now: I’d like a lemon in it.
- CUT: We eat it in the winter sun, and talk until the afternoon is nearly gone.
- CUT: The stew is on for Shabbat, and it smells of home.
  - now: The stew is on for Shabbat.

## Pull request #309 (Friday, Shabbat day and the first cuts)

Merge `e214827`, against its first parent `0839b2b`. Removed runs of words in the word diff: 273.

### src/game.js

- CUT: Daven again Back to the start
  - now: Daven again Look round the shul Back to the start

### src/items/out-and-about.js

- CUT: The coloured windows
- CUT: The morning sun comes through them and lands on the floor.
- CUT: The shul is quiet in the afternoon.
  - now: I sit in the back row, on the …’s side.
- CUT: Davening has finished, and the shul is quiet. I can look round for as long as I like.
- CUT: Tap something to look closely.
- CUT: shul when nobody is davening: come in, look round, go home
  - now: Nobody is davening now.
- CUT: The bookcase at the back
  - now: The bookcase behind me

### src/items/shabbat-day.js

- CUT: Shul, lunch, a long afternoon, and letting Shabbat go
  - now: Shul, Kiddush, lunch, the afternoon and Havdalah
- CUT: Wine, spices, fire, and the parting
- CUT: Between holy and ordinary.
- CUT: Shabbat morning. Nothing is ringing, and nothing needs me. Shul starts at nine.
- CUT: A proper breakfast
- CUT: I don’t sit down to a meal before davening. A glass of water is fine, and there’s kiddush after shul.
  - now: I don’t sit down to eat before davening. A glass of water is fine, and there’s Kiddush after shul.
- CUT: I may have a glass of water before davening. It’s a long morning.
  - now: I may drink water before davening.
- CUT: At the front door my hand finds … in my pocket, from before Shabbat.
  - now: In my pocket: …, from before Shabbat.
- CUT: Time to go, and there’s no eruv.
  - now: There’s no eruv.
- CUT: Last night something was still in my pocket, so I check before I open the door. What comes with me?
- CUT: Before I open the door. What comes with me?
  - now: What comes with me?
- CUT: My clothes, and my belt with its key. Wearing isn’t carrying.
  - now: Wearing isn’t carrying.
- CUT: And my tallit, round my shoulders. I wear it, I don’t carry it.
  - now: My belt with its key, and my tallit round my shoulders.
- CUT: A child’s soft toy is lying on the pavement. Returning it is a mitzvah.
  - now: A child’s soft toy. Returning it is a mitzvah.
- CUT: Shul on Shabbat morning is fuller and slower than on a weekday. Nobody is looking at a watch.
- CUT: In the Amidah, I reach the place where on a weekday I’d ask for things. Today I’d like to ask for a friend who’s ill.
  - now: In the Amidah, I reach the place where on a weekday I’d ask for things. A friend of mine is ill.
- CUT: The ark is opened, and the Torah is carried round. Everyone turns to follow it.
- CUT: Then it’s read aloud from the scroll, a whole portion every week.
  - now: The Torah is read from the scroll, a whole portion every week.
- CUT: People are called up to the Torah, one after another.
  - now: seven are called up (5:6): I set the number, and check it
- CUT: :'I count them.'} How many are called up on Shabbat morning? Another is called That’s all of them
  - now: How many are called up to the Torah on Shabbat morning? On a weekday it’s three. − 3 + That’s how many
- CUT: Seven have been called. That’s all of them.
- CUT: How many are called up on Shabbat morning?
  - now: How many are called up to the Torah on Shabbat morning? On a weekday it’s three. − 3 + That’s how many
- CUT: On a weekday it’s three. Today it’s seven.
- CUT: … so far. On a weekday three are called. On Shabbat it’s more than that.
- CUT: The Torah is back in the ark. A few people drift towards the door.
  - now: The Torah is back in the ark.
- CUT: Slip out with them
- CUT: Musaf. Then Adon Olam, sung by the children, very fast.
  - now: Adon Olam: the children come up to the front
- CUT: seven are called up: I count them as they come
  - now: seven are called up (5:6): I set the number, and check it
- CUT: There are tables in the hall: herring, crackers, cake, and a great many children. I’m hungry.
- CUT: Take a piece of cake
- CUT: Wait for Kiddush
- CUT: After davening I don’t eat or drink until I’ve heard Kiddush. It’s only a minute away.
  - now: After davening I don’t eat or drink until I’ve heard Kiddush.
- CUT: The Rabbi lifts a cup. “Savri!” The room goes quiet.
  - now: The Rabbi: “Savri!”
- CUT: Kiddush by day is short: a few verses, and the bracha on the wine.
  - now: Kiddush by day is a few verses, and the bracha on the wine.
- CUT: Kiddush counts where I eat. So now I take:
  - now: Kiddush counts where I eat.
- CUT: Only a sip of juice
- CUT: A good piece of cake
- CUT: It needs to be bread or cake, and at least the size of an olive.
  - now: Kiddush counts where I eat. First I need bread or cake, at least the size of an olive.
- CUT: The hall is loud and friendly. Who do I go over to?
- CUT: Someone standing alone by the door
- CUT: …, by the herring
- CUT: Her name is Leah. She moved here a month ago, and she doesn’t know anybody yet.
- CUT: His name is Ari. He moved here a month ago, and he doesn’t know anybody yet.
  - now: “Shabbat shalom. I’m …. I moved here a month ago.”
- CUT: Leah: “At home, I suppose.”
  - now: …: “At home, I suppose.”
- CUT: Ari: “At home, I suppose.”
  - now: …: “At home, I suppose.”
- CUT: …: “Really? I’d love to.”
  - now: …: “I’d love to.”
- CUT: …: “Shabbat shalom! Last night was lovely. Walk in the park later? About four.”
  - now: …: “Shabbat shalom! Walk in the park later? About four.”
- CUT: The Rabbi: “Shabbat shalom! I’m teaching for ten minutes, before everyone goes home to eat. Come and sit.”
  - now: The Rabbi: “Shabbat shalom! I’m teaching for ten minutes before everyone goes home to eat.”
- CUT: The Rabbi: “One question this week. What would you like to ask about Shabbat?”
  - now: The Rabbi: “What would you like to ask about Shabbat?”
- CUT: What kind of rest is it?
  - now: What do I rest from?
- CUT: “In the desert, bread fell from heaven every morning. On Friday a double portion fell, so that nobody had to gather on Shabbat. Two loaves, to remember it.”
  - now: “In the desert the manna fell every morning, and on Friday a double portion fell for Shabbat. So Hamotzi on Shabbat is said over two whole loaves.”
- CUT: “Not the rest of being tired. On the seventh day the world was finished, and nothing was missing from it. For one day, we live as if that’s true.”
- CUT: “We walk slowly on Shabbat. All week I’m going somewhere. Today I’ve already arrived.”
- CUT: who I talk to decides who is at my table for lunch
- CUT: ---- the Rabbi's shiur ----
  - now: Sit down for the Rabbi’s shiur
- CUT: … stands in my doorway and looks at the table, still laid from last night.
- CUT: “I haven’t heard Kiddush,” … says. “I came late.” So I make it again, for both of us.
  - now: So I make it again, for both of us.
- CUT: I pour the wine.
- CUT: I hold the button, and let go when the cup is full.
  - now: I hold the button, and let go when it’s full.
- CUT: Home. The table is still laid from last night, and the house is very quiet.
  - now: Two challot again. Last night I cut the lower one.
- CUT: I heard Kiddush in shul, and ate there. Now I wash for bread.
  - now: I heard Kiddush in shul, and ate there.
- CUT: Two challot again. Last night I cut the lower one. Today:
  - now: Two challot again. Last night I cut the lower one.
- CUT: We eat slowly. … tells me about the town … grew up in, and I find out we know the same song.
- CUT: I eat slowly, with a book propped against the challah board. Nobody is waiting for me anywhere.
- CUT: Next week I could ask someone.
- CUT: The whole afternoon is in front of me, with nothing in it.
  - now: Sleep on Shabbat afternoon is part of enjoying the day.
- CUT: Walk to the park
- CUT: I lie down in my clothes, with the window open. I can hear children somewhere.
- CUT: Sleeping on Shabbat afternoon is part of the joy of the day.
  - now: Sleep on Shabbat afternoon is part of enjoying the day.
- CUT: I wake up and I don’t know what time it is. It doesn’t matter.
- CUT: It’s a ten-minute walk to the park. I’m used to doing it in six.
- CUT: It’s a ten-minute walk to …. I’m used to doing it in six.
- CUT: At the door I nearly pick up my bag, and leave it. Nothing in my hands.
- CUT: At the door I nearly pick up a cake for …, and leave it. Nothing in my hands.
- CUT: On Shabbat I walk at an easy pace. I’m not on my way to the next thing.
  - now: On Shabbat I walk at an easy pace. I don’t run or take big strides, so that my walking isn’t like a weekday’s. Peninei Halacha, Shabbat 22:7
- CUT: … is on the bench by the pond, with … neighbour’s old dog.
- CUT: “You came! This is Pretzel. … likes being scratched behind the ears.”
- CUT: Scratch Pretzel’s ears
- CUT: Pretzel leans against my leg and sighs.
- CUT: … and I talk until the shadows are long.
- CUT: Nobody I know is here today. I sit on the bench by the pond and watch the ducks.
- CUT: An hour goes by, and I haven’t looked at anything with a screen.
- CUT: … opens the door in socks. “I was hoping somebody would come.”
- CUT: We sit on the stoep. … tells me about … gran, and I tell … about mine.
- CUT: ---- the afternoon is mine ----
  - now: ---- the afternoon: the bed, or out on foot ----
- CUT: I go back to shul for Mincha. The sun is low in the windows.
- CUT: Challah, herring and salad at long tables. The light outside is going.
- CUT: Somebody starts a slow song, and the whole table joins in. I don’t know the words yet. I hum.
- CUT: Stay until the stars
- CUT: Noa walked back with me. “I’m not ready for it to be over,” she says.
- CUT: Lay the table for two
- CUT: We eat at the window, and sing the one slow song we both know.
- CUT: I eat at the window, and sing the one slow song I know, quietly.
- CUT: The light outside is going.
- CUT: I watch the sky. I tap each star as it comes out.
- CUT: I wait for the next one.
- CUT: Three small stars.
- CUT: It’s dark in here. The light switch is by the door.
  - now: The light switch is by the door.
- CUT: ---- three small stars ----
  - now: ---- three small stars: each comes out in its own place, and stays once I've seen it ----
- CUT: I open the drawer for the Havdalah candle. There’s a stub left, no longer than my thumb, and its wicks are burnt away.
- CUT: What can I use tonight?
  - now: What comes next?
- CUT: The flame for Havdalah has to be more than a single wick.
  - now: The candle is lit before I begin.
- CUT: Two matches, held together
- CUT: One wick is one small flame. Havdalah wants a torch, with at least two wicks. Two matches held together will do.
  - now: One wick is one small flame. Havdalah wants a torch, with at least two wicks. The plaited candle has them.
- CUT: The bracha is on fire. Two matches held together will do.
- CUT: The spices. Whatever I choose, the bracha is the same.
  - now: Whatever I choose, the bracha is the same.
- CUT: What shall I smell tonight?
  - now: What comes next?
- CUT: A stick of cinnamon
  - now: A cinnamon stick
- CUT: Mint from the windowsill
  - now: First the cup is filled.
- CUT: Four brachot, in their order.
  - now: My Havdalah things are in the drawer.
- CUT: The parting comes last.
  - now: What comes next?
- CUT: I tap them in order.
  - now: My Havdalah things are in the drawer.
- CUT: I pour the wine for Havdalah.
  - now: The cup for Havdalah.
- CUT: I hold the button. How full?
  - now: I hold the button.
- CUT: Noa: “You make it. I’ll hold the matches.”
- CUT: During the bracha on the flame, I use its light. How?
  - now: Whatever I choose, the bracha is the same.
- CUT: Hold my fingers up to it
- CUT: It’s simpler than that. I curl my fingers, and see the light on my nails and the shadow in my palm.
  - now: I curl my fingers towards the flame, and see its light on my nails. I use the light, so that the bracha isn’t for nothing.
- CUT: I use the light, so that the bracha isn’t for nothing. I curl my fingers, and see the light on my nails.
  - now: I curl my fingers towards the flame, and see its light on my nails. I use the light, so that the bracha isn’t for nothing.
- CUT: I drink the wine. The room smells of … and a struck match.
- CUT: Noa: “Shavua tov.” A good week.
  - now: “Shavua tov.” A good week.
- CUT: “Shavua tov,” I say to the empty room. A good week.
  - now: “Shavua tov.” A good week.
- CUT: the order: wine, spices, fire, the parting
- CUT: Cantor Ivor Joffe sings the Havdalah brachot while I say them. Sam asked for his music here
- CUT: Shabbat has gone. What now?
  - now: Shabbat has gone.
- CUT: Melaveh Malkah. The last of the challah, and tea. Bread is best, and fruit would do.
  - now: Melaveh Malkah. Bread is best, and fruit would do.
- CUT: I eat it slowly. It still tastes of Shabbat.
- CUT: I take my phone out of the drawer and switch it on. It buzzes for a long time, and there’s a message from my mum.
- CUT: Imma: “Shavua tov, my darling. How was it?”
- CUT: “It was a whole day.”
- CUT: I open my list for the week, and add one line.
  - now: On my list for the week: “A new Havdalah candle. The Judaica shop.”
- CUT: It’s Sunday. The toy rabbit is still where I left it.
- CUT: Shabbat is over, so I can take it to shul.
  - now: Sunday. Shabbat is over, so I can take the toy to shul.
- CUT: Sunday morning. The Judaica shop is open.
  - now: The Judaica shop is open.
- CUT: I came for a Havdalah candle, and I can look at everything else while I’m here.

### src/items/shabbat-friday.js

- CUT: My phone, by the bed
  - now: My phone, on the bed
- CUT: the front door, with the shelf beside it
- CUT: the Shabbat belt: a lace threaded through the key and tied with a bow, so the key is its buckle (Shabbat 21:15
- CUT: my key has to come with me: I choose how, and then I thread it on. The picture needs a
- CUT: My Shabbat belt is a long lace. I thread it through the key.
- CUT: Round my waist, tied with a bow. The key is the buckle.
- CUT: I’m wearing it, so I’m not carrying it.
  - now: The key is the buckle, so I’m wearing it and not carrying it.
- CUT: There’s a little light inside the fridge. Every time I open the door on Shabbat, it would switch on.
  - now: The bathroom light stays on, because on Shabbat I don’t switch a light on or off.
- CUT: Switch the little light off
- CUT: Leave it as it is
- CUT: There. Now the door is only a door.
- CUT: I tear enough for the whole of Shabbat, and stack it on the shelf.
  - now: the urn is filled at the tap and switched on before Shabbat, and stays on
- CUT: A box of tissues, already separate. That will do for the whole of Shabbat.
- CUT: A hot shower. The week washes off.
  - now: A hot shower before Shabbat is part of honouring it.
- CUT: Getting clean for Shabbat is part of honouring it.
  - now: A hot shower before Shabbat is part of honouring it.
- CUT: I look like somebody who’s expecting a guest.
- CUT: I empty my pockets. I tap each thing on to the shelf. ${all.map(k
  - now: I empty my pockets. ${all.map(k
- CUT: Imma: “Shabbat shalom, my darling. Eat properly.”
  - now: Imma: “Shabbat shalom.”
- CUT: Switch it off, and into the drawer
  - now: Put it in the drawer
- CUT: .join('')} Lay the table
- CUT: Hamotzi on Shabbat is said over two whole loaves, like the double portion of manna. A sliced one doesn’t count.
  - now: Hamotzi on Shabbat is said over two whole loaves, because a double portion of manna fell on Fridays. A sliced one doesn’t count.
- CUT: Two whole challot. They remember the double portion of manna that fell on Fridays.
  - now: Two whole challot, for the double portion of manna that fell on Fridays.
- CUT: Salt goes on the table, for the first piece of challah.
  - now: Salt, for the first piece of challah.
- CUT: The cloth, the two challot under their cover, the cup, the wine and the salt.
  - now: The cloth goes on first, under everything else.
- CUT: It looks like Shabbat already.
  - now: Imma: “Shabbat shalom.”
- CUT: I sit down for a minute. It turns into twenty.
  - now: I read for twelve minutes.
- CUT: I only meant to put one book back. I read three pages standing up.
- CUT: It’s …. The sun is nearly down.
- CUT: …. … minutes until candles.
  - now: …. … until candles at ….
- CUT: I drag to look round, and tap things.
- CUT: Everything is ready.
- CUT: Both are burning. And now?
- CUT: Many people stay like this for a moment, and ask for something.
  - now: Many people ask for something of their own now.
- CUT: For a quiet heart
  - now: For peace at home
- CUT: I take my hands away, and there they are.
- CUT: Both are burning. Many people stand for a moment, and ask for something.
  - now: Many people ask for something of their own now.
- CUT: The room looks different by their light.
- CUT: I haven’t made my Shabbat belt yet.
  - now: My key isn’t on my Shabbat belt yet.
- CUT: The shul is lit up, and everyone is singing. It doesn’t sound like a weekday.
- CUT: I open my siddur beside the candles.
- CUT: Six psalms, and then Lecha Dodi, to welcome Shabbat like a bride.
  - now: I sing six psalms, and then Lecha Dodi, to welcome Shabbat like a bride.
- CUT: Then I turn back. In the Amidah tonight I ask for nothing. Shabbat is already enough.
  - now: Then I turn back. In the Amidah tonight I ask for nothing, because it is Shabbat.
- CUT: “Shabbat shalom! Are you new here? Come and say hello at the kiddush tomorrow.”
- CUT: “Good Shabbos! Are you new here? Come and say hello at the kiddush tomorrow.”
- CUT: … is here, and the table is bare.
  - now: The table isn’t laid.
- CUT: “Never mind,” … says. “Give me the cloth.” We lay it together.
  - now: …: “Give me the cloth.”
- CUT: …: “Shabbat shalom! It smells wonderful in here.”
- CUT: I pour the wine for Kiddush. I hold the button, and let go when the cup is full. Pour
- CUT: The cup is full. The challot are on the table. Before I begin:
- CUT: Uncover the challot, so we can see them
  - now: Uncover them, so we can see them
- CUT: Cut the challah first
  - now: Before Kiddush, the challot:
- CUT: We wash for bread. Which hand, and how many times? Left hand Right hand
  - now: Washing for bread. Which hand, and how many times? … Left hand Right hand
- CUT: Once on the right.
  - now: Dry my hands on the towel
- CUT: Twice on the right. Now the left.
- CUT: Once on the left.
  - now: Dry my hands on the towel
- CUT: Al netilat yadayim. I dry my hands.
- CUT: From now until I’ve tasted the bread, I don’t talk.
  - now: From washing until I’ve tasted the bread, I don’t talk.
- CUT: I take the cover off. For Hamotzi tonight, I hold:
  - now: For Hamotzi tonight, I hold:
- CUT: washing for bread: twice on the right, then twice on the left
  - now: washing for bread, with water, as on a weekday: twice on the right, then twice on the left; the bracha; then the towel
- CUT: I cut a piece for each of us. The salt is on the table. Before we eat:
- CUT: …: “This is so good. What was the best thing in your week?”
- CUT: “This. Sitting down.”
- CUT: “Something I learnt.”
- CUT: “You tell me yours first.”
- CUT: …: “I know. All week I’m running, and then the candles are lit and there’s nowhere to run to.”
- CUT: …: “Tell me. That’s what a Shabbat table is for.” So I do, and … asks me a question I can’t answer yet.
- CUT: …: “My gran phoned, only to hear my voice.” … smiles at the candles.
- CUT: The salad stays in the fridge until tomorrow night. …: “There’s challah, and there’s soup on the hot plate. We’ll manage.”
- CUT: Next Friday the little light is the first thing I see to.
- CUT: I open the fridge. It stays dark inside, and I find the salad by feel.
  - now: The fridge stays shut, so the salad stays in it until tomorrow night.
- CUT: That was three minutes on Friday afternoon.
- CUT: Something buzzes by the door, where my phone is.
- CUT: Something buzzes on the shelf. We both look at it.
- CUT: …: “It can wait until tomorrow night.” It buzzes twice more, and stops.
  - now: It stays off until tomorrow night.
- CUT: In the bathroom, the paper is still on its roll.
- CUT: I can’t tear it along its holes on Shabbat. There’s a box of tissues in the cupboard, and I use those.
- CUT: Next week I’ll remember
- CUT: We sing, and bentch, with the extra paragraph for Shabbat.
- CUT: … helps me carry the plates in. Nobody is in a hurry.
- CUT: Before Shabbat I saw to … of the seven things at home.
  - now: Before Shabbat I took care of … of the … things at home.
- CUT: The candles are still burning.

### src/items/two-doors.js

- CUT: The ark, the bimah and the seats

## Pull request #299, joined to next by #304

Merge `0839b2b`, against its first parent `f5fab07`. Removed runs of words in the word diff: 82.

### src/game.js

- CUT: speaking about people at work
  - now: what I said about the painter
- CUT: Of course. How about Thursday?
  - now: Of course. Let’s make it Thursday.
- CUT: Ask Kim about supper on Sunday
  - now: Answer Kim about supper on Sunday
- CUT: What’s in the food, and how it’s made
- CUT: :k==='shop'&&going('shop')?' Go to the shops now ':k==='work'&&going('work')?' Go to work now ':k==='lunch'&&going('lunch')?' Decide about lunch ':k==='friend'&&going('mez')&&f.davened?' Go to Noa now ':''
  - now: :k==='shop'&&going('shop')?' Go to the shops now ':k==='lunch'&&going('lunch')?' Decide about lunch ':k==='friend'&&going('mez')&&f.davened?' Go to Noa now ':''
- CUT: m leaving fades, so I don
- CUT: the picture I'm leaving fades, so I don't jump between facing forwards and sideways
- CUT: The mug is china. I don’t toivel china.
  - now: The mug is china: earthenware with a thin glaze. I don’t toivel it.
- CUT: The labels come off first. Tap each dish.
  - now: The price tags come off first. Tap each dish.
- CUT: The labels come off first.
  - now: The price tags come off first.
- CUT: All the labels are off, and the dishes are clean.
  - now: All the price tags are off, and the dishes are clean.
- CUT: The label is off. The water has to touch every part.
  - now: The price tag is off. The water has to touch every part.
- CUT: There’s still a label on. The water has to touch every part, so I’ll take the labels off first.
  - now: There’s still a price tag on. The water has to touch every part, so I’ll take the price tags off first.
- CUT: The pot and its lid, all the way under.
  - now: Lower it into the water
- CUT: I let the water fill the inside too.
  - now: All the way under, and the water fills the inside.

### src/items/bookshelf.js

- CUT: I don’t toivel china or wood.
- CUT: First I take off every label, so that the water touches every part.
  - now: First I take off every label and price tag, so that the water touches every part.

### src/items/out-and-about.js

- CUT: Noa My mezuzot have arrived! ✕
  - now: Noa My mezuzot have arrived!

### src/items/phone-dilemmas.js

- CUT: I could write to Leah myself.
  - now: I didn’t listen to the story, and I won’t pass it on. I’ll write to Leah myself.
- CUT: I’d love that! I keep kosher. May I ask what’s in the food, and how you’ll make it?
- CUT: Of course! Ask me anything. I’d like to get it right.
- CUT: Thank you, but I can’t on Sunday
- CUT: No problem. Another time!
- CUT: I’ll find out first, and then decide.

### src/items/selling-my-desk.js

- CUT: Thank you for telling me before I drove over! It’s for my daughter. I’ll ask her.
  - now: Thank you for telling me before I drove over! It’s for my daughter, and she needs drawers that open easily. I’ll leave it, thank you.
- CUT: She may not buy it, and that’s all right. Now she knows what she’d be getting.
  - now: She didn’t buy it, and that’s all right. She knows what she’d have been getting. I’ve added the drawer to my advert.

### src/items/shiur-what-kind.js

- CUT: Five questions for any mitzvah
  - now: Five ways to group the mitzvot
- CUT: How would you sort 613 mitzvot?
  - now: How do we group the 613 mitzvot?
- CUT: You can ask any mitzvah five questions: what, towards whom, when, where and why. Each question sorts them in a different way.
  - now: We group the 613 mitzvot in five ways: by what they ask, towards whom, when, where and why. Every mitzvah has a place in all five.
- CUT: I’d like to choose one mitzvah and ask it all five questions.
  - now: I’d like to choose one mitzvah and place it in all five.
- CUT: “The Sages counted 248 that say do, and 365 that say don’t.”
  - now: “The Sages counted 248 that say do, and 365 that say don’t. That makes 613.”
- CUT: Me and|other people
  - now: between me and other people
- CUT: “Just now, those two would have been together.”
- CUT: Both say “don’t”
- CUT: “Matzah has its night. The other one is for every day.”
- CUT: Only in the|Land of Israel
  - now: only in the Land of Israel
- CUT: People put on tefillin in Cape Town too.
  - now: We eat matzah in Cape Town too.
- CUT: “And now the last question. It’s the one that children ask.”
- CUT: The Torah calls tefillin a sign and a reminder.
  - now: “The Torah calls tefillin a sign and a reminder, so they’re eidut. It gives no reason for pork, so that’s a chok.”
- CUT: The Torah doesn’t give a reason for this one.
  - now: “The Torah calls tefillin a sign and a reminder, so they’re eidut. It gives no reason for pork, so that’s a chok.”
- CUT: “The same five cards, and they never stayed in one place.”
  - now: “The Sages counted 248 that say do, and 365 that say don’t. That makes 613.”
- CUT: …: “There are 613 mitzvot. How would you sort them?”
  - now: …: “There are 613 mitzvot. That’s a lot to remember, so we group them.”
- CUT: In one long list
- CUT: “That’s a very long list. Let’s ask them questions instead.”
- CUT: “Good. But which groups? Let’s ask them questions.”
- CUT: “When your child asks you tomorrow: What are the testimonies, the decrees and the laws?”
- CUT: Ask another question
- CUT: the table from above: the places, what's already there, and the card in my hand
- CUT: “Then ask what it wants you to remember.”
- CUT: “Then keep it, and keep asking.”
- CUT: “Those are often the hardest to do.”
  - now: “That’s a mishpat. Not stealing is in that group.”
- CUT: I asked five questions, and the same mitzvot moved to a new place each time.

### src/items/tea-at-noas.js

- CUT: “I peeled all the labels off first.”
  - now: “I peeled all the price tags off first.”

### src/items/two-doors.js

- CUT: Five questions for any mitzvah
  - now: Five ways to group the mitzvot
- CUT: When someone isn’t there

### src/items/work-meeting.js

- CUT: s book, 6.16: gossip, and when I should speak up. Peninei Halacha, Likutim B 1:11 to 13. From ChatGPT
- CUT: Morning! Can you join us today to plan the work?
  - now: Morning! Can we meet at 8:30 today to plan the week?
- CUT: Thanks! We’ll have the coffee ready.
- CUT: I’ll come after breakfast
- CUT: Of course. See you a bit later.
  - now: Great. See you then.
- CUT: a work meeting. Sam's book, 6.16: gossip, and when I should speak up. Peninei Halacha, Likutim B 1:11 to 13. From ChatGPT's design and painting
- CUT: At work, people sometimes talk about someone who isn’t there. I’d like to know what I can say.
- CUT: Go to the meeting
- CUT: Megan, Sipho, Adam and Leila are already here. We’re planning the week.
  - now: Megan, Sipho, Adam and Leila are here. We’re planning the week.
- CUT: Megan: “Did you hear why Lior wasn’t here yesterday? You won’t believe it!”
- CUT: “I won’t tell anyone. Go on.”
- CUT: “Shall we get back to the plan?”
- CUT: Lior isn’t here. I don’t need to know why, and listening isn’t allowed either.
- CUT: Even if I don’t repeat it, I’d still be listening to lashon hara.
- CUT: Megan: “You’re right, sorry. Where were we?”
- CUT: Look at the next thing
- CUT: They’re about to pay the painter. What are my words for?
  - now: They’re about to pay the painter. Do I tell them what happened to me?
- CUT: To protect them. I’ll tell them
  - now: Yes, to protect them from losing money
- CUT: It’s lashon hara. I’ll say nothing
- CUT: They could lose their money. I may speak to protect someone from harm.
  - now: They could lose their money. I may speak about someone to protect another person from harm.
- CUT: The plan is done. Lior and I will choose the paint tomorrow.

