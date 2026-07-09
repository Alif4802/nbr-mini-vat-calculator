# NBR Mini-VAT Calculator
### Product Specification & System Blueprint (v1.0)
*Prepared for: Open-source repository bootstrap — Dhaka F-Commerce & SME tooling*

---

## 0. Product Vision

A single-page, no-login, no-backend web tool that lets a small Bangladeshi merchant or F-Commerce seller type in a price and instantly see:
- What VAT tier applies to their product/service category
- Whether Supplementary Duty (SD) stacks on top
- Whether the buyer will withhold VAT at source (VDS)
- The final payable and net-receivable figures, broken down like a mini Mushak invoice

**Design principle:** rates are *data*, not *code*. The VAT & SD Act 2012 is amended almost every fiscal year through SROs (Statutory Regulatory Orders). The entire architecture below is built so that a rate change is a one-file JSON edit and a PR — never a component rewrite.

**Non-goals for MVP:** VAT registration/enlistment, actual Mushak-9.1 e-filing, multi-branch consolidation, income tax. This is a *calculator*, not a compliance/filing system.

---

## 1. Core MVP Features

### 1.1 Feature breakdown (user actions → system response)

| # | User Action | System Behavior |
|---|---|---|
| F1 | Enter a **Base Price** (BDT) | Validates numeric input, formats with thousands separator live |
| F2 | Toggle **Price Type**: VAT-Exclusive vs VAT-Inclusive | Switches formula: Exclusive → `price × rate`; Inclusive → `price × rate/(100+rate)` |
| F3 | Select a **Sector/Category** from dropdown (e.g. Standard Goods, IT/ITES, Restaurant, Trading, Wholesale, Custom) | Auto-populates the applicable VAT rate + flags if that sector uses a *Truncated Value Base* |
| F4 | Override the **VAT Rate** manually | Any dropdown-suggested rate remains editable — critical because SROs update faster than any hardcoded list |
| F5 | Toggle **Truncated Base %** (on for sectors like IT-enabled services) | Recalculates VAT on `Base Price × Truncation %` instead of full price |
| F6 | Toggle **Supplementary Duty (SD)** on/off + enter SD rate | SD is applied to market value *before* VAT is layered on top (SD-inclusive value becomes the new VAT base) |
| F7 | Toggle **VAT Deduction at Source (VDS)** — None / Full / One-Third / Custom % | Computes the amount the buyer will withhold and remit directly to the government on the seller's behalf, and shows seller's *net receivable* separately from *total payable by buyer* |
| F8 | View **Live Breakdown Table** | Updates on every keystroke/selection with no "Calculate" button — this is a dashboard, not a form-submit tool |
| F9 | Open **Rate Reference Modal** | Quick-glance table of common Third Schedule rates, purely informational, sourced from the config file so it's always in sync with what the calculator actually uses |
| F10 | Open **Disclaimer Modal** | States the tool is unofficial, for indicative use only, and links to the official revenue authority for verification |

### 1.2 MVP Feature Priority (MoSCoW)

- **Must have:** F1–F4, F6, F7, F8, F10
- **Should have:** F5 (truncated base), F9 (rate reference)
- **Could have (Phase 2):** multi-line invoice builder, PDF/Mushak-style export, dark mode, shareable calculation URL
- **Won't have (MVP):** user accounts, saved history, e-filing integration, multi-currency

### 1.3 Explicit calculation formulas (for the logic layer)

```
// 1. Determine VATable Value (accounts for truncation)
vatableValue = isTruncated
  ? basePrice * (truncationPercent / 100)
  : basePrice

// 2. Layer Supplementary Duty (SD) first, if applicable
sdAmount = sdEnabled ? vatableValue * (sdRate / 100) : 0
sdInclusiveValue = vatableValue + sdAmount

// 3. Apply VAT (on SD-inclusive value)
vatAmount = priceType === 'exclusive'
  ? sdInclusiveValue * (vatRate / 100)
  : sdInclusiveValue * (vatRate / (100 + vatRate))   // reverse-calc if price is VAT-inclusive

// 4. Total payable by the buyer
totalPayable = priceType === 'exclusive'
  ? basePrice + sdAmount + vatAmount
  : basePrice + sdAmount   // VAT was already embedded

// 5. VAT Deduction at Source (VDS) — withheld by buyer, remitted directly to govt
vdsAmount = vdsMode === 'none' ? 0
  : vdsMode === 'full' ? vatAmount
  : vdsMode === 'oneThird' ? vatAmount / 3
  : vatAmount * (customVdsPercent / 100)

// 6. Net amount the seller actually receives
netReceivable = totalPayable - vdsAmount
```

