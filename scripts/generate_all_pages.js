/**
 * scripts/generate_all_pages.js
 * Generates all 27 HTML pages with exact content and layout fidelity.
 */

const fs = require('fs');
const path = require('path');
const { renderLayout, escapeHtml } = require('./site_template.js');
const { PRODUCTS_CATALOG, CATEGORY_SLUGS, CATEGORY_NAMES } = require('../js/products-data.js');
const { COMPANY_INFO, CERTIFICATIONS } = require('../js/company-data.js');
const { BATCH_DATABASE } = require('../js/batch-data.js');
const { BLOG_POSTS } = require('../js/blog-data.js');
const { DESTINATIONS_DATA } = require('../js/world-map-data.js');
const { generateAboutSuite } = require('./pages/about_suite.js');
const { generatePackagingSuite } = require('./pages/packaging_suite.js');
const { generateInfrastructurePage, generateQualityPage, generateCertificationsPage, generateFaqsPage } = require('./pages/info_pages.js');
const { generateContactPage } = require('./pages/contact_page.js');
const { generateProductDetailPage } = require('./pages/pdp_page.js');

console.log('Generating all 27 static HTML pages...');

// Helper to get short description for catalog
function getCatalogShortDesc(desc) {
  if (!desc) return '';
  const words = desc.trim().split(/\s+/);
  if (words.length <= 25) return desc.trim();
  return words.slice(0, 25).join(' ').replace(/[,;:\s]+$/, '') + '...';
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. INDEX.HTML (HOMEPAGE)
// ─────────────────────────────────────────────────────────────────────────────
function renderWithCo2(text) {
  if (!text) return '';
  return text.replace(/CO[2₂]/g, 'CO<sub style="font-size: 0.78em; bottom: -0.16em; position: relative; vertical-align: baseline; line-height: 0; font-weight: inherit;">2</sub>');
}

const CO2_PAGES = [
  {
    pageTitle: "Spices & Therapeutic Rhizomes",
    pageSubtitle: "Gentle CO2 extraction preserving authentic aromas and active natural richness",
    products: [
      {
        id: "prod-co2-turmeric",
        slug: "turmeric-co2-extract",
        name: "Turmeric CO2 Extract",
        botanicalName: "Curcuma longa",
        shortSpec: "Supercritical CO2 · 65% Turmerones",
        highlight: "Rich in natural ar-turmerone & active curcuminoids with 0.00 ppm solvent residue.",
        compositeImageUrl: "products/turmeric-co2-extract.webp",
      },
      {
        id: "prod-co2-ginger",
        slug: "ginger-co2-extract",
        name: "Ginger CO2 Extract",
        botanicalName: "Zingiber officinale",
        shortSpec: "Supercritical CO2 · Standardized Gingerols",
        highlight: "True-to-nature warmth capturing both volatile zingiberene and non-volatile pungent gingerols.",
        compositeImageUrl: "products/ginger-co2-extract.webp",
      },
      {
        id: "prod-co2-black-pepper",
        slug: "black-pepper-co2-extract",
        name: "Black Pepper CO2 Extract",
        botanicalName: "Piper nigrum",
        shortSpec: "Supercritical CO2 · Standardized Piperine",
        highlight: "Freshly cracked pepper top-notes combined with bioavailable piperine alkaloids.",
        compositeImageUrl: "products/black-pepper-co2-extract.webp",
      },
      {
        id: "prod-co2-cardamom",
        slug: "cardamom-co2-extract",
        name: "Cardamom CO2 Extract",
        botanicalName: "Elettaria cardamomum",
        shortSpec: "Supercritical CO2 · High α-Terpinyl Acetate",
        highlight: "Exquisite sweet-balsamic eucalyptus citrus aroma free from burnt thermal degradation.",
        compositeImageUrl: "products/cardamom-co2-extract.webp",
      },
    ],
  },
  {
    pageTitle: "Aromatics, Buds & Aged Roots",
    pageSubtitle: "Pure low-temperature botanicals for fine fragrance and cosmetics",
    products: [
      {
        id: "prod-co2-clove",
        slug: "clove-co2-extract",
        name: "Clove CO2 Extract",
        botanicalName: "Syzygium aromaticum",
        shortSpec: "Supercritical CO2 · >85% Eugenol",
        highlight: "Dense bud extract yielding exceptional eugenol purity and rich natural eugenyl acetate sweetness.",
        compositeImageUrl: "products/clove-co2-extract.webp",
      },
      {
        id: "prod-co2-tulsi",
        slug: "tulsi-holy-basil-co2-extract",
        name: "Holy Basil / Tulsi CO2 Extract",
        botanicalName: "Ocimum sanctum",
        shortSpec: "Supercritical CO2 · Adaptogenic Actives",
        highlight: "Sacred Tulsi extract capturing volatile eugenol-caryophyllene and lipophilic ursolic acid.",
        compositeImageUrl: "products/tulsi-holy-basil-co2-extract.webp",
      },
      {
        id: "prod-co2-rosemary",
        slug: "rosemary-co2-extract",
        name: "Rosemary CO2 Extract",
        botanicalName: "Salvia rosmarinus",
        shortSpec: "Supercritical CO2 · High Carnosic Acid",
        highlight: "Gold-standard natural antioxidant extract for stabilizing cosmetics and high-lipid formulations.",
        compositeImageUrl: "products/rosemary-co2-extract.webp",
      },
      {
        id: "prod-co2-vetiver",
        slug: "vetiver-co2-extract",
        name: "Vetiver CO2 Extract",
        botanicalName: "Chrysopogon zizanioides",
        shortSpec: "Supercritical CO2 · High Khusimol",
        highlight: "Smoky-woody, balsamic-earthy longevity from aged wild Ruh Khus roots with dense khusimol.",
        compositeImageUrl: "products/vetiver-co2-extract.webp",
      },
    ],
  },
  {
    pageTitle: "Precious Woods, Pods & Specialized Alliums",
    pageSubtitle: "Pure heartwood, Bourbon vanilla, and concentrated botanical oils",
    products: [
      {
        id: "prod-co2-sandalwood",
        slug: "sandalwood-co2-extract",
        name: "Sandalwood CO2 Extract",
        botanicalName: "Santalum album",
        shortSpec: "Supercritical CO2 · >90% Santalols",
        highlight: "Aged Sandalwood heartwood extract with creamy, sacred woody tenacity.",
        compositeImageUrl: "products/sandalwood-co2-extract.webp",
      },
      {
        id: "prod-co2-vanilla",
        slug: "vanilla-co2-extract",
        name: "Vanilla CO2 Extract",
        botanicalName: "Vanilla planifolia",
        shortSpec: "Supercritical CO2 · High Natural Vanillin",
        highlight: "Pure Bourbon vanilla bean extract with rich natural vanillin, completely alcohol and solvent-free.",
        compositeImageUrl: "products/vanilla-co2-extract.webp",
      },
      {
        id: "prod-co2-onion",
        slug: "onion-co2-extract",
        name: "Onion CO2 Extract",
        botanicalName: "Allium cepa",
        shortSpec: "Supercritical CO2 · High Quercetin",
        highlight: "Potent red onion extract rich in organosulfur compounds for clinical hair strengthening.",
        compositeImageUrl: "products/onion-co2-extract.webp",
      },
      {
        id: "prod-co2-garlic",
        slug: "garlic-co2-extract",
        name: "Garlic CO2 Extract",
        botanicalName: "Allium sativum",
        shortSpec: "Supercritical CO2 · Standardized Allicin",
        highlight: "100x concentrated garlic extract rich in diallyl disulfides with zero carrier oil dilution.",
        compositeImageUrl: "products/garlic-co2-extract.webp",
      },
    ],
  },
  {
    pageTitle: "Precious Florals & Botanical Musks",
    pageSubtitle: "Ethereal florals and cruelty-free vegetal musks for luxury perfumery",
    products: [
      {
        id: "prod-co2-jasmine",
        slug: "jasmine-co2-extract",
        name: "Jasmine CO2 Extract",
        botanicalName: "Jasminum sambac",
        shortSpec: "Supercritical CO2 · 0.00 ppm Hexane",
        highlight: "Freshly picked Sambac flowers capturing radiant, live floral heart notes without hexane residue.",
        compositeImageUrl: "products/jasmine-co2-extract.webp",
      },
      {
        id: "prod-co2-ambrette",
        slug: "ambrette-co2-extract",
        name: "Ambrette CO2 Extract",
        botanicalName: "Abelmoschus moschatus",
        shortSpec: "Supercritical CO2 · (E)-Ambrettolide",
        highlight: "Premier 100% natural cruelty-free botanical musk for luxury clean perfumery formulation.",
        compositeImageUrl: "products/ambrette-co2-extract.webp",
      },
      {
        id: "prod-co2-champaca",
        slug: "champaca-co2-extract",
        name: "Champaca CO2 Extract",
        botanicalName: "Magnolia champaca",
        shortSpec: "Supercritical CO2 · True Floral",
        highlight: "Sacred golden flower extract radiating exotic apricot-tea floral sweetness for niche fragrances.",
        compositeImageUrl: "products/champaca-co2-extract.webp",
      },
      {
        id: "prod-co2-full-catalog",
        slug: "explore-all-co2",
        name: "Complete CO2 Collection",
        botanicalName: "All 15 Botanical Distillates",
        shortSpec: "1kg Canisters · 25kg Drums · Bulk Tankers",
        highlight: "Explore our full range of 15 Supercritical CO2 extracts with full GC-MS dossiers and bulk pricing.",
        compositeImageUrl: "co2_extracts_collection.jpg",
      },
    ],
  },
];

const ALL_CO2_PRODUCTS = CO2_PAGES.flatMap(p => p.products);

function renderCo2CoverSlide(isMobile) {
  const height = isMobile ? "clamp(460px, 75vh, 560px)" : "clamp(540px, 52vw, 680px)";
  const btnPad = isMobile ? "12px 24px" : "14px 28px";
  const btnFont = isMobile ? "0.88rem" : "0.92rem";
  const btnPos = isMobile ? "20px" : "24px";
  return `
    <div style="flex: 0 0 100%; width: 100%; min-width: 100%; box-sizing: border-box; padding: 0 4px;">
      <div class="liquid-glass-elevated" style="position: relative; width: 100%; height: ${height}; border-radius: 12px; overflow: hidden; border: 1px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
        <img src="co2_extracts_collection.jpg" alt="India Essential Oils Supercritical CO2 Extracts Lineup" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center;" loading="eager">
        <button onclick="co2GoToNext()" class="btn-vibrant-primary" style="position: absolute; bottom: ${btnPos}; right: ${btnPos}; padding: ${btnPad}; border-radius: 8px; font-weight: 700; font-size: ${btnFont}; display: inline-flex; align-items: center; gap: 8px; border: none; cursor: pointer; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); z-index: 10; background: linear-gradient(#2A5A45, #2A5A45); color: #FFFFFF;">
          <span>Browse Products</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>
    </div>
  `;
}

function renderCo2Card(prod) {
  const isFull = prod.slug === "explore-all-co2";
  const targetHref = isFull ? "products.html?category=co2-oils" : `product-detail.html?slug=${prod.slug}`;

  return `
    <a href="${targetHref}" style="text-decoration: none; display: flex; height: 100%;">
      <div class="${isFull ? "" : "liquid-glass-elevated"}" style="width: 100%; display: flex; flex-direction: column; justify-content: space-between; border-radius: 12px; padding: 22px; background-color: ${isFull ? "rgba(23, 54, 43, 0.95)" : "rgba(255, 255, 255, 0.88)"}; color: ${isFull ? "#FFFFFF" : "#17362B"}; border: ${isFull ? "1px solid rgba(42, 90, 69, 0.4)" : "1px solid rgba(42, 90, 69, 0.2)"}; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease; cursor: pointer; box-sizing: border-box;" onmouseover="this.style.transform='translateY(-5px)';this.style.boxShadow='${isFull ? "0 16px 40px rgba(42, 90, 69, 0.4)" : "0 14px 36px rgba(42, 90, 69, 0.16)"}';this.style.borderColor='rgba(42, 90, 69, 0.45)'" onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)';this.style.borderColor='${isFull ? "rgba(42, 90, 69, 0.4)" : "rgba(42, 90, 69, 0.2)"}'">
        <div style="display: flex; flex-direction: column; flex: 1;">
          <div style="position: relative; width: 100%; height: 260px; border-radius: 10px; overflow: hidden; margin-bottom: 20px; background-color: ${isFull ? "rgba(255, 255, 255, 0.05)" : "#C9C1B6"}; border: 1px solid rgba(42, 90, 69, 0.12);">
            <img src="${prod.compositeImageUrl}" alt="${escapeHtml(prod.name)}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center;" loading="eager">
          </div>
          <div style="display: flex; flex-direction: column; flex: 1; justify-content: space-between;">
            <div>
              <h4 style="font-size: 1.24rem; font-weight: 700; font-family: var(--font-lora); color: ${isFull ? "#FFFFFF" : "#17362B"}; margin: 0 0 8px 0; line-height: 1.3;">
                ${renderWithCo2(prod.name)}
              </h4>
              <div style="font-size: 0.92rem; font-style: italic; color: ${isFull ? "#E2EDE7" : "#2A5A45"}; font-weight: 600; margin-bottom: 10px; letter-spacing: 0.01em;">
                ${escapeHtml(prod.botanicalName)}
              </div>
              <div style="font-size: 0.82rem; color: ${isFull ? "rgba(255, 255, 255, 0.75)" : "#5B7368"}; font-weight: 600; margin-bottom: 14px;">
                ${renderWithCo2(prod.shortSpec)}
              </div>
            </div>
            <p style="font-size: 0.9rem; color: ${isFull ? "rgba(255, 255, 255, 0.88)" : "#496358"}; line-height: 1.65; margin: 0 0 12px 0;">
              ${renderWithCo2(prod.highlight)}
            </p>
          </div>
        </div>
        <div style="border-top: ${isFull ? "1px solid rgba(255, 255, 255, 0.15)" : "1px solid rgba(42, 90, 69, 0.12)"}; padding-top: 14px; margin-top: 16px; display: flex; align-items: center; justify-content: space-between; gap: 6px;">
          <span style="font-size: 0.82rem; font-weight: 700; color: ${isFull ? "#F5F6F2" : "#2A5A45"};">
            ${isFull ? "Explore All Categories" : "View Specifications"}
          </span>
          <div style="width: 26px; height: 26px; border-radius: 50%; background-color: ${isFull ? "rgba(42, 90, 69, 0.3)" : "rgba(42, 90, 69, 0.1)"}; display: flex; align-items: center; justify-content: center; color: ${isFull ? "#FFFFFF" : "#2A5A45"};">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </div>
        </div>
      </div>
    </a>
  `;
}

function renderDesktopProductSlide(page) {
  return `
    <div style="flex: 0 0 100%; width: 100%; min-width: 100%; box-sizing: border-box; padding: 0 4px;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 18px; min-height: clamp(540px, 52vw, 680px);">
        ${page.products.map(p => renderCo2Card(p)).join('')}
      </div>
    </div>
  `;
}

function renderMobileProductSlide(prod, idx, total) {
  const isFull = prod.slug === "explore-all-co2";
  const targetHref = isFull ? "products.html?category=co2-oils" : `product-detail.html?slug=${prod.slug}`;

  return `
    <div style="flex: 0 0 100%; width: 100%; min-width: 100%; box-sizing: border-box; padding: 0 4px;">
      <a href="${targetHref}" style="text-decoration: none; display: block; width: 100%;">
        <div class="${isFull ? "" : "liquid-glass-elevated"}" style="width: 100%; display: flex; flex-direction: column; justify-content: space-between; border-radius: 12px; padding: 22px; background-color: ${isFull ? "rgba(23, 54, 43, 0.95)" : "rgba(255, 255, 255, 0.94)"}; color: ${isFull ? "#FFFFFF" : "#17362B"}; border: ${isFull ? "1px solid rgba(42, 90, 69, 0.4)" : "1px solid rgba(42, 90, 69, 0.22)"}; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); box-sizing: border-box; min-height: clamp(460px, 75vh, 560px);">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
              <span style="font-size: 0.72rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em;">
                PRODUCT ${idx} OF ${total}
              </span>
              <span style="font-size: 0.7rem; font-weight: 700; padding: 3px 10px; border-radius: 8px; background-color: ${isFull ? "rgba(42, 90, 69, 0.25)" : "rgba(42, 90, 69, 0.1)"}; color: ${isFull ? "#F5F6F2" : "#2A5A45"};">
                Pure CO₂ Extract
              </span>
            </div>
            <div style="position: relative; width: 100%; height: 220px; border-radius: 10px; overflow: hidden; margin-bottom: 16px; background-color: ${isFull ? "rgba(255, 255, 255, 0.05)" : "#C9C1B6"}; border: 1px solid rgba(42, 90, 69, 0.14);">
              <img src="${prod.compositeImageUrl}" alt="${escapeHtml(prod.name)}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center;" loading="eager">
            </div>
            <h3 style="font-size: 1.3rem; font-weight: 700; font-family: var(--font-lora); color: ${isFull ? "#FFFFFF" : "#17362B"}; margin: 0 0 6px 0; line-height: 1.25;">
              ${renderWithCo2(prod.name)}
            </h3>
            <div style="font-size: 0.9rem; font-style: italic; color: ${isFull ? "#E2EDE7" : "#2A5A45"}; font-weight: 600; margin-bottom: 6px;">
              ${escapeHtml(prod.botanicalName)}
            </div>
            <div style="font-size: 0.8rem; color: ${isFull ? "rgba(255, 255, 255, 0.75)" : "#5B7368"}; font-weight: 600; margin-bottom: 10px;">
              ${renderWithCo2(prod.shortSpec)}
            </div>
            <p style="font-size: 0.88rem; color: ${isFull ? "rgba(255, 255, 255, 0.9)" : "#496358"}; line-height: 1.55; margin: 0;">
              ${renderWithCo2(prod.highlight)}
            </p>
          </div>
          <div style="border-top: ${isFull ? "1px solid rgba(255, 255, 255, 0.15)" : "1px solid rgba(42, 90, 69, 0.14)"}; padding-top: 12px; margin-top: 16px; display: flex; align-items: center; justify-content: space-between;">
            <span style="font-size: 0.85rem; font-weight: 700; color: ${isFull ? "#F5F6F2" : "#2A5A45"};">
              ${isFull ? "Explore Full CO₂ Catalog" : "View Specifications"}
            </span>
            <div style="width: 28px; height: 28px; border-radius: 50%; background-color: ${isFull ? "rgba(42, 90, 69, 0.3)" : "rgba(42, 90, 69, 0.12)"}; display: flex; align-items: center; justify-content: center; color: ${isFull ? "#FFFFFF" : "#2A5A45"};">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
          </div>
        </div>
      </a>
    </div>
  `;
}

const indexContent = `
<!-- Hero Section — full viewport cover with dynamic slideshow -->
<section id="hero-section" data-no-reveal style="position: relative; min-height: 100vh; display: flex; flex-direction: column; justify-content: center; overflow: hidden; padding-top: calc(var(--navbar-height, 68px) + clamp(16px, 4vh, 48px)); padding-bottom: clamp(36px, 6vh, 64px); box-sizing: border-box;">
  
  <!-- Hero Slideshow Backgrounds (Each slide carries its own subtle image-matched tint) -->
  <div id="hero-slideshow-container" style="position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden; pointer-events: none; background-color: #142217;">
    <!-- Slide 1: Tea Tree Leaves (Subtle Deep Leaf-Green Tint) -->
    <div class="hero-slide active" style="position: absolute; inset: 0; background: linear-gradient(105deg, rgba(14, 34, 19, 0.56) 0%, rgba(14, 34, 19, 0.34) 48%, rgba(14, 34, 19, 0.14) 100%), url('hero_lavender.jpg') center bottom/cover no-repeat; opacity: 0; transform: scale(1.0); transition: opacity 1.4s cubic-bezier(0.22, 1, 0.36, 1), transform 6s cubic-bezier(0.22, 1, 0.36, 1);"></div>
    <!-- Slide 2: Fennel / Umbel Blossoms (Subtle Warm Olive-Green Tint & Upper-Center 50% 34% Focal Crop) -->
    <div class="hero-slide" style="position: absolute; inset: 0; background: linear-gradient(105deg, rgba(24, 34, 18, 0.42) 0%, rgba(24, 34, 18, 0.24) 48%, rgba(24, 34, 18, 0.08) 100%), url('hero_fennel.jpg') 50% 34%/cover no-repeat; opacity: 0; transform: scale(1.0); transition: opacity 1.4s cubic-bezier(0.22, 1, 0.36, 1), transform 6s cubic-bezier(0.22, 1, 0.36, 1);"></div>
    <!-- Slide 3: Eucalyptus Leaves (Subtle Eucalyptus Sage-Green Tint) -->
    <div class="hero-slide" style="position: absolute; inset: 0; background: linear-gradient(105deg, rgba(20, 35, 22, 0.54) 0%, rgba(20, 35, 22, 0.32) 48%, rgba(20, 35, 22, 0.12) 100%), url('hero_eucalyptus.jpg') center/cover no-repeat; opacity: 0; transform: scale(1.0); transition: opacity 1.4s cubic-bezier(0.22, 1, 0.36, 1), transform 6s cubic-bezier(0.22, 1, 0.36, 1);"></div>
  </div>

  <!-- ═══ Hero Two-Column Layout (Left: Subtle Hero Box, Right: Bigger Stats on Top + Synced Product Box) ═══ -->
  <div class="hero-content-row" style="position: relative; z-index: 10; width: 100%; margin: 0; padding-inline-start: clamp(16px, calc(10vw - 44px), 108px); padding-inline-end: clamp(16px, calc(8vw - 24px), 88px); box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: clamp(28px, 4vw, 64px);">

    <!-- LEFT COLUMN: Primary Hero Text & CTAs inside a subtle legibility box matching the right boxes -->
    <div class="hero-left-col" style="flex: 0 1 660px; max-width: 660px; width: 100%;">
      
      <h1 style="font-size: clamp(1.85rem, 4.2vw, 3.5rem); font-weight: 700; font-family: var(--font-lora); color: white; line-height: 1.22; letter-spacing: 0.015em; margin-bottom: clamp(16px, 2.8vh, 26px); text-shadow: 0 2px 20px rgba(0,0,0,0.35); -webkit-hyphens: none; -moz-hyphens: none; -ms-hyphens: none; hyphens: none; word-break: normal; overflow-wrap: break-word;">
        Indian Essential Oil Manufacturer<br>&amp; B2B Exporter
      </h1>

      <!-- Highlight Plaque (Slightly increased subtext size for effortless readability) -->
      <div style="margin-bottom: clamp(22px, 3.4vh, 34px); max-width: min(100%, 640px);">
        <div style="display: flex; align-items: flex-start; gap: 8px; font-size: clamp(0.76rem, 0.94vw, 0.83rem); font-weight: 700; color: #D7E7DE; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 12px; line-height: 1.4;">
          <span style="width: 7px; height: 7px; border-radius: 50%; background-color: #8FB8A2; flex-shrink: 0; margin-top: 0.36em;"></span>
          <span>A Division of Mother Herbs Pvt. Ltd. &bull; ISO 9001:2015 &amp; GMP Certified</span>
        </div>
        <p style="font-size: clamp(1.1rem, 1.5vw, 1.26rem); color: #FFFFFF; line-height: 1.65; margin: 0; font-weight: 450;">
          Bulk essential oils, carrier oils, spice oils and botanical extracts from India for cosmetic, personal-care, aromatherapy and formulation companies worldwide.
        </p>
      </div>

      <!-- Hero Buttons (Original #2A5A45 primary CTA against solid #17362B box) -->
      <div style="display: flex; flex-wrap: wrap; gap: clamp(10px, 2vw, 16px); max-width: 580px; width: 100%;">
        <a href="products.html" style="flex: 1 1 min(100%, 220px); min-height: clamp(48px, 5.5vh, 56px); padding: clamp(12px, 1.6vh, 16px) clamp(20px, 3vw, 30px); background: #C9C1B6; color: #17362B; border-radius: 8px; font-weight: 700; font-size: clamp(0.94rem, 1.2vw, 1.04rem); text-decoration: none; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.14); display: inline-flex; align-items: center; justify-content: center; text-align: center; letter-spacing: 0.01em; box-sizing: border-box; border: 1px solid #C9C1B6; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s;" onmouseover="this.style.transform=\'translateY(-2px)\';this.style.background=\'#D6CFC5\'" onmouseout="this.style.transform=\'translateY(0)\';this.style.background=\'#C9C1B6\'">
          Explore Botanical Catalog
        </a>
        <a href="contact.html" style="flex: 1 1 min(100%, 200px); min-height: clamp(48px, 5.5vh, 56px); padding: clamp(12px, 1.6vh, 16px) clamp(20px, 3vw, 30px); background-color: transparent; border: 1.5px solid rgba(255, 255, 255, 0.75); color: #FFFFFF; border-radius: 8px; font-weight: 700; font-size: clamp(0.94rem, 1.2vw, 1.04rem); text-decoration: none; display: inline-flex; align-items: center; justify-content: center; text-align: center; box-sizing: border-box; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s;" onmouseover="this.style.transform=\'translateY(-2px)\';this.style.backgroundColor=\'rgba(255, 255, 255, 0.14)\';" onmouseout="this.style.transform=\'translateY(0)\';this.style.backgroundColor=\'transparent\';">
          Contact Us
        </a>
      </div>

    </div>
    <!-- END LEFT COLUMN -->

    <!-- RIGHT COLUMN: 1. Stats on Top + 2. Synced Featured Product Below (All Scaled Up) -->
    <div id="hero-right-panel" class="hero-right-panel-wrap">

      <!-- 1. FLOATING STAT CARDS (On Top of the Product Card) -->
      <div id="hero-stat-cards" class="hero-stat-grid">
        
        <div id="hero-stat-card-1" class="hero-stat-card">
          <div class="hero-stat-value">278+</div>
          <div class="hero-stat-title">Botanical Products</div>
        </div>

        <div id="hero-stat-card-2" class="hero-stat-card">
          <div class="hero-stat-value">95%</div>
          <div class="hero-stat-title">Buyer Retention</div>
        </div>

        <div id="hero-stat-card-3" class="hero-stat-card">
          <div class="hero-stat-value">48h</div>
          <div class="hero-stat-title">Fast Dispatch</div>
        </div>

      </div>
      <!-- END FLOATING STAT CARDS -->

      <!-- 2. SYNCED FEATURED PRODUCT CARD STACK (Below Stats) -->
      <div id="hero-feat-cards-stack" class="hero-feat-stack">
        <!-- Slide 0: Tea Tree Oil -->
        <a id="hero-feat-card-0" class="hero-feat-card" href="product-detail.html?slug=tea-tree-oil"
           style="grid-area: 1 / 1; opacity: 0; transform: translateY(8px); pointer-events: none;">
          <div class="hero-feat-top">
            <div class="hero-feat-eyebrow">
              <span class="hero-feat-pulse"></span>
              <span>Featured Product &middot; Essential Oil</span>
            </div>
            <div class="hero-feat-dots">
              <span class="hero-slide-dot active" data-hero-slide-to="0" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(0);" title="Slide 1"></span><span class="hero-slide-dot" data-hero-slide-to="1" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(1);" title="Slide 2"></span><span class="hero-slide-dot" data-hero-slide-to="2" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(2);" title="Slide 3"></span>
            </div>
          </div>

          <div class="hero-feat-body">
            <img src="products/tea-tree-oil.webp" alt="Tea Tree Oil" class="hero-feat-thumb" width="78" height="78" loading="eager">
            <div class="hero-feat-title-row">
              <span class="hero-feat-title">Tea Tree Oil</span>
              <span class="hero-feat-latin">Melaleuca alternifolia</span>
            </div>
          </div>

          <div class="hero-feat-footer">
            <div class="hero-feat-specs">
              <span>Steam Distilled</span>
              <span class="hero-feat-dot-sep">&middot;</span>
              <span>MOQ 1 kg</span>
            </div>
            <span class="hero-feat-cta">
              Request Quote
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
          </div>
        </a>
        <!-- Slide 1: Fennel Oil -->
        <a id="hero-feat-card-1" class="hero-feat-card" href="product-detail.html?slug=fennel-oil"
           style="grid-area: 1 / 1; opacity: 0; transform: translateY(8px); pointer-events: none;">
          <div class="hero-feat-top">
            <div class="hero-feat-eyebrow">
              <span class="hero-feat-pulse"></span>
              <span>Featured Product &middot; Pure Spice Oil</span>
            </div>
            <div class="hero-feat-dots">
              <span class="hero-slide-dot" data-hero-slide-to="0" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(0);" title="Slide 1"></span><span class="hero-slide-dot active" data-hero-slide-to="1" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(1);" title="Slide 2"></span><span class="hero-slide-dot" data-hero-slide-to="2" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(2);" title="Slide 3"></span>
            </div>
          </div>

          <div class="hero-feat-body">
            <img src="products/fennel-oil.webp" alt="Fennel Oil" class="hero-feat-thumb" width="78" height="78" loading="eager">
            <div class="hero-feat-title-row">
              <span class="hero-feat-title">Fennel Oil</span>
              <span class="hero-feat-latin">Foeniculum vulgare</span>
            </div>
          </div>

          <div class="hero-feat-footer">
            <div class="hero-feat-specs">
              <span>Steam Distilled</span>
              <span class="hero-feat-dot-sep">&middot;</span>
              <span>MOQ 1 kg</span>
            </div>
            <span class="hero-feat-cta">
              Request Quote
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
          </div>
        </a>
        <!-- Slide 2: Eucalyptus Oil -->
        <a id="hero-feat-card-2" class="hero-feat-card" href="product-detail.html?slug=eucalyptus-oil"
           style="grid-area: 1 / 1; opacity: 0; transform: translateY(8px); pointer-events: none;">
          <div class="hero-feat-top">
            <div class="hero-feat-eyebrow">
              <span class="hero-feat-pulse"></span>
              <span>Featured Product &middot; Essential Oil</span>
            </div>
            <div class="hero-feat-dots">
              <span class="hero-slide-dot" data-hero-slide-to="0" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(0);" title="Slide 1"></span><span class="hero-slide-dot" data-hero-slide-to="1" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(1);" title="Slide 2"></span><span class="hero-slide-dot active" data-hero-slide-to="2" onclick="event.preventDefault();event.stopPropagation();if(window.heroGoToSlide)window.heroGoToSlide(2);" title="Slide 3"></span>
            </div>
          </div>

          <div class="hero-feat-body">
            <img src="products/eucalyptus-oil.webp" alt="Eucalyptus Oil" class="hero-feat-thumb" width="78" height="78" loading="eager">
            <div class="hero-feat-title-row">
              <span class="hero-feat-title">Eucalyptus Oil</span>
              <span class="hero-feat-latin">Eucalyptus globulus</span>
            </div>
          </div>

          <div class="hero-feat-footer">
            <div class="hero-feat-specs">
              <span>Steam Distilled</span>
              <span class="hero-feat-dot-sep">&middot;</span>
              <span>MOQ 1 kg</span>
            </div>
            <span class="hero-feat-cta">
              Request Quote
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
          </div>
        </a>
      </div>
      <!-- END SYNCED FEATURED PRODUCT CARD STACK -->

    </div>
    <!-- END RIGHT COLUMN -->

  </div>
  <!-- END Hero Two-Column Layout -->

  <!-- Downward Scroll Action Button -->
  <button id="hero-scroll-down-btn" onclick="document.getElementById('home-search-bar').scrollIntoView({ behavior: 'smooth' })" aria-label="Scroll down to explore catalog" style="position: absolute; bottom: 32px; left: 50%; transform: translateX(-50%); width: 48px; height: 48px; border-radius: 50%; background-color: rgba(23, 54, 43, 0.48); border: 1px solid rgba(255, 255, 255, 0.38); color: #FFFFFF; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 25; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); transition: transform 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;" onmouseover="this.style.transform='translateX(-50%) translateY(3px) scale(1.08)';this.style.backgroundColor='rgba(42, 90, 69, 0.85)';this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)'" onmouseout="this.style.transform='translateX(-50%) translateY(0) scale(1.0)';this.style.backgroundColor='rgba(23, 54, 43, 0.48)';this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)'">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
  </button>
</section>

<!-- Universal Search Bar — Full Aesthetic Length with In-Flow Dynamic Push & Liquid Glass -->
<section id="home-search-bar" style="width: 100%; max-width: 1280px; scroll-margin-top: 100px; margin: clamp(32px, 5vh, 48px) auto; padding: 0 clamp(16px, 4vw, 24px); position: relative; z-index: 30; box-sizing: border-box;">
  
  <!-- Search Input Bar Card -->
  <div class="liquid-glass-elevated" style="border-radius: clamp(18px, 3vw, 28px); padding: clamp(12px, 2vw, 20px) clamp(14px, 2.5vw, 24px); box-sizing: border-box;">
    
    <!-- Main Search Input Row -->
    <div style="display: flex; align-items: center; gap: clamp(8px, 1.8vw, 14px); width: 100%;">
      <div style="width: clamp(36px, 5.5vw, 48px); height: clamp(36px, 5.5vw, 48px); border-radius: 8px; background-color: rgba(42, 90, 69, 0.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </div>

      <div style="flex: 1; position: relative; min-width: 0;">
        <input id="home-search-input" type="text" placeholder="Search 200+ botanical oils, CAS numbers..." style="width: 100%; border: none; outline: none; background-color: transparent; font-size: clamp(0.92rem, 1.4vw, 1.12rem); font-weight: 600; color: #17362B; font-family: inherit;">
      </div>

      <button id="home-search-clear" style="display: none; background: rgba(42, 90, 69, 0.1); border: none; border-radius: 50%; width: 28px; height: 28px; align-items: center; justify-content: center; color: #496358; cursor: pointer; flex-shrink: 0; transition: all 0.2s;" aria-label="Clear search query">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>

      <a id="home-search-submit-btn" href="products.html" class="btn-vibrant-primary" style="display: inline-flex; align-items: center; gap: 6px; padding: clamp(8px, 1.4vh, 12px) clamp(14px, 2vw, 22px); border-radius: 8px; font-size: clamp(0.82rem, 1.1vw, 0.92rem); font-weight: 700; text-decoration: none; color: white; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
        <span>Search</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
      </a>
    </div>

    <!-- Quick Category Chips -->
    <div style="display: flex; align-items: center; gap: 8px; margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(42, 90, 69, 0.12); overflow-x: auto; scrollbar-width: none;">
      <span style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em; display: inline-flex; align-items: center; gap: 4px; margin-right: 4px; flex-shrink: 0;">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg> Filter:
      </span>
      <button class="quick-cat-chip" data-cat="ALL" style="padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 700; background-color: #2A5A45; color: white; border: 1px solid #2A5A45; cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">All Oils</button>
      <button class="quick-cat-chip" data-cat="CO2_OIL" style="padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600; background-color: rgba(42, 90, 69, 0.08); color: #496358; border: 1px solid rgba(42, 90, 69, 0.15); cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">CO2 Oils</button>
      <button class="quick-cat-chip" data-cat="ESSENTIAL_OIL" style="padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600; background-color: rgba(42, 90, 69, 0.08); color: #496358; border: 1px solid rgba(42, 90, 69, 0.15); cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">Essential Oils</button>
      <button class="quick-cat-chip" data-cat="CARRIER_OIL" style="padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600; background-color: rgba(42, 90, 69, 0.08); color: #496358; border: 1px solid rgba(42, 90, 69, 0.15); cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">Carrier &amp; Base Oils</button>
      <button class="quick-cat-chip" data-cat="SPICE_OIL" style="padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600; background-color: rgba(42, 90, 69, 0.08); color: #496358; border: 1px solid rgba(42, 90, 69, 0.15); cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">Spice Oils</button>
      <button class="quick-cat-chip" data-cat="FLORAL_ABSOLUTE" style="padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600; background-color: rgba(42, 90, 69, 0.08); color: #496358; border: 1px solid rgba(42, 90, 69, 0.15); cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">Floral Absolutes</button>
      <button class="quick-cat-chip" data-cat="ORGANIC_OIL" style="padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600; background-color: rgba(42, 90, 69, 0.08); color: #496358; border: 1px solid rgba(42, 90, 69, 0.15); cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">Organic Oils</button>
      <button class="quick-cat-chip" data-cat="AYURVEDIC" style="padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600; background-color: rgba(42, 90, 69, 0.08); color: #496358; border: 1px solid rgba(42, 90, 69, 0.15); cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">Ayurvedic Oils</button>
    </div>
  </div>

  <!-- Dynamic Results Window — In-Flow Document Expansion (Pushes Following Sections Down) -->
  <div id="home-search-results-panel" style="display: none; margin-top: 20px; transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);">
    <div class="liquid-glass" style="border-radius: 12px; padding: 32px; background-color: rgba(255, 255, 255, 0.95); border: 1px solid rgba(42, 90, 69, 0.25); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
      
      <!-- Results Header Bar -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid rgba(42, 90, 69, 0.14); flex-wrap: wrap; gap: 12px;">
        <div>
          <span style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em;">Live Catalog Matches</span>
          <h2 id="home-search-results-title" style="font-size: 1.35rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 2px 0 0 0;">
            Found matching botanical extracts
          </h2>
        </div>

        <div style="display: flex; align-items: center; gap: 10px;">
          <a id="home-search-view-all-link" href="products.html" style="font-size: 0.85rem; font-weight: 700; color: #2A5A45; text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
            <span>View Full Catalog Results</span> &rarr;
          </a>

          <button id="home-search-close-panel" style="background-color: rgba(42, 90, 69, 0.1); border: none; border-radius: 8px; padding: 6px 14px; font-size: 0.8rem; font-weight: 700; color: #496358; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; transition: all 0.2s;">
            <span>Close Window</span> &times;
          </button>
        </div>
      </div>

      <!-- Results Grid -->
      <div id="home-search-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 20px; margin-bottom: 24px;"></div>

      <!-- Bottom Action Footer -->
      <div id="home-search-footer" style="display: flex; justify-content: center; align-items: center; padding-top: 14px; border-top: 1px solid rgba(42, 90, 69, 0.12);">
        <a id="home-search-bottom-link" href="products.html" class="btn-vibrant-primary" style="display: inline-flex; align-items: center; gap: 8px; padding: 12px 28px; border-radius: 8px; color: white; font-size: 0.92rem; font-weight: 700; text-decoration: none;">
          <span>Explore All Botanical Results in Full Catalog</span> &rarr;
        </a>
      </div>

    </div>
  </div>
</section>

<!-- Explore our Latest Products (Supercritical CO2 Lineup Infinite Carousel) -->
<section id="explore-latest-line" data-no-reveal style="padding: 0 clamp(16px, 4vw, 24px) clamp(48px, 8vh, 80px); max-width: 1320px; margin: 0 auto; position: relative;">
  
  <!-- Header Area with Simple Non-Technical Explanation -->
  <div style="margin-bottom: clamp(24px, 4vh, 36px);">
    <div class="co2-section-header-row" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
      <h2 class="co2-section-header-text" style="font-size: var(--font-size-h1); font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 0; line-height: 1.2;">
        Explore our Latest Products
      </h2>

      <a href="products.html?category=co2-oils" class="co2-section-header-btn" style="font-size: 0.88rem; font-weight: 700; color: #2A5A45; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; padding: 10px 20px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.22); transition: all 0.2s ease; flex-shrink: 0;" onmouseover="this.style.backgroundColor='rgba(42, 90, 69, 0.16)'" onmouseout="this.style.backgroundColor='rgba(42, 90, 69, 0.08)'">
        <span>View All CO<sub style="font-size: 0.78em; bottom: -0.16em; position: relative; vertical-align: baseline; line-height: 0; font-weight: inherit;">2</sub> Extracts</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
      </a>
    </div>
    <p style="font-size: clamp(0.95rem, 1.3vw, 1.04rem); color: #496358; margin: 12px 0 0 0; line-height: 1.7; width: 100%; max-width: 100%;">
      CO<sub style="font-size: 0.78em; bottom: -0.16em; position: relative; vertical-align: baseline; line-height: 0; font-weight: inherit;">2</sub> extracts are natural plant oils crafted using clean, gentle carbon dioxide instead of high heat or harsh chemicals. Because no extreme heat is used, the oils retain the true, fresh scent and complete natural richness of the original plant just as found in nature. They are 100% pure and chemical-free, making them the preferred choice for premium skincare, fragrances, and wellness products.
    </p>
  </div>

  <!-- Showcase Container with Outward Flanking Navigation Arrows -->
  <div style="position: relative; width: 100%;">
    <style>
      .co2-catalog-arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        z-index: 25;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.94);
        border: 1.5px solid rgba(42, 90, 69, 0.35);
        color: #17362B;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .co2-catalog-arrow:hover {
        background-color: #2A5A45;
        color: #FFFFFF;
        transform: translateY(-50%) scale(1.1);
        box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
      }
      .co2-catalog-arrow-left {
        left: -54px;
      }
      .co2-catalog-arrow-right {
        right: -54px;
      }
      @media (max-width: 1440px) {
        .co2-catalog-arrow-left {
          left: -24px;
        }
        .co2-catalog-arrow-right {
          right: -24px;
        }
      }
      @media (max-width: 1200px) {
        .co2-catalog-arrow-left {
          left: -16px;
        }
        .co2-catalog-arrow-right {
          right: -16px;
        }
      }
      @media (max-width: 768px) {
        .co2-section-header-row {
          flex-direction: column !important;
          align-items: flex-start !important;
          gap: 16px !important;
        }
        .co2-section-header-text {
          width: 100% !important;
          max-width: 100% !important;
          flex: none !important;
        }
        .co2-section-header-btn {
          align-self: flex-start !important;
          margin-top: 0 !important;
        }
        .co2-catalog-arrow {
          width: 38px;
          height: 38px;
        }
        .co2-catalog-arrow-left {
          left: 6px;
        }
        .co2-catalog-arrow-right {
          right: 6px;
        }
      }
      @media (min-width: 768px) {
        .co2-carousel-desktop { display: block !important; }
        .co2-carousel-mobile { display: none !important; }
        .co2-dots-desktop { display: flex !important; }
        .co2-counter-mobile { display: none !important; }
      }
      @media (max-width: 767px) {
        .co2-carousel-desktop { display: none !important; }
        .co2-carousel-mobile { display: block !important; }
        .co2-dots-desktop { display: none !important; }
        .co2-counter-mobile { display: inline-flex !important; }
      }
    </style>

    <!-- Flanking Navigation Buttons -->
    <button id="co2-catalog-prev-btn" aria-label="Previous catalog page" class="co2-catalog-arrow co2-catalog-arrow-left">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
    </button>
    <button id="co2-catalog-next-btn" aria-label="Next catalog page" class="co2-catalog-arrow co2-catalog-arrow-right">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </button>

    <!-- Desktop Carousel: 5 Real Slides (Cover + 4 Categories of 4 Cards) — Clone-Free Deterministic Track -->
    <div class="co2-carousel-desktop" dir="ltr" style="width: 100%; overflow: hidden; border-radius: 12px; direction: ltr;">
      <div id="co2-slider-track-desktop" dir="ltr" style="display: flex; width: 100%; direction: ltr; transform: translateX(0%); transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);">
        ${renderCo2CoverSlide(false)}
        ${CO2_PAGES.map(page => renderDesktopProductSlide(page)).join('')}
      </div>
    </div>

    <!-- Mobile Carousel: 17 Real Slides (Cover + 16 Single Products) — Clone-Free Deterministic Track -->
    <div class="co2-carousel-mobile" dir="ltr" style="width: 100%; overflow: hidden; border-radius: 12px; display: none; direction: ltr;">
      <div id="co2-slider-track-mobile" dir="ltr" style="display: flex; width: 100%; direction: ltr; transform: translateX(0%); transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);">
        ${renderCo2CoverSlide(true)}
        ${ALL_CO2_PRODUCTS.map((prod, pIdx) => renderMobileProductSlide(prod, pIdx + 1, ALL_CO2_PRODUCTS.length)).join('')}
      </div>
    </div>

  </div>

  <!-- Indicator: Sleek Dots on Desktop vs Smart Counter Pill on Mobile -->
  <div class="co2-dots-desktop" id="co2-dots-container" style="display: flex; justify-content: center; align-items: center; gap: 10px; margin-top: 22px; flex-wrap: wrap;">
    <button class="co2-dot active" data-dot="0" aria-label="Go to catalog page 1" style="height: 8px; width: 32px; border-radius: 8px; background-color: #2A5A45; border: none; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); padding: 0;"></button>
    <button class="co2-dot" data-dot="1" aria-label="Go to catalog page 2" style="height: 8px; width: 8px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.25); border: none; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); padding: 0;"></button>
    <button class="co2-dot" data-dot="2" aria-label="Go to catalog page 3" style="height: 8px; width: 8px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.25); border: none; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); padding: 0;"></button>
    <button class="co2-dot" data-dot="3" aria-label="Go to catalog page 4" style="height: 8px; width: 8px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.25); border: none; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); padding: 0;"></button>
    <button class="co2-dot" data-dot="4" aria-label="Go to catalog page 5" style="height: 8px; width: 8px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.25); border: none; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); padding: 0;"></button>
  </div>

  <div class="co2-counter-mobile" style="display: none; justify-content: center; align-items: center; margin-top: 20px;">
    <div style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 16px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.22); font-size: 0.8rem; font-weight: 700; color: #2A5A45;">
      <span id="co2-mobile-counter-text">CO<sub style="font-size:0.78em;bottom:-0.16em;position:relative;line-height:0;">2</sub> Extraction Lineup</span>
    </div>
  </div>

</section>

<!-- Distillery Video Tour Section -->
<section style="position: relative; padding: 80px 24px; overflow: hidden; background-color: #17362B; color: white; margin: 48px 0 0; border-radius: 0;">
  <div style="max-width: 1240px; margin: 0 auto; position: relative; z-index: 10;">
    
    <div style="text-align: center; max-width: 780px; margin: 0 auto 48px;">
      <h2 style="font-size: clamp(2rem, 3.8vw, 3.2rem); font-weight: 700; font-family: var(--font-lora); color: white; line-height: 1.15; margin-bottom: 16px; text-shadow: 0 2px 20px rgba(0,0,0,0.4);">
        Witness Botanical Distillation<br>&amp; Extraction in Motion
      </h2>
      <p style="font-size: 1.05rem; color: rgba(255, 255, 255, 0.82); line-height: 1.7; margin: 0 auto; max-width: 720px;">
        Take a visual tour inside our manufacturing infrastructure, high-capacity steam stills, cold-pressed expeller mills, and precision analytical testing labs in New Delhi.
      </p>
    </div>

    <!-- Video Player Card -->
    <div style="position: relative; border-radius: 12px; overflow: hidden; background-color: rgba(23, 54, 43, 0.6); border: 1px solid rgba(255, 255, 255, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
      <div style="position: relative; width: 100%; padding-top: 56.25%;">
        <div
          id="video-cover-overlay"
          role="button"
          tabindex="0"
          aria-label="Play Official Corporate Film on YouTube"
          style="position: absolute; inset: 0; background: linear-gradient(rgba(23, 54, 43, 0.35), rgba(23, 54, 43, 0.78)), url('infrastructure_hero.jpg') center/cover; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; padding: 20px; box-sizing: border-box;"
          onclick="playCorporateVideo()"
          onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();playCorporateVideo();}"
        >
          <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(#2A5A45, #2A5A45); display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); border: 2px solid rgba(255, 255, 255, 0.5); transition: transform var(--duration-fast) var(--ease-standard);" onmouseover="this.style.transform='scale(1.08)'" onmouseout="this.style.transform='none'">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white" style="margin-left: 4px;"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
          <div style="margin-top: 20px; text-align: center;">
            <div style="font-size: 1.25rem; font-weight: 700; font-family: var(--font-lora); color: white;">Play Official Corporate Film (Distillery Tour)</div>
            <div style="font-size: 0.85rem; color: rgba(255, 255, 255, 0.75); margin-top: 4px;">Mother Herbs Pvt. Ltd. · High Definition Video Tour</div>
            <a
              href="https://www.youtube.com/watch?v=FLZivvsO-_Y"
              target="_blank"
              rel="noopener noreferrer"
              onclick="event.stopPropagation()"
              style="display: inline-flex; align-items: center; gap: 6px; margin-top: 14px; padding: 7px 16px; border-radius: 8px; background: rgba(255, 255, 255, 0.14); border: 1px solid rgba(255, 255, 255, 0.3); color: #FFFFFF; font-size: 0.8rem; font-weight: 600; text-decoration: none; transition: background-color var(--duration-fast) var(--ease-standard);"
              onmouseover="this.style.backgroundColor='rgba(42, 90, 69, 0.75)'"
              onmouseout="this.style.backgroundColor='rgba(255, 255, 255, 0.14)'"
            >
              <span>Watch on YouTube</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
        </div>
        <iframe
          id="video-iframe"
          title="Essential Oils by India Essential Oils, Delhi"
          style="display: none; position: absolute; inset: 0; width: 100%; height: 100%; border: none;"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
    </div>
    <script>
      function playCorporateVideo() {
        var watchUrl = "https://www.youtube.com/watch?v=FLZivvsO-_Y";
        // YouTube rejects iframe embeds opened from local file:// URLs (Error 153: no HTTP Referer).
        // Open directly on YouTube when viewed locally, and play inline when served over HTTP/HTTPS.
        if (window.location.protocol === "file:") {
          window.open(watchUrl, "_blank", "noopener,noreferrer");
          return;
        }
        var overlay = document.getElementById("video-cover-overlay");
        var iframe = document.getElementById("video-iframe");
        if (overlay) overlay.style.display = "none";
        if (iframe) {
          iframe.style.display = "block";
          iframe.src = "https://www.youtube.com/embed/FLZivvsO-_Y?autoplay=1&rel=0&playsinline=1";
        }
      }
    </script>

  </div>
</section>
`;

const indexExtraScripts = `
<script>
document.addEventListener("DOMContentLoaded", function() {
  // 1. Hero Background Slideshow Loop (cycles every 6s; initial load uses the exact same transition)
  var slides = document.querySelectorAll("#hero-slideshow-container .hero-slide");
  var featCards = document.querySelectorAll(".hero-feat-card");
  function syncHeroFeatCard(activeIdx) {
    featCards.forEach(function(c, i) {
      if (i === activeIdx) {
        c.style.opacity = "1";
        c.style.transform = "translateY(0)";
        c.style.pointerEvents = "auto";
      } else {
        c.style.opacity = "0";
        c.style.transform = "translateY(8px)";
        c.style.pointerEvents = "none";
      }
    });
  }
  if (slides.length > 0) {
    var curSlide = 0;
    var slideTimer = null;
    function goToHeroSlide(nextIdx) {
      if (nextIdx === curSlide || nextIdx < 0 || nextIdx >= slides.length) return;
      slides[curSlide].classList.remove("active");
      slides[curSlide].style.opacity = "0";
      slides[curSlide].style.transform = "scale(1.0)";
      curSlide = nextIdx;
      slides[curSlide].classList.add("active");
      slides[curSlide].style.opacity = "1";
      slides[curSlide].style.transform = "scale(1.03)";
      syncHeroFeatCard(curSlide);
    }
    function startHeroTimer() {
      if (slideTimer) clearInterval(slideTimer);
      if (slides.length > 1) {
        slideTimer = setInterval(function() {
          goToHeroSlide((curSlide + 1) % slides.length);
        }, 6000);
      }
    }
    window.heroGoToSlide = function(idx) {
      goToHeroSlide(idx);
      startHeroTimer();
    };
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        slides[0].classList.add("active");
        slides[0].style.opacity = "1";
        slides[0].style.transform = "scale(1.03)";
        syncHeroFeatCard(0);
      });
    });
    startHeroTimer();
  }

  // 2. Explore Latest Products (CO2 Extracts) Deterministic Carousel Controller (Zero Clones, Zero Out-of-Bounds)
  (function initCo2Carousel() {
    var desktopTrack = document.getElementById("co2-slider-track-desktop");
    var mobileTrack = document.getElementById("co2-slider-track-mobile");
    var DESKTOP_TOTAL = 5;
    var MOBILE_TOTAL = 17;
    var desktopIdx = 0;
    var mobileIdx = 0;
    var timer = null;
    var SLIDE_INTERVAL = 4500;

    function isMobileView() {
      return window.innerWidth < 768;
    }

    function applyTransforms(animate) {
      var trans = animate ? "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)" : "none";
      desktopIdx = ((desktopIdx % DESKTOP_TOTAL) + DESKTOP_TOTAL) % DESKTOP_TOTAL;
      mobileIdx = ((mobileIdx % MOBILE_TOTAL) + MOBILE_TOTAL) % MOBILE_TOTAL;

      if (desktopTrack) {
        desktopTrack.style.transition = trans;
        desktopTrack.style.transform = "translateX(-" + (desktopIdx * 100) + "%)";
      }
      if (mobileTrack) {
        mobileTrack.style.transition = trans;
        mobileTrack.style.transform = "translateX(-" + (mobileIdx * 100) + "%)";
      }
      updateIndicators();
    }

    function updateIndicators() {
      // Desktop Dots (0..4)
      var dots = document.querySelectorAll(".co2-dot");
      dots.forEach(function(dot, idx) {
        if (idx === desktopIdx) {
          dot.style.width = "32px";
          dot.style.backgroundColor = "#2A5A45";
          dot.classList.add("active");
        } else {
          dot.style.width = "8px";
          dot.style.backgroundColor = "rgba(42, 90, 69, 0.25)";
          dot.classList.remove("active");
        }
      });
      // Mobile Counter (0..16)
      var counterEl = document.getElementById("co2-mobile-counter-text");
      if (counterEl) {
        counterEl.innerHTML = (mobileIdx === 0)
          ? 'CO<sub style="font-size:0.78em;bottom:-0.16em;position:relative;line-height:0;">2</sub> Extraction Lineup'
          : ('Product ' + mobileIdx + ' of ' + (MOBILE_TOTAL - 1));
      }
    }

    function goToNext() {
      desktopIdx = (desktopIdx + 1) % DESKTOP_TOTAL;
      mobileIdx = (mobileIdx + 1) % MOBILE_TOTAL;
      applyTransforms(true);
    }

    function goToPrev() {
      desktopIdx = (desktopIdx - 1 + DESKTOP_TOTAL) % DESKTOP_TOTAL;
      mobileIdx = (mobileIdx - 1 + MOBILE_TOTAL) % MOBILE_TOTAL;
      applyTransforms(true);
    }

    function goToDot(targetIdx) {
      if (typeof targetIdx !== "number" || isNaN(targetIdx)) return;
      desktopIdx = ((targetIdx % DESKTOP_TOTAL) + DESKTOP_TOTAL) % DESKTOP_TOTAL;
      applyTransforms(true);
    }

    function resetTimer() {
      if (timer) clearInterval(timer);
      timer = setInterval(function() {
        if (document.hidden) return;
        goToNext();
      }, SLIDE_INTERVAL);
    }

    document.addEventListener("visibilitychange", function() {
      if (!document.hidden) {
        applyTransforms(false);
        resetTimer();
      }
    });

    window.co2GoToNext = function() {
      goToNext();
      resetTimer();
    };

    var prevBtn = document.getElementById("co2-catalog-prev-btn");
    var nextBtn = document.getElementById("co2-catalog-next-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", function() {
        goToPrev();
        resetTimer();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function() {
        goToNext();
        resetTimer();
      });
    }

    var dots = document.querySelectorAll(".co2-dot");
    dots.forEach(function(dot) {
      dot.addEventListener("click", function() {
        var dotIdx = parseInt(dot.getAttribute("data-dot"), 10);
        goToDot(dotIdx);
        resetTimer();
      });
    });

    var touchStartX = null;
    var touchEndX = null;
    var viewport = document.getElementById("explore-latest-line");
    if (viewport) {
      viewport.addEventListener("touchstart", function(e) {
        touchStartX = e.touches[0].clientX;
      }, { passive: true });
      viewport.addEventListener("touchmove", function(e) {
        touchEndX = e.touches[0].clientX;
      }, { passive: true });
      viewport.addEventListener("touchend", function() {
        if (touchStartX !== null && touchEndX !== null) {
          var diff = touchStartX - touchEndX;
          if (diff > 45) {
            goToNext();
            resetTimer();
          } else if (diff < -45) {
            goToPrev();
            resetTimer();
          }
        }
        touchStartX = null;
        touchEndX = null;
      });

      viewport.addEventListener("mouseenter", function() {
        if (timer) clearInterval(timer);
      });
      viewport.addEventListener("mouseleave", function() {
        resetTimer();
      });
    }

    window.addEventListener("resize", function() {
      applyTransforms(false);
    });

    applyTransforms(false);
    resetTimer();
  })();

  // 3. Home Universal Search Bar Logic
  var searchInput = document.getElementById("home-search-input");
  var clearBtn = document.getElementById("home-search-clear");
  var submitBtn = document.getElementById("home-search-submit-btn");
  var resultsPanel = document.getElementById("home-search-results-panel");
  var resultsGrid = document.getElementById("home-search-grid");
  var resultsTitle = document.getElementById("home-search-results-title");
  var viewAllLink = document.getElementById("home-search-view-all-link");
  var bottomLink = document.getElementById("home-search-bottom-link");
  var closeBtn = document.getElementById("home-search-close-panel");
  var chips = document.querySelectorAll(".quick-cat-chip");

  var currentCat = "ALL";
  var searchDebounceTimer = null;

  function escapeClientHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function executeSearch() {
    var query = (searchInput.value || "").trim();
    if (!query && currentCat === "ALL") {
      resultsPanel.style.display = "none";
      if (clearBtn) clearBtn.style.display = "none";
      return;
    }

    if (clearBtn) clearBtn.style.display = query ? "inline-flex" : "none";
    resultsPanel.style.display = "block";

    var allMatches = (window.BotanicalSearch && window.BotanicalSearch.search)
      ? window.BotanicalSearch.search(query, { category: currentCat, limit: 500 })
      : (window.PRODUCTS_CATALOG || []);

    var displayMatches = allMatches.slice(0, 8);
    var count = allMatches.length;

    var catParam = currentCat !== "ALL" ? "&category=" + currentCat : "";
    var targetUrl = "products.html" + (query || catParam ? ("?q=" + encodeURIComponent(query) + catParam) : "");
    if (submitBtn) submitBtn.href = targetUrl;
    if (viewAllLink) viewAllLink.href = targetUrl;
    if (bottomLink) {
      bottomLink.href = targetUrl;
      bottomLink.innerHTML = "<span>Explore All " + count + " Botanical Results in Full Catalog</span> &rarr;";
    }

    if (resultsTitle) {
      if (count > 0) {
        resultsTitle.textContent = "Found " + count + " matching botanical extract" + (count === 1 ? "" : "s") + (query ? ' for "' + query + '"' : '');
      } else {
        resultsTitle.textContent = query ? 'No exact matches found for "' + query + '"' : "No direct matches found";
      }
    }

    if (count === 0) {
      resultsGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px;">' +
        '<div style="width: 48px; height: 48px; border-radius: 50%; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg></div>' +
        '<h3 style="font-size: 1.15rem; font-weight: 700; color: #17362B; margin-bottom: 6px;">' +
          'No direct matches found for "' + escapeClientHtml(query || currentCat) + '"' +
        '</h3>' +
        '<p style="font-size: 0.9rem; color: #496358; max-width: 480px; margin: 0 auto 20px;">' +
          'We distill custom botanical batches and rare chemotypes on demand. Send us your required Latin botanical name or CAS number.' +
        '</p>' +
        '<a href="contact.html" class="btn-vibrant-primary" style="display: inline-flex; align-items: center; gap: 6px; padding: 10px 22px; border-radius: 8px; color: white; font-size: 0.88rem; font-weight: 700; text-decoration: none;">' +
          '<span>Contact Us</span> &rarr;' +
        '</a>' +
      '</div>';
      var footer = document.getElementById("home-search-footer");
      if (footer) footer.style.display = "none";
    } else {
      var footer = document.getElementById("home-search-footer");
      if (footer) footer.style.display = "flex";
      resultsGrid.innerHTML = displayMatches.map(function(p) {
        var imgSrc = p.compositeImageUrl || ('products/' + p.slug + '.webp');
        var catName = (p.category || p.categoryName || '').replace(/_/g, ' ');
        var botHtml = p.botanicalName ? '<div style="font-size: 0.78rem; color: #496358; font-style: italic; margin-bottom: 10px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">' + escapeClientHtml(p.botanicalName) + '</div>' : '';

        return '<a href="product-detail.html?slug=' + p.slug + '" class="home-search-card card-interactive ieo-search-result-row">' +
          '<div class="home-search-img-wrap">' +
            '<img class="home-search-card-img" src="' + imgSrc + '" alt="' + escapeClientHtml(p.name) + '" onerror="this.onerror=null;this.src=&apos;essential_oil_bottle.jpg&apos;;" loading="lazy">' +
          '</div>' +
          '<div style="font-size: 0.68rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 2px;">' +
            escapeClientHtml(catName) +
          '</div>' +
          '<h3 style="font-size: 1.05rem; font-weight: 700; color: #17362B; margin: 0 0 2px 0; line-height: 1.3;">' +
            escapeClientHtml(p.name) +
          '</h3>' +
          botHtml +
          '<div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid rgba(42, 90, 69, 0.1); font-size: 0.78rem; gap: 6px;">' +
            '<span style="color: #17362B; font-weight: 600; white-space: nowrap;">MOQ: <strong>' + escapeClientHtml(p.moq || "1 kg") + '</strong></span>' +
            '<span style="color: #2A5A45; font-weight: 700; white-space: nowrap; display: inline-flex; align-items: center; gap: 3px;">Inspect &rarr;</span>' +
          '</div>' +
        '</a>';
      }).join('');
    }
  }

  if (submitBtn) {
    submitBtn.addEventListener("click", function(e) {
      e.preventDefault();
      var q = (searchInput.value || "").trim();
      var catParam = currentCat !== "ALL" ? "&category=" + currentCat : "";
      window.location.href = "products.html" + (q || catParam ? ("?q=" + encodeURIComponent(q) + catParam) : "");
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function() {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(executeSearch, 150);
    });

    searchInput.addEventListener("focus", function() {
      if ((searchInput.value || "").trim() || currentCat !== "ALL") {
        executeSearch();
      }
    });

    searchInput.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var q = (searchInput.value || "").trim();
        var catParam = currentCat !== "ALL" ? "&category=" + currentCat : "";
        window.location.href = "products.html" + (q || catParam ? ("?q=" + encodeURIComponent(q) + catParam) : "");
      } else if (e.key === "Escape") {
        resultsPanel.style.display = "none";
        searchInput.blur();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function() {
      searchInput.value = "";
      executeSearch();
      searchInput.focus();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function() {
      resultsPanel.style.display = "none";
    });
  }

  chips.forEach(function(chip) {
    chip.addEventListener("click", function() {
      chips.forEach(function(c) {
        c.style.backgroundColor = "rgba(42, 90, 69, 0.08)";
        c.style.color = "#496358";
        c.style.borderColor = "rgba(42, 90, 69, 0.15)";
        c.style.fontWeight = "600";
      });
      chip.style.backgroundColor = "#2A5A45";
      chip.style.color = "#FFFFFF";
      chip.style.borderColor = "#2A5A45";
      chip.style.fontWeight = "700";

      currentCat = chip.getAttribute("data-cat");
      executeSearch();
    });
  });
});
</script>
`;

const indexExtraHead = `
<style>
.home-search-card {
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 0.9);
  border: 1.5px solid rgba(42, 90, 69, 0.16);
  border-radius: 10px;
  padding: 18px;
  box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
  cursor: pointer;
  box-sizing: border-box;
}
.home-search-card:hover {
  transform: translateY(-6px);
  border-color: rgba(42, 90, 69, 0.65);
  box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
  background-color: #FFFFFF;
}
.home-search-card:hover .home-search-card-img {
  transform: scale(1.06);
}
.home-search-img-wrap {
  position: relative;
  width: 100%;
  height: 150px;
  border-radius: 8px;
  border: 1px solid rgba(42, 90, 69, 0.12);
  display: block;
  overflow: hidden;
  margin-bottom: 12px;
  background-color: #C9C1B6;
}
.home-search-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.35s ease;
}
</style>
`;

fs.writeFileSync('index.html', renderLayout({
  title: 'Indian Essential Oil Manufacturer & B2B Exporter',
  description: 'Bulk essential oils, carrier oils, spice oils and botanical extracts from India for cosmetic, personal-care, and formulation companies worldwide.',
  activeNav: 'home',
  extraHead: indexExtraHead,
  content: indexContent,
  extraScripts: indexExtraScripts
}), 'utf8');
console.log('✓ Created index.html');

// ─────────────────────────────────────────────────────────────────────────────
// 2. PRODUCTS.HTML (UNIVERSAL CATALOG - PRE-RENDERED 278 SKUs)
// ─────────────────────────────────────────────────────────────────────────────

// Build sidebar categories
const sidebarCategories = [
  { id: 'ALL', name: 'All Categories' },
  { id: 'co2-oils', name: 'CO2 Oils (Extracts)' },
  { id: 'essential-oils', name: 'Essential Oils' },
  { id: 'spice-oils', name: 'Spice Oils' },
  { id: 'carrier-oils', name: 'Carrier & Base Oils' },
  { id: 'floral-absolutes', name: 'Floral Absolutes' },
  { id: 'floral-waters', name: 'Floral Waters (Hydrosols)' },
  { id: 'oleoresins', name: 'Oleoresins' },
  { id: 'organic-oils', name: 'Organic Oils' },
  { id: 'ayurvedic-oils', name: 'Ayurvedic Oils' },
];

const productsContent = `
<!-- Section 8: Catalog Page Ambient Background Motion (4-8% opacity, 100px blur, 85-115s GPU drift, frozen under reduced motion) -->
<div class="catalog-ambient-bg" aria-hidden="true">
  <div class="catalog-ambient-blob catalog-ambient-blob--1"></div>
  <div class="catalog-ambient-blob catalog-ambient-blob--2"></div>
  <div class="catalog-ambient-blob catalog-ambient-blob--3"></div>
  <div class="catalog-ambient-blob catalog-ambient-blob--4"></div>
</div>

<div style="position: relative; z-index: 1; max-width: 1380px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px); width: 100%; box-sizing: border-box;">
  
  <!-- Dynamic Category Header -->
  <div style="margin-bottom: 36px;">
    <h1 id="catalog-category-title" style="font-family: var(--font-lora); font-size: clamp(2.2rem, 3.8vw, 3rem); color: #17362B; margin: 0 0 12px 0; font-weight: 700;">Botanical Catalog &amp; Search</h1>
    <p id="catalog-category-desc" style="color: #496358; font-size: 1.05rem; max-width: 720px; margin: 0; line-height: 1.7;">Explore pure, lab-tested botanical extracts across specialized categories with comprehensive chemical analysis and GC-MS documentation.</p>
  </div>

  <div class="catalog-layout" style="display: grid; grid-template-columns: clamp(220px, 22%, 280px) 1fr; gap: 36px; align-items: start;">
    
    <!-- Left Sticky Sidebar Filter -->
    <aside style="position: sticky; top: 96px; background-color: rgba(255, 255, 255, 0.74); border: 1px solid rgba(42, 90, 69, 0.2); border-radius: 12px; padding: 24px 16px; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 18px; color: #17362B; padding-left: 6px;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
        <h3 style="font-size: 1.1rem; font-weight: 700; font-family: var(--font-lora); margin: 0; color: #17362B;">Categories</h3>
      </div>

      <div style="display: flex; flex-direction: column; gap: 6px;">
        ${sidebarCategories.map((cat, idx) => `
          <button class="cat-filter-btn ${idx === 0 ? 'active' : ''}" data-cat="${cat.id}" style="width: 100%; text-align: left; padding: 10px 14px; border-radius: 8px; font-size: 0.875rem; font-weight: ${idx === 0 ? '700' : '600'}; color: ${idx === 0 ? '#FFFFFF' : '#17362B'}; background: ${idx === 0 ? 'linear-gradient(#2A5A45, #2A5A45)' : 'transparent'}; border: none; cursor: pointer; display: flex; align-items: center; transition: all 0.2s; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08)'0 2px 10px rgba(23, 54, 43, 0.12)' : 'none'};">
            <span>${escapeHtml(cat.name)}</span>
          </button>
        `).join('')}
      </div>
    </aside>

    <!-- Main Results Column -->
    <section>
      <!-- Search & Sort Controls Bar -->
      <div class="catalog-controls-bar" style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; background-color: rgba(255, 255, 255, 0.76); border: 1px solid rgba(42, 90, 69, 0.2); border-radius: 10px; padding: 12px 20px; margin-bottom: 24px; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
        
        <!-- Search Input -->
        <div class="catalog-search-row" style="display: flex; align-items: center; gap: 10px; flex: 1; min-width: 240px;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" id="catalog-search-input" placeholder="Search by name, botanical source, aroma, or spec..." style="width: 100%; background: transparent; border: none; outline: none; font-size: 0.92rem; color: #17362B; font-weight: 500;">
          <button id="catalog-search-clear" style="display: none; background: transparent; border: none; color: #496358; cursor: pointer; font-size: 0.85rem; font-weight: 600;">Clear</button>
        </div>

        <!-- Sort Selector & Download Catalog PDF -->
        <div class="catalog-controls-right" style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
          <div class="catalog-sort-row" style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 0.825rem; color: #496358; font-weight: 600; white-space: nowrap;">Sort by:</span>
            <select id="catalog-sort-select" style="background-color: rgba(255, 255, 255, 0.8); border: 1px solid rgba(42, 90, 69, 0.25); border-radius: 8px; padding: 6px 14px; font-size: 0.85rem; font-weight: 600; color: #17362B; outline: none; cursor: pointer;">
              <option value="relevance">Popularity Rank</option>
              <option value="name">Alphabetical (A - Z)</option>
            </select>
          </div>

          <a class="catalog-download-btn" href="catalog/India-Essential-Oils-Botanical-Catalog-September-2026.pdf" target="_blank" download style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 8px; background: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.25); color: #2A5A45; text-decoration: none; font-weight: 700; font-size: 0.82rem; transition: background 0.2s;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Download Catalog (PDF)</span>
          </a>
        </div>
      </div>

      <!-- Results Count Info -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding: 0 4px; font-size: 0.875rem; color: #496358;">
        <div>Showing <strong id="catalog-result-count" style="color: #17362B;">${PRODUCTS_CATALOG.length}</strong> botanical products <span id="catalog-query-indicator"></span></div>
        <div style="font-size: 0.8rem; color: #2A5A45; font-weight: 600;">100% GC-MS Tested &bull; Prompt 48h Dispatch</div>
      </div>

      <!-- Pre-rendered Products Grid (ALL 278 SKUs — NEVER scroll-reveal animated per Section 6) -->
      <div id="catalog-products-grid" data-no-reveal style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 24px;">
        ${PRODUCTS_CATALOG.map(p => `
        <div class="catalog-product-card card-interactive" data-category="${p.categorySlug}" data-name="${escapeHtml(p.name.toLowerCase())}" data-botanical="${escapeHtml((p.botanicalName || '').toLowerCase())}" data-spec="${escapeHtml((p.shortSpec || '').toLowerCase())}" data-rank="${p.popularityScore || 999}" data-title="${escapeHtml(p.name)}" onclick="if (!event.target.closest('a, button')) window.location.href='product-detail.html?slug=${p.slug}'" style="cursor: pointer; background-color: rgba(255, 255, 255, 0.78); border: 1px solid rgba(42, 90, 69, 0.15); border-radius: 12px; padding: 24px; display: flex; flex-direction: column; height: 100%; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); box-sizing: border-box;">
          
          <!-- Category Badge -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <span style="font-size: 0.7rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em; background-color: rgba(42, 90, 69, 0.08); padding: 3px 8px; border-radius: 6px;">
              ${escapeHtml(p.categoryName || p.category.replace(/_/g, ' '))}
            </span>
          </div>

          <!-- Product Composite Image (No image scale distortion per Section 5.5) -->
          <div style="position: relative; width: 100%; height: 230px; border-radius: 10px; overflow: hidden; margin-bottom: 16px; border: 1px solid rgba(42, 90, 69, 0.12); display: block;">
            <img src="${p.compositeImageUrl || 'products/' + p.slug + '.webp'}" alt="${escapeHtml(p.name)}" style="width: 100%; height: 100%; object-fit: cover; object-position: center; display: block;" onerror="this.src='essential_oil_bottle.jpg'" loading="lazy">
          </div>

          <!-- Title (Lora font) -->
          <h3 style="font-size: 1.18rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 0 0 4px 0; height: 2.8rem; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis;" title="${escapeHtml(p.name)}">
            ${escapeHtml(p.name)}
          </h3>

          <!-- Botanical Latin Name -->
          <div style="font-size: 0.8rem; font-style: italic; color: #496358; margin-bottom: 12px; height: 1.2rem; line-height: 1.2rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            ${escapeHtml(p.botanicalName || '\u00A0')}
          </div>

          <!-- Description (3 lines) -->
          <p style="font-size: 0.85rem; color: #496358; line-height: 1.55; margin-bottom: 16px; height: 3.95rem; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis;" title="${escapeHtml(p.description)}">
            ${escapeHtml(getCatalogShortDesc(p.description))}
          </p>

          <!-- Short Spec Strip -->
          <div style="font-size: 0.78rem; color: #17362B; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.15); padding: 8px 12px; border-radius: 8px; margin-bottom: 16px; height: 36px; display: flex; align-items: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${escapeHtml(p.shortSpec)}">
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(p.shortSpec)}</span>
          </div>

          <!-- Card Footer (MOQ + Request Quote) -->
          <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 14px; border-top: 1px solid rgba(42, 90, 69, 0.15); gap: 8px; margin-top: auto;">
            <div class="notranslate" translate="no" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.82rem; color: #496358; white-space: nowrap; flex-shrink: 0;">
              <span style="font-weight: 600; opacity: 0.85;">MOQ:</span>
              <strong style="color: #17362B; font-weight: 700;">${escapeHtml(p.moq)}</strong>
            </div>
            <a href="contact.html?product=${encodeURIComponent(p.slug)}" class="card-quote-link" style="font-size: 0.85rem; font-weight: 700; color: #2A5A45; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; flex-shrink: 0; transition: all 0.2s ease;" onmouseenter="this.style.color='#17362B';this.style.transform='translateX(2px)'" onmouseleave="this.style.color='#2A5A45';this.style.transform='translateX(0)'">
              <span>Request Quote</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>

        </div>`).join('')}
      </div>

      <!-- Empty State -->
      <div id="catalog-empty-state" style="display: none; padding: 64px 24px; text-align: center; background: #FFFFFF; border-radius: 12px; border: 1px solid #E2EDE7; margin-top: 16px;">
        <div style="margin-bottom: 16px; display: flex; justify-content: center;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
          </div>
        </div>
        <h3 style="font-family: var(--font-lora); font-size: 1.4rem; color: #17362B; margin: 0 0 8px 0;">No botanical oils found matching your search</h3>
        <p style="color: #5B7368; font-size: 0.95rem; margin: 0 0 20px 0;">Try adjusting your keywords, Latin binomial names, or clearing the category filter.</p>
        <button id="catalog-reset-btn" class="btn-vibrant-primary" style="padding: 10px 24px; background: #2A5A45; color: #FFF; border: none; border-radius: 8px; font-weight: 700; cursor: pointer;">Show All 278 Oils</button>
      </div>

    </section>
  </div>
</div>
`;

