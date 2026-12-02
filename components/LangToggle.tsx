'use client';

import type { Lang } from '@/lib/site-lang';

// The same pill as the booking page's language switch.
export function LangToggle({ lang, onChange }: { lang: Lang; onChange: (next: Lang) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(lang === 'en' ? 'es' : 'en')}
      lang={lang === 'en' ? 'es' : 'en'}
      className="h-9 px-3 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-semibold text-text-main dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
    >
      {lang === 'en' ? 'Español' : 'English'}
    </button>
  );
}
