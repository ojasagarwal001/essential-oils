# CHANGE SPECIFICATION 2: COMPLETE REMOVAL OF DATABASE & STATIC DATA HARDCODING

> **Document Status**: Final Architecture & Reference Guide  
> **Database Status**: Fully Backed Up & Archived Locally  
> **Target Data Model**: 100% In-Memory Static Catalog & Hardcoded HTML Content  
> **Project**: India Essential Oils (Mother Herbs Pvt. Ltd.)

---

## 1. Executive Summary & Objective

The objective of Change 2 is the total removal and decommissioning of the external PostgreSQL database (NeonDB Cloud) and the Prisma ORM layer. All data currently queried dynamically or cached from PostgreSQL must be extracted, verified, archived locally, and permanently hardcoded directly into the static website pages and a client-side JavaScript data store (`js/products-data.js`).

### 1.1 Strict Constraints
- **Zero Database Connections**: No connection strings (`DATABASE_URL`, `DIRECT_DATABASE_URL`), no connection pools (`pg.Pool`), and no PrismaClient invocations anywhere in the codebase.
- **Local Data Preservation**: A complete, bit-for-bit local copy of the entire database exists locally on disk before any server or ORM files are modified.
- **Zero Content Modification**: Every botanical specification, compound breakdown, product name, description, benefits paragraph, and manufacturing step must match the database records with 100% precision.

---

## 2. Audit of the Database & Verification of Local Backup

### 2.1 Database Schema & Entity Summary
The database comprised three core models defined in `prisma/schema.prisma`:

| Model Name | Table in DB | Total Records | Role in Application |
| :--- | :--- | :--- | :--- |
| **`Product`** | `public."Product"` | **278** products | Master catalog: names, botanical names, categories, specs, benefits, 3D image paths, MOQs, popularity scores. |
| **`Inquiry`** | `public."Inquiry"` | **14** enquiries | Historical customer quote inquiries and sales desk lead logs. |
| **`ProductEvent`** | `public."ProductEvent"` | **453** events | Telemetry records (`VIEW`, `SEARCH_IMPRESSION`, `INQUIRY`, `ADD_TO_QUOTE`). |

### 2.2 Local Archival Verification
Two independent local copies of the entire database have been produced and verified in the repository:

1. **Structured JSON Dump (`data/database_dump.json`)**:
   - **Path**: `data/database_dump.json`
   - **Size**: 982 KB
   - **Generated**: November 3, 2026 (Live export directly from Neon Cloud Postgres via `@prisma/adapter-pg`)
   - **Verification Status**: Validated. Contains all 278 `Product` rows, 14 `Inquiry` rows, and 453 `ProductEvent` rows with full nested JSON fields (`benefits`, `manufacturingSteps`).
2. **PostgreSQL Relational SQL Dump (`scripts/backup_source_20260920.sql`)**:
   - **Path**: `scripts/backup_source_20260920.sql`
   - **Size**: 741 KB
   - **Format**: Standard `pg_dump` format with full `CREATE TABLE`, `CREATE TYPE`, and `COPY FROM stdin` data blocks.

---

## 3. Decommissioning & Removal of Database Dependencies

### 3.1 Dependencies to Remove from `package.json`
The following npm packages will be completely removed:
- `@prisma/client`
- `@prisma/adapter-pg`
- `prisma`
- `pg`
- `@types/pg`
- `@upstash/redis` (previously used for edge caching)
- `lru-cache`

### 3.2 Files to Decommission & Retire
The following database-dependent files will be retired from the application runtime:
- `prisma/schema.prisma`
- `prisma/migrations/` (archived for historical record)
- `prisma/seed.ts`
- `src/lib/prisma.ts` (Prisma singleton client)
- `src/lib/products-db.ts` (Database cache-aside query functions)
- `scripts/sync_db.ts` and `scripts/sync-db.cjs`
- Database credentials in `.env` (`DATABASE_URL`, `DIRECT_DATABASE_URL`)

---

## 4. Architecture of the Hardcoded Static Catalog (`js/products-data.js`)

All 278 products are converted from PostgreSQL rows into an immutable, highly optimized client-side JavaScript object catalog exposed globally on `window.PRODUCTS_CATALOG`.

### 4.1 Product Schema in `products-data.js`
Each product object maintains all 22 database attributes:

