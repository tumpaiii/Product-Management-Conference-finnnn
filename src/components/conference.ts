import { CONFERENCE_PHOTOS } from '@/assets/conference-photos';
import speakerPortrait0 from '@/assets/images/speakers/conference-portrait-0.webp';
import speakerPortrait1 from '@/assets/images/speakers/conference-portrait-1.webp';
import speakerPortrait2 from '@/assets/images/speakers/conference-portrait-2.webp';
import speakerPortrait3 from '@/assets/images/speakers/conference-portrait-3.webp';
import speakerPortrait4 from '@/assets/images/speakers/conference-portrait-4.webp';
import speakerPortrait5 from '@/assets/images/speakers/conference-portrait-5.webp';
import { IMAGES, PARTNER_ICONS } from '@/assets';

export type PageRoute =
  | '/'
  | '/lineup/'
  | '/schedule/'
  | '/about/'
  | '/workshops/'
  | '/community/'
  | '/tickets/'
  | '/venue/';

export type PanelKey = 'lineup' | 'schedule' | 'about' | 'workshops' | 'community';
export type PassKey = 'virtual' | 'conference' | 'workshops';
export type PolicyKey = 'privacy' | 'terms' | 'contact';

export interface PanelInfo {
  kicker: string;
  title: string;
  description: string;
  topics: string[];
  note: string;
}

export const PANELS: Record<Exclude<PanelKey, 'about'>, PanelInfo> = {
  lineup: {
    kicker: 'Product Room / lineup',
    title: 'The people behind the product.',
    description:
      'Product leaders, researchers, designers and builders. Different perspectives on the decisions that shape better products.',
    topics: ['Product strategy', 'Customer discovery', 'AI & experimentation'],
    note: 'The speaker lineup will be added as this conference concept develops.',
  },
  schedule: {
    kicker: 'Product Room / schedule',
    title: 'Two days. New perspectives.',
    description:
      'A proposed two-day gathering built around useful ideas, practical sessions and room for conversations.',
    topics: [
      'Day 01 · Talks & conversations',
      'Day 02 · Workshops & discovery',
      'Between sessions · Meet your peers',
    ],
    note: '16–17 September 2027 · San Francisco. Dates and location are illustrative.',
  },
  workshops: {
    kicker: 'Product Room / workshops',
    title: 'Less theory. More trying.',
    description:
      'Work through the product questions that do not fit neatly on a slide. Practical sessions for a thoughtful next step.',
    topics: [
      'From assumptions to evidence',
      'Prioritisation with a point of view',
      'Building useful AI experiences',
    ],
    note: 'Workshop topics are illustrative; registration is not open.',
  },
  community: {
    kicker: 'Product Room / community',
    title: 'Find your kind of product people.',
    description:
      'For product managers, designers, researchers, engineers and founders. A space to share the questions behind the work.',
    topics: [
      'Product managers & leaders',
      'Designers, researchers & engineers',
      'Founders & curious builders',
    ],
    note: 'Community details will be added as the concept develops.',
  },
};

export interface HeroTrack {
  label: string;
  titleLine1: string;
  titleLine2: string;
  foot: string;
  toneClass: string;
  panel: PanelKey;
  image: string;
  alt: string;
}

export const HERO_TRACKS: HeroTrack[] = [
  {
    label: 'Product strategy',
    titleLine1: 'Find your',
    titleLine2: 'next move.',
    foot: 'Talks that sharpen your thinking',
    toneClass: 'track-blue',
    panel: 'schedule',
    image: CONFERENCE_PHOTOS.heroStrategy,
    alt: 'Product team discussing a roadmap',
  },
  {
    label: 'Customer discovery',
    titleLine1: 'Get closer',
    titleLine2: 'to what matters.',
    foot: 'Ask better questions together',
    toneClass: 'track-sage',
    panel: 'workshops',
    image: CONFERENCE_PHOTOS.heroDiscovery,
    alt: 'Two professionals in a customer interview',
  },
  {
    label: 'AI & product',
    titleLine1: 'Build beyond',
    titleLine2: 'the obvious.',
    foot: 'Turn new possibilities into progress',
    toneClass: 'track-sand',
    panel: 'schedule',
    image: CONFERENCE_PHOTOS.heroAi,
    alt: 'Presenter demonstrating an AI product',
  },
  {
    label: 'Product leadership',
    titleLine1: 'Lead with',
    titleLine2: 'perspective.',
    foot: 'Learn from the people doing the work',
    toneClass: 'track-lilac',
    panel: 'lineup',
    image: CONFERENCE_PHOTOS.heroLeadership,
    alt: 'Product leaders taking part in a panel',
  },
  {
    label: 'Product growth',
    titleLine1: 'Find what',
    titleLine2: 'drives growth.',
    foot: 'Learn how to measure meaningful progress',
    toneClass: 'track-blue',
    panel: 'schedule',
    image: IMAGES.program['5668495'],
    alt: 'Professionals at a product conference',
  },
  {
    label: 'Peer connections',
    titleLine1: 'Meet your',
    titleLine2: 'product peers.',
    foot: 'Take useful conversations beyond the event',
    toneClass: 'track-lilac',
    panel: 'community',
    image: IMAGES.program['1181738'],
    alt: 'Conference attendees sharing ideas',
  },
];

