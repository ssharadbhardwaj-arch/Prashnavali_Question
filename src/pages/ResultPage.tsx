import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Flame,
  MessageCircle,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  getAdjacentChaupaiNumbers,
  getChaupaiByNumber,
  getNinthStepSequence,
  InferenceType,
  toDevanagariDigits,
} from '../lib/prashnavali';
import { downloadChaupaiCardImage } from '../lib/exportCard';
import { Link } from '../lib/router';
import { useApp } from '../context/AppContext';

interface ResultPageProps {
  chaupaiNumber: number;
  cellParam: string | null;
}

type DetailTab = 'meaning' | 'reference' | 'inference';

function InferenceIcon({ type }: { type: InferenceType }) {
  if (type === 'shubh') {
    return <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />;
  }
  if (type === 'sadharan') {
    return <Clock className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />;
  }
  return <AlertTriangle className="h-4 w-4 text-rose-700 dark:text-rose-400" aria-hidden="true" />;
}

function getInferenceTextClass(type: InferenceType): string {
  if (type === 'shubh') return 'text-emerald-800 dark:text-emerald-300';
  if (type === 'sadharan') return 'text-amber-800 dark:text-amber-300';
  return 'text-rose-800 dark:text-rose-300';
}

export function ResultPage({ chaupaiNumber, cellParam }: ResultPageProps) {
  const { lang, t } = useApp();
  const chaupai = getChaupaiByNumber(chaupaiNumber);

  const parsedCell = cellParam !== null && cellParam !== '' ? Number(cellParam) : null;
  const hasValidCell =
    parsedCell !== null && Number.isInteger(parsedCell) && parsedCell >= 0 && parsedCell < 225;

  const [activeTab, setActiveTab] = useState<DetailTab>('meaning');
  const [meaningLang, setMeaningLang] = useState<'hi' | 'en'>(lang);
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setMeaningLang(lang);
  }, [lang]);

  useEffect(() => {
    setActiveTab('meaning');
    setCopied(false);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [chaupaiNumber]);

  if (!chaupai) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-devanagari-serif text-2xl font-bold text-[#6B1D1D] dark:text-[#F5EFE4]">
          {t('यह चौपाई उपलब्ध नहीं है', 'Chaupai Not Found')}
        </h1>
        <p className="mt-2 text-sm text-[#654534] dark:text-[#B8AFA2]">
          {t(
            'कृपया १ से ९ के बीच किसी चौपाई का चयन करें या पुनः प्रश्नावली पर लौटें।',
            'Please choose a chaupai between 1 and 9, or return to the Prashnavali grid.'
          )}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="rounded-lg bg-[#C8501E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A63E14] dark:bg-[#DFB54E] dark:text-[#0E1322]"
          >
            {t('प्रश्नावली पर जाएँ', 'Go to Prashnavali')}
          </Link>
          <Link
            to="/chaupais"
            className="rounded-lg border border-[#B8892D]/40 px-5 py-2.5 text-sm font-semibold text-[#6B1D1D] dark:text-[#F5EFE4]"
          >
            {t('सभी चौपाइयाँ', 'All Chaupais')}
          </Link>
        </div>
      </main>
    );
  }

  const sequence = hasValidCell ? getNinthStepSequence(parsedCell) : null;
  const { prev, next } = getAdjacentChaupaiNumbers(chaupai.number);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappText = [
    '॥ श्री राम चरित मानस प्रश्नावली ॥',
    `चौपाई ${toDevanagariDigits(chaupai.number)}:`,
    ...chaupai.lines,
    '',
    `अर्थ: ${chaupai.meaningHi}`,
    `निष्कर्ष (${chaupai.inference.labelHi}): ${chaupai.inference.summaryHi}`,
    '',
    shareUrl,
  ].join('\n');
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleToggleAudio = async () => {
    if (!chaupai.audioUrl) return;
    if (!audioRef.current) {
      audioRef.current = new Audio(chaupai.audioUrl);
      audioRef.current.onended = () => setIsPlaying(false);
    }
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* ऊपरी एक्शन व पृष्ठ संकेतक */}
      <div className="no-print mb-6 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B8892D]/40 bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#5A2616] transition-colors duration-150 hover:border-[#C8501E] hover:text-[#C8501E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] dark:border-[#DFB54E]/30 dark:bg-[#151C31] dark:text-[#F5EFE4] dark:hover:border-[#DFB54E]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('फिर से प्रश्न पूछें', 'Ask Another Question')}</span>
        </Link>

        <span className="text-xs font-medium text-[#75503B] tabular-nums dark:text-[#B8AFA2]">
          {t(
            `चौपाई ${toDevanagariDigits(chaupai.number)} / ९`,
            `Chaupai ${chaupai.number} / 9`
          )}
        </span>
      </div>

      {/* मुख्य चौपाई पांडुलिपि कार्ड */}
      <article
        key={chaupai.number}
        className="print-manuscript temple-frame animate-fade-rise relative rounded-2xl border border-[#B8892D]/55 bg-[#FFFDF9] p-6 shadow-md sm:p-10 dark:border-[#DFB54E]/35 dark:bg-[#151C31]"
      >
        {/* प्रज्वलित दीया आइकन व शीर्षक मेटाडेटा */}
        <div className="flex flex-col items-center text-center">
          <div
            className="animate-diya-breath mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#C8501E]/10 text-[#C8501E] dark:bg-[#DFB54E]/15 dark:text-[#DFB54E]"
            aria-hidden="true"
          >
            <Flame className="h-5 w-5" />
          </div>

          {/* Clean unboxed editorial metadata (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
            <span className="text-[#C8501E] dark:text-[#DFB54E]">
              {t(
                `चौपाई ${toDevanagariDigits(chaupai.number)} · ${chaupai.titleHi}`,
                `Chaupai ${chaupai.number} · ${chaupai.titleEn}`
              )}
            </span>
            <span aria-hidden="true" className="text-[#B8892D]">
              ·
            </span>
            <span className={`inline-flex items-center gap-1 ${getInferenceTextClass(chaupai.inference.type)}`}>
              <InferenceIcon type={chaupai.inference.type} />
              <span>{t(chaupai.inference.labelHi, chaupai.inference.labelEn)}</span>
            </span>
          </div>
        </div>

        {/* चौपाई पाठ — पंक्ति-दर-पंक्ति कोमल प्रकटन */}
        <div className="my-7 border-y border-[#B8892D]/30 py-7 text-center dark:border-[#DFB54E]/25">
          <div className="space-y-3.5">
            {chaupai.lines.map((line, index) => (
              <p
                key={index}
                className="animate-fade-rise font-devanagari-display text-2xl leading-[1.6] text-[#291710] sm:text-[2rem] dark:text-[#FFF6E8]"
                style={{ animationDelay: `${100 + index * 180}ms` }}
              >
                {line}
              </p>
            ))}
          </div>

          {/* वैकल्पिक ऑडियो प्लेयर (यदि audioUrl जोड़ा गया हो) */}
          {chaupai.audioUrl && (
            <div className="no-print mt-5 flex justify-center">
              <button
                type="button"
                onClick={handleToggleAudio}
                className="inline-flex items-center gap-2 rounded-lg border border-[#B8892D]/45 bg-[#FAF6EE] px-4 py-2 text-xs font-semibold text-[#6B1D1D] transition-colors hover:border-[#C8501E] dark:border-[#DFB54E]/35 dark:bg-[#1C2540] dark:text-[#DFB54E]"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isPlaying ? t('ऑडियो रोकें', 'Pause Audio') : t('चौपाई सुनें', 'Listen to Chaupai')}</span>
              </button>
            </div>
          )}
        </div>

        {/* टैब नेविगेशन: अर्थ · संदर्भ · निष्कर्ष */}
        <div>
          <div
            role="tablist"
            aria-label={t('चौपाई विवरण', 'Chaupai details')}
            className="no-print grid grid-cols-3 gap-1.5 rounded-xl bg-[#F3EAD9]/80 p-1 dark:bg-[#0E1322]/90"
          >
            {(
              [
                { key: 'meaning', hi: 'अर्थ', en: 'Meaning' },
                { key: 'reference', hi: 'संदर्भ', en: 'Reference' },
                { key: 'inference', hi: 'निष्कर्ष', en: 'Inference' },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  id={`tab-${tab.key}`}
                  aria-controls={`panel-${tab.key}`}
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`whitespace-nowrap rounded-lg px-2 py-2.5 text-xs font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] sm:text-sm ${
                    selected
                      ? 'bg-[#C8501E] text-[#FFFDF9] shadow-xs dark:bg-[#DFB54E] dark:text-[#0E1322]'
                      : 'text-[#5C3A28] hover:text-[#C8501E] dark:text-[#C9C0B3] dark:hover:text-[#DFB54E]'
                  }`}
                >
                  {t(`${tab.hi} · ${tab.en}`, `${tab.en} · ${tab.hi}`)}
                </button>
              );
            })}
          </div>

          {/* सक्रिय टैब का विवरण */}
          <div className="mt-5 min-h-[120px] px-1">
            {activeTab === 'meaning' && (
              <div role="tabpanel" id="panel-meaning" aria-labelledby="tab-meaning" className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-sm font-bold text-[#6B1D1D] dark:text-[#DFB54E]">
                    <Sparkles className="h-4 w-4 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
                    <span>{t('अर्थ · Meaning', 'Meaning · अर्थ')}</span>
                  </h2>

                  <button
                    type="button"
                    onClick={() => setMeaningLang((m) => (m === 'hi' ? 'en' : 'hi'))}
                    className="no-print whitespace-nowrap rounded-md border border-[#B8892D]/40 px-3 py-1 text-xs font-medium text-[#5A2616] transition-colors hover:border-[#C8501E] hover:text-[#C8501E] dark:border-[#DFB54E]/30 dark:text-[#DFB54E]"
                  >
                    {meaningLang === 'hi' ? 'View in English' : 'हिन्दी में अर्थ पढ़ें'}
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-[#382115] sm:text-base dark:text-[#E8DFD2]">
                  {meaningLang === 'hi' ? chaupai.meaningHi : chaupai.meaningEn}
                </p>
              </div>
            )}

            {activeTab === 'reference' && (
              <div role="tabpanel" id="panel-reference" aria-labelledby="tab-reference" className="space-y-4">
                <h2 className="flex items-center gap-2 text-sm font-bold text-[#6B1D1D] dark:text-[#DFB54E]">
                  <BookMarked className="h-4 w-4 text-[#C8501E] dark:text-[#DFB54E]" aria-hidden="true" />
                  <span>{t('संदर्भ · Reference', 'Reference · संदर्भ')}</span>
                </h2>

                <dl className="divide-y divide-[#B8892D]/20 border-y border-[#B8892D]/20 text-sm dark:divide-[#DFB54E]/15 dark:border-[#DFB54E]/15">
                  <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                    <dt className="text-xs font-medium text-[#75503B] dark:text-[#A59C8F]">
                      {t('काण्ड (Kand)', 'Kand')}
                    </dt>
                    <dd className="font-semibold text-[#291710] dark:text-[#F5EFE4]">
                      {t(chaupai.reference.kandHi, chaupai.reference.kandEn)}
                    </dd>
                  </div>
                  <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                    <dt className="text-xs font-medium text-[#75503B] dark:text-[#A59C8F]">
                      {t('दोहा / चौपाई संख्या', 'Doha / Chaupai Number')}
                    </dt>
                    <dd className="font-semibold text-[#291710] dark:text-[#F5EFE4]">
                      {t(chaupai.reference.sankhyaHi, chaupai.reference.sankhyaEn)}
                    </dd>
                  </div>
                  <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                    <dt className="text-xs font-medium text-[#75503B] dark:text-[#A59C8F]">
                      {t('संस्करण (Edition)', 'Edition')}
                    </dt>
                    <dd className="font-semibold text-[#291710] dark:text-[#F5EFE4]">
                      {t(chaupai.reference.editionHi, chaupai.reference.editionEn)}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {activeTab === 'inference' && (
              <div role="tabpanel" id="panel-inference" aria-labelledby="tab-inference" className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#6B1D1D] dark:text-[#DFB54E]">
                    {t('निष्कर्ष · Inference', 'Inference · निष्कर्ष')}
                  </h2>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${getInferenceTextClass(chaupai.inference.type)}`}>
                    <InferenceIcon type={chaupai.inference.type} />
                    <span>{t(chaupai.inference.labelHi, chaupai.inference.labelEn)}</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#382115] sm:text-base dark:text-[#E8DFD2]">
                  {t(chaupai.inference.summaryHi, chaupai.inference.summaryEn)}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* पारंपरिक ९-अक्षर रामशलाका गणना क्रम */}
        {sequence && (
          <details className="no-print mt-6 border-t border-[#B8892D]/20 pt-4 text-xs dark:border-[#DFB54E]/15">
            <summary className="cursor-pointer font-semibold text-[#6B1D1D] hover:text-[#C8501E] dark:text-[#DFB54E]">
              {t(
                `रामशलाका गणना क्रम देखें (चुने गए कोष्ठक #${toDevanagariDigits(
                  (parsedCell ?? 0) + 1
                )} से प्रत्येक ९वाँ अक्षर)`,
                `View 9th-step Ramshalaka sequence (starting from cell #${(parsedCell ?? 0) + 1})`
              )}
            </summary>
            <p className="mt-2.5 leading-relaxed text-[#654534] dark:text-[#B8AFA2]">
              {t('२५ चयनित अक्षर:', '25 traversed letters:')}{' '}
              <span className="font-devanagari-serif font-semibold text-[#C8501E] dark:text-[#DFB54E]">
                {sequence.letters.join(' · ')}
              </span>
            </p>
          </details>
        )}

        {/* शेयर, इमेज डाउनलोड एवं प्रिंट एक्शन बार */}
        <div className="no-print mt-7 flex flex-wrap items-center justify-center gap-2.5 border-t border-[#B8892D]/25 pt-6 dark:border-[#DFB54E]/20">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-700/30 bg-emerald-50/70 px-4 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-400/30 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('WhatsApp पर साझा करें', 'Share on WhatsApp')}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B8892D]/40 bg-[#FAF6EE] px-4 py-2 text-xs font-semibold text-[#5A2616] transition-colors hover:border-[#C8501E] hover:text-[#C8501E] dark:border-[#DFB54E]/30 dark:bg-[#1C2540] dark:text-[#F5EFE4]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? t('कॉपी हो गया', 'Copied') : t('लिंक कॉपी करें', 'Copy Link')}</span>
          </button>

          <button
            type="button"
            onClick={() => downloadChaupaiCardImage(chaupai, lang)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B8892D]/40 bg-[#FAF6EE] px-4 py-2 text-xs font-semibold text-[#5A2616] transition-colors hover:border-[#C8501E] hover:text-[#C8501E] dark:border-[#DFB54E]/30 dark:bg-[#1C2540] dark:text-[#F5EFE4]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('इमेज सेव करें', 'Save as Image')}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B8892D]/40 bg-[#FAF6EE] px-4 py-2 text-xs font-semibold text-[#5A2616] transition-colors hover:border-[#C8501E] hover:text-[#C8501E] dark:border-[#DFB54E]/30 dark:bg-[#1C2540] dark:text-[#F5EFE4]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('प्रिंट करें', 'Print')}</span>
          </button>
        </div>
      </article>

      {/* पिछली / अगली चौपाई नेविगेशन */}
      <nav
        aria-label={t('चौपाई क्रम नेविगेशन', 'Chaupai pagination')}
        className="no-print mt-6 flex items-center justify-between gap-3"
      >
        <Link
          to={`/result/${prev}`}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B8892D]/35 bg-[#FFFDF9] px-4 py-2.5 text-xs font-semibold text-[#5A2616] transition-colors hover:border-[#C8501E] hover:text-[#C8501E] dark:border-[#DFB54E]/25 dark:bg-[#151C31] dark:text-[#F5EFE4] dark:hover:border-[#DFB54E]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {t(`पिछली (${toDevanagariDigits(prev)})`, `Previous (${prev})`)}
          </span>
        </Link>

        <Link
          to="/chaupais"
          className="text-xs font-semibold text-[#C8501E] hover:underline underline-offset-4 dark:text-[#DFB54E]"
        >
          {t('सभी ९ चौपाइयाँ', 'All 9 Chaupais')}
        </Link>

        <Link
          to={`/result/${next}`}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B8892D]/35 bg-[#FFFDF9] px-4 py-2.5 text-xs font-semibold text-[#5A2616] transition-colors hover:border-[#C8501E] hover:text-[#C8501E] dark:border-[#DFB54E]/25 dark:bg-[#151C31] dark:text-[#F5EFE4] dark:hover:border-[#DFB54E]"
        >
          <span>
            {t(`अगली (${toDevanagariDigits(next)})`, `Next (${next})`)}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </main>
  );
}
