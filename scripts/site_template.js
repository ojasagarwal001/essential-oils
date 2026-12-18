/**
 * India Essential Oils — Master Static Site Generator
 * Generates all 28 standalone, zero-server HTML pages with exact content and layout fidelity.
 */

const fs = require('fs');
const path = require('path');

// Load compiled static data
const { PRODUCTS_CATALOG, CATEGORY_SLUGS, CATEGORY_NAMES } = require('../js/products-data.js');
const { COMPANY_INFO, CERTIFICATIONS } = require('../js/company-data.js');
const { BATCH_DATABASE } = require('../js/batch-data.js');
const { BLOG_POSTS } = require('../js/blog-data.js');
const { DESTINATIONS_DATA, ORIGIN_HUB } = require('../js/world-map-data.js');

// Helper to escape HTML attributes
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ── Shared Layout Shell ──────────────────────────────────────────────────────
function renderLayout(options) {
  const { title, description, activeNav, content, breadcrumbs, extraHead, extraScripts } = options;
  const isHome = activeNav === 'home' || title.includes('Indian Essential Oil Manufacturer');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} | ${escapeHtml(COMPANY_INFO.name)}</title>
  <meta name="description" content="${escapeHtml(description || COMPANY_INFO.about.slice(0, 160))}">
  <meta name="keywords" content="essential oil manufacturer India, bulk essential oils supplier, wholesale botanical oils exporter, steam distilled oils, GC-MS certified pure oils">
  
  <!-- Open Graph / Meta -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)} | ${escapeHtml(COMPANY_INFO.name)}">
  <meta property="og:description" content="${escapeHtml(description || COMPANY_INFO.about.slice(0, 160))}">
  <meta property="og:image" content="essential_oil_bottle.jpg">
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="icon.png">
  <link rel="apple-touch-icon" href="apple-icon.png">
  
  <!-- Compiled Stylesheet (Tailwind v4 + Frosted Liquid Glass) -->
  <link rel="stylesheet" href="css/styles.css">
  <script>try{if(sessionStorage.getItem('ieo_skip_page_enter')==='1'){document.documentElement.classList.add('ieo-skip-page-enter');}}catch(e){}</script>
  ${extraHead || ''}
