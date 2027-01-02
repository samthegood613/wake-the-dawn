# Game state, and the brief for ChatGPT

Updated by ChatGPT, 30 December 2026.

## What exists
- Two mornings, for Daniel or Rachel. Monday is guided. On Tuesday the game waits for the player and explains mistakes.
- After Monday, either character can choose Short on time. A lift is coming. Choose the prayers, check the plan against the Shacharit chart and try again with another time. The last plan stays on the device, separate from the morning save. This exercise records no prayers as said.
- Home: Modeh Ani, washing, Asher Yatzar, tzitzit, dressing, shoes, the morning brachot (with the brachot about identity), the brachot on Torah, davening at home (Rachel).
- Out: the mezuzah at the door, the street, the map, and shul with eight moments of Shacharit, plus Torah reading on Monday.
- Breakfast: I open the fridge and take juice, yoghurt, cheese or an apple, or tap the fruit, rusks or bread on the counter. The food stands on my table, and I tap it for its bracha and then to eat. Bread is still a panel. On Tuesday the apple and yoghurt can come out together, and I tap the one to bless first. Coffee from the kettle, before davening (black) or after.
- Banana, rusk and orange juice are built and hidden. Each appears once its pictures are in `art/`: `ba0` to `ba2`, `ru0` to `ru2`, `oj0` to `oj2`. The rusk also needs a jar people can see on the counter.
- The bookshelf (`src/items/bookshelf.js`): six books on a painted shelf (`shelf`, `contents`, `openBook`), nine things to learn. `dawn_ribbon_m` and `dawn_ribbon_w` keep the page where I stopped. The mezuzah, the mikveh and two foods open once I've learnt how. What I've learnt is saved as `dawn_learnt_m` and `dawn_learnt_w`.
- My dvar Torah (`src/items/dvar-torah.js`): on Tuesday, once Noa's mezuzah is up, I share something I've learnt with her.
- Living room: the wall luach shows the real Cape Town morning date. Tap it for Hebrew and civil dates and three upcoming dates from the book.
- Phone: messages, a to-do list and a clock.
- Messages after davening: the food fund on Monday, Josh and Kim on Tuesday. A wrong reply is never sent. The character says why, and the player chooses again.
- Mission 1: put up Noa's mezuzah. Mission 2 (Tuesday): toivel new dishes.
- Ask the Rabbi (Tuesday, after davening): a milk spoon in the meat pot. Stop, put both aside, throw nothing away, and write to my Rabbi. He asks his questions and rules.
- A review that says what was done alone or with help. No score. Private notes stay on the device.
- All the words are in `src/content.js` and `src/game.js`.

## Limits
- One web page, played mostly on a phone held upright. It is 11.5 MB and must stay under 16 MB, so every new painting has a cost.
- No accounts, names or tracking.
- Ideas that reuse the painted rooms are the cheapest to build.

## Your job, ChatGPT
1. Design the next roadmap item before Claude builds it. One page in `team/designs/`: how it starts, what the player decides, the one likely mistake and how they recover, what stays changed afterwards, the exact words on screen, and which pictures are missing.
2. Red team what Claude has built. Report what is confusing, inaccurate, preachy or dull. Say how you know. At most five points, worst first.
3. Judge the game that exists now. Several faults in the developer brief of 30 December belonged to an older build and are already fixed.
4. Cut as well as add. The brief's 12 places and 45 activities are a catalogue. A place opens only when a mission needs it.

## After the testers (30 December, `claude/play-feedback`)
- The phone starts on the bedside table, and then a phone button at the top goes everywhere with me. It shows how many messages are new.
- A "Next" note offers the next mission. It can be followed or put away.
- Noa's mezuzah goes inside the doorway, and the picture moves in close so that words and buttons never cover it. The Rabbi gets the photo by message, and answers.
- The car drives along the road. Shul can be visited after davening, by Rachel and by Daniel.
- The food fund asks how much, and the money is sent. Every food is offered, one after another.
- On Mondays the yad can be moved along the Torah, and the Rabbi quotes the Rambam after davening.
- "Say" is gold only on Monday, when there is something to say.

## The chagim (30 December, `claude/chagim`)
- The Three Weeks (`YEAR.weeks`, `src/items/three-weeks.js`) comes before Tisha B'Av in the year: ten drawn moments from the night of 17 Tammuz to Havdalah after Shabbat Chazon.
- What I buy at the supermarket stands on my kitchen counter and can be eaten after davening, each with its bracha. The sweets can't be eaten yet.
- At home, Shema begins with covering my eyes myself (`shemaEyes` in `src/game.js`). While the Chanukah lights burn I can make doughnuts by hand and play dreidel for gelt, which I keep from night to night. Mom's photo arrives in her thread when I ask for it. These three are extras: nothing waits for them.
- The title screen has "The chagim". Five are built: Chanukah, any of the eight nights, and the night before Pesach, by candle or electric torch (`src/items/chagim.js`), Purim (`src/items/purim.js`), the whole Omer period (`src/items/omer.js`: what I choose marks the calendar, and I can go back to four of its days), and a seder as a guest of Ezra's Sephardi family (`src/items/seder.js`).
- Each is learnt from a book first, once, and then played. They never touch the morning's save.
- The chanukiah, dreidel and fire are drawn in code until they are painted.

