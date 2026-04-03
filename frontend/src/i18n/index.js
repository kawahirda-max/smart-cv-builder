import React, { createContext, useContext, useState, useEffect } from 'react';
import en from './en';
import ar from './ar';
import ku from './ku';

const translations = { en, ar, ku };

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(null); // null = not selected yet

  useEffect(() => {
    const stored = localStorage.getItem('cvLang');
    if (stored && translations[stored]) {
      setLang(stored);
    }
  }, []);

  useEffect(() => {
    if (!lang) return;
    const isRTL = lang === 'ar' || lang === 'ku';
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.body.className = isRTL ? 'rtl' : 'ltr';
  }, [lang]);

  const selectLang = (l) => {
    setLang(l);
    localStorage.setItem('cvLang', l);
  };

  const t = (key) => {
    const dict = translations[lang] || translations.en;
    return dict[key] !== undefined ? dict[key] : key;
  };

  const isRTL = lang === 'ar' || lang === 'ku';

  return (
    <LangContext.Provider value={{ lang, setLang: selectLang, t, isRTL, translations }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
