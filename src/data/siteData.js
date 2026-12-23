export const BRAND = {
  name: 'B3matching Asia',
  tagline: 'Your Go-To-Market Partner in Vietnam',
  subline:
    'We help foreign companies enter Vietnam by combining market intelligence, business development execution and strategic local introductions. We act as your Vietnam commercial partner, not just a consultant.',
  website: 'www.b3matching.asia',
  emailPrimary: 'partnerships@b3matching.asia',
  emailSecondary: 'b2b2b.asia@gmail.com',
  phoneDisplay: '+84 911 066 550',
  phoneHref: 'tel:+84911066550',
  linkedinCompany: 'https://www.linkedin.com/company/b2b2b-asia',
  linkedinLucy: 'https://www.linkedin.com/in/vn-tn/',
  leader: {
    name: 'Lucy Vo',
    role: 'Business Development & Strategic Partnerships',
    avatar: '/images/20-lucy-vo.jpg',
    bio: 'Bridging international SaaS, CPaaS, technology, and investment firms with high-trust enterprise and ecosystem decision-makers across Ho Chi Minh City and Hanoi.',
  },
  offices: [
    {
      id: 'd3',
      label: 'Address 1 · District 3',
      title: 'Central HCMC Office',
      address: '222 Dien Bien Phu, District 3, Ho Chi Minh City, Vietnam',
      focus: 'Executive briefings, enterprise meetings & advisory',
      coords: '10.7818° N, 106.6908° E',
    },
    {
      id: 'qtsc',
      label: 'Address 2 · District 12',
      title: 'QTSC 1 Tech Hub',
      address: 'QTSC 1, Street No. 14, Trung My Tay Ward, District 12, Ho Chi Minh City, Vietnam',
      focus: 'Technology ecosystem, startups & talent partnerships',
      coords: '10.8549° N, 106.6263° E',
    },
  ],
};

export const METRICS = [
  { value: 10, suffix: '+', label: 'Years in Vietnam Tech & BD', accent: '#43c0dc' },
  { value: 30, suffix: '+', label: 'Years Combined Partner Experience', accent: '#ffd93b' },
  { value: 5, suffix: '', label: 'Core Enterprise Focus Sectors', accent: '#e4193b' },
  { value: 4, suffix: '+', label: 'APAC Corridors Connected', accent: '#43c0dc' },
];

export const CORE_VALUES = [
  { title: 'Partnership', desc: 'Aligned commercial outcomes rather than detached slide decks.' },
  { title: 'Growth', desc: 'Sustainable pipeline creation across high-potential Vietnam verticals.' },
  { title: 'Integrity', desc: 'Honest market feedback, transparent introductions, and clear expectations.' },
  { title: 'Customer Success', desc: 'Every meeting is briefed, contextualized, and followed through.' },
  { title: 'Collaboration', desc: 'Cross-border teamwork spanning India, Singapore, Taiwan, and Vietnam.' },
  { title: 'Impact', desc: 'Building enduring ecosystems across enterprises, SMEs, and FDI firms.' },
];

export const PACKAGES = [
  {
    id: 'basic',
    tier: 'Basic',
    badge: 'One-time fee',
    name: 'Market Entry Scan',
    accent: '#43c0dc',
    idealFor: 'Teams validating Vietnam demand before investing in local outreach.',
    features: [
      'Legal & business environment scan',
      'Industry overview',
      'Competitor mapping (top players)',
      'Persona identification',
      'Entry barriers analysis',
      'Suggested entry model and strategy',
      '1–3 strategic intro suggestions',
    ],
    footnote: 'Fast diagnostic clarity with actionable go-to-market direction.',
  },
  {
    id: 'standard',
    tier: 'Standard',
    badge: 'One-time fee · Most Popular',
    name: 'Market Entry + Partner Sourcing',
    accent: '#ffd93b',
    featured: true,
    idealFor: 'Companies ready to test commercial fit with real buyer conversations.',
    features: [
      'Everything in Basic Market Entry Scan',
      '1–3 qualified introductions',
      'Meeting set-up & coordination',
      'Market feedback loop',
      'Basic commercial advisory',
    ],
    addOn: {
      title: 'Custom 5-Target Executive Meeting Package',
      detail: 'Pre-qualification, outreach, scheduling, briefing and follow-up for your 5 key target accounts. Tailored pricing.',
    },
    footnote: 'Built to convert market research into live decision-maker meetings.',
  },
  {
    id: 'premium',
    tier: 'Premium',
    badge: 'Monthly + success fee',
    name: 'Vietnam Commercial Representative',
    accent: '#e4193b',
    idealFor: 'FDI firms seeking active on-ground execution without opening an entity yet.',
    features: [
      'Your local commercial representative',
      'Active business development',
      'Pipeline building & client management',
      'Negotiation and meeting support',
      'Monthly report to Headquarters',
      'On-ground execution across HCMC & Hanoi',
      '5–10 targeted introductions',
    ],
    footnote: 'Success fee: % of deal value or fixed amount per closed deal.',
  },
];

