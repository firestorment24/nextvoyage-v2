'use client';

import Link from 'next/link';  
import {  
  usePathname,  
  useSearchParams,  
} from 'next/navigation';  
import { useMemo } from 'react';

import type { EventItem } from '@/lib/data/events';

export interface EventCategorySection {  
  category: string;  
  title: string;  
  icon: string;  
}

interface EventLedgerProps {  
  events: EventItem[];  
  sections: EventCategorySection[];
  today: string;  
}

const FILTER_LABELS: Record<string, string> = {  
  automotive: 'Automotive',  
  maritime: 'Maritime',  
  culinary: 'Culinary / Art',  
  music: 'Music',  
  sporting: 'Sport',  
  leadership: 'Leadership',  
  hbcus: 'HBCU',  
  expedition: 'Expedition',  
  wellness: 'Wellness',  
  fashion: 'Fashion',  
  film: 'Film',  
  lifestyle: 'Lifestyle',  
  religious: 'Religious',  
  seasonal: 'Seasonal',  
};

export default function EventLedger({  
  events,  
  sections,
  today,
}: EventLedgerProps) {  
  const pathname = usePathname();  
  const searchParams = useSearchParams();

  const requestedCategory = searchParams.get('category') || 'all';  
  const query = searchParams.get('q') || '';
  const archive = searchParams.get('view') === 'past';
  const year = searchParams.get('year') || 'all';
  const month = searchParams.get('month') || 'all';
  const years = Array.from(new Set(events.flatMap(event => event.date.match(/20\d{2}/g) || []))).sort();
  const scopedEvents = useMemo(() => events.filter(event => {
    const isPast = !!event.endDate && event.endDate < today;
    if (archive !== isPast) return false;
    if (year !== 'all' && !event.date.includes(year)) return false;
    if (month !== 'all' && event.startDate?.slice(5, 7) !== month) return false;
    return true;
  }).sort((a, b) => {
    const aDate = a.startDate || '9999-12-31';
    const bDate = b.startDate || '9999-12-31';
    return archive ? bDate.localeCompare(aDate) : aDate.localeCompare(bDate);
  }), [events, archive, today, year, month]);

  const validCategories = useMemo(  
    () => new Set(sections.map((section) => section.category)),  
    [sections],  
  );

  const activeCategory =  
    requestedCategory === 'all' ||  
    validCategories.has(requestedCategory)  
      ? requestedCategory  
      : 'all';

  const filteredEvents = useMemo(() => {  
    const normalizedQuery = query.trim().toLowerCase();

    return scopedEvents.filter((event) => {  
      const matchesCategory =  
        activeCategory === 'all' ||  
        event.category === activeCategory;

      if (!matchesCategory) {  
        return false;  
      }

      if (!normalizedQuery) {  
        return true;  
      }

      const searchableText = [  
        event.date,  
        event.title,  
        event.location,  
        event.subtitle,  
        event.description,  
      ]  
        .filter(Boolean)  
        .join(' ')  
        .toLowerCase();

      return searchableText.includes(normalizedQuery);  
    });  
  }, [activeCategory, scopedEvents, query]);

  const visibleSections = useMemo(() => {  
    return sections  
      .filter(  
        (section) =>  
          activeCategory === 'all' ||  
          section.category === activeCategory,  
      )  
      .map((section) => ({  
        ...section,  
        events: filteredEvents.filter(  
          (event) =>  
            event.category === section.category,  
        ),  
      }))  
      .filter((section) => section.events.length > 0);  
  }, [  
    activeCategory,  
    events,  
    filteredEvents,  
    sections,  
  ]);

  const hasFilters =  
    activeCategory !== 'all' || query.trim().length > 0 || archive || year !== 'all' || month !== 'all';

  function updateFilters(  
    nextCategory: string,  
    nextQuery: string,  
  ) {  
    const params = new URLSearchParams(searchParams.toString());

    if (nextCategory === 'all') {  
      params.delete('category');  
    } else {  
      params.set('category', nextCategory);  
    }

    if (nextQuery) {  
      params.set('q', nextQuery);  
    } else {  
      params.delete('q');  
    }

    const nextUrl = params.toString()  
      ? `${pathname}?${params.toString()}`  
      : pathname;

    window.history.replaceState(null, '', nextUrl);  
  }

  function setFacet(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'all' || value === 'upcoming') params.delete(key);
    else params.set(key, value);
    window.history.replaceState(null, '', params.size ? `${pathname}?${params}` : pathname);
  }

  function clearFilters() {  
    window.history.replaceState(null, '', pathname);  
  }

  return (  
    <div className="space-y-10">  
      <section  
        aria-label="Event filters"  
        className="border-y border-white/10 bg-[#111111] px-5 py-6 md:px-7"  
      >  
        <div className="flex flex-col gap-6">  
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">  
            <div>  
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">  
                Explore the ledger  
              </p>

              <p className="mt-2 text-sm text-white/50">  
                Showing{' '}  
                <span className="text-white">  
                  {filteredEvents.length}  
                </span>{' '}  
                of {scopedEvents.length} {archive ? "past" : "upcoming or undated"} events  
              </p>  
            </div>

            <div className="relative w-full lg:max-w-sm">  
              <label  
                htmlFor="event-search"  
                className="sr-only"  
              >  
                Search events  
              </label>

              <input  
                id="event-search"  
                type="search"  
                value={query}  
                onChange={(event) =>  
                  updateFilters(  
                    activeCategory,  
                    event.target.value,  
                  )  
                }  
                placeholder="Search events, places, or themes"  
                className="w-full border border-white/15 bg-black/30 px-4 py-3 pr-10 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#C5A059]/70"  
              />

              <span  
                aria-hidden="true"  
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/35"  
              >  
                ⌕  
              </span>  
            </div>  
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="text-xs text-white/70">Event window
              <select value={archive ? 'past' : 'upcoming'} onChange={e => setFacet('view', e.target.value)} className="mt-2 w-full border border-white/15 bg-[#111111] px-3 py-3 text-white">
                <option value="upcoming">Upcoming &amp; to be confirmed</option><option value="past">Past events archive</option>
              </select>
            </label>
            <label className="text-xs text-white/70">Year
              <select value={year} onChange={e => setFacet('year', e.target.value)} className="mt-2 w-full border border-white/15 bg-[#111111] px-3 py-3 text-white">
                <option value="all">All years</option>{years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </label>
            <label className="text-xs text-white/70">Starting month
              <select value={month} onChange={e => setFacet('month', e.target.value)} className="mt-2 w-full border border-white/15 bg-[#111111] px-3 py-3 text-white">
                <option value="all">All months</option>{['January','February','March','April','May','June','July','August','September','October','November','December'].map((m,i) => <option key={m} value={String(i+1).padStart(2,'0')}>{m}</option>)}
              </select>
            </label>
          </div>

          <div className="-mx-1 overflow-x-auto pb-1">  
            <div className="flex min-w-max gap-2 px-1">  
              <FilterButton  
                label="All Events" category="all"  
                active={activeCategory === 'all'}  
                onClick={() => updateFilters('all', query)}  
              />

              {sections.map((section) => (  
                <FilterButton  
                  key={section.category} category={section.category}  
                  label={  
                    FILTER_LABELS[section.category] ||  
                    section.title  
                  }  
                  active={  
                    activeCategory === section.category  
                  }  
                  onClick={() =>  
                    updateFilters(section.category, query)  
                  }  
                />  
              ))}  
            </div>  
          </div>

          {hasFilters && (  
            <div className="flex items-center justify-between border-t border-white/10 pt-4">  
              <p className="text-xs text-white/45">  
                {activeCategory !== 'all'  
                  ? FILTER_LABELS[activeCategory] ||  
                    sections.find(  
                      (section) =>  
                        section.category === activeCategory,  
                    )?.title  
                  : 'All categories'}  
                {query.trim() ? ` · “${query.trim()}”` : ''}  
              </p>

              <button  
                type="button"  
                onClick={clearFilters}  
                className="text-[10px] uppercase tracking-[0.18em] text-[#C5A059] transition-colors hover:text-white"  
              >  
                Clear filters  
              </button>  
            </div>  
          )}  
        </div>  
      </section>

      {visibleSections.length > 0 ? (  
        <div className="space-y-20">  
          {visibleSections.map((section) => (  
            <EventSection  
              key={section.category}  
              title={section.title}  
              icon={section.icon}  
              events={section.events} archive={archive}  
            />  
          ))}  
        </div>  
      ) : (  
        <section className="border border-white/10 bg-[#111111] px-6 py-16 text-center">  
          <p className="text-xs uppercase tracking-[0.25em] text-[#C5A059]">  
            No matching events  
          </p>

          <h2 className="mt-4 text-2xl font-light text-white">  
            The ledger is quiet here.  
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/50">  
            Try a broader search or clear the filters to view the  
            full event collection.  
          </p>

          <button  
            type="button"  
            onClick={clearFilters}  
            className="mt-7 border border-[#C5A059] px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-[#C5A059] transition-colors hover:bg-[#C5A059] hover:text-black"  
          >  
            View all events  
          </button>  
        </section>  
      )}  
    </div>  
  );  
}