export interface TopicCardData {
  id: number;
  kicker: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  toneClass: string;
}

export const TOPIC_CARDS: TopicCardData[] = [
  {
    id: 0,
    kicker: 'ROOM / Strategy',
    title: 'Choose what matters.',
    description:
      'Set direction, make trade-offs and connect product choices to real outcomes.',
    image: CONFERENCE_PHOTOS.topicStrategy,
    alt: 'Workshop participants planning around a whiteboard',
    toneClass: 'tone-blue',
  },
  {
    id: 1,
    kicker: 'ROOM / Discovery',
    title: 'Start with a better question.',
    description:
      'Move from assumptions to evidence through research and useful experiments.',
    image: CONFERENCE_PHOTOS.topicDiscovery,
    alt: 'Researchers reviewing interview notes',
    toneClass: 'tone-sage',
  },
  {
    id: 2,
    kicker: 'ROOM / AI & product',
    title: 'Build beyond the obvious.',
    description:
      'Explore practical AI experiences with intention, usefulness and trust.',
    image: CONFERENCE_PHOTOS.topicAi,
    alt: 'Two colleagues reviewing an AI prototype',
    toneClass: 'tone-lilac',
  },
  {
    id: 3,
    kicker: 'ROOM / Leadership',
    title: 'Lead the conversation.',
    description:
      'Create shared understanding and help teams make stronger decisions.',
    image: CONFERENCE_PHOTOS.topicLeadership,
    alt: 'Product executives leading a roundtable',
    toneClass: 'tone-sand',
  },
  {
    id: 4,
    kicker: 'ROOM / Growth',
    title: 'Make progress meaningful.',
    description:
      'Learn how to think about activation, retention and sustainable product value.',
    image: CONFERENCE_PHOTOS.topicGrowth,
    alt: 'A growth team analyzing product data',
    toneClass: 'tone-blue',
  },
];

export interface ExperienceCardData {
  id: number;
  small: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  bullets: string[];
}

export const EXPERIENCE_CARDS: ExperienceCardData[] = [
  {
    id: 0,
    small: 'Keynotes & conversations',
    title: 'Learn in the room.',
    description: 'Hear different perspectives on the decisions behind better products at scale.',
    image: CONFERENCE_PHOTOS.experienceKeynote,
    alt: 'A keynote speaker addressing the audience',
    bullets: [
      'Shared experiences with fellow product people',
      'A thoughtful mix of learning and conversation',
      'Room to ask the questions behind the work',
    ],
  },
  {
    id: 1,
    small: 'Hands-on workshops',
    title: 'Put ideas to work.',
    description: 'Work through real product questions alongside curious peers.',
    image: CONFERENCE_PHOTOS.experienceWorkshop,
    alt: 'Attendees collaborating at a workshop table',
    bullets: [
      'Small-group exercises',
      'Space to test your thinking',
      'Practical resources and peer discussion',
    ],
  },
  {
    id: 2,
    small: 'People & connections',
    title: 'Meet your next perspective.',
    description: 'Take the conversation beyond the stage, one introduction at a time.',
    image: CONFERENCE_PHOTOS.experienceCommunity,
    alt: 'Conference participants networking in small groups',
    bullets: [
      'Shared experiences with fellow product people',
      'A thoughtful mix of learning and conversation',
      'Room to ask the questions behind the work',
    ],
  },
];

export interface AudienceCardData {
  id: number;
  kicker: string;
  title: string;
  description: string;
  personName: string;
  avatar: string;
  modalImage: string;
}

