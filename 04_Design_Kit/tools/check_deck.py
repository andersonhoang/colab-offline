#!/usr/bin/env python3
"""Check a Blueprint-style deck (one HTML file) against DESIGN_RULES.md.

    python tools/check_deck.py my-deck.html [another.html ...]

ERROR = breaks a hard rule (the deck will not work offline, or loses a required feature).
WARN  = looks off-style; check it and fix it unless there is a reason.
Exit code 1 if any file has an ERROR. Python 3, no packages.
"""
import re
import sys

TOKENS = {
    '#f4f3ee', '#e8e9e1', '#fbfbf8', '#141414', '#161616', '#5e5d58', '#9a9992', '#d6d5cd', '#e6e4dc',
    '#c9463a', '#e58f84', '#f3ddd8', '#3e8f68', '#d9a43a', '#fff', '#ffffff', '#000', '#000000', '#0d0d0d',
}
# small text is allowed for these kinds of things only
SMALL_OK = re.compile(r'foot|labR|label|small|\.lb2|\bctl\b|#ctl|#notes|\.rn|\.dlg|fv-|sg-|\.fvx|\.tl|\.rs\b|\.dot\b|\.ne\b|\.stn|em\b', re.I)
MIN_EM = 0.8


def is_grey(h):
    h = h.lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    if len(h) != 6:
        return False
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return max(r, g, b) - min(r, g, b) <= 14


def check(path):
    s = open(path, encoding='utf-8', errors='replace').read()
    out = []  # (level, message)

    def add(level, msg):
        out.append((level, msg))

    # --- self-contained
    for m in re.finditer(r'(?:src|href)\s*=\s*["\'](https?:)?//([^"\']+)', s, re.I):
        host = m.group(2)
        if host.startswith('www.w3.org'):
            continue
        add('ERROR', 'external request: ' + m.group(0)[:80])
    for m in re.finditer(r'@import[^;]*;|url\(\s*["\']?https?:', s, re.I):
        add('ERROR', 'external request in CSS: ' + m.group(0)[:60])
    if re.search(r'<audio[^>]*autoplay|\.autoplay\s*=\s*true', s, re.I):
        add('ERROR', 'audio autoplays (never autoplay sound)')

    # --- page basics
    if not re.search(r'<meta[^>]+name=["\']viewport', s, re.I):
        add('ERROR', 'missing <meta name="viewport">')
    if not re.search(r'<title>[^<]+</title>', s, re.I):
        add('WARN', 'missing <title>')
    if not re.search(r'<html[^>]+lang=', s, re.I):
        add('WARN', 'missing lang on <html>')
    if 'prefers-reduced-motion' not in s:
        add('ERROR', 'no prefers-reduced-motion rule')
    if '@media print' not in s:
        add('WARN', 'no print styles')
    for needle, what in (('ArrowRight', 'arrow-key navigation'), ('touchend', 'touch swipe'), ('id="prog"', 'progress bar'), ('requestFullscreen', 'fullscreen')):
        if needle not in s:
            add('WARN', 'engine feature not found: ' + what)

    # --- colours
    css = '\n'.join(re.findall(r'<style[^>]*>(.*?)</style>', s, re.S | re.I))
    bad = {}
    for h in re.findall(r'#[0-9a-fA-F]{3,8}\b', css + ' ' + ' '.join(re.findall(r'style="([^"]*)"', s))):
        hl = h.lower()
        if len(hl) in (9, 5):  # with alpha
            hl = hl[:-2] if len(hl) == 9 else hl[:-1]
        if hl in TOKENS or is_grey(hl):
            continue
        bad[hl] = bad.get(hl, 0) + 1
    # tints of the red/green/amber used in shadows and rings are fine: only report ones used more than twice
    for h, n in sorted(bad.items(), key=lambda x: -x[1]):
        if n >= 3:
            add('WARN', 'off-palette colour %s used %d times (palette: paper, ink, one red, green and amber for status, greys)' % (h, n))

    # --- small text
    seen = set()
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', css):
        sel, body = m.group(1).strip(), m.group(2)
        f = re.search(r'font-size:\s*([\d.]+)em', body)
        if f and float(f.group(1)) < MIN_EM and not SMALL_OK.search(sel):
            key = (sel[:60], f.group(1))
            if key not in seen:
                seen.add(key)
                add('WARN', 'text smaller than %sem: %s { font-size:%sem }' % (MIN_EM, sel[:60], f.group(1)))

    # --- decoration rules
    for m in re.finditer(r'border-left:\s*([\d.]+)(px|em)', css):
        w = float(m.group(1)) * (1 if m.group(2) == 'px' else 16)
        if w >= 2:
            add('WARN', 'left-border accent (not allowed): ' + m.group(0))
    radii = set(re.findall(r'border-radius:\s*([^;}]+)', css))
    if len(radii) > 14:
        add('WARN', '%d different border-radius values: use var(--r) for cards and panels' % len(radii))

    # --- slides
    secs = list(re.finditer(r'<section\b([^>]*class="[^"]*\bslide\b[^"]*"[^>]*)>(.*?)</section>', s, re.S))
    if not secs:
        add('ERROR', 'no <section class="slide"> found')
    for i, m in enumerate(secs, 1):
        attrs, body = m.group(1), m.group(2)
        role = (re.search(r'data-role="([^"]*)"', attrs) or [None, ''])[1]
        if 'data-notes=' not in attrs:
            add('WARN', 'slide %d (%s): no data-notes (speaker notes)' % (i, role or '?'))
        steps = int((re.search(r'data-steps="(\d+)"', attrs) or [None, '0'])[1])
        ds = [int(x) for x in re.findall(r'class="[^"]*\bf\b[^"]*"[^>]*data-s="(\d+)"', body)]
        ds += [int(x) for x in re.findall(r'data-s="(\d+)"[^>]*class="[^"]*\bf\b', body)]
        if ds and max(ds) != steps:
            add('WARN', 'slide %d (%s): data-steps="%d" but the last reveal is step %d' % (i, role or '?', steps, max(ds)))
        k = re.search(r'<div class="k"[^>]*>(.*?)</div>', body, re.S)
        if role != 'title' and role != '':
            if not k:
                add('WARN', 'slide %d (%s): no top-left label (<div class="k">Section · Part</div>)' % (i, role))
        if k:
            t = re.sub(r'<[^>]+>', '', k.group(1)).strip()
            if ' · ' not in t:
                add('WARN', 'slide %d: label "%s" should read "Section · Part"' % (i, t))
    return len(secs), out


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 2
    worst = 0
    for p in argv[1:]:
        n, out = check(p)
        errs = [m for l, m in out if l == 'ERROR']
        warns = [m for l, m in out if l == 'WARN']
        print('\n%s: %d slides, %d errors, %d warnings' % (p, n, len(errs), len(warns)))
        for l, m in out:
            print('  %-5s %s' % (l, m))
        if errs:
            worst = 1
    return worst


if __name__ == '__main__':
    sys.exit(main(sys.argv))
