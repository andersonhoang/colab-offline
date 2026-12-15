/* PixelPeople: a small pixel character + laptop set for CoLab decks (offline, no dependencies).
   Characters: recreated from pixel-people-source.png (same folder), 13 x 19 pixels, 21 colours.
   Sprites: front, back, frontL, frontR, backL, backR, walk (front-facing step frame).
   Laptops (drawn for this kit): laptopScreen, laptopScreen2 (screen with text lines), laptopBack (lid seen from behind), 12 x 9.
   Trophies (drawn for this kit): trophyGold, trophySilver, trophyBronze, 15 x 13.
   Use:
     PixelPeople.install();                        // once per page: adds the shared <symbol> defs
     var p = PixelPeople.make('front', 0.2);       // 0.2em per sprite pixel; returns a position:absolute <div class="pp">
     p.set('walk'); p.flip(true); p.bob(0.1);      // swap sprite, mirror horizontally, nudge up/down (em)
     PixelPeople.make('laptopScreen', 0.17, {shadow:false});   // no ground shadow
   Position it yourself (width = w * size, height = h * size, in em). */
(function (g) {
  var DATA = {"palette":{"0":"#171424","1":"#181424","2":"#bc6d53","3":"#bb6d53","4":"#753d3a","5":"#753c39","6":"#3e2630","7":"#242b42","8":"#a61f34","9":"#a51f33","a":"#252c43","b":"#e8ad7d","c":"#374464","d":"#384565","e":"#c87f5b","f":"#e93245","g":"#c9805c","h":"#c87f5c","i":"#fa717a","j":"#e83145","k":"#ffffff","p":"#23232b","q":"#3b4252","r":"#6f7a92","s":"#8a8a93","t":"#5a5a63","u":"#8fb8d8","v":"#b9b9c2","O":"#1f1405","L":"#FFD34D","M":"#F59E0B","D":"#C2610C","E":"#EEF2F6","F":"#B8C2CC","H":"#7C8896","I":"#F2B98A","J":"#C98A52","K":"#8E5222"},"sprites":{"back":["....01.11....","....02131....","..014554500..",".05553344540.","0545553344440","1545454334551","1645454545461","1665555545660","0666655566660","0666666666660",".06666666660.",".05666666650.","..056666650..",".0007889a000.","0bb0ccccc0bb0","1b30ccdcc03b1",".100cc0cc001.","...4000004...","............."],"backL":["....11.10....","....13120....","..005455410..",".04544433550.","0444443355450","1554433455451","1666454545451",".066665555561",".066666666660",".0b6666666660",".0b6666666660",".0be46666660.","..0ee466660..",".0009789a00..","0bb6fdddd030.","1b36ccdcc030.",".100cc0aa00..","...4000004...","............."],"backR":["....01.11....","....02131....","..014554500..",".05533444540.","0545533444440","1545543344551","1545454546661","165555566660.","066666666660.","0666666666b0.","0666666666b0.",".06666664eb0.","..066664ee0..","..00a9879000.",".030ddddf6bb0",".030ccdcc63b1","..00aa0cc001.","...4000004...","............."],"frontL":["....11.10....","....13120....","..001455410..",".04544335550.","0444333555450","1553334545451","1545454544461","0644455546661",".1ghhghee6660",".1b1bb0bb6660",".1b1bb1bb5b1.",".1bibbibbbb1.","..1bbbbbbe1..","..00a9879000.",".0b0cjfcf6bb0",".030ccdcc63b1","..00aa0cc001.","...4000004...","............."],"frontR":["....01.11....","....02131....","..014554100..",".05553344540.","0545553334440","1545454333551","1644454545451","1666455544460","0666eehghhg1.","0666bb0bb1b1.",".1b5bb1bb1b1.",".1bbbbibbib1.","..1ebbbbbb1..",".0009789a00..","0bb6fcfjc0b0.","1b36ccdcc030.",".100cc0aa00..","...4000004...","............."],"front":["....01.11....","....02131....","..014554500..",".05553344540.","0545553344440","1545454334551","1645454545461","1665555544660","06heeehghhh60","06bb0bbb1bb60",".0bb1bbb1bb0.",".0bbibbbibb0.","..0ebbbbbe0..",".0007889a000.","0bb6cffjc6bb0","1b36ccdcc63b1",".100cc0cc001.","...4000004...","............."],"walk":["....11.10....","....13120....","..001455410..",".04544335550.","0444333555450","1553334545451","1545454544461","0644455546661",".1ghhghee6660",".1b1bb0bb6660",".1b1bb1bb5b1.",".1bibbibbbb1.","..1bbbbbbe1..","...0987900...","...0jfc6bb0..","...0ccd63b1..","...0cccc01..k","...0aa0040..k","....400.....k"],"laptopScreen":[".pppppppppp.","pqqqqqqqqqqp","pqrrqqqqqqqp","pqqrrqqqqqqp","pqqqqqqqqqqp","pqqqqqqqqqqp","pppppppppppp","pssssssssssp",".pppppppppp."],"laptopScreen2":[".pppppppppp.","pquuuuuuqqqp","pqquuuuqqqqp","pquuuuuuuqqp","pqquuuqqqqqp","pqqqqqqqqqqp","pppppppppppp","pssssssssssp",".pppppppppp."],"laptopBack":[".pppppppppp.","pttttttttttt","ptttvvtttttt","pttttttttttt","pttttttttttt","pttttttttttt","pppppppppppp","............","............"],"trophyGold":["...ooooooooo...",".oooLLMMMMDooo.","o.ooLLMMMMDoo.o","o.ooLMMMMMDoo.o",".oooLMMMMDDooo.","...ooLMMMDoo...","....oLMMMDo....",".....oLMDo.....",".....oLMDo.....","....oLMMMDo....","...oLLMMMDDo...","..oLLLMMMDDDo..","..ooooooooooo.."],"trophySilver":["...ooooooooo...",".oooEEFFFFHooo.","o.ooEEFFFFHoo.o","o.ooEFFFFFHoo.o",".oooEFFFFHHooo.","...ooEFFFHoo...","....oEFFFHo....",".....oEFHo.....",".....oEFHo.....","....oEFFFHo....","...oEEFFFHHo...","..oEEEFFFHHHo..","..ooooooooooo.."],"trophyBronze":["...ooooooooo...",".oooIIJJJJKooo.","o.ooIIJJJJKoo.o","o.ooIJJJJJKoo.o",".oooIJJJJKKooo.","...ooIJJJKoo...","....oIJJJKo....",".....oIJKo.....",".....oIJKo.....","....oIJJJKo....","...oIIJJJKKo...","..oIIIJJJKKKo..","..ooooooooooo.."]}};
  var NS = 'http://www.w3.org/2000/svg';
  function dims(name) { var r = DATA.sprites[name]; return [r[0].length, r.length]; }
  function symbol(name, rows) {
    var w = rows[0].length, h = rows.length;
    var out = '<symbol id="pp-' + name + '" viewBox="0 0 ' + w + ' ' + h + '">';
    rows.forEach(function (r, y) {
      var x = 0;
      while (x < r.length) {
        var c = r.charAt(x);
        if (c === '.') { x++; continue; }
        var x0 = x;
        while (x < r.length && r.charAt(x) === c) x++;
        out += '<rect x="' + x0 + '" y="' + y + '" width="' + (x - x0) + '" height="1" fill="' + DATA.palette[c] + '"/>';
      }
    });
    return out + '</symbol>';
  }
  function install() {
    if (document.getElementById('pp-defs')) return;
    var s = '';
    Object.keys(DATA.sprites).forEach(function (k) { s += symbol(k, DATA.sprites[k]); });
    var d = document.createElement('div');
    d.id = 'pp-defs';
    d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg xmlns="' + NS + '" width="0" height="0" aria-hidden="true">' + s + '</svg>';
    document.body.appendChild(d);
  }
  function make(name, size, opts) {
    opts = opts || {};
    var wh = dims(name), w = wh[0], h = wh[1];
    var e = document.createElement('div');
    e.className = 'pp';
    e.style.cssText = 'position:absolute;width:' + (w * size) + 'em;height:' + (h * size) + 'em';
    var body = document.createElement('div');
    body.style.cssText = 'position:relative;width:100%;height:100%';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.style.cssText = 'position:relative;display:block;width:100%;height:100%';
    var u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#pp-' + name);
    svg.appendChild(u);
    body.appendChild(svg);
    if (opts.shadow !== false) {
      var sh = document.createElement('div');
      sh.style.cssText = 'position:absolute;left:8%;right:8%;bottom:-.25em;height:.7em;border-radius:50%;background:rgba(20,20,20,.16)';
      e.appendChild(sh);
      e.shadow = sh;
    }
    e.appendChild(body);
    e.set = function (n) { u.setAttribute('href', '#pp-' + n); };
    e.flip = function (f) { svg.style.transform = f ? 'scaleX(-1)' : ''; };
    e.bob = function (em) { body.style.transform = em ? 'translateY(' + em + 'em)' : ''; };
    return e;
  }
  g.PixelPeople = { data: DATA, install: install, make: make, width: 13, height: 19 };
})(window);
