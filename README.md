# NBR Mini-VAT Calculator

An open-source, lightweight VAT/SD calculator for small Bangladeshi startups and F-Commerce
merchants, built to reflect the multi-tiered structure of the VAT & SD Act 2012 — standard and
reduced rates, truncated value bases, Supplementary Duty, and VAT Deduction at Source (VDS).

**Unofficial project.** Not affiliated with the National Board of Revenue, the Revenue Policy
Division, the Revenue Management Division, or any government body. Provides indicative
calculations only — always verify against the current gazetted SRO or a licensed accountant
before filing.

## ⚠️ Status: rates need verification before real use

The values in `src/config/vatRates.config.js` (marked `VAT_RATES_VERSION = 'UNVERIFIED-DRAFT-v0'`)
are architectural placeholders, not confirmed tax figures. **Do not treat this build as
production-accurate until every rate has been checked against the current Third Schedule / SRO.**
See `CONTRIBUTING.md` for how to submit a rate-verification PR.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Running tests

The calculation engine (`src/lib/vatEngine.js`) is pure JavaScript with no React dependency, and
is covered by a Vitest suite:

```bash
npm run test
```

## Project structure

```
src/
├── components/
│   ├── ui/            # Reusable, presentation-only atoms
│   ├── layout/         # Navbar, Footer
│   └── calculator/     # Feature components wired to the store
├── config/              # ⭐ Single source of truth for all tax rates — see warning above
├── store/               # Zustand global state
├── lib/                 # Pure calculation + formatting functions
├── hooks/                # Bridges store ↔ engine, with memoization
└── pages/                # Top-level routes/screens
```

See `ARCHITECTURE.md` for the full product spec and system blueprint this repo was scaffolded
from, including the roadmap for Phase 2+ (multi-line invoices, PDF export, rate reference modal,
Bengali/English toggle).

## Contributing

Rate-update PRs (new SRO, changed Finance Ordinance rates) are a first-class, welcomed
contribution type — see `CONTRIBUTING.md`.

## License

MIT — see `LICENSE`.
