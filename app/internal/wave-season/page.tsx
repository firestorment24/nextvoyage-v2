// Preview scaffold ONLY: no campaign creative, copy, dates, offers, supplier
// details or internal business goals may be committed to the public repository.
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {connection} from 'next/server';
import Link from 'next/link';
import {parseInternalSeasonalContent} from '@/lib/internal-seasonal-content';
export const metadata:Metadata={title:'Internal seasonal experience review',robots:{index:false,follow:false}};
export default async function InternalSeasonalPreview(){
 await connection();
 if(process.env.VERCEL_ENV!=='preview' || process.env.VERCEL_GIT_COMMIT_REF!=='website-commercial-phase-iii')notFound();
 const draft=parseInternalSeasonalContent(process.env.NV_WAVE_SEASON_CONTENT);
 return <main className="min-h-screen bg-[#0A0A0A] px-5 pb-24 pt-32 text-white md:px-10"><div className="mx-auto max-w-5xl space-y-10"><header className="space-y-4 border-b border-[#D4AF37]/40 pb-10"><p className="text-sm uppercase tracking-wider text-[#E5C976]">Internal review only · Publication hold</p><h1 className="break-words text-4xl font-light md:text-5xl">{draft?.title ?? 'Seasonal voyage experience'}</h1><p className="max-w-2xl text-white/75">{draft?.subtitle ?? 'Private editorial source unavailable or invalid. No campaign content loaded.'}</p></header><div className="grid gap-5 md:grid-cols-3">{(draft?.sections ?? []).map((s,i)=><section key={i} className="min-w-0 break-words border border-white/15 bg-[#141414] p-6"><h2 className="text-2xl text-[#E5C976]">{s.title}</h2><p className="mt-4 text-sm text-white/70">{s.text}</p></section>)}</div><section className="border border-[#D4AF37]/40 p-6"><h2 className="text-2xl">Consultation pathway</h2><p className="mt-3 text-white/70">The live campaign intake and booking links remain disabled until separate release approval. Review the general website flow below.</p><Link href="/plan" className="mt-5 inline-block text-[#E5C976] underline underline-offset-4">Review the general consultation journey</Link></section></div></main>
}
