import type {Metadata} from 'next';
import Link from 'next/link';
import {JourneyActions} from '@/components/CommercialJourney';
export const metadata:Metadata={title:'Plan Your Luxury Journey',description:'Learn how NexVoyage Collective shapes a personal travel consultation, from first conversation to a tailored itinerary.',alternates:{canonical:'/plan'}};
const stages=[
 ['Discover','Tell us about your occasion, interests, dates and the pace you enjoy.'],
 ['Qualify','Explore preferences, group needs, and a realistic investment range.'],
 ['Align','Agree on the direction, priorities and next planning steps.'],
 ['Secure commitment','Agree on scope and applicable terms before any booking commitment.'],
 ['Curate','Research destinations, stays, voyages and experiences around your needs.'],
 ['Present','Review tailored recommendations and refine them together.'],
 ['Convert','Confirm availability, terms and the details you choose to book through the appropriate secure booking process.'],
];
export default function PlanPage(){ return <main className="min-h-screen bg-[#0A0A0A] px-5 pb-24 pt-32 text-white md:px-10"><div className="mx-auto max-w-4xl space-y-10"><header className="space-y-5 border-b border-white/15 pb-10"><h1 className="text-4xl break-words font-light text-[#D4AF37] sm:text-6xl">Your journey starts with a conversation.</h1><p className="max-w-2xl text-lg leading-relaxed text-white/75">Choose a discovery call or share a few travel preferences. You do not need to know every detail before we begin.</p><JourneyActions href="/inquiry"/></header><section className="space-y-5"><h2 className="text-3xl">How we work with you</h2><ol className="grid gap-4 md:grid-cols-2">{stages.map(([title,detail])=><li key={title} className="border-t border-[#D4AF37]/50 bg-[#141414] p-6"><h3 className="text-xl text-[#E5C976]">{title}</h3><p className="mt-3 text-sm leading-relaxed text-white/75">{detail}</p></li>)}</ol></section><p className="text-sm text-white/70">Sensitive identity, payment and booking information is handled in Fora’s secure booking environment rather than the public inquiry form.</p><Link href="/collections" className="text-[#E5C976] underline underline-offset-4">Explore the collections</Link></div></main>}
