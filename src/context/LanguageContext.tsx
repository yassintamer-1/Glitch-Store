import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { STORAGE_KEYS } from '../lib/config';
import { translations, type TranslationKey } from '../i18n/translations';
import type { Lang, LocalizedString } from '../types';

interface LanguageContextValue {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
  localize: (value: LocalizedString) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'ar' ? 'ar' : 'en';
  });

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.style.fontFamily = lang === 'ar'
      ? '"Cairo", system-ui, sans-serif'
      : '"Inter", system-ui, sans-serif';
  }, [lang, dir]);

  const value = useMemo<LanguageContextValue>(() => ({
    lang,
    dir,
    setLang: setLangState,
    toggleLang: () => setLangState((l) => (l === 'en' ? 'ar' : 'en')),
    t: (key) => translations[lang][key] ?? translations.en[key] ?? key,
    localize: (v) => v[lang] ?? v.en,
  }), [lang, dir]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
