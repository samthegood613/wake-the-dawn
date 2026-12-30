# Music and sound direction

I reviewed the brief and the current browser audio implementation. I have not listened to a calibrated mix. The game already offers music, effects-only and silent settings. Keep those three options. Its continuous music has a useful warmth, but hearing the same pulse under a supermarket choice and a seder question makes those places feel alike. Use the same opening phrase in a few short cues, then leave room for the place and the people.

## Six cues and where to use them

| Cue | Sound and speed | Starts | Silence and room sound |
|---|---|---|---|
| **Dawn** | Felt-piano sound with one soft plucked bass note per bar, 66 bpm in 4/4. | Title and the first light in Monday, Tuesday and Short on time. | Play once each morning. Leave the cup, bath, breakfast and all spoken prayer on room sound. |
| **Out the door** | Warm nylon pluck and small upright-bass sound, 92 bpm in 4/4. | The first departure for the shops, work, Noa’s, an ordinary shul visit or the mikveh. | End on arrival, before a phone reply, office dialogue, desk sale or lookup. Give supermarket wheels and immersion their own audible space. |
| **The quiet house** | Soft felt-piano sound, spare open intervals, 48 bpm in 4/4. | An evening establishing shot, Omer calendar opening or the first view of the Chanukah window. | Stop before counting and candle blessings. Keep the chametz search almost silent after the opening. Use only room and sanctioned action cues around the shofar, Torah reading, davening, tefillin and night learning. |
| **Purim street** | Dry handclap sound and short round plucks, 112 bpm in 2/4. | On the day, at the first parcel or outdoor transition. | Stop before Megillah, gragger and table speech. Do not attach a jingle to gifts. |
| **At the table** | One nylon-string colour and a low sustained tone, 62 bpm in 4/4. | Approach to Ezra’s door or before a Friday invitation is accepted. Use it as an entry cue subject to Sam’s decision below. | Fade before greeting, Kiddush, story, spoken question or a shared song. Give the pour and the family their own space. |
| **Wedding arrival** | Paired plucked sounds and gentle bass, 78 bpm in 3/4. | A short arrival or transition when the scene and timing permit. Can return in a brief reprise when guests arrive for the twins. | Leave the ceremony, speeches, blessings and quiet endings clear. Any depicted dancing music should be handled as a separate approved use. |

For the bookshelf and dvar Torah use the page and voice. For Rosh Hashanah keep the shofar in front. For Shavuot the night room can speak through a page and nearby learning. For Tu Bishvat use table and fruit sounds. For guest and hosted Shabbat scenes default to the room until Sam approves the music treatment.

## Original eight-bar theme

In D major, 4/4, quarter-note beats. Octave numbers use middle C = C4. R is a rest. Each bar sums to four beats. The first two bars are the recognisable phrase. This is an original theme specified for the game’s existing note-based workflow.

| Bar | Chord | Notes and lengths in beats |
|---|---|---|
| 1 | D(add9) | A3 0.5, D4 1, E4 0.5, F#4 1.5, R 0.5 |
| 2 | Bm7 | D4 1, A3 0.5, B3 1.5, R 1 |
| 3 | Gmaj7 | B3 0.5, D4 1, A4 0.5, G4 1.5, R 0.5 |
| 4 | A(add9) | E4 1, B3 0.5, C#4 1.5, R 1 |
| 5 | D/F# | A3 0.5, D4 1, E4 0.5, F#4 1, A4 1 |
| 6 | Em7 | G4 1.5, E4 0.5, B3 1.5, R 0.5 |
| 7 | Gmaj7 | D4 0.5, F#4 1, A4 0.5, B4 1.5, R 0.5 |
| 8 | D(add9) | A4 0.5, F#4 0.5, E4 0.5, D4 2, R 0.5 |

Purim keeps the pitch order in bars 1–2, halves each duration and uses two 2/4 bars. Repeat once with a dry upbeat. At the seder let bars 1–2 sound only once, play the chord roots under them, and let the answering note decay at the door. For a quiet night put the two opening bars down an octave, play them slowly and leave several beats of room sound. For a wedding in 3/4, reshape bar 1 to A3 0.5, D4 0.5, E4 0.5, F#4 1.5 and bar 2 to D4 1, A3 0.5, B3 1.5. Answer in two more 3/4 bars with the close of the original melody.

## Traditional music and Sam’s decision

| Scene | Candidate | What I could verify |
|---|---|---|
| Chanukah | Ma’oz Tzur, German Ashkenazi melody family | Hymnary indexes the family as traditional. That does not identify a particular old score for this project. [Hymnary](https://hymnary.org/tune/maoz_tsur_hebrew) |
| Purim | Local Megillah cantillation, as the reader performs it | Establish the community’s reading with Sam. Use their own recording and permission. |
| Seder | Ezra’s family’s Mah Nishtanah | Ask for the version that belongs in this home. The traditional text alone does not establish the age or rights of a melody. |
| Friday night | The host’s Shalom Aleichem | Ask which melody they mean. There are several, including later settings. |

I have not verified a specific score or edition at least 95 years old for these four uses, so there is no traditional melody transcription here. The original cue should stay separate from any prayer melody.

**For Sam:** my suggestion is a room-only mix during Shabbat and Yom Tov activities, with voices and naturally occurring sounds inside the scene. A subdued instrumental cue could mark the title or pre-scene transition. Please decide whether the in-scene singing should be heard, and whether a non-diegetic cue belongs anywhere inside those scenes.

## Record first, then mix

1. **Shofar.** A real player giving a clean example of each contour and one continuous demonstration will convey the attack and breath the synthesiser cannot reproduce convincingly. Keep the current visual pattern as a parallel teaching route.
2. **Megillah.** Record the same reader through the nine short excerpts, with clean silence at the planned pauses. Run one listening test for whether every word around the noise cue is audible.
3. **Selected spoken teaching or prayer.** Start with one frequently reused segment recorded by a real person, plus a short greeting for a host if there is room. Review pronunciation and permission first.
4. **Local room detail.** A short exterior ambience or pew creak is worthwhile once the spoken sounds fit. Keep synthesis for drips, UI and small prop noises.

At 15.5 MB with a 16 MB ceiling, reserve roughly 0.3 MB initially and test the built payload after embedding. At the brief’s rate that is about 54 seconds before embedding overhead, so target around 30–40 seconds of selected clips for the first pass. Keep a little headroom. No repeating recordings when something redraws. With speech as reference, start music roughly 15–20 dB below it and dip another 6–9 dB during speech, with a quick fade down and a slow return. Duck room tone modestly. Give shofar, recitation and Megillah an unmasked channel. On the tenth morning, a recurring clock, buzz, lesson chime, motor loop or ostinato will tire first. Make each action sound short, and let the title/theme stop after one pass. Check all three audio settings across room changes. Play the crucial interactions with sound off and check them on a phone speaker at low volume.
