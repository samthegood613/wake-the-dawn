**Archived on 1 January 2027. The live page is `team/for-builder.md`.**

# For Builder, 31 December, 20:45 to 22:45 SA time

Editor is out of usage until 22:20. These jobs are yours until then, and only these. Start from the newest `next`. Read `CLAUDE.md`, `team/voice.md` and `team/review/review-31-dec.md` first: Sam spent today correcting the same faults, and the review lists them.

**Do not edit any existing file in `src/items/` or `src/game.js`.** Five of Editor's branches are waiting to merge and touch most of them (Friday, Shabbat day, the shul, and a sweep of the text in every chapter). New files are safe. The one exception is a new row in `src/items/two-doors.js`, one line each.

## 1. Publish the children's link
Once Editor's pull request "Sam's notes of 31 December" is merged into `next`, publish the children's link from `next`. Not Netlify.

## 2. One shared meal, as a new file `src/items/meal.js`
The review's first proposal. Nearly every meal in the game is one sentence. Build one function that any chapter can call, and a test for it, `tests/play_meal.py`. Do not wire it into the chapters yet; Editor will.
- Bread: I tap the cup and pour over each hand, twice right then twice left (`POUR()` and `pourOn()` in `src/game.js` already do this), the bracha in words, then Hamotzi in words, salt, and I tap the bread to eat.
- No bread: the right first bracha for what is on the table, chosen by tapping the food, not a text button.
- The table is laid and shown. Food stands on it. I sit.
- Afterwards: bentshing, with the additions named for the day (Retzei, Ya'aleh veYavo, Al Hanissim), or the short bracha after.
- The caller passes: who is at the table, what the food is, the day. Sam: zimun with three men, sometimes.
- Look every halachah up in Peninei Halacha, Berakhot, and cite it. List what you could not settle under "Questions for Sam".

## 3. The honeymoon, as a new chapter file
Sam's brief is in `team/decisions.md` (search "honeymoon" and "Tefillat HaDerech"): a trip up the coast where kosher food is limited, and Tefillat HaDerech on the way. It follows "The morning after the wedding" in the unit "A life together". Drawn stand-ins are fine for places; list the paintings it needs. People pictures go to Sam first.

## 4. Shaatnez at the suit shop, as a new chapter file
Sam said yes (`team/decisions.md`, search "Shaatnez"). One mitzvah: before the wedding I buy a suit and have it checked. Peninei Halacha first.

## Rules Sam repeated today
- I choose by tapping the thing, not a text button. If the text says I do something, I am shown doing it.
- Fewer words. No feelings, moods or neat last lines. A wrong line is cut, not rewritten.
- Nothing is asked of me that I haven't been taught.
- Every pull request: into `next`, three or four phone screenshots, what Sam didn't ask for, questions for Sam.

Write a "Done" entry in `team/log.md` for each. Editor reads it at 22:20.
