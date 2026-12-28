export type Collection = {
  slug: string; name: string; headline: string; description: string;
  image: string; imageAlt: string; experiences: {title:string; detail:string}[];
  destinations: string[]; related?: {href:string; label:string};
};

// Editorial inspiration, not property or vessel promises. Local ocean and holiday imagery is illustrative.
export const COMMERCIAL_COLLECTIONS: Collection[] = [
  {slug:'celebration', name:'The Celebration Collection', headline:'Make the moment extraordinary.',
   description:'Luxury travel designed around milestone birthdays, reunions and celebrations worth remembering together.',
   image:'https://cdn.marblism.com/8f0Q4_uKAAF.webp', imageAlt:'Celebration travel editorial inspiration',
   experiences:[{title:'Milestone celebrations',detail:'Choose a destination around the occasion, with thoughtful dining, accommodation and memorable shared experiences.'},{title:'Sisterhood and friendship',detail:'Balance time together with individual preferences, space and flexibility.'},{title:'Family milestones',detail:'Arrange a comfortable base, transport and activities suited to multiple generations.'}],
   destinations:['Caribbean islands','Mediterranean coast','United States city escapes'], related:{href:'/celebrating-her',label:'Explore Celebrating Her'}},
  {slug:'romance', name:'The Romance Collection', headline:'Time, beautifully shared.',
   description:'Honeymoons, anniversaries and romantic escapes, designed around the two of you.',
   image:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',imageAlt:'Tropical coastline and turquoise water',
   experiences:[{title:'Honeymoon design',detail:'Blend meaningful experiences, relaxed pacing and a stay that feels like a celebration.'},{title:'Anniversaries',detail:'Return to a meaningful destination or discover somewhere entirely new.'},{title:'Destination weddings',detail:'Coordinate travel and accommodation planning alongside your wedding professionals.'}],
   destinations:['Italy','Caribbean','Costa Rica']},
  {slug:'ocean', name:'The Ocean Collection', headline:'A different way to see the world.',
   description:'Considered ocean, river and expedition voyages, curated around your preferred pace, ship experience and destinations.',
   image:'/collections/ocean.webp',imageAlt:'Illustrative luxury cruise ship sailing a golden-hour coastline',
   experiences:[{title:'Ocean voyages',detail:'Compare ship atmosphere, itinerary, cabin configuration and time ashore.'},{title:'River journeys',detail:'Explore smaller ports, cultural immersion and the rhythm of river travel.'},{title:'Expedition travel',detail:'Match discovery, comfort, accessibility and activity level to the right voyage.'}],
   destinations:['Mediterranean','European rivers','Alaska and polar regions']},
  {slug:'heritage', name:'The Heritage Collection', headline:'Travel with a deeper meaning.',
   description:'Ancestral connections, cultural discovery and personal journeys of rediscovery, with time to experience a place thoughtfully.',
   image:'https://cdn.marblism.com/3GCxqGcplNJ.webp',imageAlt:'Venetian cultural travel editorial inspiration',
   experiences:[{title:'Ancestral connections',detail:'Plan around meaningful places, family stories and interests at your preferred pace.'},{title:'Cultural immersion',detail:'Explore local traditions, food, architecture and arts with appropriate local expertise.'},{title:'Personal rediscovery',detail:'Combine reflection, discovery and time for independent exploration.'}],
   destinations:['South Korea','West Africa','Southern Europe']},
  {slug:'sanctuary', name:'The Sanctuary Collection', headline:'The luxury of slowing down.',
   description:'Distinctive hotels, villas and private retreats selected for their sense of place, hospitality and restorative atmosphere.',
   image:'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80',imageAlt:'Pool surrounded by resort gardens',
   experiences:[{title:'Remarkable hotels',detail:'Consider location, service, design and the way you want to spend your days.'},{title:'Private villas',detail:'Compare privacy, layout, staffing and access to local experiences.'},{title:'Wellness retreats',detail:'Create room for rest, nature and a pace that suits you.'}],
   destinations:['Bali','Turks & Caicos','Swiss Alps'],related:{href:'/archive',label:'Browse the property archive'}},
  {slug:'collective', name:'The Collective Collection', headline:'Extraordinary journeys, together.',
   description:'Curated group travel for family reunions, affinity groups and shared experiences, with careful coordination from the start.',
   image:'https://cdn.marblism.com/8f0Q4_uKAAF.webp',imageAlt:'Shared travel editorial inspiration',
   experiences:[{title:'Group cruises',detail:'Consider room types, sailing dates, group arrangements and optional pre- or post-voyage stays.'},{title:'Affinity and reunion travel',detail:'Choose a setting that supports connection, individual preferences and shared occasions.'},{title:'Executive retreats',detail:'Plan accommodations, meeting requirements and downtime in collaboration with your group organizer.'}],
   destinations:['Caribbean','United States','Mediterranean']},
  {slug:'holiday', name:'The Holiday Collection', headline:'Make traditions your own.',
   description:'Festive escapes, seasonal journeys and thoughtful celebrations across the calendar.',
   image:'/collections/holiday.webp',imageAlt:'Illustrative snowy European holiday market at dusk',
   experiences:[{title:'Festive escapes',detail:'Explore seasonal destinations and distinctive local traditions.'},{title:'Family gatherings',detail:'Make room for celebration, rest and the needs of different generations.'},{title:'Seasonal getaways',detail:'Plan around climate, events and the atmosphere you want to enjoy.'}],
   destinations:['European winter markets','New York City','Caribbean'],related:{href:'/holidays',label:'Explore seasonal journeys'}}
];
export const getCollection = (slug:string) => COMMERCIAL_COLLECTIONS.find(c=>c.slug===slug);
export const collectionPaths = COMMERCIAL_COLLECTIONS.map(c=>'/collections/'+c.slug);
export const discoveryURL = 'https://cal.com/nexvoyagecollective/discovery-call';
export const collectionInquiry = (c:Collection) => '/inquiry?collection='+encodeURIComponent(c.name);