```javascript
window.PRODUCTS_CATALOG = [
  {
    id: "prod-ambrette-seed",
    slug: "ambrette-seed-oil",
    name: "Ambrette Seed Oil",
    botanicalName: "Abelmoschus Moschatus",
    category: "ESSENTIAL_OIL",
    categorySlug: "essential-oils",
    categoryDisplay: "Essential Oils",
    subCategory: "Seed Distillates",
    description: "Amberette Seed Oil is the major ingredient in the high class perfumery. Wonderful sweet musky smell of this essential oil is perfect choice in many aromatherapy preparation and widely used by the experts.",
    shortSpec: "Steam distillation",
    overview: "Steam distilled from the seeds of Abelmoschus moschatus. Rich in ambrettolide, providing a natural botanical musk aroma.",
    history: "Prized in classical perfumery since ancient times as a cruelty-free botanical alternative to animal musk.",
    benefits: [
      {
        title: "Fine Perfumery Fixative",
        description: "Exhibits exceptional tenacity and fixation properties in high-end perfume formulations."
      },
      {
        title: "Aromatherapy & Calming",
        description: "Widely utilized in holistic aromatherapy to promote relaxation and sensory equilibrium."
      }
    ],
    manufacturingSteps: [
      {
        stepNumber: 1,
        title: "Raw Material Sourcing",
        description: "Seeds harvested at peak maturity and sun-cured under controlled temperature."
      },
      {
        stepNumber: 2,
        title: "Low-Pressure Steam Distillation",
        description: "Distilled in food-grade 316L stainless steel retorts to preserve volatile ambrettolide esters."
      },
      {
        stepNumber: 3,
        title: "Separation & Settling",
        description: "Gravity separation in Florentine flasks followed by chilled filtration."
      },
      {
        stepNumber: 4,
        title: "GC-MS Analytical Certification",
        description: "Dual-column gas chromatography verification of active constituent percentages."
      }
    ],
    bottleFormat: "BOTTLE_100ML",
    signatureColor: "#D97706",
    labelImageUrl: "./labels/ambrette-seed-oil.svg",
    compositeImageUrl: "./products/ambrette-seed-oil.webp",
    priceDisplay: "Request Quote",
    moq: "1 kg",
    popularityScore: 92.4,
    featured: true
  },
  // ... all 278 products fully articulated
];
```

### 4.2 Category Distribution Across Hardcoded Data
The catalog breaks down across nine specialized product divisions:

| Category Enum | Display Name | Slug | Total SKUs | Standard Packaging / MOQ |
| :--- | :--- | :--- | :--- | :--- |
| `ESSENTIAL_OIL` | Essential Oils | `essential-oils` | **86** | 100ml / 1kg MOQ |
| `SPICE_OIL` | Spice Oils | `spice-oils` | **39** | 100ml / 1kg MOQ |
| `FLORAL_WATER` | Floral Waters (Hydrosols) | `floral-waters` | **35** | 200ml / 5kg MOQ |
| `CARRIER_OIL` | Carrier & Base Oils | `carrier-oils` | **32** | 200ml / 5kg MOQ |
| `OLEORESIN` | Oleoresins | `oleoresins` | **24** | 100ml / 1kg MOQ |
| `ORGANIC_OIL` | Certified Organic Oils | `organic-oils` | **20** | 100ml / 1kg MOQ |
| `AYURVEDIC` | Ayurvedic Oils | `ayurvedic-oils` | **16** | 100ml / 5kg MOQ |
| `CO2_OIL` | Supercritical CO₂ Extracts | `co2-oils` | **15** | 100ml / 500g MOQ |
| `FLORAL_ABSOLUTE` | Floral Absolutes | `floral-absolutes` | **11** | 10ml Dropper / 100g MOQ |
| **TOTAL** | | | **278** | |

---

## 5. Hardcoding Auxiliary Business Data

In addition to the product catalog, all auxiliary data formerly loaded dynamically is hardcoded into static JavaScript modules:

1. **Company Metadata & Regulatory Accreditations (`js/app.js` / inline)**:
   - Extracted from `src/lib/data.tsx`.
   - ISO 9001:2015 (QAMS/UKAF), WHO-GMP, US FDA, Ministry of MSME Udyam Registration, ROC New Delhi Incorporation charter.
   - Contact coordinates: `rahul@motherherbs.com`, New Delhi factory address, direct international phone lines.
2. **Batch CoA & GC-MS Registry (`js/batch-data.js`)**:
   - Extracted from `src/lib/batch-data.ts`.
   - Authentic test codes (e.g. `IEO-LAV-2024-08`, `IEO-SAN-2024-05`, `IEO-EUC-2024-06`, etc.) with physical properties and GC-MS compound peaks.
3. **Editorial Knowledge Library (`js/blog-data.js`)**:
   - Extracted from `src/lib/blog-data.ts`.
   - Complete technical guides (Understanding GC-MS Reports, Supercritical CO₂ vs Steam Distillation, Dilution Guidelines for Cosmetic Formulation).
4. **Export Geography Coordinates (`js/world-map-data.js`)**:
   - Extracted from `src/lib/worldMapData.ts`.
   - SVG vector paths and geographic coordinate points for all 65+ export destination countries.

---

## 6. Verification Protocol for Change 2

- [ ] **Database Disconnect Check**: Stop or firewall external internet access; confirm the website runs with 100% functionality and zero connection errors.
- [ ] **Row Count Match**: Execute verification test checking `window.PRODUCTS_CATALOG.length === 278`.
- [ ] **Content Integrity Comparison**: Randomly sample 25 products from `data/database_dump.json` and compare them field-by-field against `js/products-data.js`; verify 100% string equality.
- [ ] **Grep Verification**: Run `grep -rn "PrismaClient\|DATABASE_URL\|prisma\." .` on the static build; verify 0 matching lines outside historical docs.
- [ ] **Catalog Filter Test**: On `products.html`, select every category filter; verify SKU counts match the distribution table above.

