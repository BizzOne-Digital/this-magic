import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown } from 'react-icons/fi';
import SEO from '../components/SEO';
import Button from '../components/Button';
import TestimonialCard from '../components/TestimonialCard';
import YouTubeFacade from '../components/YouTubeFacade';
import { defaultVideos } from '../components/home/VideoShowcase';
import { PHONE_TEL, PHONE_DISPLAY, WEDDING_DEMO } from '../constants/site';
import { ORG_ID, schemaGraph, breadcrumbNode, faqNode, absoluteUrl } from '../constants/seo';
import { servicePages } from '../data/servicePages';
import { usePublicData } from '../context/PublicDataContext';

const CheckDateCTA = ({ className = '' }) => (
  <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 ${className}`}>
    <Button to="/contact#event-inquiry" variant="primary">
      Check Your Date
    </Button>
    <Button href={`tel:${PHONE_TEL}`} variant="secondary">
      Call {PHONE_DISPLAY}
    </Button>
  </div>
);

const findVideo = (category) => {
  if (!category) return null;
  if (category === WEDDING_DEMO.category) return WEDDING_DEMO;
  return defaultVideos.find((v) => v.category === category) || null;
};

/** Dedicated service landing page (SEO guide B6). Copy comes from src/data/servicePages.js. */
const ServicePage = ({ page }) => {
  const { testimonials = [] } = usePublicData();
  const [openFaq, setOpenFaq] = useState(0);

  const path = `/${page.slug}`;
  const video = findVideo(page.videoCategory);
  const related = servicePages.filter((p) => p.slug !== page.slug);
  const matched = testimonials
    .filter((t) => page.testimonialMatch.some((m) => (t.eventType || '').toLowerCase().includes(m)))
    .slice(0, 3);

  const schema = schemaGraph(
    {
      '@type': 'Service',
      serviceType: page.serviceType,
      name: page.schemaName,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'State', name: 'New Jersey' },
      url: absoluteUrl(path),
    },
    faqNode(page.faqs),
    breadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: page.navLabel, path },
    ])
  );

  return (
    <>
      <SEO page={page.slug} schema={schema} />

      <section className="relative pt-32 pb-16 bg-navy overflow-hidden">
        <div className="container-custom relative z-10 text-center px-4">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-300 mb-4">
            <Link to="/" className="hover:text-teal">Home</Link> /{' '}
            <Link to="/services" className="hover:text-teal">Services</Link> /{' '}
            <span className="text-white">{page.navLabel}</span>
          </nav>
          <p className="text-teal font-semibold uppercase tracking-[0.3em] text-sm mb-4">{page.eyebrow}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-8">{page.h1}</h1>
          <CheckDateCTA />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          {page.intro.map((p) => (
            <p key={p} className="text-gray-700 text-lg leading-relaxed mb-5">{p}</p>
          ))}
          {page.sections.map((s) => (
            <div key={s.heading} className="mt-10">
              <h2 className="text-2xl md:text-3xl font-black text-navy mb-4">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="text-gray-700 leading-relaxed mb-4">{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {video && (
        <section className="section-padding bg-navy">
          <div className="container-custom max-w-4xl text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8">{video.title}</h2>
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
              {video.videoSrc ? (
                <video controls playsInline preload="none" className="absolute inset-0 w-full h-full object-cover">
                  <source src={video.videoSrc} type="video/mp4" />
                </video>
              ) : (
                <YouTubeFacade youtubeId={video.youtubeId} title={video.title} />
              )}
            </div>
            <p className="text-gray-300 mt-6">{video.description}</p>
          </div>
        </section>
      )}

      {matched.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-black text-navy text-center mb-10">What Our Clients Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {matched.map((t) => (
                <TestimonialCard key={t._id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-black text-navy text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {page.faqs.map((faq, i) => (
              <div key={faq.question} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-navy"
                  aria-expanded={openFaq === i}
                >
                  <span className="text-base md:text-lg">{faq.question}</span>
                  <FiChevronDown className={`shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {/* The answer stays in the HTML so the visible text always matches the FAQ schema. */}
                <div hidden={openFaq !== i} className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.answer}</div>
              </div>
            ))}
          </div>
          <CheckDateCTA className="mt-12" />
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-black text-navy mb-8">More Event Services in New Jersey</h2>
          <nav aria-label="Related services" className="flex flex-wrap justify-center gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/${r.slug}`}
                className="px-6 py-3 rounded-full border-2 border-navy text-navy font-semibold hover:bg-navy hover:text-white transition-colors"
              >
                {r.h1}
              </Link>
            ))}
            <Link
              to="/services"
              className="px-6 py-3 rounded-full border-2 border-teal text-navy font-semibold hover:bg-teal transition-colors"
            >
              All DJ and event services
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
};

export default ServicePage;
