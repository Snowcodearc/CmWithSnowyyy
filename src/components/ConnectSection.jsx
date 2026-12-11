import { FaDiscord, FaTelegramPlane, FaTwitter } from 'react-icons/fa';
import { FiArrowUpRight, FiMail } from 'react-icons/fi';

/**
 * Contact channels shown in the "Let's Connect" section.
 * Details come from the links already published on this portfolio.
 * `discord` is intentionally absent until the owner supplies the invite/username.
 */
export const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'Email',
    description: 'Best for detailed briefs, decks and longer conversations.',
    handle: 'snowcrypt7@gmail.com',
    href: 'mailto:snowcrypt7@gmail.com',
    icon: FiMail,
    external: false,
    ariaLabel: 'Email SNOWYY at snowcrypt7@gmail.com',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    description: 'The fastest route to me for quick questions and DMs.',
    handle: '@YukiBladen',
    href: 'https://t.me/YukiBladen',
    icon: FaTelegramPlane,
    external: true,
    ariaLabel: 'Message SNOWYY on Telegram',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    description: 'DMs open for collaborations, raids and ecosystem work.',
    handle: '@yukeofx',
    href: 'https://x.com/yukeofx',
    icon: FaTwitter,
    external: true,
    ariaLabel: 'View SNOWYY on X',
  },
];

const ICON_BY_ID = { discord: FaDiscord };

function ConnectCard({ link }) {
  const Icon = link.icon || ICON_BY_ID[link.id] || FiMail;
  const externalProps = link.external ? { target: '_blank', rel: 'noreferrer' } : {};

  return (
    <a className="connect-card" href={link.href} aria-label={link.ariaLabel} {...externalProps}>
      <span className="connect-icon" aria-hidden="true">
        <Icon size={20} />
      </span>

      <span className="connect-body">
        <span className="connect-label">{link.label}</span>
        <span className="connect-description">{link.description}</span>
        <span className="connect-handle">{link.handle}</span>
      </span>

      <span className="connect-arrow" aria-hidden="true">
        <FiArrowUpRight size={18} />
      </span>
    </a>
  );
}

function ConnectSection({ links = CONTACT_LINKS }) {
  return (
    <section id="contact" aria-labelledby="connect-heading">
      <h2 id="connect-heading" className="section-title animate-on-scroll">
        Let&apos;s <span>Connect.</span>
      </h2>
      <p className="connect-intro animate-on-scroll delay-1">
        Have a project, opportunity, or collaboration in mind? Feel free to reach out through any of my channels.
      </p>

      <div className="connect-grid animate-on-scroll delay-2">
        {links.map((link) => (
          <ConnectCard key={link.id} link={link} />
        ))}
      </div>
    </section>
  );
}

export default ConnectSection;
