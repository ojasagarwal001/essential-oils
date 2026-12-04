/**
 * scripts/pages/contact_page.js
 * Static contact page — Corporate Headquarters info only. No form.
 */

const { renderLayout, escapeHtml } = require('../site_template.js');
const { COMPANY_INFO } = require('../../js/company-data.js');

function generateContactPage() {
  const content = `
<div style="background-color: #F5F6F2; min-height: 100vh; padding: 40px 24px 80px; max-width: 900px; margin: 0 auto; width: 100%; box-sizing: border-box;">

  <!-- Page Header -->
  <div style="text-align: center; margin-bottom: 48px;">
    <h1
      style="font-size: clamp(2rem, 3.4vw, 2.75rem); font-weight: 700; font-family: var(--font-lora); color: #17362B; line-height: 1.15; margin-bottom: 16px;"
    >
      Contact Us
    </h1>

    <p style="font-size: 1.1rem; color: #496358; max-width: 680px; margin: 0 auto; line-height: 1.7;">
      Reach our New Delhi distillery headquarters directly for wholesale procurement, analytical documentation, and export inquiries.
    </p>
  </div>

  <!-- Corporate Headquarters Card -->
  <div
    class="liquid-glass-elevated"
    style="border-radius: 12px; padding: 40px 36px; background-color: rgba(255, 255, 255, 0.92); border: 1.5px solid rgba(42, 90, 69, 0.22); box-shadow: 0 1px 3px rgba(23, 54, 43, 0.08);"
  >
    <!-- Card Header -->
    <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 32px;">
      <div style="width: 48px; height: 48px; border-radius: 8px; background-color: rgba(42, 90, 69, 0.12); color: #2A5A45; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
      </div>
      <h2 style="font-size: 1.5rem; font-weight: 700; font-family: var(--font-lora); color: #17362B; margin: 0;">
        Corporate Headquarters
      </h2>
    </div>

    <!-- Info rows -->
    <div style="display: flex; flex-direction: column; gap: 24px;">

      <!-- Company Structure -->
      <div>
        <div style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px;">
          Company Structure
        </div>
        <div style="font-size: 1.05rem; color: #17362B; font-weight: 700;">
          ${escapeHtml(COMPANY_INFO.name)}
        </div>
        <div style="font-size: 0.9rem; color: #496358; margin-top: 2px;">
          A Division of ${escapeHtml(COMPANY_INFO.parentCompany)}
        </div>
      </div>

      <!-- Plant & Office Location -->
      <div>
        <div style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px;">
          Plant &amp; Office Location
        </div>
        <div style="font-size: 0.95rem; color: #17362B; display: flex; align-items: flex-start; gap: 8px; line-height: 1.6;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0; margin-top: 3px;"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${escapeHtml(COMPANY_INFO.contact.address)}</span>
        </div>
      </div>

      <!-- Operating Hours -->
      <div>
        <div style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px;">
          Operating Hours
        </div>
        <div style="font-size: 0.95rem; color: #17362B; display: flex; align-items: center; gap: 8px;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>Monday &ndash; Friday: 9:00 AM &ndash; 6:00 PM (IST)</span>
        </div>
      </div>

      <!-- Official Contacts -->
      <div>
        <div style="font-size: 0.75rem; font-weight: 700; color: #2A5A45; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 10px;">
          Official Contacts
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          <div style="font-size: 0.95rem; color: #17362B; display: flex; align-items: center; gap: 10px;">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <a href="mailto:${escapeHtml(COMPANY_INFO.contact.email)}" style="color: #2A5A45; font-weight: 700; text-decoration: none;">${escapeHtml(COMPANY_INFO.contact.email)}</a>
          </div>
          <div style="font-size: 0.95rem; color: #17362B; display: flex; align-items: center; gap: 10px;">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#2A5A45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <a href="tel:${escapeHtml(COMPANY_INFO.contact.phone.replace(/[^0-9+]/g, ''))}" style="color: #17362B; font-weight: 700; text-decoration: none;">${escapeHtml(COMPANY_INFO.contact.phone)}</a>
          </div>
        </div>
      </div>

    </div>
  </div>

</div>
`;

  return renderLayout({
    title: 'Contact Us',
    description: 'Contact India Essential Oils — Corporate headquarters address, email, and telephone for wholesale procurement and export inquiries.',
    activeNav: 'contact',
    content: content,
    extraScripts: '',
  });
}

module.exports = { generateContactPage };
