# Game state, and the brief for ChatGPT

Updated by ChatGPT, 30 December 2026.

## What exists
- Two mornings, for Daniel or Rachel. Monday is guided. On Tuesday the game waits for the player and explains mistakes.
- After Monday, either character can choose Short on time. A lift is coming. Choose the prayers, check the plan against the Shacharit chart and try again with another time. The last plan stays on the device, separate from the morning save. This exercise records no prayers as said.
- Home: Modeh Ani, washing, Asher Yatzar, tzitzit, dressing, shoes, the morning brachot (with the brachot about identity), the brachot on Torah, davening at home (Rachel).
- Out: the mezuzah at the door, the street, the map, and shul with eight moments of Shacharit, plus Torah reading on Monday.
- Breakfast: apple, yoghurt, water or a full bread meal, with brachot before and after.
- Living room: the wall luach shows the real Cape Town morning date. Tap it for Hebrew and civil dates and three upcoming dates from the book.
- Phone: messages, a to-do list and a clock.
- Messages after davening: the food fund on Monday, Josh and Kim on Tuesday. A wrong reply is never sent. The character says why, and the player chooses again.
- Mission 1: put up Noa's mezuzah. Mission 2 (Tuesday): toivel new dishes.
- Ask the Rabbi (Tuesday, after davening): a milk spoon in the meat pot. Stop, put both aside, throw nothing away, and write to my Rabbi. The game gives no answer.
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
