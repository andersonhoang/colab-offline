"""Builds CoLab_Day2_Deck.html from the five reviewed section files.

Each section (Opening, Sprint 1, Sprint 2, Sprint 3, Present) is embedded as its own page inside one file, so the
sections cannot clash and each keeps exactly what was reviewed. A small wrapper moves between them: Next on the last
slide of a section goes to the first slide of the next, Prev goes back, and the slide counter and progress bar run
across the whole day.

Run:  python build_deck.py      (from anywhere; paths are relative to this file)
"""
import os, re, html

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.join(os.path.dirname(HERE), "sections")   # section files
OUT = os.path.dirname(HERE)                                 # 01_Deck
PARTS = [
    ('Opening', 'Opening_part_review.html'),
    ('Sprint 1', 'Sprint1_part_review.html'),
    ('Sprint 2', 'Sprint2_part_review.html'),
    ('Sprint 3', 'Sprint3_part_review.html'),
    ('Present', 'Present_part_review.html'),
]


def must(s, old, new, label=''):
    assert old in s, 'missing: ' + (label or old[:70])
    return s.replace(old, new)


def common(name, s):
    # move across sections
    s = must(s, "else if(cur<slides.length-1){cur++;step=0}render()}",
             "else if(cur<slides.length-1){cur++;step=0}else if(window.parent!==window){parent.postMessage({t:'next'},'*');return}render()}", 'next')
    s = must(s, "else if(cur>0){cur--;step=mx(slides[cur])}render()}",
             "else if(cur>0){cur--;step=mx(slides[cur])}else if(window.parent!==window){parent.postMessage({t:'prev'},'*');return}render()}", 'prev')
    # fullscreen belongs to the whole deck
    s = must(s, "function fs(){var d=document.documentElement;", "function fs(){if(window.parent!==window){parent.postMessage({t:'fs'},'*');return}var d=document.documentElement;", 'fs')
    # counter and progress run across the whole day
    s = must(s, "(cur+1)+' / '+total+", "(cur+1+(window.__off||0))+' / '+(window.__tot||total)+", 'cnt')
    s = must(s, "((cur+(mx(s)?step/mx(s):1))/total*100)", "(((window.__off||0)+cur+(mx(s)?step/mx(s):1))/(window.__tot||total)*100)", 'prog')
    # report position instead of writing to the page hash
    s = must(s, "try{history.replaceState(null,'','#'+(cur+1))}catch(e){}", "try{parent.postMessage({t:'pos',s:cur,st:step},'*')}catch(e){}", 'pos')
    # hooks for the wrapper, just before the first render
    hook = ("window.__deck={goto:function(n,st){cur=Math.max(0,Math.min(slides.length-1,n));step=st==='last'?mx(slides[cur]):(st||0);render()}};\n"
            "window.addEventListener('message',function(e){var d=e.data||{};"
            "if(d.t==='meta'){window.__off=d.off;window.__tot=d.tot;render()}"
            "else if(d.t==='goto'){window.__deck.goto(d.n,d.st)}"
            "else if(d.t==='key'){document.dispatchEvent(new KeyboardEvent('keydown',{key:d.k,bubbles:true}))}});\n"
            "try{parent.postMessage({t:'ready',n:slides.length},'*')}catch(e){}\n")
    s, n = re.subn(r"var h=parseInt\(location\.hash\.slice\(1\),10\);if\(h>0&&h<=slides\.length\)cur=h-1;\s*render\(\);",
                   lambda m: hook + "render();", s)
    assert n == 1, name + ': init not found'
    old = "try{var a=new Audio('timer-beep.mp3');var p=a.play();if(p&&p.catch)p.catch(synth);a.addEventListener('error',synth)}catch(e){synth()}}"
    if old in s:
        s = s.replace(old, 'synth()}')
    return s


def opening(s):
    return s


def sprint3(s):
    # the two animated swap scenes (A: go, B: back) stay; the facilitators run the swap in the room
    s = must(s, '<small>Then</small>I will call the swap.', '<small>Then</small>Facilitators call the swap.')
    s = must(s, '<small>Then</small>I will send you home.', '<small>Then</small>Facilitators send you home.')
    s = s.replace('When time is up, you call the next move: nothing moves by itself.', 'When time is up, the facilitators move the room: nothing moves on its own.')
    s = must(s, 'When the clock ends, half of each table stand up and go.', 'When the clock ends, the facilitators send half of each table to their partner table.')
    s = must(s, 'Announce: everyone back to your own table.', 'Facilitators send everyone back to their own table.')
    return s