function FilterButton({  
  category, label,  
  active,  
  onClick,  
}: {  
  category: string; label: string;  
  active: boolean;  
  onClick: () => void;  
}) {  
  return (  
    <button  
      type="button"  
      onClick={onClick}  
      aria-pressed={active} data-nv-action="event_filter" data-nv-category={category}  
      className={`whitespace-nowrap border px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] transition-colors ${  
        active  
          ? 'border-[#C5A059] bg-[#C5A059] text-black'  
          : 'border-white/15 bg-black/20 text-white/55 hover:border-[#C5A059]/70 hover:text-white'  
      }`}  
    >  
      {label}  
    </button>  
  );  
}

function EventSection({  
  title,  
  icon,  
  events,
  archive,
}: {
  title: string;  
  icon: string;  
  events: EventItem[];
  archive: boolean;
}) {  
  return (  
    <section className="space-y-8">  
      <div className="flex items-center gap-4 border-b border-white/10 pb-4">  
        <span className="text-2xl text-[#C5A059]">  
          {icon}  
        </span>

        <h2 className="text-2xl font-light tracking-wide text-white">  
          {title}  
        </h2>  
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">  
        {events.map((event, index) => (  
          <EventCard  
            key={`${event.title}-${index}`}  
            event={event} archive={archive}  
          />  
        ))}  
      </div>  
    </section>  
  );  
}

