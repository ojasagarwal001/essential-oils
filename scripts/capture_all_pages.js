const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const PAGES = [
  'index.html',
  'products.html',
  'product-detail.html',
  'about.html',
  'about-profile.html',
  'about-why-us.html',
  'about-countries-we-serve.html',
  'about-industries-we-serve.html',
  'about-how-to-order.html',
  'about-trust-we-built.html',
  'packaging.html',
  'packaging-sizes.html',
  'packaging-process.html',
  'packaging-policy.html',
  'packaging-shipment-policy.html',
  'infrastructure.html',
  'quality.html',
  'certifications.html',
  'batch-lookup.html',
  'request-quote.html',
  'contact.html',
  'faqs.html',
  'blog.html',
  'blog-detail.html',
  'privacy.html',
  'terms.html',
  'admin.html'
];

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const outputDir = path.join(__dirname, '../scratch/screenshots');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log(`Starting automated visual capture of all ${PAGES.length} pages...`);

const results = [];

for (const page of PAGES) {
  const filePath = path.resolve(__dirname, '..', page);
  if (!fs.existsSync(filePath)) {
    console.error(`Page missing: ${page}`);
    results.push({ page, status: 'MISSING' });
    continue;
  }

  const outName = page.replace('.html', '');
  const desktopOut = path.join(outputDir, `${outName}_desktop.png`);
  
  // Use file:/// URL
  const fileUrl = `file://${filePath}`;

  try {
    const cmd = `"${chromePath}" --headless --screenshot="${desktopOut}" --window-size=1280,900 "${fileUrl}"`;
    execSync(cmd, { stdio: 'pipe', timeout: 15000 });
    const stat = fs.statSync(desktopOut);
    console.log(`✓ ${page.padEnd(30)} -> ${stat.size} bytes`);
    results.push({ page, status: 'SUCCESS', size: stat.size });
  } catch (err) {
    console.error(`✗ ${page.padEnd(30)} -> ERROR: ${err.message}`);
    results.push({ page, status: 'ERROR', error: err.message });
  }
}

console.log('\n--- Capture Summary ---');
const successCount = results.filter(r => r.status === 'SUCCESS').length;
console.log(`Total captured: ${successCount} / ${PAGES.length}`);

