'use client';

import Link from 'next/link';
import { ArrowRight, CalendarCheck, MessageSquare, ShieldCheck, Truck, Banknote, Cable, Droplets, Sparkles, Facebook, Instagram } from 'lucide-react';
import { ServiceCard } from '@/components/ServiceCard';
import { GoogleReviewButton } from '@/components/GoogleReviewButton';
import { LangToggle } from '@/components/LangToggle';
import { AreasSection, FaqSection, ReviewsSection } from '@/components/SiteSections';
import { bookingHref, getService, formatPrice } from '@/lib/services';
import { siteCopy } from '@/lib/site-copy';
import { useSiteLang } from '@/lib/site-lang';

// Builds with a booking API (the beta preview and the live site) link to the
// online booking page; other builds keep the text button.
const BOOKING_ON = Boolean(process.env.NEXT_PUBLIC_BOOKING_API);

const primaryButton =
  'w-full h-14 bg-gradient-to-r from-primary via-cyan-400 to-primary animate-gradient-x hover:brightness-110 active:scale-[0.98] transition-all text-white rounded-xl font-bold text-base shadow-lg shadow-primary/25 flex items-center justify-center gap-2';
const secondaryButton =
  'w-full h-14 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-[0.98] transition-all text-text-main dark:text-white rounded-xl font-bold text-base flex items-center justify-center gap-2';

