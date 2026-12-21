import type { EventItem } from './data/events';

// Only the synchronized ledger provides event facts. Undated, unverified,
// expired and ambiguous records cannot become commercial invitations.
export function eligibleEvent(events: EventItem[], title:string, today:string): EventItem | undefined {
  const matches=events.filter(e=>e.title===title);
  if(matches.length!==1) return undefined;
  const e=matches[0];
  const iso=(v:string|undefined)=>!!v && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10)===v;
  if(e.dateStatus!=='verified'||!iso(e.startDate)||!iso(e.endDate)||!e.verifiedOn||!e.sourceUrl||e.startDate!>e.endDate!||e.endDate!<today) return undefined;
  try { if(new URL(e.sourceUrl).protocol!=='https:') return undefined; } catch {return undefined;}
  return e;
}
export const ledgerToday=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/New_York'});
