import type { Metadata } from 'next';  
import Link from 'next/link';  
import { connection } from 'next/server';
import { ALL_EVENTS } from '@/lib/data/events';  
import EventLedger from '@/components/EventLedger';
import {EVENT_CONCEPTS} from '@/lib/data/commercial-experiences';
import {eligibleEvent} from '@/lib/commercial-event-status';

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
  const experiences=EVENT_CONCEPTS.flatMap(concept=>{const event=eligibleEvent(ALL_EVENTS,concept.title,today);return event?[{concept,event}]:[]});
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

        {experiences.length>0 && <section className="space-y-6" aria-labelledby="curated-experiences">
          <h2 id="curated-experiences" className="text-3xl font-light text-[#E5C976]">Explore curated event journeys</h2>
          <p className="text-sm text-white/70">Planning concepts for selected verified upcoming events. Admission and availability are confirmed separately.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{experiences.map(({concept,event})=><article key={concept.slug} className="flex flex-col gap-3 border border-white/15 bg-[#141414] p-5"><p className="text-xs text-[#E5C976]">{event.date} · {event.location}</p><h3 className="text-xl font-light text-white">{event.title}</h3><p className="flex-1 text-sm text-white/70">{concept.focus}</p><Link href={'/events/experiences/'+concept.slug} className="text-sm text-[#E5C976] underline underline-offset-4">Explore the travel concept →</Link></article>)}</div>
        </section>}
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
