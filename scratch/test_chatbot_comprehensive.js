const { spawn } = require('child_process');
const fs = require('fs');

async function runTest() {
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new',
    '--remote-debugging-port=9280',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1280,900',
    'about:blank'
  ]);

  let target = null;
  for (let i = 0; i < 25; i++) {
    await new Promise(r => setTimeout(r, 200));
    try {
      const res = await fetch('http://127.0.0.1:9280/json/list');
      const list = await res.json();
      target = list.find(t => t.type === 'page');
      if (target) break;
    } catch (e) {}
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

  const logs = [];
  const errors = [];
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.method === 'Runtime.consoleAPICalled') logs.push(data.params);
    if (data.method === 'Runtime.exceptionThrown') errors.push(data.params);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) reject(data.error);
      else resolve(data.result);
    }
  };
  await new Promise(r => ws.onopen = r);

  await send('Page.enable');
  await send('Runtime.enable');

  await send('Page.navigate', { url: 'file:///Users/pranavishwar/VisualStudio/IndiaEssentialOils/index.html' });
  await new Promise(r => setTimeout(r, 1200));

  console.log('Errors on load:', errors);

  // 1. Open Chatbot
  await send('Runtime.evaluate', {
    expression: `(() => {
      document.getElementById('chatbot-toggle-btn').click();
    })()`
  });
  await new Promise(r => setTimeout(r, 500));

  // Check popular questions count
  const popCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const qBtns = document.querySelectorAll('.chat-quick-q-btn');
      return {
        count: qBtns.length,
        firstLabel: qBtns[0] ? qBtns[0].innerText.trim() : null
      };
    })()`,
    returnByValue: true
  });
  console.log('Popular questions check:', popCheck.result.value);

  // Take screenshot of desktop fresh chatbot
  const desktopShot1 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('/Users/pranavishwar/.gemini/antigravity/brain/73d1cc21-0d70-4c7b-a7c2-26c9ae0057e4/chatbot_desktop_fresh.png', Buffer.from(desktopShot1.data, 'base64'));
  console.log('Saved chatbot_desktop_fresh.png');

  // 2. Click "Essential Oils Catalog" quick question
  await send('Runtime.evaluate', {
    expression: `(() => {
      const qBtn = document.querySelector('.chat-quick-q-btn[data-query*="What essential oils"]');
      if (qBtn) qBtn.click();
    })()`
  });
  await new Promise(r => setTimeout(r, 800));

  // Check bot response and link
  const respCheck1 = await send('Runtime.evaluate', {
    expression: `(() => {
      const actionLink = document.querySelector('#chatbot-window .chat-action-link');
      return {
        actionLinkLabel: actionLink ? actionLink.innerText.trim() : null,
        actionLinkHref: actionLink ? actionLink.getAttribute('href') : null
      };
    })()`,
    returnByValue: true
  });
  console.log('Response 1 check:', respCheck1.result.value);

  // 3. Ask about Lavender Oil
  await send('Runtime.evaluate', {
    expression: `(() => {
      const input = document.getElementById('chatbot-input');
      const form = document.getElementById('chatbot-form');
      input.value = "Tell me about lavender oil";
      form.dispatchEvent(new Event('submit', { cancelable: true }));
    })()`
  });
  await new Promise(r => setTimeout(r, 800));

  const respCheck2 = await send('Runtime.evaluate', {
    expression: `(() => {
      const prodCard = document.querySelector('#chatbot-window .chat-product-card');
      return {
        prodCardHref: prodCard ? prodCard.getAttribute('href') : null,
        prodCardText: prodCard ? prodCard.innerText.replace(/\\s+/g, ' ').trim() : null
      };
    })()`,
    returnByValue: true
  });
  console.log('Response 2 check (Lavender):', respCheck2.result.value);

  // Take screenshot of desktop conversation
  const desktopShot2 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('/Users/pranavishwar/.gemini/antigravity/brain/73d1cc21-0d70-4c7b-a7c2-26c9ae0057e4/chatbot_desktop_convo.png', Buffer.from(desktopShot2.data, 'base64'));
  console.log('Saved chatbot_desktop_convo.png');

  // 4. Test Unmatched / Fallback Query
  await send('Runtime.evaluate', {
    expression: `(() => {
      const input = document.getElementById('chatbot-input');
      const form = document.getElementById('chatbot-form');
      input.value = "What is the weather in Delhi?";
      form.dispatchEvent(new Event('submit', { cancelable: true }));
    })()`
  });
  await new Promise(r => setTimeout(r, 800));

  const fallbackCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const lastMsg = document.querySelector('#chatbot-messages-body > div:last-child');
      const links = lastMsg ? Array.from(lastMsg.querySelectorAll('a')).map(a => ({ text: a.innerText.trim(), href: a.getAttribute('href') })) : [];
      return { links };
    })()`,
    returnByValue: true
  });
  console.log('Fallback escalation check:', JSON.stringify(fallbackCheck.result.value, null, 2));

  // 5. Test Mobile Viewport (440x956)
  await send('Emulation.setDeviceMetricsOverride', {
    width: 440,
    height: 956,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 500));

  const mobileCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const win = document.getElementById('chatbot-window');
      const dock = document.getElementById('floating-actions-dock');
      const backdrop = document.getElementById('dock-mobile-backdrop');
      const rect = win.getBoundingClientRect();
      return {
        winBottom: rect.bottom,
        winHeight: rect.height,
        winWidth: rect.width,
        dockVisibility: getComputedStyle(dock).visibility,
        backdropDisplay: getComputedStyle(backdrop).display
      };
    })()`,
    returnByValue: true
  });
  console.log('Mobile layout check:', mobileCheck.result.value);

  const mobileShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('/Users/pranavishwar/.gemini/antigravity/brain/73d1cc21-0d70-4c7b-a7c2-26c9ae0057e4/chatbot_mobile_perfect.png', Buffer.from(mobileShot.data, 'base64'));
  console.log('Saved chatbot_mobile_perfect.png');

  chrome.kill();
  process.exit(0);
}

runTest().catch(e => {
  console.error(e);
  process.exit(1);
});

