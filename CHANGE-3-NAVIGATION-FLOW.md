# CHANGE SPECIFICATION 3: NAVIGATION ARCHITECTURE & FLOW PRESERVATION

> **Document Status**: Final Architecture & Reference Guide  
> **Target Linking Model**: 100% Preserved Relative HTML Navigation  
> **Entry Point**: `index.html`  
> **Project**: India Essential Oils (Mother Herbs Pvt. Ltd.)

---

## 1. Executive Summary & Objective

The primary requirement for Change 3 is maintaining the exact user experience, page hierarchy, deep-linking structure, and interactive navigation mechanisms from the original Next.js application. No dead links, no broken routes, no missing dropdowns, and no altered user journeys may occur during or after the transition to the static HTML architecture.

---

## 2. Comprehensive URL Mapping Directory

Every route in the Next.js App Router is mapped 1:1 to a clean static HTML file using standard relative pathing:

| Next.js App Router Route | Static HTML Equivalent | Type | Description |
| :--- | :--- | :--- | :--- |
| `/` | `index.html` | Entry Page | Main landing page, hero carousel, universal search bar, category showcase. |
| `/products` | `products.html` | Catalog | Universal catalog displaying all 278 SKUs with search, filters, and sorting. |
| `/products/[category]` | `products.html?category=[category]` | Category Filter | Pre-filters the catalog to one of the 9 divisions (e.g. `?category=co2-oils`). |
| `/products/[category]/[slug]` | `product-detail.html?slug=[slug]` | Dynamic PDP | Full product specification, GC-MS guarantee, quote modal, and benefits. |
| `/about` | `about.html` | Hub Page | Corporate overview, company heritage, and 3-step ordering workflow. |
| `/about/profile` | `about-profile.html` | Subpage | Factory history, primary distillation facilities, Mother Herbs lineage. |
| `/about/why-us` | `about-why-us.html` | Subpage | Value propositions, manufacturing differentiators, pure natural focus. |
| `/about/trust-we-built` | `about-trust-we-built.html` | Subpage | 20+ year export record, client relationships, rigorous quality standards. |
| `/about/how-to-order` | `about-how-to-order.html` | Subpage | Step-by-step B2B procurement, sample ordering, payment & incoterms. |
| `/about/countries-we-serve` | `about-countries-we-serve.html` | Subpage | Interactive map and export destination roster covering 65+ nations. |
| `/about/industries-we-serve` | `about-industries-we-serve.html` | Subpage | Cosmetics, perfumery, pharmaceuticals, food/flavor, aromatherapy. |
| `/packaging` | `packaging.html` | Hub Page | Cleanroom bottling, cushion box packaging, fluorinated canisters, UN drums. |
| `/packaging/sizes` | `packaging-sizes.html` | Subpage | Detailed dimension specifications (5ml to 200kg industrial drums). |
| `/packaging/process` | `packaging-process.html` | Subpage | Nitrogen displacement inerting protocol, cleanroom bottling standards. |
| `/packaging/packaging-policy` | `packaging-policy.html` | Subpage | Quality specifications, leak-proof sealing, drop-test compliance. |
| `/packaging/shipment-policy` | `packaging-shipment-policy.html` | Subpage | Express air cargo logistics, ocean freight, export documentation. |
| `/packaging/faqs` | `faqs.html` | Permanent Link | Preserved redirect to unified FAQs portal. |
| `/infrastructure` | `infrastructure.html` | Standalone Page | Distillation plants, cold-press units, SFE supercritical extractors. |
| `/quality` | `quality.html` | Standalone Page | Analytical laboratory, dual Shimadzu GC-MS, polarimetry, CoAs. |
| `/certifications` | `certifications.html` | Standalone Page | WHO-GMP, ISO 9001:2015, US FDA, Halal, Kosher, MSME registration. |
| `/faqs` | `faqs.html` | Standalone Page | Categorized FAQs with real-time text filter and collapsible accordions. |
| `/contact` | `contact.html` | Standalone Page | Corporate headquarters, export desks, address, phone, and direct WhatsApp. |
| `/request-quote` | `request-quote.html` | Standalone Page | Multi-item wholesale RFQ portal with packaging & documentation options. |
| `/batch-lookup` | `batch-lookup.html` | Tool Page | Real-time GC-MS batch report verifier and Certificate of Analysis viewer. |
| `/blog` | `blog.html` | Hub Page | Botanical and scientific technical articles index. |
| `/blog/[slug]` | `blog-detail.html?slug=[slug]` | Dynamic Article | Full technical guide viewer (e.g. `?slug=understanding-gc-ms-reports`). |
| `/privacy` | `privacy.html` | Legal Page | GDPR and CCPA compliant B2B commercial privacy policy. |
| `/terms` | `terms.html` | Legal Page | Standard commercial terms of sale, FOB/CIF terms, payment policies. |
| `/admin` | `admin.html` | Admin Page | Internal commercial enquiry vault and local telemetry monitor. |

---

## 3. Navigation Components & Interactive State Preservation

### 3.1 Desktop Navigation Bar (`Navbar.tsx` → `js/app.js` & header markup)
- **Brand Logo & Link**:
  - Direct link to `./index.html`.
  - Circular emblem with crisp Mother Herbs / India Essential Oils mark.
