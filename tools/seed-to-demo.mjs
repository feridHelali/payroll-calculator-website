// Seed de l'application → données de la démo du site (src/data/clothing.json).
// Lit les grilles MENSUELLES (tableNumber 2) et les primes mensuelles de l'accord « vêtements » (avenant 18)
// dans ../PayrollCalculator/data/seed/agreements/. Le résultat est versionné : Render n'a pas besoin du dépôt de l'app.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
const dir = process.argv[2] ?? '../PayrollCalculator/data/seed/agreements/vetements_tisses_et_prets_a_porter';
const seed = JSON.parse(await readFile(join(dir, 'seed.json'), 'utf8'));
const toMillimes = (s) => Math.round(Number(s) * 1000);

const versions = [];
for (const t of seed.tables.filter((t) => t.salaryType === 'Monthly')) {
  const rows = (await readFile(join(dir, t.file), 'utf8')).trim().split(/\r?\n/).map((l) => l.split(','));
  const [header, years, ...cats] = rows;
  const degrees = header.slice(1).map((d, i) => ({ number: Number(d), yearsInDegree: Number(years[i + 1]) }));
  versions.push({
    from: t.from.slice(0, 7),
    source: t.source,
    degrees,
    categories: cats.map(([label, ...cells]) => ({ label, cells: cells.map((c) => (c === '' ? null : toMillimes(c))) })),
  });
}
versions.sort((a, b) => a.from.localeCompare(b.from));
const primes = seed.primes
  .filter((p) => p.unit === 'PerMonth')
  .map((p) => ({ name: p.name, appliesTo: p.appliesTo, conditions: p.conditions, rates: p.rates.map((r) => ({ from: r.from.slice(0, 7), millimes: toMillimes(r.value), source: r.source })) }));
const out = { agreement: 'الاتفاقية المشتركة القطاعية لصناعة الملابس المنسوجة والجاهزة', rider: 18, status: seed.status, versions, primes };
await mkdir('src/data', { recursive: true });
await writeFile('src/data/clothing.json', JSON.stringify(out, null, 1) + '\n');
console.log(`clothing.json: ${versions.length} monthly grids, ${primes.length} primes`);
