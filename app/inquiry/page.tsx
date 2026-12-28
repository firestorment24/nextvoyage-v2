'use client';

import { useEffect, useState, useId, Children, cloneElement, isValidElement } from 'react';
import Link from 'next/link';
import { markConfirmedInquiry, isProduction } from '@/lib/website-analytics';  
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
    partySize: '1',  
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
  const [previewMode,setPreviewMode] = useState(true);
  useEffect(() => {
    setPreviewMode(!isProduction(window.location.hostname));
    const params = new URLSearchParams(window.location.search);
    const event = params.get('event');
    const collection = params.get('collection');
    if (event || collection) setForm(previous => ({ ...previous, journeyConcept: (event || collection || '').slice(0, 200), hearAbout: event ? 'event' : previous.hearAbout }));
  }, []);

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {  
    setForm(previous => ({ ...previous, [field]: e.target.value }));  
  };

  const handleSubmit = async (e: React.FormEvent) => {  
    e.preventDefault();
    if (!isProduction(window.location.hostname)) { setError('Preview only: no inquiry was submitted.'); return; }
    if (!form.name || !form.email) return;  
    setSubmitting(true);
    setError('');

    try {  
      const res = await fetch('/api/lead', {  
        method: 'POST',  
        headers: { 'Content-Type': 'application/json' },  
        body: JSON.stringify({ ...form, notes: [form.journeyConcept && 'Journey interest: ' + form.journeyConcept, form.investmentRange && 'Investment range: ' + form.investmentRange, form.notes].filter(Boolean).join('\n') }),  
      });  
      const data = await res.json();  
      if (res.ok && data.success) {
        // No inquiry fields or identifiers enter analytics; no vendor call here.
        try { markConfirmedInquiry(localStorage, sessionStorage, location.hostname); } catch { /* Optional analytics never blocks the inquiry. */ }  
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
            We will be in touch shortly.  
          </p>  
          <Link href="/" style={{ display:'inline-block', color:'#D4AF37', marginTop:24, fontSize:14 }}>Return to the website</Link>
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
      padding: '96px 24px 64px',  
      fontFamily: inter.style.fontFamily,  
    }}>  
      <div style={{ maxWidth: 560, margin: '0 auto' }}>  
        {/* Header */}  
        <div style={{ marginBottom: 48 }}>  
          <p style={{  
            fontSize: 11, color: '#D4AF37', letterSpacing: '0.15em', textTransform: 'uppercase',  
            margin: '0 0 8px',  
          }}>  
            Rachel — Reception & Orchestration  
          </p>  
          <h1 style={{  
            fontFamily: cormorant.style.fontFamily, fontSize: 32, fontWeight: 300,  
            color: '#EAEAEA', margin: 0, letterSpacing: '0.06em',  
          }}>  
            Begin Your Journey  
          </h1>  
        </div>

        <p style={{ color: '#bbb', fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>Start with your name and email. Share as much or as little of your travel preferences as you know; all other fields are optional. <Link href="/plan" style={{color:'#D4AF37',textDecoration:'underline'}}>Learn how your journey takes shape.</Link></p>
        {previewMode && <p role="status" style={{color:'#D4AF37',fontSize:14,lineHeight:1.6,marginBottom:24}}>Protected preview: inquiry submission is disabled. Please use sample preferences only.</p>}
        <form onSubmit={handleSubmit}>  
          {/* Section: Traveler Profile */}  
          <SectionTitle title="Traveler Profile" />

          <Field label="Full Name" required>  
            <input type="text" value={form.name} onChange={update('name')} placeholder="Full name" autoComplete="name" required />  
          </Field>

          <div className="grid min-w-0 grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-4">  
            <Field label="Email" required>  
              <input type="email" value={form.email} onChange={update('email')} placeholder="Email address" autoComplete="email" required />  
            </Field>  
            <Field label="Phone">  
              <input type="tel" value={form.phone} onChange={update('phone')} placeholder="Phone number" autoComplete="tel" />  
            </Field>  
          </div>

          {/* Section: Journey Details */}  
          <SectionTitle title="Journey Details" />

          <Field label="Occasion">  
            <select value={form.occasion} onChange={update('occasion')}>  
              {OCCASIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}  
            </select>  
          </Field>

          <Field label="Event or Collection">
            <input type="text" value={form.journeyConcept} onChange={update('journeyConcept')} placeholder="Optional" maxLength={200} />
          </Field>

          <Field label="Approximate total travel investment">
            <input type="text" value={form.investmentRange} onChange={update('investmentRange')} placeholder="e.g. $5,000–$8,000 or flexible" />
          </Field>

          <Field label="Destinations of Interest">  
            <input type="text" value={form.destinations} onChange={update('destinations')} placeholder="e.g. Maldives, Kyoto, Tuscany" />  
          </Field>

          <Field label="Preferred Travel Window">  
            <input type="text" value={form.travelWindow} onChange={update('travelWindow')} placeholder="e.g. September 2027" />  
          </Field>

          <div className="grid min-w-0 grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-4">  
            <Field label="Party Size">  
              <input type="number" min={1} value={form.partySize} onChange={update('partySize')} />  
            </Field>  
            <Field label="Aviation Class">  
              <select value={form.aviationClass} onChange={update('aviationClass')}>  
                {AVIATION_CLASSES.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}  
              </select>  
            </Field>  
          </div>

          {/* Section: Additional Details */}  
          <SectionTitle title="Additional Details" />

          <Field label="How did you hear about us?">  
            <select value={form.hearAbout} onChange={update('hearAbout')}>  
              {HEAR_ABOUT.map(h => <option key={h.value} value={h.value}>{h.label}</option>)}  
            </select>  
          </Field>

          <Field label="Preferences & Constraints">  
            <textarea rows={3} value={form.notes} onChange={update('notes')} placeholder="Travel preferences, interests or special occasions (no sensitive information)" style={{ resize: 'vertical' }} />  
          </Field>

          <p style={{ color: '#aaa', fontSize: 12, lineHeight: 1.6 }}>Please share travel preferences only. Passport, payment and other sensitive booking information are handled through Fora’s secure booking environment, not this inquiry form.</p>
          {error && <p role="alert" style={{ color: '#f5a8a8', fontSize: 14 }}>{error}</p>}
          <button type="submit" disabled={previewMode || submitting || !form.name || !form.email} style={{  
            width: '100%', marginTop: 32, padding: '14px 24px',  
            background: submitting ? '#1A1A1A' : '#D4AF37', color: submitting ? '#666' : '#0A0A0A',  
            border: 'none', borderRadius: 2, fontSize: 13, fontWeight: 600,  
            letterSpacing: '0.12em', textTransform: 'uppercase', cursor: submitting ? 'not-allowed' : 'pointer',  
            transition: 'all 0.2s',  
          }}>  
            {submitting ? 'Submitting...' : 'Submit Inquiry'}  
          </button>  
        </form>

        {/* Footer */}  
        <p style={{  
          textAlign: 'center', fontSize: 11, color: '#444', letterSpacing: '0.08em',  
          marginTop: 48, paddingTop: 24, borderTop: '1px solid #1A1A1A',  
        }}>  
          Rachel — Reception & Orchestration · NexVoyage Collective  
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
  const fieldId = useId();
  return (  
    <div style={{ marginBottom: 16 }}>  
      <label htmlFor={fieldId} style={{  
        display: 'block', fontSize: 11, color: '#888', letterSpacing: '0.08em',  
        textTransform: 'uppercase', marginBottom: 6,  
      }}>  
        {label}{required && <span style={{ color: '#D4AF37', marginLeft: 4 }}>*</span>}  
      </label>  
      {Children.map(children, child => isValidElement<{id?:string}>(child) ? cloneElement(child, {id:fieldId}) : child)}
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
          outline: 1px solid #D4AF37;
          outline-offset: 2px;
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
