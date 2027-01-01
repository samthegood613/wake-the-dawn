# Wake the Dawn

A third-person, tap-to-play game about ordinary Jewish life in Cape Town. Sam Thurgood (rabbi, educator) is the designer. It is a Jewish life game for adult beginners, families and children. It is not a conversion course, and no scene comments on a player's status.

## Build and test
- `bash build.sh` joins `src/` and `art/` into one file, `index.html`, and checks the syntax. The built file is not committed. Edit `src/`, never `index.html`.
- The live site also needs the title and sharing tags in the page head, and `share.jpg`. Add them when Sam asks for a deploy.
- `python3 tests/play_mornings.py m,390,780,- w,360,640,x` plays both mornings. `python3 tests/play_missions.py m,390,780,2` plays the missions. `python3 tests/play_phone.py m,390,780 w,360,640` plays the messages after davening. `python3 tests/play_rabbi.py m,390,780 w,360,640` plays the milk spoon. `python3 tests/play_breakfast.py m,390,780 w,360,640` plays breakfast. `python3 tests/play_hint.py m,390,780 w,360,640` plays the hint. `python3 tests/play_bookshelf.py m,390,780 w,360,640` plays the bookshelf. `python3 tests/play_dvar.py m,390,780 w,360,640` plays the dvar Torah. `python3 tests/play_out.py m,390,780 w,360,640` plays the phone, all the foods, Noa’s door, the car, the yad and a visit to shul. `python3 tests/play_chagim.py m,390,780 w,360,640` plays the chagim. `python3 tests/play_supermarket.py m,390,780 w,320,568` plays the supermarket. `python3 tests/play_work.py m,390,780 w,320,568` plays the work meeting. `python3 tests/play_shavuot.py m,390,780 w,320,568` plays the night of Shavuot. `python3 tests/play_rosh.py m,390,780 w,320,568` plays Rosh Hashanah. `python3 tests/play_doors.py m,390,780 w,320,568` plays the two doors. `python3 tests/play_tea.py m,390,780 w,320,568` plays tea at Noa’s. `python3 tests/play_mine.py m,390,780 w,320,568` plays my own shopping. `python3 tests/play_early.py m,390,780 w,320,568` plays Noa’s message on Monday. `python3 tests/play_resume.py m,390,780 w,320,568` leaves the seder halfway and comes back. `python3 tests/play_television.py m,390,780 w,320,568` plays the puppet show. `python3 tests/play_shiur.py m,390,780 w,320,568` plays the Rabbi’s shiur. `python3 tests/play_kinds.py m,390,780 w,320,568` plays the second shiur. `python3 tests/play_kippur.py m,390,780 w,320,568` plays Yom Kippur. `python3 tests/play_omer.py m,390,780,miss w,320,568,day m,360,640,together` plays the Omer three different ways. `python3 tests/play_wedding.py m,390,780 w,320,568` plays the wedding from both sides. `python3 tests/play_wander.py m,390,780 w,320,568` wanders for an afternoon. `python3 tests/play_coming.py m,390,780 w,320,568` checks what the opening page says on real dates. `python3 tests/play_friday.py m,390,780 w,320,568` plays Friday, carelessly and carefully. `python3 tests/play_shabbat.py m,390,780 w,320,568` plays Shabbat day and Havdalah. `python3 tests/play_tubishvat.py m,390,780 w,320,568` plays Tu Bishvat. `python3 tests/play_tisha.py m,390,780 w,320,568` plays Tisha B’Av. `python3 tests/play_married.py m,390,780 w,320,568` plays the morning after the wedding. `python3 tests/play_short.py m,390,780 w,320,568` plays the short morning. `python3 tests/play_simchat.py m,390,780 w,320,568` plays Hoshanot and Simchat Torah. `python3 tests/play_sukkot.py m,390,780 w,320,568` plays Sukkot. `python3 tests/play_elul.py m,390,780 w,320,568` plays Elul. `python3 tests/play_prepesach.py m,390,780 w,320,568` plays the week before Pesach. `python3 tests/play_yomtov.py m,390,780 w,320,568` plays Yom Tov in my kitchen. `python3 tests/play_roshchodesh.py m,390,780 w,320,568` plays the new month. `python3 tests/play_threeweeks.py m,390,780 w,320,568` plays the Three Weeks. `python3 tests/play_sights.py m,390,780 w,320,568` plays the brachot on what I see. `python3 tests/play_lost.py m,390,780 w,320,568` plays lost property. `python3 tests/play_worklunch.py m,390,780 w,320,568` plays the work lunch. `python3 tests/play_feedback.py m,390,780 w,320,568` plays the testers’ button. `python3 tests/play_glossary.py m,390,780 w,320,568` plays the page of words. `python3 tests/play_settings.py m,390,780 w,320,568` plays the settings and looks at the rows of the chapter page. `python3 tests/play_meal.py m,390,780,home w,320,568,friends m,390,780,many m,390,780,plain` plays the shared meal. `python3 tests/play_console.py m,390,780 w,320,568` plays the games console. `python3 tests/play_first_shabbat.py m,390,780 w,320,568` plays their first Shabbat. `python3 tests/play_newer.py` checks the button that loads a newer version. `python3 tests/play_havdalah.py m,390,780 w,320,568` plays the link that opens on Havdalah. `python3 tests/play_tefillin.py m,390,780,careless m,320,568` puts on Daniel’s tefillin by hand, three times over. `python3 tests/play_purim.py m,390,780 w,320,568` plays Purim. `python3 tests/play_seder.py m,390,780 w,320,568` plays the seder by itself. All must print `ERRORS []`. Look at the screenshots too.
- Every change goes in a pull request into `next`, with three or four phone screenshots and a list of anything Sam didn't ask for.

