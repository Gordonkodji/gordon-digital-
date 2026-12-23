import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  HelpCircle,
  Layers,
  Menu,
  MessageSquare,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { AMPONET_ASSETS, AMPONET_CONTACT } from '../data/amponetData';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

const MOBILE_LINKS = [
  {
    label: 'Services & Craft',
    subtitle: 'Websites, apps, blogs, IT & design',
    hash: 'services',
    icon: Briefcase,
  },
  {
    label: 'Who We Are',
    subtitle: 'Meet Gordon Digital in Koforidua',
    hash: 'about',
    icon: Sparkles,
  },
  {
    label: 'Plans & Pricing',
    subtitle: 'Monthly care & single-project options',
    hash: 'pricing',
    icon: Layers,
  },
  {
    label: 'Questions & Info',
    subtitle: 'Quick answers before we start',
    hash: 'faq',
    icon: HelpCircle,
  },
  {
    label: 'Start a Project',
    subtitle: 'Talk to us via WhatsApp, call, or email',
    hash: 'contact',
    icon: MessageSquare,
  },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    setIsOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash?: string
  ) => {
    e.preventDefault();
    close();
    onNavigate('/', hash);
  };

  return (
    <header className="site-header">
      <a
        className="brand"
        href="/"
        aria-label="Gordon Digital home"
        onClick={(e) => handleNavClick(e)}
      >
        {!logoError ? (
          <img
            className="brand-logo"
            src={AMPONET_ASSETS.logo}
            alt="Gordon Digital — Build, Fix, Design"
            referrerPolicy="no-referrer"
            onError={() => setLogoError(true)}
          />
        ) : (
          <span className="brand-wordmark">
            Gordon <span>Digital</span>
          </span>
        )}
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="/#services" onClick={(e) => handleNavClick(e, 'services')}>
          Services &amp; Craft
        </a>
        <a href="/#about" onClick={(e) => handleNavClick(e, 'about')}>
          Who We Are
        </a>
        <a href="/#pricing" onClick={(e) => handleNavClick(e, 'pricing')}>
          Pricing
        </a>
        <a href="/#faq" onClick={(e) => handleNavClick(e, 'faq')}>
          FAQs
        </a>
      </nav>

      <a
        className="header-contact"
        href={AMPONET_CONTACT.whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp <ArrowUpRight size={17} />
      </a>

      <button
        ref={triggerRef}
        type="button"
        className={`menu-toggle${isOpen ? ' is-open' : ''}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      {isOpen && (
        <nav
          id={panelId}
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="mobile-nav-head">
            <span>GORDON DIGITAL MENU</span>
            <span>BUILD • FIX • DESIGN</span>
          </div>

          <div className="mobile-nav-list">
            {MOBILE_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.hash}
                  className="mobile-nav-item"
                  href={`/#${item.hash}`}
                  onClick={(e) => handleNavClick(e, item.hash)}
                >
                  <span className="mobile-nav-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="mobile-nav-copy">
                    <strong>{item.label}</strong>
                    <small>{item.subtitle}</small>
                  </span>
                  <span className="mobile-nav-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              );
            })}
          </div>

          <div className="mobile-nav-foot">
            <a
              className="mobile-nav-cta"
              href={AMPONET_CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={close}
            >
              Chat on WhatsApp <ArrowUpRight size={16} />
            </a>
            <a
              className="mobile-nav-call"
              href={AMPONET_CONTACT.phones[0]?.href ?? 'tel:+233556535797'}
              onClick={close}
            >
              <Phone size={15} /> {AMPONET_CONTACT.whatsappNumber}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
