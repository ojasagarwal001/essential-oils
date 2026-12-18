# PHASE 1 VERIFICATION REPORT: DATABASE AUDIT & LOCAL BACKUP

> **Execution Date**: November 3, 2026  
> **Source Database**: NeonDB Cloud PostgreSQL (ep-late-sound-b5rw3mgf-pooler, AWS us-east-2)  
> **Destination Path**: `data/database_dump.json`  
> **Verification Status**: **100% PASSED & SIGNED OFF ✅**

---

## 1. Executive Summary

Phase 1 of the India Essential Oils overhaul requires a complete, meticulous audit of the production database, followed by extracting and creating an exact, bit-for-bit local backup of all tables, fields, and records before any database dependencies are decommissioned.

This report confirms that 100% of the live database data has been extracted, validated against the database schema, cross-referenced with static disk assets, and archived locally with cryptographic SHA-256 checksums.

---

## 2. Archive File Inventory & Cryptographic Checksums

| Archive File | Format | File Size | Record Count | SHA-256 Checksum |
| :--- | :--- | :--- | :--- | :--- |
| **`data/database_dump.json`** | Structured JSON | **982 KB** | 278 Products<br>14 Inquiries<br>453 Events | `8709d60264fb6807bb9e0f3c9244304e79ed6bd673181a8d30a6e5c69af91791` |
| **`scripts/backup_source_20260920.sql`** | PostgreSQL SQL Dump | **741 KB** | Full schema + `COPY FROM stdin` data | `a68c8726a78f0c9c0f7176ce60284ad6b70b7721f72e94d8f3045ddc4fa58dff` |

---

## 3. Database Entity Breakdown

### 3.1 `Product` Table (278 Records)
Every product row from `public."Product"` was extracted with all 22 columns:
- `id` (String / CUID / slug format)
- `slug` (Unique URL slug)
- `name` (Commercial headline name)
- `botanicalName` (Binomial scientific nomenclature)
- `category` (Category enum)
- `subCategory` (Botanical plant part / sub-classification)
- `description` (Detailed technical description)
- `shortSpec` (Primary extraction method / specification)
- `overview` (Extended botanical overview)
- `history` (Historical and ethnobotanical context)
- `benefits` (JSON array of `{ title, description }`)
- `manufacturingSteps` (JSON array of `{ stepNumber, title, description }`)
- `bottleFormat` (BottleFormat enum)
- `signatureColor` (Hex color string)
- `labelImageUrl` (Relative path to flat label artwork)
- `compositeImageUrl` (Relative path to 3D bottle render)
- `priceDisplay` (Commercial display pricing string)
- `moq` (Standard minimum order quantity)
- `popularityScore` (Floating-point trailing popularity rank)
- `featured` (Boolean promotional flag)
- `createdAt` (ISO timestamp)
- `updatedAt` (ISO timestamp)

#### Category Distribution Analysis:
| Category | Product Count | % of Catalog | Standard Default Format | Standard MOQ |
| :--- | :--- | :--- | :--- | :--- |
| **`ESSENTIAL_OIL`** | **86** | 30.9% | `BOTTLE_100ML` | 1 kg |
| **`SPICE_OIL`** | **39** | 14.0% | `BOTTLE_100ML` | 1 kg |
| **`FLORAL_WATER`** | **35** | 12.6% | `BOTTLE_200ML` | 5 kg |
| **`CARRIER_OIL`** | **32** | 11.5% | `BOTTLE_200ML` | 5 kg |
| **`OLEORESIN`** | **24** | 8.6% | `BOTTLE_100ML` | 1 kg |
| **`ORGANIC_OIL`** | **20** | 7.2% | `BOTTLE_100ML` | 1 kg |
| **`AYURVEDIC`** | **16** | 5.8% | `BOTTLE_100ML` | 5 kg |
| **`CO2_OIL`** | **15** | 5.4% | `BOTTLE_100ML` | 500 g |
| **`FLORAL_ABSOLUTE`** | **11** | 4.0% | `DROPPER_10ML` | 100 g |
| **Total Products** | **278** | **100.0%** | | |

#### Data Integrity & Field Completeness:
- Botanical Names present: **278 / 278 (100.0%)**
- Benefits paragraphs present: **278 / 278 (100.0%)**
- Manufacturing step arrays present: **278 / 278 (100.0%)**
- Zero truncated descriptions or broken JSON nodes.

### 3.2 `Inquiry` Table (14 Records)
Historical B2B wholesale quotations and web contact submissions archived with complete audit trail:
- **Status distribution**: 12 `SENT`, 2 `FAILED`
- **Lead Sources**: Product Page Quote Modals, Commercial Contact Desk, and Chatbot Escalations
- **Data fields preserved**: Name, Email, Phone, Company, Category, Product Names, Message, CreatedAt, EmailStatus, EmailAttempts.

### 3.3 `ProductEvent` Table (453 Records)
Telemetry interactions collected during user browsing:
- **Total Events**: 453 records
- **Event Types**: 453 `VIEW` events across products
- **Timeline**: September 1, 2026 to September 20, 2026

---

## 4. Static Asset Cross-Verification

All 278 products in the database dump were cross-referenced against static image files on disk in `public/products/` and `public/labels/`:

1. **3D Composited Bottle Renders (`public/products/`)**:
   - 273 products referenced `public/products/[slug].webp` directly in `compositeImageUrl`.
   - 5 products (`benzoin-absolute-oil`, `honeysuckle-absolute-oil`, `linden-blossom-absolute-oil`, `narcissus-absolute-oil`, `tuberose-oil`) had null image URLs in DB, but their `.webp` and `.jpg` image files were verified to exist on disk.
   - **Verification Result**: **278 of 278 products (100%)** have verified, high-resolution 3D bottle composite images ready for static delivery.
2. **Master Label Vector Artworks (`public/labels/`)**:
   - **Verification Result**: **278 of 278 products (100%)** have verified label artwork files in `public/labels/`.

---

## 5. Phase 1 Signoff Checklist

- [x] Live Neon Cloud PostgreSQL connection verified (`npx tsx scripts/verify_migration.ts`)
- [x] All 278 `Product` rows extracted with full schemas and nested JSON
- [x] All 14 `Inquiry` rows extracted and archived
- [x] All 453 `ProductEvent` rows extracted and archived
- [x] Local JSON backup generated at `data/database_dump.json` (982 KB)
- [x] Cryptographic SHA-256 hash calculated and recorded
- [x] Image asset existence verified on disk for all 278 products
- [x] Phase 1 Gate 1 criteria fully satisfied

**Phase 1 is officially complete and verified. Ready to proceed to Phase 2 (Static Catalog & Asset Assembly).**