function EventCard({ event, archive }: { event: EventItem; archive: boolean }) {  
  return (  
    <article  
      className={`flex flex-col justify-between border border-white/10 bg-[#111111] p-6 transition-colors hover:border-[#C5A059]/40 ${  
        event.featured ? 'md:col-span-2' : ''  
      }`}  
    >  
      <div className="space-y-3">  
        <div className="flex flex-col justify-between gap-2 text-xs font-medium uppercase tracking-wider text-[#C5A059] md:flex-row md:gap-4">  
          <span>{event.date}</span>

          {event.subtitle && (  
            <span className="text-white/40 md:text-right">  
              {event.subtitle}  
            </span>  
          )}  
        </div>

        <p className="text-[10px] uppercase tracking-wide text-white/60">
          {archive ? 'Past edition' : event.dateStatus === 'verified' ? 'Dates verified' + (event.verifiedOn ? ' · ' + event.verifiedOn : '') : 'Planning reference · reconfirm dates'}
          {event.sourceUrl && <> · <a data-nv-action="event_source" data-nv-category={event.category} data-nv-title={event.title} data-nv-edition={archive ? "past" : "upcoming"} href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[#C5A059] underline">Event source</a></>}
        </p>
        <h3 className="text-xl font-normal text-white">  
          {event.title}  
        </h3>

        <p className="text-xs tracking-wide text-white/60">  
          {event.location}  
        </p>

        {event.description && (  
          <p className="border-t border-white/5 pt-2 text-sm leading-relaxed text-white/70">  
            {event.description}  
          </p>  
        )}

        {event.schedule && event.schedule.length > 0 && (  
          <div className="mt-5 border-t border-white/10 pt-5">  
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A059]">  
              Event Schedule  
            </p>

            <div className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">  
              {event.schedule.map((item, index) => (  
                <div  
                  key={`${item.date}-${index}`}  
                  className="border-b border-white/5 pb-3"  
                >  
                  <p className="text-xs font-medium text-white">  
                    {item.date}  
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-white/55">  
                    {item.location}  
                  </p>  
                </div>  
              ))}  
            </div>  
          </div>  
        )}  
      </div>

      {!archive && <div className="mt-6 border-t border-white/10 pt-6">  
        <Link  
          data-nv-action="event_inquiry" data-nv-category={event.category} data-nv-title={event.title} data-nv-edition="upcoming"
          href={`/inquiry?event=${encodeURIComponent(event.title)}`}  
          className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#C5A059] transition-colors hover:text-white"  
        >  
          Inquire About Curated Itinerary →  
        </Link>
      </div>}
    </article>  
  );  
}  
