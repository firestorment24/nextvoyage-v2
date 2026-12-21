'use client';

import { useEffect, useState, useId, cloneElement, isValidElement, type ReactElement } from 'react';  
import { Cormorant_Garamond, Inter } from 'next/font/google';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '600'] });  
const inter = Inter({ subsets: ['latin'] });

const OCCASIONS = [  
  { value: '', label: 'Select occasion' },  
  { value: 'anniversary', label: 'Anniversary' },  
  { value: 'birthday', label: 'Birthday' },  
  { value: 'honeymoon', label: 'Honeymoon' },  
  { value: 'family', label: 'Family' },  
  { value: 'business', label: 'Business' },  
  { value: 'wellness', label: 'Wellness' },  
  { value: 'adventure', label: 'Adventure' },  
  { value: 'celebration', label: 'Celebration' },  
  { value: 'other', label: 'Other' },  
];

const AVIATION_CLASSES = [  
  { value: '', label: 'Prefer not to specify' },  
  { value: 'commercial_economy', label: 'Commercial Economy' },
  { value: 'premium_economy', label: 'Premium Economy' },
  { value: 'commercial_first', label: 'Commercial First Class' },  
  { value: 'commercial_business', label: 'Commercial Business' },  
  { value: 'private_light', label: 'Private — Light Jet' },  
  { value: 'private_midsize', label: 'Private — Midsize Jet' },  
  { value: 'private_heavy', label: 'Private — Heavy Jet' },  
  { value: 'private_airliner', label: 'Private — Airbus/BBJ' },  
];

const ENTRY_SOURCES: Record<string, string> = {
  'event-ledger': 'Event Ledger',
  collections: 'Collections',
  homepage: 'Homepage',
  navigation: 'Navigation',
  footer: 'Footer',
  'first-conversation': 'First Conversation',
};

const HEAR_ABOUT = [  
  { value: '', label: 'Select' },  
  { value: 'referral', label: 'Personal Referral' },  
  { value: 'search', label: 'Web Search' },  
  { value: 'facebook', label: 'Facebook' },
  { value: 'messenger', label: 'Messenger' },
  { value: 'instagram', label: 'Instagram' },  
  { value: 'linkedin', label: 'LinkedIn' },  
  { value: 'event', label: 'Event / Gathering' },  
  { value: 'press', label: 'Press / Editorial' },  
  { value: 'other', label: 'Other' },  
];