## Leaving a chapter halfway
`src/items/where-i-stopped.js`. Every answer in the seder is kept in `dawn_trail_seder_<who>`. Coming back plays the chapter again from those answers, at once and in silence, and stops at the next question. Any chapter built from `pickOne`, `sayIt` and `chatWith` can have it by calling `pickUp()` first. If a chapter's questions change, an old trail may no longer fit, so raise the last number in its `pickUp()`.

## My own shopping
Tuesday, after Noa's shopping, or from "Choose a chapter" (`src/items/my-own-shopping.js`). Up to five things from eight. What I bought is kept in `dawn_bought_<who>` and stands on the kitchen counter. The packets and the guide are `packets()` in `src/items/supermarket.js`.

## The supermarket
Tuesday, after davening, from Noa's shopping message (`src/items/supermarket.js`). It needs the page "Buying kosher food" (Shulchan Aruch on the shelf, from Sam's 6.12). Four products, three packets each, and the Beth Din's guide. All marks and names are made up. Saved as `F().shop`.

## The shul, side by side
`shulInner` in `src/game.js` draws ChatGPT's painting (`shul2`) with both sides of the mechitza. `ROWS` holds each pew's top, its floor and where people stand. `shulNear` keeps the view on the player's own side. `build.sh` leaves out the old `shul` and `shul_w`.

## Tefillin (Claude, 30 December; by hand since 1 January)
`src/items/tefillin.js`: `tefillin()` before davening, `carryTorah()` after hagbah on Monday, `tefOff()` at the end. `F().tef` is 1 while they are on and 2 when they are off. `STRAP` is the whole path of the strap, in one table. `strapGo()` is the strap that follows a finger. `tf_read()` is the book, and `tf_reach()` the button that opens it at the step I'm on. `knewTefillin()` reads `dawn_tefknew`, for the badge to come. Leaving halfway starts the tefillin again. The bare arm and head, and the two boxes, come from `tools/prep_tefillin_bare.py`; the older close-ups (`t_arm`, `t_hand`, `t_head`) are still used on Rosh Chodesh. `tests/tef.py` puts them on and takes them off for any test. The hand is wound in the order of the film Sam sent: wrist, middle finger twice, middle and ring together, knuckles, palm. The first time, Ezra stands beside Daniel.

## The work meeting (Claude, from ChatGPT's design and painting, 30 December)
`src/items/work-meeting.js`. Tuesday, after davening: Megan's message, the Chafetz Chaim (a sixth book on the shelf, topic `work`), a short drive, and the meeting. Saved as `F().work`. The meeting has two halves, both from Sam's book, 6.16: turning gossip aside, and warning the others about a painter who took my deposit.
`aim()` in `out-and-about.js` brings a place into view when the words would cover it on the map, and the map now follows the car.

## Honest business (Claude, from ChatGPT's design, 30 December)
`src/items/selling-my-desk.js`. Tuesday, after davening: Thandi asks about my old desk (`ASKS.desk`), which opens from the Shulchan Aruch, topic `desk`. A step with `say:1` always shows its thought above the replies. Item files load in alphabetical order, so a file that adds a message must sort after `phone-dilemmas.js`.

## The night of Shavuot (Claude, with ChatGPT's painting, 30 December)
`src/items/the-night-of-shavuot.js`, `YEAR.shav`, picture `shav` from `tools/prep28.py`, test `tests/play_shavuot.py`. `LEARN` holds the three things to learn; each is an async function, so another can be added there.

