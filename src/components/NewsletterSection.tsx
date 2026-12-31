import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { UI_COPY } from '../data/atlasData';
import type { Language } from '../types/atlas';

interface NewsletterSectionProps {
  language: Language;
}

export function NewsletterSection({ language }: NewsletterSectionProps) {
  const copy = UI_COPY[language];
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    try {
      localStorage.setItem('ceylonatlas_newsletter_email', trimmed);
    } catch {
      // ignore storage quota errors
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <section className="py-12 md:py-16 bg-mist-green">
      <div className="max-w-2xl mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-4">
        <h2 className="font-headline text-[26px] md:text-[40px] font-bold leading-tight tracking-[-0.02em] text-deep-jungle-green">
          {copy.newsletterHeading}
        </h2>
        <p className="font-body text-[15px] text-light-on-surface-variant max-w-lg">
          Seasonal monsoon guides, newly mapped waterfalls, and local stories—delivered once a month.
        </p>

        {status === 'subscribed' ? (
          <div className="mt-2 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-pure-white border border-light-outline-variant text-deep-jungle-green font-label text-[14px] font-semibold">
            <CheckCircle2 className="w-4 h-4 text-tropical-emerald" aria-hidden="true" />
            <span>You&apos;re subscribed to the monthly CeylonAtlas dispatch.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-2.5 mt-2" noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-light-outline-variant bg-pure-white px-5 py-3 font-body text-[15px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[15px] font-semibold hover:bg-deep-jungle-green transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="font-body text-[13px] text-red-700" role="alert">
            Please enter a valid email address.
          </p>
        )}
      </div>
    </section>
  );
}
