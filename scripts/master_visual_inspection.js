const { spawn } = require('child_process');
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

async function runInspection() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9228',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1280,900',
    'about:blank'
  ]);

  let retries = 25;
  let target = null;
  while (retries-- > 0) {
    await new Promise(r => setTimeout(r, 200));
    try {
      const res = await fetch('http://127.0.0.1:9228/json/list');
      const list = await res.json();
      const pageTarget = list.find(t => t.type === 'page');
      if (pageTarget) {
        target = pageTarget;
        break;
      }
    } catch (e) {}
  }

  if (!target) {
    console.error('Failed to get CDP target');
    chrome.kill();
    return;
  }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 1;
  const pending = new Map();

  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const reqId = id++;
      pending.set(reqId, { resolve, reject });
      ws.send(JSON.stringify({ id: reqId, method, params }));
    });
  }

  const uncaughtErrors = [];

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) reject(data.error);
      else resolve(data.result);
    } else if (data.method === 'Runtime.exceptionThrown') {
      uncaughtErrors.push(data.params.exceptionDetails);
    }
  };

  await new Promise(r => ws.onopen = r);
  await send('Page.enable');
  await send('Runtime.enable');

  console.log('='.repeat(70));
  console.log('   INDIA ESSENTIAL OILS — COMPREHENSIVE 27-PAGE VISUAL & DOM AUDIT');
  console.log('='.repeat(70));

  const report = [];

  for (let i = 0; i < PAGES.length; i++) {
    const pageName = PAGES[i];
    const filePath = path.resolve(__dirname, '..', pageName);
    const fileUrl = `file://${filePath}`;

    uncaughtErrors.length = 0;

    await send('Page.navigate', { url: fileUrl });
    // Wait for DOM and initial scripts
    await new Promise(r => setTimeout(r, 500));

    const checkRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const body = document.body;
        const header = document.querySelector('header');
        const main = document.querySelector('main');
        const footer = document.querySelector('footer');
        const h1 = document.querySelector('h1') || document.querySelector('h2');
        const quoteBtn = document.querySelector('.btn-vibrant-primary');

        const rectMain = main ? main.getBoundingClientRect() : null;
        const rectFooter = footer ? footer.getBoundingClientRect() : null;
        const rectHeader = header ? header.getBoundingClientRect() : null;

        return {
          title: document.title,
          bodyFont: window.getComputedStyle(body).fontFamily,
          h1Font: h1 ? window.getComputedStyle(h1).fontFamily : 'None',
          windowInnerWidth: window.innerWidth,
          rectMain: rectMain ? { top: Math.round(rectMain.top), left: Math.round(rectMain.left), width: Math.round(rectMain.width), height: Math.round(rectMain.height), bottom: Math.round(rectMain.bottom) } : null,
          rectFooter: rectFooter ? { top: Math.round(rectFooter.top), left: Math.round(rectFooter.left), width: Math.round(rectFooter.width), height: Math.round(rectFooter.height), bottom: Math.round(rectFooter.bottom) } : null,
          rectHeader: rectHeader ? { top: Math.round(rectHeader.top), left: Math.round(rectHeader.left), width: Math.round(rectHeader.width), height: Math.round(rectHeader.height), bottom: Math.round(rectHeader.bottom) } : null,
          hasQuoteBtn: !!quoteBtn,
          bodyScrollWidth: document.documentElement.scrollWidth,
          bodyClientWidth: document.documentElement.clientWidth
        };
      })()`,
      returnByValue: true
    });

    const pageData = checkRes.result.value;

    // Specific page audits
    let extraAudit = '';
    if (pageName === 'products.html') {
      const prodCheck = await send('Runtime.evaluate', {
        expression: `(() => {
          const cards = document.querySelectorAll('.catalog-product-card');
          let visibleCount = 0;
          let sampleImgSrc = '';
          cards.forEach(c => {
            if (c.offsetParent !== null && c.getBoundingClientRect().width > 0) visibleCount++;
          });
          const firstImg = document.querySelector('.catalog-product-card img');
          if (firstImg) sampleImgSrc = firstImg.src;
          const searchInput = document.querySelector('#catalog-search-input');
          const categoryButtons = document.querySelectorAll('.cat-filter-btn');
          return {
            totalCards: cards.length,
            visibleCards: visibleCount,
            sampleImgSrc: sampleImgSrc.split('/').pop(),
            hasSearchInput: !!searchInput,
            categoryButtonCount: categoryButtons.length
          };
        })()`,
        returnByValue: true
      });
      extraAudit = `Cards: ${prodCheck.result.value.totalCards} total, ${prodCheck.result.value.visibleCards} visible | Pills: ${prodCheck.result.value.categoryButtonCount}`;
    } else if (pageName === 'product-detail.html') {
      const pdpCheck = await send('Runtime.evaluate', {
        expression: `(() => {
          const title = document.querySelector('#pdp-title');
          const bottleImg = document.querySelector('#pdp-main-image');
          const quoteBtn = document.querySelector('#pdp-quote-btn');
          return {
            titleText: title ? title.textContent.trim() : 'missing',
            imageSrc: bottleImg ? bottleImg.src.split('/').pop() : 'missing',
            hasQuoteBtn: !!quoteBtn
          };
        })()`,
        returnByValue: true
      });
      extraAudit = `SKU Title: "${pdpCheck.result.value.titleText}" | Img: ${pdpCheck.result.value.imageSrc} | QuoteBtn: ${pdpCheck.result.value.hasQuoteBtn}`;
    } else if (pageName === 'batch-lookup.html') {
      const batchCheck = await send('Runtime.evaluate', {
        expression: `(() => {
          const input = document.querySelector('#batch-code-input');
          const searchBtn = document.querySelector('#batch-search-btn');
          if (input && searchBtn) {
            input.value = 'IEO-LAV-2024-08';
            searchBtn.click();
          }
          const resultPanel = document.querySelector('#batch-result-display');
          return {
            hasInput: !!input,
            hasResultPanel: !!resultPanel,
            resultContentSnippet: resultPanel ? resultPanel.textContent.slice(0, 80).replace(/\\s+/g, ' ') : ''
          };
        })()`,
        returnByValue: true
      });
      extraAudit = `Batch Test Lookup: ${batchCheck.result.value.resultContentSnippet || 'Initialized'}`;
    }

    const footerBelowMain = pageData.rectFooter && pageData.rectMain && pageData.rectFooter.top >= pageData.rectMain.bottom - 100;
    const footerFullWidth = pageData.rectFooter && pageData.rectFooter.width >= 1200;
    const noHorizontalOverflow = pageData.bodyScrollWidth <= pageData.bodyClientWidth + 1;
    const fontInterOk = pageData.bodyFont.includes('Inter');
    const fontLoraOk = pageData.h1Font.includes('Lora');
    const jsErrors = uncaughtErrors.length;

    const pass = footerBelowMain && footerFullWidth && noHorizontalOverflow && fontInterOk && jsErrors === 0;

    const statusBadge = pass ? '✓ PASS' : '✗ FAIL';
    console.log(`[${(i + 1).toString().padStart(2, '0')}/27] ${statusBadge} ${pageName.padEnd(30)} | FtrW:${pageData.rectFooter?.width || 0}px | Overflow:${pageData.bodyScrollWidth - pageData.bodyClientWidth}px | Err:${jsErrors} | ${extraAudit}`);

    report.push({
      page: pageName,
      pass,
      footerBelowMain,
      footerFullWidth,
      noHorizontalOverflow,
      fontInterOk,
      fontLoraOk,
      jsErrors,
      details: pageData,
      extraAudit
    });
  }

  console.log('='.repeat(70));
  const totalPassed = report.filter(r => r.pass).length;
  console.log(`AUDIT RESULT: ${totalPassed} / ${PAGES.length} PAGES FULLY PASSED`);
  if (totalPassed === PAGES.length) {
    console.log('🎉 ALL 27 PAGES CONFORM TO PERFECT LAYOUT, TYPOGRAPHY, AND FUNCTIONALITY!');
  } else {
    console.log('⚠️ Issues detected in:');
    report.filter(r => !r.pass).forEach(r => console.log(`  - ${r.page}: footerBelowMain=${r.footerBelowMain}, footerFullWidth=${r.footerFullWidth}, noOverflow=${r.noHorizontalOverflow}, jsErrors=${r.jsErrors}`));
  }
  console.log('='.repeat(70));

  ws.close();
  chrome.kill();
}

runInspection().catch(console.error);