</head>
<body style="background-color: #F5F6F2; color: #17362B; margin: 0; padding: 0; min-height: 100vh; display: flex; flex-direction: column; width: 100%; box-sizing: border-box;">

  <!-- Hidden element needed by Google Translate engine -->
  <div id="google_translate_element" aria-hidden="true" style="position: fixed; top: -9999px; left: -9999px; width: 1px; height: 1px; opacity: 0; pointer-events: none; overflow: hidden;"></div>

  <!-- Global Desktop & Mobile Navigation Bar -->
  <header id="site-header" class="site-header header-solid">
    <div style="width: 100%; padding: 0 clamp(16px, 4vw, 48px); min-height: 68px; display: flex; align-items: center; justify-content: space-between; box-sizing: border-box;">
      
      <!-- Brand Logo & Title -->
      <div style="margin-inline-start: max(0px, calc(clamp(16px, calc(10vw - 44px), 108px) - clamp(16px, 4vw, 48px))); flex-shrink: 0; min-width: 0; max-width: calc(100vw - 80px);">
        <a href="index.html" style="display: inline-flex; align-items: center; gap: clamp(6px, 1.5vw, 10px); font-size: clamp(1.02rem, 3.6vw, 1.35rem); font-weight: 700; font-family: var(--font-lora); text-decoration: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          <img src="images/logo.png" alt="India Essential Oils Logo" style="width: clamp(28px, 5vw, 36px); height: clamp(28px, 5vw, 36px); border-radius: 50%; object-fit: cover; background: #FFFFFF; border: 1.5px solid rgba(42, 90, 69, 0.25);" onerror="this.src='icon.png'">
          <span class="brand-logo-text">${escapeHtml(COMPANY_INFO.name)}</span>
        </a>
      </div>

      <!-- Desktop Navigation Links (pushed all the way to the side) -->
      <div class="desktop-nav" style="display: flex; align-items: center; gap: 10px; margin-inline-start: auto; margin-inline-end: 0;">
        <nav class="nav-pill" style="display: flex; align-items: center; gap: 2px; border-radius: 8px; padding: 6px 8px; transition: all 0.4s ease;">
          
          <a href="index.html" class="nav-link" style="text-decoration: none; font-weight: 600; font-size: 0.875rem; padding: 6px 14px; border-radius: 8px; transition: background 0.2s;">Home</a>

          <!-- Catalog Dropdown -->
          <div class="nav-dropdown-wrapper" data-dropdown="catalog">
            <a href="products.html" class="nav-link nav-dropdown-trigger" style="display: inline-flex; align-items: center; gap: 4px; text-decoration: none; font-weight: 600; font-size: 0.875rem; padding: 6px 14px; border-radius: 8px;">
              <span>Catalog</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-chevron"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            
            <div class="nav-hover-buffer"></div>

            <!-- Mega Dropdown Panel (660px Luxury Frosted Liquid Glass) -->
            <div class="nav-dropdown-menu catalog-dropdown-menu liquid-glass-elevated" style="position: absolute; top: calc(100% + 20px); left: -180px; width: 660px; max-width: min(660px, calc(100vw - 32px)); border-radius: 12px; padding: 20px; z-index: var(--z-dropdown, 10005);">
              
              <!-- Top Highlight Card: All Categories & Complete Catalog -->
              <a href="products.html" class="nav-dropdown-top-banner" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-radius: 10px; text-decoration: none; margin-bottom: 14px; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s;" onmouseenter="this.style.transform='translateY(-1px)'" onmouseleave="this.style.transform='translateY(0)'">
                <div style="display: flex; align-items: center; gap: 14px;">
                  <div style="width: 40px; height: 40px; border-radius: 8px; background-color: #2A5A45; color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); flex-shrink: 0;">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>
                  </div>
                  <div>
                    <div class="nav-dropdown-item-title" style="font-size: 0.95rem; font-weight: 700; line-height: 1.3;">
                      All Categories &amp; Complete Catalog
                    </div>
                    <div class="nav-dropdown-item-sub" style="font-size: 0.76rem; line-height: 1.4; margin-top: 2px;">
                      Browse 278+ verified botanical extracts &amp; GC-MS reports
                    </div>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 5px; color: #2A5A45; font-weight: 700; font-size: 0.84rem;">
                  <span>Explore</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
              </a>

              <!-- 2-Column Categories Grid (10 Categories) -->
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px 12px;">
                
                <!-- 1. CO2 Oils (Extracts) -->
                <a href="products.html?category=co2-oils" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">CO2 Oils (Extracts)</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Supercritical fluid extraction</span>
                  </div>
                </a>

                <!-- 2. Essential Oils -->
                <a href="products.html?category=essential-oils" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="m16.24 7.76 2.83-2.83"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Essential Oils</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">100% steam distilled &amp; GC-MS certified</span>
                  </div>
                </a>

                <!-- 3. Spice Oils -->
                <a href="products.html?category=spice-oils" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Spice Oils</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Pure Indian spice distillates</span>
                  </div>
                </a>

                <!-- 4. Carrier & Base Oils -->
                <a href="products.html?category=carrier-oils" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Carrier &amp; Base Oils</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Cold-pressed cosmetic &amp; expeller grade</span>
                  </div>
                </a>

                <!-- 5. Floral Absolutes -->
                <a href="products.html?category=floral-absolutes" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5"/><path d="M12 7.5V9"/><path d="M12 15v1.5"/><path d="M16.5 12H15"/><path d="M9 12H7.5"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Floral Absolutes</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Luxury perfumery absolutes</span>
                  </div>
                </a>

                <!-- 6. Floral Waters -->
                <a href="products.html?category=floral-waters" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Floral Waters</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Therapeutic aromatic hydrosols</span>
                  </div>
                </a>

                <!-- 7. Oleoresins -->
                <a href="products.html?category=oleoresins" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Oleoresins</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Standardized food &amp; pharma extracts</span>
                  </div>
                </a>

                <!-- 8. Organic Oils -->
                <a href="products.html?category=organic-oils" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Organic Oils</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">NPOP &amp; USDA certified organic</span>
                  </div>
                </a>

                <!-- 9. Ayurvedic Oils -->
                <a href="products.html?category=ayurvedic-oils" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Ayurvedic Oils</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Classical tailams &amp; herbal infusions</span>
                  </div>
                </a>

                <!-- 10. Quality & GC-MS Testing -->
                <a href="quality.html" class="nav-dropdown-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);">
                  <div class="nav-dropdown-item-icon-box" style="width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; gap: 6px; line-height: 1.3;">
                      <span class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Quality &amp; GC-MS Testing</span>
                    </div>
                    <span class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35; margin-top: 2px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">In-house analytical assay standards</span>
                  </div>
                </a>

              </div>
            </div>
          </div>

          <!-- About Dropdown -->
          <div class="nav-dropdown-wrapper" data-dropdown="about">
            <button type="button" data-nav-group="about.html" class="nav-link nav-dropdown-trigger" aria-haspopup="true" aria-expanded="false" style="display: inline-flex; align-items: center; gap: 4px; text-decoration: none; font-weight: 600; font-size: 0.875rem; padding: 6px 14px; border-radius: 8px; background: transparent; border: none; cursor: pointer;">
              <span>About</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-chevron"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            
            <div class="nav-hover-buffer"></div>

            <div class="nav-dropdown-menu dropdown-center liquid-glass-elevated" style="position: absolute; top: calc(100% + 20px); left: 50%; transform: translateX(-50%); width: 370px; max-width: min(370px, calc(100vw - 32px)); border-radius: 12px; padding: 16px; z-index: var(--z-dropdown, 10005);">
              
              <!-- Header Ribbon -->
              <div style="display: flex; align-items: center; justify-content: space-between; padding: 4px 8px 12px; border-bottom: 1px solid rgba(42, 90, 69, 0.12); margin-bottom: 8px;">
                <div style="display: flex; align-items: center; gap: 6px;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                  <span style="font-size: 0.72rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em;">About India Essential Oils</span>
                </div>
                <a href="about.html" style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-decoration: none; display: flex; align-items: center; gap: 2px;">
                  Overview <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
              </div>

              <!-- Navigation Items -->
              <div style="display: flex; flex-direction: column; gap: 3px;">
                <a href="about-profile.html" class="nav-dropdown-item" style="display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border-radius: 8px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s ease;">
                  <div class="nav-dropdown-item-icon-box" style="width: 32px; height: 32px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; line-height: 1.25; margin-bottom: 2px;">Profile</div>
                    <div class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35;">Division of Mother Herbs, herbal supply chain mastery &amp; R&amp;D</div>
                  </div>
                </a>

                <a href="about-trust-we-built.html" class="nav-dropdown-item" style="display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border-radius: 8px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s ease;">
                  <div class="nav-dropdown-item-icon-box" style="width: 32px; height: 32px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; line-height: 1.25; margin-bottom: 2px;">The Trust We've Built</div>
                    <div class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35;">95% buyer retention, 90% repeat orders &amp; ISO/GMP certified</div>
                  </div>
                </a>

                <a href="about-why-us.html" class="nav-dropdown-item" style="display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border-radius: 8px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s ease;">
                  <div class="nav-dropdown-item-icon-box" style="width: 32px; height: 32px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; line-height: 1.25; margin-bottom: 2px;">Why Us</div>
                    <div class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35;">Dynamic R&amp;D, terroir sourcing &amp; dual GC-MS batch verification</div>
                  </div>
                </a>

                <a href="about-industries-we-serve.html" class="nav-dropdown-item" style="display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border-radius: 8px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s ease;">
                  <div class="nav-dropdown-item-icon-box" style="width: 32px; height: 32px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div class="nav-dropdown-item-title" style="font-size: 0.86rem; font-weight: 700; line-height: 1.25; margin-bottom: 2px;">Industries We Serve</div>
                    <div class="nav-dropdown-item-sub" style="font-size: 0.74rem; line-height: 1.35;">Cosmetics, Food &amp; Flavor, Pharma, Fragrance &amp; Wellness</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <!-- Infrastructure -->
          <a href="infrastructure.html" class="nav-link" style="text-decoration: none; font-weight: 600; font-size: 0.875rem; padding: 6px 14px; border-radius: 8px;">Infrastructure</a>

          <!-- Packaging Dropdown -->
          <div class="nav-dropdown-wrapper" data-dropdown="packaging">
            <button type="button" data-nav-group="packaging.html" class="nav-link nav-dropdown-trigger" aria-haspopup="true" aria-expanded="false" style="display: inline-flex; align-items: center; gap: 4px; text-decoration: none; font-weight: 600; font-size: 0.875rem; padding: 6px 14px; border-radius: 8px; background: transparent; border: none; cursor: pointer;">
              <span>Packaging</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-chevron"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            
            <div class="nav-hover-buffer"></div>

            <div class="nav-dropdown-menu dropdown-center liquid-glass-elevated" style="position: absolute; top: calc(100% + 20px); left: 50%; transform: translateX(-50%); width: 360px; max-width: min(360px, calc(100vw - 32px)); border-radius: 12px; padding: 16px; z-index: var(--z-dropdown, 10005);">
              
              <!-- Header Ribbon -->
              <div style="display: flex; align-items: center; justify-content: space-between; padding: 4px 8px 12px; border-bottom: 1px solid rgba(42, 90, 69, 0.12); margin-bottom: 8px;">
                <div style="display: flex; align-items: center; gap: 6px;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
                  <span style="font-size: 0.72rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em;">Packaging &amp; Logistics</span>
                </div>
                <a href="packaging.html" style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-decoration: none; display: flex; align-items: center; gap: 2px;">
                  All Packaging <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
              </div>

              <!-- Navigation Items -->
              <div style="display: flex; flex-direction: column; gap: 4px;">
                <a href="packaging-policy.html" class="nav-dropdown-item" style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 12px; border-radius: 8px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s ease;">
                  <div class="nav-dropdown-item-icon-box" style="width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div class="nav-dropdown-item-title" style="font-size: 0.88rem; font-weight: 700; line-height: 1.25; margin-bottom: 2px;">Packaging Policy</div>
                    <div class="nav-dropdown-item-sub" style="font-size: 0.75rem; line-height: 1.35;">Certified export sizes, aluminum canisters, drums &amp; cleanroom bottling</div>
                  </div>
                </a>

                <a href="packaging-shipment-policy.html" class="nav-dropdown-item" style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 12px; border-radius: 8px; text-decoration: none; border: 1px solid transparent; transition: all 0.18s ease;">
                  <div class="nav-dropdown-item-icon-box" style="width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18.5" r="2.5"/><circle cx="7" cy="18.5" r="2.5"/></svg>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <div class="nav-dropdown-item-title" style="font-size: 0.88rem; font-weight: 700; line-height: 1.25; margin-bottom: 2px;">Shipment Policy</div>
                    <div class="nav-dropdown-item-sub" style="font-size: 0.75rem; line-height: 1.35;">48-hour order dispatch, hazmat air express &amp; ocean freight</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <!-- Certifications -->
          <a href="certifications.html" class="nav-link" style="text-decoration: none; font-weight: 600; font-size: 0.875rem; padding: 6px 14px; border-radius: 8px;">Certifications</a>

          <!-- Quality -->
          <a href="quality.html" class="nav-link" style="text-decoration: none; font-weight: 600; font-size: 0.875rem; padding: 6px 14px; border-radius: 8px;">Quality</a>

          <!-- FAQs -->
          <a href="faqs.html" class="nav-link" style="text-decoration: none; font-weight: 600; font-size: 0.875rem; padding: 6px 14px; border-radius: 8px;">FAQs</a>
          
          <!-- Contact Us CTA Button Inside Pill -->
          <a href="contact.html" class="ieo-btn-primary" style="background: linear-gradient(#2A5A45, #2A5A45); color: white; padding: 8px 22px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 0.875rem; margin-inline-start: 6px; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;">
            <span>Contact Us</span>
          </a>
        </nav>
      </div>

      <!-- Mobile Hamburger Button -->
      <button id="mobile-menu-toggle" class="mobile-nav-toggle" aria-label="Open mobile navigation" aria-expanded="false" style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; background: rgba(42, 90, 69, 0.1); border: 1px solid rgba(42, 90, 69, 0.25); border-radius: 8px; cursor: pointer; color: #17362B;">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>

    </div>
  </header>

  <!-- Mobile Drawer Backdrop & Menu (Unified Section 12 Transition) -->
  <div id="mobile-drawer-backdrop"></div>
  <div id="mobile-nav-drawer" style="position: fixed; top: 0; right: 0; width: 320px; max-width: 85vw; height: 100vh; background: #FFFFFF; z-index: 10002; display: flex; flex-direction: column; overflow-y: auto; padding: 24px; box-sizing: border-box;">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px;">
      <div style="font-weight: 700; font-family: var(--font-lora); font-size: 1.15rem; color: #17362B;">Menu</div>
      <button id="mobile-drawer-close" style="background: transparent; border: none; font-size: 1.5rem; cursor: pointer; color: #5B7368;">&times;</button>
    </div>
    
    <div style="display: flex; flex-direction: column; gap: 14px; font-size: 0.95rem; font-weight: 600;">
      <a href="index.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">Home</a>
      <a href="products.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">Products</a>
      <a href="about.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">About Us</a>
      <a href="packaging.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">Packaging Suites</a>
      <a href="infrastructure.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">Infrastructure</a>
      <a href="quality.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">Quality &amp; Lab</a>
      <a href="certifications.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">Certifications</a>
      <a href="faqs.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">FAQs</a>
      <a href="contact.html" style="color: #17362B; text-decoration: none; padding: 8px 0; border-bottom: 1px solid #E2EDE7;">Contact Desk</a>
    </div>

    <div style="margin-top: 32px; display: flex; flex-direction: column; gap: 10px;">
      <a href="contact.html" class="btn-vibrant-primary" style="padding: 12px; border-radius: 8px; text-align: center; text-decoration: none; font-weight: 700;">Request Wholesale Quote</a>
      <a href="https://api.whatsapp.com/send?phone=919999709249&text=Hello%20India%20Essential%20Oils" target="_blank" style="padding: 12px; border-radius: 8px; text-align: center; text-decoration: none; font-weight: 700; background: #25D366; color: #FFF;">Chat on WhatsApp</a>
    </div>
  </div>

  <!-- Main Content Container -->
  <main style="flex: 1 0 auto; width: 100%; box-sizing: border-box; padding-top: ${isHome ? '0' : '68px'};">
    ${breadcrumbs ? `
    <div style="max-width: 1280px; margin: 0 auto; padding: 20px clamp(16px, 4vw, 48px) 0;">
      <nav style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: #5B7368;">
        ${breadcrumbs}
      </nav>
    </div>` : ''}
    ${content}
  </main>

  <!-- Global Footer -->
  <footer style="width: 100%; max-width: 100%; margin: 48px 0 0; border-radius: 0; overflow: hidden; background-color: #17362B; color: #FFFFFF; flex-shrink: 0; box-sizing: border-box;">
    <div style="max-width: 1280px; margin: 0 auto; padding: 64px 36px 48px;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 40px; margin-bottom: 48px;">
        
        <!-- Brand Column -->
        <div>
          <a href="index.html" style="text-decoration: none; display: inline-flex; align-items: center; gap: 12px; margin-bottom: 16px;">
            <img src="images/logo.png" alt="Logo" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover; background: #FFFFFF; border: 1.5px solid rgba(42, 90, 69, 0.4);" onerror="this.src='icon.png'">
            <span style="font-size: 1.35rem; font-weight: 700; font-family: var(--font-lora); color: #2A5A45;">${escapeHtml(COMPANY_INFO.name)}</span>
          </a>
          <p style="font-size: 0.875rem; color: rgba(255,255,255,0.7); line-height: 1.75; margin-bottom: 20px;">
            A Division of Mother Herbs Pvt. Ltd. Premier ISO 9001:2015 &amp; GMP certified steam distillation distillery and bulk wholesale exporter of pure botanical oils.
          </p>
          <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem;">
            <a href="mailto:${escapeHtml(COMPANY_INFO.contact.salesEmail)}" style="color: #2A5A45; text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg><span>${escapeHtml(COMPANY_INFO.contact.salesEmail)}</span></a>
            <a href="tel:${escapeHtml(COMPANY_INFO.contact.phone)}" style="color: rgba(255,255,255,0.75); text-decoration: none; display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>${escapeHtml(COMPANY_INFO.contact.phone)}</span></a>
            <span style="color: rgba(255,255,255,0.6); display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg><span>${escapeHtml(COMPANY_INFO.contact.address)}</span></span>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: #2A5A45; margin-bottom: 16px; font-family: var(--font-lora);">Quick Links</div>
          <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.875rem;">
            <a href="index.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Home</a>
            <a href="products.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Catalog (278 SKUs)</a>
            <a href="about.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">About Mother Herbs</a>
            <a href="infrastructure.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Infrastructure &amp; Plant</a>
            <a href="packaging.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Packaging &amp; OEM</a>
            <a href="certifications.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Certifications</a>
            <a href="quality.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Quality &amp; GC-MS</a>
            <a href="faqs.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">FAQs</a>
            <a href="contact.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Contact Sales Desk</a>
          </div>
        </div>

        <!-- Catalog Divisions -->
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: #2A5A45; margin-bottom: 16px; font-family: var(--font-lora);">Product Divisions</div>
          <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.875rem;">
            <a href="products.html?category=co2-oils" style="color: rgba(255,255,255,0.75); text-decoration: none;">CO2 Oils (Extracts)</a>
            <a href="products.html?category=essential-oils" style="color: rgba(255,255,255,0.75); text-decoration: none;">Essential Oils</a>
            <a href="products.html?category=spice-oils" style="color: rgba(255,255,255,0.75); text-decoration: none;">Spice Oils</a>
            <a href="products.html?category=carrier-oils" style="color: rgba(255,255,255,0.75); text-decoration: none;">Carrier &amp; Base Oils</a>
            <a href="products.html?category=floral-absolutes" style="color: rgba(255,255,255,0.75); text-decoration: none;">Floral Absolutes</a>
            <a href="products.html?category=floral-waters" style="color: rgba(255,255,255,0.75); text-decoration: none;">Floral Waters (Hydrosols)</a>
            <a href="products.html?category=oleoresins" style="color: rgba(255,255,255,0.75); text-decoration: none;">Oleoresins</a>
            <a href="products.html?category=organic-oils" style="color: rgba(255,255,255,0.75); text-decoration: none;">Organic Oils</a>
            <a href="products.html?category=ayurvedic-oils" style="color: rgba(255,255,255,0.75); text-decoration: none;">Ayurvedic Oils</a>
          </div>
        </div>

        <!-- Corporate & Policies -->
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: #2A5A45; margin-bottom: 16px; font-family: var(--font-lora);">Policies &amp; Legal</div>
          <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.875rem;">
            <a href="about-profile.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Company Profile</a>
            <a href="packaging-policy.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Packaging Policy</a>
            <a href="packaging-shipment-policy.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Shipment &amp; Logistics Policy</a>
            <a href="privacy.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Privacy Policy</a>
            <a href="terms.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Terms of Service &amp; Sale</a>
            <a href="admin.html" style="color: rgba(255,255,255,0.75); text-decoration: none;">Admin Lead Vault</a>
            <div style="margin-top: 14px;">
              <a href="catalog/India-Essential-Oils-Botanical-Catalog-September-2026.pdf" download style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; background: rgba(42, 90, 69, 0.25); border: 1px solid rgba(42, 90, 69, 0.5); border-radius: 8px; color: #F5F6F2; text-decoration: none; font-size: 0.75rem; font-weight: 700;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span>Download 2026 Catalog (PDF)</span>
              </a>
            </div>
          </div>
        </div>

      </div>

      <div style="border-top: 1px solid rgba(255,255,255,0.12); padding-top: 24px; text-align: center; font-size: 0.8rem; color: rgba(255,255,255,0.5);">
        &copy; 2026 India Essential Oils. All rights reserved. A Division of Mother Herbs Pvt. Ltd. GMP &amp; ISO 9001:2015 Certified.
      </div>
    </div>
  </footer>

  <!-- Reusable Direct Commercial Contact Modal Overlay (Unified Section 12 Transition) -->
  <div id="quote-modal-overlay" aria-hidden="true" style="position: fixed; inset: 0; background: rgba(23, 54, 43, 0.7); z-index: 10000; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box;">
    <div style="background: #FFFFFF; border-radius: 12px; width: 100%; max-width: 540px; max-height: 90vh; overflow-y: auto; padding: clamp(24px, 4vw, 36px); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); border: 1px solid #C9C1B6; position: relative; box-sizing: border-box;">
      
      <button class="quote-modal-close" style="position: absolute; top: 20px; right: 20px; background: transparent; border: none; font-size: 1.5rem; cursor: pointer; color: #5B7368;">&times;</button>

      <div style="margin-bottom: 24px;">
        <span style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em; display: block; margin-bottom: 4px;">
          Direct Commercial RFQ
        </span>
        <h2 id="modal-product-title" style="font-family: var(--font-lora); font-size: 1.5rem; color: #17362B; margin: 0 0 8px 0;">
          Request Wholesale Pricing &amp; CoA
        </h2>
        <p style="font-size: 0.9rem; color: #496358; margin: 0; line-height: 1.6;">
          Connect directly with our New Delhi commercial sales desk for bulk proforma pricing, MOQ details, and batch Certificates of Analysis (CoA).
        </p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; margin-bottom: 24px;">
        <!-- WhatsApp Direct -->
        <a id="modal-quote-whatsapp" href="https://wa.me/919999709249" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-radius: 10px; background-color: rgba(37, 211, 102, 0.1); border: 1.5px solid rgba(37, 211, 102, 0.35); color: #2A5A45; text-decoration: none; font-weight: 700; transition: transform 0.2s;" onmouseenter="this.style.transform='translateX(3px)'" onmouseleave="this.style.transform='translateX(0)'">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: #25D366; color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </div>
            <div>
              <div style="font-size: 0.95rem; color: #17362B;">WhatsApp Sales Desk</div>
              <div style="font-size: 0.8rem; color: #2A5A45;">+91 9999709249 (Instant Business Hours)</div>
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>

        <!-- Email Direct -->
        <a id="modal-quote-email" href="mailto:rahul@motherherbs.com" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-radius: 10px; background-color: rgba(42, 90, 69, 0.08); border: 1.5px solid rgba(42, 90, 69, 0.28); color: #2A5A45; text-decoration: none; font-weight: 700; transition: transform 0.2s;" onmouseenter="this.style.transform='translateX(3px)'" onmouseleave="this.style.transform='translateX(0)'">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: #2A5A45; color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </div>
            <div>
              <div style="font-size: 0.95rem; color: #17362B;">Official Commercial Email</div>
              <div style="font-size: 0.8rem; color: #2A5A45;">rahul@motherherbs.com</div>
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>

        <!-- Phone Direct -->
        <a href="tel:+918043807715" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid #C9C1B6; color: #17362B; text-decoration: none; font-weight: 700;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: #496358; color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div>
              <div style="font-size: 0.95rem; color: #17362B;">Office Switchboard</div>
              <div style="font-size: 0.8rem; color: #5B7368;">+91 8043807715 (9:00 AM &ndash; 6:00 PM IST)</div>
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 16px; border-top: 1px solid #E2EDE7;">
        <a id="modal-quote-contact-link" href="contact.html" style="font-size: 0.85rem; font-weight: 700; color: #2A5A45; text-decoration: none;">
          View Full Corporate Contact Info &rarr;
        </a>
        <button class="quote-modal-close" style="padding: 8px 18px; border-radius: 8px; background: #E2EDE7; border: none; color: #2A5A45; font-weight: 700; font-size: 0.82rem; cursor: pointer;">
          Close
        </button>
      </div>

    </div>
  </div>

  <!-- Client-Side JavaScript Subsystems -->
  <script src="js/products-data.js"></script>
  <script src="js/company-data.js"></script>
  <script src="js/batch-data.js"></script>
  <script src="js/blog-data.js"></script>
  <script src="js/world-map-data.js"></script>
  <script src="js/chatbot-faq-data.js"></script>
  <script src="js/chatbot-matcher.js"></script>
  <script src="js/search.js"></script>
  <script src="js/email-service.js"></script>
  <script src="js/chatbot.js"></script>
  <script src="js/app.js"></script>
  <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
  ${extraScripts || ''}
</body>
</html>`;
}

module.exports = { renderLayout, escapeHtml };