export default function InquiryPage() {  
  const [form, setForm] = useState({  
    name: '',  
    email: '',  
    phone: '',  
    occasion: '',  
    destinations: '',  
    travelWindow: '',  
    partySize: '',  
    aviationClass: '',  
    hearAbout: '',  
    notes: '',
    investmentRange: '',
    journeyConcept: '',  
  });  
  const [submitting, setSubmitting] = useState(false);  
  const [submitted, setSubmitted] = useState(false);  
  const [manifestId, setManifestId] = useState('');
  const [error, setError] = useState('');
  const [entrySource, setEntrySource] = useState('Travel Inquiry');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const event = params.get('event');
    const collection = params.get('collection');
    const source = params.get('source') || (event ? 'event-ledger' : collection ? 'collections' : '');
    setEntrySource(Object.hasOwn(ENTRY_SOURCES, source) ? ENTRY_SOURCES[source] : 'Travel Inquiry');
    if (event || collection) setForm(previous => ({
      ...previous,
      journeyConcept: (event || collection || '').slice(0, 200),
      destinations: event ? (params.get('destination') || '').slice(0, 200) : previous.destinations,
      travelWindow: event ? (params.get('dates') || '').slice(0, 100) : previous.travelWindow,
    }));
  }, []);

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {  
    const value = e.target.value;
    setForm(previous => ({ ...previous, [field]: value }));  
  };

  const handleSubmit = async (e: React.FormEvent) => {  
    e.preventDefault();  
    if (submitting || !form.name.trim() || !form.email.trim()) return;  
    setSubmitting(true);
    setError('');

    try {  
      const res = await fetch('/api/lead', {  
        method: 'POST',  
        headers: { 'Content-Type': 'application/json' },  
        body: JSON.stringify({ ...form, source: entrySource, notes: [form.journeyConcept && 'Journey interest: ' + form.journeyConcept, form.investmentRange && 'Investment range: ' + form.investmentRange, form.notes].filter(Boolean).join('\n') }),  
      });  
      const data = await res.json();  
      if (res.ok && data.success) {  
        setManifestId(String(data.manifestId || data.dossier?.id || ''));  
        setSubmitted(true);
      } else { setError("We could not complete your inquiry. Please try again or email daryl.clark@fora.travel."); }  
    } catch (err) {  
      console.error(err);
      setError("We could not complete your inquiry. Please try again or email daryl.clark@fora.travel.");  
    } finally {  
      setSubmitting(false);  
    }  
  };

  if (submitted) {  
    return (  
      <main style={{  
        minHeight: '100vh',  
        background: '#0A0A0A',  
        color: '#EAEAEA',  
        display: 'flex',  
        flexDirection: 'column',  
        alignItems: 'center',  
        justifyContent: 'center',  
        padding: '40px 24px',  
        fontFamily: inter.style.fontFamily,  
      }}>  
        <div style={{ maxWidth: 480, textAlign: 'center' }}>  
          <div style={{  
            width: 48, height: 48, border: '1px solid #D4AF37', borderRadius: '50%',  
            display: 'flex', alignItems: 'center', justifyContent: 'center',  
            margin: '0 auto 24px', fontSize: 20, color: '#D4AF37',  
          }}>✓</div>  
          <h1 style={{  
            fontFamily: cormorant.style.fontFamily, fontSize: 28, fontWeight: 300,  
            color: '#D4AF37', margin: '0 0 8px', letterSpacing: '0.08em',  
          }}>Inquiry Received</h1>  
          <p style={{ fontSize: 14, color: '#888', margin: '0 0 4px' }}>  
            Thank you for sharing your travel vision. We will be in touch to discuss your next steps.  
          </p>  
          <a href="https://cal.com/nexvoyagecollective/discovery-call" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex border border-[#D4AF37] px-6 py-3 text-sm text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">Schedule a discovery call</a>
          {manifestId && <p style={{ fontSize: 12, color: '#aaa', margin: '24px 0 0' }}>Reference: {manifestId}</p>}  
        </div>  
      </main>  
    );  
  }

  return (  
    <main style={{  
      minHeight: '100vh',  
      background: '#0A0A0A',  
      color: '#EAEAEA',  
      padding: '112px 24px 64px',  
      fontFamily: inter.style.fontFamily,  
    }}>  
      <div style={{ maxWidth: 560, margin: '0 auto' }}>  
        {/* Header */}  
        <div style={{ marginBottom: 48 }}>  
          <p style={{  
            fontSize: 11, color: '#D4AF37', letterSpacing: '0.15em', textTransform: 'uppercase',  
            margin: '0 0 8px',  
          }}>  
            NexVoyage Collective
          </p>  
          <h1 style={{  
            fontFamily: cormorant.style.fontFamily, fontSize: 32, fontWeight: 300,  
            color: '#EAEAEA', margin: 0, letterSpacing: '0.06em',  
          }}>  
            Begin Your Journey  
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/75">Tell us what you are imagining. We will begin with a conversation about your priorities, preferred pace and travel investment, then curate the right options together.</p>
          <p className="mt-4 text-sm text-white/70">Prefer to talk first? <a href="https://cal.com/nexvoyagecollective/discovery-call" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] underline underline-offset-4">Schedule a discovery call.</a></p>
        </div>

        <form onSubmit={handleSubmit}>  
          {/* Section: Traveler Profile */}  
          <SectionTitle title="How may we reach you?" />

          <Field label="Full Name" required>  
            <input type="text" autoComplete="name" value={form.name} onChange={update('name')} placeholder="Full name" required />  
          </Field>

          <div>
            <Field label="Email" required>  
              <input type="email" autoComplete="email" value={form.email} onChange={update('email')} placeholder="Email address" required />  
            </Field>  
          </div>

          {/* Section: Journey Details */}  
          <SectionTitle title="Your travel vision" />
          <p className="mb-4 text-xs leading-relaxed text-white/60">Share what you know so far. All journey details are optional.</p>

          <Field label="Event or Collection">
            <input type="text" value={form.journeyConcept} onChange={update('journeyConcept')} placeholder="Optional" maxLength={200} />
          </Field>

          {form.journeyConcept && <p className="mb-4 text-xs leading-relaxed text-white/60">A journey inquiry is not a reservation or confirmation of event admission. We will confirm arrangements with you.</p>}
          <Field label="Approximate total travel investment">
            <input type="text" value={form.investmentRange} onChange={update('investmentRange')} placeholder="e.g. $5,000–$8,000 or flexible" />
          </Field>

          <Field label="Destinations of Interest">  
            <input type="text" value={form.destinations} onChange={update('destinations')} placeholder="e.g. Maldives, Kyoto, Tuscany" />  
          </Field>

          <Field label="Preferred Travel Window">  
            <input type="text" value={form.travelWindow} onChange={update('travelWindow')} placeholder="e.g. September 2027" />  
          </Field>

          <div>
            <Field label="Party Size">  
              <input type="number" min={1} value={form.partySize} onChange={update('partySize')} />  
            </Field>  
          </div>

          {/* Section: Additional Details */}  
          <details className="my-6 border-y border-white/15 py-4">
            <summary className="cursor-pointer text-sm text-[#D4AF37] focus-visible:outline focus-visible:outline-[#D4AF37]">Add optional contact and travel preferences</summary>
            <div className="mt-5 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              <Field label="Phone">  
              <input type="tel" autoComplete="tel" value={form.phone} onChange={update('phone')} placeholder="Phone number" />  
            </Field>
              <Field label="Occasion">  
            <select value={form.occasion} onChange={update('occasion')}>  
              {OCCASIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}  
            </select>  
          </Field>
              <Field label="Aviation Class">  
              <select value={form.aviationClass} onChange={update('aviationClass')}>  
                {AVIATION_CLASSES.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}  
              </select>  
            </Field>
              <Field label="How did you hear about us?">  
            <select value={form.hearAbout} onChange={update('hearAbout')}>  
              {HEAR_ABOUT.map(h => <option key={h.value} value={h.value}>{h.label}</option>)}  
            </select>  
          </Field>
            </div>
          </details>

          <Field label="Preferences & Constraints">  
            <textarea rows={3} value={form.notes} onChange={update('notes')} placeholder="Any preferences, constraints, or details we should know..." style={{ resize: 'vertical' }} />  
          </Field>

          <p style={{ color: '#aaa', fontSize: 12, lineHeight: 1.6 }}>Please share travel preferences only. Passport, payment and other sensitive booking information are handled through Fora’s secure booking environment, not this inquiry form.</p>
          {error && <p role="alert" style={{ color: '#f5a8a8', fontSize: 14 }}>{error}</p>}
          <button type="submit" disabled={submitting || !form.name.trim() || !form.email.trim()} style={{  
            width: '100%', marginTop: 32, padding: '14px 24px',  
            background: submitting ? '#1A1A1A' : '#D4AF37', color: submitting ? '#666' : '#0A0A0A',  
            border: 'none', borderRadius: 2, fontSize: 13, fontWeight: 600,  
            letterSpacing: '0.12em', textTransform: 'uppercase', cursor: submitting ? 'not-allowed' : 'pointer',  
            transition: 'all 0.2s',  
          }}>  
            {submitting ? 'Submitting…' : 'Request a Discovery Conversation'}  
          </button>  
        </form>

        {/* Footer */}  
        <p style={{  
          textAlign: 'center', fontSize: 11, color: '#444', letterSpacing: '0.08em',  
          marginTop: 48, paddingTop: 24, borderTop: '1px solid #1A1A1A',  
        }}>  
          NexVoyage Collective · Private Travel Advisory  
        </p>  
      </div>  
    </main>  
  );  
}

