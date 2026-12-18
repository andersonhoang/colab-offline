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
  const elements = {}, events = {}, copied = [];
  function element(id, key) {
    return elements[id] || (elements[id] = {
      id, dataset: key ? { k: key } : {}, value: '', textContent: '', hidden: false,
      classList: { toggle() {} }, handlers: {},
      addEventListener(name, listener) { this.handlers[name] = listener; }
    });
  }
  const fields = [
    ['kAgent', 'agent'], ['kUser', 'user'], ['kTask', 'task'], ['kNm', 'nm'],
    ['kScope', 'scope'], ['kIn', 'input'], ['kExp', 'exp'], ['kOff', 'off'],
    ['r1l', 'r1.line'], ['r2t', 'r2.typed'], ['r2l', 'r2.line'], ['op', 'opinion']
  ].map(([id, key]) => element(id, key));
  const chips = ['nm', 'user', 'task', 'exp', 'scope'].map(key => {
    const chip = element('chip-' + key);
    chip.dataset.for = key;
    return chip;
  });
  ['kNote', 'kSt', 'lgSt', 'kClr', 'kAi', 'kAis', 'lgCp',
    'sw1', 'sw2', 'sf1', 'sf2', 'swc1', 'swc2', 'swSt'].forEach(id => element(id));
  const context = {
    localStorage: { getItem: key => store[key] || null, setItem: (key, value) => { store[key] = value; } },
    document: {
      getElementById: element,
      querySelectorAll: selector => selector === '[data-k]' ? fields : selector === '.chip[data-for]' ? chips : []
    },
    window: { addEventListener: (name, listener) => { events[name] = listener; } },
    Date, confirm: () => true,
    navigator: { clipboard: { writeText: text => { copied.push(text); return Promise.resolve(); } } }
  };
  vm.runInNewContext(code, context);
  return {
    store, elements, events, copied,
    refresh: context.window._refreshOpeningCarryover,
    read: () => JSON.parse(store['colab-day2::mission-card']),
    edit(id, value) { elements[id].value = value; elements[id].handlers.input(); },
    updateOpening(value) {
      store['colab-day2::opening-card'] = JSON.stringify(value);
      events.storage({ key: 'colab-day2::opening-card' });
    }
  };
}

test('prefills all five approved mappings, records provenance, and preserves other answers and unknown keys', () => {
  const b = boot({ unknown: { keep: true }, off: 'Never publish', agent: 'Agent' },
    { nm: 'Ada', who: 'A busy colleague', a: 'Draft a post', b: 'A clear draft', c: 'Scheduling' });
  assert.equal(b.elements.kNm.value, 'Ada');
  assert.equal(b.elements.kTask.value, 'Draft a post');
  assert.equal(b.elements.kExp.value, 'A clear draft');
  assert.equal(b.elements.kUser.value, 'A busy colleague');
  assert.equal(b.elements.kScope.value, 'Scheduling');
  assert.equal(b.elements.kOff.value, 'Never publish');
  assert.equal(b.elements.kAgent.value, 'Agent');
  assert.deepEqual(b.read()._fromCard, { nm: true, user: true, task: true, exp: true, scope: true });
  for (const key of ['nm', 'user', 'task', 'exp', 'scope']) assert.equal(b.elements['chip-' + key].hidden, false);
  assert.equal(b.elements.kNote.hidden, false);
  assert.deepEqual(b.read().unknown, { keep: true });
  b.edit('kUser', 'A busy colleague');
  assert.equal(b.elements['chip-user'].hidden, true);
  assert.deepEqual(b.read().unknown, { keep: true });
});

test('Opening updates do not overwrite manual answers or existing nonempty prefills', () => {
  const b = boot({}, { nm: 'Ada', who: 'Colleague', a: 'Draft a post', b: 'A clear draft', c: 'Scheduling' });
  b.edit('kTask', 'My edited task');
  b.edit('kScope', 'My edited scope');
  b.updateOpening({ nm: 'New name', who: 'New user', a: 'Replacement', b: 'New result', c: 'Images' });
  assert.equal(b.elements.kTask.value, 'My edited task');
  assert.equal(b.elements.kNm.value, 'Ada');
  assert.equal(b.elements.kExp.value, 'A clear draft');
  assert.equal(b.elements.kUser.value, 'Colleague');
  assert.equal(b.elements.kScope.value, 'My edited scope');
  assert.equal(b.elements['chip-task'].hidden, true);
  assert.equal(b.elements['chip-scope'].hidden, true);
  assert.equal(b.elements['chip-nm'].hidden, false);
});

test('intentional empty edits across all five mapped fields survive refresh and reload', () => {
  const b = boot({}, { nm: 'Ada', who: 'Colleague', a: 'Task', b: 'Result', c: 'Scheduling' });
  for (const id of ['kNm', 'kUser', 'kTask', 'kExp', 'kScope']) b.edit(id, '');
  b.refresh();
  for (const id of ['kNm', 'kUser', 'kTask', 'kExp', 'kScope']) assert.equal(b.elements[id].value, '');
  assert.deepEqual(b.read()._openingEdited, { nm: true, user: true, task: true, exp: true, scope: true });
  assert.equal(b.elements.kNote.hidden, true);
  const reopened = boot(b.read(), { nm: 'New name', who: 'New user', a: 'Replacement', b: 'New result', c: 'New scope' });
  for (const id of ['kNm', 'kUser', 'kTask', 'kExp', 'kScope']) assert.equal(reopened.elements[id].value, '');
});