export const AUDIENCE_CARDS: AudienceCardData[] = [
  {
    id: 0,
    kicker: 'Product managers',
    title: 'Make your next decision a better one.',
    description:
      'Explore strategy, prioritisation and discovery with people who understand the trade-offs.',
    personName: 'James Bennett',
    avatar: IMAGES.speakers['37148308'],
    modalImage: IMAGES.program['6949934'],
  },
  {
    id: 1,
    kicker: 'Founders & builders',
    title: 'Find a fresh way forward.',
    description:
      'Challenge your assumptions and connect product choices with the business you are building.',
    personName: 'Maya Morgan',
    avatar: IMAGES.speakers['30004325'],
    modalImage: IMAGES.program['1181738'],
  },
  {
    id: 2,
    kicker: 'Designers & researchers',
    title: 'Bring the customer into the room.',
    description:
      'Exchange approaches to research, collaboration and designing experiences that matter.',
    personName: 'Sofia Reed',
    avatar: IMAGES.speakers['7468194'],
    modalImage: IMAGES.program['5668495'],
  },
  {
    id: 3,
    kicker: 'Engineering & AI teams',
    title: 'Build a shared perspective.',
    description:
      'Explore the space where technical possibilities meet real customer needs.',
    personName: 'Alex Chen',
    avatar: IMAGES.speakers['29995581'],
    modalImage: IMAGES.program['26202153'],
  },
  {
    id: 4,
    kicker: 'Product leaders',
    title: 'Give your team a clearer direction.',
    description:
      'Think about the systems, culture and conversations that help people do their best work.',
    personName: 'Daniel Brooks',
    avatar: IMAGES.speakers['18032391'],
    modalImage: IMAGES.program['1181738'],
  },
];

export interface SpeakerData {
  id: number;
  name: string;
  role: string;
  company: string;
  track: string;
  summary: string;
  bio: string;
  image: string;
}

export const SPEAKERS: SpeakerData[] = [
  {
    id: 0,
    name: 'James Bennett',
    role: 'Product strategist',
    company: 'Northline Studio',
    track: 'Product strategy',
    summary: 'How to frame a product decision and connect it to an outcome.',
    bio: 'A perspective on framing product choices and connecting a roadmap to a clear outcome.',
    image: speakerPortrait0,
  },
  {
    id: 1,
    name: 'Maya Morgan',
    role: 'Head of product',
    company: 'Buildwell Labs',
    track: 'Product leadership',
    summary: 'The conversations that help teams focus and make trade-offs.',
    bio: 'A perspective on leading teams through competing priorities and difficult trade-offs.',
    image: speakerPortrait1,
  },
  {
    id: 2,
    name: 'Sofia Reed',
    role: 'Customer discovery lead',
    company: 'Founders Circle',
    track: 'Customer discovery',
    summary: 'Asking useful research questions and turning research into a next step.',
    bio: 'A perspective on asking useful research questions and putting customer evidence to work.',
    image: speakerPortrait2,
  },
  {
    id: 3,
    name: 'Alex Chen',
    role: 'Product director',
    company: 'Firstlight',
    track: 'Product craft',
    summary: 'Creating shared understanding between product, design and engineering.',
    bio: 'A perspective on bringing product, design and engineering into the same conversation.',
    image: speakerPortrait3,
  },
  {
    id: 4,
    name: 'Daniel Brooks',
    role: 'AI product lead',
    company: 'Milestone Labs',
    track: 'AI & product',
    summary: 'Starting with a customer need before choosing an AI approach.',
    bio: 'A perspective on finding useful AI applications while understanding their limits.',
    image: speakerPortrait4,
  },
  {
    id: 5,
    name: 'Jordan Carter',
    role: 'Leadership coach',
    company: 'Product Collective',
    track: 'Team collaboration',
    summary: 'Helping different disciplines work through uncertainty together.',
    bio: 'A perspective on creating the conditions for thoughtful, collaborative product decisions.',
    image: speakerPortrait5,
  },
];

export interface AgendaItem {
  time: string;
  title: string;
  description: string;
  symbol: string;
}

export const AGENDA_DAY_ONE: AgendaItem[] = [
  {
    time: '09:00',
    title: 'Doors open',
    description: 'Coffee, introductions and a little room to connect.',
    symbol: '↗',
  },
  {
    time: '10:00',
    title: 'The product perspective',
    description: 'An opening keynote on building what matters.',
    symbol: '✳',
  },
  {
    time: '11:30',
    title: 'From questions to evidence',
    description: 'Customer discovery stories and practical takeaways.',
    symbol: '↔',
  },
  {
    time: '14:00',
    title: 'AI, with intention',
    description: 'A conversation about useful AI and thoughtful experiments.',
    symbol: '⌘',
  },
  {
    time: '15:30',
    title: 'Decisions worth making',
    description: 'Hands-on product strategy workshops and closing conversations.',
    symbol: '→',
  },
];

