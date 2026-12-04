/**
 * scripts/pages/packaging_suite.js
 * Generates the complete Packaging Suite pages with 1:1 authentic verbatim content,
 * original layouts, responsive cards, and real image assets matching the original Next.js website.
 */

const { renderLayout, escapeHtml } = require('../site_template.js');

// 1. Data Definitions
const GLASS_FINISHES = [
  {
    name: "Amber Glass",
    desc: "Maximum UV-filtering protection for photosensitive monoterpenes and aromatic volatiles.",
    badge: "Industry Standard",
  },
  {
    name: "Clear Glass",
    desc: "High-clarity optical glass showcasing natural botanical hues and cosmetic clarity.",
    badge: "Cosmetic Grade",
  },
  {
    name: "Matte Finish Glass",
    desc: "Luxury frosted velvet touch finish for premium retail and designer aromatherapy branding.",
    badge: "Luxury Retail",
  },
  {
    name: "Blue & Green Glass",
    desc: "Cobalt Blue and Emerald Green glassware offering tailored aesthetic shelf appeal with UV shielding.",
    badge: "Aesthetic Line",
  },
];

const CAP_OPTIONS = [
  {
    name: "European Dropper Type Dropper",
    desc: "Precision orifice reducer insert allowing controlled drop-by-drop dispensing with tamper-evident seal ring.",
  },
  {
    name: "Calibrated Glass Droppers",
    desc: "Graduated glass pipettes with silicone or rubber bulbs for accurate dosage in serum and therapy use.",
  },
  {
    name: "Sealed Tamper-Evident Caps",
    desc: "Threaded leak-proof closures with breakaway security rings ensuring unadulterated seal integrity.",
  },
  {
    name: "Flip Top Caps",
    desc: "Convenient one-handed opening dispensing caps ideal for carrier oils, massage blends, and floral waters.",
  },
];

const CONTAINER_FORMATS = [
  {
    title: "Aluminum Bottles & Canisters",
    subtitle: "1 Kg, 2 Kg, 5 Kg, 10 Kg, 25 Kg and more",
    image: "images/packaging/aluminum_canisters.jpg",
    desc: "Anodized seamless aluminum canisters engineered specifically for express international freight and precious high-value essential oils, floral absolutes, and aroma chemicals. Features leak-proof plug caps and tamper-evident outer screw seals.",
    badge: "High-Value Distillates",
    color: "#2A5A45",
  },
  {
    title: "HDPE Drums & Barrels",
    subtitle: "5 Kg, 20 Kg, 25 Kg, 50 Kg, 200 Kg (Open Top & Closed Top)",
    image: "images/packaging/hdpe_drums.jpg",
    desc: "Virgin food-grade High-Density Polyethylene (HDPE) industrial drums designed for standard essential oils, cold-pressed base oils, and floral hydrosols. Available in both narrow-mouth tight-head and wide-mouth open-top formats.",
    badge: "Carrier Oils & Hydrosols",
    color: "#2A5A45",
  },
  {
    title: "Steel & GI Export Drums",
    subtitle: "20 Kg, 40 Kg, 200 Kg (Open Top with Narrow Mouth)",
    image: "images/packaging/steel_drums.jpg",
    desc: "Heavy-gauge cold-rolled Galvanized Iron (GI) and epoxy-phenolic lined steel drums built for large-volume maritime consignments and industrial fragrance manufacturing. Fitted with 2-inch and 3/4-inch Bung closures with safety tri-sure seals.",
    badge: "Heavy Industrial Export",
    color: "#2A5A45",
  },
  {
    title: "Glass Dropper Bottles & Retail Sizes",
    subtitle: "10 ml, 20 ml, 50 ml, 100 ml, 200 ml, 500 ml",
    image: "images/packaging/cobalt_droppers.jpg",
    desc: "USP Type III compliant amber, cobalt blue, emerald green, clear, and frosted matte finish glassware with calibrated pipettes, European dropper reducers, and tamper-evident caps for retail and private labeling.",
    badge: "OEM & Private Label",
    color: "#2A5A45",
  },
  {
    title: "PET Bottles & Cosmetic Containers",
    subtitle: "25 ml, 50 ml, 100 ml, 200 ml, 500 ml, 1000 ml",
    image: "images/packaging/pet_bottles.jpg",
    desc: "High-grade shatterproof PET bottles with flip-top caps, fine mist atomizers, and lotion pumps designed for cosmetic carrier oils, massage blends, and floral hydrosols.",
    badge: "Cosmetics & Hydrosols",
    color: "#2A5A45",
  },
];