**Rebuilt as a night with hours in it (Editor, 31 December), smallest version.** `shavuot()` runs the clock: a first sitting, a quarter to one (the Rabbi's shiur on Ruth, or the next word), three o'clock (tea, the steps, a nap, or bed), half past four (the Ten Commandments or another word), and the dawn. `sitting()` is one sitting: `word()` shows Pirkei Avot 1:1 with three words to tap (`.wd`), and each word opens a named source and a question with no right answer. `ASKED` names each word for the closing card. My chavruta is Ezra for Daniel and Leah for Rachel, and the other of Daniel and Rachel is met at the shiur and over tea. `LEARN.ten` and `passOn` are reused; `LEARN.ruth` and `LEARN.avot` are not used now, and stay until the tablets (#154) are in. The file starts from the version on `claude/tablets`, so the two merge cleanly apart from `shavuot()` itself. Halachah: Peninei Halacha, Moadim 3:2, 13:8 to 13:12, and Prayer 10:7. Since 1 January it is played by hand: I drag round the shul and its hall, and each thing to learn is a thing to do.
- Sounds and small pictures (`src/items/sounds-and-icons.js`): `hearing()` decides what I hear from the picture on the screen. `ICON` holds the small pictures for buttons.
- The Jewish year (`MONTHS` and `THUMB` in `src/items/chagim.js`): the chagim in order. A new chag needs its key in `MONTHS` and a picture in `THUMB`.

## Rosh Hashanah, and a gentler start (30 December, `claude/rosh-hashanah`)
- `src/items/rosh-hashanah.js`: hearing the shofar. `A.horn` makes the sound.
- `src/items/morning-messages.js`: whose turn it is to write (`FAMILY`, `OTHERS`), and `chatWith`, a chat inside a chag.
- The opening page has two doors (`src/items/two-doors.js`). `TALE` is the story in order, `carryOn(who)` opens what is next, and `chapters()` lists everything. `dawn_story_m` and `dawn_story_w` keep the chapters lived through, and `dawn_kept_m` or `dawn_kept_w` keeps one person's morning while the other is played.
- Practice: `LS.pr` is true, and everything about a person is kept under `dawn_p_` instead. Practice may read what the story has learnt, and never writes to it. A new per-person key must be added to the list in `LS.nm`, in `src/game.js`.
- To add a chapter: a row in `DAILY`, or in `YEAR` for a chag. To add it to the story: a row in `TALE`, and `livedIt(k)` when it ends (`yearEnd` does this for a chag).
- Pictures of the men ending in `x` have no tefillin. `back()` in `src/rig.js` uses them whenever `S.yr` is set.
- Tea at Noa's (`src/items/tea-at-noas.js`): after Tuesday her invitation waits beside the story, and can be left. `dawn_mem_<who>` keeps what people remember: `mez`, `dv` (what I shared), `shop`, `tea`, `fri` (what I said about Friday evening). Write to it with `remember(k,v)`. Only the story writes there.
- Rachel's painted outfits (`_c`, `_v` and `_b` in `src/items/clothes.js`, marked `pt:1`) have their own nine poses, shul backs, faces and shoes, cut by `tools/prep38.py`. The dyed outfits still come from the first painting.
- The television (`src/items/television.js`) is painted into both living rooms by `tools/prep39.py`, which keeps the rooms without it in `originals/`. `onTelevision(line, show, button, gone)` offers a show before a chag's evening begins. `cast`, `move`, `wobble` and `tapPuppet` move the puppets. `estherShow` is the first show. Never offer one on Shabbat or Yom Tov.
- The Rabbi's shiur (`src/items/shiur-with-the-rabbi.js`, `shiurAt(who, tale)`): six books land on an empty table, in order, and answer a question about a kettle. `ROAD6` holds the books. It teaches the topic `road`, which can be shared as a dvar Torah. In the story it waits after tea. Pictures from `tools/prep40.py`, test `tests/play_shiur.py`.
- The Chanukah show (`jugShow` in `src/items/television.js`) is offered once each time the game is opened, late in the afternoon, before I light. `PUPPET` can hold a height and a foot for each puppet. `card(2)` is night without a moon.
- The bookcase in shul is `src/items/shul-bookcase.js` (`SHULB`). To add a book, add a row there and its `DV` lines. `TOPIC` looks on both shelves.
- The Pesach show (`basketShow` in `src/items/television.js`) is offered once each time the game is opened, on the afternoon before the search for chametz.
- The second shiur is `src/items/shiur-what-kind.js`, topic `kinds` in the Chumash, story chapter `kinds` after `shiur`. `fit6()` in `shiur-with-the-rabbi.js` works out where the Rabbi sits on any screen.
- **Yom Kippur** is `src/items/yom-kippur.js`, `YEAR.kip`, tested by `tests/play_kippur.py`. `machzor()` shows a page for as long as I like, and `saying()` is a line the whole shul repeats.

- **The wedding of Daniel and Rachel** is in "Choose a chapter", from either side, and can be left halfway (`src/items/the-wedding.js`).

## Settings, and the rows of the chapter page (Editor, 31 December)
- `src/items/settings.js`, `settings(sure)`: opened from "Settings" under the opening page. Music and all sound are the same two switches as the sound button (`A.quiet`, `A.mute`). "Start again" removes every `dawn_` key except those in `KEEP` (the sound settings, `hard`, `slow` and `notes`), after a second yes, and reloads. Recordings are in IndexedDB and stay. Test: `tests/play_settings.py`.
- Row pictures: `.yr button i>img` is pinned to its tile. Before, a rule for the two portraits (`#title:has(.who.one) .who img`) made every row picture taller than its tile, so objects were cut off and `object-position` did nothing. A picture can also be zoomed by adding `;transform:scale(2);transform-origin:x y` after its position in `DAILY`.


## The story, the wedding and Shabbat (Editor, 31 December, #216)
- **Three ways in.** "Begin with the dawn" is the story, played in order. Chapters open as they are lived, and "I've played before" opens them all after asking. Wander has no pressure.
- **The wedding** is one chapter from both sides. Rachel is dragged round Daniel seven times, and Daniel slides the ring on by dragging it. Each walks to the chuppah with parents. Stand-ins wait for Painter (queue 6 and 9).
- **Friday** (`src/items/shabbat-friday.js`). The clock runs towards candle lighting. I drag each room to look round and tap what needs seeing to: the fridge light, the paper, a shower, Shabbat clothes, my phone, the table. What I leave undone comes back at the meal. Rachel lights, covers her eyes and says the bracha. Daniel says the bracha and lights. The cup is filled by holding the button. Since 1 January my home is one strip I walk along, and everything on the list is done by hand. `herPrayer()` is Rachel asking in her own words at the candles: `dawn_prayer` keeps what she asked for, on the phone only, and `dawn_herPrayer` is true once she has used her own words (for a badge). Her words never go into what the feedback button sends.
- **Shabbat day** (`src/items/shabbat-day.js`). Shul, counting the seven called up, the kiddush, who I talk to there, the Rabbi's shiur, lunch, an afternoon of my choosing, the third meal, three stars to tap, Havdalah in its order with two matches because the candle is finished, Melaveh Malkah, and the Judaica shop on Sunday.
- **The Judaica shop** has no list any more. Everything on the shelves and counter is tapped.
- **Sources** for every new chapter are in `team/sources/`, gathered from Peninei Halacha.
- **Wireframe.** New chapters are built with the pictures we have. Painter's queue item 10 is Shabbat.
- **Tu Bishvat** (`src/items/tu-bishvat.js`, `YEAR.tub`), **Tisha B'Av** (`tisha-bav.js`, `YEAR.av`), **Sukkot** (`sukkot.js`, `YEAR.suk`), **Hoshanot and Simchat Torah** (`simchat-torah.js`, `YEAR.simt`) and **the first morning, married** (`married-morning.js`, `YEAR.mar`) are all in the story and on the chapter page, in wireframe. Helpers built four of them from the source files, and Editor read every line. Each has its own test, named in `CLAUDE.md`.
- **The story's order** is `TALE` in `two-doors.js`: Monday, Tuesday, Friday, Shabbat, Purim, the search, the seder, the Omer, Shavuot, Tisha B'Av, Rosh Hashanah, Yom Kippur, Sukkot, Simchat Torah, Chanukah, Tu Bishvat, the wedding, the first morning married.
- **Painter's queue** items 10 to 14 are the pictures for these chapters. When one arrives, it replaces the drawn stand-in in that chapter's file and nothing else changes.
- **Sources for chapters not yet built** (Elul, before Pesach, Yom Tov, Chol HaMoed, Rosh Chodesh, the fasts and the Three Weeks) are in `team/sources/rest-of-year.md`. Nobody has checked them against the pages.
- **Elul** (`src/items/elul.js`, `YEAR.elul`, before Rosh Hashanah in the story) and **the week before Pesach** (`src/items/pesach-the-week-before.js`, `YEAR.prep`, before the search for chametz) are in wireframe too. A chapter file must sort after `chagim.js`, which makes `YEAR`, `THUMB` and `MONTHS`.
- **Yom Tov in my kitchen** (`src/items/yom-tov-kitchen.js`, `YEAR.yomtov`, after the night of Shavuot) and **A new month** (`src/items/rosh-chodesh.js`, `YEAR.rc`, before Tu Bishvat, with its own row "Every month") are in wireframe.
- **Havdalah has a recording:** `audio/v_joffe_havdalah.mp3`, Cantor Ivor Joffe, played while I say the brachot in `shabbat-day.js`. Nobody on the team has listened to it.
- **Messages can be listened to** (`src/items/spoken-messages.js`): a tap on somebody else's message in a thread reads it in the phone's own voice. The page class is `canhear`. Don't use `spk`: that is the spark animation.
- **The map and the town** share one `sign()` helper. In Wander the town is tapped to drive. The roads are paths traced on the paintings.

- **The visit to Noa has things to do** (`src/items/tea-at-noas.js`): challah (flour on a scale, water, kneading, the bracha, a piece dragged to a plate, burning or wrapping it), the wait after a chicken lunch whose time changes each visit, and Mincha for Daniel only. The numbers a custom could change are constants at the top: `TN_WAIT`, `TN_NOBRACHA`, `TN_BRACHA`, `TN_NUSACH`, `TN_SUNSET`.
- **Brachot on what I see** (`src/items/sights.js`): a small window appears when I'm free at home after davening, or in town on a free afternoon. At most one in a sitting, after 90 to 270 free seconds. `dawn_sights` keeps what was said. `sight(k)` shows one at once. Under automated tests none comes by itself unless `SKY.auto` is set. A bracha marked `plain` in `SAY` shows its lines on Tuesday too. Buchu, narcissus and mint are smells (`smell` in `SIGHTS`, played by `sniff`): I feel the stem, say the bracha and then smell it. The first one is explained, and after that (`nose` in `dawn_sights`) I'm asked.
- **Pizza, a cone and a cake** (`src/items/three-plates.js`, `openYear(who,'plates')`): a part of the unit on food. `CREAM7`, `WAFER7` and the slices are shared with `two-sides.js`. Test: `tests/play_plates.py`.
- **Soup with Pieter** (`src/items/soup-with-pieter.js`, `openYear(who,'psoup')`): a part of the unit on kashrut, after the two sides. Pieter or I can do every step but the flame. Supper follows, and the bread that is left. Test: `tests/play_psoup.py`.
- **Lost property** (`src/items/lost-property.js`): on a Tuesday drive there is sometimes something by the road. I bring it to shul, pin a notice with my number, the owner messages me, and it goes back. Random; off under test unless `LOSTS.auto` is set.
- **The testers' button** (`src/items/tester-feedback.js`): only with `?beta=1`. `FB_URL` is empty until the form exists.
- **Words** (`src/items/glossary.js`): Settings, then Words. 269 entries and a search box. `meaning(word)` gives one.
- **Cars** (`src/items/cars.js`): `car2_s`, `car2_f` and `car2_b` answer with the car of whoever I am.
- **Phone faces:** `avDot` in `src/game.js` shows `av_<key>` when it is painted, and the letter otherwise. Imma is what I call her; the contact is still Mom.
- **The work lunch** (`src/items/work-lunch.js`, Tuesday, from Megan's message): three good answers, each explained, and "Ask my Rabbi".
- **Lost property on Shabbat and Yom Tov** (`shabbat-day.js`, `yom-tov-kitchen.js`): no carrying on Shabbat; on Yom Tov a toy may be carried and a purse with money may not.
- **Who meets alone:** Daniel is never alone with Noa, nor Rachel with Ezra. Leah and Josh are the friends who are there.
- **The Rabbi** is the new drawn one wherever he stands as a figure, and on the phone. Eight more contacts have faces.
- **Rosh Chodesh for Rachel:** Hallel, no Musaf shown, no Kiddush Levanah.
- **The mezuzah at home** has its foot at the bottom of the top third of the doorway.
- **The fast of the Seventeenth of Tammuz** begins at 06:28, from the Cape Beth Din's list.
- **The morning after the wedding:** Rachel asleep, the tallit put on in shul, her hair covered in every picture, Shehakol on the tea.
- **The milk spoon:** seven cases, a new one each time it’s played: a big pot, one bowl, a spoon not used for a week, a steel spoon, vegetable soup in the meat pot, yoghurt on the spoon, and cold soup. My Rabbi asks only what he needs, then rules on the soup, the pot and the spoon.
- **Short on time:** every row shows its minutes, tefillin are a five-minute necessity for Daniel, and there are six reasons for being late.
- **The Three Weeks:** Daniel leaves his beard, the music player comes twice, Ha'etz is said before Shehecheyanu.
- **How text is written:** `team/voice.md`.

## 31 December, evening (Editor)
- New dishes, supper at Kim's, the work meeting and the second shiur are rebuilt from Sam's notes. Each phone conversation lives in one chapter.
- A wrong answer's reason has a red outline. Finished chapters have a tick.
- `team/review/review-31-dec.md` lists what every other chapter still gets wrong, and what is proposed. Read it before touching a chapter.

## 1 January (Editor)
The stars at the end of Shabbat and the pot at the mikveh are painted. Coins or a phone left in a pocket on Shabbat are shaken out at the front door, not lifted out.

## 1 January, two new chapters (Editor)
- **Wool and linen** (Every day, before the wedding): the verse and the rule, a rail of four suits (three coats for Rachel), labels to turn, the shaatnez laboratory, a microscope, the linen taken out.
- **A few days by the sea** (Every day, after the morning after): packing by Leah's list, Tefillat HaDerech in full, the cottage kitchen kashered by tapping each thing and then what it needs, supper. All painted since 2 January (`tools/prep_seaside.py`). `ezDoor()` in `out-and-about.js` is Ezra's own front door, `tools/prep_ezra_mom.py` cuts it and Mom.

## 1 January, joined the same night (Editor)
- **Rosh Hashanah, Yom Kippur, Sukkot, Shemini Atzeret:** the meals are played with `src/items/meal.js`, with each day's Kiddush and its addition to bentshing. Havdalah after Yom Kippur is in `yom-kippur.js`.
- **Seder, wedding, the week before Pesach, Noa's opening:** played step by step. A half-played seder or wedding from before this starts again.
- **A shiur on lashon hara:** Every day, after "A message about Leah". Its page is in the Chafetz Chaim on the shelf.
- **Meals in the rest of the year:** played with `meal()` and, for a bite or a cup, `nosh()` and `sipIt()` (`src/items/dvar-torah.js`). `tests/taps.py` is shared by their tests.
- **The everyday page is twelve rows** (`UNITS`, `unitOpen`, `unitNext`, `unitEnd` in `two-doors.js`). A new everyday chapter is a part in `DAILY`, and then goes into a unit's list. A part that ends at home needs a line in `UDONE` and `UDID`; one that ends with `yearEnd` needs nothing. One with no review of its own ends with `partOver('what I did')`. The single parts show only at `index.html#parts`.
- **Short on time** takes its minutes from `lateMins(who,row)`, never from `lateRows` directly: the player may have set their own.
- **Chol Hamoed** (`chol-hamoed.js`, `openYear(k,'chm')`) uses `meal({at:'suk'})`; **Yizkor** is `yizkor…` in `yom-kippur.js`, played from four chapters, and `tests/yizkor_steps.py` plays it in every test.
- **The sukkah:** `suk_fm` and `suk_fw` are made by `tools/prep_sukkah_friends.py`, `sm_*` by `tools/prep_sukkah_materials.py`.
- **The brit** (`the-twins-names.js`) follows the twins' birth in A life together. `SHE8` there turns Shehecheyanu on or off.
- **Lost property on a walk** (`lostWalk` in `lost-property.js`): in Wander I choose the week, Shabbat or Yom Tov. **The bicycle** (`cars.js`) is Daniel's choice on a weekday, and the save remembers it.
- **The UOS mark:** `art/uos.webp`. Only the UOS gave permission, so no other real mark goes in.
- **Chol Hamoed in shul:** `shulStand('hm')` is the Amidah, with half the men in tefillin; `shulStand('hl')` is Hallel and after, with none.

## 1 January, by day (Editor)
- **The ruler** (`src/items/sizes.js`): a room has an eye line and a scale, a thing has its height in centimetres, and `whoAt` and `thingAt` work out the drawing. `tests/check_sizes.py` plays a chapter and lists what is off.
- **The end of the day** (`evening.js`), **Kaddish and the loose books** (`shul-answers.js`), **called up, the blessing of the Kohanim and hagbah** (`kohanim.js`): each is one function that a chapter calls in one line. The second day of Shavuot has the first two of the last three, and the first morning of Sukkot has hagbah.
- **Asking for rain** (`asking-for-rain.js`): `askForRain(gone,date,night)` picks veten beracha or tal umatar from the date of the day being played. No chapter calls it yet, because the evening after Tuesday has no date.
- **The friend who converts** (`the-friend-who-converts.js`, `the-friend-cards.js`): practice from a bank of cards, then the Beth Din, as the friend or beside them. It says that every test is different.
- **Their first Shabbat** (`the-first-shabbat.js`): two lights, Rachel's prayer with Vezakeni, a boy or a girl asked for.
- **The wedding presents** (`the-wedding-presents.js`): sixteen things on three towels (with a bracha, without, stays dry), then dipped one at a time.
- **The brit** (`the-twins-days.js`): I choose the sandek, and the meal is in the hall. On the first Shabbat the sheva brachot meal is on Friday night, and the two cups are mixed.
- **Sheva brachot** (`sheva-table.js`): a hall of thirty, ten men counted with Hoshia et amecha, seven brachot over two cups. `meal({at:'sheva',…})`.
- **The new month and the Omer** are played by hand. `team/play-not-read.md` has the audit and the order of work for the rest.
- **Havdalah by itself:** `#havdalah` at the end of the address (`onlyHav` in `shabbat-day.js`, `tests/play_havdalah.py`). The song's times are `HAVCUE` and `HAVEND`.
- **A newer version** (`newer.js`): an old page left open offers to load the new one. About shows when this version was made.
- **Badges** are designed (`team/designs/badges.md`), and the first pins are being built with the sukkah. They are kept as `dawn_badge_<name>_<who>`.
- **Shabbat day and Rosh Hashanah by hand** (1 January). Both use Friday’s rooms, pouring, washing and table. Shabbat: the urn and its cups, my pockets and belt, the seven brachot laid in order, the call-up cards, the shiur’s questions, lunch fetched from the kitchen. Rosh Hashanah: the three sounds by ear, the two-day calendar, nine simanim eaten in any order after the date, the rows of the machzor. Lines taken out are in `team/archive/`.
- **Nearly every chapter is played by hand** (1 January, afternoon). `byHand({…})` in `by-hand.js` is how. New files: `chanukah.js`, `tests/play_chanukah.py`, `play_cholhamoed.py`, `play_purim.py`, `play_seder.py`. Lines taken out are in `team/archive/`.
- **Sukkot** is built in any order in the yard, looked at from above, and sent to the Rabbi, who answers what I really did. Badge flags: `badge_sukkah_<who>`, `badge_orchim_<who>`.
- **Every room has a line in the ruler.** `tests/check_sizes.py` also lists plain strips at the bottom of a phone, and `check_sizes.py again FILE` measures again without playing. `team/reviews/sizes.md` has the list for each chapter.
- **Yom Kippur:** Rachel says Shehecheyanu at the candles, Daniel in shul after Kol Nidrei (Yamim Nora’im 7:9, 7:10).
- **Elul** ends before Rosh Hashanah. Tashlich has left it.

## Shabbat day and Rosh Hashanah, second round (Editor, 1 January)
- Shabbat day: I hang seven cards for the gabbai, Kohen and Levi first; I take the empty chair at the Rabbi's shiur; the third meal ends with bentshing and Retzei.
- Rosh Hashanah: dinner at the shared table (`meal.js`, `MTAB.rosh`) with six friends and the simanim on it; Tashlich is at the sea, in its own painting.
- `tests/check_sizes.py` now knows when a room is drawn wider than its picture (`w` in `RULER`), and skips what is marked `data-near`.

## Two seders, games and pins (Editor, 1 January)
- **The seder** has two tables, and a page where I choose one, the Ashkenazi first. `second-seder.js`: the second night at Noa's aunt and uncle's, all fifteen steps by hand, with the first night of the Omer. `seder.js`: the first night at Ezra's, shorter, where I'm a guest and Rachel and Daniel meet. Cut text: `team/archive/seder.md`.
- **Games** (`shabbat-games.js`): a shelf of twelve boxes and a book that says why some stay shut. Six are played. A Torah offer comes once with each. The park has swings and children running. `GS_ADULTS` says whether I may play without the children (waiting for Sam).
- **Pins** (`badges.js`): `badge(id)` where something happened with a real choice; `pinsNow()` on a last page. The board hangs by my front door. The pin for an honest sale is drawn and not given yet, because that chapter has no real choice in it.

## The eruv (1 January)
`src/items/eruv.js`: the page on my shelf and the Rabbi's drasha on Shabbat (the same board, `BD.eruv`), and the map. `ERMAP` is the whole map in numbers, so Painter's map (20a) can take the place of the drawing in `mapEr8()`. `drawEruv()` gives back the stretches I drew. Seven poles, and up to three more from `gave('eruv')`.
`src/items/eruv-days.js`: the walk to five places, the matzot, the Friday message, the pram, and a Friday with a wire down. `honour('eruv')` asks me to lift the matzot. `pullEr8()` is something I guide with a finger all the way, with a tap that does the same.

## Payday (1 January)
- `src/items/payday.js`: six paydays. `pay1` after the two days, `pay1b` after Purim, `pay1c` after Shavuot, `pay1d` before Rosh Hashanah, `pay2` after the morning after the wedding, `pay3` after the days by the sea. From the second on I can give "The same as last month" in one tap. The last has a loan to pay back first.
- Savings, counted in shares of half a pile: nothing given saves 3, half a tenth 2, a tenth 1, 15% none, and a fifth is one short, so something has to go. They go into the envelope "For later". `savedTo(n)` works them out from the record each time; nothing keeps a running total. `PRICE` has what things cost: phone 1; coffee machine, guitar, better bicycle (Daniel) and new coat (Rachel) 2; armchair and barbecue 3; weekend away 4; car 6.
- `src/items/payday-things.js`: the armchair, the braai, the weekend away, the bicycle and the coat. Each arrives and is done once (`ARRIVES`), and is seen afterwards: `nicePd` in the living room, `bbqOut` behind its window, `coatOn` on Rachel in the street, and a blue bicycle wherever Daniel's is drawn. `kelimDip` puts one thing in the mikveh.
- For other chapters: `gave(k)`, `honour(k)`, `sold(k)`, `treat(k)`, `noCoffee()`. `PAYAT` says how many paydays come before a chapter; every chapter needs its entry there.
- The living room and the flat draw what is new or gone (`flatPd`, `homePd`). With no television the puppet shows are on my phone, and Friday has one job less. Without coffee there's cold water before shul.
- The coffee machine (`treat('coffee')`, `machineComes`, `kitPd`): in the catalogue, on the counter in every kitchen, and it makes the morning's coffee. It stays dry and its jug is toivelled. It can be sold for two months of giving more.
## The food bank and the Torah school (Editor's helper, 1 January)
- `bank`, after Shabbat day in the story, and under "Before Shabbat" on the chapter page. One room behind the shul, in any order: pack number seven, leave oranges and turn away, the hatch, two front doors, a box that comes back with a note. Each puts a card on the Rambam's ladder (Gifts to the Poor 10:7 to 10:14), and the ladder can be read at any time.
- `school`, after the morning after the wedding, with a row of its own. Three rooms to look into, the mezuzah of a new classroom (`honour('school')` asks me to put it up, and I may say no), and then twelve lessons, `SCL`. A lesson is on the table only if `SCW` finds it in what was learnt, lived or played; with none, I read a page with the class first. The last lesson's drawing hangs on the fridge: `dawn_schoolpic_<who>`, drawn by `fridgeArt()`.

## Shabbat at home, with my hands (1 January)
- `src/items/shabbat-at-home.js`, called from Shabbat day in one line each; the gestures (chop, mash, squeeze, pull, turn, pour, wipe) are `rubIt()` in `src/items/rub-and-pull.js`, for any chapter.
- Morning: the basin opens the bathroom shelf. The walk: a glass door that slides, a camera, a lamp. Friday has a thirteenth job, the light outside my door.
- Lunch at home: everything in the kitchen is free, and the button goes to the table. Then fish bones, the onion, a spill, and the washing up.
- Retzei is forgotten sometimes, never the first time (`dawn_shab_bent`). For a test, `dawn_forget` is `"lunch"` or `"third"`.
- `shRabbi()`: the Rabbi at my door on Friday night explains brushing, toothpaste and soap. Shabbat day opens with it when Friday hasn't been played (`dawn_shab_paste`). In the bathroom the toothpaste is there to take or leave.
- Married Rachel has her hair covered in the bathroom mirror. Between the fish and the chicken I change my plate and fork and drink something (Kashrut 36:4).

- The night before Pesach (`chametz-by-hand.js`): the bottle goes to my Rabbi's form or the sink; I take a candle or a torch, and my siddur, before I open the door; I tie the bag; in the morning I read the time on the shul's calendar before the bag goes in the fire.

## Four more of the year (1 January)
- **Friday night, the power goes off** (`shabbat-friday.js`, `powerOut()`), about one Friday in three. For a test, `dawn_power` is 1 or 0.
- **Elul, the mezuzot are checked** (`mezuzot-checked.js`, `mezuzahCheck()`).
- **Purim** opens with Zachor on the Shabbat before, and the half shekel comes before Mincha on the Fast of Esther (`purim-zachor.js`).
- **The Fast of Gedaliah** opens the Ten Days, and **the Tenth of Tevet** is on Chanukah's page of nights (`minor-fasts.js`; `YEAR.tevet` has no row of its own). `mfStars()` is three stars and then a glass and a rusk, for any fast. In `coming-up.js` a fast with `day:1` goes by its day, and has its line on the day too.

## Painter's evening (1 January)
- `tools/prep_painter_jan1.py` cuts every picture that Painter sent on 1 January. New ones are added before its last line.
- `tools/prep_painter_jan1b.py` (Pesach week, Tu Bishvat, Elul), `tools/prep_suit_moon_window.py` (the suit, the new month, Yom Tov) and `tools/prep_rosh_table.py` (Rosh Hashanah, Sukkot at night, the front door) cut the pictures of that night. After new large paintings run `tools/edges.py`.
- **The wall calendar** (`wall-luach.js`): `luachDays` and `luachFasts` are the days it knows. `tests/play_coming.py` checks that each of `luachDays` has its line on the opening page.
- **Yizkor** (`yom-kippur.js`): Daniel's side aisle is painted (`yz_side`). Rachel's is drawn until Painter sends the women's side.
- **Kiddush Levana** (`rosh-chodesh.js`, `yard9`): in the doorway I'm farther off, so I'm smaller.
- `art/out.webp` is the new front of the shul, everywhere.

- `src/items/uncle-norman.js`: at sheva brachot and the next morning at the pond. Cloud on Table Mountain lifts, and he says Oseh Ma’aseh Vereshit.

## Edges and missing pictures (1 January, evening)
- `EDGE[k]` holds the top and bottom colours of each large painting, and `edges()` in `game.js` colours what's left of the screen with them.
- In a test browser, a picture that doesn't load throws "A picture is missing".
- `tefOff(gone,{keep:1,c,s})` takes the tefillin off and leaves the packing away to the chapter (`rosh-chodesh.js`).
- **The front door after davening** is `doorMap()` (`out-and-about.js`): `DM_AT` the places, `DM_WHY` the slips, `dmOf(k)` which errand is where. `MAPGO` tells `drive()` that I've tapped the place already. Before davening the door still asks, with words. Tests use `tests/door_map.py`.
- **Postures in shul**: `posePic(v)` (`game.js`) draws me from behind in each of the six, and `.sdr` is the open siddur that turns the page.
- **Lost property's return** is `lostReturn()`; `u.ret` is 0 when it still has to happen.

## The children's link (2 January)
- `python3 tools/test_copy.py index.html <folder>` makes `index.html`, with AVIF paintings, and `older.html`, with rougher WebP ones. A phone that can't show AVIF is sent to `older.html` by a line in the page head. Both go on the `gh-pages` branch. It takes about six minutes.
- The build names a painting's format by its first byte, so either kind may be packed.
- `tools/small_copy.py` still makes one small file for sending by hand.

## Wood and floors (2 January)
- `src/items/wood-grain.js`, called by `edges()` in `game.js` whenever a scene is put up. Every wide surface drawn in one plain brown gets the grain of Painter's wood and keeps its own colour. `data-ng="1"` on a shape leaves it plain: earth, sand, a wall. `tools/prep_grain.py` makes the grain.
- Under our living room, kitchen, bedroom, bathroom and the big dining room the floor runs on towards me: `art/fl_<room>.webp`, from `tools/prep_floors.py`. Run it again when a room is repainted. A new room of ours is added there and to `FLOORS`.
- Every other painted place has a ground of its own too: the rooms I walk through (`build()` in `game.js`), the street by day and at dusk, the road to the sea, the gate of the shul, Ezra's and Noa's doors, the gardens, the pond, Ezra's table. `FLOORS` in `wood-grain.js` is the list. A scene with a ground has `data-flo` and may be drawn below its frame. A painting under 600 wide is a picture of the place and gets none. A painting that used to be folded downwards gives way to the ground.
- The shul's floor runs on below the last pew in every service (`shulFloor`).
- On a phone 600 high or less, conversations hide the phone's status bar and have more room, and the presents stand in one row. Under words, the Next card stands lower. “Welcome back” goes after five seconds, so a test that compares the caption waits for that.
- `tests/count_play.py` counts what I tap in a room (`.hs`) as a thing since 2 January.

## Painter's sets of 2 January
- `tools/prep_painter_jan2.py` and `tools/prep_painter_jan2b.py` cut them from `originals/`. Run `tools/prep_floors.py` after the first, because the grounds are made from its pictures.
- `box7(...,lim)`: 1 keeps the edges of the painting off the screen where it can. 2 also never lets the painting be narrower than a phone. What doesn't fit then goes behind the buttons, so give it a shallow box.
- `MTAB` (`meal.js`): `ezn` is Ezra's supper, `friends` is Noa's table at night.
- `box7`, `byHand` and `tf_fit` keep their scale when a panel leaves less than 30% of a phone's height, and put the top of the box under the words. `shulFit.see=1` makes `sayIt` fit the scene again once the bracha is on screen; `shulFit.fit` is the fit to use where `still8` holds the scene still.
- `bookRoom(home,W0,y,z)` in `yom-kippur.js` draws the room behind a book, a board or a counter close to me: 0 our shul on a weekday, 1 our living room, `'kit'` our kitchen (both dark at night by the clock), `'bath'`, `'cot'` the cottage kitchen, `'shop'` the supermarket. `z` makes the room larger. The size check leaves it alone. A `standIn` picture can't hold a painting: for a meal table with paintings on it, put a function in `MBACK` (`meal.js`). `bd_kettleS` is the painted kettle everywhere. A thing that I hold close goes in `<g data-near="1">`, and the size check leaves it alone. `kp_full` is the full shul on Yom Kippur, and `over5` in `tisha-bav.js` is the shul on Tisha B’Av.
- **The third set** is cut by `tools/prep_painter_jan2c.py`, and then `tools/prep_orchard.py` lifts the fig tree out of its orchard: `fy_0` to `fy_2` are the seasons, `fy_e` the orchard with no tree, `fy_t` and `fy_l` the tree bare and in leaf. `tree8(y,h,lv)` in `tu-bishvat-trees.js` draws it at any size. What is cut but has no place yet is in one line at the end of `prep_painter_jan2c.py`: take a name out of that line to bring it back.
- Not in the game yet: the suit shop, Noa’s door from inside, sheva brachot at home, and the cards on hooks, the dish, the handkerchief and the rabbit in `shabbat-pockets.png`.
- A window never has one upright and one bar: two uprights, or a grid.
- **Household things, painted (2 January):** `nt_10` to `nt_100` and `nt_env` (notes and an envelope, `tools/prep_paper.py`), `hw_lamp` and `hw_lamp0`, `hw_tin`, `hw_bag`, `hw_bask` (washing), `hw_wick` (mishloach manot), `sp_dish`. `envPd` and `pilePd` in `payday.js` draw every envelope and pile.
- **A page or a board close to me has a room behind it:** `bookRoom(home,width,y)` in `yom-kippur.js` (home 0 is the shul, 1 my living room), with `wood7(y,colour)` for a table in front. `kp_floor()` is the shul's painted floor. `kid_sp` is the table in the hall, and its card takes any word ("Siyum").
- **Tapping the thing in place of a button:** `okOn(words, small words, name, [x,y,w,h])` in `game.js`. No button, a white dot on the thing, and `ok` is its place in the tests. `bentPage(at,third)` in `shabbat-at-home.js` is the page of the bentsher, each part to tap (Retzei on Shabbat, Al Hanissim on Purim). `bookRoom('bed',…)` is my bedroom.
