import { useState } from 'react';
import { ArrowUpRight, Monitor } from 'lucide-react';
import { AMPONET_ASSETS } from '../data/amponetData';

export function AboutSection() {
  const [flyerError, setFlyerError] = useState(false);

  return (
    <section className="about section-rail" id="about">
      <div className="about-copy">
        <span className="eyebrow">02 / ABOUT GORDON DIGITAL</span>
        <h2>
          More than code.
          <br />
          Built for growth.
        </h2>
        <p>
          Every project opens a door—to a sharper online presence, a faster
          mobile app, a dependable workstation, or visuals people remember.
        </p>
        <p>
          Gordon Digital is your trusted tech partner in Koforidua, delivering
          websites, blogs, mobile apps, software &amp; system development, IT
          support &amp; maintenance, and graphic design.
        </p>
        <p className="about-statement">We Build. We Fix. We Design.</p>
        <a className="text-link" href="#faq">
          Get to know how we work <ArrowUpRight size={19} />
        </a>
      </div>

      <div className="about-image">
        {!flyerError ? (
          <img
            className="flyer-image"
            src={AMPONET_ASSETS.flyer}
            width={640}
            height={640}
            alt="Gordon Digital promotional flyer featuring portrait, website & blog development, mobile apps, software & system development, IT support & maintenance, and graphic design services"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFlyerError(true)}
          />
        ) : (
          <div className="flex aspect-square max-w-[520px] flex-col items-center justify-center rounded bg-[#131c42] p-8 text-center">
            <Monitor size={48} className="mb-4 text-[#ff9f1c]" />
            <p className="text-xl font-semibold text-white">Gordon Digital</p>
            <p className="mt-2 text-sm text-[#c5d4ea]">
              Build • Fix • Design
            </p>
          </div>
        )}
        <div className="image-caption">
          <span>GORDON DIGITAL / BUILD • FIX • DESIGN</span>
          <span>02</span>
        </div>
      </div>
    </section>
  );
}
