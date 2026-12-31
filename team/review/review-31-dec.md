# Review of the whole game, 31 December

Sam played through the day and corrected the same faults many times, then asked for a review of everything and proposals. This is it. Three auditors read every chapter not already being rebuilt and looked at its screens. Their notes follow the summary. Nothing here is built until Sam says so, except where his rulings of today already cover it.

## What I got wrong, as one list

1. **I described where the player should have done.** "I set the table", "we wash", "I switch off the light" were sentences with a button under them.
2. **I asked in menus what the room should have offered.** Who I meet, what I eat, where I go: these belong to the table, the fridge, the map and the people standing there.
3. **I wrote mood where there should have been practice.** Smells, quiet, smiles and neat last lines. None of it is Sam's voice and none of it teaches.
4. **I left the practice out of ordinary moments.** Nearly every meal in the game is one sentence: no water, no bracha in words, no bentshing, nothing on the table.
5. **I named people and did not show them**, and where I showed them they stood through chairs, faced the wrong way or were too few.
6. **I asked for things I had not taught**, and sent the player to "ask my Rabbi" where the halachah could be understood.
7. **I let the clock, the calendar and the counts disagree.**

## What changes in how I build

These are now fixed rules in `CLAUDE.md`, and `team/voice.md` holds the writing rules. Every helper reads both first.

- A scene is built from its picture outwards: what is on screen, what can be tapped, what changes. The text comes last and says only what was done and why.
- One shared way to eat, used everywhere: water over each hand where there is bread, the bracha in words, the food on a laid table, tapped to eat, and bentshing with its additions named.
- One shared open fridge, lit in the week and dim on Shabbat.
- One shared way to explore a place: things and people tapped in any order, a way out always there.
- Every chapter gets a painting with the people the text names, seated or standing on clear floor, in the numbers the day calls for.
- One calendar and one clock for the year. No phone on Shabbat or Yom Tov.

## Proposals, in the order I would build them

1. **Meals.** Build the shared meal once and put it into every chapter that eats. Twenty or so scenes change. The halachic details each needs (which additions, which order) I look up in Peninei Halacha and list for Sam.
2. **Cut the mood lines** across the whole game, and end each step on what I do next. Text only, quick, and already under way.
3. **Menus out.** "Where shall I go?", "What shall I have?", "Start the day", "What next?" are replaced by the door, the map, the fridge and tapped things. The weekday mornings change most.
4. **People and paintings.** About forty paintings are owed: tables with everyone seated, the shul at its four levels of fullness, the wireframe chagim. People pictures come to Sam first.
5. **Regroup.** The everyday page in the ten units Sam approved. In the year: Rosh Hashanah gains its night meal and Tashlich; Elul and Simchat Torah split; the hours before Purim fold into Purim.
6. **Slow down what is summarised.** Maggid at the seder, the Amidah slip on Rosh Chodesh, the dawn after Shavuot night, sheva brachot.
7. **Finish what ends open:** the glass before Pesach, Noa's arch, the desk, Josh at the fire, two books that disagree.

## Questions only Sam can answer

