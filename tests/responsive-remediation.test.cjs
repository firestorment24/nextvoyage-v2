const assert=require('node:assert/strict');
const fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
const css=read('app/globals.css'), nav=read('components/Navigation.tsx'), layout=read('app/layout.tsx'), home=read('app/page.tsx'), footer=read('components/Footer.tsx'), consent=read('components/WebsiteAnalytics.tsx'), plan=read('app/plan/page.tsx'), data=read('lib/data/commercial-experiences.ts');
const checks=[
 ()=>assert.ok(!layout.includes('DiscoveryCallCTA') && !home.includes('SeasonalSpotlight')),
 ()=>assert.ok(nav.includes('data-nv-navigation-open={isOpen}')),
 ()=>assert.ok(consent.includes('data-nv-analytics-panel')),
 ()=>assert.ok(footer.includes('<WebsiteAnalytics />')),
 ()=>assert.ok(consent.includes('{edit && (') && consent.includes('aria-expanded={edit}') && !consent.includes('fixed bottom')),
 ()=>assert.ok(!css.includes('.nv-discovery-float')),
 ()=>assert.ok(nav.includes('nv-wordmark')&&!nav.includes('text-ellipsis')),
 ()=>assert.ok(css.includes('white-space: normal;')),
 ()=>assert.ok(plan.includes('text-4xl break-words')),
 ...['ocean','holiday'].map(name=>()=>{assert.ok(data.includes("image:'/collections/"+name+".webp'"));const b=fs.readFileSync('public/collections/'+name+'.webp');assert.equal(b.toString('ascii',8,12),'WEBP');assert.ok(b.length<350000);}),
];
checks.forEach(f=>f());
console.log(checks.length+' responsive remediation checks passed');
