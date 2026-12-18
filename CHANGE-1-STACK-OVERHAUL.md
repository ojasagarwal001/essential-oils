# CHANGE SPECIFICATION 1: COMPLETE OVERHAUL OF THE STACK (ZERO-SERVER ARCHITECTURE)

> **Document Status**: Final Architecture & Reference Guide  
> **Target Architecture**: Pure Static HTML/CSS/JavaScript (Zero Node.js/Next.js Server Runtime)  
> **Entry Point**: `index.html` (Standalone, zero-server runnable)  
> **Project**: India Essential Oils (Mother Herbs Pvt. Ltd.)

---

## 1. Executive Summary & Objective

The primary objective of this overhaul is to eliminate all server-side runtimes, server actions, Node.js edge functions, and backend server dependencies. The entire platform must operate natively by opening or serving `index.html`.

### 1.1 The Golden Rules of the Zero-Server Stack
1. **Zero Server Dependency**: No Node.js runtime, no Next.js server, no Express/Koa backend, no serverless functions, no background daemons required to run any page or feature.
2. **Instant Runnable Entry Point (`index.html`)**: The entire website, with all navigation, search, catalog filtering, quotation system, chatbot intelligence, and media showcases, must run when launching `index.html` (both over standard static HTTP hosting and standalone `file:///` browser execution).
3. **Relative File Referencing**: Every internal link, stylesheet, asset, icon, script, and secondary HTML page must be referenced relatively from `index.html` (e.g., `./products.html`, `./about.html`, `./css/styles.css`, `./js/app.js`, `./images/...`).
4. **All Backend Logic Re-anchored to Client**: Every API route previously hosted under `/api/*` is decommissioned and replaced with pure client-side JavaScript logic or direct secure client-to-cloud transports.
5. **Identical Visual and Functional Fidelity**: No alterations to the visual appearance (frosted liquid glass aesthetic, botanical color palettes, typography, animations) and zero changes to text content.

---

## 2. Deconstruction of the Existing Next.js Server Stack

The current application relies on the following Next.js server layers that must be completely removed:

| Current Next.js Server Feature | Current Role | Decommissioning & Client Replacement Strategy |
| :--- | :--- | :--- |
| **Next.js Server Runtime (`next start`)** | Hosts dynamic routes, SSR, server components | Replaced by pure static `.html` files served from filesystem or static CDN. |
| **`/api/search/route.ts`** | Server-side tokenized relevance scoring & DB query | Replaced by in-browser client-side search engine (`search.js`) querying the pre-loaded static catalog (`products-data.js`). |
| **`/api/enquiries/route.ts`** | Legacy serverless email dispatch | Replaced by direct client communication: WhatsApp Commercial Desk + direct mailto + local quote vault. |
| **`/api/subscribe/route.ts`** | Newsletter subscription handler | Replaced by client-side localStorage subscriber log + instantaneous UI success state. |
| **`/api/events/route.ts`** | Product event telemetry (`VIEW`, `INQUIRY`) buffer | Replaced by client-side `localStorage` analytics logger (preserves metrics without waking up any DB). |
| **`/api/catalog/download/route.ts`** | Server-streamed PDF catalog file | Replaced by direct static file download: `<a href="./catalog/India-Essential-Oils-Botanical-Catalog-September-2026.pdf" download>`. |
| **`/api/cron/score/route.ts`** | Popularity score recalculation | Replaced by statically embedded, precomputed popularity scores stored directly on product objects. |
| **`/api/cron/send-pending-enquiries`** | Scheduled email queue flusher | Decommissioned; quotes are dispatched immediately from client or logged to local storage. |
| **`/api/cache/route.ts`** | Redis/LRU cache diagnostic endpoint | Decommissioned; static assets leverage browser cache headers natively. |

---

## 3. The Pure Static Stack Architecture

```
IndiaEssentialOils/
├── index.html                           # PRIMARY ENTRY POINT: Complete Homepage & Gateway
├── products.html                        # Universal Product Catalog (278 products with live filter)
├── product-detail.html                  # Master Dynamic PDP (URL-parameterized: ?slug=lavender-oil)
│
├── about.html                           # Corporate Overview & 3-Step Ordering
├── about-profile.html                   # Detailed Company Profile & Infrastructure History
├── about-why-us.html                    # Manufacturing Differentiators & USPs
├── about-trust-we-built.html            # Quality Assurance & Track Record
├── about-how-to-order.html              # B2B Procurement Workflow
├── about-countries-we-serve.html        # Export Destinations (65+ Countries)
├── about-industries-we-serve.html       # Industrial Client Segments (Cosmetics, Pharma, etc.)
│
├── packaging.html                       # Cleanroom Packaging Master Hub
├── packaging-sizes.html                 # Container Dimensions (5ml to 200kg)
├── packaging-process.html               # Nitrogen Displacement Bottling Protocol
├── packaging-policy.html                # Quality & Bottling Standards
├── packaging-shipment-policy.html       # Priority Air & Ocean Export Logistics
│
├── infrastructure.html                  # Distillation Plants, Cold Presses, SFE Units
├── quality.html                         # GC-MS Laboratory & Analytical Testing
├── certifications.html                  # WHO-GMP, ISO 9001:2015, US FDA, Halal, Kosher
├── faqs.html                            # Searchable Botanical & Export FAQs
├── contact.html                         # Corporate B2B Quotation Portal
├── request-quote.html                   # Multi-Item Wholesale RFQ Form
├── batch-lookup.html                    # Interactive GC-MS Report & CoA Verifier
├── blog.html                            # Botanical & Scientific Article Directory
├── blog-detail.html                     # Technical Article Viewer (?slug=...)
├── privacy.html                         # Commercial Privacy Policy
├── terms.html                           # Standard Terms of Sale & Incoterms
├── admin.html                           # Local Commercial Metrics & Enquiry Vault
│
├── css/
│   ├── styles.css                       # Compiled Tailwind v4 + Custom Frosted Liquid Glass tokens
│   └── fonts.css                        # Webfont declarations (Inter & Lora)
│
├── js/
│   ├── products-data.js                 # Complete static catalog (all 278 products fully hardcoded)
│   ├── app.js                           # Global UI: Navbar, Mobile Drawer, Floating Dock, Sticky Header
│   ├── search.js                        # Client-side weighted relevance search engine
│   ├── email-service.js                 # Client-side quote dispatcher (Email + WhatsApp + Backup)
│   ├── chatbot.js                       # AI Botanical & Export Consultant NLP engine
│   ├── batch-data.js                    # Hardcoded GC-MS test reports & CoA records
│   ├── blog-data.js                     # Full editorial articles & technical papers
│   └── world-map-data.js                # SVG coordinates & path data for global presence map
│
├── images/                              # Static imagery (Industries, infrastructure, logos, hero)
├── products/                            # 278 pre-composited 3D bottle renders (.webp)
├── labels/                              # 278 high-resolution master label vector SVGs (.svg)
├── templates/                           # Bottle photography templates (10ml, 100ml, 200ml)
└── catalog/                             # Downloadable PDF Wholesale Catalog (September 2026)
```

