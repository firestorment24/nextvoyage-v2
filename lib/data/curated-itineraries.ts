import { collectionEditorials } from '@/lib/data/collection-editorials';

export const celebrationJourneys = [
  {
    number: '01',
    title: 'Fifty & Unapologetic',
    location: 'Mendoza, Argentina',
    description:
      'Vineyard estates, Andean landscapes, private tastings, spa time, and a chef-led birthday dinner.',
    image: 'https://cdn.marblism.com/8f0Q4_uKAAF.webp',
    alt: 'Women sharing an evening celebration at a candlelit vineyard table in Mendoza',
  },
  {
    number: '02',
    title: 'The Next Chapter',
    location: 'Madeira, Portugal',
    description:
      'Ocean views, gardens, restorative wellness, private island experiences, and long-table dining.',
    image:
      'https://images.unsplash.com/photo-1683554824285-fd10843e764b?auto=format&fit=crop&w=1600&q=85',
    alt: 'Madeira coastline with green cliffs and Atlantic ocean',
  },
  {
    number: '03',
    title: 'Sisterhood, Reimagined',
    location: 'Puglia & Matera, Italy',
    description:
      'Masserias, private cooking, regional artisans, photography, and intimate cultural experiences.',
    image: 'https://cdn.marblism.com/Ce0xq7Grwxi.webp',
    alt: 'Women sharing wine on a sunlit terrace in Puglia',
  },
  {
    number: '04',
    title: 'Legacy in the Sacred Valley',
    location: 'Peru',
    description:
      'A mother-daughter or multigenerational journey shaped around heritage, ritual, textiles, and meaningful time together.',
    image: 'https://cdn.marblism.com/usud5-W9P1o.webp',
    alt: 'Mother and daughter sharing a quiet moment in a luxury villa',
  },
  {
    number: '05',
    title: 'Sisterhood and Legacy',
    location: 'Accra & Cape Coast, Ghana',
    description:
      'History, culture, music, design, and connection across Ghana’s Atlantic coast.',
    image: 'https://cdn.marblism.com/uDxOTr-smRl.webp',
    alt: 'Women gathering in a warm heritage courtyard in Ghana',
  },
  {
    number: '06',
    title: 'The Executive Reset',
    location: 'SHA Wellness Mexico',
    description:
      'A restorative retreat focused on longevity, sleep, movement, wellness, and private strategic space.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85',
    alt: 'Quiet wellness interior with natural light',
  },
  {
    number: '07',
    title: 'The Adriatic Circle',
    location: 'Montenegro, Croatia & Slovenia',
    description:
      'Private villas or small-yacht travel, coastal dining, design, and discreet service.',
    image:
      'https://images.unsplash.com/photo-1755507093082-b38c11286f38?auto=format&fit=crop&w=1600&q=85',
    alt: 'Yachts anchored in the Bay of Kotor, Montenegro',
  },
  {
    number: '08',
    title: 'A Sixtieth Worth Crossing an Ocean For',
    location: 'Sri Lanka',
    description:
      'Tea country, wildlife, heritage hotels, a private celebration dinner, and restorative stays.',
    image:
      'https://images.unsplash.com/photo-1559038297-5b37efcd59d4?auto=format&fit=crop&w=1600&q=85',
    alt: 'Woman walking a path through a tea plantation in Nuwara Eliya, Sri Lanka',
  },
  {
    number: '09',
    title: 'The Celebration Voyage',
    location: 'Explora Journeys',
    description:
      'A milestone sailing for approximately 8–30 women, with private dining, wellness, curated shore experiences, and one signature celebration evening.',
    image: 'https://cdn.marblism.com/5OEF5lrLWhG.webp',
    alt: 'Explora Journeys ships sailing together at sunset',
  },
  {
    number: '10',
    title: 'The Desert Chapter',
    location: 'Abu Dhabi & the UAE',
    description:
      'Art, architecture, private desert dining, spa rituals, and a distinctive setting for a new chapter or executive retreat.',
    image:
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=85',
    alt: 'Desert landscape beneath a warm evening sky',
  },
];

