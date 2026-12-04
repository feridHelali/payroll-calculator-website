import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addMonths, monthsBetween, versionAt, degreeAt, buildLedger, formatMillimes, monthLabel, ledgerCsv, type DemoData } from '../src/lib/ledger.ts';

const data: DemoData = JSON.parse(readFileSync(new URL('../src/data/clothing.json', import.meta.url), 'utf8'));
const degrees = [{ number: 1, yearsInDegree: 1 }, { number: 2, yearsInDegree: 2 }, { number: 3, yearsInDegree: 2 }];

test('month arithmetic', () => {
  assert.equal(addMonths('2024-11', 3), '2025-02');
  assert.equal(addMonths('2024-01', -1), '2023-12');
  assert.equal(monthsBetween('2024-01', '2026-12'), 35);
  assert.throws(() => addMonths('2024-13', 1));
});

test('degree progression follows the app rule', () => {
  assert.equal(degreeAt(degrees, 1, 0)?.number, 1);
  assert.equal(degreeAt(degrees, 1, 11)?.number, 1);
  assert.equal(degreeAt(degrees, 1, 12)?.number, 2);   // after 1 year in degree 1
  assert.equal(degreeAt(degrees, 1, 35)?.number, 2);
  assert.equal(degreeAt(degrees, 1, 36)?.number, 3);   // 1 + 2 years
  assert.equal(degreeAt(degrees, 1, 500)?.number, 3);  // last degree is a ceiling
  assert.equal(degreeAt(degrees, 2, 24)?.number, 3);
  assert.equal(degreeAt(degrees, 9, 0), null);
});

test('grid version in force', () => {
  assert.equal(versionAt(data.versions, '2023-12'), null);
  assert.equal(versionAt(data.versions, '2024-06')?.from, '2024-01');
  assert.equal(versionAt(data.versions, '2025-01')?.from, '2025-01');
  assert.equal(versionAt(data.versions, '2030-01')?.from, '2026-01');
});

test('generated data matches the seed', () => {
  assert.equal(data.versions.length, 3);
  assert.equal(data.versions[0].categories[0].label, '1أ');
  assert.equal(data.versions[0].categories[0].cells[0], 595401);
  assert.equal(data.versions[0].degrees.length, 18);
  assert.deepEqual(data.primes.map((p) => p.rates.length), [3, 3, 3, 3]);
  assert.equal(data.primes[0].rates[0].millimes, 7930);
});

test('ledger: base, primes, version switch and totals', () => {
  const l = buildLedger(data, { category: '1أ', initialDegree: 1, start: '2024-11', end: '2025-02', primes: ['منحة الحضور'] });
  assert.equal(l.rows.length, 4);
  assert.deepEqual(l.rows.map((r) => r.degree), [1, 1, 1, 1]);
  assert.equal(l.rows[0].base, 595401);
  assert.equal(l.rows[0].primes[0], 7930);
  assert.equal(l.rows[0].total, 595401 + 7930);
  assert.equal(l.rows[2].month, '2025-01');
  assert.equal(l.rows[2].primes[0], 8445); // new rate on 1 January
  assert.notEqual(l.rows[2].base, 595401); // new grid on 1 January
  assert.equal(l.total, l.rows.reduce((s, r) => s + (r.total ?? 0), 0));
  assert.equal(l.issues, 0);
});

test('ledger: degree moves up after its years', () => {
  const l = buildLedger(data, { category: '1أ', initialDegree: 1, start: '2024-01', end: '2024-12', primes: [] });
  assert.equal(l.rows[11].degree, 1);
  const l2 = buildLedger(data, { category: '1أ', initialDegree: 1, start: '2024-01', end: '2025-01', primes: [] });
  assert.equal(l2.rows[12].degree, 2);
});

test('ledger: gaps are reported, never guessed', () => {
  const l = buildLedger(data, { category: '1أ', initialDegree: 1, start: '2023-11', end: '2024-01', primes: [] });
  assert.equal(l.rows[0].issue, 'no-grid');
  assert.equal(l.rows[0].total, null);
  assert.equal(l.issues, 2);
  assert.equal(l.total, 595401);
  assert.equal(buildLedger(data, { category: 'X', initialDegree: 1, start: '2024-01', end: '2024-01', primes: [] }).rows[0].issue, 'unknown-category');
  assert.throws(() => buildLedger(data, { category: '1أ', initialDegree: 1, start: '2025-01', end: '2024-01', primes: [] }));
});

test('formatting', () => {
  assert.equal(formatMillimes(605495), '605.495');
  assert.equal(formatMillimes(1234567), '1 234.567');
  assert.equal(formatMillimes(7930), '7.930');
  assert.equal(monthLabel('2025-07'), 'جويلية 2025');
  const csv = ledgerCsv(buildLedger(data, { category: '1أ', initialDegree: 1, start: '2024-01', end: '2024-01', primes: ['منحة الحضور'] }));
  assert.match(csv, /^الشهر,الدرجة,الأجر الأساسي,منحة الحضور,الأجر الخام/);
  assert.match(csv, /2024-01,1,595\.401,7\.930,603\.331/);
});
