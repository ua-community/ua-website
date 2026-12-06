/**
 * City event content is kept separate from presentation.
 * Add a city here to generate /events/<slug> at build time.
 */
export type EventSpeaker = {
  name: string;
  role?: string;
  url?: string;
};

export type EventSession = {
  time: string;
  title: string;
  speaker?: string;
  detail?: string;
};

export type EventSection = 'about' | 'program' | 'venue' | 'afterparty' | 'partners';

export type CityEvent = {
  slug: string;
  city: string;
  title: string;
  date: string;
  dateLabel: string;\n  startTime: string;\n  endTime: string;
  day: string;
  month: string;
  year: string;
  timezone: string;
  tagline: string;
  introduction: string;
  accent: string;
  domain: string;
  venue: {
    name: string;
    neighborhood: string;
    address: string;
    mapsUrl: string;
  };
  links: {
    register: string;
    cfp?: string;
    community: string;
    discord: string;
    conduct: string;
  };
  themes: { number: string; title: string; description: string }[];
  speakers: EventSpeaker[];
  sessions: EventSession[];
  afterparty?: { title: string; description: string };
  sponsors: string[];
  partners: string[];
  sectionOrder: EventSection[];
};

export const cityEvents: Record<string, CityEvent> = {
  bengaluru: {
    slug: 'bengaluru',
    city: 'Bengaluru',
    title: 'User & Agents Bengaluru',
    date: '2026-12-19',
    dateLabel: 'Saturday, 19 December 2026',\n    startTime: '09:30',\n    endTime: '18:00',
    day: '19',
    month: 'DEC',
    year: '2026',
    timezone: 'Asia/Kolkata',
    tagline: 'Software should work for people.',
    introduction:
      'A gathering for the people building more human, open, and empowering technology. Join us for talks, hands-on workshops, and conversations about what user-agent systems can become.',
    accent: '#e6edab',
    domain: 'https://bengaluru.userandagents.org',
    venue: {
      name: 'Lossfunk',
      neighborhood: 'Indiranagar, Bengaluru',
      address:
        '3rd Floor, 309, 100 Feet Rd, 1st Stage, Binnamangala, Indiranagar, Bengaluru, Karnataka 560038, India',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lossfunk%20Bengaluru%20Indiranagar',
    },
    links: {
      register: 'https://luma.com/7ezgb1yq',
      cfp: 'https://misty-neem-3ff.notion.site/428185eda5b881c984ecc0801bf071bf',
      community: 'https://www.userandagents.org',
      discord: 'https://go.userandagents.org/discord',
      conduct: 'https://github.com/ua-community/coc',
    },
    themes: [
      {
        number: '01',
        title: 'Web platform change',
        description: 'Browsers, capabilities, and protocols built around the user.',
      },
      {
        number: '02',
        title: 'End-user programming',
        description: 'Software that people can adapt, compose, and make their own.',
      },
      {
        number: '03',
        title: 'User-centered AI',
        description: 'Private, local, and agency-preserving AI systems.',
      },
    ],
    speakers: [],
    sessions: [],
    afterparty: {
      title: 'A different kind of after-hours.',
      description:
        'We will wrap up with an afterparty featuring a psytrance and EDM set by Astaroth from The High Culture (THC). More details will be shared with attendees.',
    },
    sponsors: ['Mozilla AI', 'Bluesky PBC', 'Tiles Privacy', 'Sol PBC', 'Kognova'],
    partners: ['Lossfunk', 'FOSS United'],
    sectionOrder: ['about', 'program', 'venue', 'afterparty', 'partners'],
  },
};

export const eventSlugs = Object.keys(cityEvents);

export function getCityEvent(slug: string): CityEvent | undefined {
  return cityEvents[slug];
}
