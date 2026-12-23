import {
  DELIVERY_REFUND_POLICY,
  PRIVACY_POLICY,
  TERMS_OF_SERVICE,
} from '../data/amponetData';

export type PolicyType = 'privacy' | 'terms' | 'delivery-refund';

interface PolicyPageProps {
  type: PolicyType;
  onBackHome: () => void;
}

export function PolicyPage({ type, onBackHome }: PolicyPageProps) {
  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onBackHome();
  };

  if (type === 'delivery-refund') {
    return (
      <main className="policy section-rail">
        <a className="eyebrow text-link" href="/" onClick={handleBack}>
          ← BACK TO GORDON DIGITAL
        </a>
        <h1>{DELIVERY_REFUND_POLICY.title}</h1>
        <p className="policy-intro">{DELIVERY_REFUND_POLICY.intro}</p>
        <p className="policy-date">{DELIVERY_REFUND_POLICY.lastUpdated}</p>

        {DELIVERY_REFUND_POLICY.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}

        <section>
          <h2>3. Refunds &amp; Cancellations</h2>
          <ul className="policy-list">
            {DELIVERY_REFUND_POLICY.refundBullets.map((item) => (
              <li key={item.label}>
                <strong>{item.label}</strong> {item.text}
              </li>
            ))}
          </ul>
        </section>
      </main>
    );
  }

  const doc = type === 'privacy' ? PRIVACY_POLICY : TERMS_OF_SERVICE;

  return (
    <main className="policy section-rail">
      <a className="eyebrow text-link" href="/" onClick={handleBack}>
        ← BACK TO GORDON DIGITAL
      </a>
      <h1>{doc.title}</h1>
      <p className="policy-intro">{doc.intro}</p>
      <p className="policy-date">{doc.lastUpdated}</p>

      {doc.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </main>
  );
}
