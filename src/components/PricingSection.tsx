import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  Receipt,
  Sparkles,
} from 'lucide-react';
import { AMPONET_CONTACT, VOUCHER_TIERS } from '../data/amponetData';

export function PricingSection() {
  return (
    <section className="pricing section-rail" id="pricing">
      <div className="section-heading">
        <div>
          <span className="eyebrow">03 / PLANS &amp; PRICING</span>
          <h2>
            Flexible plans for
            <br />
            your digital goals.
          </h2>
        </div>
        <p>
          Pick a package that fits how you work with Gordon Digital.
          <br />
          Launch a website, blog, mobile app, or custom software &amp; system,
          or book IT support &amp; maintenance and graphic design.
        </p>
      </div>

      <div className="pricing-grid">
        <article className="plan-card plan-pay">
          <div className="plan-head">
            <span className="plan-tag">MONTHLY RETAINER</span>
            <Receipt size={30} strokeWidth={1.5} />
          </div>
          <h3>Monthly Digital &amp; IT Care</h3>
          <p className="plan-lede">
            Ongoing monthly care for your websites, blogs, mobile apps, custom
            software, IT support &amp; maintenance, and graphic design
            needs—billed flexibly as your business grows.
          </p>
          <ul className="plan-list">
            <li>Website &amp; blog updates, speed checks, and backups</li>
            <li>Mobile app and software system maintenance</li>
            <li>Priority IT support &amp; maintenance troubleshooting</li>
            <li>Monthly flyers, social graphics, and brand design</li>
            <li>Flexible Mobile Money &amp; Paystack payment</li>
          </ul>
          <a
            className="button button-dark plan-cta"
            href={AMPONET_CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Request monthly plan <ArrowUpRight size={19} />
          </a>
        </article>

        <article className="plan-card plan-voucher">
          <div className="plan-head">
            <span className="plan-tag">PROJECT &amp; ON-DEMAND</span>
            <Layers size={30} strokeWidth={1.5} />
          </div>
          <h3>Single Project &amp; Fast Service</h3>
          <p className="plan-lede">
            Pay once per project or request fast on-demand help. Ideal when you
            need a new build, repair, or design without a monthly commitment.
          </p>
          <div className="voucher-table">
            {VOUCHER_TIERS.map((tier) => (
              <div className="voucher-row" key={tier.duration}>
                <span className="voucher-time">
                  <CheckCircle2 size={15} />
                  {tier.duration}
                </span>
                <span className="voucher-price">{tier.price}</span>
              </div>
            ))}
          </div>
          <div className="voucher-foot">
            <Sparkles size={15} /> Built, fixed &amp; designed in-house
          </div>
          <p className="voucher-custom-option">
            <strong>Special Custom Package:</strong> Contact Gordon Digital for
            a tailored package combining website development, mobile apps, blogs,
            software &amp; system development, IT support &amp; maintenance, or
            graphic design.
          </p>
          <a
            className="button button-dark plan-cta"
            href={AMPONET_CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Start a project <ArrowUpRight size={19} />
          </a>
        </article>
      </div>

      <div className="custom-note">
        <span className="eyebrow">NEED SOMETHING DIFFERENT?</span>
        <p>
          Contact Gordon Digital for your website, blogs, apps, software &amp;
          system development, IT support &amp; maintenance, and graphic design.
        </p>
        <a
          className="text-link"
          href={AMPONET_CONTACT.whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} /> WhatsApp {AMPONET_CONTACT.whatsappNumber}
        </a>
      </div>
    </section>
  );
}
