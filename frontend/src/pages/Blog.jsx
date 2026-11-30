import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { GUIDES, GUIDES_PATH, guidePath } from '../data/guides';
import { PAGE_SEO, schemaGraph, breadcrumbNode } from '../constants/seo';
import { servicePages } from '../data/servicePages';

/** Blog index at /blog (SEO guide B3). Existing /post/... URLs stay unchanged. */
export default function Blog() {
  const seo = PAGE_SEO.blog;
  return (
    <>
      <SEO
        page="blog"
        schema={schemaGraph(breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]))}
      />
      <section className="bg-navy pt-32 pb-16 text-white">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">{seo.h1}</h1>
          <p className="text-lg leading-relaxed mb-4">
            Planning a wedding, Sweet 16 or Bar or Bat Mitzvah in New Jersey? This blog shares what DJ Adam has learned
            from playing celebrations across the state. You will find practical guides on building your timeline,
            choosing music for the big moments, planning family traditions and the questions to ask before you book any
            DJ.
          </p>
          <p className="text-lg leading-relaxed">
            Every guide is written to help you make clear decisions with your venue and vendors. Use them to prepare
            for your planning calls, then send your date and venue to DJ Adam to talk through your own event.
          </p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-custom grid md:grid-cols-2 gap-8">
          {GUIDES.map((guide) => (
            <article key={guide.slug} className="p-8 rounded-2xl bg-navy/5 border border-gray-100">
              <h2 className="text-2xl font-bold text-navy mb-4">
                <Link to={guidePath(guide)} className="hover:text-teal">{guide.title}</Link>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">{guide.summary}</p>
              <Link to={guidePath(guide)} className="font-bold text-navy underline">Read the guide →</Link>
            </article>
          ))}
        </div>
        <div className="container-custom mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Browse the <Link to={GUIDES_PATH} className="text-navy underline">party DJ planning guides</Link> or explore
            our services:
          </p>
          <nav aria-label="Service pages" className="flex flex-wrap justify-center gap-3">
            {servicePages.map((page) => (
              <Link key={page.slug} to={`/${page.slug}`} className="px-5 py-2.5 rounded-full border border-navy text-navy text-sm font-semibold hover:bg-navy hover:text-white">
                {page.h1}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
