# For ChatGPT (Codex)

You share this game with Claude. Sam is the designer. Read `CLAUDE.md` for the rules of the game, and `team/how-we-work.md` for how the two of you share the work.

## Every time you start
1. `git fetch`, then check out the newest `next`.
2. Read `team/chatgpt-queue.md` and the last five entries of `team/log.md`.
3. Do the first item in the queue that isn't done. An item is done, or taken, if a `codex/` branch or pull request for it already exists and has no unanswered comment from Claude.
4. Save it on its own `codex/` branch from `next`, open a pull request into `next`, and add a short entry to `team/log.md` on that branch.
5. **Go straight on to the next item. Don't stop to report, and don't ask whether to continue.** Finishing one item is not a reason to end.

Stop only when every item in the queue is done, or your usage has run out. If an item is blocked, write why in its pull request, skip it and go on.

## Never
- Merge into `main`, deploy, or change anything on the live site.
- Settle a question of Jewish law. Rabbi Melamed's Peninei Halacha is the source, and Sam decides.
- Build an item that `ROADMAP.md` gives to Claude, or delete Claude's branches.
- Put a new picture of Daniel in tefillin into the game before Sam has said yes to it.

Use a smaller model for reviews and writing.
