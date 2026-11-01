# FastTrack Content Studio — Final Batch Implementation Handoff (Items 10–14)

> **Document Status:** Complete & Verified Master Handoff Document
> **Prepared By:** Antigravity (Advanced Agentic Pair Programmer)
> **Target Implementer:** Muse AI
> **Target Release:** Roadmap Items 10–14 Unified Batch
> **Execution Constraint:** **DO NOT COMMIT, PUSH, OR DEPLOY WITHOUT EXPLICIT OWNER AUTHORIZATION.** Implement all items as ONE cohesive batch, verify thoroughly, and await owner release instructions.

---

## 1. Batch Overview & Inventory

This document serves as the single source of truth for implementing the approved editorial expansions for FastTrack Roadmap Items 10 through 14.

All 5 items expand **pre-existing, valid routes** on the website. No new routes, directories, or standalone URLs are to be created.

| Item # | Target Page Title | Target Route | Standalone Draft Path | Audit Status | Implementation Type |
| :---: | :--- | :--- | :--- | :---: | :--- |
| **Item 10** | OMAD (23:1) Fasting Method | `/fasting-methods/omad` | `content-studio/drafts/item-10-omad-method.md` | `READY FOR IMPLEMENTATION` | Pre-existing local implementation in working tree (`app/fasting-methods/omad/page.tsx`). Inspect & preserve. |
| **Item 11** | What Breaks a Fast? | `/guides/what-breaks-a-fast` | `content-studio/drafts/item-11-what-breaks-a-fast-expansion.md` | `READY FOR IMPLEMENTATION` | Editorial expansion: Summary table, 3 dedicated H2s (Vaping, Creatine, Cough Drops), 3 FAQs + schema. |
| **Item 12** | What Can You Drink While Fasting? | `/guides/what-can-you-drink-while-fasting` | `content-studio/drafts/item-12-soda-water-seltzer-expansion.md` | `READY FOR IMPLEMENTATION` | Editorial expansion: Section 2 table, dedicated H2 on Soda Water & Seltzer, Brand breakdown H2, 5 FAQs + schema. |
| **Item 13** | How to Choose a Fasting Window | `/guides/how-to-choose-a-fasting-window` | `content-studio/drafts/item-13-early-vs-late-window-expansion.md` | `READY FOR IMPLEMENTATION` | Editorial expansion: Dedicated H2 "Early vs. Late Eating Window", side-by-side comparison table, 3-question filter, 3 FAQs + schema. |
| **Item 14** | Intermittent Fasting for Beginners | `/guides/intermittent-fasting-for-beginners` | `content-studio/drafts/item-14-beginners-7-day-starter-plan.md` | `READY FOR IMPLEMENTATION` | Editorial expansion: Dedicated H2 "Your First 7 Days", 12:12 → 14:10 → 16:8 ramp table, hunger/hydration guidance, Clinical Safety boundaries, 3 FAQs + schema. |