export const SECTORS = [
  {
    id: 'aviation',
    name: 'Aviation',
    tag: 'Enterprise & Infra',
    summary: 'Connecting aviation technology, operations, and digital transformation solutions with Vietnamese carriers and ecosystem stakeholders.',
    capabilities: ['Executive stakeholder access', 'Partnership scoping', 'Pilot alignment'],
  },
  {
    id: 'bfsi',
    name: 'BFSI',
    tag: 'Banking & Fintech',
    summary: 'Accelerating SaaS, CPaaS, cybersecurity, and customer engagement adoption across banks, insurers, and financial institutions.',
    capabilities: ['Security & compliance readiness', 'Buyer persona mapping', 'Warm intros'],
  },
  {
    id: 'government',
    name: 'Government',
    tag: 'Public Sector',
    summary: 'Navigating Vietnam public-sector protocols, smart-city initiatives, and technology park collaborations including QTSC.',
    capabilities: ['Institutional briefing', 'Local protocol guidance', 'Ecosystem events'],
  },
  {
    id: 'healthcare',
    name: 'Hospitals & Healthcare',
    tag: 'Digital Health',
    summary: 'Bridging medtech and enterprise software providers with hospital groups and healthcare innovators seeking modernization.',
    capabilities: ['Decision-maker mapping', 'Site-visit coordination', 'Feedback loops'],
  },
  {
    id: 'startups',
    name: 'Start-ups',
    tag: 'Innovation Ecosystem',
    summary: 'Connecting founders, accelerators, and venture-backed technology teams with commercial buyers and cross-border mentors.',
    capabilities: ['GTM sprint advisory', 'Channel partnerships', 'Community showcases'],
  },
];

export const WHO_WE_SERVE = [
  {
    title: 'SaaS | CPaaS FDI Companies',
    desc: 'Cloud communications, customer engagement, AI, and enterprise software platforms entering Vietnam.',
    accent: '#e4193b',
  },
  {
    title: 'Technology FDI Companies',
    desc: 'Hardware, telecom, cybersecurity, and deep-tech vendors seeking local channel and enterprise traction.',
    accent: '#ffd93b',
  },
  {
    title: 'Investment & M&A Companies',
    desc: 'Funds and strategic acquirers needing trusted on-ground commercial intelligence and partner introductions.',
    accent: '#43c0dc',
  },
];

