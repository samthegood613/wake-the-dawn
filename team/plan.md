# The plan, and who has what

Written by Editor on 31 December, as project lead for now, because Sam asked for every outstanding task to be mapped and given out. Sam's rule sits over all of it: **when I can do, do. When I can't, show. When I can't, tell.** Dialogue is heartfelt, warm and plain, never quippy.

## How the work is shared
| Who | Best used for | Why |
|---|---|---|
| **Editor** (lead) | Mechanics and scenes, halachah from Peninei Halacha, the words, reviewing and merging | Has Sam's rulings and the sources in hand |
| **Editor's helpers** (smaller models, started and checked by Editor) | Running the test suites, searching the code, mechanical edits from a list, cutting pictures | Cheap and fast. Nothing of theirs goes in unchecked |
| **Builder** (the other Claude) | Playing the game cold and saying what a newcomer meets. Finishing its own open pull requests. One chapter at a time after that | A second mind that hasn't read Editor's reasoning. Little usage left until Sunday night, so reviews before building |
| **Painter** (ChatGPT) | Every new picture | The game's hand |
| **Artist** (Gemini) | New pictures, asked for by Editor, while Painter is out of usage. A second look at each new picture against the checks in `CLAUDE.md` | Can paint now, and gives fresh eyes on crosses, fingers, writing, straps |
| **Sam** | Rulings, playing, and anything that has to be heard | |

## How Editor works, so that several things move at once
Sam asked on 31 December whether work was really being split. It wasn't, enough. The rule since then:
- Whenever Editor starts building a chapter, three other things go out to helpers in the same step: the sources for the next two chapters, and one small fix that stands alone.
- A helper looks up halachah only in Peninei Halacha and saves what it finds in `team/sources/`, so that it outlives the conversation. Whoever builds reads that file and uses nothing else.
- Once a chapter exists as a pattern, the next ones are built by helpers from it, two at a time, each in its own copy. Editor reads every word and plays every one before it joins the branch.
- A test round never runs in the copy that is being built in.

## Now: the wedding (Editor, pull request #216)
| Task | Who | State |
|---|---|---|
| Rachel draws her path round Daniel, seven times | Editor | Built, in test |
| Daniel carries the ring to her finger and slides it on | Editor | Built, in test |
| Plain ring only; gold or silver | Editor | Next |
| A hora that circles the couple | Editor | Next |
| Food and its bracha, chosen, in the yichud room and at sheva brachot | Editor | Next, with drawn stand-ins until the paintings come |
| Choosing a dress, with a jacket for a sleeveless one | Editor | Waits for queue 6c |
| Flowers that show; parents, Gran, pole holders; witnesses; Uncle Norman's table; kneeling; back views; the jeweller | Painter, then Editor | Queue 6 |
| "Siman tov umazal tov" and a wedding score | Sam to send or approve a recording | Editor can't hear |
| Play it cold from both sides and say where it only tells | Builder | After #216 merges |

## After the wedding
| Task | Who |
|---|---|
| A married morning: Daniel davens in a tallit as well as tefillin. Tallit first, then tefillin, after Peninei Halacha | Editor, with a painting of Daniel in a tallit (queue 8) |

## Wander (Sam played it, 31 December)
| Task | Who |
|---|---|
| The page before Wander shows the old picture of Rachel, too big and facing the wrong way | Editor |
| Signs on the map's buildings; tap a place and the car drives there along the roads | Done, in #216 |
| The Judaica shop: look round the shelves and pick things up, with more there than I can buy | Editor builds the shelves; Painter's twelve things are queue 2 |

## Next: making chapters fuller (do, show, tell)
| Task | Who |
|---|---|
| The Omer: Zikaron BaSalon with Noa's book; flags and blue and white in shul | Painter (queue 7), then Editor |
| The night of Shavuot: more to do with my hands, less to read | Editor |
| A list, chapter by chapter, of every place the game tells where it could do or show | Builder, one chapter a session, into `team/reviews/` |
| The fifty rewordings from `team/reviews/text-check.md` | A helper, from Editor's list; Editor checks every line |
| The search for chametz inside the story, the night before the seder | Editor |
| Barchu: stand and bow, after Peninei Halacha | Editor |
| The game read against Sam's book, chapter by chapter | A helper finds the differences; Editor checks them and asks Sam |

## Builder's own
| Task | State |
|---|---|
| Pull requests #144, #145, #146, #170, #179 | Open. Builder brings each up to date with `next` or closes it. Editor reviews |
| The seder at Ezra's (S2 to S6) and the Friday evening | Wait for Painter. Builder builds, since the designs are Builder's |
| The Chanukah show and the Judaica shop | Builder, after the above. Shop pictures are queue 2 |

## The whole game, in wireframe first (Sam, 31 December)
Sam: "If chat is the bottleneck how about you even do the whole thing in wireframe and just pull in illustrations as we go?" So a chapter no longer waits for its pictures. It is built with stand-ins from the pictures we have, and Painter's work drops in afterwards.
| Chapter still to make | Who | Halachah from |
|---|---|---|
| Friday evening and Shabbat: candles, Kiddush, the meal, Havdalah | Editor | Peninei Halacha, Shabbat |
| The seder at Ezra's, where they meet (S2 to S6) | Builder, from its design | Pesach |
| Sukkot: the sukkah and the four species | Editor | Sukkot |
| Tisha B'Av | Editor | Zemanim 9 and 10 |
| Tu Bishvat | A helper, from Editor's outline | Berachot |
| A married morning, with tallit | Editor | Prayer |

## Settings and the rest
| Task | Who |
|---|---|
| About, Credits, Bigger words, Less movement, Share, Send a thought | Editor, once Sam says which |
| Voice notes read aloud | Waits for Sam's answer |
| Paying for the game | Put by until Sam picks it up. Nothing about it goes in this repository |

## Painter's order
1. Queue 6, the wedding: a kneeling, b flowers, d parents and pole holders, e witnesses, g food, h Uncle Norman's table, i back views, c dresses, f the jeweller.
2. Queue 7, the Omer.
3. Queue 5, the four chapter pictures, and a painted torch for the search.
4. Queue 1 to 4, as before.

## Tests that are not passing
- `play_omer.py`, the "miss" way, stops at Zikaron BaSalon. Editor hasn't yet found whether today's changes or the test caused it. Nothing touching the Omer merges until it prints `ERRORS []`.