> This formula set intentionally mirrors the increasing/decreasing adjustment logic under Sections 48–50 of the VAT & SD Act 2012 (buyer withholds → buyer books an increasing adjustment → seller books a decreasing adjustment). The calculator does not need to model ledger adjustments, just show the resulting cash split.

---

## 2. UI/UX Component Architecture

Single-page dashboard, mobile-first (most F-Commerce sellers price-check from a phone while messaging on Facebook), responsive breakpoint collapse from 2-column to stacked.

### 2.1 Page/Screen Map

```
/                → Dashboard (the entire product lives here for MVP)
/about           → About + methodology + disclaimer (optional standalone route)
```

### 2.2 Component Tree (visual/structural, not file paths)

```
<App>
 └─ <DashboardPage>
     ├─ <Navbar>
     │   ├─ Logo + "NBR Mini-VAT Calculator" wordmark
     │   ├─ <RateReferenceModalTrigger />   (F9)
     │   ├─ <ThemeToggle />                 (Phase 2)
     │   └─ GitHub star/link icon
     │
     ├─ <MainGrid>  (2-column on desktop, stacked on mobile)
     │   │
     │   ├─ <InputPanel>  (Card)
     │   │   ├─ <PriceInputField />          — F1
     │   │   ├─ <PriceTypeToggle />          — F2  (segmented control: Exclusive | Inclusive)
     │   │   ├─ <SectorSelect />             — F3  (dropdown, grouped by category)
     │   │   ├─ <VatRateField />             — F4  (numeric, auto-filled but editable, shows source SRO tag)
     │   │   ├─ <TruncatedBaseToggle />      — F5  (conditionally rendered when sector supports it)
     │   │   ├─ <SupplementaryDutyGroup />   — F6  (toggle + rate field, collapsed by default)
     │   │   └─ <WithholdingVatGroup />      — F7  (toggle + mode radio: None/Full/⅓/Custom)
     │   │
     │   └─ <ResultsPanel>  (Card, sticky on desktop scroll)
     │       ├─ <BreakdownTable />           — F8  (rows: Base → +SD → +VAT → =Total → −VDS → =Net Receivable)
     │       ├─ <HighlightCard>              — big bold "Net Receivable" number, the #1 thing a merchant wants
     │       └─ <CopySummaryButton />        — copies plain-text breakdown to clipboard for Messenger/WhatsApp
     │
     ├─ <RateReferenceModal>                 — F9  (table pulled straight from vatRates.config.js)
     ├─ <DisclaimerModal>                    — F10 (shown once per session via localStorage-free session flag)
     └─ <Footer>
         ├─ "Not affiliated with NBR / Revenue Policy & Management Divisions" disclaimer strip
         └─ License + repo link
```

### 2.3 Key UX rules

- **No submit button.** Every field mutates shared state on change; results recompute reactively. This is the single most important UX decision — F-Commerce sellers are speed-checking margins mid-conversation with a customer.
- **Progressive disclosure.** SD and VDS groups start collapsed/off since most simple retail transactions don't need them — surfacing them by default would intimidate a first-time user pricing a t-shirt.
- **Numeric inputs never block on invalid characters** — strip non-numeric on the fly rather than showing a red error while typing.
- **The VAT Rate field is always editable, even when auto-filled.** Never lock it — this is the tool's insurance policy against stale/incorrect config data.
- **Mobile breakpoint:** Results panel moves *above* the input panel on small screens once a calculation exists, so the merchant sees the number without scrolling past a full form (a "results-first" reflow, common pattern in calculator UX).

---

## 3. Tech Stack & Directory Boilerplate

### 3.1 Stack

| Layer | Choice | Why |
|---|---|---|
| Build tool | Vite | Fast HMR, minimal config, ideal for a lightweight static SPA |
| Framework | React 18 | Team familiarity + huge ecosystem |
| Styling | Tailwind CSS | Utility-first, ships small, avoids a separate CSS architecture debate |
| State | Zustand | ~1KB, avoids Context re-render fan-out across many sibling form components (see §4) |
| Icons | lucide-react | Tree-shakeable, consistent stroke style |
| Deployment | Vercel / Netlify / GitHub Pages | Static build, zero backend needed for MVP |
| Testing | Vitest + React Testing Library | Same ecosystem as Vite, fast |

No backend, no database, no auth for MVP — everything is computed client-side. This keeps the "lightweight" promise literal.

### 3.2 Directory Structure

