import React, { useEffect, useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t } = useApp();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B8892D]/40 bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#5A2616] transition-colors duration-150 hover:border-[#C8501E] hover:text-[#C8501E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] dark:border-[#DFB54E]/35 dark:bg-[#151C31] dark:text-[#F5EFE4] dark:hover:border-[#DFB54E]"
      >
        <Download className="h-3.5 w-3.5 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
        <span>{t('ऐप इंस्टॉल करें', 'Install App')}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B8892D]/40 bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#5A2616] transition-colors duration-150 hover:border-[#C8501E] hover:text-[#C8501E] dark:border-[#DFB54E]/35 dark:bg-[#151C31] dark:text-[#F5EFE4]"
        >
          <Download className="h-3.5 w-3.5 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
          <span>{t('होम स्क्रीन पर जोड़ें', 'Add to Home Screen')}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          >
            <div className="w-full max-w-sm rounded-2xl border border-[#B8892D]/40 bg-[#FFFDF9] p-6 shadow-xl dark:border-[#DFB54E]/30 dark:bg-[#151C31]">
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="ios-install-title"
                  className="font-devanagari-serif text-lg font-bold text-[#6B1D1D] dark:text-[#F5EFE4]"
                >
                  {t('iPhone / iPad पर इंस्टॉल करें', 'Install on iPhone / iPad')}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t('बंद करें', 'Close')}
                  className="rounded-lg p-1 text-[#654534] hover:text-[#C8501E] dark:text-[#B8AFA2]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-[#3F2417] dark:text-[#D5CCC0]">
                <li>
                  {t(
                    'Safari टूलबार में Share (साझा करें) बटन पर टैप करें।',
                    'Tap the Share button in the Safari toolbar.'
                  )}
                </li>
                <li>
                  {t(
                    'नीचे स्क्रॉल करें और "Add to Home Screen" चुनें।',
                    'Scroll down and tap "Add to Home Screen".'
                  )}
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-lg bg-[#C8501E] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A63E14] dark:bg-[#DFB54E] dark:text-[#0E1322]"
              >
                {t('समझ गया', 'Got it')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const { t } = useApp();
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-[#B8892D]/50 bg-[#6B1D1D] px-3.5 py-2 text-xs font-medium text-[#FFFDF9] shadow-lg dark:bg-[#1C2540]"
    >
      <WifiOff className="h-3.5 w-3.5 text-[#DFB54E]" aria-hidden="true" />
      <span>{t('ऑफ़लाइन मोड — सहेजा गया डेटा उपलब्ध है', 'Offline mode — cached data active')}</span>
    </div>
  );
}
