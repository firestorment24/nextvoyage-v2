import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { COMMERCIAL_COLLECTIONS,getCollection,collectionInquiry,COLLECTION_PLANNING } from '@/lib/data/commercial-experiences';
import { ExperienceTiles,JourneyActions,PlanningNote,outlineButton,JourneyReadiness } from '@/components/CommercialJourney';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return COMMERCIAL_COLLECTIONS.map(c=>({slug:c.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const c=getCollection((await params).slug); if(!c)return {title:'Collection not found',robots:{index:false,follow:false}};
 const path='/collections/'+c.slug;
 return {title:COLLECTION_PLANNING[c.slug]?.searchTitle || c.name,description:c.description,alternates:{canonical:path},openGraph:{title:c.name+' | NexVoyage Collective',description:c.description,url:path,images:[{url:c.image,alt:c.imageAlt}]}};
}
export default async function CollectionPage({params}:Props){
 const c=getCollection((await params).slug);if(!c)notFound();
 return <main className="min-h-screen bg-[#0A0A0A] px-5 pb-24 pt-28 text-white sm:px-8 md:pt-36">
  <div className="mx-auto max-w-6xl space-y-14 md:space-y-20">
   <nav aria-label="Breadcrumb" className="text-sm text-[#E5C976]"><Link href="/collections" className="underline underline-offset-4">All collections</Link> <span className="text-white/55"> / {c.name}</span></nav>
   <header className="grid gap-7 border-b border-white/15 pb-10 md:grid-cols-[1fr_1fr] md:items-center">
    <div className="space-y-5"><p className="text-sm uppercase tracking-[0.18em] text-[#E5C976]">{c.name}</p><h1 className="text-4xl font-light leading-tight text-white sm:text-5xl md:text-6xl">{c.headline}</h1><p className="max-w-xl text-base leading-relaxed text-white/75">{c.description}</p><JourneyActions href={collectionInquiry(c)} collection={c.name}/></div>
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10"><Image src={c.image} alt={c.imageAlt} fill sizes="(max-width: 767px) 95vw, (max-width: 1280px) 45vw, 550px" className="object-cover" /></div>
   </header>
   <ExperienceTiles items={c.experiences}/>
   <section className="grid gap-6 border-y border-white/15 py-8 md:grid-cols-2 md:items-center"><div><h2 className="text-3xl font-light">Places to consider</h2><p className="mt-3 text-sm text-white/65">Examples to help begin the conversation, not pre-priced packages.</p></div><ul className="grid gap-3">{c.destinations.map(d=><li key={d} className="border-l border-[#D4AF37]/60 pl-4 text-white/85">{d}</li>)}</ul></section>
   {COLLECTION_PLANNING[c.slug] && <JourneyReadiness prompts={COLLECTION_PLANNING[c.slug].prompts}/>}
   <section className="space-y-5 bg-[#141414] p-6 md:p-10"><h2 className="text-3xl font-light">Let’s make it yours.</h2><p className="max-w-2xl text-white/75">Tell us about the people, timing and atmosphere you have in mind. We’ll use your preferences to shape a conversation around the right journey.</p><JourneyActions href={collectionInquiry(c)} collection={c.name}/><PlanningNote/>{c.related&&<Link className={outlineButton} href={c.related.href}>{c.related.label}</Link>}<Link href="/plan" className="block text-sm text-[#E5C976] underline underline-offset-4">How your journey takes shape</Link></section>
  </div>
 </main>
}
