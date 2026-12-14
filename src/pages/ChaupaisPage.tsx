import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { InferenceType, prashnavaliData, toDevanagariDigits } from '../lib/prashnavali';
import { Link } from '../lib/router';
import { useApp } from '../context/AppContext';

function InferenceBadgeText({
  type,
  label,
}: {
  type: InferenceType;
  label: string;
}) {
  if (type === 'shubh') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (type === 'sadharan') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-800 dark:text-rose-300">
      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ChaupaisPage() {
  const { t } = useApp();
  const chaupais = prashnavaliData.chaupais;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-wider text-[#C8501E] dark:text-[#DFB54E]">
          {t('नव चौपाई संग्रह · Ramshalaka Archive', 'Collection of Nine Chaupais')}
        </p>
        <h1 className="font-devanagari-display mt-2 text-3xl text-[#6B1D1D] sm:text-4xl dark:text-[#F5EFE4]">
          {t('सभी नौ चौपाइयाँ', 'All Nine Chaupais')}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#654534] dark:text-[#B8AFA2]">
          {t(
            'रामशलाका प्रश्नावली की समस्त नौ चौपाइयों का पाठ, उनका अर्थ, काण्ड संदर्भ और निष्कर्ष यहाँ पढ़ें।',
            'Explore all nine chaupais of the Ramshalaka Prashnavali with their meanings, Kand references, and spiritual inferences.'
          )}
        </p>
      </header>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {chaupais.map((item, idx) => (
          <div
            key={item.number}
            className="animate-fade-rise"
            style={{ animationDelay: `${idx * 35}ms` }}
          >
            <Link
              to={`/result/${item.number}`}
              className="group flex h-full flex-col justify-between rounded-xl border border-[#B8892D]/35 bg-[#FFFDF9] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#C8501E] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] dark:border-[#DFB54E]/25 dark:bg-[#151C31] dark:hover:border-[#DFB54E]"
            >
              <div>
                {/* Clean unboxed typographic metadata row */}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#C8501E] tabular-nums dark:text-[#DFB54E]">
                    {t(
                      `चौपाई ${toDevanagariDigits(item.number)}`,
                      `Chaupai ${item.number}`
                    )}
                  </span>
                  <InferenceBadgeText
                    type={item.inference.type}
                    label={t(item.inference.labelHi, item.inference.labelEn)}
                  />
                </div>

                <p className="font-devanagari-display mt-3.5 line-clamp-2 text-lg leading-relaxed text-[#291710] dark:text-[#F5EFE4]">
                  {item.lines[0]}
                </p>

                <p className="mt-2.5 text-xs text-[#75503B] dark:text-[#A59C8F]">
                  {t(item.reference.kandHi, item.reference.kandEn)}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#B8892D]/20 pt-3 text-xs font-semibold text-[#C8501E] dark:border-[#DFB54E]/15 dark:text-[#DFB54E]">
                <span>{t('पढ़ें', 'Read')}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
