# Blueprint deck style: design rules

These are the rules for slide decks in the Blueprint style: warm paper, near-black ink, one red, drawn icons, and motion that
explains. They come from a real 52-slide workshop deck. Where this file gives a number, use that number.

**For an AI reading this:** copy `starter/starter-deck.html` and change its content, instead of writing a deck from scratch.
When you finish, run `python tools/check_deck.py your-deck.html` and fix every ERROR and every WARN you cannot justify.

## 1. Principles

1. **Draw it, don't decorate it.** Every line on a slide explains something: a step, a link, a duration, a decision.
2. **One accent.** Red is for line art, labels and the one thing to look at. Everything else is ink and paper.
3. **Hairlines over fills.** Cards have a 1 px border and a quiet fill. No drop-shadow stacks, no coloured top stripes.
4. **Back-row readable.** The deck is shown on a TV or projector. Big words, few of them. Detail goes in the speaker notes.
5. **Motion explains.** Animate how something flows, appears or changes. Every reveal happens on a click. Never decorate with motion.
6. **The last state stands.** With motion off, or printed, every slide must still read on its own.
7. **One file, works offline.** No CDN, no web fonts, no external images or scripts. System fonts only.

## 2. The stage

- The slide is a 16:9 box. One `em` is 1/64 of its width: `#in{font-size:calc(100cqw/64)}`. So the stage is **64em wide and 36em tall**,
  and everything is sized in `em`, so it scales to any screen. Never use `px` or `vw` for things on a slide.
- Slide padding: top **2.6em**, right **4em**, bottom **2.4em**, left **5.8em** (the left grows to 9.4em while the rail shows full labels).
- Gaps between cards and rows: **1 to 1.2em**. One corner radius for cards and panels: `--r:.8em`.
- Use the stage and engine in the starter exactly as they are. Do not rebuild them.

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F4F3EE` | light slide background |
| `--panel` | `#E8E9E1` | soft blocks, chips |
| `--white` | `#FBFBF8` | cards |
| `--ink` | `#141414` | text, rules, number badges |
| `--navy` | `#161616` | dark slide background (it is near-black, not blue) |
| `--mute` | `#5E5D58` | secondary text |
| `--faint` | `#9A9992` | footers, placeholders |
| `--line` | `#D6D5CD` | hairlines and card borders |
| `--red` | `#C9463A` | the one accent: labels, icons, key word, focus |
| `--redlite` | `#E58F84` | the red on dark slides |
| `--soft` | `#F3DDD8` | red tint |
| `--green` | `#3E8F68` | status only: good, done |
| `--amber` | `#D9A43A` | status only: warning |

Greys are free. Any other hue is off-palette. Status is always **colour plus a word or shape**, never colour alone.

## 4. Type

- One sans family: `"Inter","Segoe UI Variable Display","Segoe UI",system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif`. No monospace.
- Sizes (all in `em` of the stage):

| Role | Size | Weight | Notes |
|---|---|---|---|
| Title `h1` | 6em | 900 | UPPERCASE, one word in red |
| Big statement | 4 to 5em | 900 | one idea per slide |
| Heading `h2` | 2.4em | 800 | one short sentence, ends with a full stop |
| Card title | 1.4 to 1.7em | 800 | |
| Body in cards and rows | 1.1 to 1.3em | 400 to 600 | colour `--mute` for support lines |
| Top-left label `.k` | .85em | 700 | UPPERCASE, letter-spacing .22em, red |
| Footer `.foot` | .65em | 400 | UPPERCASE, letter-spacing .18em, `--faint` |

- **Minimum size for anything a learner must read: .8em.** Smaller text is only for the footer, the rail labels and form field labels.
- Write short. Headings are sentences, not titles ("Rows reveal on each click."). One idea per slide. Plain words.
- Never open a slide with a news story or a statistic from outside the content.

## 5. The top-left label and the rail (where am I?)

Every content slide has a small label at the top left: `<div class="k">Section · Part</div>`.

