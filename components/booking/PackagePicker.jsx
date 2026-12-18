"use client";

// "Pick your package": the HDMI repair alone, or with more done while the PS5 is
// already open, each with what it saves (lib/booking/packages.js). The cheapest
// is never pushed: the one picked is the customer's own choice.
import { Check } from "lucide-react";
import { formatPrice } from "@/lib/services";
import { PACKAGES, packageSaving } from "@/lib/booking/packages";

function PackageCard({ t, item, selected, onPick }) {
  const words = t.packages.items[item.id];
  const saving = packageSaving(item);
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onPick(item.id)}
      className={`relative w-full rounded-2xl border p-4 text-left transition-all active:scale-[0.98] ${item.recommended ? "pt-6" : ""} ${
        selected
          ? "border-primary bg-primary/5 ring-2 ring-primary/30 dark:bg-primary/15"
          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/50"
      }`}
    >
      {item.recommended && (
        <span className="absolute -top-3 left-4 rounded-full bg-primary px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white shadow-md shadow-primary/30">
          {t.packages.recommended}
        </span>
      )}
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${
            selected ? "border-primary bg-primary text-white" : "border-slate-300 dark:border-slate-600"
          }`}
        >
          {selected && <Check className="w-3.5 h-3.5" strokeWidth={3.5} />}
        </span>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-text-main dark:text-white">{words.name}</div>
          <ul className="mt-1 space-y-0.5 text-sm text-text-muted dark:text-slate-400">
            {words.parts.map((part) => (
              <li key={part} className="flex gap-1.5">
                <Check className="mt-0.5 w-3.5 h-3.5 shrink-0 text-green-600 dark:text-green-400" strokeWidth={3} />
                <span>{part}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="shrink-0 text-right">
          {saving > 0 && (
            <div className="text-base font-bold text-slate-400 line-through decoration-red-500 decoration-2">{formatPrice(item.separately)}</div>
          )}
          <div className={`text-2xl font-extrabold leading-tight ${saving > 0 ? "text-green-600 dark:text-green-400" : "text-text-main dark:text-white"}`}>
            {formatPrice(item.price)}
          </div>
        </div>
      </div>
      {saving > 0 && (
        <div className="mt-3 rounded-lg bg-green-600 px-3 py-1.5 text-center text-sm font-extrabold text-white">{t.packages.save(formatPrice(saving))}</div>
      )}
    </button>
  );
}

// picked: the package booked now (one of PACKAGES' ids).
export default function PackagePicker({ t, picked, onPick }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-text-main dark:text-white">{t.packages.title}</h2>
      <p className="text-sm text-text-muted dark:text-slate-400 mt-0.5 mb-5">{t.packages.sub}</p>
      <div role="radiogroup" aria-label={t.packages.title} className="space-y-5">
        {PACKAGES.map((item) => (
          <PackageCard key={item.id} t={t} item={item} selected={picked === item.id} onPick={onPick} />
        ))}
      </div>
    </div>
  );
}
