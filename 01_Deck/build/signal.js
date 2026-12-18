/* Sticker signal (frontend). Optional: with no api set and no ?mock=1 this file does nothing.
   Learner link: CoLab_Day2_Deck.html?id=colab017  (joins automatically)   or  ?join  (asks for the ID)
   Preview without a backend: ?mock=1   (adds a small fake facilitator panel at the bottom left)
   Contract: POST {api}/join {id} -> {id[,token]} | 404      (IDs are colab001 to colab999)
             POST {api}/sync {id[,token],forms:{opening,card}} -> 200   (the learner's saved forms, sent when they change)
             GET  {api}/status?id=..[&since=..][&token=..] -> {stickers:{s1:{color,at}},serverTime} | 304 */
(function () {
  var CFG = window.COLAB_SIGNAL || { api: '', poll: 5000 };
  var Q = {};
  try {
    location.search.slice(1).split('&').forEach(function (p) {
      if (!p) return;
      var kv = p.split('=');
      Q[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    });
  } catch (e) {}
  var TRIAL = window.colabTrial || null;
  var MOCK = !TRIAL && Q.mock === '1';
  var API = (CFG.api || '').replace(/\/+$/, '');
  if (!API && !MOCK) return;

  var K_L = 'colab-day2::learner', K_SEEN = 'colab-day2::sg-seen', K_MOCK = 'colab-day2::mock-stickers', K_MOCKF = 'colab-day2::mock-forms';
  var FORMS = [['opening', 'colab-day2::opening-card'], ['card', 'colab-day2::mission-card']];
  var CP = { s1: { back: '11:15' } };
  var COL = {
    green: { word: 'Green', svg: '<circle cx="20" cy="20" r="18" fill="#fff"/><path d="M11 21l6 6 12-14" stroke="#3E8F68" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
    yellow: { word: 'Yellow', svg: '<path d="M20 4L38 35H2Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M20 15v10" stroke="#8a6410" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="30" r="2.4" fill="#8a6410"/>' },
    red: { word: 'Red', svg: '<rect x="3" y="3" width="34" height="34" rx="6" fill="#fff"/><path d="M13 13l14 14M27 13L13 27" stroke="#C9463A" stroke-width="4" stroke-linecap="round"/>' }
  };

  var mem = {};
  function ld(k) { try { var v = localStorage.getItem(k); return v === null ? (mem[k] || null) : v; } catch (e) { return mem[k] || null; } }
  function sv(k, v) { try { localStorage.setItem(k, v); } catch (e) {} mem[k] = v; }
  function rm(k) { try { localStorage.removeItem(k); } catch (e) {} delete mem[k]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var L = null;
  try { L = JSON.parse(ld(K_L) || 'null'); } catch (e) { L = null; }
  if (TRIAL) L = { id: TRIAL.id };
  var status = null, offline = false, fails = 0, since = '', timer = 0, pulseUntil = 0, pulseTo = 0;
  var answered = false, lastPollAt = 0, pollBusy = false;
  var badge, dlg, inp, err, badgeMarkup = '';

  /* ---- transport (real or mock) ---- */
  function req(m, p, b) {
    if (MOCK) {
      if (m === 'POST' && p === '/join') {
        var id = String((b && b.id) || '').toLowerCase();
        return Promise.resolve(/^colab\d{3}$/.test(id) ? { status: 200, json: { id: id } } : { status: 404, json: { error: 'unknown_id' } });
      }
      if (m === 'POST' && p === '/sync') {
        var fm = {};
        try { fm = JSON.parse(ld(K_MOCKF) || '{}'); } catch (e) {}
        fm[b.id] = { forms: b.forms, at: new Date().toISOString() };
        sv(K_MOCKF, JSON.stringify(fm));
        return Promise.resolve({ status: 200, json: {} });
      }
      var all = {}, mine = L ? L.id : '';
      try { all = JSON.parse(ld(K_MOCK) || '{}'); } catch (e) {}
      return Promise.resolve({ status: 200, json: { stickers: all[mine] || {}, serverTime: String(Date.now()) } });
    }
    var ctl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    var o = { method: m, headers: { 'Accept': 'application/json' } };
    if (ctl) o.signal = ctl.signal;
    if (b) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(b); }
    return fetch(API + p, o).then(function (r) {
      clearTimeout(to);
      if (r.status === 304) return { status: 304 };
      return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, json: j }; });
    }, function (e) { clearTimeout(to); throw e; });
  }

  /* ---- badge ---- */
  function learnerLabel() {
    var name = '';
    try { var card = JSON.parse(ld(FORMS[0][1]) || '{}'); if (card && typeof card.nm === 'string') name = card.nm.trim(); } catch (e) {}
    return L.id + (name ? ' · ' + name : '');
  }
  function placeBadge() {
    if (!badge || badge.style.display === 'none') return;
    // Keep the compact badge above the card icon; at smaller scales or beside
    // the convention clock, move left of whichever control it would cover.
    badge.style.right = '12px'; badge.style.top = '12px'; badge.style.maxWidth = '';
    var frame = document.querySelector('iframe.on');
    if (!frame) return;
    try {
      var origin = frame.getBoundingClientRect();
      ['#mcBtn', '.slide.active[data-role="conv"] .clk'].forEach(function (selector) {
        var control = frame.contentDocument.querySelector(selector);
        if (!control) return;
        var c = control.getBoundingClientRect(), r = badge.getBoundingClientRect();
        var left = origin.left + c.left, top = origin.top + c.top;
        var right = origin.left + c.right, bottom = origin.top + c.bottom;
        if (!c.width || !c.height || r.right + 8 <= left || r.left >= right + 8 || r.bottom + 8 <= top || r.top >= bottom + 8) return;
        var inset = Math.ceil(window.innerWidth - left + 12);
        if (window.innerWidth - inset - 12 >= 120) {
          badge.style.right = inset + 'px';
          badge.style.maxWidth = 'min(360px, calc(100vw - ' + (inset + 12) + 'px))';
        } else {
          badge.style.top = Math.ceil(bottom + 12) + 'px';
        }
      });
    } catch (e) {} // The deck still works if an embedded frame is unavailable.
  }
  function openCard() {
    var frame = document.querySelector('iframe.on');
    if (frame && frame.contentWindow) { frame.contentWindow.postMessage({ type: 'mycard-open' }, '*'); return; }
    if (typeof window.openMyCard === 'function') { window.openMyCard(); return; }
    if (!TRIAL) openDlg('');
  }
  function render() {
    if (!badge) return;
    if (!L || !answered) { badge.style.display = 'none'; return; }
    var pulsing = Date.now() < pulseUntil;
    var label = learnerLabel(), description = '', markup = '';
    badge.style.display = 'flex';
    if (status && COL[status.color]) {
      var c = COL[status.color], cp = CP[status.cp];
      badge.className = status.color + (pulsing ? ' pulse' : '');
      description = c.word + ' sticker' + (cp && cp.back ? '. Break until ' + cp.back : '');
      markup = '<svg viewBox="0 0 40 40" aria-hidden="true">' + c.svg + '</svg>';
    } else {
      badge.className = 'wait' + (offline ? ' off' : '');
      markup = '<i></i>';
    }
    markup += '<span class="sg-identity">' + esc(label) + '</span>' + (offline ? '<span class="o">offline</span>' : '');
    // Focusing the parent during a pointer click must keep its target alive.
    if (markup !== badgeMarkup) { badge.innerHTML = markup; badgeMarkup = markup; }
    var title = label + (description ? '. ' + description : '') + (offline ? '. Offline' : '') + '. Open My card';
    badge.title = title; badge.setAttribute('aria-label', title);
    placeBadge();
    clearTimeout(pulseTo);
    if (pulsing) pulseTo = setTimeout(render, pulseUntil - Date.now() + 50);
  }
  function applyStatus(j) {
    var st = (j && j.stickers) || {}, best = null;
    Object.keys(st).forEach(function (k) {
      var v = st[k];
      if (v && COL[v.color] && (!best || String(v.at || '') > String(best.at || ''))) best = { cp: k, color: v.color, at: v.at };
    });
    status = best;
    var key = best ? best.cp + ':' + best.color : '';
    if (key !== (ld(K_SEEN) || '')) {
      sv(K_SEEN, key);
      if (key) pulseUntil = Date.now() + 10000;
    }
  }
  function poll() {
    if (!L || document.hidden || pollBusy) return;
    var frame = document.querySelector('#p1.on'), checking = false;
    try { checking = !!(frame && frame.contentDocument.querySelector('[data-role="check"].active')); } catch (e) {}
    var interval = MOCK ? 1500 : (checking ? 5000 : (CFG.poll || 30000));
    if (Date.now() - lastPollAt < interval) return;
    lastPollAt = Date.now(); pollBusy = true;
    var q = '/status?id=' + encodeURIComponent(L.id) + (since ? '&since=' + encodeURIComponent(since) : '') + (L.token ? '&token=' + encodeURIComponent(L.token) : '');
    req('GET', q).then(function (r) {
      if (r.status !== 200 && r.status !== 304) { fails++; if (fails >= 2) offline = true; render(); return; }
      answered = true;
      fails = 0; offline = false;
      if (r.status === 200 && r.json) { if (r.json.serverTime) since = r.json.serverTime; applyStatus(r.json); }
      render();
    }, function () { fails++; if (fails >= 2) offline = true; render(); }).finally(function () { pollBusy = false; });
  }
  /* the learner's saved forms go to the server when they change (so a facilitator can read them) */
  var lastSent = '', syncTimer = 0, syncBusy = false;
  function readForms() {
    var o = {}, any = false;
    FORMS.forEach(function (f) { var v = ld(f[1]); if (v) { try { o[f[0]] = JSON.parse(v); any = true; } catch (e) {} } });
    return any ? o : null;
  }
  function sync() {
    if (!L || syncBusy || document.hidden) return;
    var f = readForms(); if (!f) return;
    var s = JSON.stringify(f); if (s === lastSent) return;
    syncBusy = true;
    req('POST', '/sync', { id: L.id, token: L.token || undefined, forms: f }).then(function (r) {
      if (r.status === 200) {
        lastSent = s;
        FORMS.forEach(function (pair) { if (f[pair[0]]) sv(pair[1] + ':synced', JSON.stringify(f[pair[0]])); });
      }
    }, function () {}).finally(function () { syncBusy = false; });
  }
  function startPoll() {
    clearInterval(timer); clearInterval(syncTimer);
    timer = setInterval(poll, MOCK ? 1500 : 5000);
    syncTimer = setInterval(sync, MOCK ? 1500 : 4000);
    lastSent = '';
    poll(); sync();
  }

  /* ---- join dialog ---- */
  function focusDeck() {
    try { var f = document.querySelector('iframe.on'); if (f) f.contentWindow.focus(); } catch (e) {}
  }
  function openDlg(msg) {
    inp.value = L ? L.id : '';
    err.textContent = msg || '';
    dlg.className = 'on';
    dlg.querySelector('.lv').style.display = L ? '' : 'none';
    setTimeout(function () { inp.focus(); inp.select(); }, 30);
  }
  function closeDlg() { dlg.className = ''; focusDeck(); }
  function join(id, silent) {
    id = String(id || '').trim().toLowerCase();
    if (!id) { err.textContent = 'Type the ID your facilitator gave you.'; return; }
    err.textContent = 'Checking…';
    req('POST', '/join', { id: id }).then(function (r) {
      if (r.status === 200 && r.json) {
        L = { id: r.json.id || id, name: r.json.name || '', table: r.json.table || '', token: r.json.token || '' };
        sv(K_L, JSON.stringify(L)); status = null; since = ''; offline = false; fails = 0;
        render(); startPoll(); closeDlg();
      } else if (r.status === 404) {
        openDlg('That ID was not found. Check it with your facilitator.');
      } else {
        openDlg('Something went wrong. Try again in a moment.');
      }
    }, function () {
      openDlg('Cannot reach the server. You can keep working; try again later.');
    });
  }
  function leave() {
    clearInterval(timer); clearInterval(syncTimer); rm(K_L); rm(K_SEEN); L = null; status = null; render(); closeDlg();
  }

  function init() {
    badge = document.createElement('button');
    badge.id = 'sg-badge'; badge.type = 'button'; badge.title = 'My card';
    badge.onclick = openCard;
    document.body.appendChild(badge);

    dlg = document.createElement('div');
    dlg.id = 'sg-dlg'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-label', 'Join with your ID');
    dlg.innerHTML = '<div class="c"><h3>Your ID</h3><p>Type the ID your facilitator gave you, for example colab017.</p>' +
      '<input type="text" maxlength="9" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="ID"><div class="e" role="alert"></div>' +
      '<div class="b"><button type="button" class="lv">Leave</button><button type="button" class="cl">Close</button><button type="button" class="p">Join</button></div></div>';
    document.body.appendChild(dlg);
    inp = dlg.querySelector('input'); err = dlg.querySelector('.e');
    dlg.querySelector('.p').onclick = function () { join(inp.value); };
    dlg.querySelector('.cl').onclick = closeDlg;
    dlg.querySelector('.lv').onclick = leave;
    inp.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (e.key === 'Enter') join(inp.value);
      else if (e.key === 'Escape') closeDlg();
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });

    if (MOCK) {
      var mp = document.createElement('div');
      mp.id = 'sg-mock';
      mp.innerHTML = '<span>Preview facilitator:</span>' +
        '<button type="button" data-c="green" style="background:#3E8F68;color:#fff">Green</button>' +
        '<button type="button" data-c="yellow" style="background:#D9A43A">Yellow</button>' +
        '<button type="button" data-c="red" style="background:#C9463A;color:#fff">Red</button>' +
        '<button type="button" data-c="">Clear</button>';
      mp.onclick = function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (!L) return;
        var c = b.getAttribute('data-c'), all = {};
        try { all = JSON.parse(ld(K_MOCK) || '{}'); } catch (e) {}
        if (c) all[L.id] = { s1: { color: c, at: new Date().toISOString() } }; else delete all[L.id];
        sv(K_MOCK, JSON.stringify(all)); poll();
      };
      document.body.appendChild(mp);
    }

    window.addEventListener('storage', function (e) { if (e.key === FORMS[0][1] || e.key === null) render(); });
    window.addEventListener('focus', render);
    window.addEventListener('resize', placeBadge);
    window.addEventListener('message', function (e) {
      var frame = document.querySelector('iframe.on');
      if (frame && e.source === frame.contentWindow) placeBadge();
    });
    render();
    if (TRIAL) { startPoll(); return; }
    if (L) startPoll();
    if (Q.id && (!L || L.id.toLowerCase() !== String(Q.id).toLowerCase())) join(Q.id, true);
    else if (!L && (Q.join !== undefined || MOCK)) openDlg('');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
