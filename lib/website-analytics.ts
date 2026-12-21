// Only public, non-personal analytics values may pass this boundary.
export const ID = 'G-N6JS2MJR11';
export const CHOICE_KEY = 'nv-analytics-choice-v2';
export const OLD_CHOICE_KEY = 'nv-analytics-choice-v1';
export const LEAD_KEY = 'nv-confirmed-inquiry-v2';
export const CAMPAIGN_KEY = 'nv-campaign-v2';
export const PUBLIC_PAGES: Record<string, string> = {
  '/': 'NexVoyage Collective', '/collections': 'Travel Collections',
  '/events': 'The Event Ledger', '/holidays': 'Holiday Collection',
  '/services': 'Travel Services',
  '/plan': 'Plan Your Journey',
  '/collections/celebration': 'The Celebration Collection',
  '/collections/romance': 'The Romance Collection',
  '/collections/ocean': 'The Ocean Collection',
  '/collections/heritage': 'The Heritage Collection',
  '/collections/sanctuary': 'The Sanctuary Collection',
  '/collections/collective': 'The Collective Collection',
  '/collections/holiday': 'The Holiday Collection',
  '/events/experiences/essence-festival': 'ESSENCE Festival Travel Experience',
  '/events/experiences/erykah-badu': 'Erykah Badu Travel Experience',
  '/events/experiences/afro-nation': 'Afro Nation Travel Experience',
  '/events/experiences/tortuga': 'Tortuga Travel Experience',
  '/events/experiences/jazz-fest': 'Jazz Fest Travel Experience',
  '/events/experiences/bermuda-sailgp': 'Bermuda Sail Grand Prix Travel Experience',
  '/events/experiences/atlanta-carnival': 'Atlanta Caribbean Carnival Travel Experience',
  '/events/experiences/trinidad-carnival': 'Trinidad Carnival Travel Experience',
};
export const isPublicPage = (path: string) => Object.prototype.hasOwnProperty.call(PUBLIC_PAGES, path);
export const isProduction = (hostname: string) => ['nexvoyagecollective.com','www.nexvoyagecollective.com'].includes(hostname);
const sources: Record<string, string> = {
  facebook: 'organic_social', instagram: 'organic_social', linkedin: 'organic_social',
  substack: 'newsletter', email: 'email', google: 'organic', partner: 'referral',
};
const campaigns = ['brand','event_ledger','travel_collections','editorial','seasonal'];
export type Campaign = { nv_source: string; nv_medium: string; nv_campaign: string };
export function parseCampaign(query: string): Campaign | null {
  const p = new URLSearchParams(query);
  if (['utm_source','utm_medium','utm_campaign'].some(k => p.getAll(k).length !== 1)) return null;
  const source = p.get('utm_source')!, medium = p.get('utm_medium')!, campaign = p.get('utm_campaign')!;
  if (!Object.prototype.hasOwnProperty.call(sources, source) || sources[source] !== medium || !campaigns.includes(campaign)) return null;
  return { nv_source: source, nv_medium: medium, nv_campaign: campaign };
}
export function savedCampaign(raw: string | null): Campaign | null {
  if (!raw) return null;
  try {
    const a = JSON.parse(raw);
    return parseCampaign(new URLSearchParams({utm_source:a.nv_source,utm_medium:a.nv_medium,utm_campaign:a.nv_campaign}).toString());
  } catch { return null; }
}
export const CATEGORIES = ['all','automotive','maritime','culinary','music','sporting','leadership','hbcus','expedition','wellness','fashion','film','lifestyle','religious','seasonal'];
export const COLLECTIONS = ['The Celebration Collection','The Romance Collection','The Ocean Collection','The Heritage Collection','The Sanctuary Collection','The Collective Collection','The Holiday Collection','The Event Ledger'];
export type Interaction = { name: string; params: Record<string,string> };
export function resolveInteraction(path: string, data: Record<string,string|undefined>, href?: string): Interaction[] {
  if (!isPublicPage(path)) return [];
  const result: Interaction[] = [];
  const category = data.nvCategory;
  // Event titles are curated, public catalog labels supplied by EventCard, not search or form input.
  const title = data.nvTitle;
  const edition = data.nvEdition;
  if ((path === '/events' || path.startsWith('/events/experiences/')) && category && CATEGORIES.includes(category)) {
    if (data.nvAction === 'event_filter') result.push({name:'event_filter',params:{event_category:category}});
    if (['event_inquiry','event_source'].includes(data.nvAction || '') && category !== 'all' && title && title.length <= 100 && !/[\u0000-\u001f\u007f@]/.test(title) && (edition === 'upcoming' || edition === 'past')) {
      result.push({name:data.nvAction!,params:{event_category:category,event_title:title,event_edition:edition}});
    }
  }
  if (path === '/collections' && data.nvAction === 'collection_select' && data.nvCollection && COLLECTIONS.includes(data.nvCollection)) {
    result.push({name:'collection_select',params:{collection_name:data.nvCollection}});
  }
  if (href) {
    try {
      const url = new URL(href,'https://nexvoyagecollective.com');
      if (url.protocol === 'https:' && isProduction(url.hostname) && url.pathname === '/inquiry') result.push({name:'inquiry_start',params:{}});
      if (url.origin === 'https://cal.com' && url.pathname === '/nexvoyagecollective/discovery-call') result.push({name:'consultation_click',params:{}});
    } catch { /* Invalid links are ignored. */ }
  }
  return result;
}
type Store = Pick<Storage,'getItem'|'setItem'|'removeItem'>;
export function markConfirmedInquiry(local: Store, session: Store, hostname: string) {
  if (isProduction(hostname) && local.getItem(CHOICE_KEY) === 'allow') session.setItem(LEAD_KEY, String(Date.now()));
}
export function consumeConfirmedInquiry(session: Store, now = Date.now()): boolean {
  const raw = session.getItem(LEAD_KEY);
  if (!raw) return false;
  session.removeItem(LEAD_KEY);
  const time = Number(raw);
  return Number.isFinite(time) && time > 0 && now >= time && now - time <= 30 * 60 * 1000;
}