export type EventConcept = {slug:string; title:string; headline:string; focus:string; itinerary:{title:string; detail:string}[]};
export const EVENT_CONCEPTS: EventConcept[] = [
  {slug:'essence-festival',title:'ESSENCE Festival of Culture 2027',headline:'Culture, connection and city discovery.',focus:'An elevated group-travel concept around music, culture and shared moments.',itinerary:[{title:'Arrival and welcome',detail:'Coordinate hotel location, arrival transfers and time for a welcome gathering.'},{title:'Festival days',detail:'Plan around official programming with flexible dining and transport options.'},{title:'Beyond the festival',detail:'Allow time for Atlanta’s culture, neighborhoods and local cuisine.'}]},
  {slug:'erykah-badu',title:'Erykah Badu — Birthday Bash',headline:'A weekend inspired by soul.',focus:'A Dallas concert getaway built around music, dining and time together.',itinerary:[{title:'Settle into Dallas',detail:'Choose a convenient hotel base and plan a welcome dinner.'},{title:'Concert experience',detail:'Coordinate transport and timing after official ticket availability is established.'},{title:'Explore and unwind',detail:'Add local arts, dining or a relaxed departure day.'}]},
  {slug:'afro-nation',title:'Afro Nation Portugal 2027',headline:'Rhythm on the Algarve coast.',focus:'A coastal festival escape shaped around music and relaxed time with friends.',itinerary:[{title:'Algarve arrival',detail:'Compare coastal accommodations and airport transfer options.'},{title:'Festival rhythm',detail:'Allow flexible time for music and recovery; admission is separate.'},{title:'Explore the coast',detail:'Consider beaches, local dining and a coastal excursion subject to availability.'}]},
  {slug:'tortuga',title:'Tortuga Music Festival',headline:'Music meets the Florida coast.',focus:'A beachfront music getaway with comfortable accommodations and coordinated movement.',itinerary:[{title:'Coastal base',detail:'Choose a stay balancing access, beach time and transport.'},{title:'Festival days',detail:'Build a flexible itinerary around confirmed programming and admission.'},{title:'Coastal downtime',detail:'Make time for waterfront dining and relaxation.'}]},
  {slug:'jazz-fest',title:'New Orleans Jazz & Heritage Festival',headline:'A city heard through its music.',focus:'A New Orleans journey centered on music, food and cultural heritage.',itinerary:[{title:'French Quarter and beyond',detail:'Select a convenient hotel base and experience local food and music.'},{title:'Festival experience',detail:'Choose the appropriate festival weekend and plan authorized admission separately.'},{title:'A slower departure',detail:'Allow time for neighborhood exploration and a relaxed final meal.'}]},
  {slug:'bermuda-sailgp',title:'Bermuda Sail Grand Prix',headline:'Island hospitality, racing spirit.',focus:'An island weekend balancing sailing culture and coastal relaxation.',itinerary:[{title:'Island arrival',detail:'Choose accommodation and transfers suited to the race location.'},{title:'Race weekend',detail:'Review official viewing and admission options once available.'},{title:'Island discovery',detail:'Consider coastal dining, beaches and local heritage.'}]},
  {slug:'atlanta-carnival',title:'Atlanta Caribbean Carnival',headline:'Caribbean celebration in the city.',focus:'A city escape around heritage, music and shared celebration.',itinerary:[{title:'Welcome to Atlanta',detail:'Plan a convenient hotel base and group arrival options.'},{title:'Carnival weekend',detail:'Coordinate transportation around official parade and festival plans.'},{title:'City exploration',detail:'Leave room for neighborhood dining and cultural activities.'}]},
  {slug:'trinidad-carnival',title:'Trinidad Carnival',headline:'Celebrate culture at its source.',focus:'An experience of Trinidad’s Carnival traditions with a carefully paced travel plan.',itinerary:[{title:'Arrival and orientation',detail:'Plan accommodations and transportation early, with a comfortable base.'},{title:'Carnival experience',detail:'Discuss authorized mas and fête options; participation and admission are separate.'},{title:'Island time',detail:'Include recovery time, local food and additional discovery if desired.'}]}
];
export const eventPaths = EVENT_CONCEPTS.map(c=>'/events/experiences/'+c.slug);
export const getEventConcept = (slug:string) => EVENT_CONCEPTS.find(c=>c.slug===slug);

