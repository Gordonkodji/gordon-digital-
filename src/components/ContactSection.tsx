import { ArrowUpRight, Mail } from 'lucide-react';
import { AMPONET_CONTACT } from '../data/amponetData';

export function ContactSection() {
  return (
    <section className="contact section-rail" id="contact">
      <div>
        <span className="eyebrow">06 / LET’S CONNECT</span>
        <h2>
          Your next project
          <br />
          starts with a conversation<span>.</span>
        </h2>
        <p className="contact-location">
          {AMPONET_CONTACT.locationTitle}
          <br />
          <span>{AMPONET_CONTACT.locationPlace}</span>
        </p>
      </div>

      <div className="contact-details">
        <ArrowUpRight size={42} strokeWidth={1.3} />
        <h3>Talk to Gordon Digital</h3>
        <p>
          Ask us about custom websites, blogs, mobile apps, software &amp;
          system development, IT support &amp; maintenance, graphic design, or a
          monthly care plan.
        </p>
        <div className="contact-actions">
          <a
            className="button wa-button"
            href={AMPONET_CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="contact-group">
          <span className="contact-label">PHONE CALLS</span>
          <div className="contact-links">
            {AMPONET_CONTACT.phones.map((phone) => (
              <a key={phone.href} href={phone.href}>
                {phone.label}
              </a>
            ))}
          </div>
        </div>

        <div className="contact-group">
          <span className="contact-label">WHATSAPP</span>
          <div className="contact-links">
            <a
              href={AMPONET_CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              {AMPONET_CONTACT.whatsappDisplay}
            </a>
            <a className="mail-link" href={`mailto:${AMPONET_CONTACT.email}`}>
              <Mail size={17} />
              {AMPONET_CONTACT.email}
            </a>
          </div>
        </div>
      </div>

      <div className="contact-disclaimer">
        Gordon Digital provides website development, blogs, mobile apps,
        software &amp; system development, IT support &amp; maintenance, and
        graphic design in Koforidua, Eastern Region, Ghana. Project milestones
        and monthly retainer plans are settled conveniently via Mobile Money or
        bank transfer.
      </div>
    </section>
  );
}
