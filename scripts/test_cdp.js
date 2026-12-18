const { spawn } = require('child_process');
const http = require('http');

async function testCDP() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-sandbox',
    'about:blank'
  ]);

  console.log('Chrome spawned, waiting for debugging endpoint...');

  let retries = 20;
  let target = null;
  while (retries-- > 0) {
    await new Promise(r => setTimeout(r, 200));
    try {
      const res = await fetch('http://127.0.0.1:9222/json/list');
      const list = await res.json();
      if (list && list.length > 0) {
        target = list[0];
        break;
      }
    } catch (e) {}
  }

  if (!target) {
    console.error('Failed to get CDP target');
    chrome.kill();
    return;
  }

  console.log('Target found:', target.webSocketDebuggerUrl);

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

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) reject(data.error);
      else resolve(data.result);
    }
  };

  await new Promise(r => ws.onopen = r);
  console.log('WebSocket connected. Enabling Page & Runtime...');

  await send('Page.enable');
  await send('Runtime.enable');

  const testFile = require('url').pathToFileURL(require('path').resolve(__dirname, '../index.html')).href;
  console.log('Navigating to', testFile);
  await send('Page.navigate', { url: testFile });
  await new Promise(r => setTimeout(r, 1000));

  const evalRes = await send('Runtime.evaluate', {
    expression: `({
      title: document.title,
      bodyFont: window.getComputedStyle(document.body).fontFamily,
      h1Font: document.querySelector('h1') ? window.getComputedStyle(document.querySelector('h1')).fontFamily : 'no h1',
      footerRect: document.querySelector('footer') ? document.querySelector('footer').getBoundingClientRect() : null,
      mainRect: document.querySelector('main') ? document.querySelector('main').getBoundingClientRect() : null,
      windowWidth: window.innerWidth,
      windowHeight: window.innerHeight
    })`,
    returnByValue: true
  });

  console.log('DOM Evaluation Result:\n', JSON.stringify(evalRes.result.value, null, 2));

  ws.close();
  chrome.kill();
}

testCDP().catch(console.error);

