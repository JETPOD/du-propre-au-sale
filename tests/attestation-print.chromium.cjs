// Requires Playwright, Chromium and Poppler (pdftotext and pdfinfo).
// Run with: node --test tests/attestation-print.chromium.cjs
// Set CHROMIUM_PATH to use a system Chromium instead of Playwright’s.
// With ATTESTATION_BASELINE set to the old script path, also compare pagination and text.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { test } = require('node:test');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const script = path.join(root, 'attestation.js');
const origin = 'https://attestation.test';
const gameFiles = new Map([
  ['/', 'index.html'],
  ...['style.css', 'favicon.svg', 'analytics.js', 'data.js', 'attestation.js', 'app.js']
    .map((file) => [`/${file}`, file]),
]);
const firstName = 'Camille Dupont';
const secondName = 'Morgan Martin';
const service = 'Service fictif';

async function fixture(t, { scriptPath = script, game = false } = {}) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
  });
  t.after(() => browser.close());
  const context = await browser.newContext({ offline: true, serviceWorkers: 'block' });
  await context.routeWebSocket('**/*', (socket) => socket.close());
  await context.route('**/*', (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin || request.method() !== 'GET' || url.search) return route.abort();
    if (!game && url.pathname === '/') {
      return route.fulfill({ contentType: 'text/html', body: '<!doctype html><body>Jeu de test</body>' });
    }
    const file = game && gameFiles.get(url.pathname);
    if (file) return route.fulfill({ path: path.join(root, file) });
    return route.abort();
  });
  const page = await context.newPage();
  await page.goto(origin);
  // page.pdf() captures the actual print layout and sends Chromium’s afterprint.
  await page.evaluate(() => {
    window.printCalls = 0;
    window.print = () => { window.printCalls += 1; };
  });
  if (!game) await page.addScriptTag({ path: scriptPath });
  return page;
}

async function submit(page, name, calls = 1) {
  await page.evaluate(() => SGAttestation.open({ jeu: 'Jeu de test', ratio: 0.95 }));
  await page.locator('#sga-name').fill(name);
  await page.locator('#sga-fn').fill(service);
  await page.locator('.sga-ok').click();
  await page.waitForFunction((count) => window.printCalls === count, calls);
}

async function assertClean(page, name) {
  await page.waitForFunction(() =>
    !document.querySelector('#sga-print, .sga-dlg') &&
    !document.documentElement.classList.contains('sga-printing'));
  const html = await page.content();
  assert.ok(!html.includes(name) && !html.includes(service));
  assert.deepEqual(await page.context().storageState(), { cookies: [], origins: [] });
  assert.equal(await page.evaluate(() => sessionStorage.length), 0);
}

function pages(info) {
  const count = /Pages:\s+(\d+)/.exec(info);
  assert.ok(count, info);
  return Number(count[1]);
}

async function render(page, printOptions) {
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, ...printOptions });
  const text = execFileSync('pdftotext', ['-layout', '-', '-'], { input: pdf, encoding: 'utf8' });
  const info = execFileSync('pdfinfo', ['-'], { input: pdf, encoding: 'utf8' });
  return { text, info };
}

test('deux PDF A4 successifs ne contiennent que le nom correspondant', async (t) => {
  const page = await fixture(t);
  const baselinePath = process.env.ATTESTATION_BASELINE;
  const baseline = baselinePath && await fixture(t, { scriptPath: baselinePath });
  const options = process.env.EXPLICIT_A4 ? { format: 'A4', landscape: true } : {};
  for (const [index, name] of [firstName, secondName].entries()) {
    await submit(page, name, index + 1);
    const { text, info } = await render(page, options);
    assert.ok(text.includes(name));
    assert.ok(!text.includes(index === 0 ? secondName : firstName));
    assert.ok(text.includes(service));
    if (baseline) {
      await submit(baseline, name, index + 1);
      const original = await render(baseline, options);
      const cleanReference = s => s.replace(/SG-\d{8}-[A-Z0-9]{3}/g, 'SG-REFERENCE');
      console.log('PDF pages, original and patched:', pages(original.info), pages(info));
      console.log('Contains text by page:', text.split('\f').slice(0, -1).map(p => Boolean(p.trim())));
      assert.equal(pages(info), pages(original.info));
      assert.equal(cleanReference(text), cleanReference(original.text));
    }
    const size = /Page size:\s+([\d.]+) x ([\d.]+) pts/.exec(info);
    assert.ok(size, info);
    assert.ok(Math.abs(Number(size[1]) - 841.89) < 2, info);
    assert.ok(Math.abs(Number(size[2]) - 595.28) < 2, info);
    await assertClean(page, name);
  }
});

