import { useState } from 'react';
import { FaPlay } from 'react-icons/fa';

/**
 * Click-to-load YouTube embed (SEO guide B9).
 * Shows only the thumbnail until the visitor clicks, so no YouTube JavaScript
 * loads on page load.
 */
const YouTubeFacade = ({ youtubeId, title }) => {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&autoplay=1`}
        title={title}
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      className="absolute inset-0 w-full h-full group"
      aria-label={`Play video: ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        width="480"
        height="360"
        className="w-full h-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
        <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-teal flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
          <FaPlay className="text-navy text-xl md:text-2xl ml-1" />
        </span>
      </span>
    </button>
  );
};

export default YouTubeFacade;
