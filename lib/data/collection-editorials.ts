export interface CollectionEditorial {
  slug: string;
  name: string;
  description: string;
  headline: string;
  intro: string;
  hero: string;
  heroAlt: string;
  featureImage: string;
  featureAlt: string;
  featureTitle: string;
  featureBody: string;
  experiences: { title: string; body: string }[];
  journeys: { title: string; location: string; body: string }[];
  planning: string[];
  cta: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const collectionEditorials: CollectionEditorial[] = [
  {
    "slug": "romance",
    "name": "The Romance Collection",
    "description": "Honeymoons, anniversaries and destination weddings, shaped around the two of you.",
    "headline": "The world, just for two.",
    "intro": "A journey that celebrates your story, rather than following somebody else’s. From the first days of married life to anniversaries and the promises you choose to make again, we create space for the moments you want to remember.",
    "hero": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85",
    "heroAlt": "A quiet tropical beach at sunset",
    "featureImage": "https://images.unsplash.com/photo-1683554824285-fd10843e764b?auto=format&fit=crop&w=1600&q=85",
    "featureAlt": "Green coastal cliffs overlooking the Atlantic",
    "featureTitle": "Make room for the two of you.",
    "featureBody": "The right journey balances connection and discovery: a secluded terrace, a long lunch, an unexpected turn down a cobbled street, or a day entirely your own. We match privacy, pace and setting to the way you like to travel together.",
    "experiences": [
      {
        "title": "Honeymoons",
        "body": "From the beach to the rainforest, a first journey together with meaningful experiences, memorable stays and breathing room."
      },
      {
        "title": "Anniversaries & vows",
        "body": "A return to a favorite place or the discovery of a new one, with dining, photography or a private celebration tailored to the occasion."
      },
      {
        "title": "Destination weddings",
        "body": "Destination and hotel selection, guest accommodation, travel coordination and alignment with the couple’s chosen wedding professionals."
      },
      {
        "title": "Just because",
        "body": "Unhurried escapes for couples seeking connection, restoration or a shared adventure, with no special occasion required."
      }
    ],
    "journeys": [
      {
        "title": "Coast & culture",
        "location": "Italy or Portugal",
        "body": "Terraced coastal hotels, hands-on cooking, lingering meals and small-town discoveries, with room for independent exploration."
      },
      {
        "title": "Beach meets jungle",
        "location": "Costa Rica",
        "body": "A pairing of intimate rainforest lodging and a restorative beach stay, designed around wildlife, wellness and authentic experiences."
      },
      {
        "title": "An island of your own",
        "location": "Indian Ocean or Caribbean",
        "body": "A private-feeling resort or villa, calm mornings, curated water experiences and celebration details arranged around your preferences."
      }
    ],
    "planning": [
      "Preferred privacy, pace and accommodations",
      "Travel dates, destination flexibility and investment range",
      "Special occasions, dietary needs and personal touches",
      "Transfers, experiences and pre- or post-stay extensions"
    ],
    "cta": "Tell us what romance means to you."
  },
  {
    "slug": "ocean",
    "name": "The Ocean Collection",
    "description": "Considered journeys by sea and river, from intimate expedition vessels to refined ocean cruises.",
    "headline": "The journey is the destination.",
    "intro": "Travel through the world at the rhythm of the water. We match you with the right vessel, itinerary and sailing style, whether you prefer the intimacy of a river voyage, the discovery of an expedition or the freedom of a refined ocean itinerary.",
    "hero": "https://images.unsplash.com/photo-1554254648-2d58a1bc3fd5?auto=format&fit=crop&w=2000&q=85",
    "heroAlt": "Cruise ship sailing through gold-toned waters at sunset",
    "featureImage": "https://cdn.marblism.com/5OEF5lrLWhG.webp",
    "featureAlt": "Refined cruise ships on the water at sunset",
    "featureTitle": "More than the sailing.",
    "featureBody": "A well-matched voyage begins before embarkation and continues after the last port. We consider the ship's atmosphere, cabin location, itinerary depth, shore experiences and the time you need on land, not simply the fare.",
    "experiences": [
      {
        "title": "Ocean voyages",
        "body": "Refined and premium cruising, chosen for the onboard atmosphere, itinerary, dining and the way you want to experience the world."
      },
      {
        "title": "River journeys",
        "body": "Smaller ships, historic towns, vineyard regions and culture-rich waterways with close attention to inclusions and itinerary pace."
      },
      {
        "title": "Expedition voyages",
        "body": "Wildlife, landscapes and expert-led discovery in remote regions; we match activity demands and onboard comforts to your preferences."
      },
      {
        "title": "Private & group sailings",
        "body": "Yacht-style journeys, affinity sailings and family cruises, with cabin planning and shared experiences coordinated in advance."
      }
    ],
    "journeys": [
      {
        "title": "The art of river travel",
        "location": "Rhine, Danube or Douro",
        "body": "Walkable towns, local wine and historic landscapes with a river itinerary selected for its pace, ship style and included experiences."
      },
      {
        "title": "Mediterranean by water",
        "location": "Italy, Greece or the Adriatic",
        "body": "A classic sailing paired with meaningful time ashore, coastal cuisine and carefully planned embarkation and disembarkation stays."
      },
      {
        "title": "The world at its wildest",
        "location": "Alaska, Galápagos or the polar regions",
        "body": "An experience-driven voyage shaped around wildlife, scenic exploration, seasonal conditions and suitable expedition activities."
      }
    ],
    "planning": [
      "Ship style, itinerary and cabin selection",
      "Cruise fare structure and inclusions comparison",
      "Port logistics, shore experiences and land extensions",
      "Accessibility, travel protection and group coordination"
    ],
    "cta": "Find the voyage that fits the way you travel."
  },
  {
    "slug": "heritage",
    "name": "The Heritage Collection",
    "description": "Ancestral connections, cultural discovery and journeys that bring meaning to a place.",
    "headline": "Every place holds a story.",
    "intro": "Some journeys are about where we come from. Others are about understanding the world more deeply. We design culturally grounded travel that honors personal history, local perspectives and the meaning behind the places you visit.",
    "hero": "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=2000&q=85",
    "heroAlt": "Ancient stone terraces of Machu Picchu in the Andes",
    "featureImage": "https://images.unsplash.com/photo-1741851374655-3911c1b0e95a?auto=format&fit=crop&w=1600&q=85",
    "featureAlt": "A historic Japanese pagoda above a traditional Kyoto street",
    "featureTitle": "Travel with context.",
    "featureBody": "Heritage travel deserves time, care and curiosity. We build in meaningful encounters, thoughtful interpretation, local guides and space for reflection. Personal or ancestral visits are handled respectfully, with permissions and access confirmed where needed.",
    "experiences": [
      {
        "title": "Ancestral journeys",
        "body": "Travel reflecting your family history, diaspora connections or personal roots, with realistic expectations around records and access."
      },
      {
        "title": "Adoption heritage",
        "body": "Sensitive, personally paced journeys with respectful planning for meaningful sites, reunions or institutional visits, where appropriate and permitted."
      },
      {
        "title": "Culture & craftsmanship",
        "body": "Historic neighborhoods, museums, architecture, living traditions and crafts explored with knowledgeable local specialists."
      },
      {
        "title": "Intergenerational legacy",
        "body": "Experiences that encourage families to share stories, discover places together and create new memories across generations."
      }
    ],
    "journeys": [
      {
        "title": "A return to roots",
        "location": "Ghana or Senegal",
        "body": "A thoughtful exploration of heritage sites, contemporary culture, community perspectives and the African diaspora, guided by the traveler’s own questions."
      },
      {
        "title": "Between tradition and modern life",
        "location": "Japan or South Korea",
        "body": "Historic neighborhoods, culinary traditions, artisans and contemporary urban culture, with time for personally significant visits where possible."
      },
      {
        "title": "In the footsteps of history",
        "location": "Peru or Mexico",
        "body": "Archaeological landscapes and living cultural traditions explored at a considered pace with appropriate local expertise."
      }
    ],
    "planning": [
      "Personal history, priorities and desired depth",
      "Respectful local guides, permissions and access checks",
      "Pacing, accessibility and time for reflection",
      "Cultural context, accommodations and transportation"
    ],
    "cta": "Share the story you would like to explore."
  },
  {
    "slug": "sanctuary",
    "name": "The Sanctuary Collection",
    "description": "Distinctive hotels, villas, private retreats and exceptional places to restore.",
    "headline": "A place to come back to yourself.",
    "intro": "Luxury is not always measured by scale or spectacle. Sometimes it is privacy, stillness and a place that feels entirely right. We curate accommodations and restorative experiences around the way you want to feel when you arrive.",
    "hero": "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2000&q=85",
    "heroAlt": "An expansive resort pool above the ocean",
    "featureImage": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85",
    "featureAlt": "A tranquil wellness interior with natural light",
    "featureTitle": "The difference is in the details.",
    "featureBody": "We consider the property’s atmosphere, location, room category, service style, accessibility and the experiences beyond the gates. Advisor amenities, when available through applicable programs, are verified for each booking rather than assumed.",
    "experiences": [
      {
        "title": "Distinctive hotels & resorts",
        "body": "From intimate boutique properties to remarkable resorts, matched to privacy, setting, service and the character of the journey."
      },
      {
        "title": "Villas & private estates",
        "body": "Private accommodation for couples, families and small groups, with attention to staffing, space, location and practical needs."
      },
      {
        "title": "Wellness & restoration",
        "body": "Spa, movement, nature and restorative programming selected around your preferences, without prescriptive wellness claims."
      },
      {
        "title": "Nature-led retreats",
        "body": "Mountain, forest, desert and coastal stays where the landscape is central to the experience."
      }
    ],
    "journeys": [
      {
        "title": "Stillness by the sea",
        "location": "Turks & Caicos or the Maldives",
        "body": "Ocean-view accommodation, gentle water experiences and considered dining, with flexibility to do as much or as little as you wish."
      },
      {
        "title": "A quieter altitude",
        "location": "Swiss Alps or Colorado",
        "body": "Refined mountain stays, scenic paths, spa time and fireside evenings shaped around the season and your preferred activity level."
      },
      {
        "title": "A private place to gather",
        "location": "Tuscany or the Caribbean",
        "body": "A villa or intimate estate with shared living space, optional private dining and thoughtfully coordinated local experiences."
      }
    ],
    "planning": [
      "Property shortlist and room or villa comparison",
      "Privacy, service, location and accessibility preferences",
      "Advisor privileges where available and confirmed",
      "Private transfers, dining, spa and experience coordination"
    ],
    "cta": "Discover a sanctuary that feels like yours.",
    "relatedHref": "/archive",
    "relatedLabel": "Explore the property archive"
  },
  {
    "slug": "collective",
    "name": "The Collective Collection",
    "description": "Family reunions, affinity groups, executive retreats and shared celebrations.",
    "headline": "Better, together.",
    "intro": "The most memorable journeys are often shared. We design group travel around the people, the purpose and the moments that matter, balancing individual preferences with the ease of a thoughtfully coordinated collective experience.",
    "hero": "https://cdn.marblism.com/uDxOTr-smRl.webp",
    "heroAlt": "Friends gathering together in a sunlit heritage courtyard",
    "featureImage": "https://cdn.marblism.com/Ce0xq7Grwxi.webp",
    "featureAlt": "Friends sharing a meal and conversation on a terrace",
    "featureTitle": "Shared experience. Individual space.",
    "featureBody": "Group travel works best when everyone knows what to expect and still has freedom to enjoy the journey in their own way. We plan for rooming preferences, arrivals, shared moments and clear communication, making the occasion easier for organizers and guests alike.",
    "experiences": [
      {
        "title": "Families & reunions",
        "body": "Multigenerational travel, family cruises and shared villa stays with attention to ages, mobility, room needs and varied interests."
      },
      {
        "title": "Affinity & milestone groups",
        "body": "Friendships, alumni, associations and celebrations organized around shared interests, meaningful gatherings and individual travel preferences."
      },
      {
        "title": "Executive retreats",
        "body": "Thoughtful offsites that make room for strategic discussion, restoration, private meeting space and seamless group movement."
      },
      {
        "title": "Cultural & event escapes",
        "body": "Group journeys around festivals, sporting traditions and cultural gatherings, with ticket or hospitality availability confirmed before commitment."
      }
    ],
    "journeys": [
      {
        "title": "Generations at sea",
        "location": "Caribbean cruise",
        "body": "A family sailing with cabin options, flexible dining, varied onboard activities and shared moments across generations."
      },
      {
        "title": "A weekend with purpose",
        "location": "Dallas, New Orleans or another cultural hub",
        "body": "A curated affinity escape with a central gathering, walkable or coordinated movement and lodging suited to the group’s preferences."
      },
      {
        "title": "Time away to move forward",
        "location": "Vineyard estate or coastal retreat",
        "body": "An executive or small-group retreat combining private meeting space, restorative experiences and thoughtfully arranged meals."
      }
    ],
    "planning": [
      "Group size, rooming and budget alignment",
      "Group contracting terms and payment timelines",
      "Individual travel preferences and shared experiences",
      "Clear organizer and guest communication"
    ],
    "cta": "Let’s shape a journey worth sharing.",
    "relatedHref": "/events",
    "relatedLabel": "Explore the Event Ledger"
  }
];

export function findCollection(slug: string) {
  return collectionEditorials.find(collection => collection.slug === slug);
}
