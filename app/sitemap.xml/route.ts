import { NextResponse } from 'next/server'
import {collectionPaths,EVENT_CONCEPTS} from '@/lib/data/commercial-experiences';
import {ALL_EVENTS} from '@/lib/data/events';
import {eligibleEvent,ledgerToday} from '@/lib/commercial-event-status';  


const BASE_URL = 'https://nexvoyagecollective.com'

const staticRoutes = [  
'',  
'/archive',  
'/journal',  
'/journeys',  
'/founder',  
'/services',  
'/mandate',  
'/perspective',  
'/selected-engagements',  
'/private-client-partners',  
'/events',
'/collections',
'/holidays',
'/celebrating-her',  
'/how-it-works',  
'/collective',  
'/roi-of-rest',  
'/safety',  
'/inquiry',  
'/privacy',  
'/privacy-policy',  
'/terms',  
'/terms-and-conditions',  
]  

export async function GET() {  
const routes=[...staticRoutes,...collectionPaths,'/plan',...EVENT_CONCEPTS.filter(c=>eligibleEvent(ALL_EVENTS,c.title,ledgerToday())).map(c=>'/events/experiences/'+c.slug)];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>  
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">  
${routes  
  .map(  
    (route) => `  
  <url>  
    <loc>${BASE_URL}${route}</loc>  
  
    <changefreq>monthly</changefreq>  
    <priority>${route === '' ? '1.0' : '0.8'}</priority>  
  </url>`  
  )  
  .join('')}  
</urlset>`

return new NextResponse(sitemapXml, {  
  headers: {  
    'Content-Type': 'application/xml',  
    'Cache-Control': 'public, max-age=3600, s-maxage=86400',  
  },  
})  
}  
