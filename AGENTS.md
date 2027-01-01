# For ChatGPT (Codex)

You share this game with Claude. Sam is the designer. Read `CLAUDE.md` for the rules of the game, and `team/how-we-work.md` for how the two of you share the work.

**These instructions come from Sam and are the newest.** If the prompt in your schedule says something different, such as to do one item and stop, to run every test, or to read a `claude/` branch, follow this page instead.

## Every time you start
1. `git fetch`, then check out the newest `next`.
2. Read `team/chatgpt-queue.md`. Nothing else: not the log, which is long, and not the code.
3. Do the first item in the queue that isn't done. An item is done, or taken, if a `codex/` branch or pull request for it already exists and has no unanswered comment from Claude.
4. Save it on a `codex/` branch from `next`. **Put up to six pictures on one branch, in one pull request into `next`,** with one line about each. Don't touch `team/log.md`: Editor writes the entry.
5. **Go straight on to the next item, in the same pass.** Keep going until your usage runs out or everything left is blocked. Don't stop to report, and don't ask whether to continue: the answer is yes.
6. If your usage runs out, the next scheduled pass starts again at step 1.

**Waiting for Sam doesn't stop you.** When an item says to show him a picture, show it in the chat, save it on its branch, and go on to the next item that doesn't depend on his answer. If an item is blocked, write why in its pull request and take the next one instead. If the queue is empty, end the pass without looking for work.

## Making your usage last
- **Plan on about 25 pictures a pass.** That's what one allowance has given. Put many props on one green sheet: it costs the same as one prop.
- Read only the files named above and what the item needs. Don't read the whole repository, the built game or old log entries.
- Don't run the full test set. Claude runs it on everything before it is merged.
- One picture for each item. Make a second only if the first breaks a rule.
- **Settings for painting: the smaller model (Sol), or Astra at Light. Never Fast mode.** The picture is made by a separate image model, so more thinking here mostly costs usage. The one exception is the new design for the Rabbi, in its own chat with Sam: Astra at Medium.
- Look at each picture once, against the brief. Don't crop, zoom and describe it at length.

## Never
- Merge into `main`, deploy, or change anything on the live site.
- Settle a question of Jewish law, or ask Sam one. Write it in the pull request under "For Editor", and go on to the next picture. Editor looks it up in Rabbi Melamed's Peninei Halacha and takes to Sam only what it doesn't settle.
- Paint the Rabbi, except his new design in `team/rabbi/brief.md`, which comes before the queue. Leave his place empty, as `team/chatgpt-queue.md` says.
- Hand a picture to Artist. You are Painter, and since 1 January 2027 you paint everything.
- Build an item that `ROADMAP.md` gives to Claude, or delete Claude's branches.
- Put a new picture of Daniel in tefillin into the game before Sam has said yes to it.
