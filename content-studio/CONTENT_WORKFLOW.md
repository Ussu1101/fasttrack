# FastTrack Content Studio — Operating Workflow

This document governs all content production activities within the `content-studio/` workspace. It establishes a strict separation between editorial content creation and website software engineering.

---

## 1. Core Operating Principles

1. **Owner-Supplied Topics Only:** Every topic, expansion, or guide drafted must originate from the approved owner roadmap or explicit owner directive. Never invent, add, or substitute topics.
2. **Zero Code File Modification:** Do not write article copy into Next.js components, `app/` routes, `lib/` files, or configuration files. All deliverables must live exclusively inside `content-studio/drafts/`.
3. **No Autonomous Deployment:** Never commit, push, merge, or deploy files during content studio tasks.
4. **Hold Discipline:** Roadmap Items 9 (24-Hour Fast) and 15 (Water Fasting) are strictly **ON HOLD**. They must not be drafted, scaffolded, or implemented unless explicit owner release is provided.
5. **Single Source of Truth:** Use the existing FastTrack codebase, published articles, and Developer Brief as authoritative references for SEO patterns, URL conventions, voice, and link architecture.

---

## 2. Content Quality & YMYL Guardrails

FastTrack is a fasting education and calculator platform. All content must adhere to health and editorial safety standards:

- **Evidence-Based Framing:** Support all physiological statements with credible peer-reviewed research, clinical trials, or established health authorities. Cautiously frame effects ("evidence suggests", "may support", "varies by individual").
- **No Guaranteed Timelines or Weight Loss:** Never guarantee fat loss, metabolic resets, autophagy milestones, or fixed outcome timelines. Emphasize energy balance, individual adherence, and lifestyle context.
- **No Diagnostic or Prescriptive Language:** Never prescribe specific electrolyte dosages, treat symptoms, or advise readers to "push through" concerning physiological distress (e.g., severe dizziness, weakness, fainting).
- **Nuanced Fast-Breaking Definitions:** Avoid claiming ingredients or non-nutritive sweeteners universally break or do not break a fast. Always clarify that the definition depends on fasting goals (caloric deficit vs. strict circadian rest vs. metabolic study protocols).
- **Prominent Disclaimers:** Every draft must emphasize that content is general educational information, not individualized medical advice.

---

## 3. Mandatory Deliverable Structure for Every Draft

Each draft created in `content-studio/drafts/` must be a self-contained Markdown file containing:

### A. SEO & Technical Handoff Header
- **Proposed Page Title (H1):** Compelling, primary-keyword-optimized title.
- **SEO Meta Description:** 140–160 characters with clear call-to-action and primary keyword.
- **Canonical Route / Suggested Slug:** Target URL following FastTrack URL taxonomy.
- **Primary & Secondary Keywords:** Search queries targeted based on GSC or roadmap data.
- **Search Intent:** Informational, educational, or procedural definition.

### B. Heading & Outline Architecture
- Logical H1 -> H2 -> H3 hierarchy.
- No skipped heading levels.

### C. Complete Article Body Copy
- Full-length, production-ready body copy meeting target depth (no shorthand, placeholders, or "insert text here").
- Clean Markdown formatting with tables, callout boxes, and comparison lists where helpful.

### D. Evidence & Citation Register
- Formally documented list of scientific sources supporting key claims (authors, year, title, journal/source).

### E. Synchronized FAQ Block
- Complete Q&A pairs written in natural, helpful prose matching visible editorial content.

### F. Implementation & Technical Handoff
- **Internal Linking Recommendations:** At least 3 contextual outbound links to existing FastTrack pages and 3 recommended inbound link locations.
- **Image & Visual Asset Brief:** Clear description of proposed diagrams/graphics and recommended descriptive alt-text.
- **Structured Data (JSON-LD) Specification:** Exact schemas recommended (`Article`, `BreadcrumbList`, `FAQPage`, etc.) matching visible headings and FAQs 1:1.

---

## 4. Drafting Lifecycle

1. **Owner Approval:** Owner designates an eligible item from `ARTICLE_QUEUE.md`.
2. **Research & Outline:** Establish search intent, verify medical nuances, and map internal links.
3. **Drafting:** Write complete Markdown document to `content-studio/drafts/[item-slug].md`.
4. **Index Update:** Register the draft filename, word count, and date in `content-studio/ARTICLE_INDEX.md`.
5. **Owner Review:** Present the complete draft and SEO handoff to the owner for feedback or sign-off.
