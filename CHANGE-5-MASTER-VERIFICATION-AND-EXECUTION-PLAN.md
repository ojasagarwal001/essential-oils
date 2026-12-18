# MASTER EXECUTION ROADMAP & VERIFICATION PROTOCOL

> **Document Status**: Master Phased Implementation & Verification Guide  
> **Target**: Flawless Migration to Zero-Server Architecture (`index.html` as Gateway)  
> **Objective**: Zero Mishaps, 100% Content Preservation, Identical Visual & Functional Fidelity  
> **Project**: India Essential Oils (Mother Herbs Pvt. Ltd.)

---

## 1. Executive Phased Roadmap

To avoid any mishaps, the overhaul is broken into 7 sequential, verifiable phases. Each phase requires passing its verification gate before the next phase can begin:

```
[Phase 1: Database Extraction & Local Archival] ──► VERIFIED ✅ (data/database_dump.json)
                         │
                         ▼
[Phase 2: Static Asset & Catalog Compilation]   ──► js/products-data.js (278 SKUs)
                         │
                         ▼
[Phase 3: Client Subsystem & Services Build]    ──► search.js, email-service.js, chatbot.js
                         │
                         ▼
[Phase 4: CSS & Design Token Compilation]       ──► css/styles.css (Tailwind v4 + Glass)
                         │
                         ▼
[Phase 5: HTML Page Generation & Structuring]   ──► index.html + 27 Secondary Pages
                         │
                         ▼
[Phase 6: Multi-Dimensional Verification Audit]  ──► Zero 404s, Zero DB, 100% Content Match
                         │
                         ▼
[Phase 7: Final Signoff & Static Deployment]    ──► Ready for Browser & Static Hosting
```

---

## 2. Phase-by-Phase Breakdown & Verification Gates

### Phase 1: Database Extraction & Local Archival
- **Tasks**:
  1. Connect to Neon Cloud Postgres and extract all rows across `Product`, `Inquiry`, and `ProductEvent`.
  2. Produce a timestamped, structured JSON dump on local disk.
  3. Verify record counts against live database metrics.
- **Status**: **COMPLETED & VERIFIED** ✅
  - File: `data/database_dump.json` (982 KB)
  - Product count: **278**
  - Inquiry count: **14**
  - ProductEvent count: **453**
  - Relational backup: `scripts/backup_source_20260920.sql` (741 KB)
- **Gate 1 Passed**: Local backup is complete and uncorrupted.

---

### Phase 2: Static Asset & Catalog Compilation
- **Tasks**:
  1. Generate `js/products-data.js` containing all 278 products with all 22 attributes, mapped into `window.PRODUCTS_CATALOG`.
  2. Verify all 278 WebP composite images exist in `products/*.webp`.
  3. Verify all 278 SVG flat labels exist in `labels/*.svg`.
  4. Ensure `catalog/India-Essential-Oils-Botanical-Catalog-September-2026.pdf` is present and accessible.
  5. Verify auxiliary data modules: `js/batch-data.js`, `js/blog-data.js`, `js/world-map-data.js`.
- **Verification Gate 2**:
  - Script test: `node -e "const data = require('./data/database_dump.json'); console.log(data.products.length === 278);"` must return `true`.
  - Image check: `ls -1 products/*.webp | wc -l` must show at least 278 files.

---

### Phase 3: Client Subsystem & Services Build
- **Tasks**:
  1. Build `js/search.js`: Port tokenized search scoring logic from `/api/search/route.ts` to client JavaScript.
  2. Build `js/email-service.js`: Implement 4-tier quotation dispatcher (Cloud form + WhatsApp + mailto + localStorage).
  3. Build `js/chatbot.js`: Port domain NLP matcher and FAQ knowledge base into a self-contained client widget.
  4. Build `js/app.js`: Global navbar behavior, sticky header scroll detector, mobile drawer gestures, floating action dock, Google Translate widget initialization.
- **Verification Gate 3**:
  - Run Node-based unit test for `search.js` querying sample botanicals.
  - Test `email-service.js` payload generation and WhatsApp URL encoding.
  - Test `chatbot.js` pattern matching across common buyer queries.

---

