import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {COMMERCIAL_COLLECTIONS} from '@/lib/data/commercial-experiences';
import {outlineButton} from '@/components/CommercialJourney';

export const metadata:Metadata={title:'Luxury Travel Collections',description:'Explore personalized luxury cruises, honeymoons, celebrations, heritage journeys, distinctive hotels, group escapes and festive travel.',alternates:{canonical:'/collections'}};
export default function CollectionsPage(){
 return <main className="min-h-screen bg-[#0A0A0A] px-5 pb-24 pt-32 text-white md:px-10">
  <div className="mx-auto max-w-6xl">
   <header className="max-w-3xl space-y-5 border-b border-white/15 pb-10"><h1 className="text-5xl font-light text-[#D4AF37] sm:text-7xl">The Collections</h1><p className="max-w-2xl text-lg leading-relaxed text-white/75">Start with the kind of journey you want to experience. We will shape the details around you.</p></header>
   <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{COMMERCIAL_COLLECTIONS.map(c=><article key={c.slug} className="flex flex-col overflow-hidden border border-white/15 bg-[#141414] transition hover:border-[#D4AF37]/60"><div className="relative aspect-[16/10] w-full overflow-hidden"><Image src={c.image} alt={c.imageAlt} fill sizes="(max-width: 767px) 95vw, (max-width: 1023px) 46vw, (max-width: 1280px) 30vw, 370px" className="object-cover"/></div><div className="flex flex-1 flex-col p-6"><h2 className="text-2xl font-light text-[#E5C976]">{c.name}</h2><p className="mt-3 flex-1 text-sm leading-relaxed text-white/75">{c.description}</p><Link data-nv-action="collection_select" data-nv-collection={c.name} href={'/collections/'+c.slug} className="mt-6 border-t border-white/15 pt-4 text-sm text-[#E5C976] underline-offset-4 hover:underline">Explore collection →</Link></div></article>)}
   <article className="flex flex-col justify-center gap-5 border border-[#D4AF37]/40 bg-[#17140d] p-8"><h2 className="text-3xl font-light text-[#E5C976]">The Event Ledger</h2><p className="text-sm leading-relaxed text-white/75">Music, sport, culture and meaningful gatherings across the globe.</p><Link data-nv-action="collection_select" data-nv-collection="The Event Ledger" href="/events" className={outlineButton}>Explore the ledger</Link></article></div>
   <div className="mt-12 border-t border-white/15 pt-8"><Link href="/plan" className="text-[#E5C976] underline underline-offset-4">Not sure where to begin? See how we plan your journey.</Link></div>
  </div>
 </main>
}
