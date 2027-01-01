**Archived on 1 January 2027. The live page is `team/handover.md`.**

# Handing over to another Claude

For when Claude's usage runs out before the week does, and Sam opens this repository from another account.

**Start here, in this order:** `CLAUDE.md`, `ROADMAP.md`, `team/how-we-work.md`, `team/decisions.md`, the last ten entries of `team/log.md`, and the open pull requests. Nothing you need is only in a chat: if it isn't in the repository, ask Sam.

**You are "Claude 2" in the log and the roadmap.** Work goes on as before, with three rules added:
1. Put your name on an item in `ROADMAP.md` and push that change before you build anything. Never build an item that has another name on it.
2. Take an item over only when the log says it has been handed over. Then carry on from its branch.
3. You need your own hourly check. Each scheduled check belongs to one account, and doesn't move with the repository.

**Your first items, in this order** (31 December). They're chosen to use a stronger model well, and to stay out of the files Claude 1 is working in.
1. **Play the whole game from scratch and say what you'd change.** At phone size, both people, story and chapters. Not a list of faults: what makes it feel like a set of lessons, and what would make someone come back? Two pages at most, in `team/reviews/claude-2.md`, with your three strongest changes first. Read the two earlier critiques only after you've written yours.
2. **The night of Shavuot, rebuilt as something to do.** `team/designs/shavuot-more-to-do.md`, on the branch `claude/tablets` until it is merged. Sam: "it's text boxes on what to learn. Should be able to do more but I'm not sure what yet." Improve the design first, show Sam half a page, and build after he says yes.
3. **Not the wedding.** Sam wants it next, for his family, and its pictures are ready, so Claude 1 is building it (31 December, 01:25 UTC). After the critique and Shavuot, take reviews: Claude 1's pull requests, worst problem first. Read `team/designs/live-it-dont-recite-it.md` once it arrives with #155.

Claude 1 keeps: everything in review, tablets, the music, the glossary, Sukkot, and anything with Noa in it.

**Before you end a session:** push your branch, even if it is half finished, and say in the log what works, what doesn't and what comes next.

**The game stays one game.** Anything made for a particular school goes in its own place, agreed with Sam first. Nothing about real learners goes in this repository.

## Keep a list of what you've checked (Sam, 31 December)
"Other Claude should note what it checked and when new things come in it should check those but park what's already done."
- Keep the list in `team/reviews/checked.md`: the chapter, whom you played as, the pull request or date, and "fine" or a link to the point you raised.
- When something new is merged, check the chapters it touched, and nothing else. A chapter on the list stays parked until its files change.
- In flight on 31 December: the Omer is rebuilt in #155, and the wedding is on its way. Leave the old Omer, and check the new one when it arrives.

## Next job: read every word against Sam's writing guide in Notion (Sam, 31 December)
"Ask other Claude to run through all text against my writing guide." Do this once your critique is in, before Shavuot.
1. **The guide is Sam's own, the long Notion document you already use at work for his writing style.** Not `team/writing-guide.md`, which is only Claude 1's notes on this game's wording; read that second. This repository is public, so don't copy the Notion document into it, or quote from it: name the rule in a few words. If you can't open it, ask Sam. Then read all the text a player sees: `src/content.js`, `src/game.js`, `src/head.html` and `src/items/*.js`. Start from the branch `claude/the-wedding` (#159), which has the newest words, or from `next` once it is merged.
2. Write what you'd change in `team/reviews/text-check.md`, as a table by chapter: where it is, the words now, your words, and the rule. Only lines that break a rule or sound wrong aloud. Leave good lines alone.
3. Put the ten you're least sure of at the top for Sam, each with your suggestion.
4. Then make the clear ones, in one small pull request for each group of chapters, after #159 is merged. Search `tests/` for the old words, because some tests look for them. Claude 1 won't reword those files meanwhile.
5. **Leave alone:** Hebrew, transliteration, translations of tefillot, quotations, and any line that states a halachah. If one of those reads badly, list it for Sam. The same goes for Fred Lessing's story in the Omer, which he is checking himself.
6. Add the chapters you've read to `team/reviews/checked.md`.

## Sam's kashrut guide · 31 December
Sam says you have his kashrut guide from work, and that it has good things in it for this game. When you next stop between jobs, please write `team/data/kashrut-for-the-game.md`:
1. **Which hechsherim people meet in a Cape Town supermarket,** which he accepts, and anything he says to watch for. Our packets have invented stamps (a kite, a plain K, a leaf), and he'd like a real range.
   **The logos:** Sam says the guide has the actual ones, and he's happy for them to be used. Please save each as a clean picture in `originals/hechsherim/`, named by its authority, with a line in the list saying what it is and who stands behind it. ChatGPT or I will redraw them in the game's style.
2. **What he says about eggs,** and anything else done with my hands in the kitchen: rice, leafy vegetables, separate boards.
3. **Anything a beginner gets wrong** that would make a good moment in the supermarket or the kitchen.

This repository is public. Write it in new words and don't copy pages from the guide, name his workplace or include anybody's contact details. Where the guide and Rabbi Melamed differ, list both and leave it for Sam.
