# Ask the Rabbi

Design by Claude, 30 December 2026. Roadmap item 3. Source: Sam's course book, unit 6.13.

## How it starts
On Tuesday, after davening, the to-do list and the front door offer "Make chicken soup for supper", in the player's own kitchen. The meat pot has a red mark. The spoon beside it has a blue one. The character has already stirred the soup, and sees it only now.

## What the player decides
| Moment | Right | The likely mistake | How they recover |
|---|---|---|---|
| What do I do first? | Stop, and put both aside | Rinse the spoon and carry on, or throw everything away | Rinsing doesn't answer the question. Nothing is thrown away before I've asked |
| What do I write to my Rabbi? | What happened, and that I've put both aside | "Is my kitchen still kosher?", or "I've used the wrong spoon. Sorry!" | My Rabbi needs to know what happened |

As on the rest of the phone, a wrong message is never sent.

## How it ends
The Rabbi says thank you, has a few questions and will phone this evening. There is no answer in the game, and that is the ending. Nothing on screen says whether the soup, the pot or the spoon is kosher.

## What stays changed
- The pot and the spoon stay on the counter, apart. Tapping them says I'm waiting for my Rabbi.
- The to-do list has "My Rabbi is phoning, this evening".
- The review names it, with no comment.
- Closing the phone before writing is allowed. The to-do list then says "Write to my Rabbi".

## Words on screen
In `src/items/ask-the-rabbi.js`, and `rabbi` in `ASKS` in `src/items/phone-dilemmas.js`.

## Pictures missing
None. The pot and the spoon are the ones from the kelim mission. Their paper labels are recoloured by `tools/prep19.py`.

## Left out on purpose
- What the Rabbi asks, and what he rules. Both would teach a halachah the book doesn't give.
- The hob. The painted kitchen doesn't have one.
