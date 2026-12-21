const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
function load(path) {
 const exports={};
 const code=ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
 vm.runInNewContext(code,{exports,Date,URL,URLSearchParams,JSON});
 return exports;
}
const c=load('lib/data/commercial-experiences.ts'), e=load('lib/data/events.ts'), a=load('lib/website-analytics.ts'), s=load('lib/commercial-event-status.ts');
const checks=[];
for(const col of c.COMMERCIAL_COLLECTIONS){
 checks.push(()=>assert.equal(c.getCollection(col.slug).name,col.name));
 checks.push(()=>assert.ok(a.isPublicPage('/collections/'+col.slug)));
 checks.push(()=>assert.ok(c.collectionInquiry(col).includes(encodeURIComponent(col.name))));
}
for(const concept of c.EVENT_CONCEPTS){
 checks.push(()=>assert.ok(s.eligibleEvent(e.ALL_EVENTS,concept.title,'2026-12-21'),concept.title));
 checks.push(()=>assert.ok(a.isPublicPage('/events/experiences/'+concept.slug)));
 checks.push(()=>assert.equal(s.eligibleEvent(e.ALL_EVENTS,concept.title,'2099-01-01'),undefined));
}
const valid={title:'Example',dateStatus:'verified',startDate:'2027-01-01',endDate:'2027-01-02',verifiedOn:'2026-12-21',sourceUrl:'https://example.com'};
checks.push(
 ()=>assert.equal(s.eligibleEvent([{...valid,dateStatus:'reference'}],'Example','2026-12-21'),undefined),
 ()=>assert.equal(s.eligibleEvent([{...valid,startDate:'2027-02-30'}],'Example','2026-12-21'),undefined),
 ()=>assert.equal(s.eligibleEvent([{...valid,endDate:'2026-12-31'}],'Example','2026-12-21'),undefined),
 ()=>assert.equal(s.eligibleEvent([valid,valid],'Example','2026-12-21'),undefined),
 ()=>assert.equal(s.eligibleEvent([{...valid,sourceUrl:'javascript:alert(1)'}],'Example','2026-12-21'),undefined),
 ()=>assert.equal(a.isPublicPage('/internal/wave-season'),false),
 ()=>assert.equal(a.isPublicPage('/collections/private-client'),false),
 ()=>assert.equal(a.isPublicPage('/events/experiences/unknown'),false),
 ()=>assert.equal(a.isPublicPage('/inquiry'),false),
 ()=>assert.ok(!fs.readFileSync('app/sitemap.xml/route.ts','utf8').includes('/internal/')),
 ()=>assert.ok(fs.readFileSync('app/internal/wave-season/page.tsx','utf8').includes("process.env.VERCEL_ENV!=='preview'")),
 ()=>assert.equal(new Set(c.collectionPaths).size,c.collectionPaths.length),
 ()=>assert.equal(new Set(c.eventPaths).size,c.eventPaths.length)
);
checks.forEach(f=>f()); console.log(checks.length+' commercial architecture checks passed');