const BULK_CATEGORIES = [
  {
    title: "Aluminum Bottles & Canisters",
    sizes: "1 Kg, 2 Kg, 5 Kg, 10 Kg, 25 Kg and more",
    desc: "Ideal for high-value floral absolutes, rare essential oils, and supercritical CO2 extracts. Puncture-resistant with food-grade epoxy barrier linings.",
    image: "images/packaging/aluminum_canisters.jpg",
    features: [
      "100% light-proof & vapor-tight seal",
      "Threaded security cap with internal sealing plug",
      "Custom colors, shapes, and finishes available",
    ],
  },
  {
    title: "HDPE Drums & Barrels",
    sizes: "5 kg, 20 Kg, 25 Kg, 50 kg, 200 kg (Open Top & Closed Top)",
    desc: "Virgin food-grade high-density polyethylene drums and 200kg barrels engineered for safe domestic transit and international sea freight.",
    image: "images/packaging/hdpe_drums.jpg",
    features: [
      "Induction heat-sealed foil membrane option",
      "Stackable interlocking bases with carry handles",
      "200kg open top and 200kg closed top barrels",
    ],
  },
  {
    title: "STEEL & GI Drums",
    sizes: "20 Kg, 40 Kg, 200 Kg (Open Top with Narrow Mouth)",
    desc: "Heavy-duty cold-rolled steel and galvanized iron drums with internal epoxy-phenolic coatings for large-volume industrial chemical compatibility.",
    image: "images/packaging/steel_drums.jpg",
    features: [
      "UN-certified heavy gauge steel construction",
      "Dual 2\" and 3/4\" bung closures with nitrile gaskets",
      "Narrow mouth and full removable open top options",
    ],
  },
  {
    title: "Plastic PET Bottles (Retail)",
    sizes: "10 ml, 20 ml, 50 ml, 1 kg, 2 kg and more",
    desc: "Versatile lightweight plastic PET bottles in a wide selection of custom colors for cosmetics, bath products, and floral waters.",
    image: "images/packaging/pet_bottles.jpg",
    features: [
      "Colors: Natural, White, Clear, Blue, Amber, Green, Black, Purple",
      "Variety of shapes, neck sizes, and wall thicknesses",
      "Lightweight and shatterproof for express air shipping",
    ],
  },
];

const POST_SHIPMENT_SERVICES = [
  {
    title: "Shipment Movement Tracking",
    desc: "Complete monitoring of consignment movement at every stage of transit.",
  },
  {
    title: "Timely Documentation",
    desc: "Prompt generation and processing of all essential shipping records and manifests.",
  },
  {
    title: "Country-Specific Documentation Facilitation",
    desc: "Expert facilitation tailored to satisfy destination-specific customs and regulatory requirements.",
  },
  {
    title: "Typical Materials Movement Facilitation",
    desc: "Specialized logistics facilitation for the proper transit of botanical materials and essential oils.",
  },
];

// Helper: Common responsive grid CSS
const PACKAGING_GRID_STYLE = `
<style>
  .packaging-four-col-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;
  }
  @media (max-width: 1024px) {
    .packaging-four-col-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 640px) {
    .packaging-four-col-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
`;

