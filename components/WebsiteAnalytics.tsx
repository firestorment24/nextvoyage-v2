'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const ID = 'G-N6JS2MJR11';
const STORAGE_KEY = 'nv-analytics-choice-v1';
const PUBLIC_PAGES: Record<string, string> = {
  '/': 'NexVoyage Collective',
  '/collections': 'Travel Collections',
  '/events': 'The Event Ledger',
  '/holidays': 'Holiday Collection',
  '/services': 'Travel Services',
};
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

function isPublicPage(path: string) {
  return Object.prototype.hasOwnProperty.call(PUBLIC_PAGES, path);
}

/** Basic consent mode; no snippet loads before affirmative consent. */
export default function WebsiteAnalytics() {
  const pathname = usePathname() || '';
  const [choice, setChoice] = useState<'allow' | 'deny' | null>(null);
  const [ready, setReady] = useState(false);
  const [edit, setEdit] = useState(false);
  const lastPage = useRef('');
  const initialized = useRef(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'allow' || saved === 'deny') setChoice(saved);
    } catch { /* A blocked store leaves analytics off until chosen. */ }
    setReady(true);
  }, []);

  useLayoutEffect(() => {
    if (!ready) return;
    const w = window as AnalyticsWindow;
    const production = ['nexvoyagecollective.com', 'www.nexvoyagecollective.com'].includes(location.hostname);
    const enabled = production && choice === 'allow' && isPublicPage(pathname);
    // Disable the Google tag before paint on excluded routes and when consent is absent.
    w[`ga-disable-${ID}`] = !enabled;
    if (!enabled) {
      lastPage.current = '';
      return;
    }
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
    if (lastPage.current !== pathname) {
      lastPage.current = pathname;
      w.gtag?.('event', 'page_view', {
        send_to: ID,
        page_location: 'https://nexvoyagecollective.com' + pathname,
        page_title: PUBLIC_PAGES[pathname],
        page_referrer: '',
      });
    }
  }, [choice, pathname, ready]);

  const choose = (next: 'allow' | 'deny') => {
    const w = window as AnalyticsWindow;
    if (next === 'deny') w[`ga-disable-${ID}`] = true;
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* No persistent choice. */ }
    setChoice(next);
    setEdit(false);
    // A fresh page removes the previously loaded vendor script after revocation.
    if (next === 'deny' && initialized.current) window.location.reload();
  };

  if (!ready || !isPublicPage(pathname)) return null;
  if (choice && !edit) return (
    <button type="button" onClick={() => setEdit(true)}
      className="fixed bottom-4 left-4 z-40 rounded border border-white/20 bg-[#111] px-3 py-2 text-xs text-[#D4AF37] hover:border-[#D4AF37] sm:bottom-8"
    >Analytics preferences</button>
  );

  return (
    <aside aria-label="Website analytics preferences" className="fixed bottom-20 left-4 right-4 z-40 max-w-md border border-[#D4AF37]/50 bg-[#111] p-5 text-white shadow-lg sm:bottom-8 sm:right-auto">
      <h2 className="text-base font-medium text-[#D4AF37]">Website analytics</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/80">With your permission, Google Analytics helps us understand visits to our public travel pages. Inquiry and private proposal pages are excluded. We do not include your inquiry details or booking information in analytics events.</p>
      <a className="mt-2 inline-block text-xs text-[#D4AF37] underline underline-offset-4" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information</a>
      <a className="ml-3 mt-2 inline-block text-xs text-[#D4AF37] underline underline-offset-4" href="/legal/privacy">Privacy policy</a>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose('allow')} className="flex-1 border border-[#D4AF37] px-4 py-3 text-sm font-medium text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">Allow analytics</button>
        <button type="button" onClick={() => choose('deny')} className="flex-1 border border-[#D4AF37] px-4 py-3 text-sm font-medium text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">Decline</button>
      </div>
    </aside>
  );
}