def present(s):
    s = must(s, 'data-min="24"', 'data-min="15"')
    s = must(s, 'Clock preset 24, about 4 minutes each for a table of six. Adjust the clock with the plus and minus buttons for your table size.',
             'Clock preset 15 for the table presentations; the nomination follows.')
    s = must(s, '<small>Each</small>About 4 minutes.', '<small>Time</small>Share it evenly.')
    return s


SPECIAL = {'Opening': opening, 'Sprint 3': sprint3, 'Present': present}

frames = []
for name, fn in PARTS:
    s = open(os.path.join(BASE, fn), encoding='utf-8').read()
    s = common(name, s)
    if name in SPECIAL:
        s = SPECIAL[name](s)
    frames.append('<iframe id="p%d" title="%s" allow="fullscreen" srcdoc="%s"></iframe>' % (len(frames), name, html.escape(s, quote=True)))

wrapper = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>CoLab BUILD · Day 2</title>
<style>
html,body{margin:0;height:100%%;background:#0d0d0d;overflow:hidden}
iframe{position:fixed;inset:0;width:100%%;height:100%%;border:0;opacity:0;visibility:hidden;transition:opacity .35s ease,visibility 0s .35s}
iframe.on{opacity:1;visibility:visible;transition:opacity .35s ease}
/*SIGNAL_CSS*/
</style>
<script>
/* wrapper: the five sections, one deck */
(function(){
var cnt=[],off=[],ready=0,a=0;
function F(){return [].slice.call(document.querySelectorAll('iframe'))}
function win(i){return F()[i].contentWindow}
function show(i){a=i;F().forEach(function(f,j){f.classList.toggle('on',j===i)});try{win(i).focus()}catch(e){}}
function meta(){var t=0;off=cnt.map(function(c){var o=t;t+=c;return o});F().forEach(function(f,i){f.contentWindow.postMessage({t:'meta',off:off[i],tot:t},'*')})}
function start(){var N=F().length,h=parseInt(location.hash.slice(1),10)||1,i=0;while(i<N-1&&h>off[i]+cnt[i])i++;show(i);win(i).postMessage({t:'goto',n:Math.max(0,h-1-off[i]),st:0},'*')}
window.addEventListener('message',function(e){
 var d=e.data||{},fr=F(),i=-1;fr.forEach(function(f,j){if(f.contentWindow===e.source)i=j});if(i<0)return;
 if(d.t==='ready'){cnt[i]=d.n;ready++;if(ready===fr.length){meta();start()}}
 else if(d.t==='next'){if(i<fr.length-1){show(i+1);win(i+1).postMessage({t:'goto',n:0,st:0},'*')}}
 else if(d.t==='prev'){if(i>0){show(i-1);win(i-1).postMessage({t:'goto',n:cnt[i-1]-1,st:'last'},'*')}}
 else if(d.t==='pos'){try{history.replaceState(null,'','#'+(off[i]+d.s+1))}catch(x){}}
 else if(d.t==='fs'){var de=document.documentElement;if(!document.fullscreenElement){de.requestFullscreen&&de.requestFullscreen().catch(function(){})}else document.exitFullscreen();setTimeout(function(){try{win(a).focus()}catch(x){}},400)}
});
window.addEventListener('focus',function(){try{win(a).focus()}catch(e){}});
window.addEventListener('keydown',function(e){if(/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||''))return;try{win(a).postMessage({t:'key',k:e.key},'*')}catch(x){}});
window.addEventListener('hashchange',function(){if(ready===F().length)start()});
})();
</script>
<script>/*SIGNAL_CFG*/</script>
<script>/*SIGNAL_JS*/</script>
</head><body>
%s
</body></html>
''' % '\n'.join(frames)

# optional sticker signal (frontend). The API address is set here, or with the COLAB_API environment variable.
SIGNAL_API = os.environ.get('COLAB_API', '')
notes = HERE
css = open(os.path.join(notes, 'signal.css'), encoding='utf-8').read()
js = open(os.path.join(notes, 'signal.js'), encoding='utf-8').read()
cfg = 'window.COLAB_SIGNAL={api:%s,poll:5000};' % ('"' + SIGNAL_API.replace('"', '') + '"')
assert '</script' not in js.lower()
for tok, val in (('/*SIGNAL_CSS*/', css), ('/*SIGNAL_CFG*/', cfg), ('/*SIGNAL_JS*/', js)):
    assert wrapper.count(tok) == 1, tok
    wrapper = wrapper.replace(tok, val)

out = os.path.join(OUT, 'CoLab_Day2_Deck.html')
open(out, 'w', encoding='utf-8').write(wrapper)
print('wrote', out, len(wrapper))
