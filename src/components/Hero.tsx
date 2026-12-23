import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export function Hero() {
  const [videoError, setVideoError] = useState(false);
  const [bgError, setBgError] = useState(false);

  return (
    <section className="hero">
      <div className="hero-digital-bg" aria-hidden="true">
        {!videoError ? (
          <video
            className="hero-bg-video"
            src="/assets/gordon/hero-tech-bg.mp4"
            poster="/assets/aistudio/IMG_4092_ddc736bf.jpeg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={() => setVideoError(true)}
          />
        ) : (
          !bgError && (
            <img
              className="hero-bg-image"
              src="/assets/aistudio/IMG_4092_ddc736bf.jpeg"
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBgError(true)}
            />
          )
        )}
        <div className="hero-video-sheen" />
        <div className="hero-video-glow" />
        <div className="hero-video-sparks">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="hero-bg-scrim" />
      </div>

      <div className="hero-topline">
        <span>
          <span className="topline-accent" aria-hidden="true" />
          BUILD • FIX • DESIGN
        </span>
        <span>WEB. APPS. SOFTWARE. IT. GRAPHICS.</span>
      </div>

      <div className="hero-main">
        <h1>
          Smart Tech
          <br />
          <span>Always</span>
          <br />
          built to last.
        </h1>
      </div>

      <div className="hero-bottom">
        <div>
          <p>
            Gordon Digital - Your Trusted Tech Partner in Koforidua.
            <br className="desktop-break" /> Websites, Blogs, Mobile Apps,
            Software &amp; System Development, IT Support &amp; Maintenance &amp;
            Graphic Design. We Build. We Fix. We Design.
          </p>
          <a className="button button-dark" href="#services">
            Explore our services <ArrowUpRight size={20} />
          </a>
        </div>

        <a className="scroll-link" href="#services">
          <span>THERE’S MORE BELOW</span>
          <ArrowDown size={24} />
        </a>
      </div>

      <div className="hero-footnote">
        <span>01 — WE BUILD. WE FIX. WE DESIGN.</span>
        <span>DIGITAL &amp; IT SERVICES</span>
      </div>
    </section>
  );
}