test('late Opening answers prefill missing fields as editable plain text', () => {
  const b = boot({ future: 9 });
  b.updateOpening({ nm: 'Late', who: 'Colleague', a: 'New task', b: 'Result', c: '<img src=x>' });
  assert.equal(b.elements.kTask.value, 'New task');
  assert.equal(b.elements.kScope.value, '<img src=x>');
  assert.equal(b.elements.kUser.value, 'Colleague');
  assert.equal(b.read().future, 9);
  b.edit('kScope', 'Images');
  assert.equal(b.read().scope, 'Images');
  assert.equal(b.elements['chip-scope'].hidden, true);
});

test('legacy rows without who, scope, or provenance retain existing data and accept only available source fields', () => {
  const b = boot({ nm: 'Existing name', task: 'Existing journey', unknown: { keep: true } },
    { nm: 'Opening name', a: 'Opening task', b: 'Expected', c: 'Scheduling' });
  assert.equal(b.elements.kNm.value, 'Existing name');
  assert.equal(b.elements.kTask.value, 'Existing journey');
  assert.equal(b.elements.kUser.value, '');
  assert.equal(b.elements.kScope.value, 'Scheduling');
  assert.equal(b.elements.kExp.value, 'Expected');
  assert.deepEqual(b.read()._fromCard, { scope: true, exp: true });
  assert.equal(b.elements['chip-nm'].hidden, true);
  assert.equal(b.elements['chip-task'].hidden, true);
  assert.equal(b.elements['chip-user'].hidden, true);
  b.updateOpening({ who: 'New colleague' });
  assert.equal(b.elements.kUser.value, 'New colleague');
  assert.equal(b.elements['chip-user'].hidden, false);
  assert.deepEqual(b.read().unknown, { keep: true });
});

test('legacy manual edit metadata blocks newly mapped fields and preserves unknown metadata', () => {
  const b = boot({
    _openingEdited: { task: true, user: true, scope: true },
    _fromCard: { task: true, futureField: true }, future: 'keep'
  }, { nm: 'Ada', who: 'Colleague', a: 'Task', b: 'Result', c: 'Scheduling' });
  assert.equal(b.elements.kTask.value, '');
  assert.equal(b.elements.kUser.value, '');
  assert.equal(b.elements.kScope.value, '');
  assert.equal(b.elements['chip-task'].hidden, true);
  assert.equal(b.elements.kNm.value, 'Ada');
  assert.equal(b.read()._fromCard.futureField, true);
  assert.equal(b.read().future, 'keep');
});

test('copy prompt and mission-card log include current scope and the builder laptop test records', async () => {
  const b = boot({
    agent: 'Draft helper', input: 'Help draft this', off: 'Never publish',
    'r1.line': 'First answer', 'r1.match': 'yes', 'r1.wrong': [],
    'r2.typed': 'My own words', 'r2.line': 'Second answer', 'r2.match': 'part',
    'r2.wrong': ['facts'], opinion: 'Needs one correction', future: 'keep'
  }, { nm: 'Ada', who: 'Colleague', a: 'Draft a post', b: 'A clear draft', c: 'Scheduling' });
  b.edit('kScope', 'Images and scheduling');
  b.elements.kAi.onclick();
  b.elements.lgCp.onclick();
  await Promise.resolve();
  assert.equal(b.copied.length, 2);
  assert.match(b.copied[0], /User \(who it is for\): Colleague/);
  assert.match(b.copied[0], /User journey \(what the user does, step by step\): Draft a post/);
  assert.match(b.copied[0], /Out of scope: Images and scheduling/);
  assert.match(b.copied[1], /MISSION CARD\nAgent: Draft helper/);
  assert.match(b.copied[1], /Out of scope: Images and scheduling/);
  assert.match(b.copied[1], /Off limits: Never publish/);
  assert.match(b.copied[1], /Line judged: First answer\nMatched the card: Yes/);
  assert.match(b.copied[1], /Typed: My own words\nLine judged: Second answer\nMatched the card: Partly/);
  assert.match(b.copied[1], /Went wrong: facts/);
  assert.match(b.copied[1], /Opinion: Needs one correction/);
  assert.doesNotMatch(b.copied[1], /tester.?id|builder.?id|pair.?id/i);
  assert.equal(b.read().future, 'keep');
});

test('Clear explicitly empties choice values so a server merge cannot resurrect them', () => {
  const initial = {
    task: 'Task', user: 'Colleague', scope: 'Scheduling', 'r1.line': 'Reply', 'r1.match': 'yes', 'r2.match': 'part',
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
  assert.deepEqual(cleared._openingEdited, { nm: true, user: true, task: true, exp: true, scope: true });
  assert.deepEqual(cleared._fromCard, {});
  assert.equal(cleared.user, '');
  assert.equal(cleared.scope, '');
  assert.equal(b.elements.kNote.hidden, true);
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
  elements.wWho.value = 'My colleagues';
  elements.wWho.handlers.input();
  assert.equal(JSON.parse(stored).a, 'My task');
  assert.equal(JSON.parse(stored).who, 'My colleagues');
  assert.deepEqual(JSON.parse(stored).future, { keep: true });
});
