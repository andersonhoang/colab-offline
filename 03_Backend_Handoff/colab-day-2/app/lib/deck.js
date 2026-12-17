const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, 'CoLab_Day2_Deck.html'), 'utf8').replaceAll('\r\n', '\n');
const config = /<script>window\.COLAB_SIGNAL=\{[^\n]*\};<\/script>/g;

module.exports = function renderDeck({id, run, forms}) {
  if (!/^colab\d{3}$/.test(id) || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(run)) throw Error('Invalid deck session');
  if ((source.match(config) || []).length !== 1) throw Error('Deck configuration marker changed; rebuild and review');
  if (!source.includes('var TRIAL = window.colabTrial || null;') || !source.includes('colab-day2::opening-card') || !source.includes('colab-day2::mission-card')) throw Error('Deck integration hooks missing; rebuild and review');
  const prefix = 'colab-day2::' + run + '::' + id + '::';
  const initial = JSON.stringify({id, forms: forms || {}, prefix}).replaceAll('<', '\\u003c');
  return source.replaceAll('colab-day2::', prefix).replace(config, () =>
    '<script>window.COLAB_SIGNAL={api:"/api/trial",poll:30000};window.colabTrial=' + initial + ';' +
    'try{for(const [key,name] of [["opening","opening-card"],["card","mission-card"]]){' +
    'const k=colabTrial.prefix+name;const form=colabTrial.forms[key];' +
    'const local=localStorage.getItem(k);const synced=localStorage.getItem(k+":synced");' +
    'if(!local||local===synced){if(form&&Object.keys(form).length){' +
    'const value=JSON.stringify(form);localStorage.setItem(k,value);localStorage.setItem(k+":synced",value);' +
    '}else{localStorage.removeItem(k);localStorage.removeItem(k+":synced");}}}}catch{}' +
    '</script>');
};
