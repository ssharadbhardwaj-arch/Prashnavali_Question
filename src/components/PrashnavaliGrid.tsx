import React, { useEffect, useRef, useState } from 'react';
import {
  getChaupaiNumberFromCell,
  getGridCoordinates,
  prashnavaliData,
  toDevanagariDigits,
} from '../lib/prashnavali';
import { useRouter } from '../lib/router';
import { useApp } from '../context/AppContext';

export function PrashnavaliGrid() {
  const { navigate } = useRouter();
  const { t } = useApp();
  const [selectedCell, setSelectedCell] = useState<number | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timerRef = useRef<number | null>(null);

  const grid = prashnavaliData.grid;
  const cols = prashnavaliData.meta.gridSize || 15;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCellSelect = (index: number) => {
    if (selectedCell !== null) return;
    setSelectedCell(index);

    const chaupaiNumber = getChaupaiNumberFromCell(index);
    timerRef.current = window.setTimeout(() => {
      navigate(`/result/${chaupaiNumber}?cell=${index}`);
    }, 420);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % grid.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + grid.length) % grid.length;
    else if (e.key === 'ArrowDown') nextIndex = (index + cols) % grid.length;
    else if (e.key === 'ArrowUp') nextIndex = (index - cols + grid.length) % grid.length;
    else if (e.key === 'Home') nextIndex = Math.floor(index / cols) * cols;
    else if (e.key === 'End') nextIndex = Math.floor(index / cols) * cols + (cols - 1);

    if (nextIndex !== null) {
      e.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      aria-labelledby="prashnavali-grid-heading"
      className="mx-auto w-full max-w-[760px]"
    >
      {/* शांत-मन अनुस्मारक (Unboxed editorial divider styling) */}
      <div className="mb-4 flex items-center justify-center gap-3 text-center">
        <span aria-hidden="true" className="h-px w-8 bg-[#B8892D]/50 sm:w-16" />
        <p
          id="prashnavali-grid-heading"
          className="font-devanagari-serif text-sm font-semibold text-[#6B1D1D] sm:text-base dark:text-[#DFB54E]"
        >
          {t(
            '॥ जय श्री राम ॥ मन शांत कर किसी एक अक्षर पर स्पर्श करें',
            '|| Jai Shri Ram || Calm your mind & touch any letter'
          )}
        </p>
        <span aria-hidden="true" className="h-px w-8 bg-[#B8892D]/50 sm:w-16" />
      </div>

      {/* पारंपरिक मंदिर / रंगोली बॉर्डर फ्रेम */}
      <div className="temple-frame relative rounded-2xl border-2 border-[#B8892D]/70 bg-[#F7ECD8] p-2 shadow-lg sm:p-4 dark:border-[#DFB54E]/45 dark:bg-[#151C31]">
        {/* भीतरी स्वर्ण रेखा एवं कोनों के अलंकरण */}
        <div className="relative rounded-xl border border-[#B8892D]/45 bg-[#FFFDF9]/90 p-1.5 sm:p-2.5 dark:border-[#DFB54E]/30 dark:bg-[#0F1526]/90">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -left-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FAF6EE] text-[10px] text-[#B8892D] dark:bg-[#0E1322] dark:text-[#DFB54E]"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FAF6EE] text-[10px] text-[#B8892D] dark:bg-[#0E1322] dark:text-[#DFB54E]"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FAF6EE] text-[10px] text-[#B8892D] dark:bg-[#0E1322] dark:text-[#DFB54E]"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FAF6EE] text-[10px] text-[#B8892D] dark:bg-[#0E1322] dark:text-[#DFB54E]"
          >
            ✦
          </span>

          {/* 15×15 देवनागरी अक्षर ग्रिड */}
          <div
            role="grid"
            data-testid="prashnavali-grid"
            aria-label={t(
              '१५ गुणा १५ श्री राम प्रश्नावली अक्षर ग्रिड',
              '15 by 15 Shri Ram Prashnavali Devanagari letter grid'
            )}
            className="prashnavali-grid-15 gap-[2px] sm:gap-1"
          >
            {grid.map((akshar, idx) => {
              const isSelected = selectedCell === idx;
              const { row, col } = getGridCoordinates(idx, cols);

              return (
                <button
                  key={idx}
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="gridcell"
                  data-cell-index={idx}
                  onClick={() => handleCellSelect(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  aria-label={t(
                    `पंक्ति ${toDevanagariDigits(row)}, स्तंभ ${toDevanagariDigits(col)}, अक्षर ${akshar}`,
                    `Row ${row}, Column ${col}, Letter ${akshar}`
                  )}
                  className={`font-devanagari-serif relative flex aspect-square w-full items-center justify-center rounded-[3px] border text-[11px] font-semibold leading-none select-none transition-all duration-150 focus:z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8501E] sm:rounded-[5px] sm:text-sm md:text-[15px] dark:focus-visible:ring-[#DFB54E] ${
                    isSelected
                      ? 'z-20 scale-110 border-[#C8501E] bg-[#C8501E] text-[#FFFDF9] shadow-[0_0_20px_rgba(200,80,30,0.75)] dark:border-[#DFB54E] dark:bg-[#DFB54E] dark:text-[#0E1322]'
                      : 'border-[#B8892D]/35 bg-[#FFFDF9] text-[#3A180E] hover:z-10 hover:scale-105 hover:border-[#C8501E] hover:bg-[#FFF0DB] hover:text-[#C8501E] hover:shadow-[0_0_12px_rgba(200,80,30,0.3)] active:scale-95 dark:border-[#DFB54E]/25 dark:bg-[#1B243D] dark:text-[#F5EFE4] dark:hover:border-[#DFB54E] dark:hover:bg-[#243052] dark:hover:text-[#DFB54E]'
                  }`}
                >
                  <span className="relative z-10">{akshar}</span>

                  {/* क्लिक पर दीया-ज्योति रिपल एनीमेशन */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="animate-diya-ripple pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[#FFB347] via-[#C8501E] to-[#F3C969]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* पारदर्शी डेटा-सत्यापन सूचना */}
      <p className="mt-3 text-center text-xs text-[#75503B] dark:text-[#A59C8F]">
        {t(
          'सूचना: वर्तमान ग्रिड व चौपाइयाँ प्रदर्शन हेतु प्लेसहोल्डर हैं — गीता प्रेस संस्करण डेटा src/data/prashnavali.json में अद्यतन करें।',
          'Note: Current grid letters and chaupais are placeholders — replace with verified Gita Press data in src/data/prashnavali.json.'
        )}
      </p>
    </section>
  );
}