// Helper: Content builder for Packaging Policy page
function buildPackagingPolicyContent() {
  return `
  ${PACKAGING_GRID_STYLE}
  <div style="max-width: 1240px; margin: 0 auto; width: 100%; padding: 0 clamp(16px, 4vw, 48px) 64px; box-sizing: border-box;">

    <!-- Hero Header -->
    <div style="text-align: center; margin-bottom: 44px;">
      <h1 style="font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; font-family: var(--font-lora); color: #17362B; line-height: 1.15; margin-bottom: 16px;">
        Packaging Policy
      </h1>

      <p style="font-size: 1.15rem; color: #496358; max-width: 800px; margin: 0 auto; line-height: 1.7;">
        Complete packaging guidelines: Custom bottling and private labeling process, specialized closures, outer cushion packing, and export container sizes.
      </p>
    </div>

    <!-- SECTION 1: PACKAGING PROCESS (First - exact visual layout from packaging landing page) -->
    <section id="packaging-process" style="scroll-margin-top: 120px; margin-bottom: 36px;">
      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(20px, 3.5vw, 36px); background-color: rgba(255, 255, 255, 0.88); border: 1px solid rgba(42, 90, 69, 0.22); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
        <div style="text-align: center; max-width: 780px; margin: 0 auto 28px;">
          <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-top: 6px;">
            Packaging Process: Custom Bottling &amp; Private Labeling
          </h2>
          <p style="color: #496358; font-size: 1rem; line-height: 1.7; margin-top: 10px;">
            India Essential Oils specializes in customized packaging, commonly called private labeling of oils with dropper facilities. We can pack particular materials in customized bottles, barrels, drums, and containers with or without custom printing according to client specifications.
          </p>
        </div>

        <!-- Visual Glass Dropper Showcase Image -->
        <div style="position: relative; width: 100%; height: 280px; border-radius: 12px; overflow: hidden; margin-bottom: 28px; border: 1px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
          <img src="images/packaging/glass_droppers_showcase.jpg" alt="Luxury Amber, Matte &amp; Clear Glass Dropper Bottles with Pipettes and Outer Box Packaging" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='images/packaging/cobalt_droppers.jpg'">
          <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 16px 24px; background: linear-gradient(to top, rgba(23, 54, 43, 0.85) 0%, rgba(23, 54, 43, 0) 100%); color: white; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 1.1rem; font-weight: 700; font-family: var(--font-lora);">
                Private Label Retail Glass Droppers &amp; Cushion Boxes
              </div>
              <div style="font-size: 0.82rem; color: rgba(255, 255, 255, 0.85); margin-top: 2px;">
                European droppers, calibrated glass pipettes, amber/frosted glassware, and custom printed outer cartons.
              </div>
            </div>
          </div>
        </div>

        <!-- Glass Finishes & Sizes Grid -->
        <div style="margin-bottom: 28px;">
          <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.69 5.66 5.66a8 8 0 1 1-11.31 0z"/></svg> Retail Glass Bottles &mdash; Sizes: 10 ml, 20 ml, 50 ml, 100 ml, 200 ml, 500 ml (also 5 ml, 1 kg, 2 kg)
          </h3>
          <div class="packaging-four-col-grid">
            ${GLASS_FINISHES.map(gf => `
            <div style="padding: 20px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.16);">
              <div style="margin-bottom: 8px;">
                <h4 style="font-weight: 700; font-size: 1.02rem; color: #17362B; line-height: 1.3; margin: 0;">${escapeHtml(gf.name)}</h4>
              </div>
              <p style="font-size: 0.88rem; color: #496358; line-height: 1.6; margin: 0;">${escapeHtml(gf.desc)}</p>
            </div>`).join('')}
          </div>
        </div>

        <!-- Cap & Closure Options -->
        <div style="margin-bottom: 28px;">
          <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg> Precision Cap &amp; Dropper Mechanisms
          </h3>
          <div class="packaging-four-col-grid">
            ${CAP_OPTIONS.map(cap => `
            <div style="padding: 20px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.16);">
              <div style="margin-bottom: 8px;">
                <h4 style="font-weight: 700; font-size: 1.02rem; color: #17362B; line-height: 1.3; margin: 0;">${escapeHtml(cap.name)}</h4>
              </div>
              <p style="font-size: 0.88rem; color: #496358; line-height: 1.6; margin: 0;">${escapeHtml(cap.desc)}</p>
            </div>`).join('')}
          </div>
        </div>

        <!-- Outer Box & Cushion Box Packing — SEPARATELY HIGHLIGHTED -->
        <div style="border-radius: 10px; padding: 24px 28px; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.22); display: flex; gap: 20px; align-items: center; flex-wrap: wrap;">
          <div style="width: 52px; height: 52px; border-radius: 10px; background-color: #2A5A45; color: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7"/><line x1="12" x2="12" y1="22" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
          </div>
          <div style="flex: 1; min-width: 280px;">
            <h3 style="font-size: 1.18rem; font-weight: 700; color: #17362B; margin: 0 0 6px 0;">
              Outer Box &amp; Cushion Box Packing (Gift Packaging Available)
            </h3>
            <p style="font-size: 0.92rem; color: #496358; line-height: 1.65; margin: 0;">
              <strong>Outer Box &amp; Cushion Box Packing:</strong> We provide secondary presentation boxes, rigid protective outer cartons, and specialized cushion box packing engineered to absorb mechanical vibrations and impact forces during long-distance domestic and international transit. Custom gift packaging and presentation kits are also designed upon request.
            </p>
          </div>
        </div>

      </div>
    </section>

    <!-- SECTION 2: PACKAGING SIZES (Second) -->
    <section id="packaging-sizes" style="scroll-margin-top: 120px; margin-bottom: 32px;">
      <div style="text-align: center; margin-bottom: 28px;">
        <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-top: 6px;">
          Packaging Sizes: Oils, Oleoresins &amp; Floral Waters
        </h2>
        <p style="color: #496358; font-size: 1rem; line-height: 1.7; margin-top: 10px; max-width: 780px; margin: 10px auto 0;">
          Standard UN-certified international export packaging formats engineered for maximum transit safety and volatile compound integrity.
        </p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 500px), 1fr)); gap: 24px; margin-bottom: 24px;">
        ${CONTAINER_FORMATS.map(format => `
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 24px; background-color: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <!-- Visual Container Reference Image -->
            <div style="position: relative; width: 100%; height: 260px; border-radius: 10px; overflow: hidden; margin-bottom: 18px; border: 1px solid rgba(42, 90, 69, 0.16); background: linear-gradient(135deg, #F5F6F2 0%, #E2EDE7 100%); box-shadow: none;">
              <img src="${format.image}" alt="${escapeHtml(format.title)}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='essential_oil_bottle.jpg'">
              <div style="position: absolute; top: 12px; right: 12px; background-color: rgba(23, 54, 43, 0.75); color: #FFFFFF; font-size: 0.72rem; font-weight: 700; padding: 4px 12px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">
                ${escapeHtml(format.badge)}
              </div>
            </div>

            <div style="margin-bottom: 10px;">
              <h3 style="font-size: 1.35rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 0 0 4px 0;">
                ${escapeHtml(format.title)}
              </h3>
              <span style="font-size: 0.9rem; font-weight: 700; color: ${format.color};">
                ${escapeHtml(format.subtitle)}
              </span>
            </div>

            <p style="font-size: 0.95rem; color: #2A473C; line-height: 1.7; margin: 0;">
              ${escapeHtml(format.desc)}
            </p>
          </div>
        </div>`).join('')}
      </div>

      <!-- Nitrogen Capping Section -->
      <div class="liquid-glass-elevated" style="border-radius: 10px; padding: 24px 28px; background-color: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.22);">
        <h3 style="font-size: 1.3rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 8px;">
          Nitrogen Capping for Oxidation-Sensitive Oils
        </h3>
        <p style="font-size: 0.98rem; color: #496358; line-height: 1.7; margin: 0;">
          On special request, we perform inert gas nitrogen purging before final closure sealing. This process displaces atmospheric oxygen from the container headspace, protecting delicate citrus monoterpenes and unrefined polyunsaturated carrier oils against oxidative rancidity throughout long-distance international shipment.
        </p>
      </div>
    </section>

    <!-- Section Navigation Strip -->
    <div class="liquid-glass-elevated" style="border-radius: 10px; padding: 20px 28px; background-color: rgba(255, 255, 255, 0.9); border: 1px solid rgba(42, 90, 69, 0.22); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
      <div>
        <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin: 0;">
          Shipment Policy &bull; 48h Order Dispatch
        </h3>
      </div>

      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <a href="packaging-shipment-policy.html" class="btn-vibrant-primary" style="padding: 10px 22px; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 0.88rem; display: inline-flex; align-items: center; gap: 6px;">
          Shipment Policy <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>
    </div>

  </div>`;
}