export const eventJourneys = [
  {
    "title": "A weekend in the key of jazz",
    "location": "New Orleans, Louisiana",
    "body": "Music history, neighborhood culture and a signature live performance, with time for exceptional dining.",
    "image": "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1600&q=85",
    "alt": "Audience at a live music performance"
  },
  {
    "title": "The sporting weekend",
    "location": "A host city matched to your event",
    "body": "A considered city break around a major sporting occasion, with lodging, hospitality and movement coordinated.",
    "image": "",
    "alt": ""
  },
  {
    "title": "Art, design and after hours",
    "location": "Miami, Florida",
    "body": "A gallery-led cultural escape anchored by a confirmed exhibition or design event.",
    "image": "",
    "alt": ""
  }
];

type Day = [days: string, title: string, detail: string];
type Plan = [collection: string, title: string, duration: string, route: string, stay: string, days: Day[]];
const plans: Plan[] = [
  [
    "romance",
    "Coast & culture",
    "8 days / 7 nights",
    "Rome → Amalfi Coast → Naples",
    "Boutique city hotel and a coastal retreat",
    [
      [
        "Day 1",
        "Rome, at your own pace",
        "Arrive, settle into a boutique hotel and share an aperitivo in a quiet neighborhood."
      ],
      [
        "Day 2",
        "The art of Rome",
        "Explore historic streets with a private guide, then take a long lunch and leave the evening open."
      ],
      [
        "Day 3",
        "To the coast",
        "Transfer toward the Amalfi Coast, stopping for lunch and a scenic viewpoint."
      ],
      [
        "Day 4",
        "Along the water",
        "Consider a weather-dependent private boat outing and lunch in a coastal village."
      ],
      [
        "Day 5",
        "Made by hand",
        "Join a local cooking class and explore gardens or artisan shops."
      ],
      [
        "Day 6",
        "A day for two",
        "Choose a spa ritual, a walk or a completely unscheduled day."
      ],
      [
        "Day 7",
        "A final celebration",
        "Arrange a sunset dinner and optional portrait session."
      ],
      [
        "Day 8",
        "Arrivederci",
        "Transfer to Naples for departure."
      ]
    ]
  ],
  [
    "romance",
    "Beach meets jungle",
    "8 days / 7 nights",
    "La Fortuna → Guanacaste",
    "Rainforest lodge and intimate Pacific resort",
    [
      [
        "Day 1",
        "Into the rainforest",
        "Arrival transfer to La Fortuna; settle in and enjoy a relaxed dinner."
      ],
      [
        "Day 2",
        "Arenal discovery",
        "Explore forest trails with a naturalist and unwind in thermal waters."
      ],
      [
        "Day 3",
        "Wildlife and cacao",
        "Choose a guided wildlife encounter and a local chocolate experience."
      ],
      [
        "Day 4",
        "From forest to sea",
        "Travel toward Guanacaste, with a scenic lunch stop."
      ],
      [
        "Day 5",
        "The Pacific",
        "Consider snorkeling or a small-boat coastal cruise, conditions permitting."
      ],
      [
        "Day 6",
        "Restoration",
        "Enjoy a couples spa treatment or beach day."
      ],
      [
        "Day 7",
        "A private moment",
        "Plan a special dinner and an optional sunset walk."
      ],
      [
        "Day 8",
        "Homeward",
        "Transfer to the departure airport."
      ]
    ]
  ],
  [
    "romance",
    "An island of your own",
    "6 days / 5 nights",
    "Malé → Maldives island retreat",
    "Private-feeling overwater or beachfront villa",
    [
      [
        "Day 1",
        "Island arrival",
        "Connect from Malé by suitable resort transfer and settle into your villa."
      ],
      [
        "Day 2",
        "Slow beginnings",
        "Enjoy the ocean, a leisurely breakfast and time together."
      ],
      [
        "Day 3",
        "Life beneath the surface",
        "Choose guided snorkeling or a marine excursion suited to your comfort."
      ],
      [
        "Day 4",
        "Unhurried indulgence",
        "Plan a couples spa ritual and a quiet afternoon."
      ],
      [
        "Day 5",
        "Celebration at sunset",
        "Consider a private dinner or sunset cruise, weather permitting."
      ],
      [
        "Day 6",
        "Farewell",
        "Coordinate the resort transfer and onward flight."
      ]
    ]
  ],
  [
    "ocean",
    "The art of river travel",
    "9 days / 8 nights",
    "Budapest → Danube → Passau",
    "River ship with a pre-sailing hotel",
    [
      [
        "Day 1",
        "Budapest arrival",
        "Settle into a centrally located hotel and enjoy a relaxed evening."
      ],
      [
        "Day 2",
        "Embarkation",
        "Explore the city before joining a suitable Danube sailing."
      ],
      [
        "Days 3–4",
        "Danube capitals",
        "Illustrative calls include Bratislava and Vienna, with guided walks, music or coffeehouse time."
      ],
      [
        "Days 5–6",
        "Vineyards and abbeys",
        "Consider Wachau Valley scenery, local wines and historic towns according to the ship's route."
      ],
      [
        "Days 7–8",
        "The upper Danube",
        "Explore riverside towns and enjoy the last evenings onboard."
      ],
      [
        "Day 9",
        "Disembarkation",
        "Arrange departure or a Munich extension. Port order and sailing dates are illustrative."
      ]
    ]
  ],
  [
    "ocean",
    "Mediterranean by water",
    "9 days / 8 nights",
    "Athens → Aegean → Athens",
    "Refined ocean vessel and Athens hotel",
    [
      [
        "Day 1",
        "Athens arrival",
        "Settle into a hotel before a relaxed dinner."
      ],
      [
        "Day 2",
        "Ancient city and embarkation",
        "Explore Athens with time for the port transfer."
      ],
      [
        "Days 3–4",
        "Island discoveries",
        "Illustrative Greek island calls allow coastal villages, markets and quiet beaches."
      ],
      [
        "Days 5–6",
        "Aegean culture",
        "Choose smaller shore experiences, historic sites or local cuisine."
      ],
      [
        "Days 7–8",
        "Time aboard and ashore",
        "Enjoy the ship's dining and amenities, with optional excursions on the published route."
      ],
      [
        "Day 9",
        "Return to Athens",
        "Disembark and continue to the airport or a land extension."
      ]
    ]
  ],
  [
    "ocean",
    "The world at its wildest",
    "9 days / 8 nights",
    "Juneau → Southeast Alaska waterways → Juneau",
    "Small expedition vessel plus pre-sailing lodging",
    [
      [
        "Day 1",
        "Juneau arrival",
        "Settle in and allow time for baggage and weather contingencies."
      ],
      [
        "Day 2",
        "Embark and orient",
        "Meet the crew and learn about wildlife etiquette and activity requirements."
      ],
      [
        "Days 3–4",
        "Glacial landscapes",
        "Explore sheltered waters and, where available, guided shoreline expeditions."
      ],
      [
        "Days 5–6",
        "Wildlife and forest",
        "Look for marine wildlife from the ship and consider ranger- or naturalist-led activities."
      ],
      [
        "Days 7–8",
        "Remote waterways",
        "Follow the captain’s conditions-dependent route; enjoy expert talks and quiet deck time."
      ],
      [
        "Day 9",
        "Back to Juneau",
        "Disembark and transfer or add a land extension."
      ]
    ]
  ],
  [
    "heritage",
    "A return to roots",
    "9 days / 8 nights",
    "Accra → Cape Coast → Kumasi → Accra",
    "Thoughtfully located locally rooted hotels",
    [
      [
        "Day 1",
        "Accra arrival",
        "Meet your guide and settle into your hotel."
      ],
      [
        "Day 2",
        "Living culture",
        "Explore Accra’s neighborhoods, art spaces and markets with local context."
      ],
      [
        "Day 3",
        "Personal history",
        "Allow time for an archive, family meeting or cultural specialist, if arranged and permitted."
      ],
      [
        "Days 4–5",
        "Cape Coast and Elmina",
        "Visit heritage sites with sensitive historical interpretation and time for reflection."
      ],
      [
        "Days 6–7",
        "Kumasi",
        "Explore Ashanti history and textile traditions through locally led experiences."
      ],
      [
        "Day 8",
        "Return to Accra",
        "Reflect over a final meal and leave time for personal interests."
      ],
      [
        "Day 9",
        "Departure",
        "Transfer to the airport."
      ]
    ]
  ],
  [
    "heritage",
    "Between tradition and modern life",
    "10 days / 9 nights",
    "Seoul → Gyeongju → Busan",
    "City boutique hotels and heritage-style lodging where suitable",
    [
      [
        "Day 1",
        "Seoul arrival",
        "Settle in and recover from travel."
      ],
      [
        "Days 2–3",
        "Seoul through local eyes",
        "Visit historic neighborhoods, palaces, markets and a craft or cooking experience."
      ],
      [
        "Day 4",
        "Personal connections",
        "Reserve flexible time for meaningful visits, where appropriate and consented."
      ],
      [
        "Days 5–6",
        "Gyeongju",
        "Explore historical landscapes, heritage temples and regional cuisine at a measured pace."
      ],
      [
        "Day 7",
        "To Busan",
        "Transfer and explore the waterfront."
      ],
      [
        "Days 8–9",
        "Coastal culture",
        "Visit markets, art neighborhoods and a coastal temple, with free time."
      ],
      [
        "Day 10",
        "Departure",
        "Arrange onward transport."
      ]
    ]
  ],
  [
    "heritage",
    "In the footsteps of history",
    "9 days / 8 nights",
    "Lima → Sacred Valley → Machu Picchu → Cusco",
    "Locally rooted hotels and a Sacred Valley lodge",
    [
      [
        "Day 1",
        "Lima arrival",
        "Settle in and enjoy a gentle introduction to the city."
      ],
      [
        "Day 2",
        "Coastal heritage",
        "Explore Lima's historic and culinary traditions with a local guide."
      ],
      [
        "Days 3–4",
        "The Sacred Valley",
        "Fly to Cusco and transfer to a lower-altitude valley base; allow acclimatization and explore textiles."
      ],
      [
        "Day 5",
        "Living traditions",
        "Choose a community-led craft or farming experience."
      ],
      [
        "Day 6",
        "Machu Picchu",
        "Travel by reserved rail and visit the archaeological site with a qualified guide, subject to permits."
      ],
      [
        "Days 7–8",
        "Cusco",
        "Explore museums, historic streets and markets, with rest as needed."
      ],
      [
        "Day 9",
        "Departure",
        "Arrange the onward flight and connections."
      ]
    ]
  ],
  [
    "sanctuary",
    "Stillness by the sea",
    "6 days / 5 nights",
    "Providenciales, Turks & Caicos",
    "Ocean-view suite or discreet beachfront retreat",
    [
      [
        "Day 1",
        "Arrival",
        "Private transfer if desired, check-in and a sunset dinner."
      ],
      [
        "Day 2",
        "The art of doing less",
        "Enjoy a relaxed beach morning and a spa appointment."
      ],
      [
        "Day 3",
        "On the water",
        "Choose a gentle boat or snorkeling outing if conditions permit."
      ],
      [
        "Day 4",
        "Island rhythm",
        "Explore local dining and a quiet coastal setting, or stay at the resort."
      ],
      [
        "Day 5",
        "A day entirely yours",
        "Allow a restorative morning, optional massage and a final dinner."
      ],
      [
        "Day 6",
        "Departure",
        "Transfer to the airport with time to spare."
      ]
    ]
  ],
  [
    "sanctuary",
    "A quieter altitude",
    "7 days / 6 nights",
    "Zurich → Pontresina / Engadin → Zurich",
    "Alpine hotel with spa and scenic access",
    [
      [
        "Day 1",
        "Zurich arrival",
        "Rest at a well-located hotel."
      ],
      [
        "Day 2",
        "Into the Engadin",
        "Travel by scenic rail and settle into your mountain sanctuary."
      ],
      [
        "Day 3",
        "An alpine morning",
        "Choose a gentle lakeside or forest walk and spa time."
      ],
      [
        "Day 4",
        "Mountain rail",
        "Ride a scenic section of the Bernina route, subject to schedules and conditions."
      ],
      [
        "Day 5",
        "Unscheduled restoration",
        "Enjoy the hotel, a village visit or a seasonal outdoor activity."
      ],
      [
        "Day 6",
        "Return to Zurich",
        "Scenic transfer and final dinner."
      ],
      [
        "Day 7",
        "Departure",
        "Continue to the airport."
      ]
    ]
  ],
  [
    "sanctuary",
    "A private place to gather",
    "7 days / 6 nights",
    "Florence → Tuscan countryside → Florence",
    "Private staffed or self-catered villa, matched to group",
    [
      [
        "Day 1",
        "Country arrival",
        "Transfer to the villa; arrange groceries or a welcome meal."
      ],
      [
        "Day 2",
        "Your own rhythm",
        "Relax around the estate, with an optional chef-led dinner."
      ],
      [
        "Day 3",
        "Villages and vineyards",
        "Choose a winery visit, artisan stop or village lunch."
      ],
      [
        "Day 4",
        "A table together",
        "Consider a hands-on cooking experience at the villa."
      ],
      [
        "Day 5",
        "Florence or Siena",
        "Opt into a guided day trip, with an alternative rest day."
      ],
      [
        "Day 6",
        "The final evening",
        "Enjoy the villa and an optional private farewell dinner."
      ],
      [
        "Day 7",
        "Departure",
        "Coordinate group transfers."
      ]
    ]
  ],
  [
    "collective",
    "Generations at sea",
    "8 days / 7 nights",
    "South Florida → Caribbean voyage → South Florida",
    "Family-friendly ocean ship with suitable cabin mix",
    [
      [
        "Day 1",
        "Embark together",
        "Coordinated arrivals and a welcome gathering after boarding."
      ],
      [
        "Day 2",
        "A day at sea",
        "Explore age-appropriate activities and flexible family dining."
      ],
      [
        "Days 3–4",
        "Caribbean discoveries",
        "Choose accessible shore options, beach time or guided activities according to the sailing."
      ],
      [
        "Days 5–6",
        "Room for everyone",
        "Balance individual plans with one shared experience or meal."
      ],
      [
        "Day 7",
        "Family celebration",
        "Arrange a group photo or farewell gathering, subject to ship availability."
      ],
      [
        "Day 8",
        "Return to port",
        "Stagger departure transfers around flight schedules."
      ]
    ]
  ],
  [
    "collective",
    "A weekend with purpose",
    "4 days / 3 nights",
    "New Orleans cultural weekend",
    "Well-located boutique group hotel",
    [
      [
        "Day 1",
        "Arrive and connect",
        "Stagger arrivals, then gather for a welcome reception."
      ],
      [
        "Day 2",
        "Culture and community",
        "Explore music, food and neighborhood history with a local guide; allow independent lunch."
      ],
      [
        "Day 3",
        "The signature gathering",
        "Plan a shared meal and music or cultural event, with access subject to confirmation."
      ],
      [
        "Day 4",
        "Farewell",
        "Enjoy optional brunch and coordinated departures."
      ]
    ]
  ],
  [
    "collective",
    "Time away to move forward",
    "4 days / 3 nights",
    "California wine country executive retreat",
    "Quiet estate or boutique retreat with meeting space",
    [
      [
        "Day 1",
        "Settle in",
        "Arrivals, a welcome meal and an informal orientation."
      ],
      [
        "Day 2",
        "Clarity and strategy",
        "Protected meeting blocks, a long lunch and an optional nature walk."
      ],
      [
        "Day 3",
        "Perspective and restoration",
        "Facilitated discussion before a local experience and private group dinner."
      ],
      [
        "Day 4",
        "Close with intention",
        "Short priorities session and staggered departures."
      ]
    ]
  ],
  [
    "celebration",
    "Fifty & Unapologetic",
    "6 days / 5 nights",
    "Mendoza, Argentina",
    "Vineyard estate or refined wine-country hotel",
    [
      [
        "Day 1",
        "Arrive among the vines",
        "Transfer to the estate and gather for a welcome dinner."
      ],
      [
        "Day 2",
        "Wine country",
        "Visit a vineyard with local interpretation, including non-alcoholic options."
      ],
      [
        "Day 3",
        "Andean landscapes",
        "Choose a scenic countryside excursion and leisurely lunch."
      ],
      [
        "Day 4",
        "Rest and reconnect",
        "Spa time, optional portraits and an afternoon together."
      ],
      [
        "Day 5",
        "The birthday table",
        "Arrange a chef-led signature celebration dinner."
      ],
      [
        "Day 6",
        "Departure",
        "Coordinated airport transfers."
      ]
    ]
  ],
  [
    "celebration",
    "The Next Chapter",
    "6 days / 5 nights",
    "Madeira, Portugal",
    "Ocean-view boutique hotel",
    [
      [
        "Day 1",
        "Funchal arrival",
        "Settle into your hotel and share a relaxed welcome meal."
      ],
      [
        "Day 2",
        "Gardens and heritage",
        "Explore botanical gardens and the historic city at an easy pace."
      ],
      [
        "Day 3",
        "Island perspective",
        "Take a scenic coastal drive with meaningful stops."
      ],
      [
        "Day 4",
        "Restorative time",
        "Choose wellness, sea views or independent exploration."
      ],
      [
        "Day 5",
        "The next chapter",
        "Optional gentle walk, followed by a long-table farewell dinner."
      ],
      [
        "Day 6",
        "Departure",
        "Transfer to the airport."
      ]
    ]
  ],
  [
    "celebration",
    "Sisterhood, Reimagined",
    "7 days / 6 nights",
    "Bari → Puglia → Matera → Bari",
    "Masseria and characterful historic hotel",
    [
      [
        "Day 1",
        "Arrival in Puglia",
        "Welcome at the masseria and dinner together."
      ],
      [
        "Day 2",
        "Whitewashed villages",
        "Explore Ostuni or nearby towns and linger over lunch."
      ],
      [
        "Day 3",
        "Made by hand",
        "Join a regional cooking experience and meet local artisans."
      ],
      [
        "Day 4",
        "The Adriatic",
        "Choose a coastal day or poolside restoration."
      ],
      [
        "Day 5",
        "Matera",
        "Transfer and explore the historic sassi with a guide."
      ],
      [
        "Day 6",
        "Sisterhood dinner",
        "Leave time for photographs, local craft and a celebratory meal."
      ],
      [
        "Day 7",
        "Departure",
        "Transfer to Bari."
      ]
    ]
  ],
  [
    "celebration",
    "Legacy in the Sacred Valley",
    "8 days / 7 nights",
    "Lima → Sacred Valley → Machu Picchu → Cusco",
    "Heritage hotels and a valley lodge",
    [
      [
        "Days 1–2",
        "Lima",
        "Arrival, rest and a locally guided introduction to food and history."
      ],
      [
        "Days 3–4",
        "Sacred Valley",
        "Transfer via Cusco, acclimatize and participate in a textile experience."
      ],
      [
        "Day 5",
        "Living heritage",
        "Enjoy a locally led village visit and reflective time together."
      ],
      [
        "Day 6",
        "Machu Picchu",
        "Reserved rail and guided site visit, subject to permits."
      ],
      [
        "Day 7",
        "Cusco",
        "Explore the old city and share a farewell family dinner."
      ],
      [
        "Day 8",
        "Departure",
        "Coordinate flight connections."
      ]
    ]
  ],
  [
    "celebration",
    "Sisterhood and Legacy",
    "8 days / 7 nights",
    "Accra → Cape Coast → Accra",
    "Locally rooted city and coastal accommodation",
    [
      [
        "Day 1",
        "Accra welcome",
        "Settle in and gather for dinner."
      ],
      [
        "Days 2–3",
        "Accra's living culture",
        "Explore art, music, markets and local design with a guide."
      ],
      [
        "Days 4–5",
        "Cape Coast",
        "Visit heritage sites with thoughtful interpretation and time to reflect."
      ],
      [
        "Day 6",
        "Return and reconnect",
        "Explore artisan traditions and enjoy a free afternoon."
      ],
      [
        "Day 7",
        "Legacy gathering",
        "Arrange a shared dinner celebrating the group's journey."
      ],
      [
        "Day 8",
        "Departure",
        "Coordinated airport transfers."
      ]
    ]
  ],
  [
    "celebration",
    "The Executive Reset",
    "5 days / 4 nights",
    "Costa Mujeres, Mexico",
    "SHA Wellness Mexico or a comparable retreat",
    [
      [
        "Day 1",
        "Arrival and reset",
        "Settle in and review individual preferences with resort staff."
      ],
      [
        "Day 2",
        "Protected space",
        "Begin with optional movement and a private strategy session."
      ],
      [
        "Day 3",
        "Restorative rhythm",
        "Choose appropriate resort wellness offerings and quiet time."
      ],
      [
        "Day 4",
        "Future focus",
        "Hold a final strategy block, with optional spa and shared dinner."
      ],
      [
        "Day 5",
        "Departure",
        "Depart with uninterrupted transfer time."
      ]
    ]
  ],
  [
    "celebration",
    "The Adriatic Circle",
    "9 days / 8 nights",
    "Kotor → Dubrovnik → Split → Ljubljana",
    "Coastal boutique hotels or suitable yacht extension",
    [
      [
        "Day 1",
        "Bay of Kotor",
        "Arrival and waterfront welcome."
      ],
      [
        "Day 2",
        "Montenegro",
        "Discover historic towns and the bay."
      ],
      [
        "Days 3–4",
        "Dubrovnik",
        "Transfer and explore the old town, coastal cuisine and nearby waters."
      ],
      [
        "Days 5–6",
        "Dalmatia",
        "Discover Split and nearby islands or choose shore-bound alternatives."
      ],
      [
        "Days 7–8",
        "Slovenia",
        "Travel toward Ljubljana, allowing time for local design and dining."
      ],
      [
        "Day 9",
        "Departure",
        "Transfer to the departure airport."
      ]
    ]
  ],
  [
    "celebration",
    "A Sixtieth Worth Crossing an Ocean For",
    "10 days / 9 nights",
    "Colombo → tea country → southern coast",
    "Heritage hotels, tea-country bungalow and coastal retreat",
    [
      [
        "Day 1",
        "Colombo arrival",
        "Rest after international travel."
      ],
      [
        "Days 2–3",
        "Hill country",
        "Travel into the hills and explore tea traditions with a local guide."
      ],
      [
        "Days 4–5",
        "Wild landscapes",
        "Choose a responsibly operated nature or wildlife experience suited to the group."
      ],
      [
        "Days 6–7",
        "The southern coast",
        "Relax by the sea and explore historic Galle if desired."
      ],
      [
        "Days 8–9",
        "The occasion",
        "Spa time, optional portraits and a signature birthday dinner."
      ],
      [
        "Day 10",
        "Departure",
        "Plan transfers around flight timing."
      ]
    ]
  ],
  [
    "celebration",
    "The Celebration Voyage",
    "8 days / 7 nights",
    "Illustrative Mediterranean sailing",
    "Explora Journeys or a suitable refined ocean vessel",
    [
      [
        "Day 1",
        "Embarkation",
        "Board together and gather for a welcome toast."
      ],
      [
        "Day 2",
        "Discover the ship",
        "Enjoy onboard dining, wellness and optional group activities."
      ],
      [
        "Days 3–4",
        "Ports with character",
        "Choose shore experiences suited to differing interests and abilities."
      ],
      [
        "Days 5–6",
        "Connection and leisure",
        "Balance independent time with a shared meal or guided outing."
      ],
      [
        "Day 7",
        "Signature celebration",
        "Arrange a celebration evening subject to onboard availability."
      ],
      [
        "Day 8",
        "Disembarkation",
        "Coordinate onward travel and optional land stays."
      ]
    ]
  ],
  [
    "celebration",
    "The Desert Chapter",
    "6 days / 5 nights",
    "Abu Dhabi → desert retreat → Abu Dhabi",
    "Refined city hotel and desert sanctuary",
    [
      [
        "Day 1",
        "Abu Dhabi arrival",
        "Settle into the hotel for a relaxed welcome."
      ],
      [
        "Day 2",
        "Art and architecture",
        "Explore cultural landmarks with appropriate local guidance."
      ],
      [
        "Day 3",
        "Beyond the city",
        "Transfer to a desert retreat and enjoy sunset."
      ],
      [
        "Day 4",
        "Quiet desert rhythm",
        "Optional spa, nature-led experience and private dinner."
      ],
      [
        "Day 5",
        "A new chapter",
        "Return to the city for independent interests and a final gathering."
      ],
      [
        "Day 6",
        "Departure",
        "Coordinated airport transfers."
      ]
    ]
  ],
  [
    "events",
    "A weekend in the key of jazz",
    "4 days / 3 nights",
    "New Orleans, Louisiana",
    "Culturally connected boutique city hotel",
    [
      [
        "Day 1",
        "Arrive and settle",
        "Check in and share a welcome dinner near the historic district."
      ],
      [
        "Day 2",
        "The city's musical roots",
        "Enjoy a local guide, record shops or a music museum; select an evening performance."
      ],
      [
        "Day 3",
        "The signature event",
        "Allow time for a leisurely brunch and the confirmed performance or festival."
      ],
      [
        "Day 4",
        "Departure",
        "Optional breakfast and transfer."
      ]
    ]
  ],
  [
    "events",
    "The sporting weekend",
    "4 days / 3 nights",
    "A host city matched to the sporting calendar",
    "Well-located hotel with practical venue access",
    [
      [
        "Day 1",
        "Arrival",
        "Check in and orient around the venue and neighborhood."
      ],
      [
        "Day 2",
        "Beyond the stadium",
        "Explore the host city and consider an official tour if available."
      ],
      [
        "Day 3",
        "The main event",
        "Arrange confirmed admission or hospitality, transport and post-event dining."
      ],
      [
        "Day 4",
        "Departure",
        "Allow comfortable time for onward travel."
      ]
    ]
  ],
  [
    "events",
    "Art, design and after hours",
    "5 days / 4 nights",
    "Miami, Florida",
    "Design-forward city hotel",
    [
      [
        "Day 1",
        "Arrival in Miami",
        "Settle in and enjoy a relaxed dinner."
      ],
      [
        "Day 2",
        "Art and architecture",
        "Explore galleries and architecture with a local specialist."
      ],
      [
        "Day 3",
        "The signature gathering",
        "Attend a confirmed exhibition, fair or cultural event with free time."
      ],
      [
        "Day 4",
        "A quieter perspective",
        "Visit a museum or garden and enjoy a thoughtful farewell meal."
      ],
      [
        "Day 5",
        "Departure",
        "Arrange transfers around flight schedules."
      ]
    ]
  ]
];

