# Contributing

## The most valuable contribution: rate verification & updates

Bangladesh's VAT rates, truncated value bases, and VDS categories change via SRO
(Statutory Regulatory Order), typically around each Finance Ordinance / national budget cycle.
This project is only as trustworthy as `src/config/vatRates.config.js` and
`src/config/vds.config.js` are current.

**If you know the current, correctly-sourced rate for a sector:**

1. Open `src/config/vatRates.config.js`.
2. Update the relevant `rate` / `truncationPercent` value.
3. Update `sourceRef` to cite the specific SRO number or Third Schedule clause.
4. Bump `VAT_RATES_VERSION` (e.g. `FY2026-27-v1`).
5. Open a PR titled `rates: update <sector> per SRO <number>`.

Rate PRs do not need to touch any component code and are reviewed/merged quickly — this is
intentional. Please do not bundle a rate update with an unrelated feature change.

## Code contributions

- Keep tax math inside `src/lib/vatEngine.js` — it should remain pure (no React, no store
  access) and fully covered by `tests/vatEngine.test.js`.
- New UI should read/write through `src/store/calculatorStore.js`, not local component state,
  unless the state is purely presentational (e.g. an input's local typing buffer).
- Run `npm run test` before opening a PR.

## Reporting a suspected rate error

If you believe a rate is wrong but aren't sure of the correct current value, please open an
issue rather than guessing — include a link to the SRO or official source if you have one.
