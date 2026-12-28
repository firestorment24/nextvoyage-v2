const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = p => fs.readFileSync(p,'utf8');
const collections = require('../lib/data/commercial-experiences.ts');
const ledger = require('../lib/data/events.ts');
const status = require('../lib/commercial-event-status.ts');
const analytics = require('../lib/website-analytics.ts');
const seasonal = require('../lib/internal-seasonal-content.ts');
let checks=0;
const check = (fn) => { fn(); checks++; };
for(const c of collections.COMMERCIAL_COLLECTIONS) {
  check(()=>assert.equal(collections.getCollection(c.slug).name,c.name));
  check(()=>assert.ok(collections.COLLECTION_PLANNING[c.slug].searchTitle.length>10));
  check(()=>assert.equal(collections.COLLECTION_PLANNING[c.slug].prompts.length,3));
  check(()=>assert.ok(analytics.isPublicPage('/collections/'+c.slug)));
  check(()=>assert.equal(new URL(collections.collectionInquiry(c),'https://nexvoyagecollective.com').searchParams.get('collection'),c.name));
}
check(()=>assert.equal(new Set(Object.values(collections.COLLECTION_PLANNING).map(c=>c.searchTitle)).size,collections.COMMERCIAL_COLLECTIONS.length));
for(const c of collections.EVENT_CONCEPTS) {
  check(()=>assert.ok(status.eligibleEvent(ledger.ALL_EVENTS,c.title,'2026-12-28'),c.title));
  check(()=>assert.equal(status.eligibleEvent(ledger.ALL_EVENTS,c.title,'2099-01-01'),undefined));
  check(()=>assert.ok(analytics.isPublicPage('/events/experiences/'+c.slug)));
}
check(()=>assert.ok(!analytics.isPublicPage('/inquiry') && !analytics.isPublicPage('/internal/wave-season')));
check(()=>assert.equal(analytics.isProduction('preview.vercel.app'),false));
check(()=>assert.ok(!read('app/layout.tsx').includes('DiscoveryCallCTA') && !read('app/page.tsx').includes('SeasonalSpotlight')));
check(()=>assert.ok(read('components/Footer.tsx').includes('tel:+16562352212') && read('components/Footer.tsx').includes('<WebsiteAnalytics />')));
check(()=>assert.ok(read('components/WebsiteAnalytics.tsx').includes('{edit && (') && !read('components/WebsiteAnalytics.tsx').includes('fixed bottom')));
check(()=>assert.ok(read('app/inquiry/page.tsx').includes('if (!isProduction(window.location.hostname))') && read('app/inquiry/page.tsx').includes('useState(true)')));
check(()=>assert.ok(read('app/inquiry/page.tsx').includes('htmlFor={fieldId}') && read('app/inquiry/page.tsx').includes('cloneElement(child, {id:fieldId})')));
check(()=>assert.ok(read('app/collections/page.tsx').includes('fill sizes=') && read('app/collections/[slug]/page.tsx').includes('fill sizes=')));
check(()=>assert.ok(read('app/page.tsx').includes('preload') && read('app/page.tsx').includes('sizes="100vw"')));
check(()=>assert.ok(read('app/robots.ts').includes("process.env.VERCEL_ENV === 'preview'") && read('app/robots.ts').includes("'/internal/'")));
check(()=>assert.ok(!read('app/sitemap.xml/route.ts').includes('/internal/')));
check(()=>assert.ok(read('app/internal/wave-season/page.tsx').includes("process.env.VERCEL_GIT_COMMIT_REF!=='website-commercial-phase-iii'")));
check(()=>assert.equal(seasonal.parseInternalSeasonalContent(JSON.stringify({publicationStatus:'published'})),null));
console.log(checks+' Phase IV source and data checks passed');