export default function Home() {
  const [lang, setLang] = useSiteLang();
  const t = siteCopy(lang);
  // A popular repair opens booking with that service picked (or the price list
  // in builds without booking).
  const repairHref = (id: string) => (BOOKING_ON ? bookingHref(getService(id), lang) ?? '/services' : '/services');

  return (
    <>
      <main className="flex-1 overflow-y-auto scrollbar-hide flex flex-col items-center w-full">
        <div className="w-full max-w-4xl mx-auto px-5 pt-4 flex justify-end">
          <LangToggle lang={lang} onChange={setLang} />
        </div>
        <section className="px-5 pt-4 md:pt-16 pb-10 flex flex-col items-center text-center w-full max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mt-4 mb-4">
            <Truck className="icon-pop-now [--pop-delay:0.15s] w-4 h-4" />
            {t.heroBadge}
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-text-main dark:text-white leading-tight mb-4 tracking-tight">
            WE FIX CONSOLES<br />
            <span className="text-primary">{t.heroLine}</span>
          </h2>
          <p className="text-text-muted dark:text-slate-400 text-base md:text-xl leading-relaxed max-w-[320px] md:max-w-xl mb-8">{t.heroText}</p>
          <div className="flex flex-col md:flex-row w-full max-w-sm md:max-w-2xl gap-3 md:gap-6 justify-center">
            {/* Booking is the main action wherever the build can book. */}
            {BOOKING_ON ? (
              <>
                <Link href="/book" className={primaryButton}>
                  <CalendarCheck className="w-5 h-5" />
                  {t.bookOnline}
                </Link>
                <Link href="/services" className={secondaryButton}>
                  {t.viewServices}
                  <ArrowRight className="w-5 h-5 text-primary" />
                </Link>
              </>
            ) : (
              <>
                <Link href="/services" className={primaryButton}>
                  {t.viewServices}
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a href="sms:+13466674364?body=Hi!%20I'd%20like%20a%20repair%20quote.%20My%20console%20is%20a%20[Console%20Model]%20and%20the%20problem%20is%20[Describe%20Issue]." className={secondaryButton}>
                  <MessageSquare className="w-5 h-5 text-primary" />
                  {t.smsQuote}
                </a>
              </>
            )}
          </div>

          <GoogleReviewButton label={t.rateUs} />
        </section>

        <section className="px-5 py-6 md:py-10 w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="group bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-start gap-3">
              <div className="icon-pop w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center">
                <Truck className="icon-jump w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-text-main dark:text-white">{t.trustDoor}</h3>
                <p className="text-xs text-text-muted dark:text-slate-400 mt-1">{t.trustDoorText}</p>
              </div>
            </div>
            <div className="group bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-start gap-3">
              <div className="icon-pop w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <ShieldCheck className="icon-jump w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-text-main dark:text-white">{t.trustWarranty}</h3>
                <p className="text-xs text-text-muted dark:text-slate-400 mt-1">{t.trustWarrantyText}</p>
              </div>
            </div>
            <div className="group bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-start gap-3 col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-1">
                <div className="icon-pop w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Banknote className="icon-jump w-6 h-6" />
                </div>
                <h3 className="font-bold text-text-main dark:text-white">{t.trustNoFee}</h3>
              </div>
              <p className="text-sm text-text-muted dark:text-slate-400">{t.trustNoFeeText}</p>
            </div>
          </div>
        </section>

        <section className="px-5 py-6 md:py-10 w-full max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4 md:mb-8">
            <h3 className="text-lg md:text-2xl font-bold text-text-main dark:text-white">{t.popular}</h3>
            <Link href="/services" className="text-primary text-sm md:text-base font-semibold hover:text-primary-dark">{t.viewAll}</Link>
          </div>
          <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4 lg:gap-6">
            <ServiceCard
              href={repairHref('hdmi-port')}
              icon={Cable}
              title={t.popularHdmi}
              description={t.popularHdmiText}
              price={formatPrice(getService('hdmi-port').price)}
              turnaround={lang === 'es' ? 'Mismo día' : 'Same Day'}
              taxLabel={t.tax}
              titleTruncate={false}
              descriptionTruncate
            />

            <ServiceCard
              href={repairHref('deep-clean-liquid-metal')}
              icon={Droplets}
              title={t.popularLiquidMetal}
              description={t.popularLiquidMetalText}
              price={formatPrice(getService('deep-clean-liquid-metal').price)}
              turnaround={lang === 'es' ? 'Mismo día' : 'Same Day'}
              taxLabel={t.tax}
              titleTruncate={false}
              descriptionTruncate
            />

            <ServiceCard
              href={repairHref('deep-clean')}
              icon={Sparkles}
              title={t.popularClean}
              description={t.popularCleanText}
              price={formatPrice(getService('deep-clean').price)}
              turnaround={lang === 'es' ? 'Mismo día' : 'Same Day'}
              taxLabel={t.tax}
              descriptionTruncate
            />
          </div>
        </section>

        <ReviewsSection lang={lang} />
        <AreasSection lang={lang} bookingOn={BOOKING_ON} />
        <FaqSection lang={lang} />

        <section className="px-5 py-6 md:py-10 w-full max-w-7xl mx-auto">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-8 md:p-12 border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center shadow-sm">
            <h3 className="text-2xl md:text-4xl font-extrabold text-text-main dark:text-white mb-4">{t.blogTitle}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-lg max-w-2xl mb-8">{t.blogText}</p>
            <Link href="/blog" className="h-12 md:h-14 px-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98] transition-all text-text-main dark:text-white rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-sm">
              {t.blogButton}
              <ArrowRight className="w-5 h-5 text-primary" />
            </Link>
          </div>
        </section>

        <section className="px-5 py-6 md:py-12 w-full max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary to-blue-700 rounded-2xl p-6 md:p-12 text-white text-center shadow-lg shadow-blue-500/20">
            <h3 className="text-xl md:text-3xl font-bold mb-2 md:mb-4">{t.ctaTitle}</h3>
            <p className="text-blue-100 text-sm md:text-lg mb-6 md:mb-8 max-w-xl mx-auto">{t.ctaText}</p>
            {/* Book or text, never a call: the owner can't take calls on jobs. */}
            {BOOKING_ON ? (
              <Link href="/book" className="group w-full md:w-auto md:px-12 h-12 md:h-14 bg-white text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors mx-auto text-base">
                <CalendarCheck className="icon-jump w-5 h-5" />
                {t.ctaBook}
              </Link>
            ) : (
              <a href="sms:+13466674364?body=Hi!%20I'd%20like%20a%20repair%20quote." className="group w-full md:w-auto md:px-12 h-12 md:h-14 bg-white text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors mx-auto text-base">
                <MessageSquare className="icon-jump w-5 h-5" />
                {t.ctaText2}
              </a>
            )}
          </div>
        </section>
      </main>
      <footer className="w-full py-8 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center mt-auto">
        <div className="flex items-center gap-6 mb-4">
          <a href="https://facebook.com/we.fix.consoles" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors" aria-label="Facebook">
            <Facebook className="w-6 h-6" />
          </a>
          <a href="https://instagram.com/we.fix.consoles" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors" aria-label="Instagram">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="https://tiktok.com/@we.fix.consoles" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors" aria-label="TikTok">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
            </svg>
          </a>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 mb-4 text-sm font-medium text-slate-600 dark:text-slate-400">
          <a href="sms:+13466674364" className="hover:text-primary transition-colors">{t.footerText}</a>
          <span className="hidden md:inline text-slate-300 dark:text-slate-700">•</span>
          <a href="mailto:support@we-fix-consoles.com" className="hover:text-primary transition-colors">support@we-fix-consoles.com</a>
        </div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          &copy; {new Date().getFullYear()} We-Fix-Consoles. {t.rights}
        </p>
      </footer>
    </>);
}
