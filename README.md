> **Run Claude Code from the workspace folder `D:\05_Payroll_Calculator_Lazhar`** (the parent of this repo),
> not from inside this repo. From there it sees the app, the website and the licensing folder together.

# حاسبة الأجور — website

Showcase and download site for **PayrollCalculator / حاسبة الأجور**, in Arabic (RTL).
Live at **<https://payroll-calc.onrender.com>**. Modelled on the Justicia Assistant site. Plan:
`../PayrollCalculator/design_docs/09_Website_Vitrine/sprint.md`.

## 1. How it fits together

```
D:\05_Payroll_Calculator_Lazhar\          ← run Claude Code here
├── PayrollCalculator\                    public repo: the WPF application, its seed data and design docs
├── payroll-calculator-website\           this repo (PUBLIC): the site + download releases
└── PayrollCalculator-licensing\          NOT a repo: serials-500.csv — never copy anything from it here
```

- **Astro**, 100 % static, built to `dist/`. **Render** static site `payroll-calculator` rebuilds and deploys on every
  push to `main` (`npm ci && npm test && npm run build`).
- **Downloads** = GitHub Releases of **this** repo. File names have **no version number** so the site's
  `releases/latest/download/…` links always point to the newest release.
- **Demo** (`/#try`): the monthly grids of the clothing agreement (rider 18) from the app's seed, turned into
  `src/data/clothing.json` by `npm run seed`; `src/lib/ledger.ts` applies the app's rules (grid in force, degree
  progression, primes). The JSON is committed, so Render never needs the app repo.
- **Security:** hash-based CSP written by Astro into every page, plus HTTP headers on the Render service. No cookies,
  no trackers, no third-party fonts or scripts, no external requests at all.

## 2. Pages

| Path | Content |
|---|---|
| `/` | Hero (real ledger excerpt), facts, before/after, features, interactive ledger demo, how it works, agreements, privacy, steps, roadmap, team, FAQ |
| `/download/` | Installer, portable ZIP, SmartScreen note, install steps (serial, first sign-in), SHA-256 |
| `/contact/` | WhatsApp topics with ready-made messages (serial, agreement texts, bug, install help), phone |
| `/legal/` | Publisher identity (RNE, tax number), licence terms, privacy |

## 3. Commands

```bash
npm ci
npm run dev      # http://localhost:4321
npm test         # ledger logic and generated data (node --test)
npm run build    # → dist/
npm run seed     # ../PayrollCalculator/data/seed → src/data/clothing.json (local only)
npm run brand    # app icon → favicon, brand icons, og.jpg (local only)
```

## 4. Where to change things

Almost everything is in **`src/config.ts`**: `site`, `release` (version, file URLs, sizes, SHA-256), `company`,
`contact` (empty `email` = hidden), `messages` (WhatsApp texts), `team`. FAQ: `src/lib/faqs.ts`. The 20 agreements:
`src/lib/agreements.ts`. Theme colours (same palette as the app): `src/styles/global.css`.

## 5. Publishing a new version of the software

1. In `../PayrollCalculator/dotnet`: `.\release.ps1` (new serials first, if any: see §7).
2. Here: update `release` in `src/config.ts` (version, sizes, SHA-256 from `SHA256SUMS.txt`); `npm run seed` if the
   clothing grids changed.
3. Create the GitHub release with the files **renamed without the version number**:
   ```bash
   gh release create vX.Y.Z PayrollCalculator-Setup.exe PayrollCalculator-Portable.zip SHA256SUMS.txt \
     --title "حاسبة الأجور X.Y.Z" --latest
   ```
4. `git commit` + `git push` → Render redeploys within a minute or two.

## 6. Render

- CLI: `render` (`render login` once). Service **`srv-dc9rjg0u01pc73b4m0g0`** (`payroll-calc`, so the URL is `payroll-calc.onrender.com`;
  the subdomain is fixed when a service is created), first created with `render services create --type static_site …`;
  see `render deploys list <service id>` and `render services`.
- **HTTP headers** are set on the service; `render.yaml` documents them but editing it does **not** change the live
  service by itself.

## 7. Serials (never in this repo)

- The app accepts a serial whose SHA-256 is in `PayrollCalculator/dotnet/src/PayrollCalculator.Infrastructure/Licensing/serials.sha256`
  (500 since the December 2026 build of 1.0.0).
- The plain serials live in `..\PayrollCalculator-licensing\serials-500.csv` (fill in the `Recipient` column).
- New batch: `.\tools\generate-serials.ps1 -Count N -Note "..."` in `PayrollCalculator/dotnet` (writes to the
  licensing folder), then a new release.

## 8. Rules for this public repo

- Never commit serials, sales data, private keys or `.env` files.
- Never publish personal data beyond the business contacts already shown.
- No screenshots of real affairs: only fictitious data.
