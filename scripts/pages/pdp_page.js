/**
 * scripts/pages/pdp_page.js
 * 1:1 recreation of ee197ed~1:src/components/client/ProductDetailView.tsx,
 * ProductPurchasePanel.tsx, ProductImageGallery.tsx, ProductMobileStickyBar.tsx,
 * and ProductQuoteModal.tsx.
 * Dynamic client-side hydration supporting all 278 SKUs from PRODUCTS_CATALOG.
 */

const { renderLayout, escapeHtml } = require('../site_template.js');
const { PRODUCTS_CATALOG } = require('../../js/products-data.js');

function decodeEntities(str) {
  if (!str) return "";
  let s = str;
  s = s.replace(/&amp;#/g, "&#");
  return s
    .replace(/&#176;/g, "°")
    .replace(/&#146;/g, "'")
    .replace(/&#147;/g, '"')
    .replace(/&#148;/g, '"')
    .replace(/&#150;/g, "–")
    .replace(/&#151;/g, "—")
    .replace(/&#189;/g, "½")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ");
}

function extractLegacyData(product) {
  if (!product) return null;
  const overview = decodeEntities(product.overview || "");
  const history = decodeEntities(product.history || "");
  const combined = overview + " " + history;

  // 1. Key Points (Bio Data)
  const botanicalName = product.botanicalName || null;
  const commonName = product.name;

  let extractionMethod = null;
  const mMatch = overview.match(/(?:extracted by|distilled by|obtained by|process(?:ed)? by)\s+([^,\.;]+?)(?:description|from|CAS|Key|\.|,)/i);
  if (mMatch) {
    extractionMethod = mMatch[1].trim();
  } else if (product.shortSpec) {
    extractionMethod = product.shortSpec.split("·")[0].trim();
  }

  let plantPart = null;
  const partMatch = overview.match(/from\s+([a-zA-Z\s&,]+?)(?:\.|$|CAS|Key|Specific|Refractive|Supplied|Major)/i);
  if (partMatch) {
    const rawPart = partMatch[1].trim();
    if (rawPart.length < 45 && !rawPart.toLowerCase().includes("derived") && !rawPart.toLowerCase().includes("shrub")) {
      plantPart = rawPart;
    }
  }

  let colorOdor = null;
  if (history.toLowerCase().includes("color & odor:")) {
    const afterColor = history.split(/Color\s*&\s*Odor\s*[:#]?\s*/i)[1];
    if (afterColor) {
      colorOdor = afterColor.split(/Description\s*:\s*/i)[0].split(/Known properties\s*:\s*/i)[0].split(/Blends Offered\s*:\s*/i)[0].trim();
    }
  }
  if (!colorOdor && product.shortSpec && product.shortSpec.includes("·")) {
    colorOdor = product.shortSpec.split("·").slice(1).join("·").trim();
  }
  if (colorOdor) {
    colorOdor = colorOdor.replace(/[\.\s]+$/, "").trim();
    if (colorOdor.length > 0) colorOdor = colorOdor.charAt(0).toUpperCase() + colorOdor.slice(1);
  }

  let solubility = null;
  const solMatch = combined.match(/Solubility\s*[:#]?\s*([^.]+?)(?=\s*(?:Flavor|Odor|Extraction|CAS|EINEC|Major|Key|\.|$))/i);
  if (solMatch && solMatch[1].trim().length > 2) {
    solubility = solMatch[1].trim();
  }

  let flavor = null;
  const flvMatch = combined.match(/Flavor\s*[:#]?\s*([^.]+?)(?=\s*(?:Solubility|Extraction|CAS|EINEC|Major|Key|\.|$))/i);
  if (flvMatch && flvMatch[1].trim().length > 2) {
    flavor = flvMatch[1].trim();
  }

  const casMatch = combined.match(/CAS\s*(?:#|No|Number)?\s*[:#]?\s*([0-9\-]+)/i);
  const casNo = casMatch ? casMatch[1].trim() : null;

  const einecsMatch = combined.match(/EINECS?\s*(?:#|No|Number)?\s*[:#]?\s*([0-9\-]+)/i);
  const einecsNo = einecsMatch ? einecsMatch[1].trim() : null;

  const femaMatch = combined.match(/F\.?E\.?M\.?A\.?\s*(?:#|No|Number)?\s*[:#]?\s*([0-9]+)/i);
  const femaNo = femaMatch ? femaMatch[1].trim() : null;

  // 2. Complete Description (untruncated across multiple sentences)
  let description = null;
  if (product.description && product.description.trim().length >= 35) {
    description = product.description.trim();
  } else if (history.includes("Description")) {
    const m = history.match(/Description\s*:\s*([^]+?)(?=(?:\.|\s)\s*(?:Known properties|Packaged in|Key constituents|Blends Offered|Shelf Life|$))/i);
    if (m && m[1].trim().length >= 35) {
      description = m[1].trim();
    }
  } else if (overview.toLowerCase().includes("description")) {
    const m = overview.match(/description\s*:\s*([^]+?)(?=(?:,\s*from|\.\s*Key constituents|\.\s*CAS|\.\s*Specific|\.\s*Supplied|$))/i);
    if (m && m[1].trim().length >= 35) {
      description = m[1].trim();
    }
  }

  if (description) {
    description = description.replace(/\.{2,}/g, ".").replace(/[\.\s]+$/, "").trim() + ".";
    description = description.charAt(0).toUpperCase() + description.slice(1);
  }

  // 3. Constituents & Specifications
  let constituents = null;
  const majorMatch = combined.match(/Major\s+Constituents\s*[:#]?\s*(.+?)(?=\s*(?:Specification|Specific\s+Gravity|Refractive\s+Index|CAS|EINEC|FEMA|Blends|Shelf|Supplied|\.\s+[A-Z]|$))/i);
  if (majorMatch && majorMatch[1].trim().length >= 3) {
    constituents = majorMatch[1].trim().replace(/[\.\s]+$/, "");
  } else {
    const cMatch = overview.match(/Key\s+constituents\s+include\s*[:#]?\s*(.+?)(?=\s*(?:Specific\s+Gravity|Refractive\s+Index|CAS\s*(?:No|Number)?|F\.?E\.?M\.?A\.?|\.\s+[A-Z]|$))/i);
    if (cMatch) {
      constituents = cMatch[1].replace(/Specific Gravity.*$/i, "").trim().replace(/[\.\s]+$/, "");
      if (constituents.length < 3) constituents = null;
    }
  }

  let specification = null;
  const specMatch = combined.match(/(?:^|\.\s*|\b)Specification\s*:\s*(.+?)(?=\s*(?:Blends\s*Offered|Shelf\s*Life|Supplied|CAS|Key|Major|\.\s+[A-Z]|$))/i);
  if (specMatch && specMatch[1].trim().length >= 3) {
    specification = specMatch[1].trim().replace(/[\.\s]+$/, "");
  }

  let specificGravity = null;
  const sgMatch = overview.match(/Specific\s+Gravity\s*[:#]?\s*([0-9]+(?:\.[0-9]+)?\s*[-–—to]+\s*[0-9]+(?:\.[0-9]+)?(?:\s*@\s*[0-9]+(?:\.[0-9]+)?\s*(?:&#176;|°)?\s*[CF])?)/i);
  if (sgMatch) specificGravity = sgMatch[1].trim();

  let refractiveIndex = null;
  const riMatch = overview.match(/Refractive\s+Index\s*[:#]?\s*([0-9]+(?:\.[0-9]+)?\s*[-–—to]+\s*[0-9]+(?:\.[0-9]+)?(?:\s*@\s*[0-9]+(?:\.[0-9]+)?\s*(?:&#176;|°)?\s*[CF])?)/i);
  if (riMatch) refractiveIndex = riMatch[1].trim();

  // 4. Properties
  let properties = null;
  let propertiesList = [];
  const pMatch = history.match(/Known\s+properties\s*[:#]?\s*([^.]+)/i);
  if (pMatch) {
    properties = pMatch[1].trim().replace(/Packaged.*$/i, "").trim();
    propertiesList = properties
      .split(/[,;]/)
      .map(s => s.trim().replace(/^It\s+(?:acts\s+like|has|is)\s+/i, ""))
      .filter(s => s.length > 2 && !s.toLowerCase().includes("package") && !s.toLowerCase().includes("drum"));
  }

  // 5. Blends Offered
  let blendsOffered = null;
  const blendsMatch = history.match(/Blends\s*(?:Offered)?\s*[:#]?\s*([^]+?)(?=\s*(?:Shelf\s*Life|Packaged\s*in|Key\s*constituents|Description|$))/i);
  if (blendsMatch && blendsMatch[1].trim().length >= 5) {
    blendsOffered = blendsMatch[1].trim().replace(/[\.\s]+$/, "") + ".";
  }

  // 6. Shelf Life
  let shelfLife = null;
  const shelfMatch = history.match(/Shelf\s*Life\s*[:#]?\s*([^]+?)(?=\s*(?:Blends\s*Offered|Packaged\s*in|Description|$))/i);
  if (shelfMatch && shelfMatch[1].trim().length >= 5) {
    shelfLife = shelfMatch[1].trim().replace(/[\.\s]+$/, "") + ".";
  }

  // 7. Benefits & Uses
  const benefitsAndUses = [];
  if (product.benefits && product.benefits.length > 0) {
    for (const b of product.benefits) {
      if (b.description && b.description.trim().length > 0) {
        benefitsAndUses.push({
          title: b.title || "Benefit / Use",
          text: b.description.trim(),
        });
      }
    }
  } else if (product.description) {
    benefitsAndUses.push({
      title: "Benefits & Uses",
      text: product.description.trim(),
    });
  }

  return {
    keyPoints: {
      botanicalName,
      commonName,
      plantPart,
      extractionMethod,
      colorOdor,
      solubility,
      flavor,
      casNo,
      einecsNo,
      femaNo,
    },
    description,
    constituentsAndSpecs: {
      constituents,
      specification,
      specificGravity,
      refractiveIndex,
    },
    properties,
    propertiesList: propertiesList.slice(0, 12),
    blendsOffered,
    shelfLife,
    benefitsAndUses,
  };
}

function getTabSections(data) {
  const sections = [
    { id: "overview", label: "Overview" }
  ];
  if (data.description) {
    sections.push({ id: "description", label: "Description" });
  }
  if (data.constituentsAndSpecs.constituents || data.constituentsAndSpecs.specification || data.constituentsAndSpecs.specificGravity || data.constituentsAndSpecs.refractiveIndex) {
    sections.push({ id: "specifications", label: "Constituents & Specifications" });
  }
  sections.push({ id: "properties", label: "Properties" });
  if (data.blendsOffered) {
    sections.push({ id: "blends-offered", label: "Blends Offered" });
  }
  if (data.shelfLife) {
    sections.push({ id: "shelf-life", label: "Shelf Life" });
  }
  if (data.benefitsAndUses && data.benefitsAndUses.length > 0) {
    sections.push({ id: "benefits-uses", label: "Benefits & Uses" });
  }
  return sections;
}

function renderTabBarHtml(sections, activeId) {
  return sections.map(s => {
    const isActive = s.id === activeId;
    const baseStyle = "padding: 8px 20px; border-radius: 8px; font-size: 0.88rem; font-weight: 700; cursor: pointer; white-space: nowrap; transition: all 0.25s ease; outline: none;";
    const activeStyle = baseStyle + " background-color: #2A5A45; background-image: linear-gradient(#2A5A45, #2A5A45); color: #FFFFFF; border: 1px solid #2A5A45; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);";
    const inactiveStyle = baseStyle + " background-color: rgba(255, 255, 255, 0.85); background-image: none; color: #17362B; border: 1px solid rgba(42, 90, 69, 0.2); box-shadow: none;";

    return '<button type="button" class="pdp-tab-pill" data-section="' + s.id + '" onclick="window.scrollToPdpSection(\x27' + s.id + '\x27)" style="' + (isActive ? activeStyle : inactiveStyle) + '" onmouseenter="if(this.getAttribute(\x27data-active\x27)!==\x27true\x27){this.style.borderColor=\x27rgba(42, 90, 69, 0.4)\x27;this.style.color=\x27#2A5A45\x27;}" onmouseleave="if(this.getAttribute(\x27data-active\x27)!==\x27true\x27){this.style.borderColor=\x27rgba(42, 90, 69, 0.2)\x27;this.style.color=\x27#17362B\x27;}" data-active="' + (isActive ? 'true' : 'false') + '">' + escapeHtml(s.label) + '</button>';
  }).join('');
}

function renderZone2Html(data) {
  const kp = data.keyPoints;
  const cs = data.constituentsAndSpecs;
  let html = "";

  // 1. OVERVIEW
  html += '<section id="overview" style="scroll-margin-top: 140px;">';
  html += '  <h2 style="font-size: 1.7rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 16px;">Overview</h2>';
  html += '  <div style="background-color: white; border-radius: 12px; padding: 28px 32px; border: 1px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
  html += '    <div style="display: flex; flex-direction: column; gap: 14px;">';

  if (kp.botanicalName) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Botanical Name:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8; font-style: italic;">' + escapeHtml(kp.botanicalName) + '</span>';
    html += '      </div>';
  }
  if (kp.commonName) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Common Name:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.commonName) + '</span>';
    html += '      </div>';
  }
  if (kp.plantPart) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Plant Parts Used:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.plantPart) + '</span>';
    html += '      </div>';
  }
  if (kp.extractionMethod) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Extraction Method:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.extractionMethod) + '</span>';
    html += '      </div>';
  }
  if (kp.colorOdor) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Color &amp; Odor:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.colorOdor) + '</span>';
    html += '      </div>';
  }
  if (kp.solubility) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Solubility:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.solubility) + '</span>';
    html += '      </div>';
  }
  if (kp.flavor) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Flavor &amp; Taste:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.flavor) + '</span>';
    html += '      </div>';
  }
  if (kp.casNo) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">CAS #:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.casNo) + '</span>';
    html += '      </div>';
  }
  if (kp.einecsNo) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">EINECS #:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.einecsNo) + '</span>';
    html += '      </div>';
  }
  if (kp.femaNo) {
    html += '      <div class="pdp-spec-grid-row">';
    html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">FEMA #:</span>';
    html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(kp.femaNo) + '</span>';
    html += '      </div>';
  }

  html += '    </div>';
  html += '  </div>';
  html += '</section>';

  // 2. DESCRIPTION
  if (data.description) {
    html += '<section id="description" style="scroll-margin-top: 140px;">';
    html += '  <h2 style="font-size: 1.7rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 16px;">Description</h2>';
    html += '  <div style="background-color: white; border-radius: 12px; padding: 28px 32px; border: 1px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
    html += '    <p style="font-size: 1.05rem; color: #17362B; line-height: 1.85; margin: 0;">' + escapeHtml(data.description) + '</p>';
    html += '  </div>';
    html += '</section>';
  }

  // 3. CONSTITUENTS & SPECIFICATIONS
  if (cs.constituents || cs.specification || cs.specificGravity || cs.refractiveIndex) {
    html += '<section id="specifications" style="scroll-margin-top: 140px;">';
    html += '  <h2 style="font-size: 1.7rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 16px;">Constituents &amp; Specifications</h2>';
    html += '  <div style="background-color: white; border-radius: 12px; padding: 28px 32px; border: 1px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
    html += '    <div style="display: flex; flex-direction: column; gap: 14px;">';

    if (cs.constituents) {
      html += '      <div class="pdp-spec-grid-row">';
      html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Major Constituents:</span>';
      html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(cs.constituents) + '</span>';
      html += '      </div>';
    }
    if (cs.specification) {
      html += '      <div class="pdp-spec-grid-row">';
      html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Standard Specification &amp; Assay:</span>';
      html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(cs.specification) + '</span>';
      html += '      </div>';
    }
    if (cs.specificGravity) {
      html += '      <div class="pdp-spec-grid-row">';
      html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Specific Gravity:</span>';
      html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(cs.specificGravity) + '</span>';
      html += '      </div>';
    }
    if (cs.refractiveIndex) {
      html += '      <div class="pdp-spec-grid-row">';
      html += '        <span style="font-size: 1.02rem; font-weight: 700; color: #17362B;">Refractive Index:</span>';
      html += '        <span style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(cs.refractiveIndex) + '</span>';
      html += '      </div>';
    }

    html += '    </div>';
    html += '  </div>';
    html += '</section>';
  }

  // 4. PROPERTIES
  const propText = data.properties || ("Exhibits natural therapeutic, aromatic, and cosmetic properties characteristic of pure " + kp.commonName + ". Tested for purity and aromatic integrity.");
  html += '<section id="properties" style="scroll-margin-top: 140px;">';
  html += '  <h2 style="font-size: 1.7rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 16px;">Properties</h2>';
  html += '  <div style="background-color: white; border-radius: 12px; padding: 28px 32px; border: 1px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
  html += '    <p style="font-size: 1.02rem; color: #17362B; line-height: 1.8; margin: 0;">' + escapeHtml(propText) + '</p>';
  html += '  </div>';
  html += '</section>';

  // 5. BLENDS OFFERED
  if (data.blendsOffered) {
    html += '<section id="blends-offered" style="scroll-margin-top: 140px;">';
    html += '  <h2 style="font-size: 1.7rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 16px;">Blends Offered</h2>';
    html += '  <div style="background-color: white; border-radius: 12px; padding: 28px 32px; border: 1px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
    html += '    <p style="font-size: 1.02rem; color: #17362B; line-height: 1.8; margin: 0;">' + escapeHtml(data.blendsOffered) + '</p>';
    html += '  </div>';
    html += '</section>';
  }

  // 6. SHELF LIFE & STORAGE
  if (data.shelfLife) {
    html += '<section id="shelf-life" style="scroll-margin-top: 140px;">';
    html += '  <h2 style="font-size: 1.7rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 16px;">Shelf Life &amp; Storage</h2>';
    html += '  <div style="background-color: white; border-radius: 12px; padding: 28px 32px; border: 1px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
    html += '    <p style="font-size: 1.02rem; color: #17362B; line-height: 1.8; margin: 0;">' + escapeHtml(data.shelfLife) + '</p>';
    html += '  </div>';
    html += '</section>';
  }

  // 7. BENEFITS AND USES
  if (data.benefitsAndUses && data.benefitsAndUses.length > 0) {
    html += '<section id="benefits-uses" style="scroll-margin-top: 140px;">';
    html += '  <h2 style="font-size: 1.7rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 16px;">Benefits &amp; Uses</h2>';
    html += '  <div style="background-color: white; border-radius: 12px; padding: 28px 32px; border: 1px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
    html += '    <ul style="margin: 0; padding-left: 24px; display: flex; flex-direction: column; gap: 14px;">';
    data.benefitsAndUses.forEach(b => {
      html += '      <li style="font-size: 1.02rem; color: #17362B; line-height: 1.8;">' + escapeHtml(b.text) + '</li>';
    });
    html += '    </ul>';
    html += '  </div>';
    html += '</section>';
  }

  return html;
}


function generateProductDetailPage() {
  const defaultSku = PRODUCTS_CATALOG.find(p => p.slug === 'lavender-oil') || PRODUCTS_CATALOG[0];
  const defaultLegacyData = extractLegacyData(defaultSku);
  const defaultTabSections = getTabSections(defaultLegacyData);

  const defaultRelated = PRODUCTS_CATALOG
    .filter(p => p.id !== defaultSku.id && p.category === defaultSku.category)
    .slice(0, 4);
  const finalDefaultRelated = defaultRelated.length >= 3 ? defaultRelated : [
    ...defaultRelated,
    ...PRODUCTS_CATALOG.filter(p => p.id !== defaultSku.id && !defaultRelated.some(r => r.id === p.id)).slice(0, 4 - defaultRelated.length)
  ];

  const content = `
<div style="background-color: #F5F6F2; min-height: 100vh; padding-top: 32px; padding-bottom: 80px;">
  <div style="max-width: 1240px; margin: 0 auto; padding: 0 28px; width: 100%; box-sizing: border-box;">

    <!-- Back Button Navigation -->
    <div style="margin-bottom: 20px;">
      <a
        id="pdp-back-btn"
        href="products.html?category=${escapeHtml(defaultSku.categorySlug)}"
        style="
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          border-radius: 8px;
          background-color: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(42, 90, 69, 0.2);
          color: #496358;
          font-size: 0.85rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        "
        onmouseenter="this.style.transform='translateX(-3px)'; this.style.color='#2A5A45'; this.style.borderColor='rgba(42, 90, 69, 0.4)'; this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)';"
        onmouseleave="this.style.transform='translateX(0)'; this.style.color='#496358'; this.style.borderColor='rgba(42, 90, 69, 0.2)'; this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)';"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        <span id="pdp-back-text">Back to ${escapeHtml(defaultSku.categoryName)}</span>
      </a>
    </div>

    <!-- ZONE 1: Above-the-fold -->
    <div
      style="
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));
        gap: 48px;
        margin-bottom: 50px;
        align-items: start;
      "
    >
      <!-- Left Column: Image Gallery -->
      <div>
        <!-- Mode Switcher Tabs (Top) -->
        <div
          style="
            display: flex;
            gap: 6px;
            margin-bottom: 12px;
            background-color: rgba(42, 90, 69, 0.08);
            padding: 4px;
            border-radius: 8px;
            width: fit-content;
            border: 1px solid rgba(42, 90, 69, 0.15);
          "
        >
          <button
            id="pdp-tab-bottle"
            type="button"
            onclick="switchPdpTab('BOTTLE')"
            style="
              display: inline-flex;
              align-items: center;
              gap: 5px;
              padding: 6px 14px;
              border-radius: 8px;
              font-size: 0.78rem;
              font-weight: 700;
              border: none;
              cursor: pointer;
              transition: all 0.2s ease;
              background-color: #17362B;
              color: #FFFFFF;
            "
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
            <span>3D Bottle</span>
          </button>

          <button
            id="pdp-tab-label"
            type="button"
            onclick="switchPdpTab('LABEL')"
            style="
              display: inline-flex;
              align-items: center;
              gap: 5px;
              padding: 6px 14px;
              border-radius: 8px;
              font-size: 0.78rem;
              font-weight: 700;
              border: none;
              cursor: pointer;
              transition: all 0.2s ease;
              background-color: transparent;
              color: #496358;
            "
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            <span>Flat Label</span>
          </button>
        </div>

        <!-- Main Product Presentation Viewport with Interactive Zoom -->
        <div
          id="pdp-gallery-viewport"
          style="
            position: relative;
            aspect-ratio: 1 / 1;
            max-height: 560px;
            background-color: rgba(255, 255, 255, 0.7);
            border: 1px solid rgba(42, 90, 69, 0.15);
            border-radius: 12px;
            box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: zoom-in;
            touch-action: none;
            user-select: none;
          "
        >
          <img
            id="pdp-main-image"
            src="${escapeHtml(defaultSku.compositeImageUrl || 'products/' + defaultSku.slug + '.webp')}"
            alt="${escapeHtml(defaultSku.name)}"
            style="
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: center;
              display: block;
              transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
              transform-origin: 50% 50%;
              pointer-events: none;
            "
            onerror="this.src='essential_oil_bottle.jpg'"
          />

          <!-- Touch & Desktop Interactive Zoom Controls Dock (Bottom-Left) -->
          <div
            style="
              position: absolute;
              bottom: 16px;
              left: 16px;
              display: flex;
              align-items: center;
              gap: 4px;
              background-color: rgba(255, 255, 255, 0.9);
              padding: 4px 6px;
              border-radius: 8px;
              border: 1px solid rgba(42, 90, 69, 0.25);
              box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
              z-index: 15;
              user-select: none;
            "
          >
            <button
              id="pdp-zoom-out-btn"
              type="button"
              onclick="handlePdpZoomOut()"
              title="Zoom Out"
              aria-label="Zoom out"
              style="
                width: 32px;
                height: 32px;
                border-radius: 50%;
                border: none;
                background-color: transparent;
                color: #8FB8A2;
                cursor: default;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.15s ease;
              "
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            </button>

            <span
              id="pdp-zoom-percent"
              style="
                font-size: 0.75rem;
                font-weight: 700;
                color: #17362B;
                min-width: 42px;
                text-align: center;
              "
            >
              100%
            </span>

            <button
              id="pdp-zoom-in-btn"
              type="button"
              onclick="handlePdpZoomIn()"
              title="Zoom In"
              aria-label="Zoom in"
              style="
                width: 32px;
                height: 32px;
                border-radius: 50%;
                border: none;
                background-color: rgba(42, 90, 69, 0.1);
                color: #2A5A45;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.15s ease;
              "
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            </button>

            <button
              id="pdp-zoom-reset-btn"
              type="button"
              onclick="handlePdpZoomReset()"
              title="Reset Zoom to 100%"
              aria-label="Reset zoom"
              style="
                display: none;
                align-items: center;
                gap: 4px;
                padding: 5px 11px;
                border-radius: 8px;
                border: none;
                background-color: #2A5A45;
                color: #FFFFFF;
                font-size: 0.72rem;
                font-weight: 700;
                cursor: pointer;
                margin-left: 2px;
                transition: background-color 0.15s ease;
              "
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Right Column: Purchase Decision Panel -->
      <div
        style="
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 96px;
          height: fit-content;
        "
      >
        <!-- Breadcrumb -->
        <nav
          aria-label="Breadcrumb"
          style="
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 0.8rem;
            color: #496358;
            margin-bottom: 16px;
            flex-wrap: wrap;
          "
        >
          <a href="index.html" style="color: #496358; text-decoration: none;">Home</a>
          <span>/</span>
          <a href="products.html" style="color: #496358; text-decoration: none;">Catalog</a>
          <span>/</span>
          <a id="pdp-crumb-cat" href="products.html?category=${escapeHtml(defaultSku.categorySlug)}" style="color: #496358; text-decoration: none;">
            ${escapeHtml(defaultSku.categoryName)}
          </a>
          <span>/</span>
          <span id="pdp-crumb-title" style="color: #17362B; font-weight: 700;">${escapeHtml(defaultSku.name)}</span>
        </nav>

        <!-- Category Badge -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span
              id="pdp-category-pill"
              style="
                font-size: 0.75rem;
                font-weight: 700;
                color: #2A5A45;
                text-transform: uppercase;
                letter-spacing: 0.04em;
                background-color: rgba(42, 90, 69, 0.1);
                padding: 4px 14px;
                border-radius: 8px;
                border: 1px solid rgba(42, 90, 69, 0.2);
              "
            >
              ${escapeHtml(defaultSku.categoryName)}
            </span>
          </div>
        </div>

        <!-- Product Name (H1) -->
        <h1
          id="pdp-h1-title"
          style="
            font-size: clamp(2rem, 3.5vw, 2.6rem);
            font-family: var(--font-lora);
            font-weight: 700;
            color: #17362B;
            line-height: 1.18;
            margin: 0 0 6px 0;
          "
        >
          ${escapeHtml(defaultSku.name)}
        </h1>

        <!-- Botanical Latin Name -->
        <div
          id="pdp-botanical-text"
          style="font-size: 1.05rem; font-style: italic; color: #496358; margin-bottom: 14px;"
        >
          ${escapeHtml(defaultSku.botanicalName)}
        </div>

        <!-- Divider -->
        <div style="height: 1px; background-color: rgba(42, 90, 69, 0.15); margin-bottom: 20px;"></div>

        <!-- Price & MOQ Block -->
        <div style="margin-bottom: 24px;">
          <!-- Spacer preserving vertical alignment -->
          <div style="height: 22px;" aria-hidden="true"></div>
          <div
            id="pdp-price-text"
            style="font-size: var(--font-size-h2); font-weight: 700; color: #17362B; font-family: var(--font-lora);"
          >
            ${escapeHtml(defaultSku.priceDisplay || "Request Quote for Pricing")}
          </div>
          <div style="font-size: 0.78rem; color: #496358; margin-top: 4px;">
            *Tiered volume discounts applied at invoice based on purchase quantity.
          </div>

          <div style="display: flex; align-items: center; gap: 6px; margin-top: 16px; font-size: 0.88rem; color: #17362B; flex-wrap: wrap;">
            <span style="font-weight: 600; color: #496358;">Minimum Order Qty (MOQ):</span>
            <span id="pdp-moq-text" class="notranslate" translate="no" style="font-weight: 700; color: #17362B;">
              ${escapeHtml(defaultSku.moq)}
            </span>
          </div>

          <!-- Private Label & Custom Bottling Highlight Card -->
          <div
            style="
              margin-top: 16px;
              padding: 12px 14px;
              border-radius: 8px;
              background-color: rgba(42, 90, 69, 0.05);
              border: 1px solid rgba(42, 90, 69, 0.35);
              display: flex;
              align-items: center;
              gap: 10px;
            "
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
            <div style="font-size: 0.82rem; color: #17362B; line-height: 1.4;">
              <strong style="color: #2A5A45; display: block;">Custom Labeling &amp; Private Label Ready</strong>
              We print custom labels, barcodes, and provide retail bottle packaging according to client specifications.
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px;">
          <!-- Primary CTA Button -->
          <button
            id="pdp-primary-cta"
            type="button"
            onclick="openPdpQuoteModal()"
            style="
              background: linear-gradient(#2A5A45, #2A5A45);
              color: white;
              border: none;
              border-radius: 8px;
              padding: 16px 28px;
              font-size: 1rem;
              font-weight: 700;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
              transition: transform 0.2s, box-shadow 0.2s;
              width: 100%;
            "
            onmouseenter="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)';"
            onmouseleave="this.style.transform='translateY(0)'; this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)';"
          >
            <span>Request Bulk Quote / CoA</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>

        <!-- Quality Standards Direct Link -->
        <div style="border-top: 1px solid rgba(42, 90, 69, 0.15); padding-top: 18px;">
          <a
            href="quality.html"
            style="
              display: inline-flex;
              align-items: center;
              gap: 6px;
              font-size: 0.88rem;
              font-weight: 700;
              color: #2A5A45;
              text-decoration: none;
              transition: color 0.2s;
            "
            onmouseenter="this.style.color='#17362B';"
            onmouseleave="this.style.color='#2A5A45';"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31L4.75 20.2a2 2 0 0 0 1.75 2.8h11a2 2 0 0 0 1.75-2.8L14 9.31V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 0 0-4 0"/></svg>
            <span>Learn about our GC-MS purity &amp; testing standards &rarr;</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Dynamic Section Tab Bar for Smooth Anchor Navigation -->
    <div
      id="pdp-sticky-tab-bar"
      style="
        position: sticky;
        top: 68px;
        z-index: 50;
        width: 100%;
        padding: 12px 0;
        margin-bottom: 36px;
        background-color: rgba(245, 246, 242, 0.88);
        border-bottom: 1px solid rgba(42, 90, 69, 0.15);
      "
    >
      <div
        id="pdp-tabs-container"
        style="
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        "
      >
        ${renderTabBarHtml(defaultTabSections, 'overview')}
      </div>
    </div>

    <!-- ZONE 2: Only the Scraped Sections from Legacy Website -->
    <div id="pdp-zone-2" style="display: flex; flex-direction: column; gap: 50px; max-width: 1000px;">
      ${renderZone2Html(defaultLegacyData)}
    </div>

    <!-- ZONE 3: Related Botanical Products -->
    <div style="margin-top: 72px; border-top: 1px solid rgba(42, 90, 69, 0.2); padding-top: 48px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; flex-wrap: wrap; gap: 12px;">
        <div>
          <span style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em;">
            Complementary Botanical Extracts
          </span>
          <h2 style="font-size: 1.6rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-top: 2px;">
            Frequently Ordered Together
          </h2>
        </div>
        <a
          href="products.html"
          style="
            font-size: 0.9rem;
            font-weight: 700;
            color: #2A5A45;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            transition: gap 0.2s;
          "
          onmouseenter="this.style.gap='7px';"
          onmouseleave="this.style.gap='4px';"
        >
          <span>View Full Catalog</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>

      <div
        id="pdp-related-grid"
        data-reveal-stagger
        style="
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
          gap: 24px;
        "
      >
        ${finalDefaultRelated.map(rel => `
          <a
            href="product-detail.html?slug=${escapeHtml(rel.slug)}"
            class="card-interactive"
            style="
              background-color: white;
              border-radius: 12px;
              padding: 20px;
              border: 1px solid rgba(42, 90, 69, 0.18);
              text-decoration: none;
              display: flex;
              flex-direction: column;
              box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
            "
          >
            <div style="width: 100%; height: 180px; border-radius: 8px; border: 1px solid rgba(42, 90, 69, 0.12); display: block; overflow: hidden; margin-bottom: 14px;">
              <img
                src="${escapeHtml(rel.compositeImageUrl || 'products/' + rel.slug + '.webp')}"
                alt="${escapeHtml(rel.name)}"
                style="width: 100%; height: 100%; object-fit: cover; object-position: center; display: block;"
                onerror="this.src='essential_oil_bottle.jpg'"
                loading="lazy"
              />
            </div>
            <div style="font-size: 0.7rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; margin-bottom: 2px;">
              ${escapeHtml(rel.categoryName || rel.category.replace(/_/g, " "))}
            </div>
            <h3 style="font-size: 1.08rem; font-weight: 700; color: #17362B; margin: 0 0 4px 0;">
              ${escapeHtml(rel.name)}
            </h3>
            <div style="font-size: 0.78rem; color: #496358; font-style: italic; margin-bottom: 12px;">
              ${escapeHtml(rel.botanicalName || "")}
            </div>
            <div style="margin-top: auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid rgba(42, 90, 69, 0.12); padding-top: 10px; font-size: 0.78rem; color: #17362B; gap: 6px;">
              <span class="notranslate" translate="no" style="white-space: nowrap; flex-shrink: 0;">MOQ: <strong>${escapeHtml(rel.moq || "1 kg")}</strong></span>
              <span style="color: #2A5A45; font-weight: 700; white-space: nowrap; flex-shrink: 0;">Inspect &rarr;</span>
            </div>
          </a>
        `).join('')}
      </div>
    </div>

  </div>

  <!-- Mobile Floating Sticky Enquire Bar (Liquid Glass Surface) -->
  <div
    id="pdp-mobile-sticky-bar"
    class="mobile-sticky-pdp-bar"
    style="
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 990;
      background-color: rgba(245, 246, 242, 0.84);
      border-top: 1px solid rgba(42, 90, 69, 0.25);
      padding: 12px 20px max(12px, env(safe-area-inset-bottom));
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
    "
  >
    <div style="display: flex; flex-direction: column; max-width: 60%; min-width: 0;">
      <div
        id="pdp-sticky-name"
        style="font-size: 0.92rem; font-weight: 700; color: #17362B; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.3;"
      >
        ${escapeHtml(defaultSku.name)}
      </div>
      <div
        id="pdp-sticky-sub"
        class="notranslate"
        translate="no"
        style="font-size: 0.78rem; color: #2A5A45; font-weight: 700; line-height: 1.2;"
      >
        ${escapeHtml(defaultSku.priceDisplay || "Request Quote")} · MOQ ${escapeHtml(defaultSku.moq)}
      </div>
    </div>

    <button
      type="button"
      onclick="openPdpQuoteModal()"
      style="
        background: linear-gradient(#2A5A45, #2A5A45);
        color: white;
        border: none;
        border-radius: 8px;
        padding: 10px 22px;
        font-size: 0.875rem;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
        cursor: pointer;
        min-height: 44px;
        white-space: nowrap;
        flex-shrink: 0;
      "
    >
      <span>Enquire</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
    </button>
  </div>

  <!-- Pre-filled B2B Quote Modal (Unified Section 12 Transition) -->
  <div
    id="pdp-quote-modal"
    aria-hidden="true"
    style="
      position: fixed;
      inset: 0;
      z-index: 10010;
      background-color: rgba(23, 54, 43, 0.7);
      align-items: center;
      justify-content: center;
      padding: 20px;
    "
  >
    <div
      style="
        width: 100%;
        max-width: 540px;
        background-color: rgba(245, 246, 242, 0.94);
        border-radius: 12px;
        border: 1px solid rgba(42, 90, 69, 0.25);
        box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);
        padding: 32px;
        position: relative;
        max-height: 90vh;
        overflow-y: auto;
      "
    >
      <!-- Close Button -->
      <button
        type="button"
        onclick="closePdpQuoteModal()"
        aria-label="Close modal"
        style="
          position: absolute;
          top: 20px;
          right: 20px;
          background-color: rgba(42, 90, 69, 0.1);
          border: none;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #17362B;
          cursor: pointer;
          transition: all 0.2s;
        "
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>

      <!-- Direct Commercial RFQ Content -->
      <div id="pdp-modal-content-view">
        <div style="margin-bottom: 20px;">
          <span
            style="
              font-size: 0.75rem;
              font-weight: 700;
              color: #2A5A45;
              text-transform: uppercase;
              letter-spacing: 0.04em;
              display: block;
              margin-bottom: 4px;
            "
          >
            Direct Commercial RFQ
          </span>
          <h3
            id="pdp-modal-heading"
            style="
              font-size: 1.45rem;
              font-weight: 700;
              font-family: var(--font-lora);
              color: #17362B;
              margin: 0;
            "
          >
            Request Bulk Pricing: ${escapeHtml(defaultSku.name)}
          </h3>
          <p style="font-size: 0.88rem; color: #496358; margin-top: 6px; line-height: 1.55;">
            Connect directly with our commercial sales desk for tiered proforma pricing, batch CoA records, and dispatch scheduling.
          </p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 22px;">
          <!-- WhatsApp Sales Desk -->
          <a
            id="pdp-modal-whatsapp"
            href="https://wa.me/919999709249?text=${encodeURIComponent('Hello India Essential Oils Commercial Desk. I am inquiring about wholesale pricing for ' + defaultSku.name)}"
            target="_blank"
            rel="noopener noreferrer"
            style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-radius: 10px; background-color: rgba(37, 211, 102, 0.1); border: 1.5px solid rgba(37, 211, 102, 0.35); color: #2A5A45; text-decoration: none; font-weight: 700; transition: transform 0.2s;"
            onmouseenter="this.style.transform='translateX(3px)'"
            onmouseleave="this.style.transform='translateX(0)'"
          >
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 36px; height: 36px; border-radius: 50%; background: #25D366; color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div>
                <div style="font-size: 0.95rem; color: #17362B;">WhatsApp Sales Desk</div>
                <div style="font-size: 0.78rem; color: #2A5A45;">+91 9999709249 (Instant Business Hours)</div>
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>

          <!-- Official Email -->
          <a
            id="pdp-modal-email"
            href="mailto:rahul@motherherbs.com?subject=${encodeURIComponent('Wholesale Quotation Request: ' + defaultSku.name)}&body=${encodeURIComponent('Dear Commercial Sales Desk,\n\nI would like to request commercial wholesale pricing and CoA for ' + defaultSku.name + '.\n\nBest regards,')}"
            style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-radius: 10px; background-color: rgba(42, 90, 69, 0.08); border: 1.5px solid rgba(42, 90, 69, 0.28); color: #2A5A45; text-decoration: none; font-weight: 700; transition: transform 0.2s;"
            onmouseenter="this.style.transform='translateX(3px)'"
            onmouseleave="this.style.transform='translateX(0)'"
          >
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 36px; height: 36px; border-radius: 50%; background: #2A5A45; color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div>
                <div style="font-size: 0.95rem; color: #17362B;">Official Commercial Email</div>
                <div style="font-size: 0.78rem; color: #2A5A45;">rahul@motherherbs.com</div>
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>

          <!-- Phone -->
          <a
            href="tel:+918043807715"
            style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid #C9C1B6; color: #17362B; text-decoration: none; font-weight: 700;"
          >
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 36px; height: 36px; border-radius: 50%; background: #496358; color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <div style="font-size: 0.95rem; color: #17362B;">Office Switchboard</div>
                <div style="font-size: 0.78rem; color: #5B7368;">+91 8043807715 (9:00 AM &ndash; 6:00 PM IST)</div>
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 16px; border-top: 1px solid rgba(42, 90, 69, 0.14);">
          <a
            id="pdp-modal-full-rfq-link"
            href="contact.html?product=${escapeHtml(defaultSku.slug)}"
            style="font-size: 0.85rem; font-weight: 700; color: #2A5A45; text-decoration: none;"
          >
            View Full Corporate Contact Info &rarr;
          </a>
          <button
            type="button"
            onclick="closePdpQuoteModal()"
            style="padding: 8px 18px; border-radius: 8px; background: #E2EDE7; border: none; color: #2A5A45; font-weight: 700; font-size: 0.82rem; cursor: pointer;"
          >
            Close
          </button>
        </div>
      </div>

    </div>
  </div>

</div>

<style>
@media (min-width: 1024px) {
  .mobile-sticky-pdp-bar {
    display: none !important;
  }
}
</style>
`;

  const extraScripts = `
<script>
// Master Client-Side Hydration Engine for PDP
(function() {
  var currentProduct = null;
  var currentTab = "BOTTLE"; // "BOTTLE" | "LABEL"
  var zoomScale = 1.0;
  var originX = 50;
  var originY = 50;

  function initPage() {
    var urlParams = new URLSearchParams(window.location.search);
    var slugParam = urlParams.get("slug") || urlParams.get("product") || "lavender-oil";

    var catalog = window.PRODUCTS_CATALOG || [];
    var found = catalog.find(function(p) { return p.slug === slugParam; });
    if (!found) {
      found = catalog.find(function(p) { return p.name.toLowerCase().includes(slugParam.toLowerCase()); });
    }
    if (!found) {
      found = catalog.find(function(p) { return p.slug === "lavender-oil"; }) || catalog[0];
    }
    currentProduct = found;

    hydrateProduct(currentProduct, catalog);
    setupZoomInteractions();
    setupMobileSticky();
    setupQuoteModal();
  }

  function hydrateProduct(product, catalog) {
    if (!product) return;

    // 1. Meta Title
    document.title = product.name + " (" + (product.botanicalName || "Pure") + ") | India Essential Oils";

    // 2. Back Navigation
    var backBtn = document.getElementById("pdp-back-btn");
    var backText = document.getElementById("pdp-back-text");
    if (backBtn) backBtn.href = "products.html?category=" + (product.categorySlug || "essential-oils");
    if (backText) backText.innerText = "Back to " + (product.categoryName || "Catalog");

    // 3. Breadcrumb
    var crumbCat = document.getElementById("pdp-crumb-cat");
    var crumbTitle = document.getElementById("pdp-crumb-title");
    if (crumbCat) {
      crumbCat.href = "products.html?category=" + (product.categorySlug || "essential-oils");
      crumbCat.innerText = product.categoryName || "Catalog";
    }
    if (crumbTitle) crumbTitle.innerText = product.name;

    // 4. Badges & Titles
    var catPill = document.getElementById("pdp-category-pill");
    var h1Title = document.getElementById("pdp-h1-title");
    var botanicalText = document.getElementById("pdp-botanical-text");
    var priceText = document.getElementById("pdp-price-text");
    var moqText = document.getElementById("pdp-moq-text");

    if (catPill) catPill.innerText = product.categoryName || "Essential Oils";
    if (h1Title) h1Title.innerText = product.name;
    if (botanicalText) botanicalText.innerText = product.botanicalName || "";
    if (priceText) priceText.innerText = product.priceDisplay || "Request Quote for Pricing";
    if (moqText) moqText.innerText = product.moq || "1 kg";

    // 5. Zone 2 & Sticky Tab Bar: Scraped Legacy Sections
    var legacyData = extractLegacyData(product);
    var tabSections = getTabSections(legacyData);

    var tabsContainer = document.getElementById("pdp-tabs-container");
    if (tabsContainer) {
      tabsContainer.innerHTML = renderTabBarHtml(tabSections, "overview");
    }

    var zone2 = document.getElementById("pdp-zone-2");
    if (zone2) {
      zone2.innerHTML = renderZone2Html(legacyData);
    }

    setupTabBarInteractions();
    setupTabScrollListener(tabSections);

    // 6. Gallery Image
    currentTab = "BOTTLE";
    updateGalleryView();

    // 7. Zone 3: Related Products
    var relatedGrid = document.getElementById("pdp-related-grid");
    if (relatedGrid) {
      var sameCat = catalog.filter(function(p) {
        return p.id !== product.id && p.category === product.category;
      }).slice(0, 4);

      if (sameCat.length < 3) {
        var fillers = catalog.filter(function(p) {
          return p.id !== product.id && !sameCat.some(function(r) { return r.id === p.id; });
        }).slice(0, 4 - sameCat.length);
        sameCat = sameCat.concat(fillers);
      }

      var html = "";
      sameCat.forEach(function(rel) {
        var relImg = rel.compositeImageUrl || ("products/" + rel.slug + ".webp");
        html += '<a href="product-detail.html?slug=' + rel.slug + '" class="card-interactive" style="background-color: white; border-radius: 12px; padding: 20px; border: 1px solid rgba(42, 90, 69, 0.18); text-decoration: none; display: flex; flex-direction: column; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">';
        html += '  <div style="width: 100%; height: 180px; border-radius: 8px; border: 1px solid rgba(42, 90, 69, 0.12); display: block; overflow: hidden; margin-bottom: 14px;">';
        html += '    <img src="' + relImg + '" alt="' + rel.name + '" style="width: 100%; height: 100%; object-fit: cover; object-position: center; display: block;" onerror="this.src=\\'essential_oil_bottle.jpg\\'" loading="lazy">';
        html += '  </div>';
        html += '  <div style="font-size: 0.7rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; margin-bottom: 2px;">' + (rel.categoryName || rel.category.replace(/_/g, " ")) + '</div>';
        html += '  <h3 style="font-size: 1.08rem; font-weight: 700; color: #17362B; margin: 0 0 4px 0;">' + rel.name + '</h3>';
        html += '  <div style="font-size: 0.78rem; color: #496358; font-style: italic; margin-bottom: 12px;">' + (rel.botanicalName || "") + '</div>';
        html += '  <div style="margin-top: auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid rgba(42, 90, 69, 0.12); padding-top: 10px; font-size: 0.78rem; color: #17362B; gap: 6px;">';
        html += '    <span class="notranslate" translate="no" style="white-space: nowrap; flex-shrink: 0;">MOQ: <strong>' + (rel.moq || "1 kg") + '</strong></span>';
        html += '    <span style="color: #2A5A45; font-weight: 700; white-space: nowrap; flex-shrink: 0;">Inspect &rarr;</span>';
        html += '  </div>';
        html += '</a>';
      });
      relatedGrid.innerHTML = html;
    }

    // 8. Mobile Sticky Info
    var stickyName = document.getElementById("pdp-sticky-name");
    var stickySub = document.getElementById("pdp-sticky-sub");
    if (stickyName) stickyName.innerText = product.name;
    if (stickySub) stickySub.innerText = (product.priceDisplay || "Request Quote") + " · MOQ " + (product.moq || "1 kg");

    // 9. Modal Info
    var modalHeading = document.getElementById("pdp-modal-heading");
    var modalWa = document.getElementById("pdp-modal-whatsapp");
    var modalEmail = document.getElementById("pdp-modal-email");
    var modalFullRfq = document.getElementById("pdp-modal-full-rfq-link");
    if (modalHeading) modalHeading.innerText = "Request Bulk Pricing: " + product.name;
    if (modalWa) {
      modalWa.href = "https://wa.me/919999709249?text=" + encodeURIComponent("Hello India Essential Oils Commercial Desk. I am inquiring about wholesale pricing for " + product.name);
    }
    if (modalEmail) {
      modalEmail.href = "mailto:rahul@motherherbs.com?subject=" + encodeURIComponent("Wholesale Quotation Request: " + product.name) + "&body=" + encodeURIComponent("Dear Commercial Sales Desk,\\n\\nI would like to request commercial wholesale pricing and CoA for " + product.name + ".\\n\\nBest regards,");
    }
    if (modalFullRfq) modalFullRfq.href = "contact.html?product=" + encodeURIComponent(product.slug);
  }

  // Gallery Tab Switching (Section 7 — Cross-fade over --duration-fast, never a hard cut)
  var swapTimer = null;
  window.switchPdpTab = function(mode) {
    if (currentTab === mode) return;
    currentTab = mode;
    handlePdpZoomReset();
    updateGalleryView(true);
  };

  function updateGalleryView(animateSwap) {
    if (!currentProduct) return;
    var mainImg = document.getElementById("pdp-main-image");
    var tabBottle = document.getElementById("pdp-tab-bottle");
    var tabLabel = document.getElementById("pdp-tab-label");

    var nextSrc = currentTab === "BOTTLE"
      ? (currentProduct.compositeImageUrl || ("products/" + currentProduct.slug + ".webp"))
      : (currentProduct.labelImageUrl || ("labels/" + currentProduct.slug + ".png"));
    var nextFit = currentTab === "BOTTLE" ? "cover" : "contain";
    var nextPad = currentTab === "BOTTLE" ? "0px" : "28px";

    if (currentTab === "BOTTLE") {
      if (tabBottle) {
        tabBottle.style.backgroundColor = "#17362B";
        tabBottle.style.color = "#FFFFFF";
      }
      if (tabLabel) {
        tabLabel.style.backgroundColor = "transparent";
        tabLabel.style.color = "#496358";
      }
    } else {
      if (tabLabel) {
        tabLabel.style.backgroundColor = "#17362B";
        tabLabel.style.color = "#FFFFFF";
      }
      if (tabBottle) {
        tabBottle.style.backgroundColor = "transparent";
        tabBottle.style.color = "#496358";
      }
    }

    if (mainImg) {
      if (animateSwap) {
        clearTimeout(swapTimer);
        mainImg.classList.add("is-swapping");
        swapTimer = setTimeout(function() {
          mainImg.src = nextSrc;
          mainImg.style.objectFit = nextFit;
          mainImg.style.padding = nextPad;
          requestAnimationFrame(function() {
            mainImg.classList.remove("is-swapping");
          });
        }, 120);
      } else {
        mainImg.src = nextSrc;
        mainImg.style.objectFit = nextFit;
        mainImg.style.padding = nextPad;
        mainImg.classList.remove("is-swapping");
      }
    }
  }

  // Interactive Zoom Controller
  window.handlePdpZoomIn = function() {
    zoomScale = Math.min(3.5, Math.round((zoomScale + 0.4) * 10) / 10);
    applyZoom();
  };

  window.handlePdpZoomOut = function() {
    zoomScale = Math.max(1.0, Math.round((zoomScale - 0.4) * 10) / 10);
    if (zoomScale <= 1.0) {
      originX = 50;
      originY = 50;
    }
    applyZoom();
  };

  window.handlePdpZoomReset = function() {
    zoomScale = 1.0;
    originX = 50;
    originY = 50;
    applyZoom();
  };

  function applyZoom() {
    var mainImg = document.getElementById("pdp-main-image");
    var zoomPercent = document.getElementById("pdp-zoom-percent");
    var zoomOutBtn = document.getElementById("pdp-zoom-out-btn");
    var zoomInBtn = document.getElementById("pdp-zoom-in-btn");
    var resetBtn = document.getElementById("pdp-zoom-reset-btn");

    if (zoomPercent) zoomPercent.innerText = Math.round(zoomScale * 100) + "%";

    if (mainImg) {
      mainImg.style.transformOrigin = originX + "% " + originY + "%";
      mainImg.style.transform = "scale(" + zoomScale + ")";
    }

    if (zoomOutBtn) {
      if (zoomScale <= 1.0) {
        zoomOutBtn.style.color = "#8FB8A2";
        zoomOutBtn.style.backgroundColor = "transparent";
        zoomOutBtn.style.cursor = "default";
      } else {
        zoomOutBtn.style.color = "#2A5A45";
        zoomOutBtn.style.backgroundColor = "rgba(42, 90, 69, 0.1)";
        zoomOutBtn.style.cursor = "pointer";
      }
    }

    if (zoomInBtn) {
      if (zoomScale >= 3.5) {
        zoomInBtn.style.color = "#8FB8A2";
        zoomInBtn.style.backgroundColor = "transparent";
        zoomInBtn.style.cursor = "default";
      } else {
        zoomInBtn.style.color = "#2A5A45";
        zoomInBtn.style.backgroundColor = "rgba(42, 90, 69, 0.1)";
        zoomInBtn.style.cursor = "pointer";
      }
    }

    if (resetBtn) {
      resetBtn.style.display = zoomScale > 1.05 ? "inline-flex" : "none";
    }
  }

  function setupZoomInteractions() {
    var viewport = document.getElementById("pdp-gallery-viewport");
    if (!viewport) return;

    // Section 7: Smooth fluid hover-zoom cursor tracking with slight motion-smoothing lag
    var targetOriginX = 50;
    var targetOriginY = 50;
    var panRafId = null;
    var isReducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    function smoothPanStep() {
      if (zoomScale <= 1.0) {
        panRafId = null;
        return;
      }
      var dx = targetOriginX - originX;
      var dy = targetOriginY - originY;
      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        originX = targetOriginX;
        originY = targetOriginY;
        applyZoom();
        panRafId = null;
        return;
      }
      originX += dx * 0.2;
      originY += dy * 0.2;
      applyZoom();
      panRafId = requestAnimationFrame(smoothPanStep);
    }

    // Desktop Mouse Hover & Smooth Fluid Direction Pan
    viewport.addEventListener("mousemove", function(e) {
      if (zoomScale <= 1.0) return;
      var rect = viewport.getBoundingClientRect();
      var rawX = ((e.clientX - rect.left) / rect.width) * 100;
      var rawY = ((e.clientY - rect.top) / rect.height) * 100;
      targetOriginX = Math.max(0, Math.min(100, 100 - rawX));
      targetOriginY = Math.max(0, Math.min(100, 100 - rawY));
      if (isReducedMotion) {
        originX = targetOriginX;
        originY = targetOriginY;
        applyZoom();
      } else if (!panRafId) {
        panRafId = requestAnimationFrame(smoothPanStep);
      }
    });

    // Mouse Wheel
    viewport.addEventListener("wheel", function(e) {
      e.preventDefault();
      if (e.deltaY < 0) {
        window.handlePdpZoomIn();
      } else {
        window.handlePdpZoomOut();
      }
    }, { passive: false });

    // Touch Double Tap
    var lastTap = 0;
    viewport.addEventListener("touchend", function(e) {
      var currentTime = new Date().getTime();
      var tapLength = currentTime - lastTap;
      if (tapLength < 300 && tapLength > 0) {
        e.preventDefault();
        if (zoomScale > 1.05) {
          window.handlePdpZoomReset();
        } else {
          zoomScale = 2.0;
          applyZoom();
        }
      }
      lastTap = currentTime;
    });
  }

  // Mobile Sticky Bar Trigger (Liquid Glass Surface .is-visible)
  function setupMobileSticky() {
    var stickyBar = document.getElementById("pdp-mobile-sticky-bar");
    if (!stickyBar) return;

    function updateStickyBar() {
      if (window.scrollY > 450) {
        stickyBar.classList.add("is-visible");
      } else {
        stickyBar.classList.remove("is-visible");
      }
    }

    window.addEventListener("scroll", updateStickyBar, { passive: true });
    updateStickyBar();
  }

  // Modal Functions (Unified Section 12 Modal Pattern)
  window.openPdpQuoteModal = function() {
    var modal = document.getElementById("pdp-quote-modal");
    if (modal) {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  };

  window.closePdpQuoteModal = function() {
    var modal = document.getElementById("pdp-quote-modal");
    if (modal) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  };

  function setupQuoteModal() {
    var modal = document.getElementById("pdp-quote-modal");
    if (modal) {
      modal.addEventListener("click", function(e) {
        if (e.target === modal) window.closePdpQuoteModal();
      });
      window.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
          window.closePdpQuoteModal();
        }
      });
    }
  }

  
    ${escapeHtml.toString()}

  ${decodeEntities.toString()}

  ${extractLegacyData.toString()}

  ${getTabSections.toString()}

  ${renderTabBarHtml.toString()}

  ${renderZone2Html.toString()}

  function setupTabBarInteractions() {
    var tabsContainer = document.getElementById("pdp-tabs-container");
    if (!tabsContainer || tabsContainer._hasInteractions) return;
    tabsContainer._hasInteractions = true;

    tabsContainer.addEventListener("click", function(e) {
      var pill = e.target.closest(".pdp-tab-pill");
      if (!pill) return;
      var secId = pill.getAttribute("data-section");
      if (secId) window.scrollToPdpSection(secId);
    });

    tabsContainer.addEventListener("mouseover", function(e) {
      var pill = e.target.closest(".pdp-tab-pill");
      if (!pill) return;
      if (pill.getAttribute("data-active") !== "true") {
        pill.style.borderColor = "rgba(42, 90, 69, 0.4)";
        pill.style.color = "#2A5A45";
      }
    });

    tabsContainer.addEventListener("mouseout", function(e) {
      var pill = e.target.closest(".pdp-tab-pill");
      if (!pill) return;
      if (pill.getAttribute("data-active") !== "true") {
        pill.style.borderColor = "rgba(42, 90, 69, 0.2)";
        pill.style.color = "#17362B";
      }
    });
  }

  function getStickyTabOffset() {
    var stickyBar = document.getElementById("pdp-sticky-tab-bar");
    var header = document.getElementById("site-header");
    var headerH = header ? header.getBoundingClientRect().height : 68;
    var barH = stickyBar ? stickyBar.getBoundingClientRect().height : 64;
    return headerH + barH + 16;
  }

  window.scrollToPdpSection = function(id) {
    var el = document.getElementById(id);
    if (el) {
      var topOffset = getStickyTabOffset();
      var elementPosition = el.getBoundingClientRect().top;
      var offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window._pdpClickLockUntil = Date.now() + 700;
      window.setActivePdpTab(id);
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth"
      });
    }
  };

  window.setActivePdpTab = function(activeId) {
    var pills = document.querySelectorAll(".pdp-tab-pill");
    pills.forEach(function(pill) {
      var isActive = pill.getAttribute("data-section") === activeId;
      pill.setAttribute("data-active", isActive ? "true" : "false");
      if (isActive) {
        pill.style.backgroundColor = "#2A5A45";
        pill.style.backgroundImage = "linear-gradient(#2A5A45, #2A5A45)";
        pill.style.color = "#FFFFFF";
        pill.style.border = "1px solid #2A5A45";
        pill.style.boxShadow = "0 1px 3px rgba(23, 54, 43, 0.08)";
      } else {
        pill.style.backgroundColor = "rgba(255, 255, 255, 0.85)";
        pill.style.backgroundImage = "none";
        pill.style.color = "#17362B";
        pill.style.border = "1px solid rgba(42, 90, 69, 0.2)";
        pill.style.boxShadow = "none";
      }
    });
  };

  function setupTabScrollListener(sections) {
    if (window._pdpScrollHandler) {
      window.removeEventListener("scroll", window._pdpScrollHandler);
    }
    window._pdpScrollHandler = function() {
      if (window._pdpClickLockUntil && Date.now() < window._pdpClickLockUntil) return;
      if (!sections || !sections.length) return;

      var threshold = getStickyTabOffset() + 24;
      var activeId = sections[0].id;

      // Pick the last section whose top has reached or passed the sticky tab bar line
      for (var i = 0; i < sections.length; i++) {
        var el = document.getElementById(sections[i].id);
        if (!el) continue;
        var rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          activeId = sections[i].id;
        }
      }

      // If scrolled to the very bottom of the page, activate the last visible section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        var lastEl = document.getElementById(sections[sections.length - 1].id);
        if (lastEl && lastEl.getBoundingClientRect().top < window.innerHeight * 0.75) {
          activeId = sections[sections.length - 1].id;
        }
      }

      window.setActivePdpTab(activeId);
    };
    window.addEventListener("scroll", window._pdpScrollHandler, { passive: true });
    window._pdpScrollHandler();
  }

  document.addEventListener("DOMContentLoaded", initPage);
})();
</script>
`;

    const extraHead = `
<style>
.pdp-spec-grid-row {
  display: grid;
  grid-template-columns: minmax(160px, 220px) 1fr;
  column-gap: 32px;
  align-items: baseline;
}
@media (max-width: 640px) {
  .pdp-spec-grid-row {
    grid-template-columns: 1fr;
    row-gap: 4px;
    column-gap: 0;
  }
  #pdp-zone-2 > section > div {
    padding: 20px 18px !important;
    border-radius: 10px !important;
  }
}
#pdp-tabs-container::-webkit-scrollbar {
  display: none;
}
</style>
`;

  return renderLayout({
    title: `${defaultSku.name} (${defaultSku.botanicalName}) | Pure Botanical Extract`,
    description: `Order ${defaultSku.name} in wholesale & bulk quantities. GC-MS verified purity, direct distillery pricing, custom dropper packaging.`,
    activeNav: 'catalog',
    content: content,
    extraHead: extraHead,
    extraScripts: extraScripts,
  });
}

module.exports = { generateProductDetailPage };
