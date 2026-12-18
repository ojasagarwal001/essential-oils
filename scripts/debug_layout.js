const { spawn } = require('child_process');

async function debug() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9224',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1280,900',
    'about:blank'
  ]);

  await new Promise(r => setTimeout(r, 600));
  const res = await fetch('http://127.0.0.1:9224/json/list');
  const [target] = await res.json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const pending = new Map();
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const reqId = id++;
      pending.set(reqId, { resolve, reject });
      ws.send(JSON.stringify({ id: reqId, method, params }));
    });
  }
  ws.onmessage = (e) => {
    const data = JSON.parse(e.data);
    if (data.id && pending.has(data.id)) {
      pending.get(data.id).resolve(data.result);
      pending.delete(data.id);
    }
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: require('url').pathToFileURL(require('path').resolve(__dirname, '../index.html')).href });
  await new Promise(r => setTimeout(r, 600));

  const r = await send('Runtime.evaluate', {
    expression: `(() => {
      const f = document.querySelector('footer');
      const m = document.querySelector('main');
      const b = document.body;
      return {
        windowInnerWidth: window.innerWidth,
        windowInnerHeight: window.innerHeight,
        bodyScrollWidth: document.documentElement.scrollWidth,
        bodyClientWidth: document.documentElement.clientWidth,
        bodyOffsetWidth: document.body.offsetWidth,
        footer: f ? {
          offsetWidth: f.offsetWidth,
          clientWidth: f.clientWidth,
          rect: f.getBoundingClientRect().toJSON ? f.getBoundingClientRect().toJSON() : {
            top: f.getBoundingClientRect().top,
            left: f.getBoundingClientRect().left,
            width: f.getBoundingClientRect().width,
            height: f.getBoundingClientRect().height
          }
        } : 'NO_FOOTER',
        main: m ? {
          rect: {
            top: m.getBoundingClientRect().top,
            bottom: m.getBoundingClientRect().bottom,
            width: m.getBoundingClientRect().width,
            height: m.getBoundingClientRect().height
          }
        } : 'NO_MAIN'
      };
    })()`,
    returnByValue: true
  });

  console.log(JSON.stringify(r.result.value, null, 2));

  ws.close();
  chrome.kill();
}
debug().catch(console.error);

