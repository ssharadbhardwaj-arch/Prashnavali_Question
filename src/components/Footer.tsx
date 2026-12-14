import React, { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { Link } from '../lib/router';
import { useApp } from '../context/AppContext';
import { PWAInstallButton } from './PWAControls';

export function Footer() {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.origin;
    const title = t(
      'श्री राम चरित मानस प्रश्नावली (रामशलाका)',
      'Shri Ram Charit Manas Prashnavali (Ramshalaka)'
    );
    const text = t(
      'सच्चे भाव से प्रभु श्री राम का स्मरण करें और रामशलाका प्रश्नावली से आध्यात्मिक मार्गदर्शन प्राप्त करें:',
      'Remember Prabhu Shri Ram with devotion and seek spiritual guidance through Ramshalaka Prashnavali:'
    );

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch {
        // fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${title}\n${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <footer className="mt-16 border-t border-[#B8892D]/25 bg-[#F3EAD9]/65 py-10 dark:border-[#DFB54E]/20 dark:bg-[#0B0F1C]/85">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="max-w-2xl space-y-2">
            <p className="font-devanagari-serif text-sm font-semibold text-[#6B1D1D] sm:text-base dark:text-[#DFB54E]">
              {t(
                'संदर्भ एवं श्रेय: गोस्वामी तुलसीदास कृत श्रीरामचरितमानस (गीता प्रेस, गोरखपुर)',
                'Credit & Source: Goswami Tulsidas Ji’s Shri Ramcharitmanas (Gita Press, Gorakhpur)'
              )}
            </p>
            <p className="text-xs leading-relaxed text-[#5C3A28] dark:text-[#B8AFA2]">
              {t(
                'अस्वीकरण: यह प्रश्नावली केवल आस्था, भक्ति और आध्यात्मिक मार्गदर्शन हेतु है। यह किसी भी चिकित्सा, विधिक (कानूनी), वित्तीय अथवा पेशेवर सलाह का विकल्प नहीं है।',
                'Disclaimer: This Prashnavali is intended solely for faith, devotion, and spiritual reflection. It is not a substitute for professional medical, legal, financial, or personal advice.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <PWAInstallButton />
            <Link
              to="/about"
              className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#B8892D]/40 bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#5A2616] transition-colors duration-150 hover:border-[#C8501E] hover:text-[#C8501E] dark:border-[#DFB54E]/30 dark:bg-[#151C31] dark:text-[#F5EFE4] dark:hover:border-[#DFB54E]"
            >
              {t('परिचय व नियम', 'About & Credits')}
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#C8501E] px-4 py-2 text-xs font-semibold text-[#FFFDF9] transition-colors duration-150 hover:bg-[#A63E14] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] dark:bg-[#DFB54E] dark:text-[#0E1322] dark:hover:bg-[#CCA23E]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? t('लिंक कॉपी हुआ', 'Link Copied') : t('साझा करें', 'Share')}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#B8892D]/20 pt-4 text-xs text-[#75503B] dark:border-[#DFB54E]/15 dark:text-[#968D80]">
          <span className="font-devanagari-serif font-semibold">
            {t('॥ जय श्री राम ॥', '|| Jai Shri Ram ||')}
          </span>
          <span>
            {t('रामशलाका · १५×१५ पारंपरिक प्रश्नावली', 'Ramshalaka · Traditional 15×15 Grid')}
          </span>
        </div>
      </div>
    </footer>
  );
}
