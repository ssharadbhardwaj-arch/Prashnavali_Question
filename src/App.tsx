import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { RouterProvider, useRouter } from './lib/router';
import { MandalaBackdrop } from './components/MandalaBackdrop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/PWAControls';
import { HomePage } from './pages/HomePage';
import { ResultPage } from './pages/ResultPage';
import { ChaupaisPage } from './pages/ChaupaisPage';
import { AboutPage } from './pages/AboutPage';
import { toDevanagariDigits } from './lib/prashnavali';

function AppRoutes() {
  const { location } = useRouter();
  const { lang } = useApp();

  const path = location.pathname.replace(/\/+$/, '') || '/';
  const resultMatch = path.match(/^\/result\/(\d+)$/);
  const searchParams = new URLSearchParams(location.search);
  const cellParam = searchParams.get('cell');

  useEffect(() => {
    const baseTitle =
      lang === 'hi'
        ? 'श्री राम चरित मानस प्रश्नावली · Ramshalaka'
        : 'Shri Ram Charit Manas Prashnavali · Ramshalaka';

    if (resultMatch) {
      const num = Number(resultMatch[1]);
      document.title =
        lang === 'hi'
          ? `चौपाई ${toDevanagariDigits(num)} | ${baseTitle}`
          : `Chaupai ${num} | ${baseTitle}`;
    } else if (path === '/chaupais') {
      document.title =
        lang === 'hi'
          ? `सभी नौ चौपाइयाँ | ${baseTitle}`
          : `All Nine Chaupais | ${baseTitle}`;
    } else if (path === '/about') {
      document.title =
        lang === 'hi'
          ? `परिचय व उपयोग विधि | ${baseTitle}`
          : `About & How to Use | ${baseTitle}`;
    } else {
      document.title = baseTitle;
    }
  }, [path, resultMatch, lang]);

  let content: React.ReactNode;
  if (resultMatch) {
    content = <ResultPage chaupaiNumber={Number(resultMatch[1])} cellParam={cellParam} />;
  } else if (path === '/chaupais') {
    content = <ChaupaisPage />;
  } else if (path === '/about') {
    content = <AboutPage />;
  } else {
    content = <HomePage />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <MandalaBackdrop />
      <Navbar />
      <div className="flex-1">{content}</div>
      <Footer />
      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </AppProvider>
  );
}
