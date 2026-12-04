# CHANGE SPECIFICATION 4: FUNCTIONALITIES, IMAGE PIPELINE & EMAIL SERVICES

> **Document Status**: Final Architecture & Reference Guide  
> **Target Execution**: 100% Client-Side & Standalone Offline Tools  
> **Key Services**: Image Generation Pipeline, Transactional Email, Search, Chatbot, Batch Lookup  
> **Project**: India Essential Oils (Mother Herbs Pvt. Ltd.)

---

## 1. Executive Summary & Objective

The primary requirement of Constraint 1 is that **all functionalities of the website must continue to work seamlessly**, from the automated image generation pipeline to the email dispatch service, search engine, AI consultant chatbot, and technical batch verifier.

This specification details how each subsystem operates in the zero-server static architecture without compromising functionality, security, or reliability.

---

## 2. Image Generation & 3D Bottle Compositing Pipeline

The platform features an automated two-stage pipeline for generating brand-accurate, photorealistic product packaging visuals for all 278 catalog items.

```
Product Data (Name, Botanical Name, Category, Color, BottleFormat)
        │
        ▼  [STAGE 1: scripts/image-pipeline/generate_all_labels.ts]
Vector SVG Flat Label Art: [Product Name] + [Botanical Name] + [Descriptor] + [Accent Color]
        │
        ▼  Saved to: labels/{slug}.svg (278 files)
        │
        ▼  [STAGE 2: scripts/image-pipeline/composite_all_bottles.py]
3D Cylindrical Perspective Warp + Lighting/Highlight Maps + Sticker Paper Texture
        │
        ▼  Composited onto Bottle Template (10ml, 100ml, 200ml)
        │
        ▼  Saved to: products/{slug}.webp (278 files)
        │
        ▼
Static Delivery to Browser (0ms latency, zero server compute)
```

### 2.1 Stage 1: Flat Label Art Generation (`generate_label_svg.ts`)
- **Technology**: Pure TypeScript / Node / Browser-compatible SVG generation.
- **Fixed Brand Assets**:
  - Double-arch ornamental border with fine corner flourishes.
  - Classical laurel botanical wreath surrounding volume statement.
  - Textured parchment background tone (`#FDFBF7`).
  - Typography: Serif header for product name, italicized serif for botanical subtitle, uppercase geometric sans for descriptor.
- **Variable Slots**:
  1. `name`: Product headline (auto-scaling font size for long names).
  2. `botanicalName`: True Latin taxonomic binomial (e.g. *Lavandula angustifolia*).
  3. `category`: Mapped descriptor tag (e.g., "100% PURE ESSENTIAL OIL", "SUPERCRITICAL CO₂ EXTRACT", "COLD-PRESSED CARRIER OIL").
  4. `bottleFormat`: Formatted volume text (e.g., "3.4 FL. OZ. | 100 mL e" or "0.33 FL. OZ. | 10 mL e").
  5. `signatureColor`: Product-specific hex accent (e.g., `#7C3AED` for florals, `#059669` for herbal, `#D97706` for resins).
- **Output**: Pristine vector `.svg` file saved directly to `labels/[slug].svg`.

### 2.2 Stage 2: 3D Cylindrical Bottle Compositing (`composite_all_bottles.py`)
- **Technology**: Python 3 with Pillow (`PIL`), NumPy, and OpenCV.
- **Bottle Templates**:
  - `template_DROPPER_10ML.jpg` (Used for precious floral absolutes and concentrated CO₂ oils).
  - `template_BOTTLE_100ML.jpg` (Default for standard essential oils, spice oils, and aromatics).
  - `template_BOTTLE_200ML.jpg` (Used for floral waters/hydrosols and carrier oils).
- **Cylindrical Warping Geometry**:
  - Projects flat label pixels onto a virtual cylinder based on angular displacement ($\theta$).
  - Edge compression: $x' = R \cdot \sin(\theta)$ with horizontal pixel squeezing at label margins.
  - Top and bottom label curvature matching glass bottle meniscus: $y' = y + \text{curve\_amt} \cdot (1 - \cos(\theta))$.
- **Material Realism & Specular Highlights**:
  - Simulates matte sticker paper texture with micro-grain noise.
  - Adds physical paper edge drop shadow (0.5px white highlight left, 1px dark shadow right).
  - Multiplies ambient glass highlights (`sheen_strength`) across the label surface to make it appear physically printed on glass.
