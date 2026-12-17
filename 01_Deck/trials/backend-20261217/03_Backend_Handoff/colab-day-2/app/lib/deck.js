const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname,'CoLab_Day2_Deck.html'),'utf8').replaceAll('\r\n','\n');

module.exports = function renderDeck({id,run,forms}) {
  if (!/^colab\d{3}$/.test(id) || !/^[0-9a-f-]{36}$/.test(run)) throw Error('Invalid deck session');
  const prefix = 'colab-day2::' + run + '::' + id + '::';
  const initial = JSON.stringify({id,forms,prefix}).replaceAll('<','\\u003c');
  return source
    .replaceAll('colab-day2::',prefix)
    .replace(/<script>window\.COLAB_SIGNAL=\{[^\n]*\};<\/script>/,
      () => '<script>window.COLAB_SIGNAL={api:"/api/trial",poll:30000};window.colabTrial='+initial+';'+
      'try{for(const [key,name] of [["opening","opening-card"],["card","mission-card"]]){'+
      'const k=colabTrial.prefix+name; const form=colabTrial.forms[key];'+
      'const local=localStorage.getItem(k);const synced=localStorage.getItem(k+":synced");if(!local||local===synced){if(form&&Object.keys(form).length){const value=JSON.stringify(form);localStorage.setItem(k,value);localStorage.setItem(k+":synced",value);}else{localStorage.removeItem(k);localStorage.removeItem(k+":synced");}}}}catch{}'+
      '</script>')
    .replace("var MOCK = Q.mock === '1';","var MOCK = false;")
    .replace("if (L) startPoll();\n    if (Q.id", "if(window.colabTrial){L={id:window.colabTrial.id}; render(); startPoll(); return;}\n    if (L) startPoll();\n    if (Q.id")
    .replace("badge.onclick = function () { openDlg(''); };","badge.onclick = function () { if (!window.colabTrial) openDlg(''); };")
    .replace("var status = null, offline", "var lastPollAt = 0, pollBusy = false, status = null, offline")
    .replace("if (!L || document.hidden) return;", `if (!L || document.hidden || pollBusy) return;
    var frame = document.querySelector('#p1.on');
    var checking = frame && frame.contentDocument.querySelector('[data-role="check"].active');
    var interval = checking ? 5000 : CFG.poll;
    if (Date.now() - lastPollAt < interval) return;
    lastPollAt = Date.now(); pollBusy = true;`)
    .replace("      fails = 0; offline = false;", "      if(r.status>=400){fails++; if(fails>=2) offline=true; render(); return;}\n      fails = 0; offline = false;")
    .replace("fails++; if (fails >= 2) offline = true; render(); });","fails++; if (fails >= 2) offline = true; render(); }).finally(function(){pollBusy=false;});")
    .replace("var lastSent = '', syncTimer = 0;","var lastSent = '', syncTimer = 0, syncBusy = false;")
    .replace("    if (!L) return;\n    var f = readForms();","    if (!L || syncBusy || document.hidden) return;\n    var f = readForms();")
    .replace("    req('POST', '/sync'", "    syncBusy=true; req('POST', '/sync'")
    .replace("if (r.status === 200) lastSent = s; }, function () {});","if (r.status === 200) { lastSent=s; try{FORMS.forEach(function(pair){if(f[pair[0]]) localStorage.setItem(pair[1]+ ':synced',JSON.stringify(f[pair[0]]));});}catch{} } }, function () {}).finally(function(){syncBusy=false;});")
    .replace("Math.max(2000, CFG.poll || 5000)","5000");
};

