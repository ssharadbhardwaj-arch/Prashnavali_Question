import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAdjacentChaupaiNumbers,
  getChaupaiByNumber,
  getChaupaiNumberFromCell,
  getGridCoordinates,
  getNinthStepSequence,
  prashnavaliData,
  toDevanagariDigits,
  validatePrashnavaliData,
} from './prashnavali';

test('prashnavali.json has exactly 225 grid cells and 9 complete chaupais', () => {
  const result = validatePrashnavaliData(prashnavaliData);
  assert.equal(result.valid, true, result.errors.join('; '));
  assert.equal(prashnavaliData.grid.length, 225);
  assert.equal(prashnavaliData.chaupais.length, 9);
});

test('getChaupaiNumberFromCell is deterministic and maps modulo 9 into 1..9', () => {
  assert.equal(getChaupaiNumberFromCell(0), 1);
  assert.equal(getChaupaiNumberFromCell(8), 9);
  assert.equal(getChaupaiNumberFromCell(9), 1);
  assert.equal(getChaupaiNumberFromCell(224), 9);

  // Every cell and its 9th-step successor must map to the exact same chaupai
  for (let i = 0; i < 225; i += 1) {
    const current = getChaupaiNumberFromCell(i);
    const nextNinth = getChaupaiNumberFromCell((i + 9) % 225);
    assert.ok(current >= 1 && current <= 9);
    assert.equal(current, nextNinth);
  }
});

test('getNinthStepSequence produces 25 unique cell indices stepping by 9 mod 225', () => {
  const seq = getNinthStepSequence(4);
  assert.equal(seq.chaupaiNumber, 5);
  assert.equal(seq.indices.length, 25);
  assert.equal(seq.letters.length, 25);
  assert.equal(seq.indices[0], 4);
  assert.equal(seq.indices[1], 13);
  assert.equal(seq.indices[24], (4 + 24 * 9) % 225);

  const unique = new Set(seq.indices);
  assert.equal(unique.size, 25);

  // Every index in the sequence resolves to the same chaupai
  for (const idx of seq.indices) {
    assert.equal(getChaupaiNumberFromCell(idx), seq.chaupaiNumber);
  }
});

test('getChaupaiByNumber and circular prev/next navigation work cleanly', () => {
  assert.equal(getChaupaiByNumber(1)?.number, 1);
  assert.equal(getChaupaiByNumber(9)?.number, 9);
  assert.equal(getChaupaiByNumber(10), undefined);

  assert.deepEqual(getAdjacentChaupaiNumbers(1), { prev: 9, next: 2 });
  assert.deepEqual(getAdjacentChaupaiNumbers(9), { prev: 8, next: 1 });
  assert.deepEqual(getAdjacentChaupaiNumbers(5), { prev: 4, next: 6 });
});

test('getGridCoordinates and toDevanagariDigits format accurately', () => {
  assert.deepEqual(getGridCoordinates(0), { row: 1, col: 1 });
  assert.deepEqual(getGridCoordinates(14), { row: 1, col: 15 });
  assert.deepEqual(getGridCoordinates(15), { row: 2, col: 1 });
  assert.deepEqual(getGridCoordinates(224), { row: 15, col: 15 });

  assert.equal(toDevanagariDigits(0), '०');
  assert.equal(toDevanagariDigits(9), '९');
  assert.equal(toDevanagariDigits(225), '२२५');
});