test('le navigateur bloque les requêtes externes et retire les champs après annulation', async (t) => {
  const page = await fixture(t, { game: true });
  const external = 'https://blocked.attestation.test/';
  const blocked = page.waitForEvent('requestfailed', { predicate: (request) => request.url() === external });
  await assert.rejects(page.evaluate((url) => fetch(url), external), /Failed to fetch/);
  assert.equal((await blocked).failure().errorText, 'net::ERR_FAILED');

  await page.evaluate(() => SGAttestation.open({ jeu: 'Jeu de test', ratio: 0.95 }));
  await page.locator('#sga-name').fill(firstName);
  await page.locator('#sga-fn').fill(service);
  await page.locator('.sga-no').click();
  await assertClean(page, firstName);
  await page.evaluate(() => SGAttestation.open({ jeu: 'Jeu de test', ratio: 0.95 }));
  for (const selector of ['#sga-name', '#sga-fn']) {
    assert.equal(await page.locator(selector).inputValue(), '');
  }
});

async function playModule(page, id, overrides = {}) {
  await page.evaluate(({ id, overrides }) => {
    const click = (selector) => {
      const button = document.querySelector(selector);
      if (!button || button.disabled) throw new Error(`Action indisponible : ${selector}`);
      button.click();
    };
    const module = window.MODULES.find((entry) => entry.id === id);
    for (const item of module.items) {
      // Les index restent stables même si le jeu mélange les propositions.
      const override = overrides[item.id];
      switch (item.type) {
        case 'choice': {
          const index = override ?? item.options.findIndex((option) => option.g === 'ok');
          click(`.opts [data-i="${index}"]`);
          break;
        }
        case 'multi':
          item.options.forEach((option, index) => {
            if (option.pick && index !== override) click(`.opts [data-i="${index}"]`);
          });
          break;
        case 'order':
          for (const index of override ?? item.steps.keys()) click(`#pool [data-i="${index}"]`);
          break;
        case 'sort':
          item.rows.forEach((row, index) => {
            const zone = override?.[index] ?? row.z;
            click(`.srow[data-r="${index}"] [data-z="${zone}"]`);
          });
          break;
        default:
          throw new Error(`Mécanique inconnue : ${item.type}`);
      }
      if (item.type !== 'choice') click('#validate');
      click('#next');
    }
  }, { id, overrides });
}

for (const [label, module, overrides] of [
  ['sous-classement à risque en réanimation', 1, { '1.3': { 2: 0 } }],
  ['oubli du pulvérisateur sans étiquette', 1, { '1.4': 1 }],
  ['inversion de la tournée à risque', 2, { '2.1': [1, 0, 2] }],
]) {
  test(`${label} : zéro point et palier Participation`, async (t) => {
    const page = await fixture(t, { game: true });
    await page.locator(`[data-start="${module}"]`).click();
    await playModule(page, module, overrides);
    assert.match(await page.locator('.score').innerText(), /18 points sur 20/);
    assert.equal(await page.locator('.stat.crit b').innerText(), '1');
    await page.locator('#attest').click();
    assert.equal(await page.locator('.sga-badge').innerText(), 'Palier : Participation');
  });
}

for (const { label, answers, score, verdict, palier } of [
  {
    label: 'parcours à 60/62 avec une erreur critique',
    // Choix du détergent-désinfectant habituel pour C. difficile.
    answers: { '3.1': 1 },
    score: '60 points sur 62 · 1 erreur à risque',
    verdict: 'Des erreurs à risque ont été relevées',
    palier: 'Participation',
  },
  {
    label: 'parcours à 48/62 sans erreur critique',
    answers: { '1.2': 1, '1.5': 1, '1.6': 3, '1.7': 1, '1.8': 2, '1.9': 1, '1.10': 1 },
    score: '48 points sur 62 · 0 erreur à risque',
    verdict: 'Seuil de réussite non atteint',
    palier: 'Participation',
  },
  {
    label: 'parcours sans faute',
    answers: {},
    score: '62 points sur 62 · 0 erreur à risque',
    verdict: 'Très bonne maîtrise des règles du bionettoyage',
    palier: 'Réussite avec excellence',
  },
]) {
  test(label, async (t) => {
    const page = await fixture(t, { game: true });
    await page.locator('[data-full]').click();
    for (const [module, next] of [[1, '#cont'], [2, '#cont'], [3, '#final']]) {
      await playModule(page, module, answers);
      await page.locator(next).click();
    }
    assert.ok((await page.locator('.score').innerText()).includes(score));
    assert.ok(await page.getByText(verdict, { exact: false }).isVisible());
    await page.locator('#attest').click();
    assert.equal(await page.locator('.sga-badge').innerText(), `Palier : ${palier}`);
  });
}
