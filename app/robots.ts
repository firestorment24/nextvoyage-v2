import type { MetadataRoute } from 'next'

const BASE_URL = 'https://nexvoyagecollective.com'

export default function robots(): MetadataRoute.Robots {  
if (process.env.VERCEL_ENV === 'preview') return { rules: { userAgent: '*', disallow: '/' } };
return {  
rules: [  
  {  
    userAgent: '*',  
    allow: '/',  
    disallow: [  
      '/internal/',
      '/admin/',  
      '/api/',  
      '/terminal/',  
      '/lead/',  
      '/manifest/',  
      '/consent/',  
      '/success/',  
      '/the-reserve.html',  
      '/ontact/',  
    ],  
  },  
],  
sitemap: `${BASE_URL}/sitemap.xml`,  
host: BASE_URL,  
}  
}  
 