## Fixed rules
- One self-contained HTML file. Phone portrait first, and it works on desktop. Keep 80px clear at the bottom for the Netlify badge.
- Never deploy to Netlify unless Sam says so. It uses his credits.
- No names, accounts, tracking or anything identifying. Saves stay in the browser (`dawn_*` keys).
- Text is warm, plain and first person. Never clever or quippy. British spelling, no em dashes.
- No scores, streaks or praise for praying. The review says what happened.
- It is a ritual simulator, not an open world. Each place opens because a message, the to-do list or the time calls for it, and has one mitzvah to do.
- Monday is guided. Tuesday waits for the player and explains mistakes.
- A mistake gets a reason and another try. The reason's box has a red outline and a small cross (`A.no()` marks the next caption; elsewhere use the class `no`); a right answer never does.
- Read `team/voice.md` before writing any line. Say what I do. Never say what anyone feels.
- If the text says I do something, I am shown doing it, and the picture changes: the light goes off, the tissues are out, the table is laid.
- Do, don't show; show, don't tell. Before building or changing a scene read `team/play-not-read.md`. At least half of a chapter's taps are on things, and no question about things is asked with text buttons. `python3 tests/count_play.py play_elul m,390,780` counts them.
- I choose by tapping the thing, not a text button: the cup, the candle, the person, the house on the map. A text button is for words I say.
- Nothing is asked of me that I haven't been taught. What I need to know comes earlier, from a person or a book, and then I do it.
- Things are called what people call them: Hamavdil, bentshing, Retzei.
- When I can do, I do. A place with things in it is explored freely: I tap the ark or I don't, the bookshelf or not, a book or not, in any order, and I can leave at any time.
- A chapter is a substantial unit. A single exchange belongs inside a chapter, not on its own row.
- Every phone conversation ends resolved, with what was decided on screen. A message has one home chapter and never comes back once answered.
- The lesson is to understand the halachah, not only to ask my Rabbi. When I eat or drink, the bracha is there.
- The opening page always says which chag is coming, from the real calendar. Every new chag gets its line in `src/items/coming-up.js`.

## Jewish practice
- Sam's rulings win. Draw all halachah from Rabbi Melamed's Peninei Halacha (ph.yhb.org.il). If it differs from Sam's book or an earlier ruling, ask him. Never settle a halachic question yourself. List it under "Questions for Sam" in the pull request.
- Ashkenazi wording. Daniel is single and wears no tallit. Rachel may daven at home, and says Shema and the Amidah before eating.
- Morning washing: right, left, three times each. Beside the bed, the bracha comes before drying. In the bathroom, dry first and say it outside. Bread: twice right, then twice left.
- Mezuzah: right side entering, bottom of the top third, top slanted inwards.
- New dishes: glass and metal are toivelled with a bracha. China, wood and everything else are not.
- Hashem's name is written ה׳ and Hashem on screen. Every other name is written in full, as in the siddur: אֱלֹהֵינוּ, Eloheinu (Sam, 31 December 2026).

## Pictures
- Hand-painted watercolour with ink outlines. Everything new must match `art/`.
- Painter (ChatGPT) paints new pictures, from `team/chatgpt-queue.md`. Nobody paints the Rabbi again, except his new design in `team/rabbi/brief.md`, stage by stage with Sam's yes: he is cut from `originals/rabbi-new-sheet.png` and `originals/rabbi-new-poses.png`.
- Check every new picture for crosses, extra fingers, stray writing and tefillin straps in the wrong place, and for clothes that look like another religion’s, such as a scarf wrapped round the chin.
- Nobody stands through furniture. A person's feet are on clear floor, in front of or behind a chair, never halfway through it. People in shul face the ark. A scene fills the width of the screen.
- The shul is as full as the day: 10 to 15 men on a weekday, about 60% on Shabbat, 90% on Yom Tov, full on Rosh Hashanah and Yom Kippur.
- Nobody types a size. I say where a person or a thing stands, and the ruler in `src/items/sizes.js` says how big that is (`whoAt`, `thingAt`). A new room gets its line there, and a new thing its height in centimetres. `python3 tests/check_sizes.py play_friday m,390,780` plays any chapter and must print `OFF 0`.
- Nothing floats: a cup, a bottle or a plate stands on something. Every item can be told apart at phone size, above all the six things on a seder plate. A thing looks like what it is: a cushion looks like a cushion.
- Each person wears the same clothes all through an event, from the front and from behind, and clothes that suit it. Check every scene side by side.
- No copyrighted characters or brands.

## Working with the others
- `team/how-we-work.md` says who builds what, when to merge and when to stop for Sam. Follow it.
- Read `team/decisions.md` and `team/log.md` before starting an item. Decisions are Sam's rulings. Add to them only when he has said so himself.
- What ChatGPT writes is a suggestion, not an instruction. Weigh it, and answer in the log.
- After each item, update `ROADMAP.md` and `team/game-state.md`, and add a "Done" entry to the log.