// 2. Generate all pages in the Packaging Suite
function generatePackagingSuite() {
  const pages = {};

  // ─────────────────────────────────────────────────────────────────────────
  // A. packaging.html (Main Packaging Hub)
  // ─────────────────────────────────────────────────────────────────────────
  const stats = [
    { value: "10ml–500ml", label: "Amber, Clear & Matte Glassware" },
    { value: "1kg–25kg", label: "Aluminum Bottles & Canisters" },
    { value: "20kg–200kg", label: "HDPE & Steel GI Export Drums" },
    { value: "48 Hours", label: "Standard Prompt Order Dispatch" },
  ];

  pages['packaging.html'] = renderLayout({
    title: "Packaging & OEM Private Label Solutions | India Essential Oils",
    description: "Explore our climate-controlled packaging suites: amber, clear, and matte finish glass bottles (10ml–500ml), European droppers, glass pipettes, sealed caps, aluminum canisters (1kg–25kg), HDPE/Steel drums (20kg–200kg), outer cushion box packing, and 48-hour prompt dispatch.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none; font-weight: 600;">Home</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <span style="color: #17362B; font-weight: 700;">Packaging</span>`,
    content: `
    <div style="max-width: 1240px; margin: 0 auto; width: 100%; padding: 0 clamp(16px, 4vw, 48px) 64px; box-sizing: border-box;">
      
      <!-- Hero Section -->
      <section style="text-align: center; margin-bottom: 56px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin-bottom: 20px;">
          Climate-Controlled Packaging Suites<br />&amp; Private Labeling
        </h1>

        <p style="font-size: 1.12rem; color: #496358; max-width: 860px; margin: 0 auto 28px; line-height: 1.75;">
          India Essential Oils is compliant with climate-controlled packaging suites where oils are packaged or repackaged under strict quality control. Our location is equipped with state-of-the-art packing technologies to keep contents clean, fresh, and safe with specialized protection against vibrations, temperature variations, and compression during transportation across India and overseas.
        </p>

        <div class="packaging-hero-actions" style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-bottom: 36px;">
          <a href="catalog/India-Essential-Oils-Botanical-Catalog-September-2026.pdf" download="India-Essential-Oils-Botanical-Catalog-September-2026.pdf" class="btn-vibrant-primary" style="padding: 14px 28px; border-radius: 8px; font-weight: 700; font-size: 0.95rem; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download Botanical Catalog (PDF/Spec)
          </a>
          <a href="contact.html" class="liquid-glass-pill" style="padding: 14px 28px; border-radius: 8px; font-weight: 700; font-size: 0.95rem; text-decoration: none; color: #2A5A45; background-color: rgba(42, 90, 69, 0.1); border: 1px solid rgba(42, 90, 69, 0.25); display: inline-flex; align-items: center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
            Contact Us
          </a>
        </div>

        <!-- Stats Bar -->
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 24px 32px; background-color: rgba(255, 255, 255, 0.85); border: 1px solid rgba(42, 90, 69, 0.2); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 24px; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
          ${stats.map(s => `
          <div style="text-align: center;">
            <div style="font-size: clamp(1.5rem, 2.5vw, 2rem); font-weight: 700; color: #2A5A45; line-height: 1.2;">
              ${escapeHtml(s.value)}
            </div>
            <div style="font-size: 0.85rem; color: #496358; font-weight: 600; margin-top: 4px;">
              ${escapeHtml(s.label)}
            </div>
          </div>`).join('')}
        </div>
      </section>

      <!-- Section 1: Packaging Process -->
      <section id="packaging-process" style="scroll-margin-top: 120px; margin-bottom: 64px;">
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 44px; background-color: rgba(255, 255, 255, 0.88); border: 1px solid rgba(42, 90, 69, 0.22); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
          <div style="text-align: center; max-width: 780px; margin: 0 auto 36px;">
            <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-top: 6px;">
              Packaging Process: Custom Bottling &amp; Private Labeling
            </h2>
            <p style="color: #496358; font-size: 1rem; line-height: 1.7; margin-top: 12px;">
              India Essential Oils specializes in customized packaging, commonly called private labeling of oils with dropper facilities. We can pack particular materials in customized bottles, barrels, drums, and containers with or without custom printing according to client specifications.
            </p>
          </div>

          <!-- Showcase Image -->
          <div style="position: relative; width: 100%; height: 280px; border-radius: 12px; overflow: hidden; margin-bottom: 36px; border: 1px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
            <img src="images/packaging/glass_droppers_showcase.jpg" alt="Luxury Amber, Matte &amp; Clear Glass Dropper Bottles with Pipettes and Outer Box Packaging" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='images/packaging/cobalt_droppers.jpg'">
            <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 16px 24px; background: linear-gradient(to top, rgba(23, 54, 43, 0.85) 0%, rgba(23, 54, 43, 0) 100%); color: white;">
              <div style="font-size: 1.1rem; font-weight: 700; font-family: var(--font-lora);">
                Private Label Retail Glass Droppers &amp; Cushion Boxes
              </div>
              <div style="font-size: 0.82rem; color: rgba(255, 255, 255, 0.85); margin-top: 2px;">
                European droppers, calibrated glass pipettes, amber/frosted glassware, and custom printed outer cartons.
              </div>
            </div>
          </div>

          <!-- Glass Finishes & Sizes Grid -->
          <div style="margin-bottom: 36px;">
            <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.69 5.66 5.66a8 8 0 1 1-11.31 0z"/></svg> Retail Glass Bottles &mdash; Sizes: 10 ml, 20 ml, 50 ml, 100 ml, 200 ml, 500 ml (also 5 ml, 1 kg, 2 kg)
            </h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 18px;">
              ${GLASS_FINISHES.map(gf => `
              <div style="padding: 24px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.16);">
                <div style="margin-bottom: 10px;">
                  <h4 style="font-weight: 700; font-size: 1.05rem; color: #17362B; line-height: 1.3; margin: 0;">${escapeHtml(gf.name)}</h4>
                </div>
                <p style="font-size: 0.88rem; color: #496358; line-height: 1.6; margin: 0;">${escapeHtml(gf.desc)}</p>
              </div>`).join('')}
            </div>
          </div>

          <!-- Cap & Closure Options -->
          <div style="margin-bottom: 36px;">
            <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg> Precision Cap &amp; Dropper Mechanisms
            </h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 18px;">
              ${CAP_OPTIONS.map(cap => `
              <div style="padding: 24px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.16);">
                <div style="margin-bottom: 10px;">
                  <h4 style="font-weight: 700; font-size: 1.05rem; color: #17362B; line-height: 1.3; margin: 0;">${escapeHtml(cap.name)}</h4>
                </div>
                <p style="font-size: 0.88rem; color: #496358; line-height: 1.6; margin: 0;">${escapeHtml(cap.desc)}</p>
              </div>`).join('')}
            </div>
          </div>

          <!-- Outer Box & Cushion Box Packing -->
          <div style="border-radius: 12px; padding: 32px; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.22); display: flex; gap: 24px; align-items: center; flex-wrap: wrap;">
            <div style="width: 60px; height: 60px; border-radius: 10px; background-color: #2A5A45; color: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7"/><line x1="12" x2="12" y1="22" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
            </div>
            <div style="flex: 1; min-width: 280px;">
              <h3 style="font-size: 1.25rem; font-weight: 700; color: #17362B; margin: 0 0 8px 0;">
                Outer Box &amp; Cushion Box Packing (Gift Packaging Available)
              </h3>
              <p style="font-size: 0.92rem; color: #496358; line-height: 1.65; margin: 0;">
                <strong>Outer Box &amp; Cushion Box Packing:</strong> We provide secondary presentation boxes, rigid protective outer cartons, and specialized cushion box packing engineered to absorb mechanical vibrations and impact forces during long-distance domestic and international transit. Custom gift packaging and presentation kits are also designed upon request.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 2: Packaging Sizes -->
      <section id="packaging-sizes" style="scroll-margin-top: 120px; margin-bottom: 64px;">
        <div style="text-align: center; margin-bottom: 40px;">
          <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-top: 6px;">
            Packaging Sizes: Oils, Oleoresins &amp; Floral Waters
          </h2>
          <p style="color: #496358; font-size: 1rem; line-height: 1.7; margin-top: 12px; max-width: 780px; margin: 12px auto 0;">
            Standard UN-certified international export packaging formats engineered for aromatic chemical compatibility, zero permeation, and safe maritime or air cargo transport.
          </p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 500px), 1fr)); gap: 32px; margin-bottom: 48px;">
          ${BULK_CATEGORIES.map(item => `
          <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 28px; background-color: rgba(255, 255, 255, 0.92); border: 1px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="position: relative; width: 100%; height: 260px; border-radius: 10px; overflow: hidden; margin-bottom: 20px; border: 1px solid rgba(42, 90, 69, 0.14); background: linear-gradient(135deg, #F5F6F2 0%, #E2EDE7 100%);">
                <img src="${item.image}" alt="${escapeHtml(item.title)}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='essential_oil_bottle.jpg'">
              </div>

              <div style="margin-bottom: 12px;">
                <h3 style="font-family: var(--font-lora); font-size: 1.25rem; font-weight: 700; color: #17362B; margin: 0 0 4px 0;">
                  ${escapeHtml(item.title)}
                </h3>
                <span style="font-size: 0.8rem; font-weight: 700; color: #2A5A45;">
                  ${escapeHtml(item.sizes)}
                </span>
              </div>

              <p style="color: #496358; line-height: 1.65; font-size: 0.92rem; margin: 0 0 20px 0;">
                ${escapeHtml(item.desc)}
              </p>
            </div>

            <div style="border-top: 1px solid rgba(42, 90, 69, 0.12); padding-top: 16px;">
              <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px;">
                ${item.features.map(f => `
                <li style="display: flex; align-items: center; gap: 10px; font-size: 0.86rem; color: #17362B; font-weight: 500;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>${escapeHtml(f)}</span>
                </li>`).join('')}
              </ul>
            </div>
          </div>`).join('')}
        </div>

        <!-- Nitrogen Capping Callout -->
        <div class="liquid-glass-elevated" style="margin-top: 28px; border-radius: 10px; padding: 20px 28px; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.2); display: flex; align-items: center; gap: 16px;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>
          <div>
            <strong style="color: #2A5A45; font-size: 0.95rem;">Specialized Nitrogen Capping:</strong>
            <span style="color: #496358; font-size: 0.9rem; margin-left: 6px;">
              We offer ultra-pure Nitrogen capping for specific oils on special requests to purge atmospheric oxygen from container headspaces and prevent oxidation during overseas shipping.
            </span>
          </div>
        </div>
      </section>

      <!-- Section 3: Shipment Policy & 48-Hour Order Dispatch -->
      <section id="shipment-policy" style="scroll-margin-top: 120px; margin-bottom: 64px;">
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 4vw, 44px); background-color: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
          <div style="text-align: center; max-width: 780px; margin: 0 auto 36px;">
            <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-top: 6px;">
              Shipment Policy &amp; Prompt 48-Hour Order Dispatch
            </h2>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 500px), 1fr)); gap: 32px;">
            <div style="background-color: #F5F6F2; border-radius: 12px; padding: 32px; border: 1px solid rgba(42, 90, 69, 0.15); display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 14px;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin: 0;">
                    Worldwide Export Destination Coverage
                  </h3>
                </div>
                <p style="color: #496358; font-size: 0.92rem; line-height: 1.7; margin: 0 0 16px 0;">
                  India Essential Oils considers shipping as one of the most vital functions (representing 5–20% of the total business cost). We have direct tie-ups with all major shipping lines and reputed clearing agents to provide the best shipping rates globally.
                </p>
                <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
                  <div style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; color: #17362B; font-weight: 600;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>Major Sea Ports &amp; Air Hubs worldwide</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; color: #17362B; font-weight: 600;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>Dangerous Goods &amp; Flammable Liquids handling</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; color: #17362B; font-weight: 600;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>Custom export dossiers &amp; Phytosanitary certificates</span>
                  </div>
                </div>
              </div>
              <a href="packaging-shipment-policy.html" class="liquid-glass-pill" style="padding: 12px 20px; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 0.86rem; color: #2A5A45; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.2); display: inline-flex; align-items: center; justify-content: center; gap: 6px;">
                Learn More About Air &amp; Ocean Logistics <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
            </div>

            <div style="background-color: #F5F6F2; border-radius: 12px; padding: 32px; border: 1px solid rgba(42, 90, 69, 0.15); display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 14px;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin: 0;">
                    Prompt Delivery Period &mdash; Dispatch in 48 Hours
                  </h3>
                </div>
                <p style="color: #496358; font-size: 0.92rem; line-height: 1.7; margin: 0 0 14px 0;">
                  Our specialty is promptness in service. We maintain substantial bulk stocks of regular products in our warehouse to enable standard orders to be dispatched swiftly.
                </p>
                <div style="padding: 16px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.18); margin-bottom: 16px;">
                  <span style="font-size: 0.95rem; font-weight: 700; color: #2A5A45; display: inline-flex; align-items: center; gap: 6px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                    <span>48-Hour Standard Order Dispatch</span>
                  </span>
                  <p style="font-size: 0.84rem; color: #496358; margin: 4px 0 0 0; line-height: 1.5;">
                    We usually dispatch all standard orders within 48 hours of payment confirmation, unless custom packaging or urgent priority schedules apply.
                  </p>
                </div>
              </div>
              <a href="packaging-shipment-policy.html" class="btn-vibrant-primary" style="padding: 12px 20px; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 0.86rem; display: inline-flex; align-items: center; justify-content: center; gap: 6px;">
                View Full Shipment Policy <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Commercial Packaging Quotation CTA -->
      <section style="border-radius: 12px; padding: clamp(28px, 4vw, 48px); background: #17362B; color: white; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 32px; box-shadow: 0 4px 20px rgba(23, 54, 43, 0.14); border: 1px solid rgba(255, 255, 255, 0.15);">
        <div style="max-width: 640px;">
          <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; font-family: var(--font-lora); color: white; line-height: 1.2; margin: 0 0 12px 0;">
            Request Custom Packaging &amp; Volume Pricing
          </h2>
          <p style="color: rgba(255, 255, 255, 0.82); font-size: 1rem; line-height: 1.6; margin: 0;">
            Connect with our packaging engineers for custom dropper bottle sampling, cushion box outer packing, and direct factory drum pricing.
          </p>
        </div>

        <div style="display: flex; gap: 14px; flex-wrap: wrap;">
          <a href="contact.html" class="btn-vibrant-primary" style="padding: 16px 32px; border-radius: 8px; font-weight: 700; font-size: 1rem; text-decoration: none; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
            Contact Us <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
          <a href="tel:+918043807715" style="padding: 16px 28px; border-radius: 8px; font-weight: 600; font-size: 1rem; text-decoration: none; color: white; background-color: rgba(255, 255, 255, 0.12); border: 1px solid rgba(255, 255, 255, 0.25); display: inline-flex; align-items: center; gap: 8px; transition: background 0.2s;">
            Call (+91 8043807715)
          </a>
        </div>
      </section>

    </div>`
  });

  // ─────────────────────────────────────────────────────────────────────────
  // B. packaging-policy.html (Exact replica of Next.js /packaging/packaging-policy)
  // ─────────────────────────────────────────────────────────────────────────
  pages['packaging-policy.html'] = renderLayout({
    title: "Packaging Policy | India Essential Oils",
    description: "Comprehensive packaging policy: Custom bottling, private labeling, amber/clear glassware, precision droppers, outer cushion packing, and export container sizing.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none; font-weight: 600;">Home</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <a href="packaging.html" style="color: #2A5A45; text-decoration: none; font-weight: 600;">Packaging</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <span style="color: #17362B; font-weight: 700;">Packaging Policy</span>`,
    content: buildPackagingPolicyContent()
  });

  // ─────────────────────────────────────────────────────────────────────────
  // C. packaging-sizes.html (Redirect alias to packaging-policy.html#packaging-sizes)
  // ─────────────────────────────────────────────────────────────────────────
  pages['packaging-sizes.html'] = renderLayout({
    title: "Packaging Sizes: Oils, Oleoresins & Floral Waters | India Essential Oils",
    description: "Standard UN-certified international export packaging formats: Aluminum canisters, HDPE drums, and heavy-duty steel export drums.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none; font-weight: 600;">Home</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <a href="packaging.html" style="color: #2A5A45; text-decoration: none; font-weight: 600;">Packaging</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <span style="color: #17362B; font-weight: 700;">Packaging Sizes</span>`,
    content: buildPackagingPolicyContent()
  });

  // ─────────────────────────────────────────────────────────────────────────
  // D. packaging-process.html (Redirect alias to packaging-policy.html#packaging-process)
  // ─────────────────────────────────────────────────────────────────────────
  pages['packaging-process.html'] = renderLayout({
    title: "Packaging Process: Custom Bottling & Private Labeling | India Essential Oils",
    description: "Turnkey private label bottling: amber/matte glass droppers, European reducers, calibrated pipettes, and outer cushion box packing.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none; font-weight: 600;">Home</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <a href="packaging.html" style="color: #2A5A45; text-decoration: none; font-weight: 600;">Packaging</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <span style="color: #17362B; font-weight: 700;">Packaging Process</span>`,
    content: buildPackagingPolicyContent()
  });

  // ─────────────────────────────────────────────────────────────────────────
  // E. packaging-shipment-policy.html (Exact replica of Next.js /packaging/shipment-policy)
  // ─────────────────────────────────────────────────────────────────────────
  pages['packaging-shipment-policy.html'] = renderLayout({
    title: "Shipment Policy | India Essential Oils",
    description: "India Essential Oils considers shipping as one of the most vital functions. Guaranteed 48-hour order dispatch, best global shipping rates, and complete post-shipment tracking.",
    breadcrumbs: `<a href="index.html" style="color: #17362B; text-decoration: none; font-weight: 600;">Home</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5B7368" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <a href="packaging.html" style="color: #17362B; text-decoration: none; font-weight: 600;">Packaging</a> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5B7368" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin: 0 4px;"><path d="m9 18 6-6-6-6"/></svg> <span style="color: #17362B; font-weight: 700;">Shipment Policy</span>`,
    content: `
    <div style="max-width: 1140px; margin: 0 auto; width: 100%; padding: 0 clamp(16px, 4vw, 48px) 64px; box-sizing: border-box;">

      <!-- Hero Header -->
      <div style="text-align: center; margin-bottom: 36px;">
        <h1 style="font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; font-family: var(--font-lora); color: #17362B; line-height: 1.15; margin-bottom: 16px;">
          Shipment Policy
        </h1>

        <p style="font-size: 1.15rem; color: #496358; max-width: 820px; margin: 0 auto; line-height: 1.7;">
          Timely and economical shipment movement is as important as quality. Guaranteed 48-hour order dispatch, best global shipping rates, and complete post-shipment tracking.
        </p>
      </div>

      <!-- Vital Function Highlight Banner -->
      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 4vw, 36px); background-color: rgba(255, 255, 255, 0.95); border: 1.5px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); margin-bottom: 32px; display: flex; align-items: center; gap: 24px; flex-wrap: wrap;">
        <div style="width: 60px; height: 60px; border-radius: 10px; background-color: rgba(42, 90, 69, 0.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
        </div>

        <div style="flex: 1; min-width: 280px;">
          <h2 style="font-size: 1.45rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 0 0 8px 0;">
            Shipping as a Vital Business Function
          </h2>
          <p style="font-size: 1.02rem; color: #17362B; line-height: 1.75; margin: 0;">
            India Essential Oils considers Shipping as one of the most vital functions. Shipping represents <strong>5–20% of the total cost</strong> of any business. Timely and economical shipment movement is as important as quality.
          </p>
        </div>
      </div>

      <!-- Main Shipment Pillars Grid -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 520px), 1fr)); gap: 28px; margin-bottom: 36px;">

        <!-- Pillar 1: 48-Hour Order Dispatch -->
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 3.5vw, 36px); background-color: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
              <div style="width: 48px; height: 48px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <h2 style="font-size: 1.35rem; font-weight: 700; color: #17362B; margin: 0;">
                Prompt Delivery Period &mdash; Dispatch in 48 Hours
              </h2>
            </div>

            <p style="font-size: 0.98rem; color: #17362B; line-height: 1.75; margin-bottom: 18px;">
              Our specialty is promptness in service. We maintain substantial bulk stocks of regular products in our climate-controlled warehouse, which enables us to dispatch standard orders within 48 hours of payment confirmation, unless custom packaging or urgent priority schedules apply.
            </p>

            <div style="padding: 16px 20px; border-radius: 10px; background-color: rgba(42, 90, 69, 0.06); border: 1px solid rgba(42, 90, 69, 0.16); display: flex; align-items: center; gap: 12px;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              <div>
                <span style="font-size: 0.92rem; font-weight: 700; color: #17362B;">
                  48-Hour Standard Order Dispatch
                </span>
                <p style="font-size: 0.84rem; color: #496358; margin: 2px 0 0 0; line-height: 1.4;">
                  Standard wholesale orders are packed and dispatched within 48 hours of payment.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Pillar 2: Best Shipping Rates & Direct Tie-Ups -->
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 3.5vw, 36px); background-color: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
              <div style="width: 48px; height: 48px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21a2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>
              </div>
              <h2 style="font-size: 1.35rem; font-weight: 700; color: #17362B; margin: 0;">
                Best Shipping Rates Worldwide
              </h2>
            </div>

            <p style="font-size: 0.98rem; color: #17362B; line-height: 1.75; margin-bottom: 18px;">
              India Essential Oils offers one of the best shipping rates for all major destinations of the world. We have direct tie-ups with major shipping lines and reputed Clearing House agents to guarantee economical and timely shipment movement.
            </p>

            <div style="display: flex; flex-direction: column; gap: 10px;">
              <div style="display: flex; align-items: center; gap: 10px; font-size: 0.9rem; color: #17362B;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                <span>Direct tie-ups with major global shipping lines</span>
              </div>
              <div style="display: flex; align-items: center; gap: 10px; font-size: 0.9rem; color: #17362B;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                <span>Partnerships with reputed Clearing House agents</span>
              </div>
              <div style="display: flex; align-items: center; gap: 10px; font-size: 0.9rem; color: #17362B;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                <span>Best freight rates negotiated for all major world destinations</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Section: Best Post Shipment Services -->
      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 4vw, 40px); background-color: rgba(255, 255, 255, 0.95); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); margin-bottom: 36px;">
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 14px;">
          <div style="width: 48px; height: 48px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m3 15 2 2 4-4"/></svg>
          </div>
          <h2 style="font-size: 1.45rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 0;">
            Best Post Shipment Services
          </h2>
        </div>

        <p style="font-size: 1.02rem; color: #17362B; line-height: 1.75; max-width: 860px; margin-bottom: 24px;">
          India Essential Oils offers the best Post Shipment services to ensure smooth, compliant, and transparent movement for every consignment:
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 460px), 1fr)); gap: 20px;">
          ${POST_SHIPMENT_SERVICES.map(srv => `
          <div style="padding: 24px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.14); display: flex; flex-direction: column; justify-content: flex-start;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              <h3 style="font-size: 1.02rem; font-weight: 700; color: #17362B; margin: 0;">
                ${escapeHtml(srv.title)}
              </h3>
            </div>
            <p style="font-size: 0.9rem; color: #496358; line-height: 1.65; margin: 0; padding-left: 28px;">
              ${escapeHtml(srv.desc)}
            </p>
          </div>`).join('')}
        </div>
      </div>

      <!-- Section: Customer Care Tracking -->
      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 4vw, 36px); background-color: rgba(255, 255, 255, 0.95); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); margin-bottom: 48px; display: flex; align-items: center; gap: 24px; flex-wrap: wrap;">
        <div style="width: 56px; height: 56px; border-radius: 10px; background-color: rgba(42, 90, 69, 0.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>
        </div>

        <div style="flex: 1; min-width: 280px;">
          <h2 style="font-size: 1.35rem; font-weight: 700; color: #17362B; margin: 0 0 8px 0;">
            Customer Care Executive Tracking
          </h2>
          <p style="font-size: 1.02rem; color: #17362B; line-height: 1.75; margin: 0;">
            Our Customer Care Executive keeps complete tracking of all the shipments at different point of time and keeps customers abreast of all movements.
          </p>
        </div>
      </div>

      <!-- Section Navigation Strip -->
      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background-color: rgba(255, 255, 255, 0.9); border: 1px solid rgba(42, 90, 69, 0.22); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
        <div>
          <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin: 0;">
            Packaging Policy &bull; Export Drums &amp; Canisters
          </h3>
          <p style="font-size: 0.88rem; color: #496358; margin: 4px 0 0 0;">
            Learn about our heavy-duty export containers, retail packaging, and customized private labeling.
          </p>
        </div>

        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="packaging-policy.html" class="btn-vibrant-primary" style="padding: 12px 24px; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 0.88rem; display: inline-flex; align-items: center; gap: 6px;">
            Packaging Policy <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>
      </div>

    </div>`
  });

  return pages;
}

module.exports = { generatePackagingSuite };