```
nbr-mini-vat-calculator/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── logo.svg
│   │
│   ├── components/
│   │   ├── ui/                        # Dumb, reusable atoms — no business logic
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Toggle.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── Tooltip.jsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   └── calculator/                # Feature-specific, wired to the store
│   │       ├── PriceInputField.jsx
│   │       ├── PriceTypeToggle.jsx
│   │       ├── SectorSelect.jsx
│   │       ├── VatRateField.jsx
│   │       ├── TruncatedBaseToggle.jsx
│   │       ├── SupplementaryDutyGroup.jsx
│   │       ├── WithholdingVatGroup.jsx
│   │       ├── BreakdownTable.jsx
│   │       ├── HighlightCard.jsx
│   │       ├── RateReferenceModal.jsx
│   │       └── DisclaimerModal.jsx
│   │
│   ├── config/                        # ⭐ THE SOURCE OF TRUTH — see §4.1
│   │   ├── vatRates.config.js
│   │   ├── sectors.config.js
│   │   └── vds.config.js
│   │
│   ├── store/
│   │   └── calculatorStore.js         # Zustand store — single source of UI state
│   │
│   ├── lib/
│   │   ├── vatEngine.js               # Pure calculation functions (no React, fully unit-testable)
│   │   ├── formatCurrency.js
│   │   └── clipboard.js
│   │
│   ├── hooks/
│   │   └── useVatCalculation.js       # Thin hook wrapping store + vatEngine with memoization
│   │
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   └── AboutPage.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── tests/
│   └── vatEngine.test.js              # Test the math first — it's the whole product
│
├── .env.example
├── index.html
├── tailwind.config.js
├── vite.config.js
├── package.json
├── LICENSE                            # MIT recommended for open-source adoption
├── CONTRIBUTING.md                    # How to submit a rate-update PR when NBR/RMD issues a new SRO
└── README.md
```

### 3.3 Why `config/` is its own top-level folder, not buried in `lib/`

This is the most important structural decision in the whole repo. `config/` should be the *only* place numeric tax rates ever appear in the codebase. Example shape:

```js
// src/config/vatRates.config.js
export const VAT_RATES_VERSION = "FY2025-26-v1"; // bump this every Finance Ordinance cycle

export const SECTOR_RATES = [
  {
    id: "standard",
    label: "Standard Goods & Services",
    rate: 15,
    truncated: false,
    sourceRef: "VAT & SD Act 2012, Third Schedule — general rate",
  },
  {
    id: "it_ites",
    label: "IT / ITES / Freelance Services",
    rate: 15,
    truncated: true,
    truncationPercent: 33, // illustrative — verify against current SRO before shipping
    sourceRef: "Third Schedule — truncated value base for IT-enabled services",
  },
  {
    id: "restaurant",
    label: "Restaurant",
    rate: 7.5,
    truncated: false,
    sourceRef: "Third Schedule — restaurant services",
  },
  {
    id: "trading_wholesale",
    label: "Wholesale / General Trading",
    rate: 5,
    truncated: false,
    sourceRef: "Third Schedule — local trading stage",
  },
  {
    id: "custom",
    label: "Custom / Other",
    rate: null, // forces manual entry
    truncated: false,
  },
];
```

Every number in this file should carry a `sourceRef` comment/field pointing at the Third Schedule clause or SRO number it came from. **Before your first public release, every rate value in this file must be independently verified against the current gazetted SRO** — the figures above are illustrative placeholders for the architecture, not verified tax advice.

---

## 4. Core Logic Plan — State Management & Real-Time Calculation

### 4.1 Why Zustand over Context/useReducer

You have ~7 interdependent form inputs (price, price type, sector, VAT rate, truncation, SD, VDS) all feeding one derived result. Two common React patterns and why one wins here:

| Pattern | Problem at this scale |
|---|---|
| `useState` × 7, lifted to a parent | Works, but any single field change re-renders the *entire* dashboard tree, including unrelated sibling inputs — noticeable jank on low-end Android phones common among the target F-Commerce user base |
| React Context + `useReducer` | Solves prop-drilling, but Context has no built-in selector mechanism — every component consuming the context re-renders on *any* state change, even to fields it doesn't read |
| **Zustand store with selectors** *(recommended)* | Each component subscribes only to the slice of state it needs via a selector function. Changing `basePrice` does not re-render `SectorSelect`. No provider wrapper needed. ~1KB bundle cost. |

### 4.2 Store shape

```js
// src/store/calculatorStore.js
import { create } from 'zustand';

export const useCalculatorStore = create((set) => ({
  basePrice: 0,
  priceType: 'exclusive',       // 'exclusive' | 'inclusive'
  sectorId: 'standard',
  vatRate: 15,
  truncationEnabled: false,
  truncationPercent: 100,
  sdEnabled: false,
  sdRate: 0,
  vdsMode: 'none',               // 'none' | 'full' | 'oneThird' | 'custom'
  vdsCustomPercent: 0,

  setField: (key, value) => set({ [key]: value }),
  applySectorPreset: (sector) => set({
    sectorId: sector.id,
    vatRate: sector.rate ?? 0,
    truncationEnabled: sector.truncated,
    truncationPercent: sector.truncationPercent ?? 100,
  }),
  reset: () => set({ basePrice: 0, sdEnabled: false, vdsMode: 'none' }),
}));
```

