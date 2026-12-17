"""Build from reviewed sections and package the generated deck; never hand-edit it."""
from pathlib import Path
from datetime import datetime
import shutil
import subprocess
import sys

here = Path(__file__).resolve().parent
root = here.parents[1]
deck = root / '01_Deck' / 'CoLab_Day2_Deck.html'
packaged = here / 'app' / 'lib' / 'CoLab_Day2_Deck.html'
backup = root / '01_Deck' / 'trials' / ('backend-build-' + datetime.now().strftime('%Y%m%d-%H%M%S-%f'))
for target in (deck, packaged):
    if target.exists():
        dest = backup / target.relative_to(root)
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(target, dest)
subprocess.run([sys.executable, str(root / '01_Deck' / 'build' / 'build_deck.py')], check=True)
shutil.copy2(deck, packaged)
print('Packaged current generated deck:', packaged)
