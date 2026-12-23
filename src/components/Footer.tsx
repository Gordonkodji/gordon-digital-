import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AMPONET_ASSETS, AMPONET_CONTACT } from '../data/amponetData';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a
          href="/"
          className="brand"
          aria-label="Gordon Digital home"
          onClick={(e) => handleLink(e, '/')}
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
            <span>Gordon Digital</span>
          )}
        </a>
        <p>Build • Fix • Design</p>
        <a
          href={AMPONET_CONTACT.whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Gordon Digital. All rights reserved.</span>
        <div>
          <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')}>
            Privacy policy
          </a>
          <a href="/terms" onClick={(e) => handleLink(e, '/terms')}>
            Terms of service
          </a>
          <a
            href="/delivery-refund"
            onClick={(e) => handleLink(e, '/delivery-refund')}
          >
            Delivery &amp; Refund Policy
          </a>
        </div>
        <span>Koforidua, Eastern Region · Digital, IT &amp; Design Studio</span>
      </div>
    </footer>
  );
}
