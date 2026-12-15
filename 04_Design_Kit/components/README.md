# Components

Each file is a **working mini-deck with one scene in it**. Open it in a browser to see the scene; press Right Arrow to step through it.
To use a scene in your own deck, copy four things from the file (the file's header comment says the same):

1. the slide(s) in `<body>` (the `<section class="slide">` blocks)
2. the CSS between `/* >>> component css */` and `/* <<< component css */`
3. the JS between `/* >>> component js */` and `/* <<< component js */`
4. the one line marked `/* component hook */` inside `render()` (only if the file has one), and the PixelPeople script (only for the two scenes marked below)

Give each slide a `data-station` number and a top-left label `Section · Part` that match your rail (see `../DESIGN_RULES.md`).
Run `python tools/check_deck.py your-deck.html` afterwards.

| File | What it does | Clicks | Needs |
|---|---|---|---|
| `awards-podium.html` | Three stands, happy pixel crowds with trophies, rays, confetti | 3 (3rd, 2nd, 1st) | PixelPeople + hook |
| `swap-scene.html` | Four tables; people walk one by one to their match at the partner table, and back (two slides) | 1 per slide | PixelPeople + hook |
| `rotating-loop.html` | A slowly turning ring of three words (Build, Test, Fix) beside a numbered steps list | none | nothing |
| `adjustable-time.html` | Big "Back at 13:00" for a lunch or break, with -5 / -1 / +1 / +5 buttons, remembered in the browser | none | nothing |
| `vote-options.html` | A subject, evidence and three lettered options; the 4th click highlights the winner and fades the rest | 4 | hook |
| `three-questions.html` | Three large question cards with red numbers | 3 | nothing |

Notes
- `vote-options.html` checks as "data-steps 4, last reveal 3": the 4th step is the winner highlight done by CSS, not a new element. That is intended.
- PixelPeople (the pixel characters, laptops, trophies) is inlined in the two scenes that use it. The original is in `../optional/pixel-people/`.
- The rail in these demos shows the starter's default station names (Intro, Part 1 ...). Edit `ST` in your own deck.
- Other scenes in the real workshop deck (journey map, Accept / Modify / Reject cases, tester-log button groups, the "choose where to start" line-draw) are not separated out. They are in `../examples/coLab-day2/`.
