import React from 'react';

/**
 * सूक्ष्म आध्यात्मिक पृष्ठभूमि:
 * हल्का मंदिर-मेहराब (Arch), मंडल ज्यामिति एवं धनुष-बाण वॉटरमार्क
 */
export function MandalaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* कोमल केसरिया व स्वर्ण आभा */}
      <div
        className="absolute inset-0 opacity-70 dark:opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(200, 80, 30, 0.08), transparent 65%), radial-gradient(circle at 88% 85%, rgba(184, 137, 45, 0.09), transparent 48%)',
        }}
      />

      {/* शीर्ष केंद्र में सूक्ष्म मंदिर-मंडल चक्र */}
      <svg
        viewBox="0 0 480 480"
        className="absolute -top-40 left-1/2 h-[540px] w-[540px] -translate-x-1/2 text-[#C8501E] opacity-[0.045] dark:text-[#DFB54E] dark:opacity-[0.055]"
        fill="none"
      >
        <circle cx="240" cy="240" r="220" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />
        <circle cx="240" cy="240" r="176" stroke="currentColor" strokeWidth="1" />
        <circle cx="240" cy="240" r="132" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" />
        <circle cx="240" cy="240" r="84" stroke="currentColor" strokeWidth="0.8" />
        {Array.from({ length: 16 }).map((_, idx) => (
          <ellipse
            key={idx}
            cx="240"
            cy="126"
            rx="20"
            ry="82"
            stroke="currentColor"
            strokeWidth="0.65"
            transform={`rotate(${idx * 22.5} 240 240)`}
          />
        ))}
      </svg>

      {/* सूक्ष्म धनुष-बाण आध्यात्मिक वॉटरमार्क (नीचे दाएँ) */}
      <svg
        viewBox="0 0 240 240"
        className="absolute -right-8 -bottom-8 h-72 w-72 text-[#6B1D1D] opacity-[0.035] dark:text-[#DFB54E] dark:opacity-[0.045]"
        fill="none"
      >
        <path
          d="M 48 192 C 38 118, 86 58, 186 46"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <line x1="48" y1="192" x2="186" y2="46" stroke="currentColor" strokeWidth="1.1" />
        <line x1="42" y1="198" x2="202" y2="38" stroke="currentColor" strokeWidth="2.4" />
        <polygon points="208,32 191,37 200,47" fill="currentColor" />
        <line x1="42" y1="198" x2="34" y2="184" stroke="currentColor" strokeWidth="1.6" />
        <line x1="42" y1="198" x2="56" y2="206" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </div>
  );
}
