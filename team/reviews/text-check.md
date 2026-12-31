# Every word, read against Sam's writing guide

Claude 2, 31 December.

**What I read.** All the text a player sees, on `claude/the-wedding` (#159) at `7758f8c`: `src/content.js`, `src/game.js`, `src/head.html` and the 34 files in `src/items/`. That is about 3,200 lines of words.

**Against what.** Sam's own writing guide, which is private. This repository is public, so I name each rule in a few words of my own and quote nothing from it. `team/writing-guide.md` came second.

**What I found.** The text is in good order. There are no banned words and no American spellings, and long dashes appear in one place only. About fifty lines need a change, and most of them are one fault: the game says "you" in a few places where everything round it says "I".

**What I left alone.** Hebrew, transliteration, translations of tefillot, quotations, every line that states a halachah, and Fred Lessing's story. Where one of those read badly, it is in the list for Sam near the end.

**What happens next.** Nothing in `src/` changes until #159 is merged. Then I make the clear ones, in one small pull request for each group of chapters. No test looks for any of the old words: I searched `tests/` for each one. The line numbers below are from `claude/the-wedding`.

## Ten for Sam

These are the ones I'm least sure of. Each has what I'd do.

**1. Who is speaking: "I" or "you"?** Nearly every line is Daniel or Rachel saying "I". The card that ends a day, the shul chapter, the note card and the hint line say "you" instead, and some cards mix the two ("You practised with Daniel" above "Other things I can try").
I'd say "I" everywhere, and let the game speak to the player only at the two ends of a day: "Open your eyes" and "Let's start the day together" at the start, and "You woke the dawn." at the end. The lines this would change are marked ① in the tables.

**2. May my own telling be funny?** The game's rule is that the narrator is never funny. People in the game may be: Noa, Ezra, Daniel and the jeweller all have good lines. But in the wedding the joke is sometimes in my own telling: "It takes a while. Number twelve is about soup." "There's one sandwich. We're very fair about it." "Making us happy is their mitzvah, and they're very good at it." "I meet everyone I know. Nobody asks why I'm running." There are two more elsewhere: "Noa has made falafel, and most of it stayed round" (Yom HaAtzmaut), and "One of them hops" (the Pesach puppet show).
The wedding is for the children, so Sam may want these as they are. If so, I'd write in the wording notes that the wedding and the puppet shows are the exception. If not, my plainer words are in the tables, marked ②.

**3. Yom HaShoah, the community's ceremony** (`omer.js:77`). "Some of the names have the same surname, one after another." and then, alone on its line, "A family."
The short line is there for effect, on the most serious evening in the game. I'd fold it in: "Some of the names have the same surname, one after another: a whole family." The other ending, "Neither of them lets go.", says something I see, and I'd keep it.

**4. The end of the seder** (`seder.js:107`). "Ezra's family ate rice and beans, and I kept the Ashkenazi custom. We sat at one table."
It is a tidy closing line. I'd make it one plain sentence: "Ezra's family ate rice and beans, I kept the Ashkenazi custom, and we all sat at one table." Sam may like it as it is.

**5. Rosh Hashanah, the neighbour who greets me** (`rosh-hashanah.js:32`). "…after Mussaf. A smile says enough."
A tidy closing line again. I'd write "…after Mussaf. I smile instead."

**6. The Omer, the morning after I forgot** (`omer.js:68`). "The night has gone, but the day hasn't."
A neat contrast. I'd write "It's day now, and I can still count."

**7. Two openings in my dvar Torah.** "I expected a list of rules, and I found a lion." (`shul-bookcase.js:11`) and "I remember to be thankful when I'm hungry. I forget when I'm full." (`dvar-torah.js:10`).
Both are neat contrasts, and both are how a person really starts a dvar Torah. I'd keep the lion, because it is what happened, and loosen the second: "When I'm hungry I remember to be thankful, and once I've eaten I forget."

**8. The Omer, my forty-nine days** (`omer.js:152`). "Forty-nine days. These are mine."
Two short sentences for effect. I'd write "These are my forty-nine days."

**9. The Rabbi's own sayings** (`shiur-what-kind.js:32`). "Then keep it, and keep asking." and "Those are often the hardest to do."
The notes say a teacher's words come from a real, named source. Everything else the Rabbi says has one. These two are his own, and they are shaped like sayings. The Rabbi is now Sam himself, so they are his to write or cut.

**10. The end of the seder, about Noa** (`seder.js:107`). "Noa had nowhere to go for seder, and I invited her."
It reads as credit to me. I'd say what happened to her: "Noa came with me, and they made room for her."

**Sam's answers, 31 December.** 1: "Fine", so "I" everywhere except the two ends of a day. 2: "let's try some jokes", so the lines marked ② stay as they are. 3 to 10 are mine to decide, and I'll make them as written above.

## The clear ones, by chapter

### The mornings: Monday and Tuesday
| Where | The words now | My words | The rule |
|---|---|---|---|
| `content.js:30` to `38`, the choices under "Which part of my morning?" | "your eyes opening", "the floor under your feet", "shoes on your feet", "your first steps", "covering your head", "cold water on your face" | "my eyes opening", "the floor under my feet", "shoes on my feet", "my first steps", "covering my head", "cold water on my face" | The player is "I". The question above them already says "my" |
| `content.js:26`, after a match at the window | "What was the first thing you saw today?" "What did getting dressed make you ready for?" "What did your shoes make possible for you today?" | "What was the first thing I saw today?" "What did getting dressed make me ready for?" "Where can I go today, now that my shoes are on?" | The player is "I". A plain verb in the third |
| `game.js:117`, the basin | "Your hands are already clean." | "My hands are already clean." | The player is "I" |
| `game.js:127`, the open Chumash | "You've learnt some Torah this morning." | "I've learnt some Torah this morning." | The player is "I". Line 270 already says it this way |
| `game.js:131`, the kettle | "For water, I'd like a cold glass from the tap." | "For now I'd like a glass of cold water from the tap." | It sounds wrong aloud: the water is cold, not the glass |
| `game.js:193` | "Let's finish at home." | "I'll finish at home." | The player is "I" |
| `game.js:492` and `493` ① | "Tap Hint whenever you'd like some help." | "Tap Hint for help at any time." | The player is "I" |
| `game.js:429`, the button under Monday's card | "Tuesday, on your own" | "Tuesday, on my own" | The chapter list already calls it "Tuesday, on my own" |
| `game.js:429` ① | "You practised with Daniel", "You found on your own", "You found with some help" | "I practised with help", "I found on my own", "I found with a hint" | The player is "I". "Other things I can try" is on the same card |
| `game.js:60` ①, the lists on that card | "your own shopping", "washing your hands" | "my own shopping", "washing my hands" | The player is "I". "asking my Rabbi" is in the same list |
| `game.js:434` and `435` ①, the note card | "A note to yourself", "What stayed with you?", "Only this browser keeps your notes.", "This browser wouldn't save your note. You could copy it somewhere else." | "A note to myself", "What stayed with me?", "Only this browser keeps my notes.", "This browser wouldn't save my note. I can copy it somewhere else." | The player is "I". The buttons below say "Save my note" and "Look back at my notes" |

### Shacharit in shul
| Where | The words now | My words | The rule |
|---|---|---|---|
| `game.js:462` ① | "You have your siddur, and everyone is davening together." | "I have my siddur, and everyone is davening together." | The player is "I" |
| `game.js:462` ① | "At each part of davening, choose what to do: stand, sit, bow and so on." | "At each part of davening, I choose what to do." | The player is "I". The buttons show the choices, so the list isn't needed |
| `game.js:466` ① | "What do you do?" | "What do I do?" | The player is "I". The Amidah's own card already asks "What do I do before these words?" |
| `content.js:53` ①, two of the six buttons | "Cover your eyes", "Up on your toes" | "Cover my eyes", "Up on my toes" | The player is "I" |
| `game.js:470` ① | "You davened together with everyone." | "I davened together with everyone." | The player is "I". The line before it says "I've finished davening with everyone." |

### The bookshelf, the second shiur and Short on time
| Where | The words now | My words | The rule |
|---|---|---|---|
| `bookshelf.js:38`, the card when I close a book | The heading "Back to the kitchen", over the button "Go to Noa now" or "Pack the dishes" | "Now I know how". Keep "Back to the kitchen" for the two foods, where it is true | It says something that isn't so |
| `shiur-what-kind.js:10`, my dvar Torah | "You can ask any mitzvah five questions…" | "I can ask any mitzvah five questions…" | The player is "I". The other dvar Torah lines say "The Torah says" or "I" |
| `short-on-time.js:2` | "28–30 minutes", and the five other ranges | "28 to 30 minutes" | No long dash. The game already writes "Orach Chaim 671 to 676" |

### The year
| Where | The words now | My words | The rule |
|---|---|---|---|
| `seder.js:104` | "We fill the third cup, and bentch over it." | "We fill the third cup, and say Birkat Hamazon over it. At home we call that bentching." | A term is explained once and then used. "Bentch" is never explained, here or in Purim |
| `seder.js:107` | See 4 and 10 above | | |
| `rosh-hashanah.js:32` | See 5 above | | |
| `omer.js:68`, `77`, `152` | See 6, 3 and 8 above | | |
| `television.js:47`, the Chanukah show | "They come back to the Temple." | "They come back to the Beit Hamikdash." | One name for one thing. The seder and the wedding say Beit Hamikdash |
| `omer.js:97` ② | "Noa has made falafel, and most of it stayed round." | "Noa has made falafel, and there's plenty of it." | The narrator isn't funny |
| `television.js:64` ② | "So Hashem sends plagues on Egypt. One of them hops." | "So Hashem sends plagues on Egypt. One of them is frogs." | The narrator isn't funny |

### The wedding
| Where | The words now | My words | The rule |
|---|---|---|---|
| `the-wedding.js:66` ② | "It takes a while. Number twelve is about soup." | "He reads me all forty." | The narrator isn't funny |
| `the-wedding.js:148` ② | "There's one sandwich. We're very fair about it." | "There's one sandwich, and we share it." | The same |
| `the-wedding.js:156` ② | "Making us happy is their mitzvah, and they're very good at it." | "Making us happy is their mitzvah." | The same |
| `the-wedding.js:85` ② | "I meet everyone I know. Nobody asks why I'm running." | "I meet everyone I know on the way." | The same |
| `the-wedding.js:64` ② | "So that's who my neighbours could hear." | I'd keep this one. It is what she would think | |

Everything people say aloud in the wedding stays as it is.

## Lines I may not change, for Sam

| Where | The words now | What I noticed |
|---|---|---|
| `rosh-hashanah.js:32` and `41` | "Shanah tovah" | Sam's guide keeps set greetings in their usual spelling, which would give "Shana tova" |
| `content.js:9` and `55` | "Elokai Neshamah" and "Elokai Neshama" | Two spellings of one name. The second is on the Voices page only |
| `yom-kippur.js:49` and `content.js:13` | "Hear, Israel" and "Listen, Israel" | Two translations of the same verse |
| `yom-kippur.js:53`, `omer.js:96`, against `seder.js:12` and `omer.js:82` | "Next year in Jerusalem." and "Pray for the peace of Jerusalem.", against "Next year in rebuilt Yerushalayim!" and "the museum in Yerushalayim" | One city has two names. The seder and the wedding say Yerushalayim |
| `purim.js:33` | "Men and women are equally obligated." | It states a halachah, in a lawyer's words. Perhaps "This mitzvah is for men and women alike." |
| `purim.js:34` | "I send at least two kinds of ready-to-eat food to at least one friend. I give at least one gift to each of at least two poor people, enough for a meal." | "At least" four times in two sentences. Perhaps "I send two kinds of food, ready to eat, to a friend. I give a gift, enough for a meal, to each of two poor people. I may do more." |
| `the-night-of-shavuot.js:6` | "The Sages say we learn best what our heart wants to learn." | No source is named. I think it is Avodah Zarah 19a |
| `the-night-of-shavuot.js:26` | "The Sages say it was written to teach us how great the reward for kindness is." | No source is named. I think it is Ruth Rabbah 2:14 |
| `the-wedding.js:110` | "They carry candles, for a life full of light." | A reason for a custom, with no source, and a little sweet |
| `rosh-hashanah.js:6` | "the day of judgment" | British spelling is usually "judgement", but "Day of Judgment" is common in print. I'd leave it |

## For the glossary

The glossary is Claude 1's. These terms are used and never explained: bentch (the seder and Purim), ma'aser (the food fund), machzor (Yom Kippur), Mussaf (Rosh Hashanah), mishloach manot (Purim, where the book calls it "two kinds of giving"), korech (in the seder's book, before its step), and tefillah chagigit (Ezra's message on Yom HaAtzmaut).

## Not in the game, but people see it

`head.html:7` is the description that a search shows. It says "You wake in a dark bedroom", and "a first look at a shul level". It is out of date. It can wait for the next deploy: "A tap-to-play game about ordinary Jewish life in Cape Town: a morning at home, shul, friends and the chagim. Every scene is a hand-painted watercolour."

## Read, and nothing to change

Tefillin. Breakfast and the two foods. The milk spoon. The phone: the food fund, Leah, Kim, and the morning messages. Noa's mezuzot and her rooms. New dishes. The dvar Torah, apart from the one line above. Tea with Noa. The supermarket and my own shopping. The meeting at work. Selling my desk. The Rabbi's first shiur. The visit to shul and its bookcase, apart from the lion. Chanukah. The search for chametz. Purim, apart from the book's two lines. Yom Kippur. The night of Shavuot, which already says chavruta. Fred Lessing's story, which I read and didn't judge. The chapter list, the luach and the clothes.