export function journeySlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function journeyPath(collection: string, title: string) {
  return '/itineraries/' + collection + '/' + journeySlug(title);
}

const collections = [
  ...collectionEditorials.map(c => ({
    slug: c.slug, name: c.name, path: '/collections/' + c.slug,
    journeys: c.journeys.map(j => ({ title: j.title, intro: j.body, image: c.hero, alt: c.heroAlt })),
  })),
  { slug: 'celebration', name: 'The Celebration Collection', path: '/celebrating-her',
    journeys: celebrationJourneys.map(j => ({ title: j.title, intro: j.description, image: j.image, alt: j.alt })) },
  { slug: 'events', name: 'The Event Ledger', path: '/events',
    journeys: eventJourneys.map(j => ({ title: j.title, intro: j.body, image: j.image, alt: j.alt })) },
];

// When collection imagery depicts a different specific destination, do not use it
// as the itinerary's hero. Otherwise the original imagery illustrates the travel style.
const noHero = new Set(['heritage/between-tradition-and-modern-life']);
const specificImages: Record<string, { image: string; alt: string }> = {
  'romance/coast-culture': { image: celebrationJourneys[2].image, alt: celebrationJourneys[2].alt },
  'heritage/a-return-to-roots': { image: celebrationJourneys[4].image, alt: celebrationJourneys[4].alt },
  'sanctuary/a-quieter-altitude': { image: '', alt: '' },
  'sanctuary/a-private-place-to-gather': { image: celebrationJourneys[2].image, alt: celebrationJourneys[2].alt },
  'collective/generations-at-sea': { image: collectionEditorials[1].hero, alt: collectionEditorials[1].heroAlt },
};

export const curatedItineraries = plans.map(([collection, title, duration, route, stay, days]) => {
  const group = collections.find(c => c.slug === collection);
  const card = group?.journeys.find(j => j.title === title);
  if (!group || !card) throw new Error('Missing journey card: ' + collection + '/' + title);
  const slug = journeySlug(title);
  const key = collection + '/' + slug;
  const imagery = noHero.has(key) ? { image: '', alt: '' } : (specificImages[key] ?? { image: card.image, alt: card.alt });
  return {
    collection, slug, title, duration, route, stay, days, intro: card.intro, ...imagery,
    collectionName: group.name, back: group.path,
    path: journeyPath(collection, title),
    inquiry: collection === 'celebration' ? '/celebrating-her?journey=' + encodeURIComponent(title) + '#inquiry'
      : collection === 'events' ? '/inquiry?event=' + encodeURIComponent(group.name + ' — ' + title)
      : '/inquiry?collection=' + encodeURIComponent(group.name + ' — ' + title),
  };
});

export function findItinerary(collection: string, journey: string) {
  return curatedItineraries.find(item => item.collection === collection && item.slug === journey);
}
