type EventCategory =  
  | 'automotive'  
  | 'maritime'  
  | 'culinary'  
  | 'music'  
  | 'sporting'   
  | 'leadership'   
  | 'hbcus'  
  | 'expedition'  
  | 'wellness'  
  | 'fashion'  
  | 'film'  
  | 'lifestyle'  
  | 'religious'  
  | 'seasonal';

interface ScheduleItem {  
  date: string;  
  location: string;  
}

export interface EventItem {  
  date: string;  
  title: string;  
  location: string;  
  subtitle?: string;  
  description?: string;  
  category: EventCategory;  
  featured?: boolean;  
  schedule?: ScheduleItem[];
  startDate?: string;
  endDate?: string;
  dateStatus?: "verified" | "reference";
  sourceUrl?: string;
  verifiedOn?: string;  
}


export const ALL_EVENTS: EventItem[] = [
  {
    "category": "automotive",
    "date": "May 21–23, 2027",
    "title": "Concorso d'Eleganza Villa d'Este",
    "location": "Lake Como, Italy",
    "subtitle": "Collector Automotive & Design Event",
    "description": "A collector-focused automotive gathering paired with Grand Hotel Villa d’Este or Mandarin Oriental, Lake Como, private movement, lakeside dining, and a refined Como design corridor.",
    "startDate": "2027-05-21",
    "endDate": "2027-05-23",
    "dateStatus": "verified",
    "sourceUrl": "https://concorsodeleganzavilladeste.com/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "automotive",
    "date": "August 15, 2027",
    "title": "Pebble Beach Concours d'Elegance 2027",
    "location": "Pebble Beach, California",
    "subtitle": "Premier Vintage Automotive Showcase",
    "description": "A landmark collector event paired with Post Ranch Inn or The Lodge at Pebble Beach, private movement, concours access, and a Big Sur extension.",
    "startDate": "2027-08-15",
    "endDate": "2027-08-15",
    "dateStatus": "verified",
    "sourceUrl": "https://www.pebblebeachconcours.net/event/pebble-beach-concours-delegance/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "automotive",
    "date": "January 29–30, 2027",
    "title": "The I.C.E. St. Moritz 2027",
    "location": "St. Moritz, Switzerland",
    "subtitle": "International Concours of Elegance",
    "description": "An automotive showcase on the frozen lake, paired with Badrutt's Palace or The Chedi Andermatt.",
    "startDate": "2027-01-29",
    "endDate": "2027-01-30",
    "dateStatus": "verified",
    "sourceUrl": "https://theicestmoritz.ch/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "automotive",
    "date": "February 3–7, 2027",
    "title": "Rétromobile 2027",
    "location": "Paris Expo, Paris, France",
    "subtitle": "Historic Vehicle Showcase",
    "description": "A Paris collector itinerary centered on historic automobiles, private dining, and the city's design and luxury corridors. Sanctuary pairing: Ritz Paris or Le Bristol.",
    "startDate": "2027-02-03",
    "endDate": "2027-02-07",
    "dateStatus": "verified",
    "sourceUrl": "https://retromobile.com/en/show",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "automotive",
    "date": "July 15–18, 2027",
    "title": "Goodwood Festival of Speed",
    "location": "West Sussex, United Kingdom",
    "subtitle": "British Motorsport & Prestige Motoring",
    "description": "A landmark summer gathering for collectors, motorsport principals, founders, and families moving through the British social calendar.",
    "startDate": "2027-07-15",
    "endDate": "2027-07-18",
    "dateStatus": "verified",
    "sourceUrl": "https://media.goodwood.com/going-their-own-way-2027-festival-of-speed-to-celebrate-the-mavericks-of-motorsport/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "automotive",
    "date": "2027 — edition and dates not yet announced",
    "title": "Chantilly Arts & Elegance Richard Mille",
    "location": "Château de Chantilly, France",
    "subtitle": "Automotive Design & French Heritage",
    "description": "A refined concours setting for collectors, luxury-watch clients, art patrons, founders, and design-led families.",
    "dateStatus": "reference",
    "sourceUrl": "https://www.chantillyartsetelegance.com/en/ticketing-general/"
  },

  {
    "category": "maritime",
    "date": "July 10–18, 2027",
    "title": "Louis Vuitton 38th America's Cup Match",
    "location": "Naples, Italy",
    "subtitle": "Superyacht Program & VIP Race Viewing",
    "description": "A refined Naples sailing itinerary with race-viewing and hospitality options subject to official availability, paired with Naples or Capri accommodations.",
    "startDate": "2027-07-10",
    "endDate": "2027-07-18",
    "dateStatus": "verified",
    "sourceUrl": "https://www.americascup.com/the-americas-cup",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "maritime",
    "date": "March 17–21, 2027",
    "title": "St. Barths Bucket Regatta 2027",
    "location": "St. Barthélemy",
    "subtitle": "Superyacht Sailing Showcase",
    "description": "The premier superyacht sailing week, paired with Cheval Blanc St-Barth Isle de France, private movement, and island hospitality.",
    "startDate": "2027-03-17",
    "endDate": "2027-03-21",
    "dateStatus": "verified",
    "sourceUrl": "https://bucketregatta.com/race/notice-of-race/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "maritime",
    "date": "July 31–August 6, 2027",
    "title": "Cowes Week 2027",
    "location": "Isle of Wight, United Kingdom",
    "subtitle": "British Sailing Heritage",
    "description": "A renowned sailing regatta with race viewing, villa hospitality, waterfront dining and a London or Scottish extension.",
    "startDate": "2027-07-31",
    "endDate": "2027-08-06",
    "dateStatus": "verified",
    "sourceUrl": "https://www.cowesweek.co.uk/web/code/php/main_c.php?map=cw-res&override=&page=news&section=regatta&style=std&ui=cw-res",
    "verifiedOn": "2026-12-21"
  },

  {  
    category: 'culinary',  
    date: 'December 2–6, 2026',  
    title: 'Art Basel Miami Beach',  
    location:  
      'Miami Beach Convention Center, Miami Beach, Florida',  
    subtitle: 'Collectors, Art & South Florida Culture',  
    description:  
      'VIP preview days on December 2–3 followed by public dates from December 4–6. A South Florida collector itinerary with private gallery access, discreet transfers, and a considered Miami Beach or Design District corridor.',  
    startDate: '2026-12-02',
    endDate: '2026-12-06',
    dateStatus: 'reference',
  },
  {
    "category": "culinary",
    "date": "January 28–30, 2027 (preview days January 26–27)",
    "title": "Art Basel Qatar 2027",
    "location": "Doha Design District / M7, Doha, Qatar",
    "subtitle": "Gulf Art & Design",
    "description": "The second edition of Art Basel Qatar, shaped around the theme “between.” A Gulf art-and-design corridor with private movement, executive hospitality, and a considered Doha base.",
    "startDate": "2027-01-26",
    "endDate": "2027-01-30",
    "dateStatus": "verified",
    "sourceUrl": "https://www.artbasel.com/qatar/concept?lang=en",
    "verifiedOn": "2026-12-21"
  },

  {  
    category: 'culinary',  
    date: 'October 21–25, 2026',  
    title: 'Bahamas Culinary & Arts Festival at Baha Mar',  
    location: 'Nassau, Bahamas',  
    subtitle: 'Caribbean Culinary & Cultural Escape',  
    description:  
      'Festival access, art-led programming, private dining, island transfers, and an optional Harbour Island finish.',  
    startDate: '2026-10-21',
    endDate: '2026-10-25',
    dateStatus: 'reference',
  },
  {
    "category": "culinary",
    "date": "March 13–18, 2027",
    "title": "TEFAF Maastricht",
    "location": "MECC Maastricht, Netherlands",
    "subtitle": "Art Collectors & Design Patrons",
    "description": "A collector-focused journey with gallery and museum access, discreet transfers, private dining, and a Dutch-Belgian design route.",
    "startDate": "2027-03-13",
    "endDate": "2027-03-18",
    "dateStatus": "verified",
    "sourceUrl": "https://www.tefaf.com/fairs/tefaf-maastricht/visit",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "culinary",
    "date": "May 8–November 21, 2027",
    "title": "Venice Architecture Biennale",
    "location": "Venice, Italy",
    "subtitle": "Architecture, Design & Italian Craft",
    "description": "A six-month global design and architectural exhibition. Sanctuary pairing: Aman Venice or The Gritti Palace.",
    "startDate": "2027-05-08",
    "endDate": "2027-11-21",
    "dateStatus": "verified",
    "sourceUrl": "https://www.labiennale.org/en/architecture/2027",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "culinary",
    "date": "May 14–18, 2027",
    "title": "TEFAF New York 2027",
    "location": "Park Avenue Armory, New York",
    "subtitle": "Fine Art & Antiques Fair",
    "description": "A collector-focused New York itinerary with gallery visits, discreet transfers and a stay at The Whitby Hotel or another refined Manhattan address.",
    "startDate": "2027-05-14",
    "endDate": "2027-05-18",
    "dateStatus": "verified",
    "sourceUrl": "https://www.tefaf.com/",
    "verifiedOn": "2026-12-21"
  },

  {  
    category: 'culinary',  
    date: 'October 23–25, 2026',  
    title: 'Art Basel Paris 2026',  
    location: 'Grand Palais, Paris, France',  
    subtitle: 'European Contemporary Art',  
    description:  
      'The premier European contemporary art gathering, paired with Hôtel de Crillon, private gallery access, and a considered Paris cultural route.',  
    startDate: '2026-10-23',
    endDate: '2026-10-25',
    dateStatus: 'reference',
  },
  {
    "category": "music",
    "date": "May 8–29, 2027 (select performances)",
    "title": "Celine, Paris, & the Art of the Encore",
    "location": "Plenitude Arena (Paris La Défense), Nanterre, France",
    "subtitle": "Céline Dion Residency",
    "description": "A three-night itinerary around Céline Dion’s residency, paired with The Peninsula Paris, La Réserve Paris, or Madame Rêve. Private arrival, private car to the show, and a recovery day complete the file.",
    "startDate": "2027-05-08",
    "endDate": "2027-05-29",
    "dateStatus": "verified",
    "sourceUrl": "https://www.celinedion.com/news/due-to-overwhelming-demand-celine-dion-announces-additional-dates-at-paris-la-defense-arena-in-may-2027",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "music",
    "date": "2027 — select tour dates; see official schedule",
    "title": "Harry Styles — Together, Together 2027",
    "location": "International stadium markets including Atlanta, Georgia",
    "subtitle": "Styles & Suites",
    "description": "A curated concert itinerary with premium hotel pairings, stadium hospitality options and private transfers subject to availability. Atlanta performances are May 21–22, 2027.",
    "dateStatus": "reference",
    "sourceUrl": "https://www.ticketmaster.com/harry-styles-tickets/artist/2366444"
  },

  {
    "category": "music",
    "date": "May 13–16 & October 21–24, 2027",
    "title": "Cancun Jazz Festival",
    "location": "Dreams Jade Resort & Spa, Puerto Morelos, Mexico",
    "subtitle": "Destination Smooth-Jazz Festival",
    "description": "Two 2027 festival editions at Dreams Jade, with live smooth jazz, resort stays and dining. Spring artists include Damien Escobar, Norman Brown and Kirk Whalum; fall lineup to be announced.",
    "startDate": "2027-05-13",
    "endDate": "2027-10-24",
    "dateStatus": "verified",
    "sourceUrl": "https://cancunjazz.com/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "music",
    "date": "2027 — dates and venue to be announced",
    "title": "Afro Plus Fest",
    "location": "Washington, D.C. area",
    "subtitle": "African Diaspora Cultural Festival",
    "description": "Celebrating African music, fashion, cuisine, and global diaspora community programming.",
    "dateStatus": "reference",
    "sourceUrl": "https://linktr.ee/afroplusfest"
  },

  {  
    category: 'music',  
    date: 'June 9–11, 2027',  
    title: 'Afro Nation Portugal 2027',  
    location: 'Praia da Rocha, Portimão, Portugal',  
    subtitle: "Afrobeats' Global Festival",  
    description:  
      'A premier festival experience uniting Afrobeats artists across exclusive beach destinations.',  
    startDate: '2027-06-09',
    endDate: '2027-06-11',
    dateStatus: 'verified',
    sourceUrl: 'https://www.afronation.com/faqs',
    verifiedOn: '2026-12-21',
  },
  {
    "category": "music",
    "date": "June 11–13, 2027",
    "title": "Soul Camp 2027",
    "location": "Belden Town Resort, California",
    "subtitle": "Outdoor House Music Festival",
    "description": "A riverside gathering featuring house music, nature, camping and lodge accommodations.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.soulcampout.com/",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-06-11",
    "endDate": "2027-06-13"
  },

  {  
    category: 'music',  
    date: 'October 23, 2026',  
    title: 'Montgomery Comedy Festival',  
    location: 'Montgomery, Alabama',  
    subtitle: 'Sheryl Underwood & Lavell Crawford',  
    description:  
      'An evening of premier stand-up comedy and entertainment.',  
    startDate: '2026-10-23',
    endDate: '2026-10-23',
    dateStatus: 'reference',
  },
  {
    "category": "music",
    "date": "January 15–18, 2027",
    "title": "30A Songwriters Festival",
    "location": "South Walton / Scenic Highway 30A, Florida",
    "subtitle": "Coastal Acoustic Masterclass",
    "description": "Intimate performances across 30A luxury venues.",
    "startDate": "2027-01-15",
    "endDate": "2027-01-18",
    "dateStatus": "verified",
    "sourceUrl": "https://www.30asongwritersfestival.com/about",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "music",
    "date": "April 9–11, 2027",
    "title": "Joe Bonamassa’s Sound Wave Beach Weekend",
    "location": "Miramar Beach, Florida",
    "subtitle": "Emerald Coast Music Retreat",
    "description": "A beachside music weekend pairing live performance, coastal dining, and a slower 30A rhythm.",
    "startDate": "2027-04-09",
    "endDate": "2027-04-11",
    "dateStatus": "verified",
    "sourceUrl": "https://soundwaveweekend.com/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "music",
    "date": "May 14–16, 2027",
    "title": "Legends of Rock Expo",
    "location": "Westgate Las Vegas Resort & Casino, Nevada",
    "subtitle": "Classic Rock Icons",
    "description": "Exclusive memorabilia, performances, and collector exhibitions.",
    "startDate": "2027-05-14",
    "endDate": "2027-05-16",
    "dateStatus": "verified",
    "sourceUrl": "https://legendsofrockexpo.com/",
    "verifiedOn": "2026-12-21"
  },

  {  
    category: 'music',  
    date: 'October 29–November 9, 2026',  
    title: 'Foo Foo Festival',  
    location: 'Pensacola, Florida',  
    subtitle: 'Arts, Music & Gulf Coast Culture',  
    description:  
      'A flexible arts-and-coast itinerary combining festival programming, private transfers, dining, and regional discovery.',  
    startDate: '2026-10-29',
    endDate: '2026-11-09',
    dateStatus: 'reference',
  },
  {  
    category: 'music',  
    date: 'June 23–27, 2027',  
    title: 'Glastonbury Festival 2027',  
    location: 'Somerset, United Kingdom',  
    subtitle: 'Music, Culture & British Summer',  
    description:  
      'A carefully managed festival file pairing luxury glamping, helicopter transfers from London, Ham Yard Hotel, protected movement, and a quiet post-festival reset.',  
    startDate: '2027-06-23',
    endDate: '2027-06-27',
    dateStatus: 'verified',
    sourceUrl: 'https://glastonburyfestivals.co.uk/info/',
    verifiedOn: '2026-12-21',
  },
  {
    "category": "music",
    "date": "April 9–11 & April 16–18, 2027",
    "title": "Coachella Valley Music & Arts Festival 2027",
    "location": "Indio, California",
    "subtitle": "Desert Music & Contemporary Culture",
    "description": "A private desert festival file with estate buyouts, premium access, protected movement, and Two Bunch Palms or Parker Palm Springs as recovery bases.",
    "startDate": "2027-04-09",
    "endDate": "2027-04-18",
    "dateStatus": "verified",
    "sourceUrl": "https://coachella.com/festival-info",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "music",
    "date": "2026–2027 — remaining dates on official tour schedule",
    "title": "BTS World Tour",
    "location": "International stadium markets",
    "subtitle": "Global Stadium Hospitality",
    "description": "The BTS ARIRANG world tour offers stadium-scale concert experiences. Remaining shows include Australia and Asia in 2027; consult the promoter for current cities, dates and availability.",
    "dateStatus": "reference",
    "sourceUrl": "https://www.livenation.com/artist/K8vZ917KpXV/bts-events"
  },

  {
    "category": "music",
    "date": "2027 — select dates through July",
    "title": "Karol G — Viajando Por El Mundo",
    "location": "Global stadium markets, including London in 2027",
    "subtitle": "Global Latin Pop Tour",
    "description": "A stadium-scale world tour including London on July 6, 2027. Premium hospitality and hotel pairings are subject to venue availability.",
    "endDate": "2027-07-31",
    "dateStatus": "reference",
    "sourceUrl": "https://shopkarolg.com/pages/tour%20"
  },

  {  
    category: 'music',  
    date: 'December 1–15, 2026',  
    title: 'FORMIDABLE! AZNAVOUR',  
    location: '12 North American cities',  
    subtitle: '100th Anniversary Tribute',  
    description:  
      "Starring Jules Grison in a 90-minute journey through Charles Aznavour's legendary songbook.",  
    startDate: '2026-12-01',
    endDate: '2026-12-15',
    dateStatus: 'reference',
  },
  {  
    category: 'music',  
    date: 'June–December 11, 2026',  
    title: 'Chris Brown & Usher',  
    location: 'Atlanta, New Orleans, and Miami',  
    subtitle: 'Stadium & Arena Spectacular',  
    description:  
      'Unmatched choreography and multi-platinum hits.',  
    startDate: '2026-06-01',
    endDate: '2026-12-11',
    dateStatus: 'reference',
  },
  {
    "category": "music",
    "date": "2027 — select dates; see artist tour schedule",
    "title": "Tyla: A*POP World Tour",
    "location": "International markets, including South Africa",
    "subtitle": "Global Pop Phenomenon",
    "description": "The A*POP world tour includes Pretoria performances January 8–9, 2027. Check the artist’s schedule for other markets and updated dates.",
    "dateStatus": "reference",
    "sourceUrl": "https://www.tylaworld.com/tour/"
  },

  {  
    category: 'music',  
    date: 'Oct 24–Dec 19, 2026',  
    title: 'JODECI: Forever My Lady',  
    location:  
      'Pittsburgh, Washington, D.C., New Orleans, and Miami',  
    subtitle: 'Ultimate R&B Slow Jam Tour',  
    description:  
      'VIP access and private box options for legendary R&B.',  
    startDate: '2026-10-24',
    endDate: '2026-12-19',
    dateStatus: 'reference',
  },
  {  
    category: 'music',  
    date: 'Sept–Oct 2026',  
    title: 'Young Thug: New Generation',  
    location: 'Atlanta, Dallas, and European dates',  
    subtitle: 'Hip-Hop Innovator Live',  
    description: 'A high-energy cultural milestone tour.',  
    startDate: '2026-09-01',
    endDate: '2026-10-31',
    dateStatus: 'reference',
  },
  {  
    category: 'music',  
    date: 'Aug–Oct 2026',  
    title: 'CeCe Winans: Come Worship!',  
    location: 'Chicago and European dates',  
    subtitle: 'Gospel Icon Live',  
    description:  
      'An uplifting spiritual evening with supreme vocal majesty.',  
    startDate: '2026-08-01',
    endDate: '2026-10-31',
    dateStatus: 'reference',
  },
  {
    "category": "music",
    "date": "April 1–4, 2027",
    "title": "Dance Theatre of Harlem — New York Season",
    "location": "New York City Center, New York",
    "subtitle": "American Ballet & Cultural Heritage",
    "description": "The acclaimed ballet company returns to New York City Center for its 2027 season; other tour engagements should be checked separately.",
    "dateStatus": "verified",
    "sourceUrl": "https://dancetheatreofharlem.org/citycenter/",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-04-01",
    "endDate": "2027-04-04"
  },

  {
    "category": "music",
    "date": "January 8–March 27, 2027 (select performances)",
    "title": "Eagles — Live in Concert at Sphere",
    "location": "Sphere, Las Vegas",
    "subtitle": "Las Vegas Residency",
    "description": "An immersive Las Vegas residency with curated resort stays and premium seating options subject to venue availability.",
    "startDate": "2027-01-08",
    "endDate": "2027-03-27",
    "dateStatus": "verified",
    "sourceUrl": "https://www.thesphere.com/shows/eagles",
    "verifiedOn": "2026-12-21"
  },

  {  
    category: 'sporting',  
    date: 'November 19–21, 2026',  
    title: 'F1 Las Vegas Grand Prix',  
    location: 'Las Vegas, Nevada',  
    subtitle: 'Formula 1 Race Weekend',  
    description:  
      'Premium hospitality and race-weekend access paired with a Desert Sanctuary corridor through Wynn, Encore, and Fontainebleau.',  
    startDate: '2026-11-19',
    endDate: '2026-11-21',
    dateStatus: 'reference',
  },
  {
    "category": "sporting",
    "date": "February 14, 2027",
    "title": "Super Bowl LXI",
    "location": "SoFi Stadium, Inglewood, California",
    "subtitle": "Valentine's Day Weekend Hospitality",
    "description": "A premium Los Angeles Super Bowl file shaped around hospitality, entertainment, corporate access, private movement, and a refined Valentine’s Day weekend.",
    "startDate": "2027-02-14",
    "endDate": "2027-02-14",
    "dateStatus": "verified",
    "sourceUrl": "https://www.nfl.com/news/super-bowl-lxi-event-info-overview",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "sporting",
    "date": "March 9–14, 2027",
    "title": "The Players Championship",
    "location": "TPC Sawgrass, Ponte Vedra Beach, Florida",
    "subtitle": "Golf’s Fifth Major",
    "description": "Golf's fifth major on the Stadium Course. A home-state Florida play with practice-round access, hospitality curation, and recovery at Ponte Vedra Inn & Club, One Ocean Resort & Spa, or Sawgrass Marriott.",
    "startDate": "2027-03-09",
    "endDate": "2027-03-14",
    "dateStatus": "verified",
    "sourceUrl": "https://www.theplayers.com/news/2026/09/24/tickets-for-the-players-championship-2027-now-available-tpc-sawgrass-pga-tour",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "sporting",
    "date": "July 4–11 & August 26–28, 2027",
    "title": "International Tennis Hall of Fame",
    "location": "Newport, Rhode Island",
    "subtitle": "Grass-Court Tennis & Induction Celebration",
    "description": "Newport hosts the Hall of Fame Open July 4–11 and the Induction Celebration August 26–28, with Ash Barty and Shingo Kunieda among the 2027 inductees. Explore historic mansions and waterfront hospitality. The tournament dates are listed separately on the Hall of Fame’s visitor calendar.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.tennisfame.com/ash-barty-and-shingo-kunieda-to-be-inducted-into-the-international-tennis-hall-of-fame-in-2027",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-07-04",
    "endDate": "2027-08-28"
  },

  {
    "category": "sporting",
    "date": "April 5–11, 2027 (Masters Week; competition April 8–11)",
    "title": "The Masters Tournament 2027",
    "location": "Augusta, Georgia",
    "subtitle": "Augusta National Spring Showcase",
    "description": "A private Augusta experience with estate accommodations, private chef concierge support, tournament hospitality, and seamless local movement.",
    "startDate": "2027-04-05",
    "endDate": "2027-04-11",
    "dateStatus": "verified",
    "sourceUrl": "https://www.visitaugusta.com/the-masters/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "sporting",
    "date": "May 1, 2027",
    "title": "153rd Kentucky Derby",
    "location": "Louisville, Kentucky",
    "subtitle": "Millionaires Row Hospitality",
    "description": "A Derby week experience shaped around hospitality, private country-house buyouts, bourbon, dining, and refined movement.",
    "startDate": "2027-05-01",
    "endDate": "2027-05-01",
    "dateStatus": "verified",
    "sourceUrl": "https://www.kentuckyderby.com/tickets/2027/",
    "verifiedOn": "2026-12-21"
  },

  {  
    category: 'sporting',  
    date: 'July 11–18, 2027',  
    title: 'The 155th Open Championship at St Andrews',  
    location: 'St Andrews, Scotland',  
    subtitle: 'Golf, Heritage & Estate Living',  
    description:  
      'Road Hole hospitality, private dining, chauffeured movement, and Gleneagles or historic St Andrews residences.',  
    startDate: '2027-07-11',
    endDate: '2027-07-18',
    dateStatus: 'verified',
    sourceUrl: 'https://www.theopen.com/st-andrews-2027',
    verifiedOn: '2026-12-21',
  },
  {
    "category": "sporting",
    "date": "September 13–19, 2027",
    "title": "Ryder Cup 2027",
    "location": "Adare Manor, County Limerick, Ireland",
    "subtitle": "Elite Golf Hospitality",
    "description": "A premium golf itinerary anchored by Adare Manor estate hospitality, private transfers, and an Ireland extension.",
    "startDate": "2027-09-13",
    "endDate": "2027-09-19",
    "dateStatus": "verified",
    "sourceUrl": "https://www.rydercup.com/news-media/dates-announced-for-the-2027-ryder-cup?webview=1",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "sporting",
    "date": "July 2–4, 2027",
    "title": "Formula 1 British Grand Prix",
    "location": "Silverstone, United Kingdom",
    "subtitle": "Motorsport & British Hospitality",
    "description": "A British motorsport circuit combining London, Silverstone hospitality, private transfers, and a countryside reset.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.formula1.com/en/racing/2027/great-britain",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-07-02",
    "endDate": "2027-07-04"
  },

  {
    "category": "sporting",
    "date": "March 19–21, 2027",
    "title": "Saudi Arabian Grand Prix",
    "location": "Jeddah, Saudi Arabia",
    "subtitle": "Red Sea Motorsport Weekend",
    "description": "Race hospitality, private transfers, contemporary dining, heritage programming, and an optional desert extension.",
    "startDate": "2027-03-19",
    "endDate": "2027-03-21",
    "dateStatus": "verified",
    "sourceUrl": "https://www.jeddahcircuit.com/en/news/formula-1-stc-saudi-arabian-grand-prix-confirmed-to-return-in-march-2027",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "sporting",
    "date": "October 1–November 13, 2027",
    "title": "Men’s Rugby World Cup 2027",
    "location": "Australia",
    "subtitle": "Multi-City Sporting Portfolio",
    "description": "A multi-city tournament portfolio pairing match sequencing with private movement, wine-country recovery, and Australian wilderness extensions.",
    "dateStatus": "verified",
    "sourceUrl": "https://experiences.rugbyworldcup.com/rwc2027/faq/when-and-where-will-the-tournament-take-place/",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-10-01",
    "endDate": "2027-11-13"
  },

  {
    "category": "sporting",
    "date": "June 15–19, 2027",
    "title": "Royal Ascot",
    "location": "Berkshire, United Kingdom",
    "subtitle": "British Equestrian Social Calendar",
    "description": "A full Ascot week with private transport, hospitality, wardrobe planning, race-day hosting, and a country-house extension.",
    "startDate": "2027-06-15",
    "endDate": "2027-06-19",
    "dateStatus": "verified",
    "sourceUrl": "https://www.ticketmaster.co.uk/royal-ascot-tickets/artist/5420272?tt_scene=anchor_view",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "sporting",
    "date": "June 28–July 11, 2027",
    "title": "Wimbledon Championships 2027",
    "location": "All England Club, London",
    "subtitle": "London Tennis & Curated Hospitality",
    "description": "A London tennis itinerary with private hospitality curation, The Goring or Ham Yard Hotel, and a tailored city extension.",
    "startDate": "2027-06-28",
    "endDate": "2027-07-11",
    "dateStatus": "verified",
    "sourceUrl": "https://www.wimbledon.com/en_GB/the_championships/dates",
    "verifiedOn": "2026-12-21"
  },

  {  
    category: 'leadership',  
    date: 'October 20, 2026',  
    title: 'CX Circle Stockholm',  
    location: 'Fotografiska Museum, Stockholm',  
    subtitle: 'Nordic Digital Experience Leadership',  
    description:  
      'Nordic digital-experience leadership at Fotografiska, paired with Ett Hem or Grand Hôtel Stockholm.',  
    startDate: '2026-10-20',
    endDate: '2026-10-20',
    dateStatus: 'reference',
  },
  {  
    category: 'leadership',  
    date: 'November 2–5, 2026',  
    title: 'AIBC World Rome',  
    location: 'Fiera Roma, Rome',  
    subtitle: 'AI, Blockchain & Fintech Summit',  
    description:  
      "SiGMA's AI, blockchain, and fintech summit for founders, VCs, and policy leaders. Rome recovery: Hotel de Russie, Rome Cavalieri, or Bulgari Hotel Roma.",  
    startDate: '2026-11-02',
    endDate: '2026-11-05',
    dateStatus: 'reference',
  },
  {  
    category: 'leadership',  
    date: 'November 9–11, 2026',  
    title: 'ProcureCon Marketing',  
    location: 'Phoenix, Arizona',  
    subtitle: 'Marketing Procurement Leadership',  
    description:  
      'Marketing procurement leadership at Wildhorse Pass, paired with Four Seasons Scottsdale, The Phoenician, or Sanctuary Camelback Mountain.',  
    startDate: '2026-11-09',
    endDate: '2026-11-11',
    dateStatus: 'reference',
  },
  {  
    category: 'leadership',  
    date: 'November 9–12, 2026',  
    title: 'Web Summit',  
    location: 'Parque das Nações, Lisbon, Portugal',  
    subtitle: 'Global Technology Summit',  
    description:  
      'The global tech summit with Centre Stage, Policy, Venture, and Energy summits under one roof. Lisbon’s design-led hotels and riverside dining as the base.',  
    startDate: '2026-11-09',
    endDate: '2026-11-12',
    dateStatus: 'reference',
  },
  {  
    category: 'leadership',  
    date: 'November 19, 2026',  
    title: 'CX Circle South Europe',  
    location: 'Le Cavallerizze, Milan',  
    subtitle: 'Southern European Digital Experience',  
    description:  
      'Southern Europe’s digital-experience leaders, paired with Four Seasons Milano or Armani Hotel Milano.',  
    startDate: '2026-11-19',
    endDate: '2026-11-19',
    dateStatus: 'reference',
  },
  {  
    category: 'leadership',  
    date: 'December 16–17, 2026',  
    title: 'America Business Forum Miami',  
    location: 'Kaseya Center, Miami, Florida',  
    subtitle: 'The Biggest Stage on Earth',  
    description:  
      'A gathering of global icons, heads of state, and business leaders. Premium tiers and hospitality structures require confirmation.',  
    startDate: '2026-12-16',
    endDate: '2026-12-17',
    dateStatus: 'reference',
  },
  {
    "category": "leadership",
    "date": "January 18–22, 2027",
    "title": "World Economic Forum — Davos",
    "location": "Davos-Klosters, Switzerland",
    "subtitle": "Global Leadership & Strategic Dialogue",
    "description": "A leadership gathering for invited and accredited participants. Davos stays, private transfers and networking itineraries are subject to access and availability.",
    "startDate": "2027-01-18",
    "endDate": "2027-01-22",
    "dateStatus": "verified",
    "sourceUrl": "https://events.weforum.org/en/events/world-economic-forum-annual-meeting-2027/home",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "leadership",
    "date": "February 21–24, 2027",
    "title": "RILA LINK",
    "location": "Gaylord Palms, Kissimmee, Florida",
    "subtitle": "Retail Supply-Chain Leadership",
    "description": "The retail supply-chain conference for retail operations and supply-chain leadership, paired with Orlando's luxury corridor.",
    "startDate": "2027-02-21",
    "endDate": "2027-02-24",
    "dateStatus": "verified",
    "sourceUrl": "https://www.rila.org/retail-supply-chain-conference/schedule-and-agenda",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "leadership",
    "date": "December 13–15, 2027",
    "title": "AIBC Eurasia",
    "location": "Ras Al Khaimah / Dubai, United Arab Emirates",
    "subtitle": "AI, Blockchain & Fintech",
    "description": "SiGMA's expanded Middle East commitment with a Ras Al Khaimah day. Dubai recovery: Burj Al Arab, Four Seasons Dubai, or Atlantis The Royal.",
    "startDate": "2027-12-13",
    "endDate": "2027-12-15",
    "dateStatus": "verified",
    "sourceUrl": "https://aibc.world/eurasia/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "leadership",
    "date": "May 2–5, 2027",
    "title": "Milken Institute Global Conference 2027",
    "location": "Los Angeles, California",
    "subtitle": "Global Finance, Policy & Leadership",
    "description": "A high-performance leadership file for finance, policy, and business principals, paired with Hotel Bel-Air or The Beverly Hills Hotel.",
    "startDate": "2027-05-02",
    "endDate": "2027-05-05",
    "dateStatus": "verified",
    "sourceUrl": "https://milkeninstitute.org/events",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "leadership",
    "date": "September 20–22, 2027",
    "title": "GSX 2027",
    "location": "Orlando, Florida",
    "subtitle": "Global Security Exchange",
    "description": "The Global Security Exchange for CISOs and enterprise security leadership, paired with Four Seasons Orlando, Ritz-Carlton Grande Lakes, or Waldorf Astoria Orlando.",
    "startDate": "2027-09-20",
    "endDate": "2027-09-22",
    "dateStatus": "verified",
    "sourceUrl": "https://www.gsx.org/exhibit/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "leadership",
    "date": "September 13–15, 2027",
    "title": "Groceryshop 2027",
    "location": "Mandalay Bay, Las Vegas, Nevada",
    "subtitle": "Consumer, Retail & Innovation Summit",
    "description": "A high-performance work file built around a quiet base, meeting-ready movement, hospitality, and protected recovery time.",
    "startDate": "2027-09-13",
    "endDate": "2027-09-15",
    "dateStatus": "verified",
    "sourceUrl": "https://groceryshop.com/home",
    "verifiedOn": "2026-12-21"
  },

  {  
    category: 'hbcus',  
    date: 'October 31–November 28, 2026',  
    title: '2026 HBCU Classics Series',  
    location: 'Three-event national schedule',  
    subtitle: 'Football, Culture & Homecoming Tradition',  
    description:  
      'A curated season connecting storied rivalries, alumni communities, and destination weekends across the United States.',  
    featured: true,  
    schedule: [  
      {  
        date: 'Oct 3, 2026',  
        location: 'Battle of the Real HU — Washington, D.C.',  
      },  
      {  
        date: 'Oct 31, 2026',  
        location: 'Magic City Classic — Birmingham, Alabama',  
      },  
      {  
        date: 'Nov 21, 2026',  
        location: 'Florida Classic — Orlando, Florida',  
      },  
      {  
        date: 'Nov 28, 2026',  
        location:  
          'Bayou Classic — Caesars Superdome, New Orleans, Louisiana',  
      },  
    ],  
    startDate: '2026-10-31',
    endDate: '2026-11-28',
    dateStatus: 'reference',
  },
  {
    "category": "expedition",
    "date": "2026–2027 Antarctic season — departure-specific dates",
    "title": "Antarctic Fly-In Expeditions",
    "location": "Queen Maud Land, Antarctica",
    "subtitle": "Polar Expedition & Finite Travel",
    "description": "Fly-in polar expeditions and Whichaway Camp stays are offered on specific departures; dates, weather and availability require confirmation.",
    "dateStatus": "reference",
    "sourceUrl": "https://white-desert.com/prices"
  },

  {
    "category": "expedition",
    "date": "July 8–19, 2027",
    "title": "Selar Solar-Sailing Svalbard Expedition",
    "location": "Svalbard, Norway",
    "subtitle": "High Arctic Exploration",
    "description": "Small-vessel solar-sailing polar exploration with Amos Nachoum, paired with an Oslo stay.",
    "startDate": "2027-07-08",
    "endDate": "2027-07-19",
    "dateStatus": "verified",
    "sourceUrl": "https://selar.cc/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "expedition",
    "date": "2027 — select expedition departures",
    "title": "Solar-Sailing Arctic Expeditions",
    "location": "Svalbard and Norway",
    "subtitle": "High Arctic Exploration",
    "description": "An Arctic corridor combining Norway, a solar-sailing expedition, Iceland recovery, private guides, and an optional Greenland extension.",
    "dateStatus": "reference",
    "sourceUrl": "https://selar.cc/"
  },

  {
    "category": "expedition",
    "date": "2027 — select expedition departures",
    "title": "HX Expeditions: Greenland & High Arctic",
    "location": "Greenland",
    "subtitle": "Polar Exploration",
    "description": "Explore Greenland’s landscapes, culture and Arctic wildlife on selected HX departures. Specific routes and dates require confirmation.",
    "dateStatus": "reference",
    "sourceUrl": "https://www.travelhx.com/en-us/destinations/greenland-cruises/"
  },

  {
    "category": "wellness",
    "date": "Year-round — retreat dates by request",
    "title": "Chiva-Som Longevity Immersion",
    "location": "Hua Hin, Thailand",
    "subtitle": "Data-Driven Medical Wellness",
    "description": "A restorative longevity program at Chiva-Som combining structured wellness, medical insight, and protected recovery time.",
    "dateStatus": "reference",
    "sourceUrl": "https://www.chivasom.com/en/chiva-som/faqs/"
  },

  {
    "category": "wellness",
    "date": "October 26–November 1, 2026",
    "title": "Kamalaya x Grand Resort Bad Ragaz Pop-Up",
    "location": "Bad Ragaz, Switzerland",
    "subtitle": "Holistic Vitality & Alpine Mineral Wellness",
    "description": "A past wellness retreat in the Swiss Alps. A 2027 repeat edition has not been announced in the organizer’s published program.",
    "dateStatus": "verified",
    "sourceUrl": "https://kamalaya.com/kamalaya-at-bad-ragaz/",
    "verifiedOn": "2026-12-21",
    "startDate": "2026-10-26",
    "endDate": "2026-11-01"
  },

  {  
    category: 'fashion',  
    date: 'November 10–12, 2026',  
    title: 'Adobe MAX',  
    location: 'Miami Beach Convention Center, Florida',  
    subtitle: 'Creative Technology & Design',  
    description:  
      "Adobe's flagship creativity conference, leading into Art Basel Miami Beach season. Miami Beach recovery: Faena, EDITION, or the Design District corridor.",  
    startDate: '2026-11-10',
    endDate: '2026-11-12',
    dateStatus: 'reference',
  },
  {
    "category": "fashion",
    "date": "September 27–October 5, 2027",
    "title": "Paris Fashion Week — Womenswear SS28",
    "location": "Paris, France",
    "subtitle": "Haute Couture & Atelier Access",
    "description": "A Paris fashion-week itinerary with atelier-inspired experiences, shopping appointments and private dining. Show invitations and access are not guaranteed.",
    "startDate": "2027-09-27",
    "endDate": "2027-10-05",
    "dateStatus": "verified",
    "sourceUrl": "https://www.fhcm.paris/en/upcoming-seasons-and-previous-editions",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "fashion",
    "date": "May 3, 2027",
    "title": "The Met Gala 2027",
    "location": "The Metropolitan Museum of Art, New York",
    "subtitle": "Fashion’s Defining Social Evening",
    "description": "A New York fashion and culture itinerary surrounding the invitation-only Met Gala, with private styling, dining and refined accommodations. Gala admission is not included.",
    "startDate": "2027-05-03",
    "endDate": "2027-05-03",
    "dateStatus": "verified",
    "sourceUrl": "https://www.metmuseum.org/press-releases/extraordinary",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "film",
    "date": "January 10, 2027",
    "title": "Golden Globe Awards 2027",
    "location": "The Beverly Hilton, Beverly Hills, California",
    "subtitle": "Hollywood Awards Season",
    "description": "An awards-season itinerary paired with Sunset Tower Hotel or Hotel Bel-Air, private dining, and protected Los Angeles movement.",
    "startDate": "2027-01-10",
    "endDate": "2027-01-10",
    "dateStatus": "verified",
    "sourceUrl": "https://goldenglobes.com/articles/the-84th-annual-golden-globes-timetable-eligibility-rules-and-campaign-guidelines-announced/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "film",
    "date": "January 21–31, 2027",
    "title": "Sundance Film Festival 2027",
    "location": "Boulder, Colorado",
    "subtitle": "Independent Cinema & Creative Leadership",
    "description": "An independent cinema program paired with Mountain West luxury boutique lodges, private movement, and a restorative winter extension.",
    "startDate": "2027-01-21",
    "endDate": "2027-01-31",
    "dateStatus": "verified",
    "sourceUrl": "https://www.sundance.org/blogs/2027-sundance-film-festival-to-take-place-january-21-31-in-boulder-colorado/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "lifestyle",
    "date": "February 23–26, 2027",
    "title": "Forbes Travel Guide Luxury Summit 2027",
    "location": "Monaco",
    "subtitle": "Global Hospitality Leadership",
    "description": "An invitation-only luxury hospitality conference. Participation is subject to the organizer’s approval; Monaco and Riviera accommodations may be arranged separately.",
    "startDate": "2027-02-23",
    "endDate": "2027-02-26",
    "dateStatus": "verified",
    "sourceUrl": "https://summit.forbestravelguide.com/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "lifestyle",
    "date": "December 31, 2026–January 1, 2027",
    "title": "St. Barths New Year's Eve Superyacht Fleet",
    "location": "St. Barthélemy",
    "subtitle": "Caribbean Social Milestone",
    "description": "A festive St. Barthélemy New Year’s Eve itinerary with waterfront dining, yacht culture and fireworks; yacht access and restaurant bookings are subject to availability.",
    "startDate": "2026-12-31",
    "endDate": "2027-01-01",
    "dateStatus": "reference",
    "sourceUrl": "https://www.saintbarth.com/events/2026-12-31/"
  },

  {
    "category": "lifestyle",
    "date": "Nov 11–December 30, 2026",
    "title": "Mannheim Steamroller Christmas",
    "location": "Select U.S. cities",
    "subtitle": "Longest-Running Holiday Tour in History",
    "description": "Holiday concert tour featuring classical-rock arrangements. Consult the official tour schedule for remaining performances.",
    "startDate": "2026-11-11",
    "endDate": "2026-12-30",
    "dateStatus": "reference",
    "sourceUrl": "https://www.mannheimsteamroller.com/christmas-tour-2026/"
  },

  {
    "category": "lifestyle",
    "date": "Nov 7, 2026–Jan 5, 2027",
    "title": "Disney Jollywood Nights",
    "location": "Orlando, Florida",
    "subtitle": "Glitz, Glamour & Holiday Magic",
    "description": "An after-hours holiday celebration with curated entertainment and gourmet dining.",
    "startDate": "2026-11-07",
    "endDate": "2027-01-05",
    "dateStatus": "verified",
    "sourceUrl": "https://disneyworld.disney.go.com/events-tours/hollywood-studios/jollywood-nights/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "lifestyle",
    "date": "Nov 20–Dec 31, 2026",
    "title": "Hardy's Holiday Village",
    "location": "Nemacolin, Pennsylvania",
    "subtitle": "Mid-Atlantic Winter Wonderland",
    "description": "Immersive holiday luxury set within the private Nemacolin estate.",
    "startDate": "2026-11-20",
    "endDate": "2026-12-31",
    "dateStatus": "verified",
    "sourceUrl": "https://www.golaurelhighlands.com/event/hardys-holiday-village/50107/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "lifestyle",
    "date": "2027 — select performances",
    "title": "MARVIN: The Marvin Gaye Musical",
    "location": "Select U.S. theatrical markets",
    "subtitle": "World Premiere Stage Event",
    "description": "Celebrating the life and enduring legacy of an American soul legend.",
    "dateStatus": "reference",
    "sourceUrl": "https://www.ticketmaster.com/marvin---the-marvin-gaye-musical-tickets/artist/4617921?tt_scene=anchor_view"
  },

  {
    "category": "religious",
    "date": "January 2027 — select sailings",
    "title": "Royal Caribbean Yeshiva Week 2027",
    "location": "Selected Royal Caribbean itineraries",
    "subtitle": "Kosher Family Cruising",
    "description": "Dedicated Yeshiva Week sailings and select kosher dining programs. Confirm sailing-specific itinerary, dietary arrangements, dates and availability before booking.",
    "startDate": "2027-01-11",
    "endDate": "2027-01-31",
    "dateStatus": "reference",
    "sourceUrl": "https://loyaltoyoualways.com/news/kosher-dining/"
  },

  {
    "category": "seasonal",
    "date": "Late March–early April 2027 (typical bloom window; forecast pending)",
    "title": "Japan Cherry Blossom Season (Sakura)",
    "location": "Tokyo–Kyoto corridor",
    "subtitle": "Seasonal Cultural Journey",
    "description": "A spring journey through Tokyo and Kyoto built around the typical cherry blossom period. Bloom timing varies by region and weather; the 2027 forecast is not yet confirmed.",
    "startDate": "2027-03-01",
    "endDate": "2027-04-30",
    "dateStatus": "reference"
  },

  {
    "category": "film",
    "date": "May 11–22, 2027",
    "title": "Cannes Film Festival 2027",
    "location": "Cannes, French Riviera, France",
    "subtitle": "Cinema, Culture & Riviera Hospitality",
    "description": "A French Riviera cultural itinerary with Hôtel Martinez, Carlton Cannes, or a private coastal villa, complemented by chauffeured transfers, fine dining, and independently arranged festival experiences.",
    "featured": true,
    "startDate": "2027-05-11",
    "endDate": "2027-05-22",
    "dateStatus": "verified",
    "sourceUrl": "https://www.festival-cannes.com/en/2026/submission-for-films-for-the-2027-official-selection-is-now-open/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "sporting",
    "date": "June 4–6, 2027",
    "title": "Monaco Grand Prix 2027",
    "location": "Monte Carlo, Monaco",
    "subtitle": "Formula 1 & Riviera Society",
    "description": "A Monaco race-week escape with Hôtel de Paris Monte-Carlo or Hôtel Hermitage, Riviera dining, private transfers, and hospitality options evaluated on request.",
    "featured": true,
    "startDate": "2027-06-04",
    "endDate": "2027-06-06",
    "dateStatus": "verified",
    "sourceUrl": "https://www.formula1.com/en/racing/2027/monaco",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "culinary",
    "date": "June 17–20, 2027",
    "title": "Art Basel 2027",
    "location": "Basel, Switzerland",
    "subtitle": "International Art & Collector Culture",
    "description": "A collector-oriented Swiss itinerary anchored by Grand Hotel Les Trois Rois, with gallery visits, museum programming, discreet transfers, and optional Zurich or Lake Lucerne extensions.",
    "featured": true,
    "startDate": "2027-06-17",
    "endDate": "2027-06-20",
    "dateStatus": "verified",
    "sourceUrl": "https://www.artbasel.com/basel/at-the-show",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "culinary",
    "date": "June 18–20, 2027",
    "title": "Aspen Food & Wine Classic 2027",
    "location": "Aspen, Colorado",
    "subtitle": "Mountain Gastronomy & Culinary Culture",
    "description": "A mountain culinary escape with The Little Nell or Hotel Jerome, chef-led dining, and a restorative Rocky Mountain extension.",
    "startDate": "2027-06-18",
    "endDate": "2027-06-20",
    "dateStatus": "verified",
    "sourceUrl": "https://aspenchamber.org/events/acra-signature-events/food-wine-classic/volunteer/",
    "verifiedOn": "2026-12-21"
  },

  {
    "category": "culinary",
    "date": "April 5–11, 2027 (public days April 9–11)",
    "title": "Watches and Wonders Geneva 2027",
    "location": "Geneva, Switzerland",
    "subtitle": "Haute Horlogerie & Collectors",
    "description": "An elegant Geneva itinerary for watch enthusiasts, pairing landmark Swiss hospitality with authorized exhibition access, private transfers, and lakeside dining.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.watchesandwonders.com/en/media-center/mc---geneva-2027/wwg2027---press-kits/2026-06-23---press-kit",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-04-05",
    "endDate": "2027-04-11"
  },

  {
    "category": "fashion",
    "date": "January 25–28 & July 5–8, 2027",
    "title": "Paris Haute Couture Week 2027",
    "location": "Paris, France",
    "subtitle": "Fashion Heritage & Parisian Luxury",
    "description": "An atelier-inspired Paris escape with Hôtel Plaza Athénée or Le Bristol, private shopping appointments, galleries, and exceptional dining. Show access is not included or guaranteed.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.fhcm.paris/en/upcoming-seasons-and-previous-editions",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-01-25",
    "endDate": "2027-07-08"
  },

  {
    "category": "film",
    "date": "September 1–11, 2027",
    "title": "Venice International Film Festival 2027",
    "location": "Venice Lido, Italy",
    "subtitle": "International Cinema & Venetian Elegance",
    "description": "A cinematic Venice itinerary with The Gritti Palace or Aman Venice, private water transfers, lagoon excursions, and film programming subject to official access arrangements.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.labiennale.org/en/news/save-dates-2027",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-09-01",
    "endDate": "2027-09-11"
  },

  {
    "category": "culinary",
    "date": "October 13–17, 2027",
    "title": "Frieze London 2027",
    "location": "London, England",
    "subtitle": "Contemporary Art & Collector Week",
    "description": "An art-focused London stay with Claridge’s or The Connaught, private gallery appointments, museum visits, and a curated dining program.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.frieze.com/article/gallery-applications-open-frieze-london-masters-sculpture-no9-cork-street-2027",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-10-13",
    "endDate": "2027-10-17"
  },

  {
    "category": "automotive",
    "date": "August 6–15, 2027 (individual events subject to confirmation)",
    "title": "Monterey Car Week 2027",
    "location": "Monterey Peninsula, California",
    "subtitle": "Collector Motoring & Coastal Luxury",
    "description": "A collector-focused California escape surrounding the peninsula’s celebrated motoring calendar, with private drivers, coastal dining, and optional Big Sur stays.",
    "startDate": "2027-08-06",
    "endDate": "2027-08-15",
    "dateStatus": "reference",
    "sourceUrl": "https://whatsupmonterey.com/events/monterey-car-week"
  },

  {
    "category": "maritime",
    "date": "September 25–October 3, 2027",
    "title": "Les Voiles de Saint-Tropez 2027",
    "location": "Saint-Tropez, France",
    "subtitle": "Mediterranean Sailing & Riviera Living",
    "description": "A Riviera sailing itinerary with Cheval Blanc St-Tropez or a private villa, harbor dining, chauffeured transfers, and charter possibilities subject to availability.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.lesvoilesdesaint-tropez.fr/en",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-09-25",
    "endDate": "2027-10-03"
  },

  {
    "category": "sporting",
    "date": "August 22–September 12, 2027 (main draw August 29–September 12)",
    "title": "US Open Tennis Championships 2027",
    "location": "Queens, New York City",
    "subtitle": "Grand Slam Tennis & Manhattan Luxury",
    "description": "A New York tennis getaway with The Mark or Baccarat Hotel, private transportation, destination dining, and hospitality sourced through appropriate channels.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.usopen.org/amp/en_US/news/articles/2026-12-10/2027_us_open_tournament_dates_main_draw_fan_week_and_more.html",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-08-22",
    "endDate": "2027-09-12"
  },

  {
    "category": "sporting",
    "date": "October 8–10, 2027",
    "title": "Singapore Grand Prix 2027",
    "location": "Marina Bay, Singapore",
    "subtitle": "Night Racing & Asian City Luxury",
    "description": "A Singapore race-week itinerary featuring Raffles Singapore or Marina Bay luxury hotels, chef-driven dining, and private city experiences.",
    "dateStatus": "verified",
    "sourceUrl": "https://ticketing.formula1.com/singapore/",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-10-08",
    "endDate": "2027-10-10"
  },

  {
    "category": "music",
    "date": "July 1–4, 2027",
    "title": "ESSENCE Festival of Culture 2027",
    "location": "Atlanta, Georgia",
    "subtitle": "Music, Culture & Elevated Group Travel",
    "description": "A curated Atlanta group itinerary celebrating Black culture, music, entrepreneurship and connection, with refined accommodations, local dining and coordinated transfers. Festival venues, talent and programming are pending official announcements.",
    "dateStatus": "verified",
    "startDate": "2027-07-01",
    "endDate": "2027-07-04",
    "verifiedOn": "2026-12-21",
    "sourceUrl": "https://www.essence.com/essencefestival2027/"
  },

  {
    "category": "film",
    "date": "May 20–23, 2027",
    "title": "American Black Film Festival 2027",
    "location": "Los Angeles, California",
    "subtitle": "Black Cinema & Creative Community",
    "description": "A film-and-culture journey around the festival’s Los Angeles debut, paired with luxury lodging, dining and personalized city experiences. Event access is subject to availability.",
    "dateStatus": "verified",
    "sourceUrl": "https://www.abff.com/the-abff-sets-los-angeles-for-31st-edition/",
    "verifiedOn": "2026-12-21",
    "startDate": "2027-05-20",
    "endDate": "2027-05-23"
  },

  {
    category: "maritime",
    date: "May 1–2, 2027",
    title: "Bermuda Sail Grand Prix",
    location: "Great Sound / Morgan’s Point, Bermuda",
    subtitle: "Sailing & island hospitality",
    description: "A sophisticated island weekend with waterfront hospitality, thoughtful accommodation and private transfers; race access subject to availability.",
    startDate: "2027-05-01",
    endDate: "2027-05-02",
    dateStatus: "verified",
    sourceUrl: "https://sailgp.com/races/2027/bermuda-sail-grand-prix/overview/",
    verifiedOn: "2026-12-21",
  },
  {
    category: "seasonal",
    date: "May 28–30, 2027",
    title: "Atlanta Caribbean Carnival",
    location: "Atlanta, Georgia",
    subtitle: "Caribbean heritage & celebration",
    description: "A weekend of Caribbean heritage, music and parade culture, paired with an elevated Atlanta stay; event admissions arranged separately.",
    startDate: "2027-05-28",
    endDate: "2027-05-30",
    dateStatus: "verified",
    sourceUrl: "https://atlantacarnival.org/",
    verifiedOn: "2026-12-21",
  },
  {
    category: "seasonal",
    date: "February 8–9, 2027",
    title: "Trinidad Carnival",
    location: "Port of Spain, Trinidad and Tobago",
    subtitle: "Carnival Monday & Tuesday",
    description: "A culturally rooted journey with thoughtfully placed accommodation, island dining and optional mas and fête experiences through authorized providers.",
    startDate: "2027-02-08",
    endDate: "2027-02-09",
    dateStatus: "verified",
    sourceUrl: "https://visittrinidad.tt/things-to-do/trinidad-carnival/",
    verifiedOn: "2026-12-21",
  },
  {
    category: "seasonal",
    date: "December 5, 2026–January 2, 2027",
    title: "St. Croix Crucian Christmas Festival",
    location: "St. Croix, U.S. Virgin Islands",
    subtitle: "Crucian heritage & holiday traditions",
    description: "Discover island heritage and music; the main Festival Village opens December 26. Accommodation and travel availability must be reconfirmed.",
    startDate: "2026-12-05",
    endDate: "2027-01-02",
    dateStatus: "verified",
    sourceUrl: "https://www.visitusvi.com/events/crucian-christmas-festival/",
    verifiedOn: "2026-12-21",
  },
  {
    category: "seasonal",
    date: "June 27–July 4, 2027",
    title: "St. John Celebration",
    location: "St. John, U.S. Virgin Islands",
    subtitle: "Island heritage & celebration",
    description: "A celebration of freedom, community and culture alongside a relaxed island retreat; individual program details are subject to confirmation.",
    startDate: "2027-06-27",
    endDate: "2027-07-04",
    dateStatus: "verified",
    sourceUrl: "https://www.visitusvi.com/events/st-john-celebration/",
    verifiedOn: "2026-12-21",
  },
  {
    category: "seasonal",
    date: "February 9, 2027",
    title: "New Orleans Mardi Gras",
    location: "New Orleans, Louisiana",
    subtitle: "Fat Tuesday & Carnival culture",
    description: "A New Orleans stay centered on culinary heritage, parade traditions and carefully coordinated accommodation. Specific parade schedules and access require confirmation.",
    startDate: "2027-02-09",
    endDate: "2027-02-09",
    dateStatus: "verified",
    sourceUrl: "https://www.neworleans.com/events/holidays-seasonal/mardi-gras/future-mardi-gras-dates/",
    verifiedOn: "2026-12-21",
  },
  {
    "category": "seasonal",
    "date": "February 8–9, 2027 (core Carnival holidays)",
    "title": "Rio Carnival",
    "location": "Rio de Janeiro, Brazil",
    "subtitle": "Core Carnival holidays",
    "description": "A Rio stay centered on Carnival culture, samba and coastal hospitality. Parade and street-party dates vary; confirm the specific 2027 schedule before booking.",
    "startDate": "2027-02-08",
    "endDate": "2027-02-09",
    "dateStatus": "verified",
    "sourceUrl": "https://www.riotur.rio/noticias/confira-os-feriados-2027",
    "verifiedOn": "2026-12-21"
  },

  {
    category: "lifestyle",
    date: "November 4, 2026–January 4, 2027",
    title: "Christmas Spectacular Starring the Radio City Rockettes",
    location: "Radio City Music Hall, New York City",
    subtitle: "Festive theatre & city traditions",
    description: "A New York festive escape pairing the show with refined hotels and seasonal dining. Performance tickets and availability are confirmed individually.",
    startDate: "2026-11-04",
    endDate: "2027-01-04",
    dateStatus: "verified",
    sourceUrl: "https://www.rockettes.com/blog/the-christmas-spectacular-just-got-even-more-spectacular/",
    verifiedOn: "2026-12-21",
  },
  {
    category: "music",
    date: "April 2–4, 2027",
    title: "Tortuga Music Festival",
    location: "Fort Lauderdale, Florida",
    subtitle: "Oceanfront music & culture",
    description: "A beachfront retreat with festival access sourced through authorized channels, coastal dining and convenient transportation.",
    startDate: "2027-04-02",
    endDate: "2027-04-04",
    dateStatus: "verified",
    sourceUrl: "https://tortugamusicfestival.com/info/",
    verifiedOn: "2026-12-21",
  },
  {
    category: "music",
    date: "April 22–25 & April 29–May 2, 2027",
    title: "New Orleans Jazz & Heritage Festival",
    location: "Fair Grounds Race Course, New Orleans, Louisiana",
    subtitle: "Music, food & cultural heritage",
    description: "A curated New Orleans experience with music, regional cuisine and comfortable accommodations; festival gates and hospitality options are subject to availability.",
    startDate: "2027-04-22",
    endDate: "2027-05-02",
    dateStatus: "verified",
    sourceUrl: "https://www.nojazzfest.com/faq/",
    verifiedOn: "2026-12-21",
  },
];
