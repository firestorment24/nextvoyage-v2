import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { journeyPath, journeySlug, findItinerary } from '@/lib/data/curated-itineraries';
import { collectionEditorials, findCollection } from '@/lib/data/collection-editorials';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return collectionEditorials.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const collection = findCollection((await params).slug);
  if (!collection) return {};
  const path = `/collections/${collection.slug}`;
  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: path },
    openGraph: {
      title: collection.name,
      description: collection.description,
      url: path,
      type: 'website',
      images: [{ url: collection.hero, alt: collection.heroAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: collection.name,
      description: collection.description,
      images: [collection.hero],
    },
  };
}

const primary = 'inline-flex items-center justify-center border border-[#D4AF37] bg-[#D4AF37] px-6 py-4 text-center font-sans text-xs font-medium uppercase tracking-[0.16em] text-black transition-colors hover:bg-transparent hover:text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]';
const secondary = 'inline-flex items-center justify-center border border-[#D4AF37]/60 px-6 py-4 text-center font-sans text-xs uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]';

export default async function CollectionPage({ params }: PageProps) {
  const collection = findCollection((await params).slug);
  if (!collection) notFound();
  const inquiry = `/inquiry?collection=${encodeURIComponent(collection.name)}`;

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F4EFE6]">
      <section className="relative isolate flex min-h-[72vh] items-end overflow-hidden md:min-h-[86vh]">
        <img src={collection.hero} alt={collection.heroAlt} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-black/25" />
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-36 md:px-12 md:pb-20">
          <Link href="/collections" className="inline-flex text-xs uppercase tracking-[0.16em] text-[#D4AF37] hover:underline">← All Collections</Link>
          <h1 className="mt-8 max-w-4xl text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-7xl">{collection.name}</h1>
          <p className="mt-4 max-w-3xl text-2xl font-serif font-light text-[#D4AF37] md:text-4xl">{collection.headline}</p>
          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/85 md:text-lg">{collection.intro}</p>
          <Link href="#journeys" className={`mt-8 ${primary}`}>Explore Curated Itineraries</Link>
        </div>
      </section>

      <section id="journeys" className="scroll-mt-24 mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
        <h2 className="text-3xl font-light md:text-5xl">Curated Itineraries</h2>
        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/70">Explore each day-by-day itinerary before starting a conversation. These are flexible planning concepts, not fixed packages.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {collection.journeys.map(journey => (
            <article key={journey.title} className="flex flex-col border border-white/15 bg-[#111111] p-7 transition-colors hover:border-[#D4AF37]/60">
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-[#D4AF37]">{journey.location}</p>
              <h3 className="mt-4 text-2xl font-light">{journey.title}</h3>
              <p className="mt-2 text-xs text-white/60">{findItinerary(collection.slug, journeySlug(journey.title))?.duration}</p>
              <p className="mt-4 flex-1 font-sans text-sm leading-relaxed text-white/70">{journey.body}</p>
              <Link href={journeyPath(collection.slug, journey.title)} aria-label={`View itinerary: ${journey.title}`} className="mt-7 border-t border-white/10 pt-5 font-sans text-xs uppercase tracking-[0.1em] text-[#D4AF37] hover:underline">View itinerary →</Link>
            </article>
          ))}
        </div>
      </section>


      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:px-12 md:py-28">
        <img src={collection.featureImage} alt={collection.featureAlt} loading="lazy" className="aspect-[4/3] w-full border border-white/10 object-cover" />
        <div className="md:pl-8">
          <h2 className="text-3xl font-light leading-tight md:text-5xl">{collection.featureTitle}</h2>
          <div className="mt-6 h-px w-14 bg-[#D4AF37]" />
          <p className="mt-6 font-sans text-base leading-relaxed text-white/70">{collection.featureBody}</p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111111]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
          <h2 className="text-3xl font-light md:text-5xl">Ways to Experience This Collection</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {collection.experiences.map(experience => (
              <article key={experience.title} className="border-t border-[#D4AF37]/40 pt-6">
                <h3 className="text-2xl font-light"><span className="text-[#D4AF37]">{experience.title}</span></h3>
                <p className="mt-4 font-sans text-base leading-relaxed text-white/70">{experience.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section className="border-y border-white/10 bg-[#111111]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28">
          <div>
            <h2 className="text-3xl font-light md:text-5xl">Thoughtfully Planned</h2>
            <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-white/70">We'll discuss your goals, align on the important details and curate the experience around you. Nothing is represented as booked or confirmed before your approval.</p>
          </div>
          <ul className="space-y-4 font-sans text-base leading-relaxed text-white/80">
            {collection.planning.map(item => (
              <li key={item} className="flex gap-4 border-t border-white/10 pt-4"><span className="text-[#D4AF37]" aria-hidden="true">◆</span><span>{item}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
        <h2 className="text-3xl font-light leading-tight md:text-5xl">{collection.cta}</h2>
        <p className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-white/70">Begin with a conversation about the experience you have in mind.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href={inquiry} data-nv-action="collection_select" data-nv-collection={collection.name} className={primary}>Begin Your Journey</Link>
          {collection.relatedHref && <Link href={collection.relatedHref} className={secondary}>{collection.relatedLabel}</Link>}
          <Link href="/collections" className={secondary}>Explore All Collections</Link>
        </div>
      </section>
    </main>
  );
}
