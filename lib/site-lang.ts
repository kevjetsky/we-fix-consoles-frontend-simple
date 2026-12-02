'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';

export type Lang = 'en' | 'es';

// Shared with the booking page (BookingFlow), so a customer who picks Español
// anywhere keeps it everywhere.
const LANG_KEY = 'wfc-lang';

// Used when the browser won't store anything (private windows).
let chosenInMemory: Lang | null = null;
const listeners = new Set<() => void>();

function readLang(): Lang {
  if (chosenInMemory) return chosenInMemory;
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // ignore
  }
  return /^es\b/i.test(navigator.language || '') ? 'es' : 'en';
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener('storage', onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onChange);
  };
}

// Pages render in English at build time and switch after load.
export function useSiteLang(): [Lang, (next: Lang) => void] {
  const lang = useSyncExternalStore(subscribe, readLang, () => 'en' as Lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const choose = useCallback((next: Lang) => {
    chosenInMemory = next;
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore
    }
    listeners.forEach((listener) => listener());
  }, []);

  return [lang, choose];
}
