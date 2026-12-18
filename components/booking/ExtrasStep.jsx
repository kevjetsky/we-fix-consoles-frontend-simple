"use client";

// The "While we're there" step of the booking page: extras for the same visit,
// at a lower price than booking them on their own (lib/booking/addOns.js).
import { Check, Minus, Plus } from "lucide-react";
import { formatPrice } from "@/lib/services";
import { ADD_ONS, extrasTotal, pickedList } from "@/lib/booking/addOns";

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
  return (
    <div
      className={`rounded-xl border p-4 transition-all ${
        added ? "border-primary bg-primary/5 ring-2 ring-primary/30 dark:bg-primary/15" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-text-main dark:text-white">{words.name}</div>
          <div className="text-sm text-text-muted dark:text-slate-400 leading-snug">{words.note}</div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-lg font-extrabold text-text-main dark:text-white leading-none">{formatPrice(addOn.price)}</div>
          {addOn.maxQty > 1 && <div className="text-[11px] text-text-muted dark:text-slate-400">{t.extras.each}</div>}
          {addOn.regularPrice > addOn.price && (
            <div className="mt-1 text-xs text-text-muted dark:text-slate-400">
              {t.extras.usually} <s>{formatPrice(addOn.regularPrice)}</s>
            </div>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onChange(added ? 0 : 1)}
        aria-pressed={added}
        className={`mt-3 w-full h-11 rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${
          added ? "bg-primary text-white" : "border border-primary text-primary bg-white dark:bg-slate-800"
        }`}
      >
        {added ? <Check className="w-4 h-4" strokeWidth={3} /> : <Plus className="w-4 h-4" />}
        {added ? t.extras.added : t.extras.add}
      </button>
      {added && addOn.maxQty > 1 && <Stepper t={t} qty={qty} max={addOn.maxQty} onChange={onChange} />}
    </div>
  );
}

// offered: the extras for this repair; picked: { id: qty }; basePrice: the
// repair's "from" price (null when it has none, like the free diagnostic).
export default function ExtrasStep({ t, offered, picked, onPick, basePrice }) {
  const list = pickedList(picked, offered);
  const total = (basePrice || 0) + extrasTotal(list);
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-text-main dark:text-white">{t.extras.title}</h1>
      <p className="text-sm text-text-muted dark:text-slate-400 mt-1 mb-4">{t.extras.sub}</p>
      <div className="space-y-3">
        {offered.map((id) => (
          <ExtraCard key={id} t={t} id={id} qty={picked[id] || 0} onChange={(qty) => onPick(id, qty)} />
        ))}
      </div>
      {list.length > 0 && total > 0 && (
        <p className="mt-4 text-center text-sm font-semibold text-text-main dark:text-white" aria-live="polite">
          {t.extras.total(formatPrice(Math.round(total * 100) / 100))}
        </p>
      )}
    </div>
  );
}