Components subscribe narrowly:

```js
// Only re-renders when basePrice changes — nothing else
const basePrice = useCalculatorStore((s) => s.basePrice);
```

### 4.3 Keeping the calculation itself out of components

The math (§1.3) lives in `lib/vatEngine.js` as **pure functions with zero React dependency**. This gives you two wins:
1. **Unit-testable in isolation** — `tests/vatEngine.test.js` can assert exact BDT figures without mounting any component.
2. **Swap-proof** — if VDS rules or truncation logic change next fiscal year, only `vatEngine.js` and `config/` change; no component touches calculation logic directly.

`hooks/useVatCalculation.js` is the only bridge between store and engine, and it's where memoization happens:

```js
export function useVatCalculation() {
  const state = useCalculatorStore((s) => ({
    basePrice: s.basePrice,
    priceType: s.priceType,
    vatRate: s.vatRate,
    truncationEnabled: s.truncationEnabled,
    truncationPercent: s.truncationPercent,
    sdEnabled: s.sdEnabled,
    sdRate: s.sdRate,
    vdsMode: s.vdsMode,
    vdsCustomPercent: s.vdsCustomPercent,
  }));

  return useMemo(() => calculateVat(state), [
    state.basePrice, state.priceType, state.vatRate,
    state.truncationEnabled, state.truncationPercent,
    state.sdEnabled, state.sdRate, state.vdsMode, state.vdsCustomPercent,
  ]);
}
```

`useMemo` ensures `calculateVat()` — which is trivial arithmetic here, but could grow — only re-runs when an actual input changed, not on every parent re-render.

### 4.4 Avoiding jank on the numeric input specifically

The price field is the one input that changes on every keystroke, so it's the one place worth debouncing:
- Keep the input's own local `useState` for instant visual feedback (what the user sees as they type).
- Push the debounced value (~120–150ms) into the Zustand store, which is what drives the actual calculation.
- Every other input (dropdowns, toggles) writes to the store immediately — no debounce needed since those fire once per interaction, not per keystroke.

This two-tier approach (local state for render, debounced global state for computation) is the standard fix for "typing feels laggy" in real-time calculators.

---

## 5. Build Roadmap

| Phase | Scope | Outcome |
|---|---|---|
| **0 — Scaffold** | Vite+React+Tailwind init, folder structure above, empty config files with placeholder rates, MIT license, README | Repo boots, deploys a blank Tailwind page |
| **1 — MVP** | F1–F4, F6, F7, F8, F10; Zustand store; vatEngine.js + tests; responsive dashboard | A merchant can price a single item end-to-end and trust the math |
| **2 — Trust & Reference** | F5 (truncation), F9 (rate reference modal), CONTRIBUTING.md rate-update workflow, sourceRef verification pass against live SRO | Numbers are defensible, not just plausible |
| **3 — Workflow depth** | Multi-line invoice/cart builder, Mushak-6.3-style PDF export, copy-to-clipboard summary, shareable URL (`?price=500&sector=it_ites`) | Useful for an actual sale, not just a one-off estimate |
| **4 — Reach** | Bengali/English toggle, dark mode, PWA offline install, basic localStorage calculation history (opt-in, client-only) | Daily-use tool for a non-technical seller on a mid-range Android phone |

---

## 6. Open-Source & Legal Notes

- **License:** MIT is the standard choice for a community utility like this — permissive enough for other Dhaka fintech/F-Commerce tooling to embed it.
- **Disclaimer requirement (non-negotiable, put it in the footer *and* a modal):** this tool is unofficial, not affiliated with any government revenue body, and provides indicative calculations only — users should verify final figures against the current gazetted SRO or a licensed accountant before filing.
- **Naming stability:** Bangladesh's revenue administration is currently being restructured (NBR → Revenue Policy Division / Revenue Management Division), with implementation still in progress as of early 2026. The legal basis you're actually calculating against — the VAT & SD Act 2012 — is unaffected by which body administers it, but consider keeping the disclaimer worded around "Bangladesh VAT law" rather than the specific administering body, so the repo doesn't need a rename if/when the split is finalized.
- **CONTRIBUTING.md should explicitly invite rate-update PRs** — the biggest long-term risk to this project isn't the code, it's config drift after the next Finance Ordinance. Treat `config/*.config.js` changes as a first-class, welcomed contribution type, distinct from feature PRs.

---

*End of blueprint. This document is designed to be dropped into the repo root as `ARCHITECTURE.md` or split across `README.md` + `CONTRIBUTING.md` as you scaffold.*
