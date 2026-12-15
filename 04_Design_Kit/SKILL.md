---
name: blueprint-deck
description: Build or edit slide-style web presentations in the Blueprint style (warm paper, ink, one red, drawn icons, motion that explains, one offline HTML file). Use when asked to create, restyle or review a slide deck, a workshop deck or a presentation page in this house style, or to check a deck against it.
---

# Blueprint deck style

This folder is the kit. Work from it; do not invent the style.

1. Read `DESIGN_RULES.md`. It holds the exact colours, sizes, label format and the "never" list.
2. Start from `starter/starter-deck.html`. Copy it, then change text, slides and the rail stations in `ST`. Do not rewrite the engine,
   the stage, the clock or the form code. Keep one self-contained HTML file with no external requests.
3. Use the nine slide types in the starter. For richer scenes (awards podium with confetti, swap animation with pixel people, rotating loop,
   movable break time, options with a winner, three big questions) copy from `components/` as `components/README.md` says.
   For whole real decks (forms, clocks, rail) look in `examples/`.
4. Run `python tools/check_deck.py <deck.html>` and fix every ERROR and every WARN you cannot justify.
5. Check the file by looking at it: step through every slide and every click in a browser at 16:9, check print view (P) and
   reduced motion. Say what you checked and what you could not.

Rules that matter most: every content slide has a top-left label `Section · Part` that matches the rail, no times in the label,
text readable from the back of a room (nothing under .8em except the footer, rail and field labels), one red accent, no left-border
accents or decoration, every reveal on a click, speaker notes on every slide.

`optional/` holds extra parts for learner-facing decks (saved forms with an expand editor, a sticker badge, a facilitator console,
backend notes). Use them only when the deck needs them.
