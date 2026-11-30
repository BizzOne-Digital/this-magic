import SEO from '../components/SEO';
import Button from '../components/Button';
import { PHONE_TEL, PHONE_DISPLAY } from '../constants/site';

/** Shown after a successful inquiry (SEO guide C4.1). noindex and not in the sitemap. */
const ThankYou = () => (
  <>
    <SEO
      title="Thank You | This Magic Moment"
      description="Thank you for contacting This Magic Moment. DJ Adam will get back to you within 24 hours."
      noindex
    />
    <section className="pt-40 pb-24 bg-white">
      <div className="container-custom max-w-2xl text-center px-4">
        <h1 className="text-4xl md:text-5xl font-black text-navy mb-6">Thank You. We Got Your Request.</h1>
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          DJ Adam will review your event details and get back to you within 24 hours, usually the same day.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mb-10">Need an answer sooner? Call or text us directly.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={`tel:${PHONE_TEL}`} variant="primary">
            Call {PHONE_DISPLAY}
          </Button>
          <Button to="/" variant="secondary">
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default ThankYou;