const productsExtraScripts = `
<script>
(function() {
  var CATEGORY_META = {
    'ALL': { title: 'Botanical Catalog & Search', desc: 'Explore pure, lab-tested botanical extracts across 9 specialized categories with comprehensive chemical analysis and GC-MS documentation.' },
    'co2-oils': { title: 'CO2 Oils (Extracts)', desc: 'Supercritical fluid CO2 extracted botanical oils capturing full-spectrum, pristine aromatic profiles without thermal degradation or solvent residue.' },
    'essential-oils': { title: 'Essential Oils', desc: 'Pure steam distilled and cold pressed essential oils. Available in bulk from 1kg to 200kg drums.' },
    'spice-oils': { title: 'Spice Oils', desc: 'Authentic spice essential oils steam distilled from the finest quality spices with dual GC-MS batch verification.' },
    'carrier-oils': { title: 'Carrier & Base Oils', desc: 'Premium cold-pressed carrier oils used for diluting essential oils in aromatherapy, massage therapy, and cosmetic formulations.' },
    'floral-absolutes': { title: 'Floral Absolutes', desc: 'Solvent-extracted floral absolutes capturing the true fragrance of flowers, used in high-end perfumery and luxury cosmetics.' },
    'floral-waters': { title: 'Floral Waters (Hydrosols)', desc: 'Pure hydrosols and floral waters — the water-based byproduct of steam distillation, rich in therapeutic compounds.' },
    'oleoresins': { title: 'Oleoresins', desc: 'Concentrated plant extracts combining essential oil and resinous matter, widely used in food flavouring, pharmaceuticals, and industrial applications.' },
    'organic-oils': { title: 'Organic Oils', desc: 'Certified organic essential and carrier oils grown without synthetic pesticides or fertilizers. USDA and EU organic certified.' },
    'ayurvedic-oils': { title: 'Ayurvedic Oils', desc: 'Traditional Indian Ayurvedic herbal oils formulated following ancient Ayurvedic texts, used in holistic wellness and therapeutic massage.' }
  };

  var grid = document.getElementById('catalog-products-grid');
  var cards = Array.from(grid.querySelectorAll('.catalog-product-card'));
  var searchInput = document.getElementById('catalog-search-input');
  var searchClear = document.getElementById('catalog-search-clear');
  var sortSelect = document.getElementById('catalog-sort-select');
  var countEl = document.getElementById('catalog-result-count');
  var emptyState = document.getElementById('catalog-empty-state');
  var resetBtn = document.getElementById('catalog-reset-btn');
  var catButtons = Array.from(document.querySelectorAll('.cat-filter-btn'));
  var catTitle = document.getElementById('catalog-category-title');
  var catDesc = document.getElementById('catalog-category-desc');
  var queryIndicator = document.getElementById('catalog-query-indicator');

  var urlParams = new URLSearchParams(window.location.search);
  var activeCat = urlParams.get('category') || 'ALL';
  var activeQuery = urlParams.get('q') || '';

  if (activeQuery) {
    searchInput.value = activeQuery;
    searchClear.style.display = 'block';
  }

  function updateCategoryUI() {
    catButtons.forEach(function(btn) {
      var cat = btn.getAttribute('data-cat');
      var isActive = cat === activeCat;
      if (isActive) {
        btn.classList.add('active');
        btn.style.color = '#FFFFFF';
        btn.style.background = 'linear-gradient(#2A5A45, #2A5A45)';
        btn.style.boxShadow = '0 1px 3px rgba(23, 54, 43, 0.08)';
      } else {
        btn.classList.remove('active');
        btn.style.color = '#17362B';
        btn.style.background = 'transparent';
        btn.style.boxShadow = 'none';
      }
    });

    var meta = CATEGORY_META[activeCat] || CATEGORY_META['ALL'];
    if (catTitle) catTitle.textContent = meta.title;
    if (catDesc) catDesc.textContent = meta.desc;
  }

  function filterCards() {
    var q = (searchInput.value || '').trim().toLowerCase();
    searchClear.style.display = q ? 'block' : 'none';
    if (q) {
      queryIndicator.textContent = 'for "' + q + '"';
    } else {
      queryIndicator.textContent = '';
    }

    var visibleCount = 0;
    cards.forEach(function(card) {
      var cardCat = card.getAttribute('data-category');
      var catMatch = activeCat === 'ALL' || cardCat === activeCat;

      var textMatch = true;
      if (q) {
        var name = card.getAttribute('data-name') || '';
        var bot = card.getAttribute('data-botanical') || '';
        var spec = card.getAttribute('data-spec') || '';
        textMatch = name.indexOf(q) !== -1 || bot.indexOf(q) !== -1 || spec.indexOf(q) !== -1;
      }

      if (catMatch && textMatch) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    countEl.textContent = visibleCount;
    if (visibleCount === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
    }
  }

  function sortCards() {
    var sortVal = sortSelect.value;
    var sorted = cards.slice().sort(function(a, b) {
      if (sortVal === 'name') {
        var nameA = a.getAttribute('data-title') || '';
        var nameB = b.getAttribute('data-title') || '';
        return nameA.localeCompare(nameB);
      } else {
        var rankA = parseInt(a.getAttribute('data-rank') || '999', 10);
        var rankB = parseInt(b.getAttribute('data-rank') || '999', 10);
        return rankA - rankB;
      }
    });
    sorted.forEach(function(c) { grid.appendChild(c); });
  }

  catButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      activeCat = btn.getAttribute('data-cat') || 'ALL';
      updateCategoryUI();
      filterCards();
    });
  });

  searchInput.addEventListener('input', filterCards);
  searchClear.addEventListener('click', function() {
    searchInput.value = '';
    filterCards();
    searchInput.focus();
  });

  sortSelect.addEventListener('change', function() {
    sortCards();
    filterCards();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      activeCat = 'ALL';
      searchInput.value = '';
      updateCategoryUI();
      filterCards();
    });
  }

  updateCategoryUI();
  filterCards();
})();
</script>
`;

