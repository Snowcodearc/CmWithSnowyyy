import { FaDiscord, FaTwitter } from 'react-icons/fa';
import { FiArrowRight, FiBarChart2, FiExternalLink, FiGlobe } from 'react-icons/fi';

const LINK_ICONS = {
  website: FiGlobe,
  x: FaTwitter,
  defillama: FiBarChart2,
  discord: FaDiscord,
};

function AtomaExperienceDetails({ experience }) {
  const overview = Array.isArray(experience.overview)
    ? experience.overview
    : [experience.overview || experience.shortDescription].filter(Boolean);
  const gallery = experience.gallery || [];

  return (
    <div
      className="case-study-drawer atoma-detail-drawer"
      onClick={(event) => event.stopPropagation()}
    >
      {/* Overview */}
      <section className="exp-detail-section" aria-labelledby="atoma-overview">
        <h4 id="atoma-overview" className="exp-detail-section-title">
          Overview
        </h4>
        <div className="exp-detail-overview">
          {overview.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Responsibilities */}
      {experience.responsibilities?.length > 0 && (
        <section className="exp-detail-section" aria-labelledby="atoma-responsibilities">
          <h4 id="atoma-responsibilities" className="exp-detail-section-title">
            Responsibilities &amp; Contributions
          </h4>
          <ul className="atoma-responsibilities-grid">
            {experience.responsibilities.map((item, index) => (
              <li key={index} className="atoma-responsibility-item">
                <FiArrowRight size={14} className="accent-arrow" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Official links */}
      {experience.links?.length > 0 && (
        <section className="exp-detail-section" aria-labelledby="atoma-links">
          <h4 id="atoma-links" className="exp-detail-section-title">
            Official Links
          </h4>
          <div className="exp-detail-links-grid">
            {experience.links.map((link) => {
              const Icon = LINK_ICONS[link.id] || FiExternalLink;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="exp-project-link-card"
                  aria-label={link.ariaLabel}
                >
                  <span className="exp-project-link-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="exp-project-link-text">
                    <strong>{link.label}</strong>
                    <small>{link.sublabel}</small>
                  </span>
                  <FiExternalLink size={14} className="atoma-link-ext" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="exp-detail-section exp-detail-section--last" aria-labelledby="atoma-gallery">
          <div className="exp-detail-section-head">
            <h4 id="atoma-gallery" className="exp-detail-section-title">
              Selected Work
            </h4>
            <span className="atoma-gallery-hint">{gallery.length} screenshots from the Atoma community</span>
          </div>
          <div className="atoma-gallery-grid">
            {gallery.map((item) => (
              <figure key={item.id} className="atoma-gallery-card">
                <div className="atoma-gallery-media">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width="1280"
                    height="720"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="atoma-gallery-meta">
                  <span className="atoma-gallery-tag">{item.tag}</span>
                  <h5>{item.title}</h5>
                  <p>{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default AtomaExperienceDetails;