- **Scroll State Machine**:
  - Unscrolled on homepage: Transparent backdrop, white high-contrast text.
  - Scrolled (> 20px) or on any subpage: Frosted liquid glass backdrop (`rgba(252, 250, 246, 0.82)`), blur 24px, deep purple text (`#180D26`), and subtle purple bottom border (`rgba(124, 58, 237, 0.15)`).
- **Catalog Mega-Menu Dropdown**:
  - Displays all 9 botanical divisions with SVG icons, descriptions, and trending badges.
  - Links directly to `./products.html?category=[slug]`.
  - Includes quick links to sample SKUs for instant discovery.
  - Footer action: "Browse All 278 Products →" linking to `./products.html`.
- **About Submenu Dropdown**:
  - Profile (`./about-profile.html`)
  - The Trust We've Built (`./about-trust-we-built.html`)
  - Why Us (`./about-why-us.html`)
  - Industries We Serve (`./about-industries-we-serve.html`)
- **Packaging Submenu Dropdown**:
  - Packaging Policy (`./packaging-policy.html`)
  - Shipment Policy (`./packaging-shipment-policy.html`)
- **Direct Nav Items**:
  - Infrastructure (`./infrastructure.html`)
  - Quality (`./quality.html`)
  - Certifications (`./certifications.html`)
  - Batch Lookup (`./batch-lookup.html`)
- **Global Search Trigger**:
  - Instant modal/popover with live input, querying `js/search.js` with instant `<5ms` suggestions linking directly to `./product-detail.html?slug=[slug]`.
- **Language Switcher**:
  - Dropdown selecting target language (English, Spanish, French, German, Arabic, Japanese, Chinese, Russian) powered by client-side Google Translate element.
- **Primary CTA Button**:
  - "Request Quote" button in signature botanical purple linking to `./request-quote.html`.

### 3.2 Mobile Navigation Drawer
- **Hamburger Trigger & Drawer**:
  - Full-height slide-over drawer with backdrop overlay.
  - Touch gesture support: Swipe up or tap backdrop to dismiss.
- **Collapsible Mobile Accordions**:
  - **Catalog Accordion**: Expands into 9 category links with badges.
  - **About Accordion**: Expands into 4 corporate links.
  - **Packaging Accordion**: Expands into 2 policy links.
- **Direct Mobile Links**:
  - Infrastructure, Quality, Certifications, Batch Lookup, FAQs, Contact Us.
- **Sticky Contact Bar at Bottom**:
  - Direct WhatsApp link and Call button.

### 3.3 Product Detail Page (PDP) Sticky Anchor Navigation
On `product-detail.html?slug=[slug]`, a sticky horizontal tab bar stays pinned below the navbar while scrolling:
1. `Overview` (Jumps to `#overview`)
2. `Technical Specs` (Jumps to `#specs`)
3. `Botanical Benefits` (Jumps to `#benefits`)
4. `Distillation Process` (Jumps to `#process`)
5. `Packaging Options` (Jumps to `#packaging`)
6. `GC-MS Verification` (Jumps to `#gcms`)

### 3.4 Mobile Viewport Sticky Quote Bar
When browsing `product-detail.html` on viewports `< 768px`:
- A fixed bottom bar displays the product thumbnail, name, and an immediate **"Request Wholesale Quote"** CTA button.
- Tapping opens the client-side quote modal overlay without page navigation.

### 3.5 Global Multi-Column Footer
Present on every single page:
- **Brand Column**: Logo, Mother Herbs heritage statement, sales email (`rahul@motherherbs.com`), phone number, New Delhi address.
- **Quick Links**: Home, Catalog, About, Infrastructure, Packaging, Certifications, Quality, FAQs, Contact Us.
- **Catalog Divisions**: Links to all 9 category pages.
- **Corporate & Policies**: Profile, Trust, Why Us, Industries, Packaging Policy, Shipment Policy, Privacy Policy, Terms of Sale.
- **Copyright & Compliance Badge**: "© 2026 India Essential Oils. All rights reserved. GMP & ISO 9001:2015 Certified."

---

## 4. Breadcrumb Standards Across All Pages

Every secondary page features an accessible, structured breadcrumb header:
- **Category Page**: `Home > Catalog > [Category Name]`
- **Product Page**: `Home > Catalog > [Category Name] > [Product Name]`
- **About Subpages**: `Home > About > [Page Name]`
- **Packaging Subpages**: `Home > Packaging > [Page Name]`
- **Technical Articles**: `Home > Botanical Library > [Article Title]`

---

## 5. Verification Protocol for Change 3

- [ ] **Automated Crawler Test**: Run a local link-checker script (e.g. `npx link-checker` or Python crawler) starting from `index.html`; verify 0 broken relative links across all 28 HTML pages.
- [ ] **Navbar Mega-Menu Audit**: Verify every link in Catalog, About, and Packaging dropdowns opens the intended file and state.
- [ ] **Mobile Drawer Navigation Audit**: Open the drawer on a simulated 375px mobile device; click each accordion item and confirm smooth transition and drawer closure.
- [ ] **PDP Deep-Link Test**: Open `product-detail.html?slug=jasmine-co2-extract`, `product-detail.html?slug=lavender-oil`, and `product-detail.html?slug=sandalwood-oil`; confirm correct product metadata, specifications, and images render.
- [ ] **Footer Link Verification**: Click all 24 links in the footer across 3 different subpages; verify all routes resolve correctly.