fs.writeFileSync('products.html', renderLayout({
  title: 'All Products (278 Botanical Extracts & Essential Oils)',
  description: 'Search and browse 278 certified pure essential oils, carrier oils, spice oils, and supercritical CO2 extracts with GC-MS testing.',
  breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Catalog</span>`,
  content: productsContent,
  extraScripts: productsExtraScripts
}), 'utf8');
console.log('✓ Created products.html');

// ─────────────────────────────────────────────────────────────────────────────
// 3. PRODUCT-DETAIL.HTML (DYNAMIC PDP 1:1 RECREATION)
// ─────────────────────────────────────────────────────────────────────────────
fs.writeFileSync('product-detail.html', generateProductDetailPage(), 'utf8');
console.log('✓ Created product-detail.html');


// ─────────────────────────────────────────────────────────────────────────────
// 4. ABOUT SUITE (7 Pages)
// ─────────────────────────────────────────────────────────────────────────────
const aboutPages = generateAboutSuite();
for (const [filename, html] of Object.entries(aboutPages)) {
  fs.writeFileSync(filename, html, "utf8");
}
console.log("✓ Created 7 About Suite pages");

// ─────────────────────────────────────────────────────────────────────────────
// 5. PACKAGING SUITE (5 Pages)
// ─────────────────────────────────────────────────────────────────────────────
const packagingPages = generatePackagingSuite();
for (const [filename, html] of Object.entries(packagingPages)) {
  fs.writeFileSync(filename, html, "utf8");
}
console.log("✓ Created 5 Packaging Suite pages");

// ─────────────────────────────────────────────────────────────────────────────
// 6. CORE STANDALONE PAGES (Infrastructure, Quality, Certifications, FAQs)
// ─────────────────────────────────────────────────────────────────────────────
fs.writeFileSync("infrastructure.html", generateInfrastructurePage(), "utf8");
console.log("✓ Created infrastructure.html");

fs.writeFileSync("quality.html", generateQualityPage(), "utf8");
console.log("✓ Created quality.html");

fs.writeFileSync("certifications.html", generateCertificationsPage(), "utf8");
console.log("✓ Created certifications.html");

fs.writeFileSync("faqs.html", generateFaqsPage(), "utf8");
console.log("✓ Created faqs.html");

// 6.5 contact.html (1:1 recreation of original Next.js contact page)
fs.writeFileSync('contact.html', generateContactPage(), 'utf8');
console.log('✓ Created contact.html');

// 6.6 request-quote.html
fs.writeFileSync('request-quote.html', `<meta http-equiv="refresh" content="0; url=contact.html"><script>window.location.href="contact.html";</script>`, 'utf8');

// 6.7 batch-lookup.html
const batchLookupContent = `
  <div style="max-width: 900px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
    <div style="text-align: center; margin-bottom: 40px;">
      <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); color: #17362B; margin: 0 0 12px 0;">Batch CoA &amp; GC-MS Verifier</h1>
      <p style="color: #5B7368; font-size: 1.1rem; max-width: 680px; margin: 0 auto;">Input your batch test code to inspect Gas Chromatography constituent percentages, physical parameters, and authenticity verification.</p>
    </div>

    <!-- Input Box -->
    <div style="background: #FFFFFF; border-radius: 10px; padding: 24px; border: 1px solid #E2EDE7; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); margin-bottom: 32px; display: flex; gap: 12px; flex-wrap: wrap;">
      <input type="text" id="batch-input" placeholder="e.g. IEO-LAV-2024-08 or IEO-SAN-2024-05" style="flex: 1; min-width: 260px; padding: 12px 18px; border-radius: 8px; border: 1px solid #8FB8A2; outline: none; font-size: 0.95rem;">
      <button id="batch-search-btn" class="btn-vibrant-primary" style="padding: 12px 28px; border: none; border-radius: 8px; font-weight: 700; font-size: 0.95rem; cursor: pointer;">
        Verify Batch &rarr;
      </button>
    </div>

    <!-- Sample Batch Pills -->
    <div style="display: flex; gap: 8px; justify-content: center; align-items: center; margin-bottom: 32px; flex-wrap: wrap; font-size: 0.85rem; color: #5B7368;">
      <span>Sample Codes:</span>
      <button class="sample-batch-btn" style="background: #E2EDE7; border: 1px solid #F5F6F2; color: #17362B; border-radius: 8px; padding: 4px 12px; font-weight: 600; cursor: pointer;">IEO-LAV-2024-08</button>
      <button class="sample-batch-btn" style="background: #E2EDE7; border: 1px solid #F5F6F2; color: #17362B; border-radius: 8px; padding: 4px 12px; font-weight: 600; cursor: pointer;">IEO-SAN-2024-05</button>
      <button class="sample-batch-btn" style="background: #E2EDE7; border: 1px solid #F5F6F2; color: #17362B; border-radius: 8px; padding: 4px 12px; font-weight: 600; cursor: pointer;">IEO-PEP-2024-09</button>
      <button class="sample-batch-btn" style="background: #E2EDE7; border: 1px solid #F5F6F2; color: #17362B; border-radius: 8px; padding: 4px 12px; font-weight: 600; cursor: pointer;">IEO-TEA-2024-07</button>
    </div>

    <!-- Results Display -->
    <div id="batch-results-display" style="display: none;"></div>
  </div>
`;

const batchLookupExtraScripts = `
  <script>
  document.addEventListener("DOMContentLoaded", function() {
    var input = document.getElementById("batch-input");
    var btn = document.getElementById("batch-search-btn");
    var display = document.getElementById("batch-results-display");

    function renderReport(code) {
      var trimmed = (code || "").trim();
      var db = window.BATCH_DATABASE || {};
      var report = db[trimmed.toUpperCase()];

      if (window.App && window.App.setButtonState) {
        window.App.setButtonState(btn, "loading", { loadingLabel: "Verifying..." });
      }

      setTimeout(function() {
        if (!trimmed || !report) {
          input.classList.add("ieo-field-invalid");
          if (window.App && window.App.setButtonState) window.App.setButtonState(btn, "idle");
          var msg = !trimmed
            ? 'Please enter a valid batch code (e.g. <strong>IEO-LAV-2024-08</strong>) to verify.'
            : 'Batch code <strong>&ldquo;' + trimmed + '&rdquo;</strong> not found in active verification database. Please contact your account manager for manual CoA retrieval.';
          display.innerHTML = '<div class="ieo-field-error" style="background: #FFF5F5; border: 1px solid #FED7D7; padding: 20px 24px; border-radius: 10px; color: #C53030; text-align: center;">' + msg + '</div>';
          display.style.display = "block";
          return;
        }

        input.classList.remove("ieo-field-invalid");
        if (window.App && window.App.setButtonState) {
          window.App.setButtonState(btn, "success", { successLabel: "Verified" });
        }

        var html = '<div class="ieo-result-enter" style="background: #FFFFFF; border-radius: 12px; border: 1.5px solid #C9C1B6; padding: 32px; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
        html += '  <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #E2EDE7; padding-bottom: 16px; margin-bottom: 20px; flex-wrap: wrap; gap: 12px;">';
        html += '    <div><h2 style="font-family: var(--font-lora); font-size: 1.5rem; color: #17362B; margin: 0;">' + report.productName + '</h2><div style="font-size: 0.85rem; color: #5B7368; font-style: italic;">' + report.botanicalName + '</div></div>';
        html += '    <div style="display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap;">';
        html += '      <button type="button" class="ieo-copy-btn" data-copy-text="' + report.batchCode + '" aria-label="Copy batch code"><span class="ieo-copy-icon-wrap"><svg class="ieo-icon-default" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><svg class="ieo-icon-success" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span><span class="ieo-copy-label">Copy Code</span></button>';
        html += '      <div style="background: #E2EDE7; color: #2A5A45; font-weight: 700; font-size: 0.85rem; padding: 6px 16px; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> GC-MS PASSED</div>';
        html += '    </div>';
        html += '  </div>';

        html += '  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 16px; margin-bottom: 24px; font-size: 0.9rem;">';
        html += '    <div><span style="color: #5B7368;">Batch Code:</span> <strong>' + report.batchCode + '</strong></div>';
        html += '    <div><span style="color: #5B7368;">Distillation Date:</span> <strong>' + report.distillationDate + '</strong></div>';
        html += '    <div><span style="color: #5B7368;">Expiry / Retest:</span> <strong>' + report.expiryDate + '</strong></div>';
        html += '    <div><span style="color: #5B7368;">Method:</span> <strong>' + report.extractionMethod + '</strong></div>';
        html += '  </div>';

        html += '  <h3 style="font-family: var(--font-lora); font-size: 1.2rem; color: #17362B; margin: 0 0 12px 0;">GC-MS Active Constituent Breakdown</h3>';
        html += '  <div style="overflow-x: auto; margin-bottom: 24px;"><table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">';
        html += '    <thead><tr style="background: #F5F6F2; border-bottom: 1px solid #C9C1B6;"><th style="padding: 10px;">Compound Name</th><th style="padding: 10px;">Measured %</th><th style="padding: 10px;">Standard Range</th></tr></thead><tbody>';
        report.compounds.forEach(function(c) {
          html += '    <tr style="border-bottom: 1px solid #E2EDE7;"><td style="padding: 10px; font-weight: 600;">' + c.name + '</td><td style="padding: 10px; color: #2A5A45; font-weight: 700;">' + c.percentage + '%</td><td style="padding: 10px; color: #5B7368;">' + c.expectedRange + '</td></tr>';
        });
        html += '  </tbody></table></div>';

        html += '  <div style="text-align: center; border-top: 1px solid #E2EDE7; padding-top: 20px;"><button onclick="window.print()" class="ieo-btn-secondary" style="padding: 10px 24px; background: #E2EDE7; color: #2A5A45; border: none; border-radius: 8px; font-weight: 700; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg> Print Certificate of Analysis</button></div>';
        html += '</div>';

        display.innerHTML = html;
        display.style.display = "block";
      }, 220);
    }

    input.addEventListener("input", function() { input.classList.remove("ieo-field-invalid"); });
    input.addEventListener("keydown", function(e) { if (e.key === "Enter") { e.preventDefault(); renderReport(input.value); } });

    btn.addEventListener("click", function() { renderReport(input.value); });
    document.querySelectorAll(".sample-batch-btn").forEach(function(sBtn) {
      sBtn.addEventListener("click", function() {
        input.value = sBtn.innerText;
        renderReport(sBtn.innerText);
      });
    });
  });
  </script>
`;

fs.writeFileSync('batch-lookup.html', renderLayout({
  title: 'Batch Lookup & Online GC-MS Certificate of Analysis Verifier',
  description: 'Enter your shipment batch code to inspect Gas Chromatography-Mass Spectrometry constituent breakdowns and physical parameters.',
  breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Batch Lookup</span>`,
  content: batchLookupContent,
  extraScripts: batchLookupExtraScripts
}), 'utf8');
console.log('✓ Created batch-lookup.html');

