"""Package the current built deck without rebuilding sources or creating backups.

After changing signal.js or signal.css, explicitly run:
    python 01_Deck/build/build_deck.py
Then run this script to copy that generated result into the app.
"""
from pathlib import Path
import shutil

here = Path(__file__).resolve().parent
root = here.parents[1]
deck = root / '01_Deck' / 'CoLab_Day2_Deck.html'
packaged = here / 'app' / 'lib' / 'CoLab_Day2_Deck.html'
if not deck.is_file():
    raise SystemExit('Built deck is missing; build it explicitly before packaging.')
shutil.copy2(deck, packaged)
print('Packaged current generated deck:', packaged)
