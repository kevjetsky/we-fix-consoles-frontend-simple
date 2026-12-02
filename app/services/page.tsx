'use client';

import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Calendar } from 'lucide-react';
import { ServiceCard } from '@/components/ServiceCard';
import { LangToggle } from '@/components/LangToggle';
import { bookingHref, localCategory, localService, serviceCategories, formatPrice } from '@/lib/services';
import { siteCopy } from '@/lib/site-copy';
import { useSiteLang } from '@/lib/site-lang';

// Builds with a booking API (the beta preview and the live site) link to the
// online booking page; other builds keep the text button.
const BOOKING_ON = Boolean(process.env.NEXT_PUBLIC_BOOKING_API);

function FreeBadge({ label }: { label: string }) {
  return <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs font-bold">{label}</div>;
}

export default function Services() {
  const [lang, setLang] = useSiteLang();
  const t = siteCopy(lang);
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 md:px-10 lg:px-24 justify-between w-full max-w-7xl mx-auto">
          <Link href="/" className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-slate-100">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg md:text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">WE FIX CONSOLES</h2>
          <LangToggle lang={lang} onChange={setLang} />
        </div>
      </header>

      <main className="flex-1 flex flex-col p-4 md:p-10 lg:px-24 pb-32 w-full max-w-7xl mx-auto">
        <div className="mb-6 md:mb-10 text-center md:text-left">
          <h1 className="text-slate-900 dark:text-slate-100 text-[32px] md:text-5xl font-extrabold leading-tight tracking-tight">{t.servicesTitle}</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 md:mt-4 text-sm md:text-lg">{t.servicesIntro}</p>
          {BOOKING_ON && <p className="text-primary font-semibold mt-2 text-sm md:text-base">{t.servicesTapHint}</p>}
        </div>

        {serviceCategories.map((category) => {
          const words = localCategory(category, lang);
          return (
          <section key={category.id} className="mb-8">
            <h2 className={`text-slate-900 dark:text-slate-100 text-lg md:text-xl font-bold ${words.intro ? 'mb-1 md:mb-2' : 'mb-3 md:mb-4'}`}>{words.title}</h2>
            {words.intro && (
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-3 md:mb-4">{words.intro}</p>
            )}
            <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4 lg:gap-6">
              {category.services.map((service) => {
                const local = localService(service, lang);
                return (
                  <ServiceCard
                    key={service.id}
                    href={BOOKING_ON ? bookingHref(service, lang) ?? undefined : undefined}
                    icon={service.icon}
                    title={local.title}
                    description={local.description}
                    price={service.price === 0 ? <FreeBadge label={t.free} /> : formatPrice(service.price)}
                    turnaround={local.turnaround}
                    showTax={service.price > 0}
                    taxLabel={t.tax}
                    titleTruncate={false}
                    descriptionHighlight={service.highlight}
                  />
                );
              })}
            </div>
          </section>
          );
        })}

        <div className="p-5 bg-primary/5 rounded-xl border border-primary/10">
          <div className="flex gap-3 mb-2">
            <ShieldCheck className="icon-pop w-6 h-6 text-primary" />
            <h3 className="text-slate-900 dark:text-slate-100 font-bold">{t.warrantyTitle}</h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {t.warrantyText}
          </p>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 w-full p-4 md:p-8 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-12 pointer-events-none z-40 flex justify-center">
        {BOOKING_ON ? (
          <Link href="/book" className="pointer-events-auto w-full max-w-sm bg-gradient-to-r from-primary via-cyan-400 to-primary animate-gradient-x hover:brightness-110 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98] text-base">
            <Calendar className="w-6 h-6" />
            {t.bookAppointment}
          </Link>
        ) : (
          <a href="sms:+13466674364?body=Hi!%20I%20would%20like%20to%20book%20an%20appointment%20for%20a%20console%20repair." className="pointer-events-auto w-full max-w-sm bg-gradient-to-r from-primary via-cyan-400 to-primary animate-gradient-x hover:brightness-110 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98] text-base">
            <Calendar className="w-6 h-6" />
            {t.bookAppointment}
          </a>
        )}
      </div>
    </div>
  );
}
