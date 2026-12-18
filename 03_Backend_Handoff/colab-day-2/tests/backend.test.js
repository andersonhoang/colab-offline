const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const render = require('../app/lib/deck');
const handler = require('../app/api/colab');
const run = '12345678-1234-1234-1234-123456789012';
const model = {id:'colab001',run,forms:{opening:{nm:'Demo'},card:{unknown:'kept'}}};
function bootstrap(forms, entries = {}) {
  const html = render({...model, forms});
  const script = /<script>(window.COLAB_SIGNAL=.*?)<\/script>/s.exec(html)[1];
  const storage = new Map(Object.entries(entries));
  const context = {window:{},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}};
  context.window = context;
  vm.runInNewContext(script, context);
  return {html,storage};
}
test('personalization separates learner/run storage and escapes embedded form markup',()=>{
  const html=render({...model,forms:{opening:{nm:'</script><script>unsafe()</script>'}}});
  assert.ok(html.includes('\\u003c/script>'));
  assert.ok(html.includes(`colab-day2::${run}::colab001::opening-card`));
  assert.ok(!html.includes('colab-day2::opening-card'));
  const other=render({...model,id:'colab002'});
  assert.ok(other.includes(`colab-day2::${run}::colab002::opening-card`));
  assert.ok(!other.includes(`colab-day2::${run}::colab001::`));
});
test('restore loads server forms and unknown metadata on a clean browser',()=>{
  const key=`colab-day2::${run}::colab001::mission-card`;
  const card={unknown:'kept',_openingEdited:{task:true}};
  const {storage}=bootstrap({card});
  assert.deepEqual(JSON.parse(storage.get(key)),card);
  assert.equal(storage.get(key),storage.get(key+':synced'));
});
test('restore preserves Opening audience, mission scope and carry-over metadata',()=>{
  const forms={opening:{nm:'Demo',who:'Team leads',a:'Review a weekly update',b:'One accurate summary',c:'Publishing'},
    card:{user:'Team leads',task:'Paste, review, approve',scope:'Publishing',_fromCard:{user:true,task:true,scope:true},unknown:'retained'}};
  const {storage}=bootstrap(forms);
  for(const [form,suffix] of [['opening','opening-card'],['card','mission-card']]) {
    const key=`colab-day2::${run}::colab001::${suffix}`;
    assert.deepEqual(JSON.parse(storage.get(key)),forms[form]);
    assert.equal(storage.get(key),storage.get(key+':synced'));
  }
});
test('older saved rows without new optional fields restore unchanged',()=>{
  const forms={opening:{nm:'Existing learner',a:'Existing scenario'},card:{task:'Existing task',off:'No publishing'}};
  const {storage}=bootstrap(forms);
  const opening=JSON.parse(storage.get(`colab-day2::${run}::colab001::opening-card`));
  const card=JSON.parse(storage.get(`colab-day2::${run}::colab001::mission-card`));
  assert.deepEqual(opening,forms.opening);
  assert.deepEqual(card,forms.card);
  assert.equal(Object.hasOwn(opening,'who'),false);
  assert.equal(Object.hasOwn(card,'scope'),false);
  assert.equal(Object.hasOwn(card,'_fromCard'),false);
});
test('My card popup uses the signed-in learner/run storage keys',()=>{
  const html=render(model);
  const frames=[...html.matchAll(/\bsrcdoc="([\s\S]*?)"/g)].map(m=>m[1].replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
  const popups=frames.filter(frame=>frame.includes('var CARDS='));
  assert.equal(popups.length,5,'Every section must contain the My card popup');
  for(const popup of popups) {
    assert.ok(popup.includes(`opening:{key:'colab-day2::${run}::colab001::opening-card'`));
    assert.ok(popup.includes(`mission:{key:'colab-day2::${run}::colab001::mission-card'`));
    assert.ok(popup.includes("['who','Who is it for?']"));
    assert.ok(popup.includes("['scope','Out of scope']"));
    assert.ok(!popup.includes("key:'colab-day2::opening-card'"));
  }
});
test('restore preserves unsynced offline work but refreshes acknowledged local values',()=>{
  const key=`colab-day2::${run}::colab001::opening-card`;
  const old=JSON.stringify({nm:'Old'}),dirty=JSON.stringify({nm:'Offline work'});
  assert.equal(bootstrap({opening:{nm:'Server'}},{[key]:dirty,[key+':synced']:old}).storage.get(key),dirty);
  assert.equal(JSON.parse(bootstrap({opening:{nm:'Server'}},{[key]:old,[key+':synced']:old}).storage.get(key)).nm,'Server');
});
test('malformed learner and run identifiers are rejected',()=>{
  assert.throws(()=>render({...model,id:'colab001<script>'}),/Invalid deck session/);
  assert.throws(()=>render({...model,run:'------------------------------------'}),/Invalid deck session/);
});
test('all section and console inline JavaScript parses',()=>{
  const root=path.resolve(__dirname,'../../..');
  const files=fs.readdirSync(path.join(root,'01_Deck/sections')).filter(f=>f.endsWith('_part_review.html')).map(f=>path.join(root,'01_Deck/sections',f));
  files.push(path.resolve(__dirname,'../app/public/facilitator.html'));
  for(const file of files) for(const m of fs.readFileSync(file,'utf8').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/type=["']application\/json["']/i.test(m[1])) JSON.parse(m[2]);
    else new vm.Script(m[2],{filename:file});
  }
});
test('console uses current fields and name search without obsolete Sprint 3 blocks',()=>{
  const text=fs.readFileSync(path.resolve(__dirname,'../app/public/facilitator.html'),'utf8');
  assert.ok(text.includes('Find a name or ID'));
  assert.ok(text.includes("['nm', 'Name']"));
  for(const field of ["['who', 'Who is it for?']","['a', 'What does it do for them?']","['task', 'User journey']","['scope', 'Out of scope']"]) assert.ok(text.includes(field),field);
  for(const obsolete of ['New feature and visitor',"['acc'","['x1.line'",'f.card.feat']) assert.ok(!text.includes(obsolete),obsolete);
});
test('console displays new fields, accepts older rows and keeps sample carry-over consistent',()=>{
  const text=fs.readFileSync(path.resolve(__dirname,'../app/public/facilitator.html'),'utf8');
  const context={Date,localStorage:{},esc:s=>String(s??'').replaceAll('<','&lt;').replaceAll('>','&gt;')};
  const sample=text.slice(text.indexOf('  var T0 ='),text.indexOf('  function mockRoster()'));
  const sections=text.slice(text.indexOf('  var MATCH ='),text.indexOf('  function paintDetail()'));
  vm.runInNewContext(sample+'\n'+sections,context);
  const current=context.sampleForms({n:1,id:'colab001'});
  for(const [key,from] of Object.entries({nm:'nm',user:'who',task:'a',exp:'b',scope:'c'})) {
    assert.equal(current.card[key],current.opening[from]);
    assert.equal(current.card._fromCard[key],true);
  }
  const old={opening:{nm:'Existing learner',a:'Existing scenario'},card:{task:'Existing task'}};
  const opening=context.secHtml(context.SECTIONS[0],old,{});
  const mission=context.secHtml(context.SECTIONS[1],old,{});
  assert.ok(opening.includes('<dt>Who is it for?</dt><dd class="none">Nothing yet</dd>'));
  assert.ok(mission.includes('<dt>Out of scope</dt><dd class="none">Nothing yet</dd>'));
  const currentHtml=context.secHtml(context.SECTIONS[0],{opening:{who:'<audience>'}},{});
  assert.ok(currentHtml.includes('&lt;audience&gt;'));
  assert.ok(!context.secHtml(context.SECTIONS[1],current,{}).includes('_fromCard'));
});
test('sync proxy forwards new fields and metadata unchanged without making a real request',async()=>{
  const originalFetch=global.fetch;
  const originalUrl=process.env.SUPABASE_URL,originalKey=process.env.SUPABASE_PUBLISHABLE_KEY;
  process.env.SUPABASE_URL='https://database.invalid';
  process.env.SUPABASE_PUBLISHABLE_KEY='test-only-not-a-key';
  const forms={opening:{who:'Team leads'},card:{scope:'Publishing',_fromCard:{user:true,scope:true},unknown:'retained'}};
  let captured;
  global.fetch=async(url,options)=>{captured={url,body:JSON.parse(options.body)};return {ok:true,json:async()=>({status:200,body:{}})}};
  const res={setHeader(){},status(n){this.code=n;return this},json(v){this.body=v;return this}};
  try {
    await handler({query:{action:'sync'},method:'POST',headers:{'content-type':'application/json',cookie:'colab_trial_learner='+ 'a'.repeat(64)},body:{forms}},res);
    assert.equal(res.code,200);
    assert.equal(captured.url,'https://database.invalid/rest/v1/rpc/colab_trial_call');
    assert.equal(captured.body.p_action,'sync');
    assert.deepEqual(captured.body.p_data.forms,forms);
  } finally {
    global.fetch=originalFetch;
    if(originalUrl===undefined) delete process.env.SUPABASE_URL; else process.env.SUPABASE_URL=originalUrl;
    if(originalKey===undefined) delete process.env.SUPABASE_PUBLISHABLE_KEY; else process.env.SUPABASE_PUBLISHABLE_KEY=originalKey;
  }
});
test('proxy rejects invalid request bodies before reaching the database',async()=>{
  const original=global.fetch;
  global.fetch=()=>{throw Error('Unexpected network request')};
  const makeRes=()=>({headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.body=v;return this}});
  try {
    for(const [body,type,expected] of [['{','application/json',400],[[], 'application/json',400],[{},'text/plain',415]]){
      const res=makeRes();
      await handler({query:{action:'sync'},method:'POST',headers:{'content-type':type},body},res);
      assert.equal(res.code,expected);
    }
    const res=makeRes();
    await handler({query:{action:'unknown'},method:'GET',headers:{}},res);
    assert.equal(res.code,404);
  } finally {global.fetch=original;}
});
test('API source contains no embedded Supabase project URL or publishable key',()=>{
  const api=fs.readFileSync(path.resolve(__dirname,'../app/api/colab.js'),'utf8');
  assert.ok(!api.includes('sb_publishable_'));
  assert.ok(!api.includes('.supabase.co'));
  assert.ok(api.includes('process.env.SUPABASE_PUBLISHABLE_KEY'));
});
