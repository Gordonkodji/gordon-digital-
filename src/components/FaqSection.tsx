import { Plus } from 'lucide-react';
import { FAQS } from '../data/amponetData';

export function FaqSection() {
  return (
    <section className="faq section-rail" id="faq">
      <div>
        <span className="eyebrow">05 / GOOD TO KNOW</span>
        <h2>
          A little clarity.
          <br />A lot less guesswork.
        </h2>
        <p>The essentials, before we start your project.</p>
      </div>

      <div className="faq-list">
        {FAQS.map((item, idx) => (
          <details key={item.question}>
            <summary>
              <span className="faq-number">0{idx + 1}</span>
              <span>{item.question}</span>
              <Plus size={19} />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
