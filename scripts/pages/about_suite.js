/**
 * scripts/pages/about_suite.js
 * Generates the complete 7 pages of the About Suite with authentic verbatim content,
 * original layouts, responsive cards, and real image assets.
 */

const { renderLayout, escapeHtml } = require('../site_template.js');
const { COMPANY_INFO } = require('../../js/company-data.js');

// Navigation Tabs for About Suite
function renderAboutNavTabs(currentSlug) {
  const tabs = [
    { slug: 'about', label: 'Overview', href: 'about.html' },
    { slug: 'profile', label: 'Company Profile', href: 'about-profile.html' },
    { slug: 'why-us', label: 'Why Us', href: 'about-why-us.html' },
    { slug: 'trust', label: "Trust We've Built", href: 'about-trust-we-built.html' },
    { slug: 'industries', label: 'Industries We Serve', href: 'about-industries-we-serve.html' },
    { slug: 'countries', label: 'Countries We Serve', href: 'about-countries-we-serve.html' },
    { slug: 'how-to-order', label: 'How to Order', href: 'about-how-to-order.html' },
  ];

  return `
  <div style="display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 40px;">
    ${tabs.map(t => {
      const isActive = currentSlug === t.slug;
      return `<a href="${t.href}" style="padding: 8px 18px; border-radius: 8px; text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: all 0.2s ease; ${isActive ? 'background: #2A5A45; color: #FFFFFF; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);' : 'background: #F5F6F2; color: #496358; border: 1px solid #E2EDE7;'}">${t.label}</a>`;
    }).join('')}
  </div>`;
}