// 6.8 blog.html
fs.writeFileSync('blog.html', renderLayout({
  title: 'Botanical Science & B2B Formulation Library',
  description: 'Technical whitepapers, chemical analysis tutorials, IFRA formulation ratios, and extraction science.',
  breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Botanical Library</span>`,
  content: `
  <div style="max-width: 1100px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
    <div style="text-align: center; margin-bottom: 48px;">
      <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); color: #17362B; margin: 0 0 12px 0;">Botanical Science &amp; Formulation Library</h1>
      <p style="color: #5B7368; font-size: 1.1rem; max-width: 720px; margin: 0 auto;">Technical guides on Gas Chromatography, dermal dilution ratios, and primary distillation science.</p>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 28px;">
      ${BLOG_POSTS.map(post => `
      <article class="liquid-glass" style="border-radius: 10px; padding: 28px; background: rgba(255, 255, 255, 0.94); border: 1px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; font-size: 0.75rem;">
            <span style="background: #E2EDE7; color: #2A5A45; padding: 4px 10px; border-radius: 8px; font-weight: 700;">${post.category}</span>
            <span style="color: #5B7368;">${post.readTime}</span>
          </div>
          <h2 style="font-family: var(--font-lora); font-size: 1.35rem; color: #17362B; margin: 0 0 10px 0; line-height: 1.3;">${post.title}</h2>
          <p style="font-size: 0.9rem; color: #5B7368; line-height: 1.6; margin: 0 0 20px 0;">${post.excerpt}</p>
        </div>
        <div style="border-top: 1px solid #E2EDE7; padding-top: 16px; display: flex; justify-content: space-between; align-items: center;">
          <div style="font-size: 0.75rem; color: #496358;">By <strong>${post.author.name}</strong></div>
          <a href="blog-detail.html?slug=${post.slug}" style="color: #2A5A45; font-weight: 700; font-size: 0.85rem; text-decoration: none;">Read Guide &rarr;</a>
        </div>
      </article>`).join('')}
    </div>
  </div>`
}), 'utf8');
console.log('✓ Created blog.html');

// 6.9 blog-detail.html
fs.writeFileSync('blog-detail.html', renderLayout({
  title: 'Botanical Formulation & Quality Guide',
  description: 'Technical whitepapers and botanical science publications.',
  breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <a href="blog.html" style="color: #2A5A45; text-decoration: none;">Botanical Library</a> <span>/</span> <span id="article-crumb-title" style="color: #17362B; font-weight: 700;">Article</span>`,
  content: `
  <div style="max-width: 860px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
    <div id="blog-detail-container"></div>
  </div>

  <script>
  document.addEventListener("DOMContentLoaded", function() {
    var slug = new URLSearchParams(window.location.search).get("slug") || "essential-oil-dilution-guide";
    var post = (window.BLOG_POSTS || []).find(function(p) { return p.slug === slug; });
    var container = document.getElementById("blog-detail-container");

    if (!post) {
      container.innerHTML = "<h2>Article not found</h2><a href='blog.html'>Back to Library</a>";
      return;
    }

    document.title = post.title + " | India Essential Oils";
    document.getElementById("article-crumb-title").innerText = post.title;

    var html = "<div style='margin-bottom: 32px;'>";
    html += "  <div style='display: flex; gap: 8px; margin-bottom: 12px; font-size: 0.8rem;'><span style='background: #E2EDE7; color: #2A5A45; padding: 4px 10px; border-radius: 8px; font-weight: 700;'>" + post.category + "</span> <span style='color: #5B7368; padding: 4px 0;'>" + post.publishedDate + " &bull; " + post.readTime + "</span></div>";
    html += "  <h1 style='font-family: var(--font-lora); font-size: clamp(2rem, 3.5vw, 2.75rem); color: #17362B; margin: 0 0 16px 0;'>" + post.title + "</h1>";
    html += "  <div style='font-size: 0.95rem; color: #496358;'>Authored by <strong>" + post.author.name + "</strong> (" + post.author.role + ")</div>";
    html += "</div>";

    html += "<div class='liquid-glass' style='border-radius: 12px; padding: clamp(28px, 5vw, 48px); background: #FFFFFF; border: 1px solid #E2EDE7; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); font-size: 1.05rem; line-height: 1.85; color: #17362B;'>";
    html += post.contentHtml;
    html += "</div>";

    container.innerHTML = html;
  });
  </script>`
}), 'utf8');
console.log('✓ Created blog-detail.html');

