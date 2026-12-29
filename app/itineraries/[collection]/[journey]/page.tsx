import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { curatedItineraries, findItinerary } from '@/lib/data/curated-itineraries';

type PageProps = { params: Promise<{ collection: string; journey: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return curatedItineraries.map(({ collection, slug }) => ({ collection, journey: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { collection, journey } = await params;
  const plan = findItinerary(collection, journey);
  if (!plan) return {};
  return {
    title: plan.title + ' | ' + plan.collectionName,
    description: plan.intro,
    alternates: { canonical: plan.path },
    openGraph: { title: plan.title, description: plan.intro, url: plan.path, type: 'website',
      images: [{ url: plan.image, alt: plan.alt }] },
  };
}

export default async function ItineraryPage({ params }: PageProps) {
  const { collection, journey } = await params;
  const plan = findItinerary(collection, journey);
  if (!plan) notFound();

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F4EFE6]">
      <header className="relative isolate flex min-h-[420px] items-end overflow-hidden border-b border-white/10 md:min-h-[520px]">
        <img src={plan.image} alt={plan.alt} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-[#0A0A0A]/20" />
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-36 md:px-12 md:pb-16">
          <Link href={plan.back} className="text-xs uppercase tracking-[0.14em] text-[#D4AF37] hover:underline">← {plan.collectionName}</Link>
          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Curated itinerary</p>
          <h1 className="mt-4 max-w-4xl break-words font-serif text-5xl font-light leading-tight md:text-7xl">{plan.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">{plan.intro}</p>
        </div>
      </header>
      <section aria-label="Journey overview" className="mx-auto grid max-w-6xl gap-6 px-6 py-10 sm:grid-cols-3 md:px-12">
        {[['Suggested duration', plan.duration], ['Journey route', plan.route], ['Style of stay', plan.stay]].map(([label,value]) => (
          <div key={label} className="border-t border-[#D4AF37]/50 pt-4">
            <p className="text-xs uppercase tracking-[0.14em] text-[#D4AF37]">{label}</p>
            <p className="mt-3 text-lg font-light leading-snug">{value}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12 md:pb-24">
        <h2 className="font-serif text-4xl font-light md:text-5xl">Your journey, day by day</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">An illustrative itinerary with room for the unexpected and the unhurried. Every day can be tailored to your interests, pace and travel dates.</p>
        <ol className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {plan.days.map(([days,title,detail]) => (
            <li key={days} className="grid gap-3 py-6 sm:grid-cols-[8rem_1fr] sm:gap-8 md:py-8">
              <p className="pt-1 text-xs uppercase tracking-[0.14em] text-[#D4AF37]">{days}</p>
              <div>
                <h3 className="text-2xl font-light">{title}</h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75 md:text-base">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="border-y border-white/10 bg-[#111111]">
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16">
          <h2 className="font-serif text-3xl font-light md:text-4xl">Tailored to you</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/75 md:text-base">We will refine accommodations or vessel selection, transportation, experiences, dining, accessibility and the details that make this journey yours. This is an inspirational planning itinerary, not a quoted package or confirmed reservation. Dates, routes, event admission, schedules, prices, inclusions and availability are verified before a proposal is issued.</p>
          <p className="mt-4 text-xs leading-relaxed text-white/50">Destination and experience photography is illustrative; specific properties, vessels and event access are confirmed separately. <a href={plan.source} target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:underline">Photo via Unsplash</a>.</p>
        </div>
      </section>
      <section aria-label="Journey inquiry" className="mx-auto max-w-4xl px-6 py-16 text-center md:py-24">
        <h2 className="font-serif text-4xl font-light md:text-5xl">Make this journey your own.</h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75">Tell us who is traveling, when you would like to go and what matters most. We will shape the next steps together.</p>
        <Link href={plan.inquiry} data-nv-action="collection_select" data-nv-collection={plan.collectionName} className="mt-8 inline-flex min-h-12 items-center justify-center border border-[#D4AF37] bg-[#D4AF37] px-7 py-4 text-center text-xs font-medium uppercase tracking-[0.14em] text-black transition-colors hover:bg-transparent hover:text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]">Discuss this journey →</Link>
        <div className="mt-6"><Link href={plan.back} className="text-xs uppercase tracking-[0.14em] text-[#D4AF37] hover:underline">Explore other journeys</Link></div>
      </section>
    </main>
  );
}
