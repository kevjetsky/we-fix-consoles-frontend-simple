"use client";

// /book/change#t=<token>: the "Change my time" link in the customer's
// confirmation email. Shows the visit, lets them pick a new day and window
// (checked against the route like a new booking, without their own visit in
// the way), holds it, and moves the visit with one tap. The current visit
// stays booked until then. The token stays in the URL fragment, like /book/cancel.
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarClock, Check, Clock, Loader2, MessageSquare } from "lucide-react";
import { STRINGS, dayText, houstonToday, longDateText, longDayText, monthDayText, windowText } from "@/lib/booking/i18n";
import { ApiError, BOOKING_API, api, smsLink, track } from "@/lib/booking/api";

const JOB_MINUTES = 60;
const endOf = (startIso) => new Date(new Date(startIso).getTime() + JOB_MINUTES * 60000).toISOString();
const sameInstant = (a, b) => new Date(a).getTime() === new Date(b).getTime();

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

function addDays(dateString, n) {
  const at = new Date(`${dateString}T12:00:00Z`);
  at.setUTCDate(at.getUTCDate() + n);
  return at.toISOString().slice(0, 10);
}

// Why a visit can't be moved, as a key of t.change.
function refusalOf(booking) {
  if (booking.status === "cancelled") return "cancelled";
  if (!booking.canCancel) return "tooLate";
  if (booking.changesLeft === 0) return "limit";
  return "cannot";
}

const CHOICE =
  "rounded-xl border-2 text-left transition-all active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/50";