> [!IMPORTANT]
> **Items 9 and 15 Remain Strictly ON HOLD:**
> - **Item 9** (24-Hour Fast / Women's Fasting Guide) and **Item 15** (Water Fasting / Arabic Section) are **NOT** part of this batch.
> - Do **not** draft, implement, stage, commit, or link to Items 9 or 15. They must remain excluded from `app/sitemap.ts` and all on-page navigation.

---

## 2. Pre-Implementation Working Tree Inspection

Before modifying any files, Muse AI must inspect the existing Git working tree:

```bash
git status --short
```

### Critical Working Tree Rules:
1. **Preserve Item 10 Code in `app/fasting-methods/omad/page.tsx`:**
   Item 10 was already fully implemented in `app/fasting-methods/omad/page.tsx` during an earlier task. It incorporates the interactive fasting calculator, structured JSON-LD schemas, and the complete educational guide. **Do not overwrite, reset, or delete this file.** Inspect it against `content-studio/drafts/item-10-omad-method.md` to confirm it matches Part 1 of the draft.
2. **Preserve Sitemap & Dynamic Route Changes:**
   `app/sitemap.ts` and `app/fasting-methods/[slug]/page.tsx` contain existing uncommitted modifications that register `/fasting-methods/omad` statically and exclude draft routes. Preserve these modifications intact.
3. **Preserve Content Studio Tracking:**
   Do not delete or alter `content-studio/` files during code implementation.

---

## 3. Detailed Per-Item Implementation Instructions

### Item 10: OMAD (23:1) Fasting Method
- **Target File:** `app/fasting-methods/omad/page.tsx`
- **Current Status:** Already implemented in the local working tree.
- **Action for Muse AI:**
  1. Inspect `app/fasting-methods/omad/page.tsx` to verify:
     - Canonical URL is `/fasting-methods/omad`.
     - Interactive `<FastingCalculator defaultProtocol="omad" />` component is embedded.
     - Section headings match Part 1 of `content-studio/drafts/item-10-omad-method.md`.
     - 8 FAQs are rendered in the visible accordion and mapped in the `FAQPage` JSON-LD schema.
     - Individualized clinical cautions for diabetes medications (hypoglycemia with insulin/secretagogues) and blood pressure medications are present.
  2. Confirm `app/sitemap.ts` includes `/fasting-methods/omad`.

---

### Item 11: What Breaks a Fast? (Vaping, Creatine & Cough Drops)
- **Target File:** `app/guides/what-breaks-a-fast/page.tsx`
- **Source Draft:** `content-studio/drafts/item-11-what-breaks-a-fast-expansion.md`
- **Specific Insertions Required:**
  1. **Quick Guide Summary Table (Section 2):** Add the 3 new rows from Part 1, Insertion A:
     - *Vaping & E-Cigarettes* (Context-dependent: Inhaled vapor contains no macronutrient calories; incompatible with religious fasting; follow surgical/anesthesia instructions).
     - *Creatine Monohydrate* (Check formulation: Pure unflavored powder provides negligible calories; flavored/gummy formulations break a fast; timing with meals avoids GI cramping).
     - *Cough Drops & Throat Lozenges* (Health priority: Standard sugar drops break a fast with 10–15 kcal; sugar-free drops/sprays depend on goals; illness recovery overrides fasting).
  2. **Three Dedicated H2 Editorial Sections:** Insert Part 1, Insertions B, C, and D:
     - `## Does Vaping Break a Fast?` (Inhalation vs ingestion, sympathetic stimulation, appetite, gastric tolerance, pre-operative anesthesia compliance).
     - `## Does Creatine Break a Fast?` (Pure monohydrate vs gummies vs carbohydrate powders, cellular nutrient sensing, timing with meals inside eating window).
     - `## Do Cough Drops and Throat Lozenges Break a Fast?` (Sugar-based vs sugar-free drops, active throat sprays, health and recovery priority).
  3. **FAQ Accordion & Schema:** Add the 3 new FAQs into the `FAQS` array and verify they appear in both the visible UI and the `FAQPage` JSON-LD schema:
     - *"Does vaping break a fast?"*
     - *"Does creatine break a fast?"*
     - *"Do cough drops or throat lozenges break a fast?"*
  4. **Internal Link Verification:** Verify cross-links point to:
     - `/fasting-methods/16-8`
     - `/fasting-methods/20-4`
     - `/guides/what-can-you-drink-while-fasting`
     - `/electrolytes-while-fasting`
     - `/#calculator`

---

### Item 12: What Can You Drink While Fasting? (Soda Water, Seltzer & Brand Drinks)
- **Target File:** `app/guides/what-can-you-drink-while-fasting/page.tsx`
- **Source Draft:** `content-studio/drafts/item-12-soda-water-seltzer-expansion.md`
- **Specific Insertions Required:**
  1. **Quick Guide Table (Section 2):** Add the 4 new rows from Part 1, Insertion A:
     - *Soda water & club soda (unflavored)* (Yes: 0 kcal, trace electrolytes from mineral salts).
     - *Plain & flavored seltzers (0 cal / essence-only)* (Usually yes: 0 kcal, natural essences like LaCroix/Bubly; clean fasting nuance).
     - *Seltzers with real fruit juice (e.g., Spindrift)* (No: 2 to 17 kcal and 1 to 3 g sugar from squeezed juice; belongs in eating window).
     - *Zero-sugar energy drinks (e.g., Celsius, Monster Zero)* (Context-dependent: 0–15 kcal; fits weight loss; incompatible with gut rest; empty stomach tolerance caution).
  2. **Expand Section 3:** Replace the 3-sentence sparkling water callout with the full editorial section:
     - `## Can I Drink Soda Water While Fasting?` (Seltzer vs. Club Soda vs. Soda Water vs. Mineral Water table, tonic water sugar warning, Maughan et al. 2016 Beverage Hydration Index, gastric distension & satiety, dental enamel acidity).
  3. **New Dedicated H2 Brand Breakdown:** Insert following Section 10 or 11:
     - `## Brand-Specific Drinks: LaCroix, Spindrift, and Zero-Sugar Energy Drinks` (Unsweetened essence seltzers, Spindrift real fruit juice analysis, Zero-sugar energy drink trade-offs across weight loss vs gut rest vs stomach tolerance).
  4. **FAQ Accordion & Schema:** Add the 5 new FAQs to the `FAQS` array and `FAQPage` schema:
     - *"Can I drink soda water while fasting?"*
     - *"Can you drink seltzer while fasting?"*
     - *"Does Spindrift break a fast?"*
     - *"Can I drink zero-sugar energy drinks like Celsius while fasting?"*
     - *"Does carbonated water cause acid reflux or harm teeth during a fast?"*

---

### Item 13: How to Choose a Fasting Window (Early vs. Late Eating Windows)
- **Target File:** `app/guides/how-to-choose-a-fasting-window/page.tsx`
- **Source Draft:** `content-studio/drafts/item-13-early-vs-late-window-expansion.md`
- **Specific Insertions Required:**
  1. **Dedicated H2 Editorial Section:** Insert between Section 6 ("Think About Your Sleep Schedule") and Section 7 ("Consider Work, Exercise, and Social Meals"):
     - `## Early vs. Late Eating Window: Which Is Better?`
     - Side-by-side comparison table (eTRE vs standard midday/late window).
     - Early window analysis (circadian insulin sensitivity, sleep digestive buffer, social friction).
     - Midday/late window analysis (social ease, skipping breakfast, bedtime digestive caution).
     - Broader scientific consensus: weight loss driven by energy balance and adherence; 2025 NIA research summary on 8-hour window timing equivalence.
     - The 3-Question Decision Filter (Family dinner anchor? Morning hunger? Sleep/reflux sensitivity?).
     - The Hybrid Sweet Spot (10:00 AM – 6:00 PM).
  2. **FAQ Accordion & Schema:** Add the 3 new FAQs into the `FAQS` array and `FAQPage` schema:
     - *"Is an early eating window better than a late eating window?"*
     - *"Is it better to skip breakfast or skip dinner when intermittent fasting?"*
     - *"What if my work or family schedule prevents me from eating dinner before 8:00 PM?"*

---

### Item 14: Intermittent Fasting for Beginners (7-Day Starter Plan & Clinical Safety)
- **Target File:** `app/guides/intermittent-fasting-for-beginners/page.tsx`
- **Source Draft:** `content-studio/drafts/item-14-beginners-7-day-starter-plan.md`
- **Specific Insertions Required:**
  1. **Dedicated H2 Section — "Your First 7 Days: A Realistic Starter Plan":** Insert after Section 8 ("How Can a Fasting Calculator Help?"):
     - Gradual ramp philosophy (avoiding Day 1 burnout).
     - The 7-Day Beginner Fasting Ramp Table (Days 1–2: 12:12; Days 3–4: 14:10; Days 5–6: 16:8; Day 7: Calibration).
     - Day-by-day progression guide with clear daily action tasks.
     - Practical guidance: managing periodic hunger waves (ghrelin surges without rigid 20-minute claims), hydration with plain water/tea (clarifying that routine salt-water/electrolytes are unnecessary for standard daily fasts), and balanced eating without starvation.
     - Emphasize that continuing on 12:12 or 14:10 is completely valid; advancing to 16:8 is not mandatory.
  2. **Dedicated H2 Section — "Who Should Seek Medical Guidance & Who Should Avoid Fasting":** Insert directly after the starter plan:
     - Clinical boundaries summary table.
     - Absolute exclusions: pregnancy, breastfeeding, history of eating disorders, minors under 18, underweight ($BMI < 18.5$).
     - Mandatory clinician oversight: diabetes medications (insulin/sulfonylureas hypoglycemia risk), blood pressure medications, food-dependent drugs.
     - Red flags for immediately breaking a fast (dizziness, fainting, extreme shaking, nausea).
  3. **FAQ Accordion & Schema:** Add the 3 new FAQs into the `FAQS` array and `FAQPage` schema:
     - *"What is the best way to start intermittent fasting for the first time?"*
     - *"Is it normal to feel hungry or have headaches during the first few days?"*
     - *"Can I take medications or vitamins during my fasting window?"*

---

## 4. Unified Batch Quality & Verification Checklist

When Muse AI implements Items 10–14, it must execute and pass the following quality gates in order:

### 1. Code Quality & Formatting
```bash
git diff --check
```
*Requirement:* No trailing whitespace, merge conflict markers, or syntax errors.

### 2. TypeScript Static Typecheck
```bash
npx tsc --noEmit
```
*Requirement:* Clean exit code 0; zero type errors across all pages, components, and schema mappings.

### 3. Unit Test Suite
```bash
npm test
```
*Requirement:* All unit tests pass cleanly (minimum 52/52 tests passing).

### 4. Production Build & Static Route Generation
```bash
npm run build
```
*Requirement:*
- Build completes successfully with zero errors.
- Confirm all target routes are statically generated:
  - `○ /fasting-methods/omad`
  - `○ /guides/what-breaks-a-fast`
  - `○ /guides/what-can-you-drink-while-fasting`
  - `○ /guides/how-to-choose-a-fasting-window`
  - `○ /guides/intermittent-fasting-for-beginners`
- Confirm `app/sitemap.ts` includes `/fasting-methods/omad` and excludes held items (`/fasting-methods/24-hour-fast`, `/fasting-methods/water-fasting`).

### 5. Structured Data & HTML Validation
- Verify JSON-LD schemas on all 5 pages:
  - `Article` schema has valid headline, author, datePublished, publisher, and canonical `@id`.
  - `BreadcrumbList` schema has valid item hierarchy.
  - `FAQPage` schema `mainEntity` array matches the visible questions in the UI.

---

## 5. Post-Implementation Hold & Deployment Protocol

1. **NO AUTO-DEPLOY:** Muse AI must **NOT** run `git commit`, `git push`, or trigger Vercel/production deployment.
2. **HOLD STATE:** Upon passing all verification checks, Muse AI must report:
   - Exact files modified in the batch.
   - Output summary of `npx tsc --noEmit`, `npm test`, and `npm run build`.
   - Confirmation that Items 9 and 15 remain strictly excluded.
   - A request for explicit owner review and release authorization before staging or deploying.
