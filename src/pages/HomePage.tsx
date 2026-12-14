import React from 'react';
import { BookOpen, HandHeart, Pointer, Sparkles } from 'lucide-react';
import { Link } from '../lib/router';
import { useApp } from '../context/AppContext';
import { PrashnavaliGrid } from '../components/PrashnavaliGrid';

export function HomePage() {
  const { t } = useApp();

  const steps = [
    {
      numHi: '१',
      numEn: '1',
      icon: HandHeart,
      titleHi: 'शांत मन से प्रश्न का स्मरण करें',
      titleEn: 'Calmly Hold One Question',
      descHi: 'आँखें बंद कर शांत चित्त से अपने एक स्पष्ट प्रश्न का मन में स्मरण करें।',
      descEn: 'Close your eyes and hold one clear question calmly in your mind.',
    },
    {
      numHi: '२',
      numEn: '2',
      icon: Pointer,
      titleHi: 'श्री राम का ध्यान कर अक्षर चुनें',
      titleEn: 'Remember Shri Ram & Click',
      descHi: 'प्रभु श्री राम का स्मरण करते हुए १५×१५ ग्रिड में किसी एक अक्षर पर क्लिक करें।',
      descEn: 'Remembering Prabhu Shri Ram, click any letter in the 15×15 grid.',
    },
    {
      numHi: '३',
      numEn: '3',
      icon: Sparkles,
      titleHi: 'प्रकट हुई चौपाई ही आपका उत्तर है',
      titleEn: 'Receive Chaupai & Meaning',
      descHi: 'प्रकट हुई चौपाई, उसका अर्थ और निष्कर्ष आपके प्रश्न का आध्यात्मिक मार्गदर्शन है।',
      descEn: 'The revealed chaupai, its meaning, and inference offer spiritual guidance.',
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-12">
      {/* हीरो सेक्शन */}
      <section className="animate-fade-rise mx-auto max-w-3xl text-center">
        <div
          aria-hidden="true"
          className="mx-auto mb-3.5 flex h-14 w-14 items-center justify-center rounded-full border border-[#B8892D]/55 bg-[#FFFDF9] font-devanagari-serif text-2xl font-bold text-[#C8501E] shadow-xs dark:border-[#DFB54E]/45 dark:bg-[#151C31] dark:text-[#DFB54E]"
        >
          ॐ
        </div>

        <h1 className="font-devanagari-display text-[clamp(2rem,4.4vw,3.35rem)] leading-[1.2] font-normal text-[#6B1D1D] dark:text-[#F5EFE4]">
          {t('श्री राम चरित मानस प्रश्नावली', 'Shri Ram Charit Manas Prashnavali')}
        </h1>

        <p className="mt-2 text-sm font-medium tracking-wide text-[#C8501E] sm:text-base dark:text-[#DFB54E]">
          {t('Shri Ram Prashnavali · Ramshalaka', 'श्री राम प्रश्नावली · रामशलाका')}
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#523222] sm:text-[15px] dark:text-[#CFC6B8]">
          {t(
            'गोस्वामी तुलसीदास जी द्वारा रचित महाकाव्य "श्रीरामचरितमानस" पर आधारित पारंपरिक रामशलाका प्रश्नावली। सनातन श्रद्धा के साथ प्रभु श्री राम का स्मरण कर ग्रिड से प्राप्त चौपाई जीवन की दुविधाओं में शांत मार्गदर्शन देती है।',
            'Traditional Ramshalaka Prashnavali rooted in Goswami Tulsidas Ji’s epic "Shri Ramcharitmanas". Remembering Prabhu Shri Ram with quiet devotion, the revealed chaupai brings serene spiritual perspective.'
          )}
        </p>
      </section>

      {/* उपयोग विधि (3 Steps) */}
      <section
        aria-labelledby="vidhi-heading"
        className="animate-fade-rise mx-auto mt-8 max-w-5xl sm:mt-10"
        style={{ animationDelay: '70ms' }}
      >
        <h2
          id="vidhi-heading"
          className="font-devanagari-serif mb-4 text-center text-base font-bold text-[#6B1D1D] sm:text-lg dark:text-[#DFB54E]"
        >
          {t('उपयोग विधि · How to Use', 'How to Use · उपयोग विधि')}
        </h2>

        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.numEn}
                className="flex items-start gap-3.5 rounded-xl border border-[#B8892D]/30 bg-[#FFFDF9] p-4 transition-colors duration-150 hover:border-[#C8501E]/45 dark:border-[#DFB54E]/20 dark:bg-[#151C31]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C8501E]/10 text-[#C8501E] dark:bg-[#DFB54E]/15 dark:text-[#DFB54E]">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#3A180E] dark:text-[#F5EFE4]">
                    {t(`${step.numHi}. ${step.titleHi}`, `${step.numEn}. ${step.titleEn}`)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#654534] dark:text-[#B8AFA2]">
                    {t(step.descHi, step.descEn)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* मुख्य 15×15 रामशलाका ग्रिड */}
      <div
        className="animate-fade-rise mt-9 sm:mt-11"
        style={{ animationDelay: '130ms' }}
      >
        <PrashnavaliGrid />
      </div>

      {/* सभी नौ चौपाइयाँ पढ़ें बटन */}
      <div className="mt-9 flex justify-center">
        <Link
          to="/chaupais"
          className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg border border-[#C8501E] bg-[#FFFDF9] px-6 py-3 text-sm font-semibold text-[#C8501E] transition-colors duration-150 hover:bg-[#C8501E] hover:text-[#FFFDF9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] dark:border-[#DFB54E] dark:bg-[#151C31] dark:text-[#DFB54E] dark:hover:bg-[#DFB54E] dark:hover:text-[#0E1322]"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>{t('सभी नौ चौपाइयाँ पढ़ें', 'Read All Nine Chaupais')}</span>
        </Link>
      </div>
    </main>
  );
}
