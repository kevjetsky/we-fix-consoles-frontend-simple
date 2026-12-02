'use client';

import Link from 'next/link';
import { ChevronDown, MapPin, Star } from 'lucide-react';
import { SERVICE_CITIES } from '@/lib/areas';
import { GOOGLE_RATING, REVIEW_QUOTES } from '@/lib/reviews';
import { siteCopy } from '@/lib/site-copy';
import type { Lang } from '@/lib/site-lang';

const sectionClass = 'px-5 py-6 md:py-10 w-full max-w-4xl mx-auto';
const cardClass = 'rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm';

// The Google rating, a real quote or two, and a link to every review.
export function ReviewsSection({ lang }: { lang: Lang }) {
  const t = siteCopy(lang);
  return (
    <section className={sectionClass}>
      <h3 className="text-xl md:text-2xl font-bold text-text-main dark:text-white mb-4">{t.reviewsTitle}</h3>
      <div className={`${cardClass} p-5 md:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex text-amber-400" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="font-bold text-text-main dark:text-white">{t.reviewsSummary(GOOGLE_RATING.stars, GOOGLE_RATING.count)}</span>
        </div>
        <p className="mt-3 text-sm text-text-muted dark:text-slate-400">{t.reviewsThemes}</p>
        {REVIEW_QUOTES.map((quote) => (
          <figure key={quote.name} className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 p-4">
            {/* Customers' own words, so never translated. */}
            <blockquote lang="en" className="text-text-main dark:text-white font-medium">&ldquo;{quote.text}&rdquo;</blockquote>
            <figcaption className="mt-1 text-sm text-text-muted dark:text-slate-400">{quote.name} · Google</figcaption>
          </figure>
        ))}
        <a
          href={GOOGLE_RATING.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 font-semibold text-primary"
        >
          {t.reviewsAll} →
        </a>
      </div>
    </section>
  );
}

// Questions people would otherwise call or text about. <details> needs no script.
export function FaqSection({ lang }: { lang: Lang }) {
  const t = siteCopy(lang);
  return (
    <section className={sectionClass}>
      <h3 className="text-xl md:text-2xl font-bold text-text-main dark:text-white mb-4">{t.faqTitle}</h3>
      <div className={`${cardClass} divide-y divide-slate-100 dark:divide-slate-800`}>
        {t.faq.map((item) => (
          <details key={item.q} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-text-main dark:text-white [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown className="w-5 h-5 shrink-0 text-text-muted transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-text-muted dark:text-slate-400">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

// The cities in the service area, with the booking page's address check.
export function AreasSection({ lang, bookingOn }: { lang: Lang; bookingOn: boolean }) {
  const t = siteCopy(lang);
  return (
    <section className={sectionClass}>
      <h3 className="text-xl md:text-2xl font-bold text-text-main dark:text-white mb-2">{t.areasTitle}</h3>
      <p className="text-sm text-text-muted dark:text-slate-400 mb-4">{t.areasText}</p>
      <ul className="flex flex-wrap gap-2">
        {SERVICE_CITIES.map((city) => (
          <li
            key={city}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-sm font-medium text-text-main dark:text-white"
          >
            <MapPin className="w-3.5 h-3.5 text-primary" />
            {city}
          </li>
        ))}
      </ul>
      {bookingOn && (
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <p className="text-sm text-text-muted dark:text-slate-400">{t.areasCheck}</p>
          <Link href="/book" className="shrink-0 font-semibold text-primary">
            {t.areasButton} →
          </Link>
        </div>
      )}
    </section>
  );
}
