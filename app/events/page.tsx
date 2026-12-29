import type { Metadata } from 'next';  
import Link from 'next/link';  
import { connection } from 'next/server';
import { ALL_EVENTS } from '@/lib/data/events';  
import EventLedger from '@/components/EventLedger';
import { eventJourneys, journeyPath, journeySlug, findItinerary } from '@/lib/data/curated-itineraries';

export const metadata: Metadata = {  
  title: 'The Event Ledger',
  alternates: { canonical: '/events' },  
  description:  
    "Curated access to the season's most significant gatherings — from the gridiron to the stage.",  
};

const CTA_URL =  
  'https://cal.com/nexvoyagecollective/discovery-call';

const CATEGORY_SECTIONS = [  
  {  
    category: 'automotive' as const,  
    title: 'Automotive & Prestige Motoring',  
    icon: '◈',  
  },  
  {  
    category: 'maritime' as const,  
    title: 'Maritime & Sailing Milestones',  
    icon: '⌁',  
  },  
  {  
    category: 'culinary' as const,  
    title: 'Culinary, Art & Design',  
    icon: '✧',  
  },  
  {  
    category: 'music' as const,  
    title: 'Music, Festivals & Cultural Residencies',  
    icon: '♫',  
  },  
  {  
    category: 'sporting' as const,  
    title: 'Sporting & Equestrian Traditions',  
    icon: '♞',  
  },  
  {  
    category: 'leadership' as const,  
    title: 'Global Leadership & Summits',  
    icon: '❖',  
  },  
  {  
    category: 'hbcus' as const,  
    title: 'HBCU Classics & Homecomings',  
    icon: '✦',  
  },  
  {  
    category: 'expedition' as const,  
    title: 'Expedition & Pinnacle Travel',  
    icon: '✧',  
  },  
  {  
    category: 'wellness' as const,  
    title: 'Wellness & Restorative Retreats',  
    icon: '◌',  
  },  
  {  
    category: 'fashion' as const,  
    title: 'Fashion & Design',  
    icon: '◇',  
  },  
  {  
    category: 'film' as const,  
    title: 'Film & Entertainment',  
    icon: '◎',  
  },  
  {  
    category: 'lifestyle' as const,  
    title: 'Lifestyle & Holiday',  
    icon: '❄',  
  },  
  {  
    category: 'religious' as const,  
    title: 'Religious & Family Travel',  
    icon: '✦',  
  },  
  {  
    category: 'seasonal' as const,  
    title: 'Seasonal & Cultural',  
    icon: '✿',  
  },  
];

export default async function EventsPage() {
  await connection();
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });  
  return (  
    <main className="min-h-screen bg-[#0A0A0A] px-6 pb-24 pt-32 text-white selection:bg-[#C5A059]/30 md:px-12">  
      <div className="mx-auto max-w-6xl space-y-16">  
        <header className="mx-auto max-w-3xl space-y-4 border-b border-white/10 pb-12 text-center">  
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#C5A059]">  
            Sanctuary Culture  
          </p>

          <h1 className="text-4xl font-light tracking-tight text-white md:text-6xl">  
            The Event Ledger  
          </h1>

          <p className="text-sm leading-relaxed text-white/60 md:text-base">  
            Curated access to the season&apos;s most significant gatherings —  
            from collector culture and sailing milestones to the stage,  
            summits, sporting traditions, and rare expeditions.  
          </p>

          <p className="pt-3 text-xs leading-relaxed text-white/40">  
            Dates, venues, hospitality structures, and availability are  
            planning references and are confirmed before any client-facing  
            proposal is released.  
          </p>  
        </header>

        <section aria-labelledby="event-itineraries" className="space-y-6">
          <div>
            <h2 id="event-itineraries" className="text-3xl font-light text-white md:text-4xl">Curated Event Itineraries</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">Explore how a gathering becomes a complete journey. The following ideas are not confirmed event packages; specific dates and admission are verified during planning.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {eventJourneys.map(journey => (
              <article key={journey.title} className="flex flex-col border border-white/15 bg-[#111111] p-6">
                <p className="text-xs uppercase tracking-wider text-[#C5A059]">{journey.location}</p>
                <h3 className="mt-3 text-2xl font-light">{journey.title}</h3>
                <p className="mt-2 text-xs text-white/60">{findItinerary("events", journeySlug(journey.title))?.duration}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/70">{journey.body}</p>
                <Link href={journeyPath("events", journey.title)} aria-label={`View itinerary: ${journey.title}`} className="mt-6 border-t border-white/10 pt-4 text-xs uppercase tracking-wider text-[#C5A059] hover:underline">View itinerary →</Link>
              </article>
            ))}
          </div>
        </section>

        <EventLedger events={ALL_EVENTS} sections={CATEGORY_SECTIONS} today={today} />

        <section className="space-y-6 border-t border-white/10 pt-16 text-center">  
          <h2 className="text-2xl font-light text-white">  
            Secure Your Access  
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/60">  
            Every event is paired with the right base, movement, access  
            architecture, and recovery time.  
          </p>

          <Link  
            href={CTA_URL}  
            target="_blank"  
            rel="noopener noreferrer"  
            className="inline-block bg-[#C5A059] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#d4af37]"  
          >  
            Schedule a Discovery Call  
          </Link>  
        </section>  
      </div>  
    </main>  
  );  
}  
