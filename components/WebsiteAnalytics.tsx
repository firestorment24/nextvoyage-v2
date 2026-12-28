'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { ID, CHOICE_KEY, OLD_CHOICE_KEY, LEAD_KEY, CAMPAIGN_KEY, PUBLIC_PAGES, isPublicPage, isProduction, parseCampaign, savedCampaign, resolveInteraction, consumeConfirmedInquiry, type Campaign } from '@/lib/website-analytics';

const CONSENT_OFF = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-N6JS2MJR11"?: boolean;
};


/** Basic consent mode; no snippet loads before affirmative consent. */
export default function WebsiteAnalytics() {
  const pathname = usePathname() || '';
  const [choice, setChoice] = useState<'allow' | 'deny' | null>(null);
  const [ready, setReady] = useState(false);
  const [edit, setEdit] = useState(false);
  const lastPage = useRef('');
  const initialized = useRef(false);
  const campaign = useRef<Campaign | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CHOICE_KEY);
      if (saved === 'allow' || saved === 'deny') setChoice(saved);
      else if (window.localStorage.getItem(OLD_CHOICE_KEY) === 'deny') setChoice('deny');
    } catch { /* A blocked store leaves analytics off until chosen. */ }
    setReady(true);
  }, []);

  useLayoutEffect(() => {
    if (!ready) return;
    const w = window as AnalyticsWindow;
    const production = isProduction(location.hostname);
    const enabled = production && choice === 'allow' && isPublicPage(pathname);
    // Disable the Google tag before paint on excluded routes and when consent is absent.
    w[`ga-disable-${ID}`] = !enabled;
    if (!enabled) {
      lastPage.current = '';
      return;
    }
    // Only allowlisted campaign values persist, and only after consent.
    const current = parseCampaign(window.location.search);
    try {
      campaign.current = current || campaign.current || savedCampaign(sessionStorage.getItem(CAMPAIGN_KEY));
      if (campaign.current) sessionStorage.setItem(CAMPAIGN_KEY, JSON.stringify(campaign.current));
    } catch { campaign.current = current || campaign.current; }
    const safePage = { page_location: 'https://nexvoyagecollective.com' + pathname, page_title: PUBLIC_PAGES[pathname], page_referrer: '' };
    const attribution = campaign.current || {nv_source:'unattributed', nv_medium:'unattributed', nv_campaign:'unattributed'};
    if (!initialized.current) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function () { w.dataLayer!.push(arguments); };
      w.gtag('consent', 'default', CONSENT_OFF);
      w.gtag('consent', 'update', { ...CONSENT_OFF, analytics_storage: 'granted' });
      w.gtag('js', new Date());
      w.gtag('config', ID, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: 'https://nexvoyagecollective.com' + pathname,
        page_title: PUBLIC_PAGES[pathname],
        page_referrer: '',
      });
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
      document.head.appendChild(script);
      initialized.current = true;
    }
    // Update defaults before automatic engagement reporting or explicit events.
    w.gtag?.('set', { ...safePage, ...attribution });
    if (lastPage.current !== pathname) {
      lastPage.current = pathname;
      w.gtag?.('event', 'page_view', {
        send_to: ID, ...safePage, ...attribution,
      });
    }
    try {
      if (consumeConfirmedInquiry(sessionStorage)) w.gtag?.('event', 'generate_lead', {send_to: ID, ...safePage, ...attribution});
    } catch { /* No lead measurement if storage is blocked. */ }
  }, [choice, pathname, ready]);

  useEffect(() => {
    if (choice !== 'allow' || !ready || !isPublicPage(pathname) || !isProduction(location.hostname)) return;
    const track = (event: MouseEvent) => {
      const w = window as AnalyticsWindow;
      const path = location.pathname;
      if (!isPublicPage(path) || w[`ga-disable-${ID}`] || !w.gtag || !(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>('a, button[data-nv-action]');
      if (!element) return;
      const href = element instanceof HTMLAnchorElement ? element.href : undefined;
      const safePage = {page_location:'https://nexvoyagecollective.com'+path,page_title:PUBLIC_PAGES[path],page_referrer:''};
      const attribution = campaign.current || {nv_source:'unattributed',nv_medium:'unattributed',nv_campaign:'unattributed'};
      for (const interaction of resolveInteraction(path, element.dataset, href)) {
        w.gtag('event', interaction.name, {send_to:ID, ...safePage, ...attribution, ...interaction.params});
      }
    };
    document.addEventListener('click', track, true);
    return () => document.removeEventListener('click', track, true);
  }, [choice, pathname, ready]);

  const choose = (next: 'allow' | 'deny') => {
    const w = window as AnalyticsWindow;
    if (next === 'deny') {
      w[`ga-disable-${ID}`] = true;
      campaign.current = null;
      try { sessionStorage.removeItem(CAMPAIGN_KEY); sessionStorage.removeItem(LEAD_KEY); } catch { /* Blocked storage. */ }
    }
    try { window.localStorage.setItem(CHOICE_KEY, next); } catch { /* No persistent choice. */ }
    setChoice(next);
    setEdit(false);
    // A fresh page removes the previously loaded vendor script after revocation.
    if (next === 'deny' && initialized.current) window.location.reload();
  };

  if (!ready || !isPublicPage(pathname)) return null;
  return (
    <div className="mt-10 border-t border-white/10 pt-6">
      <button type="button" onClick={() => setEdit((open) => !open)}
        aria-expanded={edit} aria-controls="nv-analytics-preferences"
        className="text-sm text-[#D4AF37] underline underline-offset-4 hover:text-white"
      >Analytics preferences</button>
      {edit && (
        <aside data-nv-analytics-panel aria-label="Website analytics preferences" id="nv-analytics-preferences" className="mt-4 max-w-xl border border-[#D4AF37]/40 bg-[#111] p-5 text-white">
          <h2 className="text-base font-medium text-[#D4AF37]">Website analytics</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/80">With your permission, Google Analytics helps us understand visits, public collection and event interactions, campaign categories and confirmed inquiries when you return to a public page. Inquiry and private proposal pages are excluded from tracking. We never include form details or booking information in analytics events.</p>
          <a className="mt-2 inline-block text-xs text-[#D4AF37] underline underline-offset-4" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information</a>
          <a className="ml-3 mt-2 inline-block text-xs text-[#D4AF37] underline underline-offset-4" href="/legal/privacy">Privacy policy</a>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => choose('allow')} className="flex-1 border border-[#D4AF37] px-4 py-3 text-sm font-medium text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">Allow analytics</button>
            <button type="button" onClick={() => choose('deny')} className="flex-1 border border-[#D4AF37] px-4 py-3 text-sm font-medium text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">Decline</button>
          </div>
        </aside>
      )}
    </div>
  );
}