---

## 4. Re-architecting Core Backend Services into HTML/Client

### 4.1 Client-Side Search Engine (`js/search.js`)
Instead of `fetch('/api/search?q=...')`, `search.js` operates directly on `window.PRODUCTS_CATALOG` in memory:
- **Zero Network Delay**: 0ms execution time, completely synchronous or microtask-based.
- **Scoring Rules**:
  - Exact/prefix match on `product.name`: +100 / +60 points.
  - Botanical name match on `product.botanicalName`: +50 points.
  - Category match on `product.category`: +30 points.
  - Short specification / origin match: +25 points.
  - Description body match: +15 points.
  - Weighted with `product.popularityScore` (normalized 0–100).
- **Universal Search Bar**: Bound to input events across `index.html` and `products.html`, instantly rendering suggestions with thumbnails, category pills, and MOQs.

### 4.2 Client-Side Email & Quote Service (`js/email-service.js`)
Replaces legacy server-side routes with direct communication channels:
1. **Tier 1 (Instant Serverless API Dispatch)**:
   - Direct WhatsApp and mailto links sending inquiries to `rahul@motherherbs.com` with reference ID, company name, required docs, and quantities.
2. **Tier 2 (Direct WhatsApp Commercial Desk Dispatch)**:
   - Automatically prepares a formatted WhatsApp deep link (`https://api.whatsapp.com/send?phone=919999...&text=...`) containing the exact quotation details so the customer can instantly confirm via chat.
3. **Tier 3 (Local Vault Persistence & mailto Fallback)**:
   - Inquiries are serialized and saved to browser `localStorage.getItem('ieo_enquiry_vault')`. The user can view/export their quotation history at any time.

### 4.3 AI Botanical & Export Consultant (`js/chatbot.js`)
The chatbot previously used `chatbot-matcher.ts` and `chatbot-faq.json`.
- In the new stack, both files are compiled into `js/chatbot.js`.
- The matching regex, intent classification (pricing, MOQ, CoA, shipping, private label), and FAQ response generation execute 100% in the browser.
- Chat history is persisted in `sessionStorage`.

### 4.4 Interactive CoA & Batch Lookup (`batch-lookup.html` + `js/batch-data.js`)
- Users enter batch numbers (e.g., `IEO-LAV-2024-08`, `IEO-SAN-2024-05`).
- The page searches `window.BATCH_DATABASE` synchronously.
- Renders GC-MS peak percentages, compound distribution, physical constants (optical rotation, refractive index, specific gravity), and offers a client-side printable/exportable CoA.

---

## 5. CSS & Styling Migration Strategy

1. **Compilation of Tailwind CSS v4**:
   - The project uses `@tailwindcss/postcss` and `src/app/globals.css`.
   - All used CSS classes across all components are compiled into a production-minified `css/styles.css`.
2. **Frosted Liquid Glass Tokens**:
   - Liquid glass CSS variables (`--glass-bg`, `--glass-border`, `--glass-blur`, `--brand-purple`, `--brand-gold`, `--text-primary`) are cleanly defined in `:root`.
3. **Typography**:
   - Google Fonts (Inter for modern sans-serif body, Lora for editorial serif headings) are embedded via `@import` or `<link rel="stylesheet">` with `display: swap`.

---

## 6. Verification Protocol for Change 1

- [ ] **Zero-Server Run**: Double-click `index.html` directly from macOS Finder / file explorer; verify page renders fully with styling, images, and fonts.
- [ ] **Static Server Run**: Serve via `npx serve .` or Python `python3 -m http.server 8000`; verify all pages resolve without 404s.
- [ ] **Console Cleanliness**: Inspect browser DevTools Console; confirm 0 network errors, 0 failed asset loads, and 0 unresolved script references.
- [ ] **Link Integrity**: Click through every header link, footer link, and card from `index.html`; confirm every destination loads cleanly.
- [ ] **Responsive Viewport Test**: Verify layout integrity across Mobile (375px), Tablet (768px), and Desktop (1280px+).

