import Link from 'next/link';
import { discoveryURL } from '@/lib/data/commercial-experiences';
export const goldButton='inline-flex min-h-12 items-center justify-center bg-[#D4AF37] px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-[#e4c461] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]';
export const outlineButton='inline-flex min-h-12 items-center justify-center border border-[#D4AF37]/70 px-6 py-3 text-center text-xs font-medium uppercase tracking-wider text-[#E5C976] hover:bg-[#D4AF37]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]';

export function JourneyActions({href,event,collection}:{href:string; event?:{category:string;title:string};collection?:string}) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
    <Link href={href} className={goldButton} data-nv-action={event?'event_inquiry':undefined} data-nv-category={event?.category} data-nv-title={event?.title} data-nv-edition={event?'upcoming':undefined} data-nv-collection={collection}>Share your travel plans</Link>
    <Link href={discoveryURL} target="_blank" rel="noopener noreferrer" className={outlineButton}>Schedule a discovery call</Link>
  </div>
}
export function ExperienceTiles({items,heading='Ways to experience it'}:{items:{title:string;detail:string}[];heading?:string}) {
  return <section className="space-y-6">
    <h2 className="text-3xl font-light text-white md:text-4xl">{heading}</h2>
    <div className="grid gap-4 md:grid-cols-3">{items.map(item=><article key={item.title} className="border-t border-[#D4AF37]/50 bg-[#141414] p-6 md:p-7"><h3 className="text-xl font-light text-[#E5C976]">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/75">{item.detail}</p></article>)}</div>
  </section>
}
export function PlanningNote() { return <p className="text-sm leading-relaxed text-white/65">Every journey is individually quoted and subject to availability. Travel, admission, hospitality and preferred-partner benefits are confirmed before booking; nothing shown is held or guaranteed.</p> }
