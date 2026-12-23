import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PolicyPage, PolicyType } from './components/PolicyPage';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean || '/';
}

function getPolicyType(path: string): PolicyType | null {
  if (path === '/privacy') return 'privacy';
  if (path === '/terms') return 'terms';
  if (path === '/delivery-refund') return 'delivery-refund';
  return null;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string, hash?: string) => {
    const nextPath = normalizePath(path);
    const targetUrl = hash ? `${nextPath === '/' ? '' : nextPath}/#${hash}` : nextPath;

    if (normalizePath(window.location.pathname) !== nextPath || hash) {
      window.history.pushState({}, '', targetUrl);
    }

    setCurrentPath(nextPath);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const policyType = getPolicyType(currentPath);

  useEffect(() => {
    if (policyType === 'privacy') {
      document.title = 'Privacy policy | Gordon Digital';
    } else if (policyType === 'terms') {
      document.title = 'Website terms | Gordon Digital';
    } else if (policyType === 'delivery-refund') {
      document.title = 'Delivery & Refund Policy | Gordon Digital';
    } else {
      document.title = 'Gordon Digital | Build • Fix • Design';
    }
  }, [policyType]);

  return (
    <div id="app-shell">
      <Header currentPath={currentPath} onNavigate={navigate} />
      {policyType ? (
        <PolicyPage type={policyType} onBackHome={() => navigate('/')} />
      ) : (
        <main>
          <Hero />
          <ServicesSection />
          <AboutSection />
          <PricingSection />
          <FeedbackSection />
          <FaqSection />
          <ContactSection />
        </main>
      )}
      <Footer onNavigate={navigate} />
    </div>
  );
}