// 6.10 privacy.html
fs.writeFileSync('privacy.html', renderLayout({
  title: 'Privacy Policy',
  description: 'Commercial privacy and data protection policies.',
  content: `
  <div style="max-width: 860px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
    <h1 style="font-family: var(--font-lora); font-size: 2.5rem; color: #17362B; margin: 0 0 16px 0;">Privacy Policy</h1>
    <p style="color: #5B7368; margin-bottom: 32px;">Last Updated: August 2026 &bull; India Essential Oils (Mother Herbs Pvt. Ltd.)</p>
    <div class="liquid-glass" style="border-radius: 12px; padding: 40px; background: #FFFFFF; border: 1px solid #E2EDE7; font-size: 1rem; line-height: 1.8; color: #17362B;">
      <h2>1. Introduction</h2>
      <p>India Essential Oils ("we", "us", "our"), a division of Mother Herbs Pvt. Ltd., respects the privacy of our wholesale corporate clients, formulators, and website visitors. This policy outlines how information is collected, utilized, and safeguarded.</p>
      <h2>2. Information Collection &amp; Use</h2>
      <p>We collect commercial quotation inquiries (client name, business email, company name, destination port) solely to generate proforma invoices, provide batch CoAs, and arrange export logistics. We do not sell or rent customer data to third-party marketing lists.</p>
    </div>
  </div>`
}), 'utf8');
console.log('✓ Created privacy.html');

