"use client";

// /book/cancel#t=<token>: the link in the customer's confirmation email. Shows
// the booking and cancels it with one tap. The token stays in the URL fragment
// (never sent to this site's server or analytics) and goes to the booking API
// in a POST body.
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarX2, Check, Loader2, MessageSquare } from "lucide-react";
import { STRINGS, longDayText, windowText } from "@/lib/booking/i18n";
import { ApiError, BOOKING_API, api, smsLink, track } from "@/lib/booking/api";

function savedLang() {
  try {
    const saved = localStorage.getItem("wfc-lang");
    if (saved === "en" || saved === "es") return saved;
  } catch {
    // ignore
  }
  return typeof navigator !== "undefined" && /^es\b/i.test(navigator.language || "") ? "es" : "en";
}

const tokenFromHash = () => {
  try {
    return new URLSearchParams(window.location.hash.replace(/^#/, "")).get("t") || "";
  } catch {
    return "";
  }
};

function Row({ label, children, mono = false }) {
  return (
    <div className="flex gap-3">
      <span className="w-14 shrink-0 text-text-muted dark:text-slate-400">{label}</span>
      <span className={`font-semibold text-text-main dark:text-white ${mono ? "font-mono" : ""}`}>{children}</span>
    </div>
  );
}

export default function CancelBooking() {
  const [lang, setLang] = useState("en");
  const t = STRINGS[lang];
  const c = t.cancel;
  // loading | view | done | error
  const [state, setState] = useState("loading");
  const [booking, setBooking] = useState(null);
  const [problem, setProblem] = useState(""); // a key of t.cancel, or "network"
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");

  const fail = useCallback((error) => {
    if (error instanceof ApiError && error.code === "link_invalid") setProblem("linkInvalid");
    else if (error instanceof ApiError && error.code === "booking_not_found") setProblem("notFound");
    else setProblem("network");
    setState("error");
  }, []);

  const load = useCallback(
    async (linkToken) => {
      setState("loading");
      try {
        const found = await api.manage(linkToken);
        setBooking(found);
        if (found.language === "es" || found.language === "en") setLang(found.language);
        setState(found.status === "cancelled" ? "done" : "view");
      } catch (error) {
        fail(error);
      }
    },
    [fail]
  );

  useEffect(() => {
    setLang(savedLang());
    // Read the link now, and again if only the #t= part changes (another
    // email's link opened in the same tab does not reload the page).
    const open = () => {
      const linkToken = tokenFromHash();
      setToken(linkToken);
      setBooking(null);
      if (!BOOKING_API || !linkToken) {
        setProblem("linkInvalid");
        setState("error");
        return;
      }
      load(linkToken);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [load]);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang;
  }, [lang]);

  async function cancelVisit() {
    setBusy(true);
    try {
      const result = await api.cancel(token);
      setBooking(result);
      setState("done");
      track("booking_cancelled_by_customer");
    } catch (error) {
      if (error instanceof ApiError && error.code === "too_late") {
        setBooking({ ...booking, ...error.body, canCancel: false });
        setState("view");
      } else {
        fail(error);
      }
    } finally {
      setBusy(false);
    }
  }

  const serviceName = booking ? t.services[booking.service]?.name || booking.serviceLabel : "";
  const textHref = smsLink(booking ? t.textBody(booking.bookingId) : t.textBodyBook);

  const summary = booking && (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2 text-sm text-left">
      <Row label={t.when}>
        {longDayText(booking.start, lang)}, {windowText(booking.start, booking.end, t)}
      </Row>
      <Row label={t.where}>{booking.address}</Row>
      <Row label={t.what}>
        {serviceName}
        {booking.device ? ` · ${booking.device}` : ""}
      </Row>
      <Row label={t.bookingId} mono>
        {booking.bookingId}
      </Row>
    </div>
  );

  const textButton = (
    <a href={textHref} className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-text-main dark:text-white flex items-center justify-center gap-2">
      <MessageSquare className="w-4 h-4 text-primary" />
      {c.textUs}
    </a>
  );

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 px-4 h-16 w-full max-w-xl mx-auto">
          <Link href="/" aria-label="We-Fix-Consoles" className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-text-main dark:text-white">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="flex-1 min-w-0 text-base font-bold text-text-main dark:text-white truncate">{c.pageTitle}</div>
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "es" : "en")}
            className="h-9 px-3 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-semibold text-text-main dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t.langToggle}
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-xl mx-auto px-4 pt-6 pb-16">
        {state === "loading" && (
          <div className="flex flex-col items-center gap-3 pt-16 text-text-muted dark:text-slate-400">
            <Loader2 className="w-7 h-7 animate-spin text-primary" />
            <span>{c.loading}</span>
          </div>
        )}

        {state === "view" && booking && (
          <section className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-text-main dark:text-white">{booking.canCancel ? c.title : t.summary}</h1>
              {booking.canCancel && <p className="text-text-muted dark:text-slate-400 mt-1">{c.sub}</p>}
            </div>
            {summary}
            {booking.canCancel ? (
              <>
                <button
                  type="button"
                  onClick={cancelVisit}
                  disabled={busy}
                  className="w-full h-14 rounded-xl font-bold text-base text-white bg-red-600 hover:bg-red-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:active:scale-100"
                >
                  {busy && <Loader2 className="w-5 h-5 animate-spin" />}
                  {busy ? c.cancelling : c.button}
                </button>
                <Link href="/" className="block text-center text-primary font-semibold">
                  {c.keep}
                </Link>
                {booking.canChange && (
                  <Link href={`/book/change#t=${token}`} className="block text-center text-sm text-text-muted dark:text-slate-400 font-semibold underline">
                    {c.changeInstead}
                  </Link>
                )}
              </>
            ) : (
              <>
                <div role="status" className="rounded-xl border px-4 py-3 text-sm bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
                  {c.tooLate}
                </div>
                {textButton}
              </>
            )}
          </section>
        )}

        {state === "done" && booking && (
          <section className="space-y-6">
            <div className="text-center pt-2">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <Check className="w-9 h-9" strokeWidth={3} />
              </div>
              <h1 className="text-3xl font-extrabold text-text-main dark:text-white">{c.doneTitle}</h1>
              <p className="text-text-muted dark:text-slate-400 mt-1">{booking.alreadyCancelled === false ? c.doneSub : c.already}</p>
            </div>
            {summary}
            <Link
              href="/book"
              className="w-full h-14 rounded-xl font-bold text-base text-white bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all shadow-lg shadow-primary/25 flex items-center justify-center"
            >
              {c.bookAgain}
            </Link>
            {textButton}
          </section>
        )}

        {state === "error" && (
          <section className="text-center pt-4 space-y-5">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600">
              <CalendarX2 className="w-8 h-8" />
            </div>
            <p className="text-text-main dark:text-slate-200">{problem === "network" ? t.errors.network : c[problem]}</p>
            {problem === "network" && (
              <button type="button" onClick={() => load(token)} className="text-primary font-semibold">
                {t.errors.retry}
              </button>
            )}
            {textButton}
          </section>
        )}
      </main>
    </div>
  );
}
