# Blueprint deck kit

A style kit for slide decks: warm paper, near-black ink, one red, drawn icons, motion that explains. Each deck is one offline
HTML file. The kit is made so that an AI assistant can follow it, and so that people can look at it.

## What is inside

```
blueprint-kit/
  README.md                       this file
  DESIGN_RULES.md                 the exact rules: colours, sizes, label format, slide types, "never" list, checklist
  SKILL.md                        makes the folder a skill for AI tools that read skills (Claude Code, Codex and similar)
  starter/starter-deck.html       a working 9-slide deck: copy it and change the content
  reference/Blueprint_Style_Guide.html   the look, on one page, for people (open in a browser)
  tools/check_deck.py             checks a finished deck against the rules (Python 3, no packages)
  components/                     six scenes, each a working mini-deck to copy from: podium, swap, loop, break time, options, questions
  examples/coLab-day2/            five real section decks: forms, clocks, rail, everything in context
  optional/                       parts that only some decks need (see below)
```

## Use it with an AI assistant

**Claude Code, Codex, or another tool that works in a folder**
1. Unzip, then copy the folder into your project (for example to `.claude/skills/blueprint-deck/` or `.agents/skills/blueprint-deck/`
   so the tool loads `SKILL.md` by itself), or keep it anywhere and add this line to your `AGENTS.md` / `CLAUDE.md`:
   `For slide decks, follow blueprint-kit/DESIGN_RULES.md and start from blueprint-kit/starter/starter-deck.html.`
2. Ask for the deck. Example: *"Make a 10-slide deck about X in the Blueprint style. Start from the starter deck and run the checker when done."*

**A chat tool where you upload files (no folder access)**
1. Upload `DESIGN_RULES.md` and `starter/starter-deck.html`.
2. Ask: *"Follow DESIGN_RULES.md. Copy the starter deck and replace its content with a deck about X. Keep the engine, stage, clock and form code
   unchanged. Return one HTML file."* Then run `python tools/check_deck.py your-deck.html` yourself and paste any ERROR or WARN lines back
   to the assistant.

**By hand:** open `reference/Blueprint_Style_Guide.html` to see the look, copy `starter/starter-deck.html`, edit the slides.

## The checker

```
python tools/check_deck.py my-deck.html
```

It reports ERROR (external requests, missing reduced-motion rule, no viewport) and WARN (off-palette colours, text under .8em,
left-border accents, missing labels or speaker notes, reveal steps that do not add up). Fix every ERROR. Fix every WARN unless
you have a reason.

## `optional/` (leave it out unless you need it)

| Folder | What it is |
|---|---|
| `pixel-people/` | pixel-art people, laptops and trophies as inline SVG, for animated scenes (see the swap and awards examples) |
| `sticker-badge/` | a corner badge that shows a status given by a facilitator, plus saving the learner's forms to a server |
| `facilitator-console/` | a phone and laptop page for facilitators: login, learner list, forms, sticker buttons |
| `backend-notes/` | the rules and a suggested plan for the server behind the badge and the console |

The last three belong together and need a backend. The rest of the kit does not.

## Changing the style

Edit `DESIGN_RULES.md` and the `:root` block in the starter together, then run the checker on the starter. Keep one source of
truth: the starter deck is the code, the rules file is the words.