export default function ChangeBooking() {
  const [lang, setLang] = useState("en");
  const t = STRINGS[lang];
  const c = t.change;
  // loading | view | time | confirm | done | refused | error
  const [state, setState] = useState("loading");
  const [booking, setBooking] = useState(null);
  const [token, setToken] = useState("");
  const [problem, setProblem] = useState("");
  const [days, setDays] = useState(null);
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState(null);
  const [hold, setHold] = useState(null);
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");

  const fail = useCallback((error) => {
    if (error instanceof ApiError && error.code === "link_invalid") setProblem("linkInvalid");
    else if (error instanceof ApiError && error.code === "booking_not_found") setProblem("notFound");
    else setProblem("network");
    setState("error");
  }, []);

  const load = useCallback(
    async (linkToken) => {
      setState("loading");
      setHold(null);
      setNotice("");
      try {
        const found = await api.manage(linkToken);
        setBooking(found);
        if (found.language === "es" || found.language === "en") setLang(found.language);
        if (!found.canChange) {
          setState("refused");
          return;
        }
        setState("view");
        setDays(null);
        setDays(await api.days(found.areaToken));
      } catch (error) {
        fail(error);
      }
    },
    [fail]
  );

  useEffect(() => {
    setLang(savedLang());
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

  // The area token lasts 30 minutes; a customer who waits longer gets a fresh one.
  const expired = (error) => error instanceof ApiError && error.code === "area_token_invalid";

  async function openDay(day) {
    setDate(day);
    setSlots(null);
    setNotice("");
    setState("time");
    try {
      const found = await api.slots(booking.areaToken, day, hold?.holdId);
      // Their current window is not a change.
      setSlots(found.filter((slot) => !sameInstant(slot.start, booking.start)));
    } catch (error) {
      if (expired(error)) load(token);
      else fail(error);
    }
  }

  async function pickSlot(slot) {
    setBusy(slot.start);
    setNotice("");
    try {
      const held = await api.hold({ areaToken: booking.areaToken, start: slot.start, replaceHoldId: hold?.holdId || "" });
      setHold(held);
      setState("confirm");
    } catch (error) {
      if (expired(error)) load(token);
      else if (error instanceof ApiError && error.code === "slot_taken") {
        setNotice(t.slotTaken);
        setSlots((error.body.slots || []).filter((s) => !sameInstant(s.start, booking.start)));
      } else fail(error);
    } finally {
      setBusy("");
    }
  }

  async function backToTimes() {
    if (hold) api.release({ areaToken: booking.areaToken, holdId: hold.holdId }).catch(() => {});
    setHold(null);
    openDay(date);
  }

  async function confirmMove() {
    setBusy("confirm");
    try {
      const moved = await api.change(token, hold.holdId);
      setBooking({ ...booking, ...moved });
      setHold(null);
      setState("done");
      track("booking_changed_by_customer");
    } catch (error) {
      setHold(null);
      if (error instanceof ApiError && (error.code === "hold_expired" || error.code === "slot_taken")) {
        setNotice(c.expired);
        openDay(date);
      } else if (error instanceof ApiError && ["booking_cancelled", "too_late", "change_limit", "cannot_change"].includes(error.code)) {
        setBooking({ ...booking, ...error.body });
        setState("refused");
      } else if (expired(error)) load(token);
      else fail(error);
    } finally {
      setBusy("");
    }
  }

  const today = houstonToday();
  const relativeDay = (d) => (d === today ? t.today : d === addDays(today, 1) ? t.tomorrow : "");
  const serviceName = booking ? t.services[booking.service]?.name || booking.serviceLabel : "";
  const textHref = smsLink(booking ? t.textBody(booking.bookingId) : t.textBodyBook);

  const when = (start, end) => `${longDayText(start, lang)}, ${windowText(start, end, t)}`;
  const summary = booking && (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2 text-sm text-left">
      <div className="flex gap-3">
        <span className="w-16 shrink-0 text-text-muted dark:text-slate-400">{state === "done" ? t.when : c.current}</span>
        <span className="font-semibold text-text-main dark:text-white">{when(booking.start, booking.end)}</span>
      </div>
      {hold && (
        <div className="flex gap-3">
          <span className="w-16 shrink-0 text-primary font-semibold">{c.newTime}</span>
          <span className="font-bold text-primary">{when(hold.start, endOf(hold.start))}</span>
        </div>
      )}
      <div className="flex gap-3">
        <span className="w-16 shrink-0 text-text-muted dark:text-slate-400">{t.where}</span>
        <span className="font-semibold text-text-main dark:text-white">{booking.address}</span>
      </div>
      <div className="flex gap-3">
        <span className="w-16 shrink-0 text-text-muted dark:text-slate-400">{t.what}</span>
        <span className="font-semibold text-text-main dark:text-white">
          {serviceName}
          {booking.device ? ` · ${booking.device}` : ""}
        </span>
      </div>
    </div>
  );

  const textButton = (
    <a href={textHref} className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-text-main dark:text-white flex items-center justify-center gap-2">
      <MessageSquare className="w-4 h-4 text-primary" />
      {c.textUs}
    </a>
  );

  const noticeBox = notice && (
    <div role="status" className="rounded-xl border px-4 py-3 text-sm bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
      {notice}
    </div>
  );

  const dayGrid =
    days === null ? (
      <div className="grid grid-cols-2 gap-2.5">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-[74px] rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
        ))}
      </div>
    ) : days.length === 0 ? (
      <div className="space-y-4">
        <div className="rounded-xl border px-4 py-3 text-sm bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200">{t.noDays}</div>
        {textButton}
      </div>
    ) : (
      <div className="grid grid-cols-2 gap-2.5">
        {days.map((day) => {
          const special = relativeDay(day.date);
          return (
            <button key={day.date} type="button" disabled={day.free === 0} onClick={() => openDay(day.date)} className={`${CHOICE} p-4`}>
              <div className="font-bold text-text-main dark:text-white">{special || dayText(day.date, lang)}</div>
              <div className="text-sm">
                {special && <span className="text-text-muted dark:text-slate-400">{monthDayText(day.date, lang)} · </span>}
                <span className={day.free === 0 ? "text-slate-400" : "text-green-600 dark:text-green-400"}>{day.free === 0 ? t.full : t.openCount(day.free)}</span>
              </div>
            </button>
          );
        })}
      </div>
    );

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 px-4 h-16 w-full max-w-xl mx-auto">
          {state === "time" || state === "confirm" ? (
            <button
              type="button"
              onClick={state === "confirm" ? backToTimes : () => setState("view")}
              aria-label={c.back}
              className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-text-main dark:text-white"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          ) : (
            <Link href="/" aria-label="We-Fix-Consoles" className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-text-main dark:text-white">
              <ArrowLeft className="w-6 h-6" />
            </Link>
          )}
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
              <h1 className="text-2xl font-extrabold text-text-main dark:text-white">{c.title}</h1>
              <p className="text-text-muted dark:text-slate-400 mt-1">{c.sub}</p>
            </div>
            {summary}
            {noticeBox}
            <h2 className="text-lg font-bold text-text-main dark:text-white">{c.pickDay}</h2>
            {dayGrid}
            {booking.changesLeft <= 2 && <p className="text-xs text-text-muted dark:text-slate-400">{c.changesLeft(booking.changesLeft)}</p>}
            <Link href={`/book/cancel#t=${token}`} className="block text-center text-sm text-red-600 font-semibold">
              {c.cancelInstead}
            </Link>
          </section>
        )}

        {state === "time" && booking && (
          <section className="space-y-4">
            <div>
              <h1 className="text-2xl font-extrabold text-text-main dark:text-white">{t.timeTitle}</h1>
              <p className="text-sm font-semibold text-primary mt-1">
                {relativeDay(date) ? `${relativeDay(date)} · ` : ""}
                {longDateText(date, lang)}
              </p>
            </div>
            {noticeBox}
            {slots === null ? (
              <div className="space-y-2.5">
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} className="h-14 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
                ))}
              </div>
            ) : slots.length === 0 ? (
              <div className="space-y-4">
                <div className="rounded-xl border px-4 py-3 text-sm bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200">{t.fullyBooked}</div>
                <button type="button" onClick={() => setState("view")} className="w-full h-12 rounded-xl border border-primary text-primary font-bold">
                  {t.pickAnotherDay}
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {slots.map((slot) => (
                  <button key={slot.start} type="button" disabled={Boolean(busy)} onClick={() => pickSlot(slot)} className={`${CHOICE} w-full px-4 py-4 flex items-center gap-3`}>
                    <Clock className="w-5 h-5 text-primary shrink-0" />
                    <span className="flex-1 font-bold text-text-main dark:text-white">{windowText(slot.start, endOf(slot.start), t)}</span>
                    {busy === slot.start && (
                      <span className="flex items-center gap-1 text-sm text-primary">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {t.holding}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {state === "confirm" && booking && hold && (
          <section className="space-y-5">
            <h1 className="text-2xl font-extrabold text-text-main dark:text-white">{c.confirmTitle}</h1>
            {summary}
            <button
              type="button"
              onClick={confirmMove}
              disabled={busy === "confirm"}
              className="w-full h-14 rounded-xl font-bold text-base text-white bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 disabled:opacity-60 disabled:active:scale-100"
            >
              {busy === "confirm" && <Loader2 className="w-5 h-5 animate-spin" />}
              {busy === "confirm" ? c.moving : c.confirm}
            </button>
            <button type="button" onClick={backToTimes} className="block w-full text-center text-primary font-semibold">
              {t.pickAnotherDay}
            </button>
          </section>
        )}

        {state === "done" && booking && (
          <section className="space-y-6">
            <div className="text-center pt-2">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-600">
                <Check className="w-9 h-9" strokeWidth={3} />
              </div>
              <h1 className="text-3xl font-extrabold text-text-main dark:text-white">{c.doneTitle}</h1>
              <p className="text-text-muted dark:text-slate-400 mt-1">{c.doneSub}</p>
            </div>
            {summary}
            {textButton}
          </section>
        )}

        {state === "refused" && booking && (
          <section className="space-y-5">
            <h1 className="text-2xl font-extrabold text-text-main dark:text-white">{t.summary}</h1>
            {summary}
            <div role="status" className="rounded-xl border px-4 py-3 text-sm bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
              {c[refusalOf(booking)]}
            </div>
            {booking.status === "cancelled" ? (
              <Link href="/book" className="w-full h-14 rounded-xl font-bold text-base text-white bg-primary flex items-center justify-center">
                {t.cancel.bookAgain}
              </Link>
            ) : null}
            {textButton}
          </section>
        )}

        {state === "error" && (
          <section className="text-center pt-4 space-y-5">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600">
              <CalendarClock className="w-8 h-8" />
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
