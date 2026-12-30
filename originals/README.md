# Original paintings

Full size, as they were made. The ones with eight-character names are Gemini's, up to 30 December 2026. The game doesn't load these. `tools/prep*.py` cut, clean and shrink them into `art/`, and refer to them by the first eight characters of the file name.

- **Not used in the game:** 1d7532ea, 32a8aef6, 80bad14e, 886ad79f.
- **Do not reuse without cleaning.** Some have faults that were painted out by hand in `art/`: crosses on the map's shul roof (41c8d28e) and on the Torah crowns (ff263c5f), and tefillin straps across the back (c45f183d, and the earlier pictures of men from behind).
- **Style reference for new pictures:** living room 2dcbd20b, kitchen c49ecc38, Daniel a64b2579, Rachel b96f28eb, Noa 55739535.
- Run the scripts from the repository root with `PYTHONPATH=tools`. They were written one after another and replace each other's results, so run only the part you need and compare with `art/`.
- When a new picture arrives, save the original here first.