export const AGENDA_DAY_TWO: AgendaItem[] = [
  {
    time: '09:00',
    title: 'A fresh starting point',
    description: 'Morning coffee, reflections and new connections.',
    symbol: '↗',
  },
  {
    time: '10:00',
    title: 'Priorities with a purpose',
    description: 'A practical workshop on making product trade-offs.',
    symbol: '✳',
  },
  {
    time: '11:30',
    title: 'Experiments that teach',
    description: 'Turn a product assumption into a useful test.',
    symbol: '↔',
  },
  {
    time: '14:00',
    title: 'Build together',
    description: 'Small-group exercises with fellow product people.',
    symbol: '⌘',
  },
  {
    time: '15:30',
    title: 'What comes next',
    description: 'Shared takeaways and conversations to carry forward.',
    symbol: '→',
  },
];

export const PARTNERS = [
  { name: 'Figma', icon: PARTNER_ICONS.figma },
  { name: 'Miro', icon: PARTNER_ICONS.miro },
  { name: 'Notion', icon: PARTNER_ICONS.notion },
  { name: 'Atlassian', icon: PARTNER_ICONS.atlassian },
  { name: 'Mixpanel', icon: PARTNER_ICONS.mixpanel },
];

export interface PassOption {
  key: PassKey;
  name: string;
  badge?: string;
  featuredBadge?: string;
  price: number;
  priceFormatted: string;
  tagline: string;
  modalDesc: string;
  buttonLabel: string;
  features: string[];
  featured?: boolean;
}

export const PASS_OPTIONS: PassOption[] = [
  {
    key: 'virtual',
    name: 'Virtual',
    badge: 'Online',
    price: 49,
    priceFormatted: '$49 USD',
    tagline: 'Join from wherever you build.',
    modalDesc: 'Live keynote access, selected session streams, and post-event recordings.',
    buttonLabel: 'Choose Virtual',
    features: ['Live keynote access', 'Selected session streams', 'Post-event recordings'],
  },
  {
    key: 'conference',
    name: 'Conference',
    badge: 'Full Room',
    featuredBadge: 'THE FULL ROOM EXPERIENCE',
    price: 249,
    priceFormatted: '$249 USD',
    tagline: 'Two days. A fresh perspective.',
    modalDesc:
      'Two days of talks, community conversations, session recordings, coffee & refreshments.',
    buttonLabel: 'Choose Conference',
    features: [
      'All conference talks',
      'Community conversations',
      'Session recordings',
      'Coffee & refreshments',
    ],
    featured: true,
  },
  {
    key: 'workshops',
    name: 'Conference + Workshops',
    badge: 'Talks + Hands-on',
    price: 399,
    priceFormatted: '$399 USD',
    tagline: 'More room to put ideas to work.',
    modalDesc:
      'All conference talks, plus practical small-group workshops, exercises and resources.',
    buttonLabel: 'Choose Conference + Workshops',
    features: [
      'Everything in Conference',
      'Hands-on workshops',
      'Small-group exercises',
      'Workshop resources',
    ],
  },
];

export interface FAQEntry {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQEntry[] = [
  {
    question: 'Who is Product Room for?',
    answer:
      'Product managers, founders, designers, researchers and anyone who helps shape product decisions. You do not need a specific job title to join the conversation.',
  },
  {
    question: 'When and where is the conference?',
    answer:
      'September 16–17, 2027 in San Francisco, California. The website currently presents a conference concept; final venue details will appear here when confirmed.',
  },
  {
    question: 'What is included in each pass?',
    answer:
      'Virtual includes selected livestreams and recordings. Conference adds the in-person talks and community experience. Conference + Workshops also includes practical small-group sessions.',
  },
  {
    question: 'Can I attend online?',
    answer:
      'Yes. The Virtual pass is designed for remote participation in selected sessions, with recordings to revisit afterwards.',
  },
  {
    question: 'Can I book a ticket here?',
    answer:
      'You can explore passes and save your preferred selection on this device. This preview does not process payments or issue confirmed tickets.',
  },
  {
    question: 'Are workshops suitable for beginners?',
    answer:
      'The proposed workshops welcome different levels of product experience. Each session will explain the context before moving into practical exercises.',
  },
];

export const POLICIES: Record<PolicyKey, { title: string; body: string }> = {
  privacy: {
    title: 'Your privacy',
    body: 'This frontend preview stores only the pass preference you choose to save in your browser. It does not send your name to an organiser. Clear your browser storage to remove it.',
  },
  terms: {
    title: 'A note about this experience',
    body: 'Product Room is a conference website concept. Dates, speaker profiles, companies and ticket prices are illustrative. Pass selections do not form a booking or purchase.',
  },
  contact: {
    title: 'Keep the conversation going',
    body: 'Organiser contact details will be published here when the conference is confirmed. In the meantime, explore the programme and community experience.',
  },
};
