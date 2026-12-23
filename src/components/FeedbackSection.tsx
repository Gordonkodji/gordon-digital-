import { Quote } from 'lucide-react';
import { FEEDBACK_ITEMS } from '../data/amponetData';

export function FeedbackSection() {
  return (
    <section className="feedback section-rail" id="feedback">
      <div className="section-heading">
        <div>
          <span className="eyebrow">04 / CUSTOMER FEEDBACK</span>
          <h2>What our customers say</h2>
        </div>
        <p>Trusted by professionals, organizations, and businesses across Koforidua.</p>
      </div>

      <div className="feedback-grid">
        {FEEDBACK_ITEMS.map((item) => (
          <figure className="feedback-card" key={item.author}>
            <Quote className="feedback-mark" size={30} strokeWidth={1.6} />
            <blockquote>
              <p className="feedback-quote">{item.quote}</p>
              <p className="feedback-body">{item.body}</p>
            </blockquote>
            <figcaption className="feedback-author">— {item.author}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
