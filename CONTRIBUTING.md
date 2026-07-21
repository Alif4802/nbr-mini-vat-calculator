# Contributing Guide to NBR Mini-VAT Calculator

Thank you for helping keep this tool accurate and useful for Bangladeshi SMEs, F-Commerce merchants, and developers!

---

## 1. Rate Verification & SRO Updates (Highest Priority)

Bangladesh's VAT rates, truncated value bases, and VDS rules change via Statutory Regulatory Orders (SROs) issued by the National Board of Revenue (NBR) and Ministry of Finance, typically during each annual Finance Bill / budget cycle.

This project is built around the principle that **rates are data, not code**. All tax rates live exclusively in `src/config/vatRates.config.js`.

### How to submit a rate update PR:

1. **Locate the target config file**:
   Open `src/config/vatRates.config.js`.

2. **Update the sector definition**:
   Modify the relevant `rate` and `truncationPercent` values.
   ```javascript
   {
     id: 'it_ites',
     label: 'IT / ITES / Freelance Services',
     rate: 15,
     truncated: true,
     truncationPercent: 33,
     sourceRef: 'Third Schedule — SRO No. 180-AIN/2024/225-VAT',
   }
   ```

3. **Cite the official SRO / Gazette reference**:
   Always fill out `sourceRef` with the official SRO number or Third Schedule clause (e.g. `SRO No. XXX-AIN/2025/XXX-VAT`).

4. **Bump the Config Version Tag**:
   Update `VAT_RATES_VERSION` at the top of `src/config/vatRates.config.js` (e.g., `FY2026-27-v1`).

5. **Test and Submit**:
   Run `npm run test` to verify all math calculations pass.
   Open a pull request titled: `rates: update <sector_name> per SRO <number>`.

---

## 2. Product Keyword Mappings (`src/config/products.config.js`)

To help merchants find their VAT category quickly by typing natural language product names (e.g., "Kacchi", "Web Design", "Shirt"), we maintain a keyword mapping file.

### Adding new product keywords:

1. Open `src/config/products.config.js`.
2. Add your keywords under the appropriate sector mapping:
   ```javascript
   {
     name: 'Biryani, Kacchi & Restaurant Catering',
     sectorId: 'restaurant',
     keywords: ['biryani', 'kacchi', 'tehari', 'mutton kacchi', 'cafe'],
   }
   ```
3. Run `npm run test` to verify zero breaking changes.

---

## 3. Core Math & Code Contributions

- **Tax Engine Isolation**: All tax formulas must reside inside `src/lib/vatEngine.js` as pure, side-effect-free functions. Never embed calculation math directly inside React components.
- **State Management**: Use `src/store/calculatorStore.js` (Zustand) for global form state.
- **Testing**: Every new formula feature must be accompanied by unit tests in `tests/vatEngine.test.js`.

---

## 4. Reporting Suspected Rate Errors

If you notice a rate discrepancy but do not have the official gazetted SRO number, please open an Issue on GitHub with:
- Product / sector name
- Suspected correct rate
- Link to NBR portal / news announcement (if available)