export const ACTIVITIES = [
  {
    title: 'World Mobile Broadband, Cloud & AI Summit 2026',
    location: 'Hanoi, Vietnam',
    category: 'Telecom & AI',
    image: '/images/01-b3matching-team-at-the-world-mobile-broa.jpg',
    desc: 'On-the-ground representation connecting international cloud, telecom, and AI leaders with Vietnam’s enterprise market.',
  },
  {
    title: 'Partner Meeting at PSD',
    location: 'Ho Chi Minh City',
    category: 'Enterprise',
    image: '/images/02-meeting-at-psd.jpg',
    desc: 'Strategic channel and commercial distribution discussions with key Vietnamese technology partners.',
  },
  {
    title: 'MobiFone Site Visit',
    location: 'Ho Chi Minh City',
    category: 'Telecom',
    image: '/images/03-mobifone-visit.jpg',
    desc: 'Direct operator engagement exploring SaaS, CPaaS, and digital enterprise collaboration opportunities.',
  },
  {
    title: 'WISE HCMC+ 2025 Exhibition',
    location: 'Ho Chi Minh City',
    category: 'Innovation',
    image: '/images/04-wise-hcmc-2025.jpg',
    desc: 'Showcasing Vietnam’s startup and enterprise ecosystem while matching international delegates.',
  },
  {
    title: 'Business Trip & Cybersecurity Event in India',
    location: 'India ↔ Vietnam',
    category: 'Cross-Border',
    image: '/images/19-group-photo-at-the-international-cyberse.jpg',
    desc: 'Facilitating bilateral business matching and cybersecurity ecosystem exchanges between India and Vietnam.',
  },
  {
    title: 'ESG & Community Activity',
    location: 'Ho Chi Minh City',
    category: 'Community',
    image: '/images/06-esg-and-community-activity.jpg',
    desc: 'Commitment to sustainable growth, community impact, and responsible ecosystem leadership.',
  },
  {
    title: 'Business Networking & Gala Dinner',
    location: 'Ho Chi Minh City',
    category: 'Networking',
    image: '/images/16-delegates-and-guests-at-the-gala-dinner.jpg',
    desc: 'Connecting regional delegates, executives, and founders across curated networking dinners and awards.',
  },
  {
    title: 'Ho Chi Minh City Commercial Hub',
    location: 'District 3 & QTSC 1',
    category: 'HQ',
    image: '/images/08-ho-chi-minh-city-skyline-at-night.jpg',
    desc: 'Operating directly from Vietnam’s commercial and technology capital to power fast local execution.',
  },
  {
    title: 'Business Networking Exchange',
    location: 'Ho Chi Minh City',
    category: 'Networking',
    image: '/images/07-business-networking-event.jpg',
    desc: 'Curated executive introductions connecting founders, enterprise buyers, and ecosystem leaders.',
  },
  {
    title: 'Awards Ceremony & Community Hosting',
    location: 'Vietnam',
    category: 'Leadership',
    image: '/images/17-mc-lucy-hosting-the-awards-ceremony.jpg',
    desc: 'Lucy Vo hosting regional leadership recognition ceremonies and cross-border business forums.',
  },
];

export const CORRIDORS = [
  {
    id: 'india',
    label: 'India',
    city: 'Tech & Cybersecurity Hub',
    x: 110,
    y: 165,
    highlight: 'Cross-border business trips, cybersecurity events, SaaS & CPaaS expansion into Vietnam.',
  },
  {
    id: 'singapore',
    label: 'Singapore',
    city: 'APAC HQ & Capital Hub',
    x: 265,
    y: 260,
    highlight: 'Regional headquarters launching Vietnam market entry, M&A sourcing, and partner programs.',
  },
  {
    id: 'taiwan',
    label: 'Taiwan',
    city: 'Hardware & Deep-Tech Hub',
    x: 425,
    y: 115,
    highlight: 'Technology FDI firms seeking enterprise pilots and local commercial representation in Vietnam.',
  },
  {
    id: 'hanoi',
    label: 'Hanoi',
    city: 'North Vietnam · Gov & Telecom',
    x: 315,
    y: 120,
    isHub: true,
    highlight: 'World Mobile Broadband, Cloud & AI Summit, telecom operators, and public-sector access.',
  },
  {
    id: 'hcmc',
    label: 'Ho Chi Minh City',
    city: 'South Vietnam · B3matching HQ',
    x: 325,
    y: 195,
    isHub: true,
    highlight: 'Dual offices in District 3 & QTSC 1 (District 12) powering enterprise BD, site visits & B-English.',
  },
];

export const BENGLISH = {
  tagline: 'Communication, Coaching & Talent Solutions',
  intro:
    'Our sister initiative empowers both ambitious individuals and growing corporate teams in Vietnam with practical English fluency, career readiness, and talent acquisition support.',
  individual: [
    {
      title: 'Personalized 1-on-1 Coaching',
      desc: 'Tailored speaking confidence, executive pronunciation, and real-world workplace communication.',
    },
    {
      title: 'IELTS & TOEIC Preparation',
      desc: 'Structured diagnostic paths and high-focus test strategies built around individual score goals.',
    },
    {
      title: 'Career Coaching & CV Development',
      desc: 'Interview practice, CV refinement, and job-search guidance for international career transitions.',
    },
  ],
  business: [
    {
      title: 'Corporate English Workshops & Training',
      desc: 'Customized workshops for product, sales, and leadership teams collaborating with global HQ and clients.',
    },
    {
      title: 'Recruitment & Talent Acquisition Support',
      desc: 'Connecting FDI and technology employers with English-ready Vietnamese professionals and TESOL-trained educators.',
    },
  ],
};
