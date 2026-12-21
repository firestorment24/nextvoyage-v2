// Parse only the internal editorial structure. Actual copy never lives in Git.
type Section = {title:string;text:string};
export type InternalSeasonalContent = {version:1;publicationStatus:'internal_preview';title:string;subtitle:string;sections:Section[]};
export function parseInternalSeasonalContent(raw:string|undefined):InternalSeasonalContent|null {
 if (!raw || raw.length > 12000) return null;
 const safeText=(v:unknown,max:number):v is string => typeof v==='string' && v.trim().length>0 && v.length<=max && !/[<>]|https?:\/\/|www\./i.test(v);
 try {
  const d=JSON.parse(raw);
  if (!d || d.version!==1 || d.publicationStatus!=='internal_preview' || !safeText(d.title,100) || !safeText(d.subtitle,240) || !Array.isArray(d.sections) || d.sections.length!==3) return null;
  if (Object.keys(d).sort().join(',')!=='publicationStatus,sections,subtitle,title,version') return null;
  if (!d.sections.every((s:Section)=>s && Object.keys(s).sort().join(',')==='text,title' && safeText(s.title,80) && safeText(s.text,600))) return null;
  return {version:1,publicationStatus:'internal_preview',title:d.title,subtitle:d.subtitle,sections:d.sections.map((s:Section)=>({title:s.title,text:s.text}))};
 } catch {return null;}
}
