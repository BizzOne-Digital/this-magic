import { useOutletContext } from 'react-router-dom';
import { FiCheck, FiArrowRight } from 'react-icons/fi';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { servicePages, pathForServiceSlug } from '../data/servicePages';
import ServicePlanning from '../components/ServicePlanning';
import { PageLoader, SkeletonCard } from '../components/LoadingSpinner';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { PHONE_DISPLAY, PHONE_TEL } from '../constants/site';
import { usePublicData } from '../context/PublicDataContext';
import { getServiceIcon } from '../utils/serviceIcons';
import VideoShowcase from '../components/home/VideoShowcase';
import { PAGE_SEO } from '../constants/seo';
import { responsiveImage } from '../utils/images';

const Services = () => {
  const { content } = useOutletContext();
  const { services } = usePublicData();
  const loading = false;

  if (!content) return <PageLoader />;

  return (
    <>
      <SEO page="services" />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient opacity-90" />
        <img {...responsiveImage('/images/hero-1672.webp')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" loading="eager" fetchPriority="high" />
        <div className="container-custom relative z-10 text-center px-4">
          <p className="text-teal font-semibold uppercase tracking-[0.3em] text-sm mb-4 animate-fade-in">
            What We Offer
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-6 animate-slide-up">
            {PAGE_SEO.services.h1}
          </h1>
          <p className="text-white text-lg md:text-xl max-w-3xl mx-auto leading-relaxed animate-fade-in">
            From unforgettable wedding receptions to high-energy Sweet 16s, milestone birthdays, and premium private
            events — DJ Adam delivers professional DJ entertainment and complete event services across New Jersey
            and the Tri-State area. Every service is personalized, professionally executed, and designed to create
            moments your guests will talk about for years.
          </p>
        </div>
      </section>

      {/* Services List — one per row, image + text side by side */}
      <section className="bg-white">
        {loading ? (
          <div className="container-custom section-padding space-y-12">
            {[...Array(4)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          services.map((service, index) => {
            const Icon = getServiceIcon(service.icon);
            const imageLeft = index % 2 === 0;

            return (
              <article
                key={service._id}
                id={service.slug}
                className={`border-b border-gray-100 last:border-b-0 ${index % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}
              >
                <div
                  className={`container-custom flex flex-col ${
                    imageLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } items-stretch gap-0 min-h-[420px] lg:min-h-[480px]`}
                >
                  {/* Image — half width, same row as text */}
                  <div className="w-full lg:w-1/2 min-h-[280px] lg:min-h-[480px]">
                    {service.imageUrl ? (
                      <img
                        {...responsiveImage(service.imageUrl, [640, 960, 1280], '(min-width: 1024px) 50vw, 100vw')}
                        alt={service.title}
                        className="w-full h-full min-h-[280px] lg:min-h-[480px] object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[280px] lg:min-h-[480px] bg-navy flex items-center justify-center">
                        <Icon className="text-teal text-6xl opacity-50" />
                      </div>
                    )}
                  </div>

                  {/* Text — half width, same row as image */}
                  <div className="w-full lg:w-1/2 flex items-center px-4 md:px-8 py-10 lg:py-12">
                    <div className="w-full">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-teal flex items-center justify-center flex-shrink-0">
                          <Icon className="text-navy text-xl" />
                        </div>
                        <span className="text-teal text-xs font-bold uppercase tracking-[0.2em]">
                          Service {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-navy uppercase tracking-tight mb-3">
                        {service.title}
                      </h2>
                      <p className="text-teal font-semibold text-base md:text-lg mb-4">{service.shortDescription}</p>
                      <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>

                      {service.features?.length > 0 && (
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                              <FiCheck className="text-teal mt-0.5 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      )}

                      <ServicePlanning slug={service.slug} />

                      <div className="flex flex-col sm:flex-row gap-3">
                        {pathForServiceSlug(service.slug) ? (
                          <Button to={pathForServiceSlug(service.slug)} variant="primary">
                            See our {service.title} service
                          </Button>
                        ) : (
                          <Button to={service.ctaLink || '/contact'} variant="primary">
                            {service.ctaLabel || 'Book This Service'}
                          </Button>
                        )}
                        <Button to="/contact" variant="secondary">
                          Get a Quote
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>

      {/* Links to the dedicated service pages, including Bar and Bat Mitzvah (SEO guide B6) */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-black text-navy mb-8">Explore Our New Jersey Event Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {servicePages.map((page) => (
              <Link key={page.slug} to={`/${page.slug}`} className="block p-6 rounded-2xl border-2 border-gray-100 hover:border-teal text-left card-hover">
                <h3 className="font-black text-navy text-lg mb-2">{page.h1}</h3>
                <span className="text-navy text-sm font-semibold underline">See our {page.navLabel} service →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <VideoShowcase content={content} showCta={false} />

      {/* Bundle CTA */}
      <section className="section-padding bg-navy">
        <div className="container-custom text-center">
          <SectionHeading
            scriptAccent="Save More"
            title="Bundle & Save"
            subtitle="Combine DJ services with photo booth, photography, and videography for complete event coverage — one trusted entertainment company, one seamless experience, and exclusive package pricing."
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
            {[
              { title: 'DJ + Photo Booth', desc: 'Keep the dance floor packed and guests entertained between sets.' },
              { title: 'DJ + Photo + Video', desc: 'Complete coverage of every speech, dance, and magical moment.' },
              { title: 'Full Event Package', desc: 'Everything you need for a flawless, unforgettable celebration.' },
            ].map((pkg) => (
              <div
                key={pkg.title}
                className="bg-navy-light border border-white/10 rounded-2xl p-6 text-left card-hover"
              >
                <h3 className="text-white font-bold uppercase tracking-wide mb-2">{pkg.title}</h3>
                <p className="text-white text-sm">{pkg.desc}</p>
              </div>
            ))}
          </div>
          <Button to="/contact" variant="primary">
            Request a Custom Package <FiArrowRight className="inline ml-1" />
          </Button>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-teal">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-black text-navy uppercase mb-4">
            Ready to Make Your Event Unforgettable?
          </h2>
          <p className="text-navy/80 text-lg max-w-2xl mx-auto mb-8">
            Call or text DJ Adam today — bring the vibe, the voice, and the DJ your event needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={`tel:${PHONE_TEL}`} variant="navy">
              Call or Text DJ Adam Today
            </Button>
            <Button href={`tel:${PHONE_TEL}`} variant="secondary" className="!border-navy !text-navy hover:!bg-navy hover:!text-white !font-black">
              {PHONE_DISPLAY}
            </Button>
            <Button to="/testimonials" variant="secondary" className="!border-navy !text-navy hover:!bg-navy hover:!text-white">
              Read Reviews
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
