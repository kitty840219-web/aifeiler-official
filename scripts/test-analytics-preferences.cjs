const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync('public/analytics-preferences.html', 'utf8');
const preference = fs.readFileSync('out/analytics-preferences.html', 'utf8');
const analytics = fs.readFileSync('out/analytics.js', 'utf8');
assert.equal(preference, source, 'the exact standalone preference page must be included in the static export');
assert.equal(analytics, fs.readFileSync('public/analytics.js', 'utf8'));
const origin = 'https://www.aifeiler-design.com';
const endpoint = 'https://aifeiler-ask-xiaoai.kitty840219.chatgpt.site/api/analytics-event';
const PREF = 'aifeiler-analytics-optout-v1', VISITOR = 'aifeiler-anonymous-browser-v1';
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const fixtureHTML = '<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>Isolated analytics test fixture</title><body><a href="https://lin.ee/testing-only" onclick="return false">測試LINE</a><script src="/analytics.js"></script></body></html>';

async function isolated(browser, width, options = {}) {
  const context = await browser.newContext({ viewport: { width, height: width < 700 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const calls = [], blocked = [];
  // Use the real official host name inside a completely intercepted test context.
  // Webdriver override only exercises the existing production client code in this
  // mock. No route ever calls continue() or reaches the live collector/site.
  await context.addInitScript(({ gpc, dnt, broken }) => {
    Object.defineProperty(navigator, 'webdriver', { value: false, configurable: true });
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: !!gpc, configurable: true });
    Object.defineProperty(navigator, 'doNotTrack', { value: dnt ? '1' : null, configurable: true });
    Object.defineProperty(window, 'doNotTrack', { value: null, configurable: true });
    if (broken) {
      for (const method of ['getItem','setItem','removeItem']) {
        const real = Storage.prototype[method];
        Storage.prototype[method] = function(key, ...args) {
          if (key === 'aifeiler-analytics-optout-v1' || key === 'aifeiler-anonymous-browser-v1') throw new DOMException('Storage blocked in QA', 'SecurityError');
          return real.apply(this, [key, ...args]);
        };
      }
    }
  }, options);
  await context.route('**/*', async route => {
    const req = route.request(), u = new URL(req.url());
    if (req.url() === endpoint) {
      const headers = { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'cache-control': 'no-store' };
      if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
      assert.equal(req.method(), 'POST');
      calls.push(req.postDataJSON());
      return route.fulfill({ status: 200, contentType: 'application/json', headers, body: '{"ok":true}' });
    }
    if (u.origin === origin && req.method() === 'GET') {
      if (u.pathname === '/analytics-preferences.html') return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: preference });
      if (u.pathname === '/analytics.js') return route.fulfill({ status: 200, contentType: 'application/javascript; charset=utf-8', body: analytics });
      if (u.pathname === '/works/') return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: fixtureHTML });
    }
    blocked.push({ method: req.method(), origin: u.origin, path: u.pathname });
    return route.abort();
  });
  const page = await context.newPage();
  return { context, page, calls, blocked };
}
async function prefPage(page) {
  const r = await page.goto(origin + '/analytics-preferences.html', { waitUntil: 'domcontentloaded' });
  assert.equal(r.status(), 200);
  await page.locator('#status').waitFor();
  assert.equal(await page.getByRole('link', { name: '返回艾飛樂官網' }).getAttribute('href'), '/');
  assert.equal(await page.locator('script[src]').count(), 0, 'preference page must never load analytics or any remote script');
}
async function worksPage(page) {
  const r = await page.goto(origin + '/works/', { waitUntil: 'domcontentloaded' });
  assert.equal(r.status(), 200);
  await page.getByRole('link', { name: '測試LINE' }).waitFor();
}
async function keys(page) {
  return page.evaluate(([pref, visitor]) => [localStorage.getItem(pref), localStorage.getItem(visitor)], [PREF, VISITOR]);
}
async function count(calls, expected) {
  const deadline = Date.now() + 7000;
  while (calls.length < expected && Date.now() < deadline) await wait(35);
  assert.equal(calls.length, expected);
}
async function still(calls, expected) {
  await wait(350);
  assert.equal(calls.length, expected);
}
async function verifyResponsive(page, width) {
  const d = await page.evaluate(() => {
    const buttons = [...document.querySelectorAll('button')].map(b => { const r = b.getBoundingClientRect(); return { l:r.left, r:r.right, h:r.height }; });
    return { w:document.documentElement.clientWidth, scroll:document.documentElement.scrollWidth, buttons };
  });
  assert.equal(d.w, width);
  assert.ok(d.scroll <= width + 1 && d.buttons.every(b => b.l >= 0 && b.r <= width && b.h >= 44), JSON.stringify(d));
}
(async () => {
  fs.mkdirSync('webdesign-demo-screens', { recursive: true });
  for (const [engine, impl] of [['chromium', chromium], ['webkit', webkit]]) {
    const browser = await impl.launch({ headless: true });
    try {
      for (const width of [320,390,1280]) {
        const f = await isolated(browser, width), {page, context, calls} = f;
        try {
          // Opening the standalone page does not write preferences, generate an
          // anonymous identifier, or send any mock analytics requests.
          await prefPage(page);
          assert.match(await page.locator('#status').innerText(), /目前允許計入匿名統計/);
          assert.deepEqual(await keys(page), [null, null]);
          await still(calls, 0);
          await verifyResponsive(page, width);
          if (engine === 'chromium' && width === 390) await page.screenshot({ path:'webdesign-demo-screens/analytics-preferences-included-mobile.png' });
          await worksPage(page);
          await count(calls, 1);
          assert.equal(calls[0].event, 'page_view');
          const original = calls[0].visitor;
          assert.equal((await keys(page))[1], original);
          await page.getByRole('link', {name:'測試LINE'}).click();
          await count(calls, 2);
          assert.equal(calls[1].event, 'outbound_click');
          assert.equal(calls[1].action, 'line');

          await prefPage(page);
          assert.deepEqual(await keys(page), [null, original], 'opening alone must not mutate existing visitor');
          await page.getByRole('button', {name:'排除這個瀏覽器',exact:true}).click();
          assert.match(await page.locator('#status').innerText(), /已排除這個瀏覽器/);
          assert.match(await page.locator('#feedback').innerText(), /設定完成/);
          assert.deepEqual(await keys(page), ['1', null]);
          await page.reload({waitUntil:'domcontentloaded'});
          assert.match(await page.locator('#status').innerText(), /已排除這個瀏覽器/);
          if (engine === 'chromium' && width === 390) await page.screenshot({path:'webdesign-demo-screens/analytics-preferences-excluded-mobile.png'});
          await worksPage(page);
          await still(calls, 2);
          await page.getByRole('link', {name:'測試LINE'}).click();
          await still(calls, 2);
          assert.deepEqual(await keys(page), ['1', null]);

          await prefPage(page);
          await page.getByRole('button', {name:'恢復計入統計',exact:true}).click();
          assert.match(await page.locator('#status').innerText(), /目前允許計入匿名統計/);
          assert.match(await page.locator('#feedback').innerText(), /設定完成/);
          assert.deepEqual(await keys(page), [null, null], 'restore itself must not create an identifier');
          await still(calls, 2);
          await worksPage(page);
          await count(calls, 3);
          assert.equal(calls[2].event, 'page_view');
          assert.notEqual(calls[2].visitor, original, 'previous anonymous browser ID was cleared on exclusion');
          await page.getByRole('link', {name:'測試LINE'}).click();
          await count(calls, 4);
          assert.equal(calls[3].event,'outbound_click');
          assert.equal(calls[3].visitor, calls[2].visitor);
          assert.equal(calls[3].viewId, calls[2].viewId);
          console.log('ANALYTICS PREF REAL UI',engine,width,'opening no mutation; exclusion 0 new views/clicks; restore creates fresh anonymous id only on actual navigation; all network mocked PASS');
        } finally { await context.close(); }
      }
      for (const privacy of [{gpc:true},{dnt:true}]) {
        const {context,page,calls} = await isolated(browser,390,privacy);
        try {
          await prefPage(page);
          assert.match(await page.locator('#status').innerText(), /瀏覽器隱私保護已排除匿名統計/);
          await page.getByRole('button',{name:'恢復計入統計',exact:true}).click();
          assert.match(await page.locator('#feedback').innerText(), /瀏覽器隱私保護仍然生效/);
          assert.deepEqual(await keys(page), [null,null]);
          await worksPage(page);
          await still(calls,0);
          await page.getByRole('link',{name:'測試LINE'}).click();
          await still(calls,0);
          console.log('ANALYTICS PREF privacy precedence',engine,privacy,'PASS');
        } finally { await context.close(); }
      }
      const {context,page,calls}=await isolated(browser,390,{broken:true});
      try {
        await prefPage(page);
        assert.match(await page.locator('#status').innerText(), /無法讀取瀏覽器設定/);
        await page.getByRole('button',{name:'排除這個瀏覽器',exact:true}).click();
        assert.match(await page.locator('#feedback').innerText(), /無法確認設定已儲存/);
        assert.equal(await page.locator('#feedback').getAttribute('data-error'),'true');
        await worksPage(page);
        await still(calls,0);
        console.log('ANALYTICS PREF inaccessible browser storage remains fail-closed',engine,'PASS');
      } finally { await context.close(); }
    } finally { await browser.close(); }
  }
})().catch(e=>{console.error(e);process.exitCode=1});
