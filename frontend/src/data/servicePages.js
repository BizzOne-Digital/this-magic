/**
 * Dedicated service landing pages (SEO guide B6 + keyword map C1).
 * Plain JS (no JSX) so scripts/generate-sitemap.mjs can import it too.
 *
 * DRAFT COPY: the guide says the SEO team supplies at least 800 words of final copy
 * per page. Replace `intro` and `sections` with that copy when it arrives, then
 * update `updatedAt` (used for the sitemap <lastmod>).
 */
export const servicePages = [
  {
    slug: 'wedding-dj-nj',
    serviceSlug: 'wedding-dj',
    navLabel: 'Wedding DJ',
    serviceType: 'Wedding DJ',
    schemaName: 'Wedding DJ and MC in New Jersey',
    title: 'Wedding DJ in New Jersey',
    description:
      'Wedding DJ NJ couples trust: DJ Adam plays your ceremony, cocktail hour and reception and MCs every moment. Check your date with This Magic Moment today.',
    h1: 'New Jersey Wedding DJ and MC',
    eyebrow: 'Weddings',
    videoCategory: 'Weddings',
    testimonialMatch: ['wedding'],
    updatedAt: '2026-11-30',
    intro: [
      'Looking for a wedding DJ in NJ who plans with you, reads the room and keeps the night on schedule? DJ Adam of This Magic Moment plays weddings across New Jersey, from the first song of your ceremony to the last dance of the night.',
      'Your wedding DJ is also your MC. That means announcing your grand entrance, cueing the toasts, guiding the cake cutting and keeping your venue, planner and photographer in sync, so you can relax and enjoy the day.',
    ],
    sections: [
      {
        heading: 'Ceremony, Cocktail Hour and Reception Music',
        body: [
          'We plan music for each part of the day: the processional and recessional, a relaxed cocktail hour mix, dinner sets, and a dance floor built around the songs you and your guests love.',
          'You choose your must-play and do-not-play lists. DJ Adam fills in the rest by reading the crowd in real time.',
        ],
      },
      {
        heading: 'A Wedding DJ and MC Who Keeps the Timeline',
        body: [
          'Before the wedding we build your timeline together: introductions, first dance, parent dances, toasts, cake and bouquet. On the day, DJ Adam makes every announcement clearly and keeps each moment on time.',
        ],
      },
      {
        heading: 'Add a Photo Booth, Photography or Videography',
        body: [
          'Need more than music? Book a photo booth, photography or videography with your DJ package and work with one trusted vendor instead of several.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How far in advance should we book a wedding DJ in New Jersey?',
        answer:
          'Popular Saturdays book early, so reach out as soon as you have a date and venue. Contact us to check if your date is available.',
      },
      {
        question: 'Can we choose our own songs?',
        answer:
          'Yes. You share your must-play and do-not-play lists, plus your first dance and parent dance songs, and DJ Adam builds the night around them.',
      },
      {
        question: 'Do you also MC the reception?',
        answer:
          'Yes. DJ Adam handles all announcements, including your grand entrance, toasts, cake cutting and last dance, and coordinates timing with your venue.',
      },
      {
        question: 'Do you provide music for the ceremony and cocktail hour?',
        answer:
          'Yes. We can provide music for your ceremony, cocktail hour and reception. Ask us about the setup your venue needs.',
      },
    ],
  },
  {
    slug: 'sweet-16-dj-nj',
    serviceSlug: 'sweet-16-dj',
    navLabel: 'Sweet 16 DJ',
    serviceType: 'Sweet 16 DJ',
    schemaName: 'Sweet 16 DJ in New Jersey',
    title: 'Sweet 16 DJ in New Jersey',
    description:
      'Sweet 16 DJ NJ families book for current hits, a smooth candle lighting ceremony and a packed dance floor. Check your date with DJ Adam of This Magic Moment.',
    h1: 'Sweet 16 DJ in New Jersey',
    eyebrow: 'Sweet 16s',
    videoCategory: 'Sweet 16',
    testimonialMatch: ['sweet 16', 'sweet sixteen'],
    updatedAt: '2026-11-30',
    intro: [
      'Planning a party your teen will talk about for years? As a Sweet 16 DJ in NJ, DJ Adam brings the songs teens actually want to hear, high energy on the dance floor and a calm, organized MC for the moments parents care about.',
      'We plan the grand entrance, the candle lighting ceremony, the parent dances and the timeline with you before the party, so the night runs smoothly.',
    ],
    sections: [
      {
        heading: 'Sweet 16 Party Entertainment in NJ',
        body: [
          'Current hits, throwbacks for the adults, and crowd interaction that gets everyone dancing. Your teen shares the playlist they love, and DJ Adam keeps the music clean and age-appropriate.',
        ],
      },
      {
        heading: 'Sweet 16 Candle Lighting Ceremony',
        body: [
          'We help you plan the order of candles, the song for each one and every announcement, so this emotional moment flows without awkward pauses.',
        ],
      },
      {
        heading: 'Make It Bigger With a Photo Booth',
        body: [
          'A photo booth gives guests a fun keepsake and gives your teen photos to share. Add it to your DJ package with one booking.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Will the music be age-appropriate?',
        answer: 'Yes. We play clean versions of songs and follow any do-not-play list you give us.',
      },
      {
        question: 'Can you run the candle lighting ceremony?',
        answer:
          'Yes. We plan the candle order and the song for each candle with you, and DJ Adam announces each guest during the ceremony.',
      },
      {
        question: 'Can my teen choose the songs?',
        answer:
          'Absolutely. Your teen can send a must-play list, and DJ Adam reads the crowd to keep the dance floor full.',
      },
    ],
  },
  {
    slug: 'bar-bat-mitzvah-dj-nj',
    serviceSlug: 'bar-bat-mitzvah-dj',
    navLabel: 'Bar and Bat Mitzvah DJ',
    serviceType: 'Bar and Bat Mitzvah DJ',
    schemaName: 'Bar and Bat Mitzvah DJ in New Jersey',
    title: 'Bar and Bat Mitzvah DJ in NJ',
    description:
      'Bar Mitzvah DJ NJ families trust for the hora, candle lighting and a dance floor kids and adults both enjoy. Check your date with DJ Adam of This Magic Moment.',
    h1: 'Bar and Bat Mitzvah DJ in New Jersey',
    eyebrow: 'Bar and Bat Mitzvahs',
    videoCategory: 'Bar/Bat Mitzvah',
    testimonialMatch: ['mitzvah'],
    updatedAt: '2026-11-30',
    intro: [
      'A Bar or Bat Mitzvah celebration has to work for two crowds: the kids who want to dance all night and the family who wants every tradition done right. As a Bar Mitzvah DJ in NJ, DJ Adam plans both with you.',
      'From the hora to the candle lighting and the parent dance, every moment is planned before the party and announced clearly on the day.',
    ],
    sections: [
      {
        heading: 'Mitzvah Party Entertainment for Kids and Adults',
        body: [
          'Current hits and crowd interaction for the kids, classics for the adults, and a DJ who knows when to switch between them.',
        ],
      },
      {
        heading: 'The Hora, Candle Lighting and Family Moments',
        body: [
          'We plan the hora, the candle lighting order and songs, and any family traditions with you, then MC each moment so it runs on time.',
        ],
      },
      {
        heading: 'Add a Photo Booth for the Guests',
        body: [
          'Photo booth strips make a great party favor. Add a photo booth, photography or videography to your DJ package.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you play the hora?',
        answer: 'Yes. We plan the timing of the hora with you and lead it as part of the celebration.',
      },
      {
        question: 'Can you run the candle lighting ceremony?',
        answer:
          'Yes. We plan the candle order and the song for each candle with you, and DJ Adam announces each one.',
      },
      {
        question: 'How do you keep both kids and adults dancing?',
        answer:
          'DJ Adam reads the room and mixes current hits with classics, and uses crowd interaction to bring both groups to the dance floor.',
      },
    ],
  },
  {
    slug: 'photo-booth-rental-nj',
    serviceSlug: 'photo-booth',
    navLabel: 'Photo Booth',
    serviceType: 'Photo Booth Rental',
    schemaName: 'Photo Booth Rental in New Jersey',
    title: 'Photo Booth Rental in New Jersey',
    description:
      'Photo booth rental NJ guests love for weddings, Sweet 16s, Mitzvahs and parties. Add it to your DJ package with This Magic Moment. Check your date today.',
    h1: 'Photo Booth Rental for NJ Events',
    eyebrow: 'Photo Booth',
    videoCategory: null,
    testimonialMatch: ['photo booth'],
    updatedAt: '2026-11-30',
    intro: [
      'A photo booth rental in NJ gives your guests something to do between dances and a keepsake to take home. This Magic Moment brings photo booths to weddings, Sweet 16s, Bar and Bat Mitzvahs and private parties across New Jersey.',
      'Book it on its own or add it to your DJ package, so one team handles your music and your photos.',
    ],
    sections: [
      {
        heading: 'Wedding Photo Booth in NJ',
        body: [
          'Guests of every age love a photo booth at a wedding. It gives you candid, fun photos that your photographer would never capture.',
        ],
      },
      {
        heading: 'Sweet 16 and Party Photo Booths',
        body: [
          'Teens love sharing their photos, and parents love the keepsake. A photo booth keeps the energy up at Sweet 16s, Mitzvahs and birthdays.',
        ],
      },
      {
        heading: 'Book Your DJ and Photo Booth Together',
        body: [
          'One vendor, one timeline, one point of contact. Ask about adding a photo booth when you check your date.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I book a photo booth without a DJ?',
        answer: 'Contact us with your date and event details and we will confirm the options available for your event.',
      },
      {
        question: 'What events is the photo booth good for?',
        answer:
          'Weddings, Sweet 16s, Bar and Bat Mitzvahs, birthdays, corporate and private events. It works for any guest age.',
      },
      {
        question: 'How much space does the photo booth need?',
        answer: 'Share your venue with us and we will confirm the space and power needed before your event.',
      },
    ],
  },
];

export const servicePagePath = (page) => `/${page.slug}`;

export const getServicePage = (slug) => servicePages.find((p) => p.slug === slug);

/** Maps a CMS service slug (from the API) to its dedicated landing page, if one exists. */
export const pathForServiceSlug = (serviceSlug) => {
  const page = servicePages.find((p) => p.serviceSlug === serviceSlug);
  return page ? `/${page.slug}` : null;
};