- **Output**: High-resolution WebP format (`products/[slug].webp`) optimized for web delivery.

### 2.3 Standalone Operational Workflow
- **Pre-generated Assets**: All 278 product labels and 3D bottle composites are pre-rendered and statically committed in `labels/` and `products/`.
- **Offline CLI Pipeline**: The pipeline scripts remain permanently functional in `scripts/image-pipeline/`. Adding a new botanical SKU only requires running:
  ```bash
  npx tsx scripts/image-pipeline/generate_all_labels.ts
  python3 scripts/image-pipeline/composite_all_bottles.py
  ```
- **In-Browser Fallback Renderer**: `js/app.js` includes a dynamic SVG label renderer that can generate live label artwork directly in the browser canvas if an image asset is ever missing.

---

## 3. Client-Side Email & Quotation Dispatch Service

In the Next.js stack, email was handled server-side via `/api/enquiries/route.ts`. In the zero-server stack, direct client-side WhatsApp and mailto links provide instantaneous connectivity:

```
Customer Submits Quote Form (PDP Modal, Contact Page, Request Quote Portal)
                           │
                           ▼
          [Tier 1: Direct Serverless Form Dispatch]
          Sends JSON payload to secure cloud form service
          (Configured with recipient: rahul@motherherbs.com)
                           │
                           ├──► Success: Display Confirmation Modal with Ref #
                           │
                           ▼ Fail / Rate Limited
          [Tier 2: Direct Commercial WhatsApp Link]
          Generates prefilled B2B WhatsApp message to +91 9999...
                           │
                           ▼
          [Tier 3: Formatted mailto: Fallback]
          Generates formatted email draft in user's default email client
                           │
                           ▼
          [Tier 4: Local Storage Enquiry Vault]
          Saves lead locally to browser localStorage ("ieo_enquiry_vault")
```

### 3.1 Direct Commercial Sales Desk Dispatch
- **Destination**: Direct routing to `rahul@motherherbs.com` and `sales@indiaessentialoils.com`.
- **Payload Structure**:
  ```json
  {
    "access_key": "PUBLIC_TOKEN",
    "subject": "New B2B Wholesale Quote Request — Ref #IEO-2026",
    "name": "Sarah Jenkins",
    "email": "sarah@cosmeticsbrand.com",
    "phone": "+1-555-019-2834",
    "company": "Botanical Formulations LLC",
    "country": "United States",
    "productName": "Jasmine CO2 Extract",
    "quantity": "25 kg",
    "packaging": "25kg Steel Drums",
    "incoterms": "CIF New York",
    "destinationPort": "Port of New York",
    "requiredDocs": ["Certificate of Analysis (CoA)", "MSDS / GHS 16-Point", "IFRA Conformity Certificate"],
    "message": "Looking for commercial contract pricing for Q4 production."
  }
  ```

### 3.2 Tier 2: Direct WhatsApp Commercial Desk Trigger
- When the user submits, a direct WhatsApp button is presented:
  `"Confirm Quotation via WhatsApp Commercial Desk (Instant 15-Min Response) →"`
- Link format:
  ```
  https://api.whatsapp.com/send?phone=919999709249&text=Hello%20India%20Essential%20Oils,%20I%20have%20submitted%20a%20wholesale%20quotation%20request%20for%20Jasmine%20CO2%20Extract%20(25kg).%20Company:%20Botanical%20Formulations%20LLC.%20Ref:%20%23IEO-8842
  ```

### 3.3 Tier 3: Formatted `mailto:` Fallback
- If offline, generates an automatic `mailto:` link with full HTML/plain text fields prefilled for one-click sending.

### 3.4 Tier 4: Local Storage Enquiry Vault (`admin.html`)
- Every enquiry is appended to `localStorage.getItem('ieo_enquiries_log')`.
- Allows sales reps or site administrators opening `admin.html` to review, export, or download all submitted leads as a CSV or JSON file without any backend database.

---

## 4. Client-Side Weighted Botanical Search Engine (`js/search.js`)

Previously hosted under `/api/search/route.ts`, the search algorithm is ported directly to pure JavaScript running in the browser:

