import { useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  FileText,
  Globe,
  Headphones,
  Palette,
  ShieldCheck,
  Smartphone,
  Wrench,
  Zap,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/amponetData';

const SERVICE_ICONS: Record<ServiceItem['icon'], typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  'file-text': FileText,
  code: Code2,
  wrench: Wrench,
  palette: Palette,
};

function ServiceCard({ service }: { service: ServiceItem }) {
  const [imgError, setImgError] = useState(false);
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <article className="service-item">
      <div className="service-top">
        <span>{service.number}</span>
        <Icon size={30} strokeWidth={1.5} />
      </div>

      <a
        className="service-thumb"
        href="#contact"
        aria-label={`Get started with ${service.title}`}
      >
        {!imgError ? (
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="service-thumb-fallback">
            <Icon size={24} strokeWidth={1.6} />
            <span>{service.title}</span>
          </div>
        )}
      </a>

      <h3>{service.title}</h3>
      <p>{service.description}</p>

      <div className="service-link">
        <span>{service.tags}</span>
        <a href="#contact" aria-label={`Learn more about ${service.title}`}>
          <ArrowUpRight size={23} />
        </a>
      </div>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section className="services section-rail" id="services">
      <div className="section-heading">
        <div>
          <span className="eyebrow">01 / OUR SERVICES</span>
          <h2>
            Different needs.
            <br />
            One digital studio.
          </h2>
        </div>
        <p>
          From custom websites, mobile apps, and software &amp; system
          development to IT support &amp; maintenance and graphic design,
          <br />
          find the right service to bring your project online.
        </p>
      </div>

      <div className="benefits-strip" aria-label="Gordon Digital service benefits">
        <div>
          <Zap size={21} />
          <span>Websites, apps &amp; custom software</span>
        </div>
        <div>
          <ShieldCheck size={21} />
          <span>Reliable IT support &amp; maintenance</span>
        </div>
        <div>
          <Palette size={21} />
          <span>Custom graphic &amp; brand design</span>
        </div>
        <div>
          <Headphones size={21} />
          <span>Dedicated support &amp; timely delivery</span>
        </div>
      </div>

      <div className="service-grid">
        {SERVICES.map((service) => (
          <ServiceCard key={service.number} service={service} />
        ))}
      </div>

      <div className="plan-note">
        <div>
          <span className="eyebrow">CUSTOM PROJECT &amp; RETAINER</span>
          <h3>Built Around Your Goals.</h3>
          <p>
            Need a website, blog, mobile app, custom software &amp; system, IT
            support &amp; maintenance, or brand design? Tell us what you need
            and get a clear, tailored quote.
          </p>
        </div>
        <a className="text-link" href="#contact">
          Request a project quote <ArrowUpRight size={19} />
        </a>
      </div>
    </section>
  );
}
