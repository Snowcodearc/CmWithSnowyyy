import { useEffect, useState } from 'react';
import {
  FaTwitter,
  FaTelegramPlane,
  FaDiscord,
  FaCode,
  FaMobileAlt,
  FaEnvelope,
  FaRobot,
  FaRegFileAlt,
  FaTasks,
  FaHandshake,
  FaUserTie,
  FaLightbulb,
  FaPalette,
  FaComments
} from 'react-icons/fa';
import { FiArrowRight, FiTrendingUp, FiSun, FiMoon, FiTarget, FiShield, FiBarChart, FiZap } from 'react-icons/fi';
import FeaturedAtomaExperience from './components/FeaturedAtomaExperience';
import ConnectSection from './components/ConnectSection';

const THEME_STORAGE_KEY = 'theme';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [isVietdogeOpen, setIsVietdogeOpen] = useState(false);
  const [isEvofrogOpen, setIsEvofrogOpen] = useState(false);
  const [isTrumpOpen, setIsTrumpOpen] = useState(false);
  const [isAriOpen, setIsAriOpen] = useState(false);
  const [isHumanityOpen, setIsHumanityOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F7FAFC' : '#102C40');
    }
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleSystemThemeChange = (event) => {
      try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return;
      } catch {
        // Ignore storage access errors
      }
      setTheme(event.matches ? 'light' : 'dark');
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '50px' });

    // Use a tiny timeout to ensure DOM paints completely before observing
    const timer = setTimeout(() => {
      const hiddenElements = document.querySelectorAll('.animate-on-scroll, .animate-scale');
      hiddenElements.forEach((el) => observer.observe(el));

      // Failsafe: instantly show hero section so it never gets stuck invisible
      document.querySelectorAll('#hero .animate-on-scroll, #hero .animate-scale, .profile-card').forEach(el => {
        el.classList.add('visible');
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Atmospheric Technical Background Layers */}
      <div className="bg-backdrop" aria-hidden="true">
        <div className="bg-ambient" />
        <div className="bg-grid" />
        <svg className="bg-geometry" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          {/* Large top-right concentric geometric arcs */}
          <circle cx="1290" cy="120" r="420" stroke="var(--geo-stroke)" strokeWidth="1" />
          <circle cx="1290" cy="120" r="350" stroke="var(--geo-cyan)" strokeWidth="1" />
          <circle cx="1290" cy="120" r="280" stroke="var(--geo-accent)" strokeWidth="1" strokeDasharray="6 10" />
          {/* Architectural diagonal axis */}
          <line x1="940" y1="0" x2="1440" y2="500" stroke="var(--geo-stroke)" strokeWidth="1" />
          {/* Lower-left geometric frame & inner cyan/navy arcs */}
          <rect x="-120" y="540" width="440" height="440" transform="rotate(-18 100 760)" stroke="var(--geo-stroke)" strokeWidth="1" />
          <circle cx="140" cy="760" r="230" stroke="var(--geo-cyan)" strokeWidth="1" />
          <circle cx="140" cy="760" r="180" stroke="var(--geo-stroke)" strokeWidth="1" strokeDasharray="4 8" />
          {/* Subtle precision crosshair markers */}
          <path d="M576 192V208M568 200H584" stroke="var(--geo-accent)" strokeWidth="1.2" />
          <path d="M1152 672V688M1144 680H1160" stroke="var(--geo-accent)" strokeWidth="1.2" />
        </svg>
        <div className="bg-grain" />
      </div>

      <div className="app-container">
        {/* Left Column: Sticky Profile */}
        <aside className="left-column">
          <div className="profile-card">
            {/* Decorative Dashed Line / Element */}
            <div className="decorative-dashed"></div>

            <div className="profile-image-container">
              {/* Premium generated avatar for SNOWYY */}
              <img src="/AptosPenguin.png" alt="SNOWYY - Certified CM" />
            </div>

            <h1 className="profile-name">SNOWYY</h1>
            <p className="profile-role">Certified CM & Ambassador</p>

            <p className="profile-bio">
              Specializing in dynamic ecosystem growth, moderating high-volume servers, and fostering loyal holder communities across the Web3 landscape.
            </p>

            <div className="social-links">
              <a href="https://x.com/yukeofx" target="_blank" rel="noreferrer" className="social-link" aria-label="X (Twitter)">
                <FaTwitter size={20} />
              </a>
              <a href="https://t.me/YukiBladen" target="_blank" rel="noreferrer" className="social-link" aria-label="Telegram">
                <FaTelegramPlane size={20} />
              </a>
              <a href="mailto:snowcrypt7@gmail.com" className="social-link" aria-label="Email">
                <FaEnvelope size={20} />
              </a>

              <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-pressed={theme === 'light'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <span className="theme-toggle-icon">
                  {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
                </span>
                <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Right Column: Scrollable Content */}
        <main className="right-column">

          {/* Section 1: Hero */}
          <section id="hero">
            <h2 className="hero-text animate-on-scroll">
              WEB3 COMMUNITY<br />
              <span className="hero-outline-text">MANAGER & AMBASSADOR</span>
            </h2>
            <p className="hero-subtitle animate-on-scroll delay-1">
              Need a high-performance CM to scale your project? I help Web3 brands grow active communities, increase engagement, and build loyal ecosystems.
            </p>

            <div className="animate-on-scroll delay-2" style={{ marginBottom: '4rem' }}>
              <a href="#contact" className="btn-submit" style={{ textDecoration: 'none', width: 'auto', padding: '1rem 2.75rem' }}>
                Let's Work Together <FiArrowRight />
              </a>
            </div>

            <div className="stats-grid animate-on-scroll delay-2">
              <div className="stat-item">
                <h4>+3 Years</h4>
                <p>Experience</p>
              </div>
              <div className="stat-item">
                <h4>+10</h4>
                <p>Communities Managed</p>
              </div>
              <div className="stat-item">
                <h4>+100%</h4>
                <p>Dedication</p>
              </div>
            </div>

            <div className="feature-cards">
              <div className="feature-card animate-scale delay-1">
                <FiTrendingUp size={36} className="icon-color" style={{ marginBottom: '1.5rem' }} />
                <h3>Community Growth Strategy</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Fostering organic growth and high engagement in decentralized spaces.</p>
              </div>
              <div className="feature-card animate-scale delay-2">
                <FaMobileAlt size={36} className="icon-color" style={{ marginBottom: '1.5rem' }} />
                <h3>Brand Ambassadorship</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Representing and advocating for Web3 brands to build trust and presence.</p>
              </div>
            </div>
          </section>

          {/* Section 2: Services */}
          <section id="services">
            <h2 className="section-title animate-on-scroll">Expert <span>Services</span></h2>

            <div className="service-grid">
              <div className="feature-card animate-on-scroll delay-1">
                <FiZap size={32} className="icon-color" style={{ marginBottom: '1.5rem' }} />
                <h3>Community Growth</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>Strategic member acquisition and ecosystem expansion through organic networking.</p>
                <ul style={{ listStyleType: 'none', padding: 0, fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Holder conversion funnels</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Organic cross-pollination</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Ecosystem partnerships</li>
                </ul>
              </div>

              <div className="feature-card animate-on-scroll delay-2">
                <FiTarget size={32} className="icon-color" style={{ marginBottom: '1.5rem' }} />
                <h3>Engagement Strategy</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>Turning quiet observers into active advocates through tiered activities.</p>
                <ul style={{ listStyleType: 'none', padding: 0, fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Daily interactive games/tasks</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> AMA hosting & moderation</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Community culture building</li>
                </ul>
              </div>

              <div className="feature-card animate-on-scroll delay-3">
                <FiShield size={32} className="icon-color" style={{ marginBottom: '1.5rem' }} />
                <h3>Mod & Security</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>24/7 multi-timeframe coverage ensuring a clean, positive environment.</p>
                <ul style={{ listStyleType: 'none', padding: 0, fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Advanced bot configuration</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> FUD management & neutralization</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Scammer prevention protocols</li>
                </ul>
              </div>

              <div className="feature-card animate-on-scroll delay-4">
                <FaTwitter size={32} className="icon-color" style={{ marginBottom: '1.5rem' }} />
                <h3>X Management</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>Growing brand authority and impressions through tactical content.</p>
                <ul style={{ listStyleType: 'none', padding: 0, fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Meta-relevant hook writing</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Narrative arc development</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Engagement farming (Organic)</li>
                </ul>
              </div>

              <div className="feature-card animate-on-scroll delay-1 service-card-wide">
                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: '1 1 300px' }}>
                    <FiBarChart size={32} className="icon-color" style={{ marginBottom: '1.5rem' }} />
                    <h3>Marketing Strategy</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>End-to-end tactical planning for launches, airdrops, and major milestones.</p>
                  </div>
                  <div style={{ flex: '1 1 300px' }}>
                    <ul className="service-list-grid">
                      <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Airdrop campaign logic</li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Influencer briefing</li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Launch phase moderation</li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiArrowRight size={14} className="accent-arrow" /> Retention analytics</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Experience */}
          <section id="experience">
            <h2 className="section-title animate-on-scroll">My <span>Experience</span></h2>

            <FeaturedAtomaExperience />

            <div
              className="case-study-card animate-on-scroll delay-1"
              onClick={() => setIsVietdogeOpen(!isVietdogeOpen)}
            >
              <div className="case-study-accent-bar"></div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem', marginBottom: '2rem' }}>
                <div>
                  <h3 style={{ fontSize: '2.5rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>$VIETDOGE</h3>
                  <p className="case-study-subtitle">Community Manager & Admin on BSC • 2025</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href="https://x.com/VietDogeToken" target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="social-link" aria-label="$VIETDOGE on X">
                    <FaTwitter size={20} />
                  </a>
                  <a href="https://t.me/+4Q2lFMAFrFhmZWFl" target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="social-link" aria-label="$VIETDOGE on Telegram">
                    <FaTelegramPlane size={20} />
                  </a>
                </div>
              </div>

              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: isVietdogeOpen ? '3rem' : '1rem', lineHeight: '1.8' }}>
                $VIETDOGE is a coin forged from the chaos of past crypto crashes. It’s all about turning members into real supporters 🫡.
              </p>

              <div className="case-study-toggle" style={{ marginBottom: isVietdogeOpen ? '2.5rem' : '0' }}>
                <FiTrendingUp />
                <span>{isVietdogeOpen ? 'Click to hide Proof of Work' : 'Click to view Proof of Work'}</span>
              </div>

              {isVietdogeOpen && (
                <div className="case-study-drawer">
                  <div style={{ height: 'auto', maxHeight: '400px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)', marginBottom: '2rem' }}>
                    <img src="/vietdoge.png" alt="Vietdoge Stats Screen" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div className="metric-box">
                      <p className="metric-label">Before Joining</p>
                      <h4 className="metric-value">216 <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>msgs/day</span></h4>
                    </div>
                    <div className="metric-box metric-box--accent">
                      <p className="metric-label metric-label--accent">✅ First Day</p>
                      <h4 className="metric-value metric-value--accent">734 <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>msgs</span></h4>
                    </div>
                    <div className="metric-box metric-box--secondary">
                      <p className="metric-label metric-label--accent">✅ Day 2</p>
                      <h4 className="metric-value metric-value--accent">1,905 <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>msgs</span></h4>
                    </div>
                  </div>

                  <h4 style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Beyond the metrics:</h4>
                  <ul style={{ listStyleType: 'none', padding: 0, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Grew community X (Twitter) account from 500 to 7,000+ followers organically.</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Increased engagement by 880% in daily active messages within 48 hours.</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Maintained a 95%+ daily active user retention rate with targeted daily activities.</li>
                  </ul>
                </div>
              )}
            </div>

            <div
              className="case-study-card case-study-card--featured animate-on-scroll delay-2"
              onClick={() => setIsEvofrogOpen(!isEvofrogOpen)}
            >
              <div className="case-study-accent-bar"></div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '2.5rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>$EVOFROG</h3>
                  <p className="case-study-subtitle">First Admin on SUI • 2025</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href="https://x.com/Evofrogsui" target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="social-link" aria-label="$EVOFROG on X">
                    <FaTwitter size={20} />
                  </a>
                  <a href="https://t.me/Evofrogsui" target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="social-link" aria-label="$EVOFROG on Telegram">
                    <FaTelegramPlane size={20} />
                  </a>
                </div>
              </div>

              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: isEvofrogOpen ? '2rem' : '1rem' }}>
                This isn’t just any project; it’s an evolutionary frog journey from <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>Froakie</span> to <span style={{ color: 'var(--accent-ink)', fontWeight: 600 }}>Frogadier</span> to <span style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>Greninja</span>.
              </p>

              <div className="case-study-toggle" style={{ marginBottom: isEvofrogOpen ? '2rem' : '0' }}>
                <FiTrendingUp />
                <span>{isEvofrogOpen ? 'Click to hide Proof of Work' : 'Click to view Proof of Work'}</span>
              </div>

              {isEvofrogOpen && (
                <div className="case-study-drawer" style={{ marginTop: '1.5rem' }}>
                  <div style={{ height: 'auto', maxHeight: '400px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)', marginBottom: '2rem' }}>
                    <img src="/evofrog.png" alt="Evofrog Admin Screen" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <h4 style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Key Contributions:</h4>
                  <ul style={{ listStyleType: 'none', padding: 0, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Oversaw day-to-day operations across EVOFROG community channels.</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Ensured smooth communication and member engagement.</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Supported growth initiatives by keeping the community informed and aligned.</li>
                  </ul>
                </div>
              )}
            </div>

            <div className="list-container">
              <div
                className="case-study-card case-study-card--compact animate-on-scroll delay-3"
                onClick={() => setIsTrumpOpen(!isTrumpOpen)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>Trump Farm Airdrop</h3>
                  <span className="case-study-badge">360K+ Members</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Role: Admin • 2024</p>

                <div className="case-study-toggle">
                  <FiTrendingUp />
                  <span>{isTrumpOpen ? 'Click to hide Proof of Work' : 'Click to view Proof of Work'}</span>
                </div>

                {isTrumpOpen && (
                  <div className="case-study-drawer" style={{ marginTop: '2rem', paddingTop: '1.5rem' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>Managed large-scale community operations for the Trump Farm Airdrop, one of the biggest 360K+ Facebook communities in the space.</p>
                    <ul style={{ listStyleType: 'none', padding: 0, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Managed 360k+ member communities effectively during peak traffic periods.</li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Handled 5,000+ daily inquiries while maintaining strict communication standards.</li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Increased positive engagement by 200% alongside a massive token airdrop.</li>
                    </ul>
                  </div>
                )}
              </div>

              <div
                className="case-study-card case-study-card--compact"
                onClick={() => setIsAriOpen(!isAriOpen)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>Ari Wallet Community Support</h3>
                  <span className="case-study-badge">180K+ Members</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Role: Community Manager • 2024</p>

                <div className="case-study-toggle">
                  <FiTrendingUp />
                  <span>{isAriOpen ? 'Click to hide Proof of Work' : 'Click to view Proof of Work'}</span>
                </div>

                {isAriOpen && (
                  <div className="case-study-drawer" style={{ marginTop: '2rem', paddingTop: '1.5rem' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>Managed daily moderation and member support within a large-scale Web3 community of over 180K+ members.</p>
                    <ul style={{ listStyleType: 'none', padding: 0, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Managed 180k+ member communities while enforcing high security guidelines.</li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Increased community engagement by 180% via streamlined onboarding processes.</li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Resolved 1,000+ technical inquiries monthly with a &lt;5 minute average response time.</li>
                    </ul>
                  </div>
                )}
              </div>

              <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <a href="/Snowyyy_CV_Resume.pdf" download="Snowyyy_CV_Resume.pdf" className="btn-outline-accent">
                  See Full Experience <FiArrowRight />
                </a>
              </div>
            </div>
          </section>

          {/* Section: Volunteer Experience */}
          <section id="volunteer">
            <h2 className="section-title">Voluntary <span>Experience</span></h2>
            <div className="list-container">
              <div
                className="case-study-card case-study-card--compact"
                onClick={() => setIsHumanityOpen(!isHumanityOpen)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>Humanity Protocol Fan Community</h3>
                  <span className="case-study-badge">156K+ Members</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Role: Community Moderator • 2024</p>

                <div className="case-study-toggle">
                  <FiTrendingUp />
                  <span>{isHumanityOpen ? 'Click to hide Proof of Work' : 'Click to view Proof of Work'}</span>
                </div>

                {isHumanityOpen && (
                  <div className="case-study-drawer" style={{ marginTop: '2rem', paddingTop: '1.5rem' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>Supported the management and engagement of a rapidly growing Web3 fan community.</p>
                    <ul style={{ listStyleType: 'none', padding: 0, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Actively managed 156k+ member communities with zero downtime.</li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FiArrowRight className="accent-arrow" /> Increased engagement metrics by 250% over a 3-month continuous span.</li>
                    </ul>
                  </div>
                )}
              </div>

              {[
                {
                  role: "CM Volunteer",
                  company: "Lock In Dog",
                  date: "2023",
                  desc: "Helped maintain a friendly and organized environment. Contributed to day-to-day tasks as needed."
                },
                {
                  role: "CM Volunteer",
                  company: "Dog With Crown",
                  date: "2023",
                  desc: "Volunteered to gain hands-on experience in Web3 community building and engagement. Interacted with community members, kept chats active, and maintained a positive environment."
                }
              ].map((item, idx) => (
                <div className="list-item" key={idx}>
                  <div className="list-item-content">
                    <h3>{item.role}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <p style={{ fontWeight: '600' }}>{item.company}</p>
                      {item.highlight && <span className="case-study-badge" style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem' }}>{item.highlight}</span>}
                    </div>
                    {item.desc && <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.8rem', lineHeight: '1.6' }}>{item.desc}</p>}
                  </div>
                  <div className="list-item-meta">
                    <span className="list-item-date">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Certifications */}
          <section id="certifications">
            <h2 className="section-title">My <span>Credentials</span></h2>
            <div
              className="case-study-card case-study-card--static"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '2rem',
                marginBottom: 0
              }}
            >
              <div style={{ flex: '1 1 400px' }}>
                <p className="case-study-subtitle" style={{ fontSize: '0.95rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>FeverBee Certificate</p>
                <h3 style={{ fontSize: '2.2rem', color: 'var(--text-main)', marginBottom: '0.5rem', lineHeight: '1.2' }}>Successful Community Management</h3>
                <p style={{ color: 'var(--text-muted)' }}>Issued by Richard Millington • April 20, 2025</p>

                <div style={{ marginTop: '1.5rem' }}>
                  <a href="/CM_FeverBee.jpg" download="FeverBee_Certificate.jpg" className="btn-outline-accent" style={{ padding: '0.65rem 1.25rem' }}>
                    Download Certificate <FiArrowRight />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Skills & Tools */}
          <section id="skills-tools">
            <h2 className="section-title animate-on-scroll">Other <span>Skills</span></h2>
            <div className="skills-grid animate-on-scroll delay-1" style={{ marginBottom: '4rem' }}>
              {[
                "Management", "Negotiation", "Leadership",
                "Critical Thinking", "Creativity", "Communication"
              ].map((skill, idx) => (
                <div className="skill-card" key={idx}>
                  {skill === "Management" ? <FaTasks size={32} /> :
                    skill === "Negotiation" ? <FaHandshake size={32} /> :
                      skill === "Leadership" ? <FaUserTie size={32} /> :
                        skill === "Critical Thinking" ? <FaLightbulb size={32} /> :
                          skill === "Creativity" ? <FaPalette size={32} /> :
                            skill === "Communication" ? <FaComments size={32} /> :
                              <FaCode size={32} />}
                  <span>{skill}</span>
                </div>
              ))}
            </div>

            <h2 className="section-title animate-on-scroll">My <span>Tools</span></h2>
            <div className="skills-grid animate-on-scroll delay-1">
              {[
                "Telegram", "Discord", "Twitter/X",
                "Google Docs", "Notion", "AI Agents"
              ].map((tool, idx) => (
                <div className="skill-card" key={idx}>
                  {tool === "Google Docs" ? <FaRegFileAlt size={32} /> :
                    tool === "Notion" ? <FaRegFileAlt size={32} /> :
                      tool === "AI Agents" ? <FaRobot size={32} /> :
                        tool === "Twitter/X" ? <FaTwitter size={32} /> :
                          tool === "Discord" ? <FaDiscord size={32} /> :
                            tool === "Telegram" ? <FaTelegramPlane size={32} /> :
                              <FaCode size={32} />}
                  <span>{tool}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Telegram POW */}
          <section id="telegram-pow">
            <h2 className="section-title animate-on-scroll">Live <span>Proof of Work</span></h2>
            <div className="list-container animate-on-scroll delay-1">
              <a
                href="https://t.me/+Q4W-0JI5S_4yYWY8"
                target="_blank"
                rel="noreferrer"
                className="list-item list-item--pow"
                style={{ textDecoration: 'none' }}
              >
                <div className="list-item-content">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.8rem' }}>
                    <FaTelegramPlane size={24} className="icon-color" />
                    <h3 style={{ margin: 0 }}>Telegram POW Channel</h3>
                  </div>
                  <p>Join my live Proof of Work channel! Here, you can see real-time updates on my daily community management highlights, moderation logs, and impact across top Web3 ecosystems.</p>
                </div>
                <div className="list-item-meta">
                  <div className="list-item-arrow">
                    <FiArrowRight size={20} />
                  </div>
                </div>
              </a>
            </div>
          </section>

          {/* Section 6: Social Proof & Vouches */}
          <section id="vouches">
            <h2 className="section-title animate-on-scroll">Social Proof & <span>Vouches</span></h2>

            <div className="vouch-grid animate-on-scroll delay-1">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <div key={num} className="vouch-image-container" style={{ minHeight: 'auto' }}>
                  <img
                    src={`/Testimonial ${num}.jpg`}
                    alt={`Testimonial ${num}`}
                    className="vouch-img"
                  />
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <p className="animate-on-scroll delay-2 vouch-caption">
                <i>Verified screenshots from past founders, mods, and community wins.</i>
              </p>
            </div>
          </section>

          {/* Section 7: Let's Connect */}
          <ConnectSection />

          {/* Footer */}
          <footer>
            <p>Designed and Built by SNOWYY</p>
          </footer>

        </main>
      </div>
    </>
  );
}

export default App;
