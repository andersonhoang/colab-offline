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
  for(const obsolete of ['New feature and visitor',"['acc'","['x1.line'",'f.card.feat']) assert.ok(!text.includes(obsolete),obsolete);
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