/* ---- Helpers ---- */

function SectionTitle({ title }: { title: string }) {  
  return (  
    <div style={{ margin: '32px 0 16px' }}>  
      <span style={{  
        fontSize: 10, color: '#D4AF37', letterSpacing: '0.18em', textTransform: 'uppercase',  
      }}>  
        {title}  
      </span>  
      <div style={{ height: 1, background: '#1A1A1A', marginTop: 6 }} />  
    </div>  
  );  
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {  
  const id = useId();
  const control = isValidElement(children) ? cloneElement(children as ReactElement<{ id?: string }>, { id }) : children;
  return (  
    <div style={{ marginBottom: 16 }}>  
      <label htmlFor={id} style={{  
        display: 'block', fontSize: 11, color: '#888', letterSpacing: '0.08em',  
        textTransform: 'uppercase', marginBottom: 6,  
      }}>  
        {label}{required && <span style={{ color: '#D4AF37', marginLeft: 4 }}>*</span>}  
      </label>  
      {control}  
      <style>{`  
        input, select, textarea {  
          width: 100%;  
          padding: 10px 12px;  
          background: #111;  
          border: 1px solid #222;  
          border-radius: 2px;  
          color: #EAEAEA;  
          font-family: ${inter.style.fontFamily};  
          font-size: 16px;  
          outline: none;  
          transition: border-color 0.2s;  
          box-sizing: border-box;  
        }  
        input:focus, select:focus, textarea:focus {  
          border-color: #D4AF37;  
        }  
        input::placeholder, textarea::placeholder {  
          color: #444;  
        }  
        select {  
          cursor: pointer;  
        }  
        select option {  
          background: #0A0A0A;  
          color: #EAEAEA;  
        }  
      `}</style>  
    </div>  
  );  
}  
