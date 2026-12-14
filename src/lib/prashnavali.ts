import rawData from '../data/prashnavali.json';

export type InferenceType = 'shubh' | 'sadharan' | 'saavdhani';

export interface ChaupaiReference {
  kandHi: string;
  kandEn: string;
  sankhyaHi: string;
  sankhyaEn: string;
  editionHi: string;
  editionEn: string;
}

export interface ChaupaiInference {
  type: InferenceType;
  labelHi: string;
  labelEn: string;
  summaryHi: string;
  summaryEn: string;
}

export interface ChaupaiItem {
  number: number;
  titleHi: string;
  titleEn: string;
  lines: string[];
  meaningHi: string;
  meaningEn: string;
  reference: ChaupaiReference;
  inference: ChaupaiInference;
  audioUrl?: string;
}

export interface PrashnavaliData {
  _TODO?: string;
  meta: {
    sourceHi: string;
    sourceEn: string;
    gridSize: number;
    totalCells: number;
    stepInterval: number;
  };
  grid: string[];
  chaupais: ChaupaiItem[];
}

export const prashnavaliData = rawData as PrashnavaliData;

/**
 * पारंपरिक रामशलाका विधि (Traditional Ramshalaka Method):
 * १५×१५ (२२५) ग्रिड में चुने गए सेल से आरंभ करके प्रत्येक ९वाँ अक्षर गिना जाता है।
 * चूँकि २२५ = ९ × २५, किसी भी सेल इंडेक्स (0..224) से ९ के अंतर पर आगे बढ़ने पर
 * ठीक २५ अक्षरों का एक निश्चित चक्र बनता है जो ९ चौपाइयों में से एक से जुड़ता है।
 * यह गणना पूर्णतः deterministic है — एक ही सेल पर सदैव एक ही चौपाई प्राप्त होगी।
 */
export function getChaupaiNumberFromCell(
  cellIndex: number,
  totalCells: number = prashnavaliData.meta.totalCells || 225,
  stepInterval: number = prashnavaliData.meta.stepInterval || 9
): number {
  const safeIndex = ((Math.trunc(cellIndex) % totalCells) + totalCells) % totalCells;
  return (safeIndex % stepInterval) + 1;
}

/**
 * चुने गए सेल से आरंभ करके प्रत्येक ९वें सेल की २५-अक्षरी श्रृंखला निकालता है।
 */
export function getNinthStepSequence(
  cellIndex: number,
  grid: string[] = prashnavaliData.grid,
  stepInterval: number = prashnavaliData.meta.stepInterval || 9
): {
  indices: number[];
  letters: string[];
  chaupaiNumber: number;
} {
  const total = grid.length || 225;
  const safeStart = ((Math.trunc(cellIndex) % total) + total) % total;
  const count = Math.floor(total / stepInterval);

  const indices: number[] = [];
  const letters: string[] = [];

  for (let i = 0; i < count; i += 1) {
    const idx = (safeStart + i * stepInterval) % total;
    indices.push(idx);
    letters.push(grid[idx] ?? '');
  }

  return {
    indices,
    letters,
    chaupaiNumber: getChaupaiNumberFromCell(safeStart, total, stepInterval),
  };
}

/**
 * चौपाई संख्या (1..9) के आधार पर चौपाई का विवरण प्राप्त करें।
 */
export function getChaupaiByNumber(
  num: number,
  chaupais: ChaupaiItem[] = prashnavaliData.chaupais
): ChaupaiItem | undefined {
  return chaupais.find((item) => item.number === num);
}

/**
 * पिछली व अगली चौपाई संख्या (चक्रीय 1 <-> 9)
 */
export function getAdjacentChaupaiNumbers(
  current: number,
  total: number = 9
): { prev: number; next: number } {
  const normalized = current >= 1 && current <= total ? current : 1;
  return {
    prev: normalized === 1 ? total : normalized - 1,
    next: normalized === total ? 1 : normalized + 1,
  };
}

/**
 * सेल इंडेक्स (0..224) को १-आधारित पंक्ति और स्तंभ में परिवर्तित करें।
 */
export function getGridCoordinates(
  cellIndex: number,
  gridSize: number = prashnavaliData.meta.gridSize || 15
): { row: number; col: number } {
  const total = gridSize * gridSize;
  const safe = ((Math.trunc(cellIndex) % total) + total) % total;
  return {
    row: Math.floor(safe / gridSize) + 1,
    col: (safe % gridSize) + 1,
  };
}

/**
 * संख्या को देवनागरी अंकों (०-९) में बदलें।
 */
export function toDevanagariDigits(value: number | string): string {
  const digits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return String(value)
    .split('')
    .map((char) => {
      if (char >= '0' && char <= '9') {
        return digits[Number(char)];
      }
      return char;
    })
    .join('');
}

/**
 * प्रश्नावली JSON डेटा की संरचनात्मक वैधता जाँचें।
 */
export function validatePrashnavaliData(data: PrashnavaliData): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  if (data.meta.gridSize !== 15) {
    errors.push(`Expected gridSize 15, got ${data.meta.gridSize}`);
  }
  if (data.grid.length !== 225) {
    errors.push(`Expected 225 grid cells, got ${data.grid.length}`);
  }
  if (data.chaupais.length !== 9) {
    errors.push(`Expected 9 chaupais, got ${data.chaupais.length}`);
  }
  for (let i = 1; i <= 9; i += 1) {
    if (!data.chaupais.some((c) => c.number === i)) {
      errors.push(`Missing chaupai number ${i}`);
    }
  }
  return { valid: errors.length === 0, errors };
}
