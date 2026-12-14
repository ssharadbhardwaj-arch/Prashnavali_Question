import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'hi' | 'en';
export type Theme = 'light' | 'dark';

interface AppContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (hi: string, en: string) => string;
  theme: Theme;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('prashnavali-lang');
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'hi';
}

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  try {
    const saved = localStorage.getItem('prashnavali-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('prashnavali-lang', next);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => setLang(lang === 'hi' ? 'en' : 'hi');

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      localStorage.setItem('prashnavali-theme', next);
    } catch {
      // ignore
    }
  };

  const t = (hi: string, en: string) => (lang === 'hi' ? hi : en);

  return (
    <AppContext.Provider value={{ lang, setLang, toggleLang, t, theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
