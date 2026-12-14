import React from 'react';
import { ArrowLeft, BookOpen, ScrollText, ShieldAlert, Sparkles } from 'lucide-react';
import { Link } from '../lib/router';
import { useApp } from '../context/AppContext';

export function AboutPage() {
  const { t } = useApp();

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8501E] hover:underline underline-offset-4 dark:text-[#DFB54E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('प्रश्नावली पर वापस जाएँ', 'Back to Prashnavali')}</span>
        </Link>
      </div>

      <article className="rounded-2xl border border-[#B8892D]/40 bg-[#FFFDF9] p-6 shadow-xs sm:p-10 dark:border-[#DFB54E]/25 dark:bg-[#151C31]">
        <header className="border-b border-[#B8892D]/25 pb-6 text-center dark:border-[#DFB54E]/20">
          <p className="text-xs font-semibold tracking-wider text-[#C8501E] dark:text-[#DFB54E]">
            {t('परिचय · इतिहास · उपयोग विधि', 'History · Biography · Method')}
          </p>
          <h1 className="font-devanagari-display mt-2 text-3xl text-[#6B1D1D] sm:text-4xl dark:text-[#F5EFE4]">
            {t('श्री रामशलाका प्रश्नावली का परिचय', 'About Shri Ramshalaka Prashnavali')}
          </h1>
        </header>

        <div className="mt-8 space-y-8">
          <section className="space-y-2.5">
            <h2 className="flex items-center gap-2 font-devanagari-serif text-lg font-bold text-[#6B1D1D] dark:text-[#DFB54E]">
              <ScrollText className="h-5 w-5 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
              <span>{t('प्रश्नावली का इतिहास', 'History of Ramshalaka')}</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#3B2316] sm:text-[15px] dark:text-[#D5CCC0]">
              {t(
                'श्री रामशलाका प्रश्नावली भारतीय सनातन परंपरा की एक अत्यंत प्रसिद्ध आध्यात्मिक मार्गदर्शन पद्धति है। इसकी रचना गोस्वामी तुलसीदास जी द्वारा रचित महाकाव्य "श्रीरामचरितमानस" की नौ पावन चौपाइयों के आधार पर हुई है। १५×१५ के २२५ कोष्ठकों वाले इस ग्रिड में देवनागरी अक्षरों को इस अद्भुत क्रम में सजाया गया है कि किसी भी अक्षर से आरंभ करके प्रत्येक ९वाँ अक्षर गिनने पर उन नौ चौपाइयों में से एक चौपाई पूर्ण रूप से प्रकट होती है।',
                'Shri Ramshalaka Prashnavali is a revered spiritual guidance tradition rooted in nine sacred chaupais from Goswami Tulsidas Ji’s "Shri Ramcharitmanas". In this 15×15 grid of 225 Devanagari letters, starting from any chosen cell and counting every 9th cell sequentially forms one of the nine traditional chaupais.'
              )}
            </p>
          </section>

          <section className="space-y-2.5 border-t border-[#B8892D]/20 pt-7 dark:border-[#DFB54E]/15">
            <h2 className="flex items-center gap-2 font-devanagari-serif text-lg font-bold text-[#6B1D1D] dark:text-[#DFB54E]">
              <BookOpen className="h-5 w-5 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
              <span>{t('गोस्वामी तुलसीदास जी का परिचय', 'About Goswami Tulsidas Ji')}</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#3B2316] sm:text-[15px] dark:text-[#D5CCC0]">
              {t(
                'गोस्वामी तुलसीदास जी (१६वीं शताब्दी) भक्ति काल के महान संत-कवि और अनन्य रामभक्त थे। उन्होंने लोकभाषा अवधी में "श्रीरामचरितमानस" की रचना कर मर्यादा पुरुषोत्तम श्री राम के आदर्श, करुणा, सत्यनिष्ठा और भक्ति का संदेश जन-जन तक पहुँचाया। उनकी कालजयी चौपाइयाँ आज भी करोड़ों श्रद्धालुओं को जीवन के कठिन क्षणों में धैर्य और दिशा प्रदान करती हैं।',
                'Goswami Tulsidas Ji (16th century) was a monumental saint-poet of the Bhakti tradition. Writing "Shri Ramcharitmanas" in accessible Awadhi verse, he brought the ideals of Maryada Purushottam Shri Ram—devotion, integrity, and compassion—to generations of seekers.'
              )}
            </p>
          </section>

          <section className="space-y-3 border-t border-[#B8892D]/20 pt-7 dark:border-[#DFB54E]/15">
            <h2 className="flex items-center gap-2 font-devanagari-serif text-lg font-bold text-[#6B1D1D] dark:text-[#DFB54E]">
              <Sparkles className="h-5 w-5 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
              <span>{t('उपयोग करने की विधि एवं मर्यादा', 'Method & Spiritual Etiquette')}</span>
            </h2>
            <ol className="list-inside list-decimal space-y-2 text-sm leading-relaxed text-[#3B2316] sm:text-[15px] dark:text-[#D5CCC0]">
              <li>
                {t(
                  'प्रश्नावली देखने से पूर्व मन को शांत करें और श्रद्धाभाव से प्रभु श्री राम का स्मरण करें।',
                  'Calm your mind and remember Prabhu Shri Ram with sincerity before consulting.'
                )}
              </li>
              <li>
                {t(
                  'एक समय में केवल एक ही स्पष्ट, सात्विक और सार्थक प्रश्न मन में रखें।',
                  'Hold a single, clear, and sincere question in your mind.'
                )}
              </li>
              <li>
                {t(
                  'ग्रिड में किसी भी एक अक्षर पर क्लिक करें और प्रकट हुई चौपाई, अर्थ तथा निष्कर्ष पर शांत मन से चिन्तन करें।',
                  'Click any letter in the grid and contemplate the revealed chaupai, meaning, and inference.'
                )}
              </li>
              <li>
                {t(
                  'एक ही प्रश्न के लिए बार-बार प्रश्नावली न देखें; श्रद्धा और धैर्य ही इस परंपरा का आधार हैं।',
                  'Avoid repeating the same question multiple times; faith and patience are the heart of this tradition.'
                )}
              </li>
            </ol>
          </section>

          <section className="space-y-2.5 border-t border-[#B8892D]/20 pt-7 dark:border-[#DFB54E]/15">
            <h2 className="flex items-center gap-2 font-devanagari-serif text-lg font-bold text-[#6B1D1D] dark:text-[#DFB54E]">
              <ShieldAlert className="h-5 w-5 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
              <span>{t('श्रेय, डेटा स्रोत एवं अस्वीकरण', 'Credits, Data Source & Disclaimer')}</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#523222] dark:text-[#B8AFA2]">
              {t(
                'पारंपरिक पाठ-संरचना और संदर्भ हेतु गीता प्रेस, गोरखपुर के श्रीरामचरितमानस संस्करण के प्रति हार्दिक कृतज्ञता। सभी २२५ अक्षर और ९ चौपाइयाँ अलग JSON फ़ाइल (src/data/prashnavali.json) में रखी गई हैं ताकि गीता प्रेस के सत्यापित पाठ को सीधे जोड़ा जा सके। यह वेबसाइट केवल धार्मिक आस्था व सांस्कृतिक संरक्षण हेतु है और किसी भी चिकित्सा, कानूनी या वित्तीय सलाह का विकल्प नहीं है।',
                'Heartfelt gratitude to Gita Press, Gorakhpur’s Shri Ramcharitmanas edition for traditional textual reference. All 225 grid characters and 9 chaupais live in an external JSON file (src/data/prashnavali.json) so verified Gita Press text can be updated cleanly without touching application code. This site is strictly for spiritual reflection and not a substitute for professional advice.'
              )}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
