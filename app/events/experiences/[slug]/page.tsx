import type {Metadata} from 'next';
import {connection} from 'next/server';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ALL_EVENTS} from '@/lib/data/events';
import {getEventConcept,EVENT_PLANNING} from '@/lib/data/commercial-experiences';
import {eligibleEvent,ledgerToday} from '@/lib/commercial-event-status';
import {ExperienceTiles,JourneyActions,PlanningNote,JourneyReadiness} from '@/components/CommercialJourney';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 await connection();const slug=(await params).slug;const c=getEventConcept(slug);const e=c&&eligibleEvent(ALL_EVENTS,c.title,ledgerToday());
 if(!c||!e)return {title:'Experience unavailable',robots:{index:false,follow:false}};
 return {title:e.title+' Travel Experience',description:c.focus,alternates:{canonical:'/events/experiences/'+slug},openGraph:{title:e.title+' Travel Experience | NexVoyage Collective',description:c.focus,url:'/events/experiences/'+slug}};
}
export default async function EventExperience({params}:Props){
 await connection();const c=getEventConcept((await params).slug);if(!c)notFound();const e=eligibleEvent(ALL_EVENTS,c.title,ledgerToday());if(!e)notFound();
 const href='/inquiry?event='+encodeURIComponent(e.title);
 return <main className="min-h-screen bg-[#0A0A0A] px-5 pb-24 pt-32 text-white md:px-10"><div className="mx-auto max-w-5xl space-y-12 md:space-y-16">
 <nav className="text-sm text-[#E5C976]" aria-label="Breadcrumb"><Link href="/events" className="underline underline-offset-4">Event Ledger</Link> / <span className="text-white/65">{e.title}</span></nav>
 <header className="grid gap-7 border-b border-white/15 pb-10 md:grid-cols-[1.4fr_1fr] md:items-end"><div className="space-y-5"><p className="text-sm uppercase tracking-wider text-[#E5C976]">Curated event travel concept</p><h1 className="text-4xl font-light leading-tight sm:text-6xl">{e.title}</h1><p className="text-2xl text-[#E5C976]">{c.headline}</p><p className="text-base leading-relaxed text-white/75">{c.focus}</p></div><aside className="space-y-3 border border-[#D4AF37]/40 bg-[#15130f] p-6"><h2 className="text-xl text-[#E5C976]">Event details</h2><p className="text-white">{e.date}</p><p className="text-white/80">{e.location}</p><p className="text-xs text-white/65">Ledger verified {e.verifiedOn}. Reconfirm organizer information before booking.</p><a href={e.sourceUrl} target="_blank" rel="noopener noreferrer" data-nv-action="event_source" data-nv-title={e.title} data-nv-category={e.category} data-nv-edition="upcoming" className="inline-block text-sm text-[#E5C976] underline underline-offset-4">Official event source</a></aside></header>
 <ExperienceTiles items={c.itinerary} heading="A possible travel experience"/>
 <JourneyReadiness prompts={EVENT_PLANNING} heading="Plan around the event"/>
 <section className="space-y-5 border-t border-white/15 pt-8"><h2 className="text-3xl">Discuss your event journey</h2><p className="max-w-2xl text-white/75">Share your dates, group size and travel preferences. We can explore accommodation and logistics around the event.</p><JourneyActions href={href} event={{title:e.title,category:e.category}}/><PlanningNote/><p className="text-xs leading-relaxed text-white/65">NexVoyage Collective is an independent travel advisory; we are not the event organizer or an official ticket provider. No tickets or hospitality inventory are represented as secured.</p></section>
 </div></main>
}
