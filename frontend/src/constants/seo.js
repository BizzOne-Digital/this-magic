// Single source of truth for public page metadata.
// Imported by the React SEO component AND by scripts/prerender.mjs at build time,
// so the original HTML response and the rendered page always agree.
// Keep this file plain JS (no JSX, no browser APIs).

import { servicePages } from '../data/servicePages.js';

export const SITE_URL = 'https://www.thismagicmomentnj.com';
export const SITE_NAME = 'This Magic Moment';
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/images/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: 'Guests dancing with raised hands on a crowded dance floor',
};

export const PAGE_SEO = {
  blog: {
    path: '/blog',
    title: 'NJ DJ and Party Planning Blog | This Magic Moment',
    description:
      'Wedding, Sweet 16 and Bar and Bat Mitzvah planning guides from DJ Adam in New Jersey. Music ideas, timelines and questions to ask before you book.',
    h1: 'New Jersey DJ and Party Planning Blog',
  },
  guides: {
    path: '/blog/categories/party-dj',
    title: 'NJ DJ & Party Planning Guides | This Magic Moment',
    description: 'Plan wedding entertainment, Bar and Bat Mitzvah celebrations and Sweet 16 music with practical DJ planning guides from This Magic Moment in New Jersey.',
    h1: 'New Jersey DJ & Party Planning Guides',
  },
  home: {
    path: '/',
    title: 'New Jersey DJ & Event Entertainment | This Magic Moment',
    description:
      'Plan your New Jersey wedding, Sweet 16 or private event with DJ Adam. Explore DJ, photo booth, photography and video options. Request a custom quote.',
    h1: 'New Jersey DJ & Event Entertainment',
    intro:
      'DJ Adam and This Magic Moment provide DJ, MC, photo booth, photography and videography services for weddings, Sweet 16s, birthdays and private events across New Jersey and the Tri-State area.',
  },
  about: {
    path: '/about',
    title: 'DJ Adam, New Jersey Event DJ | This Magic Moment',
    description:
      'Meet DJ Adam, the New Jersey DJ behind This Magic Moment. Learn about his approach to weddings, Sweet 16s and private events, and book a free consultation.',
    h1: 'Meet DJ Adam, Your New Jersey Event DJ',
    intro:
      'DJ Adam is the New Jersey DJ and MC behind This Magic Moment, planning music and event flow for weddings, Sweet 16s, birthdays and private celebrations.',
  },
  services: {
    path: '/services',
    title: 'DJ & Event Services in NJ | This Magic Moment',
    description:
      'Explore NJ wedding and Sweet 16 DJ services, birthday and private event entertainment, photo booths, photography and videography. Ask for a custom quote.',
    h1: 'DJ & Event Services in New Jersey',
    intro:
      'Wedding DJ, Sweet 16 DJ, birthday parties, private events, photo booth, photography and videography from This Magic Moment, serving New Jersey and the Tri-State area.',
  },
  testimonials: {
    path: '/testimonials',
    title: 'New Jersey DJ Reviews | This Magic Moment',
    description:
      'Read reviews of DJ Adam and This Magic Moment from New Jersey weddings, Sweet 16s and other celebrations. Explore client stories and plan your event.',
    h1: 'New Jersey DJ Reviews from Our Clients',
    intro:
      'Client reviews of DJ Adam and This Magic Moment from weddings, Sweet 16s, birthdays and private events, with links to The Knot and WeddingWire.',
  },
  contact: {
    path: '/contact',
    title: 'Contact DJ Adam in New Jersey | This Magic Moment',
    description:
      'Contact DJ Adam to check your event date and request a custom quote for DJ, photo booth, photography or videography in New Jersey and surrounding areas.',
    h1: 'Contact DJ Adam for Your New Jersey Event',
    intro:
      'Call or text 732 829 2344, email thismagicmomentllc@gmail.com, or send the event inquiry form to check your date and request a custom quote.',
  },
};

// Dedicated service landing pages (SEO guide B6). Data lives in src/data/servicePages.js.
for (const page of servicePages) {
  PAGE_SEO[page.slug] = {
    path: `/${page.slug}`,
    title: `${page.title} | ${SITE_NAME}`,
    description: page.description,
    h1: page.h1,
  };
}

export const NOT_FOUND_SEO = {
  title: 'Page Not Found | This Magic Moment',
  description: 'The page you requested could not be found. Explore DJ and event services from This Magic Moment.',
};

export const absoluteUrl = (path = '/') => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      // LocalBusiness (SEO guide B4). Town, priceRange and Google Business Profile URL are
      // left out until the client confirms them; never publish guessed values.
      '@type': ['LocalBusiness', 'EntertainmentBusiness'],
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      image: DEFAULT_OG_IMAGE.url,
      telephone: '+17328292344',
      email: 'thismagicmomentllc@gmail.com',
      address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' },
      areaServed: [
        ...['Monmouth', 'Ocean', 'Middlesex', 'Essex', 'Bergen', 'Morris'].map((county) => ({
          '@type': 'AdministrativeArea',
          name: `${county} County, NJ`,
        })),
        { '@type': 'State', name: 'New Jersey' },
      ],
      // Confirmed business-profile URLs only (the same profiles the site links to).
      sameAs: [
        'https://instagram.com/this_magic_moment_nj',
        'https://www.theknot.com/marketplace/this-magic-moment-north-brunswick-nj-513977',
        'https://www.weddingwire.com/biz/this-magic-moment-south-amboy/c6424f898c1680b5.html',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export const PERSON_ID = `${SITE_URL}/about#adam`;
export const ORG_ID = `${SITE_URL}/#organization`;

/** Wraps several schema nodes in one JSON-LD document. */
export const schemaGraph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const breadcrumbNode = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const faqNode = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});
