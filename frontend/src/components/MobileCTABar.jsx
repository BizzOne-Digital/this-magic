import { Link } from 'react-router-dom';
import { FiPhone, FiCalendar } from 'react-icons/fi';
import { PHONE_TEL } from '../constants/site';

/** Sticky bottom bar on mobile (SEO guide C4.2). Hidden from lg upward. */
const MobileCTABar = () => (
  <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 shadow-[0_-4px_16px_rgba(0,0,0,0.15)]">
    <a
      href={`tel:${PHONE_TEL}`}
      className="flex items-center justify-center gap-2 py-4 bg-navy text-white font-bold uppercase tracking-wide text-sm"
    >
      <FiPhone /> Call DJ Adam
    </a>
    <Link
      to="/contact#event-inquiry"
      className="flex items-center justify-center gap-2 py-4 bg-teal text-navy font-bold uppercase tracking-wide text-sm"
    >
      <FiCalendar /> Check Your Date
    </Link>
  </div>
);

export default MobileCTABar;