### 4.1 Tokenization & Scoring Hierarchy
1. **Query Normalization**: Lowercases and splits search query into tokens (e.g. `"lavender organic steam"` $\to$ `["lavender", "organic", "steam"]`).
2. **Field Relevance Weights**:
   - `name.startsWith(term)`: +100 points
   - `name.includes(term)`: +60 points
   - `botanicalName.includes(term)`: +50 points
   - `category.includes(term)`: +30 points
   - `shortSpec.includes(term)`: +25 points
   - `description.includes(term)`: +15 points
3. **Popularity Factor**: Adds normalized $(product.popularityScore \times 0.2)$ to the relevance score.
4. **Instant Results**: Runs over all 278 products in under 3 milliseconds, rendering rich dropdown results with thumbnails, category badges, and direct links to `product-detail.html?slug=...`.

---

## 5. AI Botanical & Export Consultant (Chatbot) (`js/chatbot.js`)

The AI Chatbot widget floating on every page is completely self-contained in client-side JavaScript:

### 5.1 Architecture & Domain Matching
- **NLP Intent Matcher**: Ported from `src/lib/chatbot-matcher.ts`.
- **Knowledge Base**: Ported from `src/data/chatbot-faq.json`.
- **Capabilities**:
  - **MOQ & Packaging**: Explains minimum order quantities (100g for absolutes, 1kg for essential oils, 25kg/200kg drums for bulk).
  - **GC-MS & Quality**: Explains dual Shimadzu GC-MS verification, batch-specific CoAs, and optical rotation standards.
  - **Shipping & Freight**: Explains express air cargo (48-hour dispatch) and ocean cargo handling for hazardous/flammable botanical extracts.
  - **Product Discovery**: Matches botanical names and common names, providing direct clickable links to the catalog.
  - **Commercial Escalation**: Detects procurement intent and triggers the quotation modal or direct WhatsApp chat.
- **Session Persistence**: Messages persist in `sessionStorage.getItem('ieo_chat_history')` so switching pages does not erase active conversation.

---

## 6. Batch Lookup Tool & CoA Verifier (`js/batch-data.js`)

- Users visiting `batch-lookup.html` enter test batch codes (e.g., `IEO-LAV-2024-08`, `IEO-SAN-2024-05`).
- The page searches `window.BATCH_DATABASE` in real time.
- Renders:
  - Distillation date and expiry date.
  - Extraction method and farm origin.
  - Physical constants: Specific Gravity, Refractive Index, Optical Rotation.
  - Full GC-MS peak table: Compounds, percentages, and standard pharmacopoeial ranges.
  - "PASSED" authenticity badge.
  - Browser print-to-PDF Certificate of Analysis button.

---

## 7. Multi-Language Selector (Google Translate Integration)

- The site preserves international translation for global buyers in 65+ countries.
- Powered by client-side Google Translate element scripts (`google_translate_element`) initialized asynchronously.
- Custom styled language dropdown with flags and native language names (English, Español, Français, Deutsch, العربية, 日本語, 中文, Русский).
- Cookie-based language persistence (`googtrans`) without any server-side cookies or headers.

---

## 8. Verification Protocol for Change 4

- [ ] **Image Pipeline Execution**: Run label generator and bottle compositor scripts locally; confirm identical WebP output in `products/` and SVG in `labels/`.
- [ ] **Quote Form Submission Test**: Submit a test inquiry on `contact.html` and `product-detail.html`; verify Tier 1 dispatch completes, WhatsApp link formats correctly, and the entry is stored in `localStorage`.
- [ ] **Search Engine Benchmarking**: Execute 20 search queries (e.g. "lavender", "Abelmoschus", "organic co2", "clove bud", "steam"); verify relevant products return in $< 5\text{ms}$.
- [ ] **Chatbot Conversation Test**: Ask the chatbot 5 common questions (MOQ, GC-MS testing, shipping time, private label, price for sandalwood); verify accurate, formatted responses.
- [ ] **Batch Lookup Validation**: Enter `IEO-LAV-2024-08` on `batch-lookup.html`; confirm full GC-MS table and physical constants render accurately.
- [ ] **Wholesale Catalog Download Test**: Click the "Download 2026 Catalog" button; verify the 44-page PDF opens or downloads immediately.

