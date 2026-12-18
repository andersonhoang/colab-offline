const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.resolve(__dirname, '../../../01_Deck/build/signal.js'), 'utf8');
const flush = () => new Promise(resolve => setImmediate(resolve));

// Run the actual frontend with controlled time and deferred HTTP responses.
function harness(entries = {}) {
  let now = 100000, checking = false, visible = true, clock = null, cardIcon = {left:1228,top:64,right:1264,bottom:100,width:36,height:36};
  const storage = new Map(Object.entries(entries)), elements = [], intervals = [], calls = [], messages = [], listeners = new Map();
  const frame = {getBoundingClientRect:()=>({left:0,top:0}),
    contentWindow:{postMessage:(data,origin)=>messages.push({data,origin})},
    contentDocument:{querySelector:selector=>selector==='[data-role="check"].active' ? (checking ? {} : null)
      : selector==='#mcBtn' ? (cardIcon && {getBoundingClientRect:()=>cardIcon})
      : selector==='.slide.active[data-role="conv"] .clk' ? (clock && {getBoundingClientRect:()=>clock}) : null}};
  function element() {
    const children = new Map();
    return {style:{}, className:'', innerHTML:'', attributes:{}, setAttribute(k,v){this.attributes[k]=v}, addEventListener(){},
      getBoundingClientRect(){const right=1280-parseFloat(this.style.right||12),top=parseFloat(this.style.top||12);return {left:right-240,right,top,bottom:top+34,width:240,height:34}},
      querySelector(selector) {
        if (!children.has(selector)) children.set(selector, element());
        return children.get(selector);
      }};
  }
  const context = {
    colabTrial:{id:'colab001'}, COLAB_SIGNAL:{api:'/api/trial', poll:30000},
    location:{search:'?mock=1&id=colab002&join=1'},
    innerWidth:1280,
    addEventListener:(type,fn)=>{if(!listeners.has(type))listeners.set(type,[]);listeners.get(type).push(fn)},
    document:{readyState:'complete', hidden:false, createElement:element,
      body:{appendChild:e=>elements.push(e)},
      querySelector:selector=>selector==='iframe.on' ? (visible ? frame : null) : selector==='#p1.on' && checking ? frame : null},
    localStorage:{getItem:k=>storage.get(k) ?? null, setItem:(k,v)=>storage.set(k,v), removeItem:k=>storage.delete(k)},
    Date:class extends Date { static now() { return now; } },
    setTimeout:()=>1, clearTimeout(){}, clearInterval(){},
    setInterval:(fn,ms)=>{intervals.push({fn,ms});return intervals.length;},
    fetch:(url,options)=>new Promise(resolve=>calls.push({url,options,
      respond:(status,body={})=>resolve({status,json:async()=>body})}))
  };
  context.window = context;
  vm.runInNewContext(source, context);
  return {storage, calls, elements, messages, frame, context, badge:elements.find(e=>e.id==='sg-badge'),
    emit(type,event={}){(listeners.get(type)||[]).forEach(fn=>fn(event))},
    setVisible(value){visible=value},
    setClock(value){clock=value},setCardIcon(value){cardIcon=value},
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

test('badge labels code and Opening name in every sticker state, refreshing safely on storage/focus', async()=>{
  const key='colab-day2::opening-card', h=harness({[key]:JSON.stringify({nm:'  Anna  ',who:'Managers'})});
  const status=h.calls.find(c=>c.url.includes('/status'));
  status.respond(200,{stickers:{},serverTime:'first'});await flush();
  assert.match(h.badge.innerHTML,/colab001 · Anna/);
  for(const color of ['green','yellow','red']){
    h.tickPoll(30000);h.calls.at(-1).respond(200,{stickers:{s1:{color,at:color}},serverTime:color});await flush();
    assert.match(h.badge.innerHTML,/colab001 · Anna/);
    assert.match(h.badge.attributes['aria-label'],new RegExp(color,'i'));
  }
  h.storage.set(key,JSON.stringify({nm:'<img src=x onerror=bad()>'}));
  h.emit('storage',{key});assert.match(h.badge.innerHTML,/&lt;img/);assert.doesNotMatch(h.badge.innerHTML,/<img/);
  h.storage.set(key,JSON.stringify({nm:'Nguyen '.repeat(40)}));h.emit('focus');
  assert.ok(h.badge.title.includes('Nguyen '.repeat(39)));
  h.storage.set(key,JSON.stringify({nm:' '}));h.emit('storage',{key});
  assert.match(h.badge.innerHTML,/>colab001<\/span>/);assert.doesNotMatch(h.badge.innerHTML,/colab001 ·/);
  h.storage.set(key,'broken JSON');h.emit('focus');assert.match(h.badge.innerHTML,/>colab001<\/span>/);
});

test('trial badge posts My card only to the visible iframe, never opens the ID dialog',async()=>{
  const h=harness();h.calls[0].respond(200,{stickers:{}});await flush();
  let markup=h.badge.innerHTML,writes=0;
  Object.defineProperty(h.badge,'innerHTML',{get:()=>markup,set:value=>{markup=value;writes++}});
  h.emit('focus');assert.equal(writes,0,'focus must preserve the pointer click target');
  h.badge.onclick();assert.equal(h.messages.length,1);assert.equal(h.messages[0].data.type,'mycard-open');
  assert.equal(h.messages[0].origin,'*');assert.ok(!h.elements.find(e=>e.id==='sg-dlg').className);
  h.setVisible(false);h.badge.onclick();assert.equal(h.messages.length,1);
  assert.ok(!h.elements.find(e=>e.id==='sg-dlg').className);
  let standalone=0;h.context.openMyCard=()=>standalone++;h.badge.onclick();assert.equal(standalone,1);
});

test('badge avoids the convention clock and scaled My card icon and resets on section changes',async()=>{
  const h=harness();h.calls[0].respond(200,{stickers:{}});await flush();
  assert.equal(h.badge.style.right,'12px');assert.equal(h.badge.style.top,'12px');
  h.setClock({left:1000,right:1200,top:32,bottom:150,width:200,height:118});
  h.emit('message',{source:h.frame.contentWindow,data:{t:'pos'}});
  assert.ok(h.badge.getBoundingClientRect().right<1000);
  h.setClock(null);h.emit('resize');assert.equal(h.badge.style.right,'12px');
  h.setCardIcon({left:1228,right:1264,top:20,bottom:56,width:36,height:36});h.emit('resize');
  assert.ok(h.badge.getBoundingClientRect().right<1228);
  const css=fs.readFileSync(path.resolve(__dirname,'../../../01_Deck/build/signal.css'),'utf8');
  assert.match(css,/#sg-badge\{[^}]*height:34px/);
  assert.match(css,/#sg-badge \.sg-identity\{[^}]*text-overflow:ellipsis[^}]*white-space:nowrap/);
  assert.doesNotMatch(css,/@keyframes sgp\{[^\n]*transform:/);
});

test('sync forwards who, scope and provenance unchanged, without adding pairing IDs',async()=>{
  const opening={nm:'Anna',who:'New managers',a:'Explain one handover',b:'Uses supplied facts',c:'Publishing'};
  const card={user:'New managers',scope:'Publishing',_fromCard:{nm:true,user:true,task:true,exp:true,scope:true},unknown:'keep'};
  const h=harness({'colab-day2::opening-card':JSON.stringify(opening),'colab-day2::mission-card':JSON.stringify(card)});
  const sent=JSON.parse(h.calls.find(c=>c.url.endsWith('/sync')).options.body);
  assert.deepEqual(sent.forms,{opening,card});assert.equal(sent.id,'colab001');
  assert.equal(sent.tester,undefined);assert.equal(sent.builder,undefined);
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