### Phase 4: CSS & Design Token Compilation
- **Tasks**:
  1. Compile all Tailwind CSS v4 utility classes and custom components from `src/app/globals.css` into `css/styles.css`.
  2. Freeze custom design tokens:
     - Liquid glass cards: `backdrop-filter: blur(24px) saturate(180%)`
     - Brand color palette: `#7C3AED` (Purple), `#8B5CF6`, `#180D26`, `#FCFAF6`
     - Typography font variables: Inter (Body) and Lora (Serif Headings)
  3. Ensure all responsive breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`) are preserved.
- **Verification Gate 4**:
  - Inspect `css/styles.css`; verify presence of glassmorphic styles, color variables, and animation keyframes.

---

### Phase 5: HTML Page Generation & Structuring
- **Tasks**:
  1. Construct `index.html` as the central entry point and gateway.
  2. Construct `products.html` (Universal catalog with live search, category pills, MOQ filters).
  3. Construct `product-detail.html` (Dynamic PDP driven by `?slug=...` rendering full specifications, GC-MS guarantees, and quote modal).
  4. Construct the Corporate Suite: `about.html`, `about-profile.html`, `about-why-us.html`, `about-trust-we-built.html`, `about-how-to-order.html`, `about-countries-we-serve.html`, `about-industries-we-serve.html`.
  5. Construct the Packaging Suite: `packaging.html`, `packaging-sizes.html`, `packaging-process.html`, `packaging-policy.html`, `packaging-shipment-policy.html`.
  6. Construct Core Pages: `infrastructure.html`, `quality.html`, `certifications.html`, `faqs.html`, `contact.html`, `request-quote.html`, `batch-lookup.html`.
  7. Construct Editorial & Legal: `blog.html`, `blog-detail.html`, `privacy.html`, `terms.html`, `admin.html`.
- **Verification Gate 5**:
  - Every page must contain the unified header, mobile drawer, floating dock, and footer.
  - Every text element must match the original Next.js source character-for-character.

---

## 3. Mishap Prevention & Zero-Defect Checklists

To guarantee zero mishaps during migration, every page and component must pass the following 6 tests:

### Test 1: Zero Server & Offline Execution Test
- **Method**: Disconnect local machine from internet, open `index.html` in Chrome/Safari/Firefox via `file:///` protocol.
- **Success Criteria**:
  - Home page renders completely with all styling, hero banner, and icons.
  - Clicking "Catalog" navigates smoothly to `products.html`.
  - Search bar accepts input and displays filtered products instantly.
  - No CORS errors when loading local JSON or JavaScript.

### Test 2: Database Decommissioning Audit
- **Method**: Run automated grep across all production files:
  ```bash
  grep -rn "PrismaClient\|@prisma\|DATABASE_URL\|findMany\|findUnique" . --exclude="*.sql" --exclude="*.md" --exclude-dir="node_modules"
  ```
- **Success Criteria**: 0 matches. No runtime references to Prisma or external databases exist.

### Test 3: Link Integrity & Zero-404 Crawl
- **Method**: Run a link-crawler across all 28 HTML pages to check internal relative links:
  ```bash
  node scripts/test-link-integrity.js
  ```
- **Success Criteria**: 100% of internal links resolve to valid HTML files or on-page anchor IDs (`#specs`, `#process`).

### Test 4: Content Integrity & Diff Audit
- **Method**: Extract all visible text strings from Next.js page components and compare against the static HTML output.
- **Success Criteria**: 0 content discrepancies. All product names, botanical binomials, CAS numbers, extraction descriptions, addresses, emails, and regulatory certifications match exactly.

### Test 5: Look & Feel Visual Audit
- **Method**: Visual inspection across breakpoints (Mobile 375px, Tablet 768px, Desktop 1280px+):
  - Frosted liquid glass plaques have correct blur and border highlights.
  - Hero carousel cross-fades smoothly.
  - Mobile drawer opens on hamburger tap, closes on backdrop click or swipe up.
  - PDP sticky action bar stays pinned on mobile viewports.

### Test 6: Functional Pipeline Audit
- **Method**: Test each active capability:
  - **Image Pipeline**: Execute `generate_all_labels.ts` and `composite_all_bottles.py`.
  - **Email Service**: Submit RFQ form; verify confirmation modal, WhatsApp redirect, and localStorage entry.
  - **Search**: Search for "lavender", "Abelmoschus", "steam", "co2"; verify instant results.
  - **Chatbot**: Inquire about "MOQ for sandalwood oil" and "GC-MS testing"; verify intelligent answers.
  - **Batch Lookup**: Enter `IEO-LAV-2024-08`; verify GC-MS peak table displays.
  - **Catalog Download**: Click "Download Wholesale Catalog"; verify PDF downloads.

---

## 4. Rollback & Disaster Recovery Plan

1. **Git Isolation**: All changes are committed systematically with descriptive messages.
2. **Database Redundancy**: Both `data/database_dump.json` and `scripts/backup_source_20260920.sql` remain permanently stored on disk.
3. **Next.js Source Preservation**: The original `src/` directory is kept intact during initial static build construction until the static stack passes all 6 verification gates.

---

## 5. Summary of Deliverables

| Specification Document | File Path | Focus Area |
| :--- | :--- | :--- |
| **Change 1** | `CHANGE-1-STACK-OVERHAUL.md` | Zero-server architecture, `index.html` entry point, client API replacements. |
| **Change 2** | `CHANGE-2-DATABASE-REMOVAL.md` | DB extraction, local backup, hardcoded catalog schema, zero DB dependencies. |
| **Change 3** | `CHANGE-3-NAVIGATION-FLOW.md` | 1:1 URL mapping table, navbar, mobile drawer, footer, breadcrumbs. |
| **Change 4** | `CHANGE-4-FUNCTIONALITIES-AND-SERVICES.md` | Image pipeline, client email dispatch, search, chatbot, batch lookup. |
| **Master Plan** | `CHANGE-5-MASTER-VERIFICATION-AND-EXECUTION-PLAN.md` | Phased roadmap, 6-point verification protocols, mishap prevention. |