/** Editorial planning prompts; no supplier, inventory, price, or campaign promises. */
export const COLLECTION_PLANNING: Record<string,{searchTitle:string;prompts:string[]}> = {
  celebration:{searchTitle:'Luxury Milestone & Celebration Travel',prompts:['The occasion and the experience you want to remember','Whether shared accommodation or separate rooms suit your group','A comfortable total investment and how much time you want together']},
  romance:{searchTitle:'Luxury Honeymoon & Anniversary Travel',prompts:['The balance of privacy, adventure and relaxation you both enjoy','Your preferred travel window and departure point','The experiences worth prioritizing within your total travel investment']},
  ocean:{searchTitle:'Luxury Ocean, River & Expedition Cruises',prompts:['Your preferred ship atmosphere, cabin and itinerary pace','Time ashore, accessibility and embarkation arrangements','Whether to include hotel stays before or after the voyage']},
  heritage:{searchTitle:'Luxury Cultural & Heritage Journeys',prompts:['The traditions, music, history or places you want to explore','How much guided discovery and independent time feel right','Travel dates, comfort needs and the travel investment you have in mind']},
  sanctuary:{searchTitle:'Luxury Hotels, Villas & Wellness Retreats',prompts:['Your preferred setting, privacy and style of service','Whether a hotel, villa or retreat best suits your travel party','Time for dining, nature, restoration and optional local experiences']},
  collective:{searchTitle:'Luxury Group, Affinity & Reunion Travel',prompts:['Your estimated group size, preferred dates and departure points','How rooming, shared experiences and individual downtime should work','Who will coordinate decisions and the approximate investment per traveler']},
  holiday:{searchTitle:'Luxury Festive & Seasonal Journeys',prompts:['The traditions, climate or setting you would like to experience','Your ideal dates and any flexibility around peak periods','Travel party needs, festive dining and the overall investment range']},
};
export const EVENT_PLANNING = [
  'Choose an event edition and travel dates, including any extra days.',
  'Consider accommodation location, transport, group size and preferred pace.',
  'Confirm admission separately through the organizer or authorized ticket provider before making nonrefundable travel commitments.',
];