- Format `Section · Part`, with the section name exactly as it is on the rail ("Part 2 · Compare").
- Repeating slides say where they are: "Part 1 · Case 2 of 6".
- Title slides use the form "Deck · Section" ("Your deck · Intro").
- **No times in the label.** Times live on the rail.
- Centred slides (statements, closing) keep the label at the top left too: use `data-role="statement"` or `"closing"`.
- The **timeline rail** (the vertical line on the left) shows the sections. Give each slide `data-station="n"`. Title slides show the rail with
  names and times; other slides show small dots with the section names written vertically beside them, the current one highlighted.
  Edit the list `ST` in the script. Delete the rail only if the deck has one section.

## 6. Slide types (all in the starter)

| Type | `data-role` | Use |
|---|---|---|
| Title | `title` | dark, big title, one goal line on click, rail with full labels |
| Cards | `cards` | 3 or 4 cards, one per click, a drawn icon in each |
| Rows | `rows` | numbered rows, one per click |
| Statement | `statement` | dark, one big idea, the answer on a click |
| Compare | `compare` | two panels: Do and Don't |
| Form | `form` | saved fields; boxes scroll, drag taller, and expand |
| Action | `action` | instructions plus the flip clock |
| Status | `status` | three statuses, colour plus word |
| Closing | `closing` | dark, thank you and what happens next |

Rules for every slide: a `data-notes` attribute with the speaker notes; `data-steps` equal to the last `data-s` on the slide;
`.f` plus `data-s="n"` on anything that appears on a click; dark slides for openers, statements, status and closing; light for the rest.

## 7. Components (copy from the starter, do not rewrite)

- **Reveal:** add `class="f" data-s="2"`. It fades in and moves up .8em when the step is reached.
- **Drawn icon:** inline SVG, 40x40 box, `stroke:var(--ink)`, 2.2 stroke, round caps. It draws itself when its card appears.
  One small detail only; no gradients, no emoji.
- **Clock:** `<div class="clk" data-clock data-min="10"></div>`. Tap the time to start or pause; plus and minus change a minute
  (double-click: five); `R` resets. It beeps with a built-in tone when it ends; never autoplay audio.
- **Saved form:** any `[data-k]` field is saved in the browser. Long text boxes scroll, can be dragged taller (to 9em) and have an
  expand button that opens a large editor. The starter's `formview` block does this.
- **Status legend:** three rows, a dot, a word, one line.
- **Scenes in `components/`:** awards podium with confetti, swap scene (people walk to a partner table), rotating loop, movable break time,
  options with a winner, three big questions. Each is a working mini-deck; copy the slide, CSS, JS and hook as `components/README.md` says.
  Use a scene only when it explains something. Celebration and walking scenes are the exception to "nothing loops".
- **Controls bar** (Prev, Next, Fullscreen, Print view, Notes), progress bar, `1 / 9 · step 2/3` counter, keys: arrows, Space, Enter,
  F, P, N, R; touch swipe.

## 8. Motion

- Easing `cubic-bezier(.2,.7,.2,1)` (`--ease`). Slide fade .5s. Reveal .6s. Line draw about 1s. Stagger by .1 to .3s at most.
- Everything that moves is tied to a click or to the slide appearing. Nothing loops except: a pulsing "current" dot, a blinking clock
  colon, and celebration or idle scenes that are the point of a slide.
- `@media (prefers-reduced-motion:reduce)` switches all of it off. Print view shows every step.

## 9. Never

- Coloured top stripes or left-border accents on cards. Dot-and-line decoration. Drop-shadow stacks. Gradients as decoration.
- Emoji or stock photos as decoration. Text on busy backgrounds.
- More than one red idea per slide. More than one radius for cards.
- External fonts, CDN scripts, external images, tracking, autoplay sound.
- Text a person cannot read from the back of the room.
- Putting a time in the top-left label.

## 10. Checklist before you share

1. `python tools/check_deck.py deck.html` shows no ERROR, and every WARN is fixed or has a reason.
2. Open it, press Right Arrow through every slide and every step: nothing overlaps, clips or jumps.
3. Press P: every slide prints with all its steps visible.
4. Turn on "reduce motion" in the operating system: the deck still reads.
5. Stand three metres from the screen: you can read every word that matters.
6. Every slide has a top-left label that matches the rail, and speaker notes.
7. The file works when opened from disk with the network off.
