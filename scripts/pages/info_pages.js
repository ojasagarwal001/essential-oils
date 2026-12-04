/**
 * scripts/pages/info_pages.js
 * Generates the authentic Infrastructure, Quality, Certifications, and FAQs pages
 * with exact layouts, real images, interactive document lightbox, and searchable accordions.
 */

const { renderLayout, escapeHtml } = require('../site_template.js');
const { COMPANY_INFO, CERTIFICATIONS } = require('../../js/company-data.js');

// ─────────────────────────────────────────────────────────────────────────────
// 1. INFRASTRUCTURE.HTML
// ─────────────────────────────────────────────────────────────────────────────
function generateInfrastructurePage() {
  const stats = [
    { value: "100+", unit: "Acres", label: "Contract Cultivation" },
    { value: "5,000", unit: "Hectares", label: "Area for Wild Collection" },
    { value: "20+", unit: "Acres", label: "Organic Cultivation" },
    { value: "1,000", unit: "MT", label: "Closed Storage Space" },
    { value: "350+", unit: "Personnel", label: "Dedicated Manpower & Staff" },
  ];

  const processes = [
    {
      num: "01",
      title: "Drying, cutting and pulverizing",
      desc: "Latest drying, cutting, and pulverizing machinery to condition raw botanical materials.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
      image: "images/infrastructure/facility_pulverizing_plant.jpg",
    },
    {
      num: "02",
      title: "Cleaning and sorting",
      desc: "Systematic cleaning and sorting to ensure only pristine botanicals enter distillation.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      image: "images/infrastructure/facility_sorting_elevator.jpg",
    },
    {
      num: "03",
      title: "Sterilization",
      desc: "Hygienic sterilization protocols to maintain superior purity and safety standards.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
      image: "images/infrastructure/facility_sterilization_hrs.jpg",
    },
    {
      num: "04",
      title: "Steam Distillation",
      desc: "A large number of steam distillation facilities configured for different essential oils.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
      image: "images/infrastructure/facility_steam_distillation.jpg",
    },
    {
      num: "05",
      title: "Cold pressing",
      desc: "Dedicated mechanical cold-pressed unit engineered specifically for carrier oils.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
      image: "images/infrastructure/facility_cold_press_mill.jpg",
    },
    {
      num: "06",
      title: "Nitrogen capping",
      desc: "Protective nitrogen flushing and capping to preserve volatile aromatic compounds.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
      image: "images/infrastructure/facility_nitrogen_purging.jpg",
    },
    {
      num: "07",
      title: "Customized blending",
      desc: "Precision batch blending to client specifications under supervised quality control.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
      image: "images/infrastructure/facility_custom_blending.jpg",
    },
    {
      num: "08",
      title: "Private labeling in small and big bottles",
      desc: "Flexible packaging line handling private labeling across both small and large formats.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>`,
      image: "images/infrastructure/facility_private_labeling.jpg",
    },
  ];

  return renderLayout({
    title: "Manufacturing, Distillation & Testing Infrastructure | India Essential Oils",
    description: "Explore India Essential Oils world-class manufacturing, research, steam distillation, cold pressed carrier oil units, 1,000 MT closed storage, testing laboratory, and global shipping facilities.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Infrastructure</span>`,
    content: `
    <div style="max-width: 1200px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      
      <!-- Hero Section -->
      <section style="text-align: center; margin-bottom: 56px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.16; margin: 0 0 20px 0;">
          World-Class Manufacturing, Research<br>&amp; Testing Facilities
        </h1>

        <p style="font-size: 1.15rem; color: #17362B; max-width: 860px; margin: 0 auto 16px; line-height: 1.7; font-weight: 500;">
          India Essential Oils has world class manufacturing, research and testing facilities which enables us to excel ahead.
        </p>

        <p style="font-size: 1.02rem; color: #496358; max-width: 860px; margin: 0 auto 36px; line-height: 1.7;">
          A large number of steam distillation facilities for different essential oils, cold pressed unit for our carrier oils, latest drying &amp; boiling facilities, set up are some of the significant facilities that has helped in India Essential Oils remarkable success.
        </p>

        <!-- Hero Banner Image with Responsive Stats Overlay -->
        <div class="infra-hero-banner" style="position: relative; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); border: 1px solid rgba(42, 90, 69, 0.2); margin-bottom: 40px; background-color: #17362B;">
          <div class="infra-hero-img-box" style="position: relative; width: 100%; overflow: hidden;">
            <img src="infrastructure_hero.jpg" alt="India Essential Oils World-Class Manufacturing and Steam Distillation Facility" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='public/infrastructure_hero.jpg'">
            <div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(23, 54, 43, 0.1) 0%, rgba(23, 54, 43, 0.65) 100%);"></div>
          </div>

          <!-- In-Image Live Stats Overlay (Section 6 Stat-Block Counters) -->
          <div class="infra-hero-stats" style="background-color: rgba(23, 54, 43, 0.82); border-top: 1px solid rgba(255, 255, 255, 0.18);">
            ${stats.map(stat => `
            <div style="text-align: center; padding: 4px;">
              <div style="font-size: clamp(1.4rem, 2.5vw, 2.1rem); font-weight: 700; color: #C9C1B6; line-height: 1.1;">
                <span data-count-up="${escapeHtml(stat.value)}">${escapeHtml(stat.value)}</span> <span style="font-size: 0.85rem; font-weight: 600; color: #C9C1B6;">${escapeHtml(stat.unit)}</span>
              </div>
              <div style="font-size: 0.76rem; color: rgba(255,255,255,0.85); margin-top: 5px; font-weight: 500; line-height: 1.3;">
                ${escapeHtml(stat.label)}
              </div>
            </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- Section: Contract Cultivation, Wild Sourcing & Dedicated Workforce -->
      <section style="margin-bottom: 72px;">
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 4vw, 44px); background-color: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr)); gap: 36px; align-items: center;">
            <div>
              <h2 style="font-family: var(--font-lora); font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; color: #17362B; margin: 0 0 18px 0; line-height: 1.25;">
                Cultivation, Wild Collection &amp; Dedicated Workforce
              </h2>

              <p style="font-size: 1rem; color: #496358; line-height: 1.7; margin: 0 0 16px 0;">
                India Essential Oils is no veteran of Industry, which is ruled by 50-100 year old groups. We are a small 5-year-old startup having great ambitions and we are getting there slowly but steadily. India Essential Oils has more than 100 acres of contract cultivation and 5000 hectares of area for wild collection. We have more then 20 acres of Organic Cultivation. The location of India Essential Oils manufacturing plant has access to large number of raw materials in abundant quantities. Most of the products in India Essential Oils list are made from wild crafted raw materials from all over India, while few are cultivated by own using advance techniques of farming.
              </p>
            </div>

            <div style="position: relative; border-radius: 12px; overflow: hidden; height: clamp(300px, 35vw, 420px); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); border: 1px solid rgba(42, 90, 69, 0.16);">
              <img src="images/infrastructure/cultivation_farm.jpg" alt="Contract Cultivation, Wild Sourcing and Organic Farms" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='essential_oil_bottle.jpg'">
            </div>
          </div>
        </div>
      </section>

      <!-- Section: Processes Undertaken at Our Facility -->
      <section style="margin-bottom: 72px;">
        <div style="text-align: center; margin-bottom: 36px;">
          <h2 style="font-family: var(--font-lora); font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; color: #17362B; margin: 0 0 10px 0;">
            Processes Undertaken at Our Facility
          </h2>
          <p style="font-size: 1rem; color: #496358; margin: 0;">
            We undertake following processes at our facility :
          </p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 24px;">
          ${processes.map(proc => `
          <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 18px; background-color: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;">
            <div>
              <div style="position: relative; width: 100%; height: 180px; border-radius: 10px; overflow: hidden; margin-bottom: 16px; border: 1px solid rgba(42, 90, 69, 0.14);">
                <img src="${proc.image}" alt="${escapeHtml(proc.title)}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='essential_oil_bottle.jpg'">
                <div style="position: absolute; top: 10px; left: 10px; padding: 3px 10px; border-radius: 8px; background-color: rgba(23, 54, 43, 0.78); color: white; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em;">
                  ${escapeHtml(proc.num)}
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                <div style="width: 34px; height: 34px; border-radius: 10px; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.2); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  ${proc.icon}
                </div>
                <h3 style="font-family: var(--font-lora); font-size: 1.02rem; font-weight: 700; color: #17362B; margin: 0; line-height: 1.3;">
                  ${escapeHtml(proc.title)}
                </h3>
              </div>

              <p style="font-size: 0.85rem; color: #496358; margin: 0; line-height: 1.58;">
                ${escapeHtml(proc.desc)}
              </p>
            </div>
          </div>`).join('')}
        </div>
      </section>

      <!-- Section: Storage Facilities & Quality Preservation -->
      <section style="margin-bottom: 72px;">
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 4vw, 44px); background-color: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.18); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr)); gap: 36px; align-items: center;">
            <div style="position: relative; border-radius: 12px; overflow: hidden; height: clamp(280px, 35vw, 400px); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); border: 1px solid rgba(42, 90, 69, 0.16);">
              <img src="images/infrastructure/storage_warehouse.jpg" alt="1000 Metric Tonnes Closed Storage Space" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.src='essential_oil_bottle.jpg'">
            </div>

            <div>
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 14px;">
                <div style="width: 40px; height: 40px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.1); display: flex; align-items: center; justify-content: center;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/></svg>
                </div>
                <span style="font-size: 0.85rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em;">
                  Storage Facilities
                </span>
              </div>

              <h2 style="font-family: var(--font-lora); font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 700; color: #17362B; margin: 0 0 18px 0; line-height: 1.25;">
                1,000 Metric Tonnes Closed Storage Space
              </h2>

              <p style="font-size: 1.02rem; color: #496358; line-height: 1.7; margin: 0 0 18px 0;">
                We have 1000 metric tones of closed storage space to avoid the products from any kind of unusual atmospheric conditions.
              </p>

              <p style="font-size: 1.02rem; color: #496358; line-height: 1.7; margin: 0 0 22px 0;">
                India Essential Oils storage facilities are designed to ensure that the quality standards maintained during production are retained during storage. India essential Oils facilities are designed and maintained to support world class norms for storage of raw and finished products.
              </p>

              <div style="display: inline-flex; align-items: center; gap: 8px; padding: 8px 18px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.2); font-size: 0.85rem; font-weight: 700; color: #2A5A45;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><polyline points="20 6 9 17 4 12"/></svg>
                <span>World-Class Storage Norms for Raw &amp; Finished Products</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>`
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. QUALITY.HTML
// ─────────────────────────────────────────────────────────────────────────────
function generateQualityPage() {
  const qualityStandards = [
    "Verification of the plants botanical species",
    "Crops were not subjected to agrochemicals",
    "Low pressure distillation techniques employed",
    "Visually inspecting the oil",
    "Odour evaluation of the oil",
    "Measuring the oils physical parameters",
  ];

  return renderLayout({
    title: "Quality Control & Commitment | India Essential Oils",
    description: "Quality control standards, well equipped laboratories, and our commitment to exceptional purity, safety, and customer service.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Quality &amp; Lab</span>`,
    content: `
    <div style="max-width: 1140px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 48px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          Quality Control &amp; Commitment
        </h1>
        <p style="font-size: 1.12rem; color: #496358; max-width: 820px; margin: 0 auto; line-height: 1.75;">
          We have well equipped laboratories &amp; machinery to undertake the preparation of the Herbal &amp; Essential oils with minute attention given to every aspect of them. After the preparation is over, the products are tested for efficacy and safety.
        </p>
      </div>

      <!-- Quality Control Standards Grid -->
      <div style="margin-bottom: 56px;">
        <div style="text-align: center; margin-bottom: 32px;">
          <h2 style="font-family: var(--font-lora); font-size: 1.85rem; font-weight: 700; color: #17362B; margin: 0;">
            Our Quality Control Standards Include
          </h2>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 20px;">
          ${qualityStandards.map(std => `
          <div class="liquid-glass-elevated" style="border-radius: 10px; padding: 24px; background-color: rgba(255, 255, 255, 0.92); border: 1px solid rgba(42, 90, 69, 0.18); display: flex; align-items: center; gap: 14px; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);">
            <div style="width: 38px; height: 38px; border-radius: 10px; background-color: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #2A5A45;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <span style="font-size: 0.98rem; font-weight: 600; color: #17362B; line-height: 1.45;">
              ${escapeHtml(std)}
            </span>
          </div>`).join('')}
        </div>
      </div>

      <!-- R&D Laboratory & Quality Approval -->
      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 4vw, 44px); background-color: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); margin-bottom: 48px;">
        <h2 style="font-family: var(--font-lora); font-size: 1.6rem; color: #17362B; margin: 0 0 16px 0;">Analytical Laboratory &amp; Process Supervision</h2>
        <div style="display: flex; flex-direction: column; gap: 20px; font-size: 1.04rem; color: #2A473C; line-height: 1.85;">
          <p style="margin: 0;">
            We have a state of the art R&amp;D laboratory with a group of experts to supervise the entire gamut of activity pertaining to the manufacturing of the Essential Oils. There are scores of relevantly qualified and experienced professionals working under highly experienced supervisors to carry out the basic activities. Raw materials are collected from the bountiful resources of the Nature and then are translated into final products with proper care and supervision.
          </p>
          <p style="margin: 0;">
            Before leaving for the market, the products are tested for their odor and usability. Our experts take a lot of pain before giving final approval to the purely Herbal cosmetics and make it at par with the international standards.
          </p>
        </div>
      </div>

      <!-- Our Commitment Section -->
      <div class="liquid-glass-elevated" style="border-radius: 12px; padding: clamp(28px, 4vw, 44px); background-color: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); margin-bottom: 56px;">
        <h2 style="font-family: var(--font-lora); font-size: 1.85rem; font-weight: 700; color: #17362B; margin: 0 0 16px 0;">
          Our Commitment
        </h2>
        <p style="font-size: 1.04rem; color: #2A473C; line-height: 1.85; margin: 0;">
          We are committed to be hailed as a trustworthy, enthusiastic and environmentally conscious company that practices with loyalty and integrity and supports humanitarian causes; to continue providing unique, high quality products combined with personal customer service to achieve exceptional consumer satisfaction.
        </p>
      </div>

      <!-- Contact CTA -->
      <div
        class="liquid-glass-elevated"
        style="border-radius: 12px; padding: 40px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 24px; border: 1px solid rgba(42, 90, 69, 0.25); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); background-color: rgba(255, 255, 255, 0.88); margin-bottom: 48px;"
      >
        <div>
          <h3 style="font-size: 1.45rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 6px; margin-top: 0;">
            Contact Us for Quality Specifications &amp; Inquiries
          </h3>
          <p style="font-size: 0.95rem; color: #496358; margin: 0;">
            Speak with our team to learn more about our quality control processes and bulk product offerings.
          </p>
        </div>

        <a
          href="contact.html"
          class="btn-vibrant-primary"
          style="padding: 15px 30px; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 0.95rem; display: inline-flex; align-items: center; gap: 8px; background: linear-gradient(135deg, #2A5A45 0%, #17362B 100%); color: white; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); transition: transform 0.2s ease;"
          onmouseenter="this.style.transform='translateY(-1px)';"
          onmouseleave="this.style.transform='translateY(0)';"
        >
          Contact Us <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>

    </div>`
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. CERTIFICATIONS.HTML
// ─────────────────────────────────────────────────────────────────────────────
function generateCertificationsPage() {
  const officialCerts = [
    {
      id: "iso-9001",
      name: "ISO 9001:2015",
      subtitle: "Quality Management System (QMS)",
      scope: "Manufacturing of Herbs, Spices, Ayurvedic Herbal Powders, Teas, Essential Oils, Carrier Oils, Oleoresins, Nutraceuticals, Protein Powders & Herbal Extracts",
      description: "Assessed and certified by QAMS Certification under UKAF accreditation (London, UK). Confirms internationally standardized quality management, batch verification, distillation control, and global B2B supply chain integrity.",
      issuer: "QAMS Certification / UKAF (UK)",
      license: "23UQBJ2932",
      validity: "Valid through 27 July 2029 (Issued 28 July 2026)",
      imageSrc: "certificates/iso_9001_2015_certificate.jpg",
      entityName: "Mother Herbs Private Limited",
      badgeColor: "#2A5A45",
    },
    {
      id: "gmp-compliance",
      name: "GMP (Good Manufacturing Practices)",
      subtitle: "Certificate of Compliance",
      scope: "Manufacturing of Herbs, Spices, Ayurvedic Herbal Powders, Teas, Essential Oils, Carrier Oils, Oleoresins, Nutraceuticals, Protein Powders & Herbal Extracts",
      description: "Certified by QAMS under UKAF accreditation guidelines. Validates hygienic distillation, climate-controlled packaging suites, cleanroom bottling, and prevention of cross-contamination.",
      issuer: "QAMS Certification / UKAF (UK)",
      license: "23UGBJ3032",
      validity: "Valid through 27 July 2029 (Issued 28 July 2026)",
      imageSrc: "certificates/gmp_compliance_certificate.jpg",
      entityName: "Mother Herbs Private Limited",
      badgeColor: "#2A5A45",
    },
    {
      id: "udyam-registration",
      name: "Udyam Registration Certificate",
      subtitle: "Ministry of MSME · Government of India",
      scope: "Manufacturing of Essential Oils, Carrier Oils, Herbal Articles & Botanical Formulations",
      description: "Official enterprise recognition by the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India. Authorizes manufacturing operations at Patparganj, East Delhi.",
      issuer: "Ministry of Micro, Small and Medium Enterprises, Govt. of India",
      license: "UDYAM-DL-02-0101578",
      validity: "Registered Enterprise · Active Classification 2025-26",
      imageSrc: "certificates/udyam_registration_certificate.jpg",
      entityName: "Mother Herbs Private Limited",
      badgeColor: "#2A5A45",
    },
    {
      id: "certificate-of-incorporation",
      name: "Certificate of Incorporation",
      subtitle: "Registrar of Companies · Ministry of Corporate Affairs",
      scope: "Corporate Incorporation under the Companies Act, 1956 (No. 1 of 1956)",
      description: "Official statutory incorporation charter issued by the Registrar of Companies, National Capital Territory of Delhi and Haryana, establishing legal corporate governance and perpetual succession since 2006.",
      issuer: "Registrar of Companies, NCT of Delhi & Haryana",
      license: "U01122DL2006PTC145334",
      validity: "Statutory Incorporation · Established 24 January 2006",
      imageSrc: "certificates/certificate_of_incorporation.jpg",
      entityName: "Mother Herbs Private Limited",
      badgeColor: "#2A5A45",
    },
  ];

  return renderLayout({
    title: "Accredited Quality Certifications | India Essential Oils",
    description: "Official ISO 9001:2015, GMP Certificate of Compliance, Udyam MSME Registration, Certificate of Incorporation, and IndiaMART TrustSeal for India Essential Oils & Mother Herbs Pvt. Ltd.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">Certifications</span>`,
    content: `
    <div style="max-width: 1200px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      
      <!-- Page Header -->
      <div style="text-align: center; margin-bottom: 56px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          Official International Certifications
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 780px; margin: 0 auto; line-height: 1.7;">
          Our botanical extracts, steam distillation plants, and cleanroom packaging suites operate under globally audited quality frameworks. Click any certificate below to inspect and download the official accredited document scans.
        </p>
      </div>

      <!-- 2x2 Certifications Grid Component with Document Lightbox Modal Trigger -->
      <div data-reveal-stagger style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr)); gap: 28px; margin-bottom: 64px;">
        ${officialCerts.map(cert => `
        <div class="liquid-glass-elevated" style="border-radius: 12px; padding: 32px; display: flex; flex-direction: column; background: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); position: relative; overflow: hidden;">
          <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 20px;">
            <div style="width: 52px; height: 52px; border-radius: 10px; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; border: 1px solid rgba(42, 90, 69, 0.2); flex-shrink: 0;">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
            </div>
            <div>
              <h3 style="font-family: var(--font-lora); font-size: 1.3rem; font-weight: 700; color: #17362B; margin: 0; line-height: 1.2;">
                ${escapeHtml(cert.name)}
              </h3>
              <span style="font-size: 0.8rem; color: #2A5A45; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;">
                ${escapeHtml(cert.subtitle)}
              </span>
            </div>
          </div>

          <p style="font-size: 0.92rem; color: #496358; line-height: 1.65; margin-bottom: 20px; flex-grow: 1;">
            ${escapeHtml(cert.description)}
          </p>

          <div style="margin-top: auto; padding-top: 8px;">
            <button onclick="openCertModal('${cert.id}')" style="width: 100%; padding: 11px 20px; border-radius: 8px; background: rgba(42, 90, 69, 0.08); border: 1px solid rgba(42, 90, 69, 0.22); color: #2A5A45; font-weight: 700; font-size: 0.86rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 7px; transition: all 0.2s ease; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);" onmouseenter="this.style.backgroundColor='#2A5A45'; this.style.color='white'; this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)';" onmouseleave="this.style.backgroundColor='rgba(42, 90, 69, 0.08)'; this.style.color='#2A5A45'; this.style.boxShadow='0 1px 3px rgba(23, 54, 43, 0.08)';">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg> View Audit Doc
            </button>
          </div>
        </div>`).join('')}
      </div>

      <!-- IndiaMART TrustSeal Showcase Card -->
      <div
        class="liquid-glass-elevated"
        style="border-radius: 12px; padding: 36px 40px; background-color: rgba(255, 255, 255, 0.88); border: 1px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); margin-bottom: 48px; position: relative; overflow: hidden;"
      >
        <div
          style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; margin-bottom: 24px;"
        >
          <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap; flex: 1 1 540px;">
            <!-- TrustSeal Seal Badge -->
            <div
              style="position: relative; width: 80px; height: 80px; border-radius: 10px; background-color: #FFFFFF; border: 1px solid rgba(42, 90, 69, 0.2); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: flex; align-items: center; justify-content: center; padding: 6px; flex-shrink: 0;"
            >
              <img
                src="certificates/indiamart_trustseal_badge.png"
                alt="IndiaMART TrustSeal Verified Star Supplier"
                width="68"
                height="68"
                style="object-fit: contain;"
                onerror="this.src='certificates/indiamart_logo.png'"
              />
            </div>

            <div style="flex: 1 1 320px;">
              <div style="margin-bottom: 4px;">
                <span style="font-size: 0.78rem; color: #5B7368; font-weight: 600;">
                  Member ID: <strong style="color: #17362B;">1752862</strong> (IM-TS-981002)
                </span>
              </div>

              <h3
                style="font-size: 1.45rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 0;"
              >
                IndiaMART TrustSeal™ Verified Star Supplier
              </h3>
              <div style="font-size: 0.88rem; color: #496358; margin-top: 2px;">
                Mother Herbs Pvt. Ltd. &middot; Division of India Essential Oils &middot; Audited by Independent Credit Agency
              </div>
            </div>
          </div>

          <!-- External Verification Link -->
          <a
            href="https://trustseal.indiamart.com/members/indiaessentialoils/"
            target="_blank"
            rel="noopener noreferrer"
            style="padding: 12px 24px; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 0.88rem; display: inline-flex; align-items: center; justify-content: center; gap: 8px; background-color: #2A5A45; color: white; border: 1px solid rgba(42, 90, 69, 0.3); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); transition: transform 0.2s ease, background-color 0.2s ease; white-space: normal; text-align: center; max-width: 100%; box-sizing: border-box;"
            onmouseenter="this.style.backgroundColor='#2A5A45'; this.style.transform='translateY(-1px)';"
            onmouseleave="this.style.backgroundColor='#2A5A45'; this.style.transform='translateY(0)';"
          >
            Verify TrustSeal on IndiaMART <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </a>
        </div>

        <p style="color: #496358; font-size: 0.95rem; line-height: 1.65; margin-bottom: 24px;">
          The <strong>IndiaMART TrustSeal™</strong> is an audited business credibility certification issued following comprehensive on-site inspections and background checks by an independent credit rating bureau. It validates our manufacturing infrastructure, statutory registrations, and export track record.
        </p>

        <!-- 4 TrustSeal Audit Checkpoints -->
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px;"
        >
          <div style="padding: 14px 18px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.15);">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: #17362B; font-size: 0.9rem; margin-bottom: 4px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg> Physical Premises Audited
            </div>
            <p style="font-size: 0.8rem; color: #5B7368; margin: 0; line-height: 1.45;">
              Physical inspection of Patparganj Delhi office and distillation units confirmed by field auditors.
            </p>
          </div>

          <div style="padding: 14px 18px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.15);">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: #17362B; font-size: 0.9rem; margin-bottom: 4px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg> Statutory Licenses Validated
            </div>
            <p style="font-size: 0.8rem; color: #5B7368; margin: 0; line-height: 1.45;">
              Verified GST, PAN, Certificate of Incorporation, and DGFT Import Export Code (IEC).
            </p>
          </div>

          <div style="padding: 14px 18px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.15);">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: #17362B; font-size: 0.9rem; margin-bottom: 4px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg> Financial &amp; Banking Authenticity
            </div>
            <p style="font-size: 0.8rem; color: #5B7368; margin: 0; line-height: 1.45;">
              Active corporate bank account verification, tax clearance, and clean commercial reputation.
            </p>
          </div>

          <div style="padding: 14px 18px; border-radius: 10px; background-color: #F5F6F2; border: 1px solid rgba(42, 90, 69, 0.15);">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: #17362B; font-size: 0.9rem; margin-bottom: 4px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg> Star Exporter Track Record
            </div>
            <p style="font-size: 0.8rem; color: #5B7368; margin: 0; line-height: 1.45;">
              20+ years supplying global export destinations worldwide with verified consignment delivery.
            </p>
          </div>
        </div>
      </div>

      <!-- Batch Traceability Callout Banner -->
      <div
        class="liquid-glass-elevated"
        style="border-radius: 12px; padding: 40px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 24px; border: 1px solid rgba(42, 90, 69, 0.25); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); background-color: rgba(255, 255, 255, 0.88); margin-bottom: 48px;"
      >
        <div>
          <h3 style="font-size: 1.45rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin-bottom: 6px; margin-top: 0;">
            In-House Analytical Laboratory Testing
          </h3>
          <p style="font-size: 0.95rem; color: #496358; margin: 0;">
            Learn how our Shimadzu GC-MS, polarimetry, and refractive index tests verify 100% botanical purity.
          </p>
        </div>

        <a
          href="quality.html"
          class="btn-vibrant-primary"
          style="padding: 15px 30px; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 0.95rem; display: inline-flex; align-items: center; gap: 8px; background: linear-gradient(135deg, #2A5A45 0%, #17362B 100%); color: white; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); transition: transform 0.2s ease;"
          onmouseenter="this.style.transform='translateY(-1px)';"
          onmouseleave="this.style.transform='translateY(0)';"
        >
          Explore Quality Standards <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>

    </div>

    <!-- Certificate Lightbox Modal (Unified Section 12 Pattern) -->
    <div id="cert-lightbox-modal" aria-hidden="true" style="position: fixed; inset: 0; z-index: 10006; background-color: rgba(23, 54, 43, 0.82); align-items: center; justify-content: center; padding: 20px;">
      <div style="position: relative; background: #FFFFFF; border-radius: 12px; max-width: 680px; width: 100%; max-height: 92vh; display: flex; flex-direction: column; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.3);" onclick="event.stopPropagation()">
        <!-- Modal Header -->
        <div style="padding: 16px 24px; border-bottom: 1px solid rgba(0, 0, 0, 0.08); display: flex; justify-content: space-between; align-items: center; background: #F5F6F2;">
          <div>
            <h4 id="cert-modal-title" style="font-family: var(--font-lora); font-size: 1.15rem; font-weight: 700; color: #17362B; margin: 0;"></h4>
            <div id="cert-modal-id" style="font-size: 0.78rem; color: #2A5A45; font-weight: 600;"></div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <a id="cert-modal-full" href="#" target="_blank" rel="noopener noreferrer" style="padding: 8px 12px; border-radius: 10px; background: rgba(42, 90, 69, 0.08); color: #2A5A45; font-size: 0.75rem; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg> Full Image
            </a>
            <button onclick="closeCertModal()" style="width: 36px; height: 36px; border-radius: 50%; background: rgba(0, 0, 0, 0.06); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; line-height: 1; color: #17362B;" aria-label="Close certificate preview">&times;</button>
          </div>
        </div>
        <!-- Modal Body -->
        <div style="flex: 1; overflow-y: auto; padding: 20px; display: flex; justify-content: center; background: #F5F6F2;">
          <img id="cert-modal-img" src="" alt="Certificate Document" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); display: block;">
        </div>
        <!-- Modal Footer -->
        <div style="padding: 14px 24px; border-top: 1px solid rgba(0, 0, 0, 0.08); display: flex; justify-content: space-between; align-items: center; background: #F5F6F2; font-size: 0.8rem; color: #496358;">
          <div>
            Issued to: <strong id="cert-modal-entity" style="color: #17362B;">Mother Herbs Private Limited</strong>
          </div>
          <a id="cert-modal-download" href="#" download style="padding: 8px 16px; border-radius: 8px; background-color: #2A5A45; color: white; text-decoration: none; font-weight: 700; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 6px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg> Download Certificate Copy
          </a>
        </div>
      </div>
    </div>

    <script>
    var CERT_DATA = ${JSON.stringify(officialCerts)};
    function openCertModal(id) {
      var cert = CERT_DATA.find(function(c) { return c.id === id; });
      if (!cert) return;
      document.getElementById('cert-modal-title').textContent = cert.name + ' Official Audit Certificate';
      document.getElementById('cert-modal-id').textContent = 'Registration / Certificate ID: ' + cert.license + ' · ' + cert.issuer;
      document.getElementById('cert-modal-img').src = cert.imageSrc;
      document.getElementById('cert-modal-full').href = cert.imageSrc;
      document.getElementById('cert-modal-entity').textContent = cert.entityName;
      document.getElementById('cert-modal-download').href = cert.imageSrc;
      document.getElementById('cert-modal-download').setAttribute('download', cert.id + '-certificate.jpg');
      var modalEl = document.getElementById('cert-lightbox-modal');
      modalEl.classList.add('is-open');
      modalEl.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeCertModal() {
      var modalEl = document.getElementById('cert-lightbox-modal');
      modalEl.classList.remove('is-open');
      modalEl.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    document.getElementById('cert-lightbox-modal').addEventListener('click', function(e) {
      if (e.target === this) closeCertModal();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeCertModal();
    });
    </script>`
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. FAQS.HTML
// ─────────────────────────────────────────────────────────────────────────────
function generateFaqsPage() {
  const faqs = [
    {
      id: "gen-1",
      category: "General",
      question: "Who is India Essential Oils?",
      answer: "India Essential Oils is a premier manufacturing and export division of Mother Herbs Pvt. Ltd. Operating from New Delhi, India, we run certified steam distillation distilleries, mechanical cold-pressing units, and supercritical CO2 extraction autoclaves, supplying 100% pure botanical oils to global pharmaceutical, cosmetic, flavoring, and perfumery industries.",
      highlight: "Mother Herbs Pvt. Ltd. Division",
    },
    {
      id: "gen-2",
      category: "General",
      question: "What is your Minimum Order Quantity (MOQ)?",
      answer: "Our standard Minimum Order Quantity (MOQ) for commercial wholesale starts from 5 kg to 25 kg in UN-certified aluminum canisters or HDPE containers. For new formulation development, laboratory testing, and technical validation, we supply 1 kg evaluation samples with complete CoA dossiers.",
      highlight: "1 kg Samples • 5 kg Bulk MOQ",
    },
    {
      id: "gen-3",
      category: "General",
      question: "What manufacturing standards and certifications do your facilities maintain?",
      answer: "Our facilities operate under stringent international quality frameworks, holding ISO 9001:2015 (Quality Management), GMP (Good Manufacturing Practices) Compliance, Ministry of MSME Udyam Registration, and active in-house GC-MS testing.",
      highlight: "ISO 9001:2015 • GMP Certified • MSME Registered",
    },
    {
      id: "ord-1",
      category: "Ordering",
      question: "What is the standard 3-step procedure to place a B2B order?",
      answer: "We follow a transparent 3-step ordering process: (1) Submit Your Enquiry with product requirements and quantity via our online form or sales desk; (2) Quotation & Technical Verification where you receive lot pricing, batch CoA, and evaluation samples; and (3) Order Confirmation & 48-Hour Dispatch upon formal Proforma Invoice (PI) validation.",
      highlight: "3-Step Procurement Flow",
    },
    {
      id: "ord-2",
      category: "Ordering",
      question: "How quickly are wholesale orders dispatched?",
      answer: "Promptness in service is our hallmark. We maintain extensive bulk stocks of standard botanical distillates in our climate-controlled warehouse, allowing standard wholesale orders to be packaged and dispatched within 48 hours of payment confirmation.",
      highlight: "48-Hour Order Dispatch",
    },
    {
      id: "ord-3",
      category: "Ordering",
      question: "Do you supply evaluation samples before bulk ordering?",
      answer: "Yes, we provide pre-shipment evaluation samples (100g to 1kg) for formulators, laboratories, and quality teams. Every sample batch matches the commercial consignment lot and includes a lot-specific Certificate of Analysis (CoA) and GC-MS chromatogram.",
      highlight: "Lot-Matched Pre-Shipment Samples",
    },
    {
      id: "ord-4",
      category: "Ordering",
      question: "What payment terms and currencies do you support?",
      answer: "We accept international Wire Transfers (T/T), Letter of Credit (L/C) for container contracts, and standard commercial banking methods. Quotations and invoices can be issued in USD, EUR, GBP, and INR.",
      highlight: "USD • EUR • GBP • T/T & L/C",
    },
    {
      id: "qual-1",
      category: "Quality",
      question: "What laboratory testing is conducted on each batch?",
      answer: "Every production batch undergoes comprehensive testing in our analytical lab: Dual Gas Chromatography-Mass Spectrometry (GC-MS) for chemical constituent profiling, Refractive Index, Optical Rotation, Specific Gravity, Peroxide Value, and microbial screening. Full batch dossiers and CoAs are provided with every delivery.",
      highlight: "Dual GC-MS Analysis • Full CoAs",
    },
    {
      id: "qual-2",
      category: "Quality",
      question: "What are Supercritical CO2 Extracts and why are they superior?",
      answer: "Supercritical CO2 extracts are natural botanical oils crafted using clean carbon dioxide gas at physiological temperatures (31.1°C) rather than extreme heat or chemical petrochemical solvents. Because no scorching heat is applied, the extracts preserve the true, fresh scent and complete bioactive profile of the living plant with zero chemical residues.",
      highlight: "100% Pure • Zero Solvent Residues",
    },
    {
      id: "qual-3",
      category: "Quality",
      question: "Are your essential oils 100% pure and unadulterated?",
      answer: "Absolutely. We supply 100% pure, natural, and therapeutic-grade essential oils. Our oils contain zero synthetic fragrances, petrochemical fillers, parabens, phthalates, or adulterants, fully complying with IFRA, IP, BP, USP, and Ph. Eur. pharmacopoeial standards.",
      highlight: "100% Pure & Natural • Pharmacopoeial Grade",
    },
    {
      id: "pack-1",
      category: "Packaging",
      question: "What bulk packaging sizes and materials do you offer?",
      answer: "We supply industrial UN-certified packaging: 1 kg, 5 kg, 10 kg, and 25 kg seamless aluminum canisters; 25 kg and 50 kg virgin food-grade HDPE carboys; and 200 kg heavy-gauge galvanized iron/epoxy-phenolic lined steel export drums fitted with Tri-Sure tamper-evident seals.",
      highlight: "5kg Aluminum • 25kg HDPE • 200kg Steel Drums",
    },
    {
      id: "pack-2",
      category: "Packaging",
      question: "Do you offer retail dropper bottling and private labeling (OEM)?",
      answer: "Yes! We provide turnkey OEM and private label services. Options include 5ml to 500ml amber, clear, cobalt blue, and matte frosted glass bottles fitted with European orifice reducers, calibrated pipettes, mist atomizers, or treatment pumps, complete with custom label printing and secondary box packing.",
      highlight: "Turnkey Private Label & Custom Closures",
    },
    {
      id: "pack-3",
      category: "Packaging",
      question: "What is cleanroom nitrogen inerting / displacement capping?",
      answer: "Nitrogen inerting purges the headspace of bottles and drums with pure food-grade nitrogen gas immediately before hermetic sealing. This displaces all atmospheric oxygen, preventing oxidation and preserving active aromatics and therapeutic potency during maritime export.",
      highlight: "Oxygen Displacement • Extended Shelf-Life",
    },
    {
      id: "ship-1",
      category: "Shipping",
      question: "Which global countries and regions do you export to?",
      answer: "We export bulk botanical consignments worldwide, including to the United States, United Kingdom, Germany, France, Australia, Canada, United Arab Emirates, Japan, and South Korea, fully complying with regional customs and import regulations.",
      highlight: "Worldwide Delivery Across Major Regions",
    },
    {
      id: "ship-2",
      category: "Shipping",
      question: "What export customs documentation accompanies shipments?",
      answer: "Every export consignment is accompanied by a full regulatory packet: Commercial Invoice, Packing List, Certificate of Analysis (CoA), Material Safety Data Sheet (MSDS / SDS 16-point), Certificate of Origin (COO), and Phytosanitary Certificates where applicable.",
      highlight: "Complete MSDS, CoA & Export Documentation",
    },
    {
      id: "ship-3",
      category: "Shipping",
      question: "How do you handle Hazardous / Dangerous Goods (DG) shipping?",
      answer: "Essential oils with flash points below 60°C are categorized as Class 3 Flammable Liquids under IATA/ICAO regulations. Our certified dangerous goods specialists package them into UN-rated canisters and handle all DG declarations for frictionless airline and customs transit.",
      highlight: "IATA Certified Dangerous Goods Handling",
    },
  ];

  const categories = [
    { id: "All", label: "All Questions", count: faqs.length },
    { id: "General", label: "General & Company", count: faqs.filter(f => f.category === "General").length },
    { id: "Ordering", label: "Ordering & Dispatch", count: faqs.filter(f => f.category === "Ordering").length },
    { id: "Quality", label: "Quality & GC-MS", count: faqs.filter(f => f.category === "Quality").length },
    { id: "Packaging", label: "Packaging & OEM", count: faqs.filter(f => f.category === "Packaging").length },
    { id: "Shipping", label: "Shipping & Export", count: faqs.filter(f => f.category === "Shipping").length },
  ];

  return renderLayout({
    title: "Frequently Asked Questions (FAQs) | India Essential Oils",
    description: "Common questions regarding wholesale MOQ, 48-hour order dispatch, GC-MS testing, OEM packaging, and international export logistics.",
    breadcrumbs: `<a href="index.html" style="color: #2A5A45; text-decoration: none;">Home</a> <span>/</span> <span style="color: #17362B; font-weight: 700;">FAQs</span>`,
    content: `
    <div style="max-width: 960px; margin: 32px auto 64px; padding: 0 clamp(16px, 4vw, 48px);">
      
      <!-- Page Header -->
      <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="font-family: var(--font-lora); font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; color: #17362B; line-height: 1.15; margin: 0 0 16px 0;">
          Frequently Asked Questions
        </h1>
        <p style="font-size: 1.15rem; color: #496358; max-width: 720px; margin: 0 auto; line-height: 1.7;">
          Find clear answers to common questions about our botanical distillation, bulk MOQs, in-house GC-MS testing, international shipping logistics, and custom OEM packaging.
        </p>
      </div>

      <!-- Live Search Bar -->
      <div style="max-width: 720px; margin: 0 auto 32px;">
        <div style="position: relative; display: flex; align-items: center; background: rgba(255, 255, 255, 0.95); border-radius: 8px; border: 1.5px solid rgba(42, 90, 69, 0.25); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); padding: 8px 16px 8px 22px;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0; margin-right: 12px;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" id="faq-search-input" placeholder="Search FAQs (e.g., MOQ, 48-hour dispatch, GC-MS, CO2 extracts, packaging...)" style="width: 100%; border: none; outline: none; background: transparent; font-size: 0.95rem; color: #17362B;">
          <button id="faq-clear-btn" style="display: none; background: none; border: none; color: #2A5A45; font-size: 0.85rem; font-weight: 700; cursor: pointer; padding: 4px 10px;">Clear</button>
        </div>
      </div>

      <!-- Category Filter Pills -->
      <div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 10px; margin-bottom: 40px;">
        ${categories.map(cat => `
        <button class="faq-category-btn ${cat.id === 'All' ? 'active' : ''}" data-category="${cat.id}" style="padding: 8px 18px; border-radius: 8px; font-size: 0.86rem; font-weight: 600; cursor: pointer; border: 1px solid #E2EDE7; background: #F5F6F2; color: #496358; transition: all 0.2s ease;">
          ${escapeHtml(cat.label)} <span style="font-size: 0.76rem; opacity: 0.75; margin-left: 2px;">(${cat.count})</span>
        </button>`).join('')}
      </div>

      <!-- Accordion List -->
      <div id="faq-accordion-list" style="display: flex; flex-direction: column; gap: 16px;">
        ${faqs.map(faq => `
        <div class="faq-item liquid-glass-elevated" data-id="${faq.id}" data-category="${faq.category}" style="border-radius: 10px; background: rgba(255, 255, 255, 0.94); border: 1.5px solid rgba(42, 90, 69, 0.18); overflow: hidden; box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08); transition: border-color 0.2s;">
          <button class="faq-question-btn" style="width: 100%; padding: 20px 24px; background: transparent; border: none; cursor: pointer; text-align: left; display: flex; justify-content: space-between; align-items: center; gap: 16px;">
            <div style="display: flex; align-items: center; flex: 1;">
              <h3 style="font-size: 1.05rem; font-weight: 700; color: #17362B; margin: 0; line-height: 1.35;">
                ${escapeHtml(faq.question)}
              </h3>
            </div>
            <div class="faq-chevron" style="width: 32px; height: 32px; border-radius: 50%; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #2A5A45; transition: transform 0.25s ease, background-color 0.25s ease;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </button>
          
          <div class="faq-answer-panel" style="display: none; padding: 0 24px 22px; border-top: 1px solid rgba(42, 90, 69, 0.1); padding-top: 16px;">
            <p style="font-size: 0.95rem; color: #496358; line-height: 1.7; margin: 0;">
              ${escapeHtml(faq.answer)}
            </p>
          </div>
        </div>`).join('')}
      </div>

      <div id="faq-empty-state" style="display: none; text-align: center; padding: 48px 20px;">
        <div style="margin-bottom: 16px; display: flex; justify-content: center;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background: rgba(42, 90, 69, 0.08); display: flex; align-items: center; justify-content: center;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
        </div>
        <h3 style="font-family: var(--font-lora); color: #17362B; font-size: 1.3rem;">No matching questions found</h3>
        <p style="color: #5B7368; font-size: 0.95rem;">Try searching for another keyword like "MOQ", "GC-MS", "samples", or "shipping".</p>
      </div>

    </div>

    <style>
    .faq-category-btn.active {
      background: #2A5A45 !important;
      color: #FFFFFF !important;
      border-color: #2A5A45 !important;
      box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08) !important;
    }
    .faq-item.expanded {
      border-color: rgba(42, 90, 69, 0.4) !important;
    }
    .faq-item.expanded .faq-chevron {
      transform: rotate(180deg);
      background: #2A5A45 !important;
      color: #FFFFFF !important;
    }
    </style>

    <script>
    (function() {
      var searchInput = document.getElementById('faq-search-input');
      var clearBtn = document.getElementById('faq-clear-btn');
      var categoryBtns = document.querySelectorAll('.faq-category-btn');
      var faqItems = document.querySelectorAll('.faq-item');
      var emptyState = document.getElementById('faq-empty-state');
      
      var currentCategory = 'All';
      var currentSearch = '';

      // Expand first 2 items by default
      if (faqItems[0]) toggleFaq(faqItems[0], true);
      if (faqItems[3]) toggleFaq(faqItems[3], true);

      function toggleFaq(item, forceOpen) {
        var panel = item.querySelector('.faq-answer-panel');
        var isExpanded = item.classList.contains('expanded');
        var willOpen = forceOpen !== undefined ? forceOpen : !isExpanded;
        
        if (willOpen) {
          item.classList.add('expanded');
          panel.style.display = 'block';
        } else {
          item.classList.remove('expanded');
          panel.style.display = 'none';
        }
      }

      faqItems.forEach(function(item) {
        var btn = item.querySelector('.faq-question-btn');
        btn.addEventListener('click', function() {
          toggleFaq(item);
        });
      });

      function filterFaqs() {
        var visibleCount = 0;
        var query = currentSearch.toLowerCase().trim();

        faqItems.forEach(function(item) {
          var itemCategory = item.getAttribute('data-category');
          var text = item.textContent.toLowerCase();
          
          var matchesCategory = (currentCategory === 'All' || itemCategory === currentCategory);
          var matchesQuery = (query === '' || text.indexOf(query) !== -1);

          if (matchesCategory && matchesQuery) {
            item.style.display = '';
            visibleCount++;
          } else {
            item.style.display = 'none';
          }
        });

        if (visibleCount === 0) {
          emptyState.style.display = 'block';
        } else {
          emptyState.style.display = 'none';
        }
      }

      categoryBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          categoryBtns.forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          currentCategory = btn.getAttribute('data-category');
          filterFaqs();
        });
      });

      searchInput.addEventListener('input', function() {
        currentSearch = searchInput.value;
        if (currentSearch) {
          clearBtn.style.display = 'inline-block';
        } else {
          clearBtn.style.display = 'none';
        }
        filterFaqs();
      });

      clearBtn.addEventListener('click', function() {
        searchInput.value = '';
        currentSearch = '';
        clearBtn.style.display = 'none';
        filterFaqs();
        searchInput.focus();
      });
    })();
    </script>`
  });
}

module.exports = {
  generateInfrastructurePage,
  generateQualityPage,
  generateCertificationsPage,
  generateFaqsPage
};

