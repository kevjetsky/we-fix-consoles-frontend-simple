"use client";

// The "While we're there" step of the booking page: extras for the same visit,
// at a lower price than booking them on their own (lib/booking/addOns.js).
import { Check, Minus, Plus } from "lucide-react";
import { formatPrice } from "@/lib/services";
import { ADD_ONS, extrasSavings, extrasTotal, pickedList } from "@/lib/booking/addOns";

function Stepper({ t, qty, max, onChange }) {
  const button = "flex size-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-text-main dark:text-white disabled:opacity-40";
  return (
    <div className="mt-3 flex items-center justify-between gap-3 border-t border-primary/15 pt-3">
      <span className="text-sm font-semibold text-text-main dark:text-slate-200">{t.extras.howMany}</span>
      <div className="flex items-center gap-3">
        <button type="button" className={button} aria-label={t.extras.fewer} disabled={qty <= 1} onClick={() => onChange(qty - 1)}>
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-5 text-center text-lg font-bold text-text-main dark:text-white" aria-live="polite">
          {qty}
        </span>
        <button type="button" className={button} aria-label={t.extras.more} disabled={qty >= max} onClick={() => onChange(qty + 1)}>
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ExtraCard({ t, id, qty, onChange }) {
  const addOn = ADD_ONS[id];
  const Icon = addOn.icon;
  const added = qty > 0;
  const words = t.extras.items[id];
  const perUnit = addOn.maxQty > 1;
  const saving = addOn.regularPrice > addOn.price ? Math.round((addOn.regularPrice - addOn.price) * 100) / 100 : 0;
  return (
    <div
      className={`relative rounded-2xl border p-4 pt-5 transition-all ${
        added ? "border-primary bg-primary/5 ring-2 ring-primary/30 dark:bg-primary/15" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
      }`}
    >
      {saving > 0 && (
        <span className="absolute -top-3.5 right-4 rounded-full bg-green-600 px-3.5 py-1 text-base font-extrabold text-white shadow-md shadow-green-600/30">
          {perUnit ? t.extras.saveEach(formatPrice(saving)) : t.extras.save(formatPrice(saving))}
        </span>
      )}
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-text-main dark:text-white">{words.name}</div>
          <div className="text-sm text-text-muted dark:text-slate-400 leading-snug">{words.note}</div>
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 px-4 py-3">
        {saving > 0 ? (
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wide text-text-muted dark:text-slate-400">{t.extras.usually}</div>
            <div className="text-2xl font-bold leading-tight text-slate-400 line-through decoration-red-500 decoration-2">{formatPrice(addOn.regularPrice)}</div>
          </div>
        ) : (
          <span />
        )}
        <div className="text-right">
          <div className="text-[11px] font-bold uppercase tracking-wide text-green-700 dark:text-green-400">{t.extras.now}</div>
          <div className="text-4xl font-extrabold leading-none text-green-600 dark:text-green-400">
            {formatPrice(addOn.price)}
            {perUnit && <span className="ml-1 text-sm font-bold">{t.extras.each}</span>}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onChange(added ? 0 : 1)}
        aria-pressed={added}
        className={`mt-3 w-full h-12 rounded-xl font-bold text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${
          added ? "bg-primary text-white" : "border-2 border-primary text-primary bg-white dark:bg-slate-800"
        }`}
      >
        {added ? <Check className="w-5 h-5" strokeWidth={3} /> : <Plus className="w-5 h-5" />}
        {added ? t.extras.added : t.extras.add(formatPrice(addOn.price))}
      </button>
      {added && perUnit && <Stepper t={t} qty={qty} max={addOn.maxQty} onChange={onChange} />}
    </div>
  );
}

// What the picked extras save, big and green, with the visit's total under it.
function SavingsBox({ t, savings, total, className = "" }) {
  if (!(savings > 0) && !(total > 0)) return null;
  return (
    <div className={`rounded-2xl border-2 border-green-500 bg-green-50 dark:bg-green-900/20 px-4 py-3 text-center ${className}`} aria-live="polite">
      {savings > 0 && <div className="text-3xl font-extrabold leading-tight text-green-700 dark:text-green-400">{t.extras.youSave(formatPrice(savings))}</div>}
      {total > 0 && <div className="mt-0.5 text-sm font-semibold text-text-main dark:text-white">{t.extras.total(formatPrice(Math.round(total * 100) / 100))}</div>}
    </div>
  );
}

// offered: the extras for this repair; picked: { id: qty }; basePrice: the
// repair's "from" price (null when it has none, like the free diagnostic);
// baseSaving: what the repair itself saves (an HDMI package), added to "You save".
export default function ExtrasStep({ t, offered, picked, onPick, basePrice, baseSaving = 0 }) {
  const list = pickedList(picked, offered);
  const total = (basePrice || 0) + extrasTotal(list);
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-text-main dark:text-white">{t.extras.title}</h1>
      <p className="text-sm text-text-muted dark:text-slate-400 mt-1 mb-2">{t.extras.sub}</p>
      <div className="space-y-6 pt-4">
        {offered.map((id) => (
          <ExtraCard key={id} t={t} id={id} qty={picked[id] || 0} onChange={(qty) => onPick(id, qty)} />
        ))}
      </div>
      {list.length > 0 && <SavingsBox t={t} savings={Math.round((baseSaving + extrasSavings(list)) * 100) / 100} total={total} className="mt-5" />}
    </div>
  );
}
