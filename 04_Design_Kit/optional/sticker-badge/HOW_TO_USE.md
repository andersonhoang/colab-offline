# Sticker badge (optional)

Shows a status a facilitator gives (Green, Yellow, Red) as a badge at the top right of a learner's deck, and sends the learner's saved forms to a server.
It needs a backend: see `../backend-notes/`. With no server address set it does nothing.

How to add it to a single-file deck:
1. Paste `signal.css` into a `<style>` block and `signal.js` into a `<script>` block (both in `<head>`, before `</head>`).
2. Before them, add `<script>window.COLAB_SIGNAL={api:"https://your-server/api",poll:5000};</script>`. Leave `api` empty to turn it off.
3. Edit two things in `signal.js` for your own deck: the storage keys listed in `FORMS` (the keys your forms save to) and `CP` (the checkpoint names and the "Break until" text).
4. Learner links: `your-deck.html?id=colab017` joins automatically; `?join` asks for the ID; `?mock=1` previews it with no server.

The deck in `examples/coLab-day2/` is built by a script that does these steps; this folder is the same code for hand use.