- May the morning messages (Gran, the nephew's tooth, the mountain) all go? They teach nothing. The umbrella stays, for lost property.
- The work meeting: Daniel may not take the 7:30 meeting and daven at home, from Peninei Halacha, Tefillah 2:4. Rachel may do either. Is that right?
- Supper at Kim's: is Kim Jewish? Peninei Halacha 38:10 speaks of a Jewish host.
- The mitzvah table leaves Shmitta unplaced for "towards whom" and "why". Where does it go?

---

# Audit A: the chagim

From the code and test screenshots. Rosh Hashanah has none: the milk-spoon test overwrites the `r_` prefix. Sukkot, Simchat Torah, Tu Bishvat and Elul are wireframe.

## Rosh Hashanah (`rosh-hashanah.js`)
Teaches: hearing the shofar in silence, and telling the sounds apart.
- F3 "What did it feel like?" and "A smile says enough." Cut both. End on the last blast.
- F1/F4 "At home there'll be round challah, and an apple dipped in honey" is the last line and is never played. Add the night: I light, make Kiddush, tap the apple, dip it, say Ha'etz and the Yehi Ratzon (order needs a source), then the challah in honey.
- F5 "The man beside me leans over": nobody is painted. Shul 100% full, with a neighbour I can tap.
- F6 One mitzvah, then over. Move Tashlich here.
Pictures: full shul from my seat; the yom tov table from above.
Becomes: the night meal, the shofar and Tashlich as one day.

## Yom Kippur (`yom-kippur.js`)
Teaches: making peace first, the meal before, the services, Ne'ilah.
- F1/F5 "The table is full and noisy. Somebody passes me the challah" over an empty living room. Paint the table. I wash with water, say Hamotzi, tap what I eat, bentsch.
- F1 "I davened Mincha earlier, and said the confession then." Play it: tap my chest at each word of Ashamnu.
- F2 "Which shoes do I put on?", "What do I put on the table?": text. Tap the shoes by the door, the food in the fridge.
- F4 Washing is in the lesson and never met: the morning's washing (needs a source). Nothing follows the shofar: Havdalah (needs a source), a bracha on the first drink.
- F3 "What would I have done?" (Yonah); "Sit here a little longer". Cut.
Pictures: seudah table with guests seated; shul at Ne'ilah, 100% full, ark open; Havdalah.
Becomes: a day I keep with my hands, ending at Havdalah.

## Sukkot (`sukkot.js`)
Teaches: a kosher sukkah, a kosher etrog, Leishev, holding the lulav.
- F5 In a chapter about sitting, nobody sits: Ezra and I stand behind the table; he waves at the camera.
- F1/F4 "I hold up the cup and make the festival Kiddush", "We wash for bread, and come back to the table". No words, no wine, no water, no bentsching. Play each.
- F2 Sechach, decorations and the six directions are button lists ("East, South, West…"). Tap the piles in the yard; drag the lulav.
- F3 "We talk until the candles are low", "That was lovely". "You asked, and then you fixed it" is praise. Cut.
- F7 "Some say a roof like that isn't valid": the Rabbi must say why and which view he follows (needs a source).
Pictures: yard, five places; sukkah inside at night, two seated, table laid; my hands with lulav and etrog from my own eyes; shul at Hallel, 90% full, lulavim up.
Becomes: build it, sit in it, eat a whole meal in it.

## Hoshana Rabbah and Simchat Torah (`simchat-torah.js`)
Teaches: Hoshanot, the willows, no Leishev on Shemini Atzeret, rain, hakafot, Kol Hane'arim.
- F5 Hakafot with four men on a bare floor; Shemini Atzeret Kiddush with two men standing through the table.
- F3 "The shul smells of willow and etrog", "It's heavier than I expected", "My shirt is stuck to my back", "His whole face lights up", "It feels odd, not saying it". Cut all.
- F2 "Another circuit" tapped seven times. Use a counter.
- F1/F4 "I'm called up… my few lines are read": no brachot of an aliyah. Play them. Kiddush is "Amen".
- F6 Five days in one run. Split: Hoshana Rabbah; Shemini Atzeret; Simchat Torah.
Pictures: Hoshanot circle from above; willows in my hand; hakafot, shul 90% full, children with flags; view through the mechitza; children under the tallit.
Becomes: three short days, each with the thing I say.

## Chanukah and the search for chametz (`chagim.js`)
Teaches: where and how to light; the search, Kol Chamira, burning.
- F2 "What shall I do?" list (Ma'oz Tzur, dreidel, doughnuts, book). Put the dreidel on the table, the siddur on the shelf, the kitchen door: tap or leave.
- F4 Four doughnuts are made and never eaten. Eat one: Mezonot, and the bracha after.
- F3/F9 "One small light, in my window.", "I think of that little jug."
- F1 "I sign my Rabbi's form": show the form.
Pictures: kitchen hob with the pot; the sale form.
Becomes: one evening where the half hour is spent in the room.

## Purim (`purim.js`)
Teaches: Megillah twice, mishloach manot, matanot la'evyonim, the seudah, Al Hanissim.
- F2 "I've heard the Megillah twice. What next?" with three buttons over an empty room. Use the map: Noa's house, the shul box, the table.
- F1 "The reader says three brachot" then "Amen": show them, as Rosh Hashanah does. "I send it from my phone": open the phone.
- F4/F5 "I share my apple and biscuits with Ezra on the steps": no bracha, no Ezra, no steps.
- F4 The meal: Hamotzi is a quiz, no water. Wine is in the lesson, not on the table (needs a source).
- F3 "It's soft, and it smells of lemon", "The Katz family, Purim 1961".
Pictures: shul at night 90% full, children in costume; shul steps with Ezra; Noa's table from my seat with Leah and Josh.
Becomes: four mitzvot found on the map.

## The hours before Purim (`purim-at-home.js`)
Teaches: it is still a fast.
- F2 Five buttons repeat what the room already offers. Remove the list.
- F3 "My crown is a little crooked. I like it."
- F6 Fold into Purim.
Pictures: living room with costume, gragger, Megillah and snack in sight.
Becomes: the first room of Purim.

## The puppet show (`television.js`)
Teaches: three stories.
- F1 "Tap Esther", "Tap the king": the tap is a Next button. Let me choose who moves.
- F4 Each ends without its practice. One closing question: why noise at Haman's name, why eight nights, why matzah.
Pictures: none.
Becomes: a story that ends in tonight's mitzvah.

## Tu Bishvat (`tu-bishvat.js`)
Teaches: no Tachanun, the fruit's year, a bracha, planting.
- F5 "Leah and Josh are already at the table": only Noa, waving in a doorway. "The children cheer every spadeful": only the Rabbi is there.
- F4 One Ha'etz. Missing: which fruit first (needs a source), Shehecheyanu on a new fruit (ruled: Ha'etz, then Shehecheyanu), the bracha after.
- F3 "What do I hope will grow?… My patience", "Now it can learn".
- F2 Fruit chosen from buttons. Take it from the bowl and the fridge.
- F7 The fig's year is still an open question in the code.
- F8 16:40 with the clock's mountain dark (also Sukkot, 09:20). F9 "Trees, fruit and a spade".
Pictures: Noa's table, four seated, fruit in reach; shul garden with six children and the Rabbi; fig tree with three figs.
Becomes: fruit at a table, with every bracha.

## Elul (`elul.js`)
Teaches: shofar, Psalm 27, asking forgiveness, Selichot, Tashlich, HaMelech HaKadosh, kapparot.
- F6 Seven subjects in one run. Three chapters: making peace; Selichot; the Ten Days.
- F3 "I find I'm lighter as well", "A long breath", "The sea is loud, and the wind smells of salt".
- F2 "Which three people come with me?" is a list. Find them in shul and tap them.
- F1 "I set my alarm" (set it); "At lunch… I say what I got wrong" (show the table); kapparot is one paragraph.
- F5 At Tashlich the men face me, backs to the sea.
- F8 "I said Selichot. Next comes Yom Kippur": Rosh Hashanah was two scenes back.
Pictures: Ezra's gate with three witnesses facing him; the shore from behind, ten people.
Becomes: three chapters, each ending resolved.

## The five changes that would matter most
1. Every meal is played: water, Kiddush or Hamotzi in words, food tapped, bentsching with its named addition. Most meals here are one sentence.
2. Cut the mood lines listed above and end each step on what I do next.
3. Replace "What next?" and list-of-buttons choices with the room, the map and the people in the picture.
4. Paint the wireframe chapters with seated people, the right crowd, and everyone facing what they are doing.
5. Split Elul and Simchat Torah; move Tashlich to Rosh Hashanah; fold the hours before Purim into Purim.


---

# Audit B: Pesach to the wedding

Everywhere the clock's mountain is dark by day: 08:43, 10:00, 13:00 (F8). Shavuot night has no screenshots.

## The week before Pesach
Teaches: cleaning, chametz against kitniyot, the sale, kashering, the last morning.
- F7 "Families and communities differ about glass. Tell me what yours does", and it ends. The Rabbi asks what it held, hot or cold, and rules. Needs a source.
- F2 The sale is five chat bubbles ("Write my name and address clearly"). Make it a paper form whose fields I tap.
- F2 "Bedroom / My street" buttons, and five buttons for "What goes in the closed cupboard?" Tap the door; drag each thing onto the shelf.
- F1/F4 "Cake and a drink go round. I share it": no table, no cake, no bracha. Show the siyum table; I tap the cake and say Mezonot.
- F8 "It's the third hour" beside 08:43; "My shul's calendar gives today's times" shows none. Put both real times on the dial.

Pictures: siyum table in shul (side view, eight men, cake); the sale form; hob, oven and sink painted.
Becomes: a home I walk through, each job done by hand, the Rabbi's answer a ruling.

## A seder with friends
Teaches: the fifteen steps, leaning, kitniyot at a Sephardi table.
- F5 Six people are named and none is seen. Paint the table with everyone seated.
- F6/F1 Maggid is "We read, ask and talk about it for a long time." Add Pesach, matzah and maror, each tapped on the table, and the plagues with a drop of wine. Needs a source.
- F1 "We wash our hands, twice on each hand" is four noises. Show cup and basin, both times.
- F4 "Ezra's father says Kiddush": no words. "We bentch over it": which additions? "Sing the rest of Hallel": offer the songs of Nirtzah. Opening the door is missing.
- F3 Cut "Noa smiles at me. I'm glad I invited her".
- F8 The wedding says the couple "met at Ezra's seder". The other one isn't here.

Pictures: the table from my seat with family, Noa and Rachel or Daniel; the basin.
Becomes: a table of people I can see, each step done by my hands.

## The Omer
Teaches: counting, the three ways it goes wrong, the sad weeks.
- F8 The second night of Pesach is counted on a phone card, under the comment "It's still Yom Tov, so no phone". Night 49 is Friday night, also on the phone. Use the wall calendar.
- F8 Shavuot is Sunday here, and Thursday in "Yom Tov in my kitchen".
- F4 Soup and chicken at Ezra's, falafel at Noa's: no washing, no bracha.
- F2 Yom HaAtzmaut is three paragraphs in a menu. Use phone messages, then the map.
- F3 Cut "Neither of them lets go", "He used to copy my maths", "Good fire".
- F5/F7 Josh and his father aren't drawn at the fire. Two branches end "Josh and I still have something to talk about."

Pictures: Josh and his father by the fire; Ezra seated at supper.
Becomes: seven weeks on a wall calendar, each meal and count played.

## The night of Shavuot
Teaches: staying up is a custom; one mishnah learnt by asking.
- F2/F5 All menus over one painting. The Rabbi, the hall and Rachel or Daniel "from the next row" are never shown. Make them places I tap.
- F1/F4 "I say Shehakol. Drink it." Play the urn: cup, water, tea bag, bracha. Needs a source.
- F1/F6 "I use the bathroom and wash my hands, and say the bracha. Then I listen to the brachot on Torah from someone who slept at home." The night's halachah in one line. Make it the last scene, played. Needs a source.
- F4 The overview promises dairy; none is eaten.
- F3 Cut "My head is clear again", "I think of someone who taught me", "Tonight I was awake before the dawn."
- F7 "Let's ask the Rabbi tomorrow."

Pictures: the hall with the Rabbi teaching; the urn table; the steps at dawn.
Becomes: a shul I move round for a night, ending with the morning brachot.

## Yom Tov in my kitchen
Teaches: eruv tavshilin, fire from fire, cooking and carrying.
- F5 "Ezra: Chag sameach! You carried it over!" over an empty street. Neighbour and Rabbi are grey shapes. At Shabbat lunch both men stand through chairs at a bare table.
- F4/F1 "Eat lunch", "Now I lay the table, and we eat", cheesecake, "a cup of tea": no washing, bracha or food shown. "I make Kiddush over the wine" gives only Shehecheyanu.
- F4 How the stew stays hot until Shabbat lunch is never said. Needs a source.
- F2 "What goes in my pot?", the lemon, basket and Havdalah tray are buttons. Tap the fridge and the bowl.
- F3/F8 Cut "The room is quiet and gold", "it smells of home", "talk until the afternoon is nearly gone" (clock: 15:05).

Pictures: the neighbour with a candle; the Rabbi in the street; Ezra with the cheesecake; my table laid, both seated.
Becomes: three days in one kitchen, every meal laid, blessed and eaten.

## A new month
Teaches: Ya'aleh veYavo, half Hallel, Musaf, the meal, Kiddush Levanah.
- F6/F2 Nineteen multiple-choice questions, three starting "Say I'd…". Show the Amidah as a strip of brachot; I tap where I notice, and see how far back I go.
- F1/F4 "I wash, say hamotzi and eat" over a flat drawing. Without bread, "I enjoy it slowly": no bracha.
- F5 Twelve men on a Shabbat morning; three at Kiddush Levanah. The chazan with the Torah isn't shown.
- F4 Kiddush Levanah stops after "David melech". What else is said? Needs a source.
- F3 Cut "My mind is still on work", "The afternoon has run away with me".
- F9 Title: "Rosh Chodesh".

Pictures: shul 60% full, chazan holding the Torah; supper table; yard at night, fifteen men.
Becomes: one Rosh Chodesh lived from Ma'ariv to supper, then the moon.

## Tisha B'Av
Teaches: the last meal, the five restrictions, Eichah, sitting low, Nachem.
- F5 Ezra sits on the floor waving and grinning. In shul "All round me people are sitting low" while everyone is in the pews and I'm in the aisle.
- F4 Bread with no washing, hamotzi or bentching. "Cold water, and then an apple": no bracha. Needs a source.
- F1 "I sit at my table and eat a normal meal." "Say them" for kinot: none shown.
- F2 The five restrictions are nine text chips. Put basin, cream, shoes and plate in the room to tap.
- F7 The leather shoes never go back on.
- F3 Cut "It's a fair question to take to sleep", "Stay with that".

Pictures: both of us on the floor, plain faces; the shul dark, everyone low.
Becomes: a day where the room holds what I give up.

## The wedding
Teaches: ring, witnesses, ketubah, bedeken, chuppah, glass.
- F4 "The Rabbi says two brachot over a cup of wine": unnamed. "We haven't eaten all day": the fast is never explained. "We say a bracha, and eat": no food. Needs a source.
- F5 Witnesses, Gran and Leah are never seen. In yichud we stand behind the table. "We have a minyan" over an empty room.
- F2 "Who's first?" and the witnesses are menus. Tap the people.
- F1/F6 Sheva brachot is one quiz question. Play it: guests, bentching, the cup, the new face.
- F3 Cut "neither of us can stop smiling", "like early morning".
- F9 Subtitle "From the question to the dancing": say "proposal".

Pictures: witnesses signing; the bride's room with Noa, Gran and Leah; yichud seated with food; the sheva brachot table.
Becomes: a wedding with every bracha named and the week after played.

## The five changes that would matter most
1. Whenever I eat or drink: water, bracha, food on the table, bentching. All eight fall short.
2. Paint the people the text names, seated properly, in the right numbers.
3. Replace menus with tapping the room, the table or the person.
4. Play slowly what is now a summary: Maggid, the Amidah slip, the Shavuot dawn, sheva brachot.
5. One calendar, one clock, and no phone on Yom Tov or Shabbat.


---

# Audit C: the weekday mornings, the missions and the everyday items

Read from `src/` and the 390-wide test screenshots. Quotes are the game's lines.

## The two mornings (game.js)
Teaches the order from Modeh Ani to the Torah brachot.
- F2 "Where shall I go?" is a grid of room pictures; "What shall I say?" is a list; "Start the day" lists every mission as buttons. Proposal: rooms by walking only; a bracha by tapping its object (cup, tzitzit, siddur); leave by the front door, then the map.
- F1 "The coffee pot is empty." "The kettle is for coffee later." Coffee is never made. Proposal: after davening, kettle, cup, milk from the fridge, Shehakol.
- F3 "I make the bed. The room looks lovely." "It's a quiet morning." "My neighbours are still asleep. I won't knock this early." Cut all.
- F8 The clock reads 07:00 from the car to the end of Shacharit, then 07:55 at home. Every mission starts at 08:00 or 08:01. The clock's mountain is dark at 08:00, 13:00, 14:10 and 16:45.

## Shacharit, shul() and the visit
Teaches when to stand, sit, bow and cover my eyes.
- F2 Posture is a row of word buttons. Proposal: tap myself to stand or sit, drag down to bow, tap my eyes for Shema.
- F5 "You have your siddur": none is seen. I am one head among thirteen. "Three people are called up: a Kohen, a Levi and a Yisrael": nobody walks to the bimah.
- F6 Eleven beats, each closed with "Carry on". Proposal: the congregation moves and I keep up.
- F2 The visit offers "The bookcase at the back / Go home" as buttons, the fault Sam named.
Pictures: me in my pew from behind with siddur; an aliyah at the bimah.

## Breakfast (breakfasts.js)
Teaches the first bracha on five foods, and Ha'etz before Shehakol.
- F2 The fridge plays a door sound and opens a menu, "What shall I have?". Proposal: the fridge opens, lit, with yoghurt, juice and milk on shelves; I tap one and it goes to the table.
- F1/F5 "They're both in front of me": nothing is in front of me. I eat standing, from a floating card, "My apple. Tap to eat". Proposal: I sit; plate and bowl stand on the table; I tap the one I bless first.
- F3 "That was a good apple."
Pictures: open fridge; my table laid, me seated.

## Supermarket and my own shopping
Teaches that a packet needs a hechsher, and five more brachot.
- F2 The shelf is three identical orange boxes in a panel. "What do I feel like?" is a grid. Proposal: painted shelves; I take a packet down and turn it to find the mark.
- F4 "Blue kite" and "Orange sun" are invented, against Sam's ruling. Use the UOS mark. Which other marks count needs a source.
- F5 "Leah and Josh are here already": not drawn.
- F6 Four identical rounds. F8 Delivered at 08:01.
Pictures: shelves with real packets.

## Tea at Noa's
Teaches taking challah, waiting after meat, Shehakol, Mincha.
- F1 "Wash my hands and help" is a button; no water runs.
- F5 "Leah and Josh are already in the kitchen": never seen. The cheesecake and jug are flat shapes on a painted table.
- F3 "I think of you when I come home." "It smells like home." "I've met three of my neighbours this week." "Her mezuzot are waiting for a morning." Cut these and the Friday-evening advice exchange.
- F2 "What do we do with the piece?" is a list. Tap the oven floor or the bin.
- F1 "I take three steps forward": only my head shows, and nothing says which way I face.
Pictures: Noa's kitchen with all four of us; painted cake and jug; me davening Mincha, full figure.

## Dvar Torah
Teaches choosing a source and saying it over.
- F4 Two mugs of tea and no Shehakol.
- F1 "We talk until the tea is finished."
- F2 The dvar is assembled from three button lists.
- F3 "Next time, I'll have one for you."
- F5 Ezra is cut off at the waist behind a brown slab.
Proposal: at Noa's table; Shehakol; the book lies open and I tap the line I read out.
Pictures: the table with the open book.

## Shiur with the Rabbi
Teaches the chain from verse to ruling.
- F9 "From Sinai to your Rabbi", "From a verse to my kettle".
- F4 "There's tea": never poured or blessed.
- F6 Six books in a fixed queue, "which book do we open next?" Proposal: all six on the table, opened in any order, each with a real quotation (needs sources), then set on a timeline.
- F7 "What if two books disagree?" ends "So ask your Rabbi." He should show one real disagreement and say which opinion he follows.
Pictures: six books on the table; an urn.

## Work lunch
Teaches three legitimate choices at a non-kosher restaurant.
- F2 "The team lunch" is a four-button menu at home at 08:01, and the waiter's order is four buttons. Proposal: decide in Megan's chat; at the table tap the glass or the box.
- F4 I found no bracha played on the sealed meal or the cola, no washing and no after-bracha.
- F5 Flat shapes; plates on a bare rectangle.
- F3 "This is a good choice." "We talked and laughed, and I was glad to be there."
Pictures: the restaurant table, painted; the double-sealed meal.

## Lost property
Teaches putting up a notice.
- F1 "I'll come round this evening": the return, which is the mitzvah, never happens. Proposal: the owner comes to my door, names a sign, I hand it over.
- F4 The notice shows a drawing of the rabbit, then the owner "identifies" it. Whether a notice withholds the signs needs a source.
- F3 "You should see her face! She'll sleep tonight."
Pictures: painted board; the owner at my door.

## Sights
Teaches four brachot on things seen.
- F5 A flat pop-up indoors. Proposal: the rainbow stands in the painted window or over the map; I tap the sky.
Pictures: four skies in watercolour.

## Wander
Teaches the Judaica shop's things.
- F3 "The shop smells of old books and candle wax." "They'll wait in the drawer until Kislev."
- F5 Havdalah candles and spice boxes are flat shapes on the painted counter.
Pictures: the counter things.

## Morning messages
Teaches nothing.
- F3 "It arrived, Gran. I love hearing your voice." "The mountain's so clear today." "My nephew lost his first tooth." Delete the set, except the umbrella, which belongs to lost property.

## Selling my desk
Teaches telling a buyer the fault.
- F7 Ends "It's for my daughter. I'll ask her."
- F1 The desk and drawer are never seen. Proposal: I tap the drawer and it sticks; she comes, tries it, buys or declines.
Pictures: the desk.

## Bookshelf and Noa's mezuzot
- F2 "First I'll learn how … Get the book / Not now" gates every mission.
- F7 "If a doorway is unusual, I ask my Rabbi." The arch: "He'll come and see it. Noa will wait for his answer." Proposal: the Rabbi comes, asks about door, lintel and posts (needs a source), and rules.

## The ten units
1. Monday morning: wake to breakfast, guided. One review.
2. Tuesday morning: the same, unprompted. Noa's message opens unit 7.
3. Davening: minyan message, door, map, Shacharit; then I stay and look round; another day, short on time. One review. Sights and lost property happen on these drives.
4. Brachot on food: the fridge and table at home, then my own Friday shopping eaten from the fridge. Breakfast leaves units 1 and 2 except one food.
5. Keeping kosher: dishes, spoon, shopping with real marks, Kim's, as one week in my kitchen.
6. A day at work: Megan's message, home or shul, meeting, lunch at 13:00. The clock runs. One review.
7. Noa's new home: one day. Mezuzot, the Rabbi rules on the arch, challah, tea, the dvar at her table, Mincha. One review.
8. Careful words: Leah, the desk through to collection, the learning. One review.
9. Learning with the Rabbi: both shiurim at one table.
10. A life together: not audited.

## The five changes that would matter most
1. Open the fridge. Food goes to a laid table and is eaten seated, in every house.
2. Replace every "Where", "What shall I have" and "Start the day" menu with the door, the map and tapped things.
3. A bracha on everything eaten or drunk: dvar tea, shiur tea, work lunch.
4. Paint whoever the text names, and replace the flat shapes.
5. Delete the lines that only perform, starting with all of morning-messages.js, and finish every thread that ends on waiting.
