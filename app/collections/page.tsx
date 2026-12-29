import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Travel Collections',
  description: 'Explore NexVoyage Collective’s tailored luxury travel collections: cruises, romance, celebrations, heritage, sanctuaries, groups and global events.',
  alternates: { canonical: '/collections' },
};

const collections: { name: string; description: string; image: string; href: string }[] = [
  { name: 'The Celebration Collection', description: 'Milestone birthdays, reunions, sisterhood and the moments that deserve more than a reservation.', image: 'https://cdn.marblism.com/8f0Q4_uKAAF.webp', href: '/celebrating-her' },
  { name: 'The Romance Collection', description: 'Honeymoons, anniversaries and destination weddings, shaped around the two of you.', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', href: '/collections/romance' },
  { name: 'The Ocean Collection', description: 'Considered journeys by sea and river, from intimate expedition vessels to refined ocean cruises.', image: 'https://images.unsplash.com/photo-1554254648-2d58a1bc3fd5?auto=format&fit=crop&w=1200&q=80', href: '/collections/ocean' },
  { name: 'The Heritage Collection', description: 'Ancestral connections, cultural discovery and journeys that bring meaning to a place.', image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=1200&q=80', href: '/collections/heritage' },
  { name: 'The Sanctuary Collection', description: 'Distinctive hotels, villas, private retreats and exceptional places to restore.', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80', href: '/collections/sanctuary' },
  { name: 'The Collective Collection', description: 'Family reunions, affinity groups, executive retreats and shared celebrations.', image: 'https://cdn.marblism.com/uDxOTr-smRl.webp', href: '/collections/collective' },
  { name: 'The Event Ledger', description: 'Music, sport, culture and meaningful gatherings across the globe.', href: '/events', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80' },
];

export default function CollectionsPage() {
  return <main className="min-h-screen bg-[#0A0A0A] px-6 pb-24 pt-32 text-white">
    <header className="mx-auto mb-16 max-w-3xl border-b border-white/10 pb-12 text-center">
      <h1 className="font-serif text-5xl font-light text-[#D4AF37] md:text-7xl">The Collections</h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70">Start with the kind of journey you want to experience. We will take care of the details, with each itinerary designed around you.</p>
    </header>
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
      {collections.map(collection => <article key={collection.name} className="flex flex-col overflow-hidden border border-white/10 bg-[#111111] transition-colors hover:border-[#D4AF37]/50">
        <img src={collection.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover opacity-85" />
        <div className="flex flex-1 flex-col p-7 md:p-8">
          <h2 className="font-serif text-3xl font-light text-[#D4AF37]">{collection.name}</h2>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-white/75">{collection.description}</p>
          <Link data-nv-action="collection_select" data-nv-collection={collection.name} href={collection.href} className="mt-6 inline-flex border-t border-white/10 pt-5 text-xs uppercase tracking-wider text-[#D4AF37]">Explore Collection →</Link>
        </div>
      </article>)}
    </div>
  </main>;
}
