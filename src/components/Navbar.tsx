import React, { useState } from 'react';
import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { useApp } from '../context/AppContext';

export function Navbar() {
  const { location } = useRouter();
  const { lang, toggleLang, t, theme, toggleTheme } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', hi: 'प्रश्नावली', en: 'Prashnavali' },
    { to: '/chaupais', hi: 'सभी चौपाइयाँ', en: 'All Chaupais' },
    { to: '/about', hi: 'परिचय', en: 'About' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/' || location.pathname.startsWith('/result/');
    return location.pathname === to;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#B8892D]/25 bg-[#FAF6EE]/92 backdrop-blur-md dark:border-[#DFB54E]/20 dark:bg-[#0E1322]/92">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] dark:focus-visible:ring-[#DFB54E]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B8892D]/50 bg-[#C8501E] font-devanagari-serif text-sm font-bold text-[#FFFDF9] transition-transform duration-150 group-hover:scale-105 dark:border-[#DFB54E]/50 dark:bg-[#DFB54E] dark:text-[#0E1322]"
          >
            ॐ
          </span>
          <span className="font-devanagari-serif text-base font-bold tracking-tight text-[#6B1D1D] sm:text-lg dark:text-[#F5EFE4]">
            {t('श्री राम प्रश्नावली', 'Shri Ram Prashnavali')}
          </span>
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={t('मुख्य नेविगेशन', 'Main Navigation')}
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] rounded ${
                  active
                    ? 'text-[#C8501E] underline decoration-[#B8892D] decoration-2 underline-offset-8 dark:text-[#DFB54E] dark:decoration-[#DFB54E]'
                    : 'text-[#4C2D1F] hover:text-[#C8501E] dark:text-[#D5CCC0] dark:hover:text-[#DFB54E]'
                }`}
              >
                {t(item.hi, item.en)}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language & Theme controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t('भाषा बदलें: English', 'Switch language to Hindi')}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#B8892D]/35 bg-[#FFFDF9] px-3 text-xs font-semibold text-[#5A2616] transition-colors duration-150 hover:border-[#C8501E] hover:text-[#C8501E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] dark:border-[#DFB54E]/30 dark:bg-[#151C31] dark:text-[#F5EFE4] dark:hover:border-[#DFB54E] dark:hover:text-[#DFB54E]"
          >
            <Languages className="h-3.5 w-3.5 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
            <span>{lang === 'hi' ? 'EN' : 'हिन्दी'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? t('लाइट मोड चालू करें', 'Switch to light mode')
                : t('डार्क मोड चालू करें', 'Switch to dark mode')
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B8892D]/35 bg-[#FFFDF9] text-[#5A2616] transition-colors duration-150 hover:border-[#C8501E] hover:text-[#C8501E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] dark:border-[#DFB54E]/30 dark:bg-[#151C31] dark:text-[#DFB54E] dark:hover:border-[#DFB54E]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={t('मोबाइल मेन्यू खोलें या बंद करें', 'Toggle navigation menu')}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B8892D]/35 bg-[#FFFDF9] text-[#5A2616] md:hidden dark:border-[#DFB54E]/30 dark:bg-[#151C31] dark:text-[#F5EFE4]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <nav
          aria-label={t('मोबाइल नेविगेशन', 'Mobile Navigation')}
          className="border-t border-[#B8892D]/20 bg-[#FFFDF9] px-4 py-3 md:hidden dark:border-[#DFB54E]/20 dark:bg-[#13192C]"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? 'bg-[#C8501E]/10 text-[#C8501E] dark:bg-[#DFB54E]/15 dark:text-[#DFB54E]'
                      : 'text-[#4C2D1F] hover:bg-[#F3EAD9]/60 dark:text-[#D5CCC0] dark:hover:bg-[#1C2540]'
                  }`}
                >
                  {t(item.hi, item.en)}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
