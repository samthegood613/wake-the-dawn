# How we work

Sam wants steady work towards version 2, and to be asked only when he is needed.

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
6. Start the next item straight away. If everything is waiting for Sam, review and polish what is already in `next`.

Stop polishing when a full play-through finds nothing worth fixing. Don't invent work.

## Stop and ask Sam
Send him one short message, with a picture if it helps and a suggested answer, for:
- halachah, custom, or Hebrew that isn't in his book or in `decisions.md`
- new pictures (collect them into one list)
- changing the roadmap order or something he already decided
- anything that costs money, goes on the live site, or touches privacy
- version 2 ready to play

While waiting, work on something else. Ask at most three things at a time. Write his answer in `decisions.md`, in his words.

## Never
Merge into `main`, deploy, delete another's branch, or treat agreement between us as Sam's approval.
