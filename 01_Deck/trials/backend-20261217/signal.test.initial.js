const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.resolve(__dirname, '../../../../01_Deck/build/signal.js'), 'utf8');
const flush = () => new Promise(resolve => setImmediate(resolve));

// Run the actual frontend with controlled time and deferred HTTP responses.
function harness(entries = {}) {
  let now = 100000, checking = false;
  const storage = new Map(Object.entries(entries)), elements = [], intervals = [], calls = [];
  function element() {
    const children = new Map();
    return {style:{}, className:'', innerHTML:'', setAttribute(){}, addEventListener(){},
      querySelector(selector) {
        if (!children.has(selector)) children.set(selector, element());
        return children.get(selector);
      }};
  }
  const context = {
    colabTrial:{id:'colab001'}, COLAB_SIGNAL:{api:'/api/trial', poll:30000},
    location:{search:'?mock=1&id=colab002&join=1'},
    document:{readyState:'complete', hidden:false, createElement:element,
      body:{appendChild:e=>elements.push(e)},
      querySelector:selector=>selector === '#p1.on' && checking
        ? {contentDocument:{querySelector:()=>({})}} : null},
    localStorage:{getItem:k=>storage.get(k) ?? null, setItem:(k,v)=>storage.set(k,v), removeItem:k=>storage.delete(k)},
    Date:class extends Date { static now() { return now; } },
    setTimeout:()=>1, clearTimeout(){}, clearInterval(){},
    setInterval:(fn,ms)=>{intervals.push({fn,ms});return intervals.length;},
    fetch:(url,options)=>new Promise(resolve=>calls.push({url,options,
      respond:(status,body={})=>resolve({status,json:async()=>body})}))
  };
  context.window = context;
  vm.runInNewContext(source, context);
  return {storage, calls, elements, badge:elements.find(e=>e.id==='sg-badge'),
    tickPoll(ms,check=false) { now+=ms; checking=check; intervals.find(i=>i.ms===5000).fn(); },
    tickSync() { intervals.find(i=>i.ms===4000).fn(); }};
}

test('trial session overrides query identity/mock and badge waits for a successful status answer', async()=>{
  const h = harness({'colab-day2::learner':JSON.stringify({id:'colab003'})});
  assert.equal(h.calls.length,1);
  assert.equal(h.calls[0].url,'/api/trial/status?id=colab001');
  assert.ok(!h.elements.some(e=>e.id==='sg-mock'));
  assert.equal(h.badge.style.display,'none');
  h.calls[0].respond(503);
  await flush();
  assert.equal(h.badge.style.display,'none');
  h.tickPoll(30000);
  h.calls[1].respond(200,{stickers:{},serverTime:'first'});
  await flush();
  assert.equal(h.badge.style.display,'flex');
  assert.match(h.badge.innerHTML,/colab001/);
  assert.ok(!h.calls.some(c=>c.url.endsWith('/join')));
});

test('polls every 30 seconds normally and 5 seconds at check-in; HTTP errors mark offline and recover', async()=>{
  const h = harness();
  h.calls[0].respond(200,{stickers:{},serverTime:'first'});
  await flush();
  h.tickPoll(25000);
  assert.equal(h.calls.length,1);
  h.tickPoll(5000);
  assert.equal(h.calls.length,2);
  h.calls[1].respond(503);
  await flush();
  assert.doesNotMatch(h.badge.innerHTML,/offline/);
  h.tickPoll(5000,true);
  assert.equal(h.calls.length,3);
  h.calls[2].respond(401);
  await flush();
  assert.match(h.badge.innerHTML,/offline/);
  h.tickPoll(5000,true);
  h.calls[3].respond(304);
  await flush();
  assert.doesNotMatch(h.badge.innerHTML,/offline/);
  h.tickPoll(5000);
  assert.equal(h.calls.length,4);
});

test('sync does not overlap and acknowledges the sent snapshot rather than later local edits', async()=>{
  const key = 'colab-day2::mission-card';
  const h = harness({[key]:JSON.stringify({task:'first',unknown:'kept'})});
  const syncs = () => h.calls.filter(c=>c.url.endsWith('/sync'));
  assert.equal(syncs().length,1);
  assert.equal(JSON.parse(syncs()[0].options.body).id,'colab001');
  h.storage.set(key,JSON.stringify({task:'second',unknown:'kept'}));
  h.tickSync();
  assert.equal(syncs().length,1);
  syncs()[0].respond(200);
  await flush();
  assert.equal(JSON.parse(h.storage.get(key+':synced')).task,'first');
  assert.equal(JSON.parse(h.storage.get(key)).task,'second');
  h.tickSync();
  assert.equal(syncs().length,2);
  assert.equal(JSON.parse(syncs()[1].options.body).forms.card.task,'second');
  syncs()[1].respond(200);
  await flush();
  h.tickSync();
  assert.equal(syncs().length,2);
  assert.equal(h.storage.get(key+':synced'),h.storage.get(key));
});
