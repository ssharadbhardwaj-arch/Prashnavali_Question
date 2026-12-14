import { ChaupaiItem, toDevanagariDigits } from './prashnavali';

/**
 * चौपाई परिणाम को एक उच्च-गुणवत्ता वाले पार्शमेंट व स्वर्ण-फ्रेम PNG कार्ड के रूप में डाउनलोड करता है।
 */
export function downloadChaupaiCardImage(chaupai: ChaupaiItem, lang: 'hi' | 'en'): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // पार्शमेंट पृष्ठभूमि ग्रेडिएंट
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#FFFBF2');
  gradient.addColorStop(1, '#F3E5CA');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // बाहरी व भीतरी स्वर्ण फ्रेम
  ctx.strokeStyle = '#B8892D';
  ctx.lineWidth = 8;
  ctx.strokeRect(38, 38, canvas.width - 76, canvas.height - 76);

  ctx.strokeStyle = 'rgba(200, 80, 30, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(54, 54, canvas.width - 108, canvas.height - 108);

  // कोने के अलंकरण
  const corners: [number, number][] = [
    [76, 84],
    [canvas.width - 76, 84],
    [76, canvas.height - 64],
    [canvas.width - 76, canvas.height - 64],
  ];
  ctx.fillStyle = '#B8892D';
  ctx.font = '26px serif';
  ctx.textAlign = 'center';
  for (const [cx, cy] of corners) {
    ctx.fillText('✦', cx, cy);
  }

  // शीर्ष ॐ प्रतीक व शीर्षक
  ctx.fillStyle = '#C8501E';
  ctx.font = 'bold 54px "Noto Serif Devanagari", serif';
  ctx.fillText('ॐ', 540, 146);

  ctx.fillStyle = '#6B1D1D';
  ctx.font = 'bold 38px "Noto Serif Devanagari", serif';
  ctx.fillText(
    lang === 'hi' ? 'श्री राम चरित मानस प्रश्नावली' : 'Shri Ram Charit Manas Prashnavali',
    540,
    206
  );

  ctx.fillStyle = '#7A543E';
  ctx.font = '600 24px "Poppins", "Noto Serif Devanagari", sans-serif';
  const subtitle =
    lang === 'hi'
      ? `चौपाई ${toDevanagariDigits(chaupai.number)} · ${chaupai.inference.labelHi}`
      : `Chaupai ${chaupai.number} · ${chaupai.inference.labelEn}`;
  ctx.fillText(subtitle, 540, 252);

  // टेक्स्ट रैपिंग सहायक फ़ंक्शन
  const drawWrapped = (
    text: string,
    maxWidth: number,
    font: string,
    yStart: number,
    lineHeight: number,
    color: string
  ): number => {
    ctx.fillStyle = color;
    ctx.font = font;
    const words = text.split(/\s+/);
    let line = '';
    let y = yStart;
    for (let i = 0; i < words.length; i += 1) {
      const candidate = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(candidate).width > maxWidth && line) {
        ctx.fillText(line, 540, y);
        line = words[i];
        y += lineHeight;
      } else {
        line = candidate;
      }
    }
    if (line) {
      ctx.fillText(line, 540, y);
      y += lineHeight;
    }
    return y;
  };

  // चौपाई पंक्तियाँ
  let yCursor = 355;
  for (const chLine of chaupai.lines) {
    yCursor = drawWrapped(
      chLine,
      860,
      'bold 36px "Tiro Devanagari Hindi", "Noto Serif Devanagari", serif',
      yCursor,
      54,
      '#291710'
    );
    yCursor += 14;
  }

  // सुनहरी विभाजक रेखा
  ctx.strokeStyle = 'rgba(184, 137, 45, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(220, yCursor + 20);
  ctx.lineTo(860, yCursor + 20);
  ctx.stroke();

  // अर्थ
  ctx.fillStyle = '#C8501E';
  ctx.font = '600 24px "Poppins", "Noto Serif Devanagari", sans-serif';
  ctx.fillText(lang === 'hi' ? 'अर्थ · Meaning' : 'Meaning · अर्थ', 540, yCursor + 76);

  const meaningText = lang === 'hi' ? chaupai.meaningHi : chaupai.meaningEn;
  yCursor = drawWrapped(
    meaningText,
    840,
    '26px "Noto Serif Devanagari", "Poppins", sans-serif',
    yCursor + 124,
    42,
    '#3E2417'
  );

  // निष्कर्ष
  ctx.fillStyle = '#6B1D1D';
  ctx.font = '600 24px "Poppins", "Noto Serif Devanagari", sans-serif';
  ctx.fillText(lang === 'hi' ? 'निष्कर्ष · Inference' : 'Inference · निष्कर्ष', 540, yCursor + 44);

  const inferenceText = lang === 'hi' ? chaupai.inference.summaryHi : chaupai.inference.summaryEn;
  drawWrapped(
    inferenceText,
    840,
    '25px "Noto Serif Devanagari", "Poppins", sans-serif',
    yCursor + 90,
    40,
    '#4A2C1D'
  );

  // संदर्भ एवं जय श्री राम
  ctx.fillStyle = '#7A543E';
  ctx.font = '21px "Poppins", "Noto Serif Devanagari", sans-serif';
  const refLine =
    lang === 'hi'
      ? `संदर्भ: ${chaupai.reference.kandHi} · ${chaupai.reference.editionHi}`
      : `Reference: ${chaupai.reference.kandEn} · ${chaupai.reference.editionEn}`;
  ctx.fillText(refLine, 540, 1218);

  ctx.fillStyle = '#C8501E';
  ctx.font = 'bold 26px "Noto Serif Devanagari", serif';
  ctx.fillText('॥ जय श्री राम ॥', 540, 1266);

  const anchor = document.createElement('a');
  anchor.download = `ram-prashnavali-chaupai-${chaupai.number}.png`;
  anchor.href = canvas.toDataURL('image/png');
  anchor.click();
}