// 6.11 terms.html
fs.writeFileSync('terms.html', renderLayout({
  title: 'Terms of Service & Commercial Sale',
  description: 'Commercial export terms, payment policies, and incoterms agreements.',
  content: `
  <div style="max-width: 860px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
    <h1 style="font-family: var(--font-lora); font-size: 2.5rem; color: #17362B; margin: 0 0 16px 0;">Terms of Service &amp; Commercial Sale</h1>
    <p style="color: #5B7368; margin-bottom: 32px;">Effective: August 2026 &bull; India Essential Oils (Mother Herbs Pvt. Ltd.)</p>
    <div class="liquid-glass" style="border-radius: 12px; padding: 40px; background: #FFFFFF; border: 1px solid #E2EDE7; font-size: 1rem; line-height: 1.8; color: #17362B;">
      <h2>1. Commercial Quotations &amp; Orders</h2>
      <p>All price quotations issued via proforma invoice are valid for 14 days from issuance unless otherwise specified in writing. Wholesale Minimum Order Quantities (MOQs) apply across all product divisions.</p>
      <h2>2. Quality &amp; Analytical Testing</h2>
      <p>Consignments are guaranteed to conform to the lot-specific Certificate of Analysis (CoA) issued by our analytical laboratory. Pre-shipment samples are representative of the commercial lot.</p>
    </div>
  </div>`
}), 'utf8');
console.log('✓ Created terms.html');

