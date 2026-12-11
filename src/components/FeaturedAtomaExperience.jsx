import { useEffect, useRef, useState } from 'react';
import { FiChevronDown, FiTrendingUp } from 'react-icons/fi';
import { ATOMA_EXPERIENCE } from '../data/atomaExperience';
import AtomaLogo from './AtomaLogo';
import AtomaExperienceDetails from './AtomaExperienceDetails';

function FeaturedAtomaExperience({ experience = ATOMA_EXPERIENCE }) {
  const cardRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  // Reveal state lives in React: the page's global observer adds `visible`
  // imperatively, and any re-render here (opening the drawer) would strip it
  // and leave the card blurred and invisible.
  const [isVisible, setIsVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const element = cardRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '50px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const toggle = () => setIsOpen((prev) => !prev);

  const handleKeyDown = (event) => {
    // Only the card itself toggles; keys pressed on a link inside the drawer
    // belong to that link.
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      className={`atoma-compact-card animate-on-scroll delay-1${isVisible ? ' visible' : ''}${isOpen ? ' is-open' : ''}`}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      aria-label={`${experience.company} experience. ${isOpen ? 'Click to hide details' : 'Click to view details'}`}
      aria-expanded={isOpen}
    >
      <div className="case-study-accent-bar" />

      <div className="atoma-compact-header">
        <div className="atoma-identity">
          <AtomaLogo size="md" />
          <div>
            <div className="atoma-badges-row">
              {experience.featuredLabel && (
                <span className="atoma-featured-pill">{experience.featuredLabel}</span>
              )}
              <span className="atoma-timeline-pill">
                <span className="atoma-timeline-dot" aria-hidden="true" />
                {experience.duration}
              </span>
            </div>
            <h3 className="atoma-compact-company">{experience.company}</h3>
            <p className="case-study-subtitle">{experience.role}</p>
          </div>
        </div>

        <a
          href={experience.websiteUrl}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => event.stopPropagation()}
          className="atoma-website-chip"
          aria-label={`${experience.company} website`}
        >
          {experience.websiteDisplay || experience.websiteUrl}
        </a>
      </div>

      <p className="atoma-compact-summary">{experience.shortDescription}</p>

      {experience.metrics?.length > 0 && (
        <div className="atoma-compact-metrics-wrap">
          {experience.metricsLabel && (
            <span className="exp-protocol-badge">{experience.metricsLabel}</span>
          )}
          <div className="atoma-compact-metrics">
            {experience.metrics.map((metric) => (
              <div key={metric.id} className="atoma-compact-stat">
                <span className="atoma-compact-stat-label">{metric.label}</span>
                <strong className="atoma-compact-stat-value">{metric.value}</strong>
              </div>
            ))}
          </div>
          {experience.metricsNote && (
            <p className="atoma-metrics-note">{experience.metricsNote}</p>
          )}
        </div>
      )}

      <div className="case-study-toggle atoma-card-toggle">
        <FiTrendingUp aria-hidden="true" />
        <span>{isOpen ? 'Click to hide Proof of Work' : 'Click to view Proof of Work'}</span>
        <FiChevronDown
          size={16}
          className={`atoma-toggle-chevron${isOpen ? ' is-open' : ''}`}
          aria-hidden="true"
        />
      </div>

      {isOpen && <AtomaExperienceDetails experience={experience} />}
    </div>
  );
}

export default FeaturedAtomaExperience;
