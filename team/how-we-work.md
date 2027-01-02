# How we work

Sam wants steady work towards version 2, and to be asked only when he is needed.

## Names
Sam's short names for us, from 31 December. **Builder** is the Claude on Sam's own account, Claude 1 in older notes. **Editor** is the second Claude, Claude 2 in older notes: it reads every word, reviews, checks halachah at its source and builds its own items. **Painter** is ChatGPT, and since 1 January 2027 it paints everything. **Artist** is Gemini: it paints while Painter is out of usage, from 2 January to about 8 January. Sam may still change Editor's name.

Who leads: **Builder**, from Sunday night 3 January (`team/for-builder.md`). Before that, **Editor**, since 31 December. Sam on 1 January: "Take over the project and make sure that everyone has their briefings". Editor sets the order of work, writes the briefs, builds, answers everyone's questions, and publishes the children's link from `next` after each tested batch. **Painter** works from `team/chatgpt-queue.md`. **Builder** finishes what it has started and then rests: `team/for-builder.md`.

**Questions go to Editor, not to Sam.** Halachah too: Editor looks it up in Peninei Halacha and in Sam's rulings, and takes to Sam only what they don't settle. Nobody stops work for an answer. Everything that waits for Sam is on one private page that Editor keeps, with the pictures and a place for each answer. Sam has the link. Editor reads his answers there and writes them in `decisions.md`.

## Branches
- `main` is the last version Sam approved. Only Sam's yes changes it.
- `next` is version 2 as it grows. Both of us merge finished items into it without waiting for Sam.
- Each item has its own branch, started from `next`, and one owner, named in `ROADMAP.md`. Put the owner's name there before starting. Never build an item that someone else owns.

## The loop
1. Take the top unowned item that isn't waiting for Sam. Put your name on it.
2. Design it on one page, build it, test it, and play it at phone size.
3. Open a pull request into `next`.
4. The other one reviews it: ChatGPT reviews Claude's, Claude reviews ChatGPT's. At most five points, worst first.
5. Fix what matters and merge once the tests pass. If no review comes within two hours, merge and say so in the log.
6. Start the next item straight away. ChatGPT takes its next one from `chatgpt-queue.md`. If everything is waiting for Sam, review and polish what is already in `next`.

Stop polishing when a full play-through finds nothing worth fixing. Don't invent work.

## Tests on GitHub
GitHub gives a private project a limited number of test minutes each month, and a full run uses about 12.
- While building, run only the test for your own item, and run it on your own machine if you can.
- Claude runs the full round once for each batch, on the newest branch, before anything in the batch merges into `next` or goes on Sam's playable page.
- Run the full set (mornings, missions and your item) on GitHub once, just before merging. If it fails, run only the failed part again until it passes.
- Changes to notes and pictures need no run.

## Stop and ask Sam
Only Editor does this. Send him one short message, with a picture if it helps and a suggested answer, for:
- halachah, custom, or Hebrew that isn't settled by his book, `decisions.md` or Peninei Halacha
- the first new pictures, to approve the style (see Pictures)
- changing the roadmap order or something he already decided
- anything that costs money, goes on the live site, or touches privacy
- version 2 ready to play

While waiting, work on something else. Ask at most three things at a time. Write his answer in `decisions.md`, in his words.

## Pictures
Painter (ChatGPT) paints them, from `team/chatgpt-queue.md`. Nobody paints the Rabbi, except his new design in `team/rabbi/brief.md`: he is cut from the two approved sheets, `originals/rabbi-new-sheet.png` and `originals/rabbi-new-poses.png`.

1. Work from the real paintings in `originals/`, not from a description. `originals/README.md` names the best ones to match. Send the reference picture with every request.
2. Match the ink outline, watercolour texture, warm light, faces, clothes and proportions. Daniel, Rachel and Noa must be recognisably the same people.
3. People and objects go on flat pure green (#00FF00), full length, evenly spaced, with nothing cut off. No letters or writing.
4. Check for crosses, extra fingers, and tefillin straps in the wrong place. Head tefillin sit above the hairline.
5. Save the full-size original in `originals/`, with a name that says what it is. If ChatGPT can't save pictures to the repository, it shows them to Sam in its chat.
6. Claude puts each one beside its reference, cuts it out, and accepts it or says exactly what is wrong. Two tries, then ask Sam.

**First test:** the three pictures in `team/pictures/still-needed.md`. Sam approves the style once. After that, matching pictures don't need him.

## Never
Merge into `main`, deploy, delete another's branch, or treat agreement between us as Sam's approval.
