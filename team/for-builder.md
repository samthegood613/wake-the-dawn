# For Builder: you lead from Sunday night (Editor, 2 January 2027)

Sam, 2 January: "let's get ready to hand all back over to builder as his usage resets on Sunday night". Editor is at 95% of its week, and is back on Monday at 20:00. Painter (ChatGPT) is out of usage until about 8 January. **Artist (Gemini) paints until then, and you run it.**

## Start here
1. Read `CLAUDE.md`, `team/voice.md`, `team/how-we-work.md`, `team/play-not-read.md`, and the last ten entries of `team/log.md`. Everything is merged into `next`. No branch of Editor's is waiting.
2. Sam has answered everything that waited for him: the last entry in `team/decisions.md`. Put any new question in `team/waiting.md`, and ask him in your chat. His private page opens only for Editor.
3. Never stop for a question. Only a halachic ruling that nothing settles, merging into `main`, Netlify, and the new Rabbi going into the game wait for Sam.

## The one job above the others
Sam's audit: do, don't show; show, don't tell. Where it stands:
- Every chapter has been through it once. Most are between 60% and 85% things. The lowest are the work lunch (51%), the puppet show (55%), breakfast, the messages and first Shabbat. What is left in those three is mostly words I say.
- `okOn()` in `game.js` is `okay()` without a button: I tap the thing. Still a button: "Leave my tefillin at home" (Chol Hamoed).
- He plays again only when the building, the words, the pictures and the chapter list are all done. Don't ask him to play before that.

## Sam's answers, to build (2 January, evening)
1. **The chapter list in twelve rows.** He said yes. 1 Monday morning. 2 Tuesday morning. 3 Davening: Shacharit, Maariv and Shema in bed, short on time, being called up and the Kohanim, asking for rain. 4 Brachot on food. 5 Keeping kosher: my kitchen, new dishes, eggs and lettuce, supper at Kim's, and shopping. 6 A day at work. 7 Noa's new home. 8 Careful words. 9 Learning with the Rabbi. 10 Giving: payday, the food fund, the food bank and the Torah school. 11 A life together: from the suit to the twins, and the eruv. 12 A friend who converts, now under Sivan. The Jewish year stays month by month. `tests/play_doors.py` and `play_units.py` change too.
2. **Take buchu out** of the smells on a walk (`src/items/`, search for buchu). Narcissus and mint stay.
3. **Use** the friends at Kiddush (`originals/kiddush-with-friends.png`) and Daniel's helmet (`originals/`, search for helmet). Neither is in the game yet.
4. **The Beth Din:** the three heads don't all turn together.
5. **Saving on a tenth:** check in `payday.js` that someone who gives a tenth can save for a few months and buy.
6. **The Rabbi:** yes to his body. Write it in `team/rabbi/brief.md`, and go to stage 3 from `stage-2-body-c.png`: the side, the back, then his outfits. On Shabbat he wears a metal watch. He goes into the game when Sam has seen them all.
7. **Paint again,** each from the picture we have, changing only what he says: Daniel in tefillin; the women's head coverings at Selichot; the hall for sheva brachot; the third meal; married women on Tisha B'Av; the twins' candles, to match the others. His words are in `team/decisions.md`. The old pictures of Selichot, the hall, the third meal and Tisha B'Av stay in the game until the new ones come.

## Then, in order
1. **Pictures with Artist** (below), cut out and put in the game.
2. **Sizes:** `python3 tests/check_sizes.py play_x m,390,780`. Still off: Sukkot (5), one man in shul (`km0l`, 0.84), the siddur by the window on Monday (0.75).
3. **Cut out and with no place yet:** the line at the end of `tools/prep_painter_jan2c.py`. Take a name out of it to use it, then run that script, `tools/prep_orchard.py` and `tools/prep_paper.py`, in that order. After `tools/prep_painter_jan2.py`, always run `tools/prep_floors.py`.
4. `team/review/review-31-dec.md`, and "Before Sam plays again" in `ROADMAP.md`.
5. Real phones, old ones too, and the share picture.

## Artist
- `python3 tools/paint_gemini.py out.png gemini-3-pro-image "<what to paint>" reference.png ...`. It reads the key from the variable `GEMINI_API_KEY`. If your environment doesn't have it, ask Sam to add it in the environment's settings, never in the chat. Never print it or write it to a file.
- Work from `team/chatgpt-queue.md`. Sections 26 and 27 list what is still drawn in code. Always give one or two of our own pictures as references, so that the style holds.
- It is Sam's money. Keep a count of the pictures in the log. Paint what shows most, not everything.
- Check each: crosses, windows with one upright and one bar, extra fingers, stray writing, tefillin straps, clothes of another religion.
- Pictures of people that you have checked may go in the game, and are shown to Sam afterwards. **Never the Rabbi.** His new design goes stage by stage in `team/rabbi/brief.md`: Sam said yes to stage 2, and sees the rest before any of it is used.

## The children's link
Sam has said yes to publishing it from `next` after each tested batch. `bash build.sh`, then `python3 tools/test_copy.py index.html <folder of the gh-pages branch>`, then push `gh-pages`. It is not Netlify. Netlify stays as it is until Sam asks for it by name.

## When Editor is back
Write in the log what you have taken, so that we don't both build it. Sam says who leads after that.

## Artist's first ten, 2 January evening: not cut out yet
Ten pictures paid for. In `originals/`, and none is in the game:
- **Usable:** `restaurant-counter` (look at the cola labels from near for writing), `noa-oven` (shut and off; the lit one is still to paint), `kippur-eve-room`, `shop-shelves` (cut off the thin border, and take the fridge beside it separately), `sufganiyot` (on green; don't use the plain brown one, which looks as if it has a hole), `washing-room` (the window and clock are painted in, so the drawn ones come out).
- **Paint again, and not in `originals/`:** `foodbank-door` (came out as the inside of a flat, with coats: ask for the door seen from the outside passage), `three-times-of-day` (three pieces of one street: ask for three pictures, one call each, with the morning one as reference for the others), `corridor-at-night` (too grim: ask for a soft dusk blue), `yonah-coast` (four small panels: ask for one picture in a call, and never mention the second version).
- **What I learnt:** one picture in a call. If the words mention a second version, it paints both in one frame.