// 6.12 admin.html (Local Lead Vault & Telemetry Monitor)
fs.writeFileSync('admin.html', renderLayout({
  title: 'Administrative Lead Vault & Commercial Inquiries',
  description: 'Local administrative monitor reviewing stored quote inquiries and telemetry metrics.',
  content: `
  <div style="max-width: 1100px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; flex-wrap: wrap; gap: 16px;">
      <div>
        <h1 style="font-family: var(--font-lora); font-size: 2.2rem; color: #17362B; margin: 0 0 4px 0;">Administrative Lead Vault</h1>
        <p style="color: #5B7368; margin: 0;">Stored in browser local vault (Zero database dependency).</p>
      </div>
      <button onclick="exportVaultCsv()" style="padding: 10px 20px; background: #2A5A45; color: #FFF; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 8px;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>Export Leads to CSV</span>
      </button>
    </div>

    <div style="background: #FFFFFF; border-radius: 10px; border: 1px solid #E2EDE7; overflow: hidden; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
      <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
        <thead>
          <tr style="background: #F5F6F2; border-bottom: 1px solid #C9C1B6;">
            <th style="padding: 12px 16px;">Ref ID</th>
            <th style="padding: 12px 16px;">Client / Company</th>
            <th style="padding: 12px 16px;">Product / Qty</th>
            <th style="padding: 12px 16px;">Date</th>
            <th style="padding: 12px 16px;">Status</th>
          </tr>
        </thead>
        <tbody id="vault-table-body">
          <tr><td colspan="5" style="padding: 24px; text-align: center; color: #5B7368;">Loading local inquiry vault...</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <script>
  function renderVault() {
    var vault = window.EmailService ? window.EmailService.getLocalVault() : [];
    var tbody = document.getElementById("vault-table-body");

    if (vault.length === 0) {
      tbody.innerHTML = "<tr><td colspan='5' style='padding: 32px; text-align: center; color: #5B7368;'>No inquiries currently stored in local browser vault.</td></tr>";
      return;
    }

    var html = "";
    vault.forEach(function(item) {
      html += "<tr style='border-bottom: 1px solid #E2EDE7;'>";
      html += "  <td style='padding: 12px 16px; font-weight: 700; color: #2A5A45;'>" + item.id + "</td>";
      html += "  <td style='padding: 12px 16px;'><strong>" + (item.name || "") + "</strong><br><span style='color:#5B7368;font-size:0.8rem;'>" + (item.company || item.email || "") + "</span></td>";
      html += "  <td style='padding: 12px 16px;'>" + (item.productName || "General Inquiry") + " (" + (item.quantity || "Wholesale") + ")</td>";
      html += "  <td style='padding: 12px 16px; color: #5B7368; font-size: 0.8rem;'>" + new Date(item.createdAt).toLocaleString() + "</td>";
      html += "  <td style='padding: 12px 16px;'><span style='background: #E2EDE7; color: #2A5A45; padding: 2px 8px; border-radius: 8px; font-weight: 700; font-size: 0.75rem;'>" + item.status + "</span></td>";
      html += "</tr>";
    });
    tbody.innerHTML = html;
  }

  function exportVaultCsv() {
    var vault = window.EmailService ? window.EmailService.getLocalVault() : [];
    if (!vault.length) { alert('No inquiries in vault to export.'); return; }

    var csv = 'RefID,Name,Email,Company,Phone,Product,Quantity,CreatedAt\\n';
    vault.forEach(function(i) {
      csv += [i.id, i.name, i.email, i.company, i.phone, i.productName, i.quantity, i.createdAt].map(function(f) { return '\"' + (f || '') + '\"'; }).join(',') + '\\n';
    });

    var blob = new Blob([csv], { type: 'text/csv' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'India-Essential-Oils-Leads-' + new Date().toISOString().slice(0,10) + '.csv';
    a.click();
  }

  document.addEventListener("DOMContentLoaded", renderVault);
  </script>`
}), 'utf8');
console.log('✓ Created admin.html');

console.log('\n🎉 ALL 27 STATIC HTML PAGES GENERATED SUCCESSFULLY!');

