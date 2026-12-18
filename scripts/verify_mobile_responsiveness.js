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

async function runMobileInspection() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9230',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=375,812',
    'about:blank'
  ]);

  let retries = 25;
  let target = null;
  while (retries-- > 0) {
    await new Promise(r => setTimeout(r, 200));
    try {
      const res = await fetch('http://127.0.0.1:9230/json/list');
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
  console.log('   INDIA ESSENTIAL OILS — MOBILE (375px) VIEWPORT RESPONSIVE AUDIT');
  console.log('='.repeat(70));

  const report = [];

  for (let i = 0; i < PAGES.length; i++) {
    const pageName = PAGES[i];
    const filePath = path.resolve(__dirname, '..', pageName);
    const fileUrl = `file://${filePath}`;

    uncaughtErrors.length = 0;

    await send('Page.navigate', { url: fileUrl });
    await new Promise(r => setTimeout(r, 400));

    const checkRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const body = document.body;
        const main = document.querySelector('main');
        const footer = document.querySelector('footer');
        const hamburger = document.querySelector('#mobile-menu-toggle');
        const desktopNav = document.querySelector('.desktop-nav');

        const rectMain = main ? main.getBoundingClientRect() : null;
        const rectFooter = footer ? footer.getBoundingClientRect() : null;

        const hamburgerVisible = hamburger ? (window.getComputedStyle(hamburger).display !== 'none') : false;
        const desktopNavHidden = desktopNav ? (window.getComputedStyle(desktopNav).display === 'none') : true;

        return {
          windowInnerWidth: window.innerWidth,
          bodyScrollWidth: document.documentElement.scrollWidth,
          bodyClientWidth: document.documentElement.clientWidth,
          footerWidth: rectFooter ? Math.round(rectFooter.width) : 0,
          footerTop: rectFooter ? Math.round(rectFooter.top) : 0,
          mainBottom: rectMain ? Math.round(rectMain.bottom) : 0,
          hamburgerVisible,
          desktopNavHidden
        };
      })()`,
      returnByValue: true
    });

    const pageData = checkRes.result.value;

    const noHorizontalOverflow = pageData.bodyScrollWidth <= pageData.bodyClientWidth + 1;
    const footerBelowMain = pageData.footerTop >= pageData.mainBottom - 100;
    const hamburgerOk = pageData.hamburgerVisible && pageData.desktopNavHidden;
    const jsErrors = uncaughtErrors.length;

    const pass = noHorizontalOverflow && footerBelowMain && hamburgerOk && jsErrors === 0;

    const statusBadge = pass ? '✓ PASS' : '✗ FAIL';
    console.log(`[${(i + 1).toString().padStart(2, '0')}/27] ${statusBadge} ${pageName.padEnd(30)} | Win:${pageData.windowInnerWidth}px | FtrW:${pageData.footerWidth}px | Overflow:${pageData.bodyScrollWidth - pageData.bodyClientWidth}px | Nav:${hamburgerOk ? 'Mobile' : 'Desktop'}`);

    report.push({
      page: pageName,
      pass,
      noHorizontalOverflow,
      footerBelowMain,
      hamburgerOk,
      jsErrors,
      details: pageData
    });
  }

  console.log('='.repeat(70));
  const totalPassed = report.filter(r => r.pass).length;
  console.log(`MOBILE AUDIT RESULT: ${totalPassed} / ${PAGES.length} PAGES FULLY PASSED`);
  if (totalPassed === PAGES.length) {
    console.log('🎉 ALL 27 PAGES ARE 100% MOBILE RESPONSIVE WITH ZERO HORIZONTAL OVERFLOW!');
  } else {
    console.log('⚠️ Mobile issues detected in:');
    report.filter(r => !r.pass).forEach(r => console.log(`  - ${r.page}: noOverflow=${r.noHorizontalOverflow}, ftrBelow=${r.footerBelowMain}, hamburger=${r.hamburgerOk}`));
  }
  console.log('='.repeat(70));

  ws.close();
  chrome.kill();
}

runMobileInspection().catch(console.error);

