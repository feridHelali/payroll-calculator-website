// Logique de la démo « الكشف الشهري » : mêmes règles que l'application (PayrollCalculator.Domain), simplifiées.
// - grille en vigueur pour un mois = la version la plus récente dont le début couvre ce mois ;
// - degré = SeniorityDegreeProgression : on passe au degré suivant après yearsInDegree années, le dernier est un plafond ;
// - primes mensuelles au taux en vigueur ; montants entiers en millimes (pas d'erreurs d'arrondi flottant).
// Simplifications annoncées sur la page : mois complets, grille mensuelle seulement.

export type YearMonth = string; // 'YYYY-MM'
export interface Degree { number: number; yearsInDegree: number }
export interface GridVersion { from: YearMonth; source: string; degrees: Degree[]; categories: { label: string; cells: (number | null)[] }[] }
export interface Prime { name: string; appliesTo: string | null; conditions: string | null; rates: { from: YearMonth; millimes: number; source: string }[] }
export interface DemoData { agreement: string; rider: number; status: string; versions: GridVersion[]; primes: Prime[] }

export interface LedgerInput { category: string; initialDegree: number; start: YearMonth; end: YearMonth; primes: string[] }
export interface LedgerRow { month: YearMonth; degree: number | null; base: number | null; primes: (number | null)[]; total: number | null; issue: string | null }
export interface Ledger { rows: LedgerRow[]; primeNames: string[]; totalBase: number; totalPrimes: number[]; total: number; issues: number }

const YM = /^(\d{4})-(0[1-9]|1[0-2])$/;
export function parseYm(ym: YearMonth): { y: number; m: number } {
  const r = YM.exec(ym);
  if (!r) throw new Error(`invalid month: ${ym}`);
  return { y: Number(r[1]), m: Number(r[2]) };
}
export function addMonths(ym: YearMonth, n: number): YearMonth {
  const { y, m } = parseYm(ym);
  const i = y * 12 + (m - 1) + n;
  return `${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`;
}
export function monthsBetween(a: YearMonth, b: YearMonth): number {
  const p = parseYm(a), q = parseYm(b);
  return (q.y - p.y) * 12 + (q.m - p.m);
}

export function versionAt<T extends { from: YearMonth }>(versions: T[], ym: YearMonth): T | null {
  let best: T | null = null;
  for (const v of versions) if (v.from <= ym && (!best || v.from > best.from)) best = v;
  return best;
}

/** Same rule as SeniorityDegreeProgression.DegreeAt in the app. */
export function degreeAt(degrees: Degree[], initialDegree: number, monthsOfSeniority: number): Degree | null {
  const ordered = [...degrees].sort((a, b) => a.number - b.number);
  let index = ordered.findIndex((d) => d.number === initialDegree);
  if (index < 0) return null;
  let remaining = monthsOfSeniority;
  while (index < ordered.length - 1 && remaining >= ordered[index].yearsInDegree * 12) {
    remaining -= ordered[index].yearsInDegree * 12;
    index++;
  }
  return ordered[index];
}

export function buildLedger(data: DemoData, input: LedgerInput): Ledger {
  const span = monthsBetween(input.start, input.end);
  if (span < 0) throw new Error('end before start');
  if (span > 600) throw new Error('period too long');
  const chosen = data.primes.filter((p) => input.primes.includes(p.name));
  const rows: LedgerRow[] = [];
  let totalBase = 0, total = 0, issues = 0;
  const totalPrimes = chosen.map(() => 0);

  for (let k = 0; k <= span; k++) {
    const month = addMonths(input.start, k);
    const grid = versionAt(data.versions, month);
    const degree = grid ? degreeAt(grid.degrees, input.initialDegree, k) : null;
    const cat = grid?.categories.find((c) => c.label === input.category);
    const base = grid && degree && cat ? cat.cells[grid.degrees.findIndex((d) => d.number === degree.number)] ?? null : null;
    const issue = !grid ? 'no-grid' : !cat ? 'unknown-category' : !degree ? 'unknown-degree' : base === null ? 'empty-cell' : null;
    const primes = chosen.map((p) => versionAt(p.rates, month)?.millimes ?? null);
    let rowTotal: number | null = null;
    if (issue) issues++;
    else {
      rowTotal = base!;
      primes.forEach((v, i) => { if (v !== null) { rowTotal! += v; totalPrimes[i] += v; } });
      totalBase += base!;
      total += rowTotal;
    }
    rows.push({ month, degree: degree?.number ?? null, base, primes, total: rowTotal, issue });
  }
  return { rows, primeNames: chosen.map((p) => p.name), totalBase, totalPrimes, total, issues };
}

/** 605495 → "605.495" ; 1234567 → "1 234.567" (dinars, three decimals: millimes). */
export function formatMillimes(m: number): string {
  const neg = m < 0;
  const a = Math.abs(m);
  const dinars = Math.floor(a / 1000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${neg ? '-' : ''}${dinars}.${String(a % 1000).padStart(3, '0')}`;
}

const MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
export function monthLabel(ym: YearMonth): string {
  const { y, m } = parseYm(ym);
  return `${MONTHS[m - 1]} ${y}`;
}

export function ledgerCsv(l: Ledger): string {
  const head = ['الشهر', 'الدرجة', 'الأجر الأساسي', ...l.primeNames, 'الأجر الخام'];
  const f = (v: number | null) => (v === null ? '' : (v / 1000).toFixed(3));
  const lines = l.rows.map((r) => [r.month, r.degree ?? '', f(r.base), ...r.primes.map(f), f(r.total)].join(','));
  return [head.join(','), ...lines, ['المجموع', '', f(l.totalBase), ...l.totalPrimes.map(f), f(l.total)].join(',')].join('\r\n');
}
