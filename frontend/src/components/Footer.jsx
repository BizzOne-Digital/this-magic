import { Link } from 'react-router-dom';
import { servicePages } from '../data/servicePages';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { getFacebookProfileUrl, getLogoUrl, LOGO_PATH, PHONE_TEL } from '../constants/site';

const Footer = ({ content }) => {
  const social = content?.social || {};
  const footer = content?.footer || {};
  const contact = content?.contact || {};
  const phone = contact.phone || '732-829-2344';
  const email = contact.email || 'thismagicmomentllc@gmail.com';
  const logoSrc = getLogoUrl(content?.logo?.imageUrl);
  const facebookUrl = getFacebookProfileUrl(social.facebookUrl);

  return (
    <footer className="bg-navy text-white">
      <div className="container-custom mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <Link to="/" className="flex items-center justify-center md:justify-start">
            <div className="bg-white rounded-xl px-4 py-3 inline-flex items-center justify-center">
              <img
                src={logoSrc}
                alt="This Magic Moment — DJ Adam"
                width="405"
                height="184"
                className="h-14 md:h-16 w-auto max-w-[220px] object-contain"
                onError={(e) => {
                  e.currentTarget.src = LOGO_PATH;
                }}
              />
            </div>
          </Link>

          <div className="text-center text-sm text-gray-400">
            <p>{footer.copyright || '© 2026 This Magic Moment. All Rights Reserved.'}</p>
            <p className="mt-1 text-xs">{footer.tagline}</p>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-end">
            <a
              href={social.instagramUrl || 'https://instagram.com/this_magic_moment_nj'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-teal hover:border-teal transition-all"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-teal hover:border-teal transition-all"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Services and planning resources" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {servicePages.map((page) => (
            <Link key={page.slug} to={`/${page.slug}`} className="text-gray-300 hover:text-teal transition-colors">
              {page.title}
            </Link>
          ))}
          <Link to="/blog" className="text-teal hover:text-white underline">Blog</Link>
          <Link to="/blog/categories/party-dj" className="text-teal hover:text-white underline">DJ & Party Planning Guides</Link>
        </nav>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-lg md:text-xl font-bold text-white">
            <a href={`tel:${PHONE_TEL}`} className="hover:text-teal transition-colors">
              {phone}
            </a>
          </p>
          <p className="mt-2 text-base md:text-lg">
            <a href={`mailto:${email}`} className="text-teal hover:text-white transition-colors font-semibold">
              {email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