// 4 Trust Pillars
const TRUST_PILLARS = [
  {
    title: "Established in the Industry",
    subtitle: "95% Buyer Retention & 90% Repeat Orders",
    desc: "As a premier division of Mother Herbs Pvt. Ltd., we have built an enduring global reputation supplying 100% Pure & Natural Essential Oils and Oleoresins to corporate clients and international formulators worldwide.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  },
  {
    title: "Dynamic in Nature",
    subtitle: "Advanced Extraction & Trained Technical Team",
    desc: "We operate on the solid foundation of the latest extraction technologies and state-of-the-art distillation equipment, supported by an agile team of highly qualified, well-trained chemists and process engineers.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
  },
  {
    title: "Adapting to Changing Markets",
    subtitle: "Continuous R&D & Custom Regional Cultivation",
    desc: "Our industrial R&D team strives daily for process up-gradation, product improvisation, and development of new botanical lines. We identify optimal micro-climates and promote customized cultivation in specified areas as per customer requirements.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  },
  {
    title: "Providing Uncompromising Quality",
    subtitle: "Farm-to-Factory Potency & Dual GC-MS Verification",
    desc: "We monitor raw materials from field to factory to protect active ingredient potency, guide farmers on approved eco-friendly agricultural practices, and verify every batch with dual GC-MS chromatography and accredited ISO/GMP certifications.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  },
];

// 5 Industries We Serve
const INDUSTRIES = [
  {
    title: "Cosmetics & Personal Care",
    subtitle: "Clean Beauty, Skincare & Luxury Formulations",
    desc: "We supply cold-pressed virgin carrier oils, floral hydrosols, and therapeutic essential oils with low peroxide values and high fatty acid profiles. Perfect for anti-aging serums, body butters, haircare oils, and clean label beauty ranges.",
    image: "images/industries/cosmetics_personal_care.jpg",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
    examples: "Rosehip, Virgin Jojoba, Moroccan Argan, Lavender, Tea Tree, Pure Rose Water",
    cert: "COSMOS / Ecocert Compatible",
  },
  {
    title: "Food, Beverage & Flavoring",
    subtitle: "Standardized Spice Distillates & Oleoresins",
    desc: "Delivering concentrated, standardized aromatic flavor profiles with stable color values and volatile oil percentages. Essential for seasoning manufacturers, confectioneries, bakery, beverage blenders, and processed savory foods.",
    image: "images/industries/food_beverage_flavor.jpg",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>`,
    examples: "Cardamom, Black Pepper, Ginger, Clove Bud, Ceylon Cinnamon, Nutmeg Oleoresins",
    cert: "ISO 9001:2015 & GMP Certified",
  },
  {
    title: "Pharmaceutical & Healthcare",
    subtitle: "Therapeutic-Grade Extracts & Pharmacopoeial Botanicals",
    desc: "High-purity botanical distillates and therapeutic-grade CO2 extracts complying with IP, BP, USP, and Ph. Eur. standards. Accompanied by full regulatory support, allergen declarations, and non-GMO statements.",
    image: "images/industries/pharmaceutical_healthcare.jpg",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>`,
    examples: "Curcumin/Turmeric Extract, Eucalyptus Globulus, Mentha Arvensis, Frankincense CO2, Wintergreen",
    cert: "WHO-GMP Manufacturing Standards",
  },
  {
    title: "Perfumery & Fine Fragrance",
    subtitle: "Solvent Floral Absolutes & Exotic Attars",
    desc: "Exquisite aromatic extracts and solvent-extracted floral absolutes crafted specifically for artisanal perfumers, luxury scent houses, and fine fragrance creators seeking depth, longevity, and authentic olfactory richness.",
    image: "images/industries/perfumery_fine_fragrance.jpg",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 16.5A4.5 4.5 0 1 1 16.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1-4.5 4.5 4.5 4.5 0 1 1 4.5 4.5z"/></svg>`,
    examples: "Jasmine Sambac Absolute, Rose Damascena, Lotus Absolute, White Champaca, Aged Oudh / Agarwood",
    cert: "IFRA 51st Amendment Compliant",
  },
  {
    title: "Aromatherapy & Holistic Wellness",
    subtitle: "100% Pure, Unadulterated Distillates",
    desc: "Therapeutic essential oils verified by GC-MS batch analysis for certified aromatherapists, wellness spas, and diffusions. Zero synthetic fragrances, isolates, or petrochemical carriers.",
    image: "images/industries/aromatherapy_wellness.jpg",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    examples: "German Chamomile, Clary Sage, Bergamot (FCF), Himalayan Cedarwood, Rosemary, Vetiver",
    cert: "Dual GC-MS Verified Batch CoA",
  },
];

function generateAboutSuite() {
  const pages = {};

  // 1. about.html
  pages['about.html'] = renderLayout({
    title: `About ${COMPANY_INFO.name}`,
    description: "Learn about India Essential Oils, a division of Mother Herbs Pvt. Ltd. 100% Pure & Natural Essential Oils, Oleoresins & Carrier Oils supplier worldwide.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">About Us</span>`,
    content: `
    <div style="max-width: 1140px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      
      <!-- Hero Header -->
      <div style="text-align: center; margin-bottom: 48px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          About ${escapeHtml(COMPANY_INFO.name)}
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 760px; margin: 0 auto; line-height: 1.7;">
          A premier division of <strong>Mother Herbs Pvt. Ltd.</strong>, supplying 100% pure &amp; natural essential oils, spice distillates, cold-pressed carrier oils, and oleoresins to global industries.
        </p>
      </div>

      <!-- Navigation Tabs -->
      ${renderAboutNavTabs('about')}

      <!-- Section 1: Company Profile (FIRST SECTION) -->
      <section id="profile" style="margin-bottom: 64px;">
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(32px, 5vw, 52px); background: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.25); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); position: relative; overflow: hidden;">
          
          <div style="display: flex; justify-content: flex-end; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <a href="about-profile.html" style="font-size: 0.85rem; font-weight: 700; color: #2A5A45; text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
              Read Dedicated Profile Page &rarr;
            </a>
          </div>

          <h2 style="font-family: var(--font-lora); font-size: clamp(1.9rem, 3.5vw, 2.5rem); font-weight: 700; color: #17362B; line-height: 1.2; margin: 0 0 24px 0;">
            India Essential Oils &bull; Division of Mother Herbs
          </h2>

          <div style="font-size: 1.04rem; color: #2A473C; line-height: 1.85; display: flex; flex-direction: column; gap: 18px;">
            <p style="margin: 0;">
              <strong>India Essential Oils is a Division of Mother Herbs Pvt. Ltd.</strong> Mother Herbs has been involved in almost every aspect of Herbal supply chain, from agricultural production to International Commodity Trading. We are one of India's leading Natural Medicinal, Cosmetic Herbs &amp; Extract Suppliers. We are committed to offering the highest quality, therapeutic-grade, 100% natural botanicals &amp; innovative range of Essential oils, Aromatherapy products, Oleoresins to real seekers of purity. Essential Oils was a natural gateway for Mother Herbs, in command of vast Natural Resources of India. Mother Herbs promises to offer Natures best in value added form, still maintaining the purity and sanctity of Natural Materials.
            </p>
            <p style="margin: 0;">
              India Essential Oils was started 5 years ago as a company identified with our capabilities to meet the increasing demands for Essential Oils &amp; Oleoresins Products of Food, Pharmaceutical, Perfumery, Flavor and Cosmetic industry in India and Overseas. With a view to preserve the environment by sustained efforts in pollution control and conservation.
            </p>
            <p style="margin: 0;">
              We are the India Essential Oils was established with a view to prove itself as one of the India's leading names in the field of Herbal &amp; Essential Oils, Carrier Oils, Floral Water &amp; Spices Oils &amp; Oleoresins with our promise of quality products that stay ahead of time.
            </p>
            <p style="margin: 0;">
              Now we have built a solid reputation in supplying 100% Pure &amp; Natural Essential Oils &amp; Oleoresins worldwide which resulted having business with several corporate and good clients overseas with <strong>almost 95% buyer retention</strong> and <strong>90% repeat orders</strong>.
            </p>
            <p style="margin: 0;">
              India Essential Oils work on the solid foundation of the very latest technology and the best equipment, supported by a team of highly qualified and well-trained personnel.
            </p>
            <p style="margin: 0;">
              Our industries R&amp;D team strive everyday for process up-gradation, product improvisation and development of new products. They have sharp eye to identify the perfect location for the cultivation of crops based on suitable climatic and soil conditions. We also carefully monitor the transit of raw materials from field to factory to ensure that the freshness and potency of active ingredients are preserved.
            </p>
            <p style="margin: 0;">
              India Essential Oils promotes cultivation of raw material in specified areas as per customer requirements. The company provides technical guidance to farmers and directs them on the usage of approved pesticides and fertilizers. The impetus has always been on eco friendly practices and reduction of harmful chemical usage during cultivation.
            </p>
          </div>
        </div>
      </section>

      <!-- Section Divider -->
      <div style="height: 1px; width: 100%; margin: 64px auto; background: linear-gradient(90deg, transparent 0%, rgba(42, 90, 69, 0.15) 12%, rgba(42, 90, 69, 0.35) 50%, rgba(42, 90, 69, 0.15) 88%, transparent 100%);"></div>

      <!-- Section 2: The Trust We've Built -->
      <section id="trust-we-built" style="margin-bottom: 64px;">
        <div style="text-align: center; margin-bottom: 36px;">
          <h2 style="font-family: var(--font-lora); font-size: clamp(1.8rem, 3vw, 2.3rem); font-weight: 700; color: #17362B; margin: 0 0 10px 0;">
            Why Global Formulators Rely on India Essential Oils
          </h2>
          <p style="font-size: 1.02rem; color: #496358; max-width: 760px; margin: 0 auto; line-height: 1.7;">
            From established market presence to dynamic technological agility, our customer-centric ethos has resulted in almost <strong>95% buyer retention</strong> and <strong>90% repeat orders</strong> worldwide.
          </p>
        </div>

        <div data-reveal-stagger style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr)); gap: 24px;">
          ${TRUST_PILLARS.map(pillar => `
          <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background: rgba(255, 255, 255, 0.92); border: 1px solid rgba(42, 90, 69, 0.18); display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
            <div>
              <div style="width: 48px; height: 48px; border-radius: 8px; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                ${pillar.icon}
              </div>
              <h3 style="font-size: 1.2rem; font-weight: 700; color: #17362B; margin: 0 0 4px 0; line-height: 1.3;">${escapeHtml(pillar.title)}</h3>
              <div style="font-size: 0.82rem; font-weight: 700; color: #2A5A45; margin-bottom: 12px;">${escapeHtml(pillar.subtitle)}</div>
              <p style="font-size: 0.92rem; color: #496358; line-height: 1.65; margin: 0;">${escapeHtml(pillar.desc)}</p>
            </div>
          </div>`).join('')}
        </div>
      </section>

      <!-- Section Divider -->
      <div style="height: 1px; width: 100%; margin: 64px auto; background: linear-gradient(90deg, transparent 0%, rgba(42, 90, 69, 0.15) 12%, rgba(42, 90, 69, 0.35) 50%, rgba(42, 90, 69, 0.15) 88%, transparent 100%);"></div>

      <!-- Section 3: Industries We Serve -->
      <section id="industries-we-serve" style="margin-bottom: 48px;">
        <div style="text-align: center; margin-bottom: 36px;">
          <h2 style="font-family: var(--font-lora); font-size: clamp(1.8rem, 3vw, 2.3rem); font-weight: 700; color: #17362B; margin: 0 0 10px 0;">
            Industries We Serve
          </h2>
          <p style="font-size: 1.02rem; color: #496358; max-width: 760px; margin: 0 auto; line-height: 1.7;">
            Supplying wholesale commercial manufacturers, laboratories, and formulators across 5 core industrial sectors.
          </p>
        </div>

        <div data-reveal-stagger style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 24px;">
          ${INDUSTRIES.map(ind => `
          <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 24px; background: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="position: relative; width: 100%; height: 200px; border-radius: 10px; overflow: hidden; margin-bottom: 18px; border: 1px solid rgba(42, 90, 69, 0.14);">
                <img src="${ind.image}" alt="${escapeHtml(ind.title)}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='essential_oil_bottle.jpg'">
              </div>

              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
                <div style="width: 38px; height: 38px; border-radius: 10px; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  ${ind.icon}
                </div>
                <div>
                  <h3 style="font-size: 1.15rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 0; line-height: 1.25;">${escapeHtml(ind.title)}</h3>
                  <span style="font-size: 0.74rem; font-weight: 700; color: #2A5A45;">${escapeHtml(ind.cert)}</span>
                </div>
              </div>

              <p style="font-size: 0.88rem; color: #496358; line-height: 1.6; margin: 0 0 14px 0;">${escapeHtml(ind.desc)}</p>
            </div>

            <div style="border-top: 1px solid rgba(42, 90, 69, 0.12); padding-top: 12px; font-size: 0.8rem; color: #5B7368;">
              <strong style="color: #17362B;">Key Botanicals:</strong> ${escapeHtml(ind.examples)}
            </div>
          </div>`).join('')}
        </div>
      </section>

    </div>`
  });

  // 2. about-profile.html
  pages['about-profile.html'] = renderLayout({
    title: "Company Profile | India Essential Oils (Mother Herbs)",
    description: "Company Profile of India Essential Oils, a division of Mother Herbs Pvt. Ltd. Leading Natural Medicinal & Cosmetic Herbs, Essential Oils & Oleoresins supplier.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <a href="about.html" style="color: #2A5A45; text-decoration: none;">About</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Company Profile</span>`,
    content: `
    <div style="max-width: 1140px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      <div style="text-align: center; margin-bottom: 36px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          Company Profile
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 800px; margin: 0 auto; line-height: 1.7;">
          A Division of <strong>Mother Herbs Pvt. Ltd.</strong>
        </p>
      </div>

      ${renderAboutNavTabs('profile')}

      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(32px, 5vw, 56px); background: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.22); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); margin-bottom: 48px;">
        <div class="company-profile-body" style="font-size: 1.08rem; color: #2A473C; line-height: 1.9; display: flow-root; text-align: justify;">
          <img
            src="images/company-profile-facility.jpg"
            alt="India Essential Oils Stainless Steel Distillation Facility"
            class="company-profile-float-img"
          />
          <p style="margin: 0 0 24px 0;">
            India Essential Oils is a Division of Mother Herbs Pvt. Ltd. Mother Herbs has been involved in almost every aspect of Herbal supply chain, from agricultural production to International Commodity Trading. We are one of India's leading Natural Medicinal, Cosmetic Herbs &amp; Extract Suppliers. We are committed to offering the highest quality, therapeutic-grade, 100% natural botanicals &amp; innovative range of Essential oils, Aromatherapy products, Oleoresins to real seekers of purity. Essential Oils was a natural gateway for Mother Herbs, in command of vast Natural Resources of India. Mother Herbs promises to offer Natures best in value added form, still maintaining the purity and sanctity of Natural Materials.
          </p>
          <p style="margin: 0 0 24px 0;">
            India Essential Oils was started 5 years ago as a company identified with our capabilities to meet the increasing demands for Essential Oils &amp; Oleoresins Products of Food, Pharmaceutical, Perfumery, Flavor and Cosmetic industry in India and Overseas. With a view to preserve the environment by sustained efforts in pollution control and conservation.
          </p>
          <p style="margin: 0 0 24px 0;">
            We are the India Essential Oils was established with a view to prove itself as one of the India's leading names in the field of Herbal &amp; Essential Oils, Carrier Oils, Floral Water &amp; Spices Oils &amp; Oleoresins with our promise of quality products that stay ahead of time.
          </p>
          <img
            src="images/company-profile-bottling.jpg"
            alt="India Essential Oils Lemongrass Essential Oil Bottling & Packaging Line"
            class="company-profile-float-img-left"
          />
          <p style="margin: 0 0 24px 0;">
            Now we have built a solid reputation in supplying 100% Pure &amp; Natural Essential Oils &amp; Oleoresins worldwide which resulted having business with several corporate and good clients overseas with <strong>almost 95% buyer retention</strong> and <strong>90% repeat orders</strong>.
          </p>
          <p style="margin: 0 0 24px 0;">
            India Essential Oils work on the solid foundation of the very latest technology and the best equipment, supported by a team of highly qualified and well-trained personnel.
          </p>
          <p style="margin: 0 0 24px 0;">
            Our industries R&amp;D team strive everyday for process up-gradation, product improvisation and development of new products. They have sharp eye to identify the perfect location for the cultivation of crops based on suitable climatic and soil conditions. We also carefully monitor the transit of raw materials from field to factory to ensure that the freshness and potency of active ingredients are preserved.
          </p>
          <p style="margin: 0 0 24px 0;">
            India Essential Oils promotes cultivation of raw material in specified areas as per customer requirements. The company provides technical guidance to farmers and directs them on the usage of approved pesticides and fertilizers.
          </p>
          <p style="margin: 0;">
            The impetus has always been on eco friendly practices and reduction of harmful chemical usage during cultivation.
          </p>
        </div>
      </div>
    </div>`
  });

  // 3. about-why-us.html
  pages['about-why-us.html'] = renderLayout({
    title: "Why Us | India Essential Oils",
    description: "Why global brands choose India Essential Oils: Authentic terroir sourcing, dual GC-MS batch verification, and complete regulatory compliance.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <a href="about.html" style="color: #2A5A45; text-decoration: none;">About</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Why Us</span>`,
    content: `
    <div style="max-width: 1140px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          Why Us &amp; Key Differentiators
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 800px; margin: 0 auto; line-height: 1.7;">
          Why global brands, master perfumers, and cosmetic formulation laboratories consistently partner with India Essential Oils.
        </p>
      </div>

      ${renderAboutNavTabs('why-us')}

      <!-- 3 Core Pillars -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 24px; margin-bottom: 48px;">
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background: rgba(255, 255, 255, 0.92); border: 1px solid rgba(42, 90, 69, 0.18);">
          <div style="width: 48px; height: 48px; border-radius: 8px; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 19h8a4 4 0 0 0 3.8-2.8 4 4 0 0 0-1.6-4.5A4 4 0 0 0 16 4a4 4 0 0 0-7.8 1.4A4 4 0 0 0 4 12a4 4 0 0 0 .2 4.2A4 4 0 0 0 8 19Z"/><path d="M12 19v3"/></svg>
          </div>
          <h3 style="font-family: var(--font-lora); font-size: 1.3rem; color: #17362B; margin: 0 0 6px 0;">Authentic Terroir Sourcing</h3>
          <div style="font-size: 0.82rem; font-weight: 700; color: #2A5A45; margin-bottom: 12px;">Multi-Generational Farmer Partnerships</div>
          <p style="font-size: 0.92rem; color: #496358; line-height: 1.65; margin: 0;">We maintain direct, unmediated partnerships with traditional cultivator networks across Kashmir (Lavender &amp; Saffron), the Western Ghats (Spices &amp; Cardamom), Uttar Pradesh (Mint &amp; Mentha), and Rajasthan (Vetiver). By identifying optimal soil and micro-climates, we secure raw botanical materials of unparalleled potency.</p>
        </div>

        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background: rgba(255, 255, 255, 0.92); border: 1px solid rgba(42, 90, 69, 0.18);">
          <div style="width: 48px; height: 48px; border-radius: 8px; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>
          </div>
          <h3 style="font-family: var(--font-lora); font-size: 1.3rem; color: #17362B; margin: 0 0 6px 0;">Batch Analytical Transparency</h3>
          <div style="font-size: 0.82rem; font-weight: 700; color: #2A5A45; margin-bottom: 12px;">Dual GC-MS Chromatography &amp; 0.00 ppm Adulteration</div>
          <p style="font-size: 0.92rem; color: #496358; line-height: 1.65; margin: 0;">Every distillation batch undergoes dual Gas Chromatography-Mass Spectrometry (GC-MS) testing, optical rotation, refractive index, and specific gravity verification. We enforce a zero-adulteration policy ensuring no phthalates, mineral oils, synthetic diluents, or heavy metals.</p>
        </div>

        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background: rgba(255, 255, 255, 0.92); border: 1px solid rgba(42, 90, 69, 0.18);">
          <div style="width: 48px; height: 48px; border-radius: 8px; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>
          </div>
          <h3 style="font-family: var(--font-lora); font-size: 1.3rem; color: #17362B; margin: 0 0 6px 0;">Global Export Compliance</h3>
          <div style="font-size: 0.82rem; font-weight: 700; color: #2A5A45; margin-bottom: 12px;">Comprehensive Technical Dossiers</div>
          <p style="font-size: 0.92rem; color: #496358; line-height: 1.65; margin: 0;">Every international consignment includes full technical documentation: Certificate of Analysis (CoA), Safety Data Sheet (MSDS/SDS compliant with GHS), IFRA 51st Amendment conformity statements, Allergen declarations, and Non-GMO verification.</p>
        </div>
      </div>

      <!-- 3-Step Ordering Summary -->
      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 36px; background: rgba(255, 255, 255, 0.94); border: 1px solid rgba(42, 90, 69, 0.2);">
        <h3 style="font-family: var(--font-lora); font-size: 1.4rem; color: #17362B; margin: 0 0 20px 0; text-align: center;">Streamlined 3-Step Ordering Procedure</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 20px;">
          <div style="padding: 20px; background: #F5F6F2; border-radius: 10px; border: 1px solid #E2EDE7;">
            <div style="font-weight: 700; color: #2A5A45; font-size: 0.85rem; margin-bottom: 4px;">STEP 01</div>
            <div style="font-weight: 700; color: #17362B; margin-bottom: 6px;">Submit Your Enquiry</div>
            <div style="font-size: 0.88rem; color: #496358; line-height: 1.5;">Send botanical name, required quantity, and packaging specs via form or email.</div>
          </div>
          <div style="padding: 20px; background: #F5F6F2; border-radius: 10px; border: 1px solid #E2EDE7;">
            <div style="font-weight: 700; color: #2A5A45; font-size: 0.85rem; margin-bottom: 4px;">STEP 02</div>
            <div style="font-weight: 700; color: #17362B; margin-bottom: 6px;">Quotation &amp; Samples</div>
            <div style="font-size: 0.88rem; color: #496358; line-height: 1.5;">Receive formal proforma quotation, lot-specific CoA, and lab evaluation samples.</div>
          </div>
          <div style="padding: 20px; background: #F5F6F2; border-radius: 10px; border: 1px solid #E2EDE7;">
            <div style="font-weight: 700; color: #2A5A45; font-size: 0.85rem; margin-bottom: 4px;">STEP 03</div>
            <div style="font-weight: 700; color: #17362B; margin-bottom: 6px;">48-Hour Order Dispatch</div>
            <div style="font-size: 0.88rem; color: #496358; line-height: 1.5;">Consignments are packed under nitrogen displacement and dispatched within 48 hours.</div>
          </div>
        </div>
      </div>
    </div>`
  });

  // 4. about-trust-we-built.html
  pages['about-trust-we-built.html'] = renderLayout({
    title: "The Trust We've Built | India Essential Oils",
    description: "Learn about the trust India Essential Oils has built worldwide with 95% buyer retention, 90% repeat orders, and ISO/GMP accreditations.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <a href="about.html" style="color: #2A5A45; text-decoration: none;">About</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">The Trust We've Built</span>`,
    content: `
    <div style="max-width: 1140px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          The Trust We've Built
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 800px; margin: 0 auto; line-height: 1.7;">
          Why global formulators, cosmetic manufacturers, and pharmaceutical innovators consistently rely on India Essential Oils.
        </p>
      </div>

      ${renderAboutNavTabs('trust')}

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr)); gap: 24px; margin-bottom: 48px;">
        ${TRUST_PILLARS.map(pillar => `
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background: rgba(255, 255, 255, 0.88); border: 1px solid rgba(42, 90, 69, 0.18); display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
          <div>
            <div style="width: 48px; height: 48px; border-radius: 8px; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
              ${pillar.icon}
            </div>
            <h3 style="font-size: 1.25rem; font-weight: 700; color: #17362B; margin: 0 0 4px 0; line-height: 1.3;">${escapeHtml(pillar.title)}</h3>
            <div style="font-size: 0.82rem; font-weight: 700; color: #2A5A45; margin-bottom: 12px;">${escapeHtml(pillar.subtitle)}</div>
            <p style="font-size: 0.94rem; color: #496358; line-height: 1.7; margin: 0;">${escapeHtml(pillar.desc)}</p>
          </div>
        </div>`).join('')}
      </div>
    </div>`
  });

  // 5. about-industries-we-serve.html
  pages['about-industries-we-serve.html'] = renderLayout({
    title: "Industries We Serve | India Essential Oils",
    description: "Explore the global B2B sectors supplied by India Essential Oils: Cosmetics, Food & Flavor, Pharmaceuticals, Fine Perfumery, and Aromatherapy.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <a href="about.html" style="color: #2A5A45; text-decoration: none;">About</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Industries We Serve</span>`,
    content: `
    <div style="max-width: 1200px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      <div style="text-align: center; margin-bottom: 48px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          Industries We Serve
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 800px; margin: 0 auto; line-height: 1.7;">
          Supplying wholesale commercial manufacturers, laboratories, and formulators across 5 core industrial sectors.
        </p>
      </div>

      ${renderAboutNavTabs('industries')}

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr)); gap: 28px; margin-bottom: 48px;">
        ${INDUSTRIES.map(ind => `
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 28px; background: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="position: relative; width: 100%; height: 260px; border-radius: 10px; overflow: hidden; margin-bottom: 20px; border: 1px solid rgba(42, 90, 69, 0.14);">
              <img src="${ind.image}" alt="${escapeHtml(ind.title)}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='essential_oil_bottle.jpg'">
            </div>

            <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 12px;">
              <div style="width: 44px; height: 44px; border-radius: 8px; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                ${ind.icon}
              </div>
              <div>
                <h3 style="font-family: var(--font-lora); font-size: 1.3rem; font-weight: 700; color: #17362B; margin: 0; line-height: 1.25;">${escapeHtml(ind.title)}</h3>
                <span style="font-size: 0.78rem; font-weight: 700; color: #2A5A45;">${escapeHtml(ind.subtitle)}</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: #496358; line-height: 1.65; margin: 0 0 16px 0;">${escapeHtml(ind.desc)}</p>
          </div>

          <div style="border-top: 1px solid rgba(42, 90, 69, 0.12); padding-top: 14px; display: flex; flex-direction: column; gap: 8px;">
            <div style="font-size: 0.82rem; color: #17362B;"><strong>Key Botanicals:</strong> <span style="color: #496358;">${escapeHtml(ind.examples)}</span></div>
            <div style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.76rem; font-weight: 700; color: #2A5A45;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${escapeHtml(ind.cert)}</span>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>`
  });

  // 6. about-countries-we-serve.html
  pages['about-countries-we-serve.html'] = renderLayout({
    title: "Countries We Serve | Global Export Footprint",
    description: "Exporting pure essential oils, carrier oils, and botanical extracts to 65+ countries worldwide with expedited air cargo and ocean freight.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <a href="about.html" style="color: #2A5A45; text-decoration: none;">About</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Countries We Serve</span>`,
    content: `
    <div style="max-width: 1140px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          Exporting to 65+ Countries Worldwide
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 800px; margin: 0 auto; line-height: 1.7;">
          From our primary distillation distilleries and warehouse in New Delhi, India, we ship express air cargo and ocean freight to major commercial hubs across all continents.
        </p>
      </div>

      ${renderAboutNavTabs('countries')}

      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 36px; background: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.2); margin-bottom: 40px;">
        <h2 style="font-family: var(--font-lora); font-size: 1.5rem; color: #17362B; margin: 0 0 20px 0;">Global Distribution Corridors</h2>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px;">
          <div style="padding: 20px; background: #F5F6F2; border-radius: 10px; border: 1px solid #E2EDE7;">
            <div style="font-weight: 700; color: #2A5A45; font-size: 0.85rem; margin-bottom: 6px;">NORTH AMERICA</div>
            <div style="font-weight: 700; color: #17362B; margin-bottom: 8px;">United States &amp; Canada</div>
            <p style="font-size: 0.85rem; color: #496358; line-height: 1.5; margin: 0;">Direct air courier corridors to JFK, LAX, ORD, MIA, YVR, and YYZ. Typical transit: 3–5 business days.</p>
          </div>

          <div style="padding: 20px; background: #F5F6F2; border-radius: 10px; border: 1px solid #E2EDE7;">
            <div style="font-weight: 700; color: #2A5A45; font-size: 0.85rem; margin-bottom: 6px;">EUROPE &amp; UK</div>
            <div style="font-weight: 700; color: #17362B; margin-bottom: 8px;">UK, Germany, France, Italy &amp; Benelux</div>
            <p style="font-size: 0.85rem; color: #496358; line-height: 1.5; margin: 0;">Dedicated fragrance trade routes into London Heathrow (LHR), Frankfurt (FRA), and Paris Charles de Gaulle (CDG).</p>
          </div>

          <div style="padding: 20px; background: #F5F6F2; border-radius: 10px; border: 1px solid #E2EDE7;">
            <div style="font-weight: 700; color: #2A5A45; font-size: 0.85rem; margin-bottom: 6px;">MIDDLE EAST &amp; GCC</div>
            <div style="font-weight: 700; color: #17362B; margin-bottom: 8px;">UAE, Saudi Arabia, Egypt &amp; Qatar</div>
            <p style="font-size: 0.85rem; color: #496358; line-height: 1.5; margin: 0;">Priority 48-hour air freight to DXB, DWC, RUH, and JED. Seamless regional customs clearance and halal documentation.</p>
          </div>

          <div style="padding: 20px; background: #F5F6F2; border-radius: 10px; border: 1px solid #E2EDE7;">
            <div style="font-weight: 700; color: #2A5A45; font-size: 0.85rem; margin-bottom: 6px;">ASIA-PACIFIC &amp; OCEANIA</div>
            <div style="font-weight: 700; color: #17362B; margin-bottom: 8px;">Australia, Singapore, Japan &amp; Korea</div>
            <p style="font-size: 0.85rem; color: #496358; line-height: 1.5; margin: 0;">Direct routes to Sydney (SYD), Melbourne (MEL), Singapore (SIN), Tokyo (NRT), and Seoul (ICN).</p>
          </div>
        </div>
      </div>

      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <a href="packaging-shipment-policy.html" class="btn-vibrant-primary" style="display: inline-flex; align-items: center; gap: 8px; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 700;">
          View Detailed Shipment &amp; Freight Policy &rarr;
        </a>
        <a href="contact.html" style="display: inline-flex; align-items: center; gap: 8px; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 700; background: #F5F6F2; color: #2A5A45; border: 1.5px solid #E2EDE7;">
          Inquire Destination Customs Clearance &rarr;
        </a>
      </div>
    </div>`
  });

  // 7. about-how-to-order.html
  pages['about-how-to-order.html'] = renderLayout({
    title: "How to Order | 3-Step B2B Procurement Workflow",
    description: "Streamlined 3-step wholesale procurement workflow for pure essential oils: inquiry, quotation & testing samples, order confirmation, and 48-hour dispatch.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <a href="about.html" style="color: #2A5A45; text-decoration: none;">About</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">How to Order</span>`,
    content: `
    <div style="max-width: 1140px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          How to Order: 3-Step B2B Procurement
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 800px; margin: 0 auto; line-height: 1.7;">
          A transparent, streamlined commercial workflow engineered for international formulators, wholesale distributors, and contract manufacturers.
        </p>
      </div>

      ${renderAboutNavTabs('how-to-order')}

      <div style="display: flex; flex-direction: column; gap: 24px; margin-bottom: 48px;">
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.2); display: flex; gap: 24px; align-items: flex-start; flex-wrap: wrap;">
          <div style="width: 52px; height: 52px; border-radius: 10px; background: #2A5A45; color: #FFFFFF; font-weight: 700; font-size: 1.3rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            01
          </div>
          <div style="flex: 1; min-width: 260px;">
            <h2 style="font-family: var(--font-lora); font-size: 1.4rem; color: #17362B; margin: 0 0 8px 0;">Submit Your Requirements &amp; Botanical Specifications</h2>
            <p style="font-size: 0.96rem; color: #496358; line-height: 1.7; margin: 0 0 12px 0;">
              Specify your target botanical oils, required quantities (e.g. 5kg canisters, 25kg carboys, or 200kg drums), preferred packaging formats, and delivery destination. Submit via our online quotation portal, email sales desk, or instant WhatsApp.
            </p>
            <div style="font-size: 0.85rem; color: #2A5A45; font-weight: 700;">Average response time: within 2 hours during business hours.</div>
          </div>
        </div>

        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.2); display: flex; gap: 24px; align-items: flex-start; flex-wrap: wrap;">
          <div style="width: 52px; height: 52px; border-radius: 10px; background: #2A5A45; color: #FFFFFF; font-weight: 700; font-size: 1.3rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            02
          </div>
          <div style="flex: 1; min-width: 260px;">
            <h2 style="font-family: var(--font-lora); font-size: 1.4rem; color: #17362B; margin: 0 0 8px 0;">Proforma Quotation &amp; Pre-Shipment Sample Verification</h2>
            <p style="font-size: 0.96rem; color: #496358; line-height: 1.7; margin: 0 0 12px 0;">
              Our commercial desk provides a comprehensive Proforma Invoice (PI) detailing product price, freight charges, HS codes, and lot numbers. Upon request, we dispatch 100g to 1kg pre-shipment evaluation samples matching the commercial batch lot for lab validation.
            </p>
            <div style="font-size: 0.85rem; color: #2A5A45; font-weight: 700;">Includes: Lot-specific Certificate of Analysis (CoA) &amp; GC-MS report.</div>
          </div>
        </div>

        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; background: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.2); display: flex; gap: 24px; align-items: flex-start; flex-wrap: wrap;">
          <div style="width: 52px; height: 52px; border-radius: 10px; background: #2A5A45; color: #FFFFFF; font-weight: 700; font-size: 1.3rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            03
          </div>
          <div style="flex: 1; min-width: 260px;">
            <h2 style="font-family: var(--font-lora); font-size: 1.4rem; color: #17362B; margin: 0 0 8px 0;">Order Confirmation &amp; 48-Hour Order Dispatch</h2>
            <p style="font-size: 0.96rem; color: #496358; line-height: 1.7; margin: 0 0 12px 0;">
              Upon payment confirmation (T/T Wire, Letter of Credit, or standard commercial settlement), your order is filled in our cleanroom suites under pure nitrogen headspace inerting, labeled with your batch details, packed in shock-absorbing cushion boxes, and dispatched via express air courier within 48 hours.
            </p>
            <div style="font-size: 0.85rem; color: #2A5A45; font-weight: 700;">Real-time Air Waybill (AWB) tracking number emailed immediately upon flight departure.</div>
          </div>
        </div>
      </div>

      <div style="text-align: center;">
        <a href="contact.html" class="btn-vibrant-primary" style="display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 1rem;">
          Submit Wholesale Order Inquiry &rarr;
        </a>
      </div>
    </div>`
  });

  return pages;
}

module.exports = { generateAboutSuite };
