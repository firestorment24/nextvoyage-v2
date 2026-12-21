const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const code = ts.transpileModule(fs.readFileSync('lib/website-analytics.ts','utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const exportsObj = {};
vm.runInNewContext(code,{exports:exportsObj,URL,URLSearchParams,Date,JSON});
const a = exportsObj;
const plain = x => JSON.parse(JSON.stringify(x));
const checks = [
  () => assert.deepEqual(plain(a.parseCampaign('?utm_source=facebook&utm_medium=organic_social&utm_campaign=event_ledger&email=private')), {nv_source:'facebook',nv_medium:'organic_social',nv_campaign:'event_ledger'}),
  () => assert.equal(a.parseCampaign('?utm_source=facebook&utm_medium=organic_social&utm_campaign=private@example.com'),null),
  () => assert.equal(a.parseCampaign('?utm_source=facebook&utm_source=instagram&utm_medium=organic_social&utm_campaign=brand'),null),
  () => assert.equal(a.parseCampaign('?utm_source=facebook&utm_medium=email&utm_campaign=brand'),null),
  () => assert.equal(a.parseCampaign('?utm_source=constructor&utm_medium=email&utm_campaign=brand'),null),
  () => assert.equal(a.savedCampaign('{"nv_source":"evil","nv_medium":"email","nv_campaign":"brand"}'),null),
  () => assert.equal(a.isPublicPage('/inquiry'),false),
  () => assert.equal(a.isPublicPage('/proposals/client'),false),
  () => assert.equal(a.isProduction('preview.vercel.app'),false),
  () => assert.deepEqual(plain(a.resolveInteraction('/events',{nvAction:'event_filter',nvCategory:'music'})),[{name:'event_filter',params:{event_category:'music'}}]),
  () => assert.deepEqual(plain(a.resolveInteraction('/events',{nvAction:'event_inquiry',nvCategory:'music',nvTitle:'Public Festival',nvEdition:'upcoming'},'/inquiry?event=private')), [{name:'event_inquiry',params:{event_category:'music',event_title:'Public Festival',event_edition:'upcoming'}},{name:'inquiry_start',params:{}}]),
  () => assert.deepEqual(plain(a.resolveInteraction('/collections',{nvAction:'collection_select',nvCollection:'The Ocean Collection'},'/inquiry?name=private')), [{name:'collection_select',params:{collection_name:'The Ocean Collection'}},{name:'inquiry_start',params:{}}]),
  () => assert.deepEqual(plain(a.resolveInteraction('/collections',{nvAction:'collection_select',nvCollection:'private@example.com'})),[]),
  () => assert.deepEqual(plain(a.resolveInteraction('/inquiry',{},'https://cal.com/nexvoyagecollective/discovery-call')),[]),
  () => assert.deepEqual(plain(a.resolveInteraction('/',{},'https://cal.com/nexvoyagecollective/discovery-call?email=private')), [{name:'consultation_click',params:{}}]),
  () => assert.deepEqual(plain(a.resolveInteraction('/',{},'https://example.org/inquiry')),[]),
];
function storage() { const m = new Map(); return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}; }
checks.push(() => {
  const local=storage(), session=storage();
  a.markConfirmedInquiry(local,session,'nexvoyagecollective.com'); assert.equal(session.getItem(a.LEAD_KEY),null);
  local.setItem(a.CHOICE_KEY,'allow');
  a.markConfirmedInquiry(local,session,'preview.vercel.app'); assert.equal(session.getItem(a.LEAD_KEY),null);
  a.markConfirmedInquiry(local,session,'nexvoyagecollective.com'); assert.equal(a.consumeConfirmedInquiry(session),true);
  assert.equal(a.consumeConfirmedInquiry(session),false);
  session.setItem(a.LEAD_KEY,String(Date.now()-31*60000)); assert.equal(a.consumeConfirmedInquiry(session),false);
});
checks.forEach(f=>f());
console.log(checks.length+' analytics boundary checks passed');
