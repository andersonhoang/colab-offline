const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { test } = require('node:test');

const sections = path.resolve(__dirname, '../../../01_Deck/sections');
const html = fs.readFileSync(path.join(sections, 'Sprint2_part_review.html'), 'utf8');
const code = html.slice(
  html.indexOf('(function(){', html.indexOf('/* ---- mission card + tester log')),
  html.indexOf('/* ---- reusable clock')
);

// Execute the actual section's form IIFE; only the browser surfaces are stubbed.
function boot(initial = {}, opening = {}) {
  const store = {
    'colab-day2::mission-card': JSON.stringify(initial),
    'colab-day2::opening-card': JSON.stringify(opening)
  };
  const elements = {}, events = {};
  function element(id, key) {
    return elements[id] || (elements[id] = {
      id, dataset: key ? { k: key } : {}, value: '', textContent: '', hidden: false,
      classList: { toggle() {} }, handlers: {},
      addEventListener(name, listener) { this.handlers[name] = listener; }
    });
  }
  const fields = [
    ['kAgent', 'agent'], ['kUser', 'user'], ['kTask', 'task'], ['kNm', 'nm'],
    ['kIn', 'input'], ['kExp', 'exp'], ['kOff', 'off'],
    ['r1l', 'r1.line'], ['r2t', 'r2.typed'], ['r2l', 'r2.line'], ['op', 'opinion']
  ].map(([id, key]) => element(id, key));
  ['kScope', 'kScopeText', 'kSt', 'lgSt', 'kClr', 'kAi', 'kAis', 'lgCp',
    'sw1', 'sw2', 'sf1', 'sf2', 'swc1', 'swc2', 'swSt'].forEach(id => element(id));
  const context = {
    localStorage: { getItem: key => store[key] || null, setItem: (key, value) => { store[key] = value; } },
    document: { getElementById: element, querySelectorAll: selector => selector === '[data-k]' ? fields : [] },
    window: { addEventListener: (name, listener) => { events[name] = listener; } },
    Date, confirm: () => true, navigator: {}
  };
  vm.runInNewContext(code, context);
  return {
    store, elements, events,
    refresh: context.window._refreshOpeningCarryover,
    read: () => JSON.parse(store['colab-day2::mission-card']),
    edit(id, value) { elements[id].value = value; elements[id].handlers.input(); },
    updateOpening(value) {
      store['colab-day2::opening-card'] = JSON.stringify(value);
      events.storage({ key: 'colab-day2::opening-card' });
    }
  };
}

test('prefills only approved fields and preserves existing answers and unknown keys', () => {
  const b = boot({ unknown: { keep: true }, off: 'Never publish', agent: 'Agent' },
    { nm: 'Ada', a: 'Draft a post', b: 'A clear draft', c: 'Scheduling' });
  assert.equal(b.elements.kNm.value, 'Ada');
  assert.equal(b.elements.kTask.value, 'Draft a post');
  assert.equal(b.elements.kExp.value, 'A clear draft');
  assert.equal(b.elements.kOff.value, 'Never publish');
  assert.equal(b.elements.kAgent.value, 'Agent');
  assert.equal(b.elements.kScopeText.textContent, 'Scheduling');
  assert.deepEqual(b.read().unknown, { keep: true });
  b.edit('kUser', 'A busy colleague');
  assert.deepEqual(b.read().unknown, { keep: true });
});

test('Opening updates refresh the scope without overwriting edits or nonempty prefills', () => {
  const b = boot({}, { nm: 'Ada', a: 'Draft a post', b: 'A clear draft', c: 'Scheduling' });
  b.edit('kTask', 'My edited task');
  b.updateOpening({ nm: 'New name', a: 'Replacement', b: 'New result', c: 'Images' });
  assert.equal(b.elements.kTask.value, 'My edited task');
  assert.equal(b.elements.kNm.value, 'Ada');
  assert.equal(b.elements.kExp.value, 'A clear draft');
  assert.equal(b.elements.kScopeText.textContent, 'Images');
});

test('intentional empty edits remain empty across refresh and reload', () => {
  const b = boot({}, { nm: 'Ada', a: 'Task', b: 'Result' });
  b.edit('kExp', '');
  b.refresh();
  assert.equal(b.elements.kExp.value, '');
  assert.equal(b.read()._openingEdited.exp, true);
  const reopened = boot(b.read(), { nm: 'New name', a: 'Replacement', b: 'New result' });
  assert.equal(reopened.elements.kExp.value, '');
});

test('late Opening answers prefill empty fields and scope is rendered as text', () => {
  const b = boot({ future: 9 });
  b.updateOpening({ nm: 'Late', a: 'New task', b: 'Result', c: '<img src=x>' });
  assert.equal(b.elements.kTask.value, 'New task');
  assert.equal(b.elements.kScopeText.textContent, '<img src=x>');
  assert.equal(b.elements.kScope.hidden, false);
  assert.equal(b.read().future, 9);
  b.updateOpening({ c: '' });
  assert.equal(b.elements.kScope.hidden, true);
});

test('Clear explicitly empties choice values so a server merge cannot resurrect them', () => {
  const initial = {
    task: 'Task', 'r1.line': 'Reply', 'r1.match': 'yes', 'r2.match': 'part',
    'r1.wrong': ['facts'], 'r2.wrong': ['boundaries'], unknown: { keep: true }
  };
  const b = boot(initial, { a: 'Opening task', b: 'Opening result' });
  b.elements.kClr.onclick();
  b.refresh();
  const cleared = b.read();
  assert.equal(b.elements.kTask.value, '');
  assert.equal(cleared['r1.line'], '');
  assert.equal(cleared['r1.match'], '');
  assert.equal(cleared['r2.match'], '');
  assert.deepEqual(cleared['r1.wrong'], []);
  assert.deepEqual(cleared['r2.wrong'], []);
  assert.deepEqual(cleared._openingEdited, { nm: true, task: true, exp: true });
  const serverMerged = { ...initial, ...cleared };
  assert.equal(serverMerged['r1.match'], '');
  assert.deepEqual(serverMerged['r2.wrong'], []);
  assert.deepEqual(serverMerged.unknown, { keep: true });
});

test('Opening saves preserve unknown stored keys', () => {
  const source = fs.readFileSync(path.join(sections, 'Opening_part_review.html'), 'utf8');
  const openingCode = source.slice(
    source.indexOf('(function(){', source.indexOf('/* ---------- your card')),
    source.indexOf('var h=parseInt(location.hash', source.indexOf('/* ---------- your card'))
  );
  let stored = JSON.stringify({ nm: 'Ada', future: { keep: true } });
  const elements = {};
  const element = id => elements[id] || (elements[id] = {
    value: '', style: {}, classList: { toggle() {} }, handlers: {},
    addEventListener(name, listener) { this.handlers[name] = listener; }
  });
  vm.runInNewContext(openingCode, {
    localStorage: { getItem: () => stored, setItem: (_, value) => { stored = value; } },
    document: { getElementById: element }, Date, confirm: () => true
  });
  elements.wA.value = 'My task';
  elements.wA.handlers.input();
  assert.equal(JSON.parse(stored).a, 'My task');
  assert.deepEqual(JSON.parse(stored).future, { keep: true });
});
