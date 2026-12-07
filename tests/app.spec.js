// End-to-endtests voor de Portefeuillewaardering-tool.
// Alle data in deze tests is fictief; er wordt geen klantbestand gebruikt.
const { test, expect } = require('@playwright/test');

const TABS = ['kantoor', 'import', 'hist', 'waarde', 'rent', 'factoren', 'koop', 'fis', 'jur', 'verg', 'doc'];

// Vangt paginafouten en elk extern netwerkverzoek af: de tool moet volledig offline werken.
async function bewaak(page) {
  const fouten = [];
  page.on('pageerror', e => fouten.push('pageerror: ' + e.message));
  page.on('console', m => m.type() === 'error' && fouten.push('console: ' + m.text()));
  await page.route(u => !u.href.startsWith('http://127.0.0.1:4173/'), r => { fouten.push('extern verzoek: ' + r.request().url()); r.abort(); });
  return fouten;
}
const tab = (page, id) => page.click(`#tabs button[data-id="${id}"]`);

test('laadt zonder fouten, zonder netwerk en zonder browseropslag', async ({ page }) => {
  await page.addInitScript(() => {
    window.__opslag = 0;
    for (const n of ['localStorage', 'sessionStorage']) {
      try { const s = window[n]; for (const f of ['getItem', 'setItem', 'removeItem', 'clear']) { const o = s[f].bind(s); s[f] = (...a) => { window.__opslag++; return o(...a); }; } } catch (e) {}
    }
  });
  const fouten = await bewaak(page);
  await page.goto('/tool.html');
  await page.getByRole('button', { name: 'Demo laden' }).click();
  for (const id of TABS) await tab(page, id);
  expect(await page.evaluate(() => window.__opslag)).toBe(0);
  expect(fouten).toEqual([]);
});

test('demo levert een plausibele waardering op', async ({ page }) => {
  const fouten = await bewaak(page);
  await page.goto('/tool.html');
  await page.getByRole('button', { name: 'Demo laden' }).click();
  const eind = await page.evaluate(() => R.eind);
  expect(eind).toBeGreaterThan(50000);
  expect(eind).toBeLessThan(5000000);
  await tab(page, 'waarde');
  await expect(page.locator('#kpiWaarde')).toContainText('€');
  await expect(page.locator('#grTornado svg')).toBeVisible();
  expect(fouten).toEqual([]);
});

test('euro-invoer gebruikt Nederlandse notatie met duizendtallen', async ({ page }) => {
  await page.goto('/tool.html');
  const veld = page.locator('input[data-k="kantoor.volmacht"]');
  await veld.fill('25000');
  await veld.blur();
  await expect(veld).toHaveValue('25.000');
  expect(await page.evaluate(() => S.kantoor.volmacht)).toBe(25000);
  // "25.000" opnieuw invoeren mag niet als 25 worden gelezen
  await veld.fill('25.000'); await veld.blur();
  expect(await page.evaluate(() => S.kantoor.volmacht)).toBe(25000);
});

test('importeert een (fictief) maatschappij-overzicht', async ({ page }) => {
  const fouten = await bewaak(page);
  await page.goto('/tool.html');
  // Bouw een fictief overzicht in de browser met de ingebouwde SheetJS.
  const bytes = await page.evaluate(() => {
    const rijen = [['Overzicht portefeuille'], [], ['Relatienaam', 'Postcode', 'Huisnummer', 'Polisnummer', 'Product', 'Premie', 'Termijn', 'Provisie']];
    for (let i = 1; i <= 40; i++) rijen.push([`Relatie ${String(i).padStart(4, '0')}`, `${1000 + i} AA`, i, `P${10000 + i}`, i % 2 ? 'Woonhuisverzekering' : 'Autoverzekering', 600, 'Jaar', 120]);
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rijen), 'Polissen');
    return Array.from(new Uint8Array(XLSX.write(wb, { type: 'array', bookType: 'xlsx' })));
  });
  await tab(page, 'import');
  await page.setInputFiles('#fileIn', { name: 'Verzekeraar Test.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer: Buffer.from(bytes) });
  await expect(page.locator('#impTotaal')).toBeVisible();
  const tot = await page.evaluate(() => importTotalen());
  expect(Math.round(tot.prov)).toBe(40 * 120);
  expect(tot.relPart + tot.relZak).toBe(40);
  await page.getByRole('button', { name: 'Overnemen naar kantoorgegevens' }).click();
  expect(await page.evaluate(() => Object.values(S.prov).reduce((a, b) => a + b, 0))).toBe(4800);
  expect(fouten).toEqual([]);
});

test('Excel-export en rapport werken', async ({ page }) => {
  const fouten = await bewaak(page);
  await page.goto('/tool.html');
  await page.getByRole('button', { name: 'Demo laden' }).click();
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Excel-export' }).click()]);
  expect(dl.suggestedFilename()).toMatch(/\.xlsx$/);
  const [pop] = await Promise.all([page.waitForEvent('popup'), page.getByRole('button', { name: 'Rapport afdrukken' }).click()]);
  await pop.waitForLoadState();
  await expect(pop.locator('body')).toContainText('€');
  const koppen = await pop.$$eval('h2', h => h.map(x => x.textContent));
  for (const k of ['Conclusie', 'Uitgangspunten', 'Historie en verval', 'Klantanalyse', 'Opbouw waarde', 'Hypotheek-vervolgadvies', 'Gevoeligheid', 'Waardefactoren', 'Koopprijs en betaling', 'Fiscaal', 'Vergelijking varianten', 'Checklist'])
    expect(koppen.some(x => x.startsWith(k)), k).toBeTruthy();
  expect(await pop.$$eval('svg', s => s.length)).toBeGreaterThanOrEqual(4);
  expect(fouten).toEqual([]);
});

test('werkt op telefoonbreedte zonder horizontaal scrollen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/tool.html');
  await page.getByRole('button', { name: 'Demo laden' }).click();
  for (const id of ['kantoor', 'waarde', 'koop']) {
    await tab(page, id);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
});

test('werkt ingebed in een sandboxed iframe (Google Sites)', async ({ page }) => {
  const fouten = await bewaak(page);
  await page.goto('/tests/embed.html');
  const app = page.frameLocator('#app');
  await app.getByRole('button', { name: 'Demo laden' }).click();
  const frame = page.frame({ url: /tool\.html/ });
  expect(await frame.evaluate(() => R.eind)).toBeGreaterThan(0);
  // Afdrukken gaat via window.open(): moet een popup openen, ook vanuit de iframe.
  const [pop] = await Promise.all([page.context().waitForEvent('page'), app.getByRole('button', { name: 'Rapport afdrukken' }).click()]);
  await pop.waitForLoadState();
  await expect(pop.locator('body')).toContainText('€');
  // Download vanuit een iframe loopt via een nieuw venster (sandbox blokkeert vaak downloads).
  const [dl] = await Promise.all([page.context().waitForEvent('page').then(p => p.waitForEvent('download')), app.getByRole('button', { name: 'Excel-export' }).click()]);
  expect(dl.suggestedFilename()).toMatch(/\.xlsx$/);
  expect(fouten).toEqual([]);
});

test('download valt in een iframe zonder allow-downloads terug op een nieuw venster', async ({ page }) => {
  await page.route('**/tests/embed-zonder-downloads.html', r => r.fulfill({ contentType: 'text/html',
    body: '<!doctype html><meta charset="utf-8"><iframe id="app" src="/tool.html" style="width:100%;height:900px;border:0" sandbox="allow-scripts allow-popups allow-forms allow-same-origin allow-popups-to-escape-sandbox"></iframe>' }));
  await page.goto('/tests/embed-zonder-downloads.html');
  const app = page.frameLocator('#app');
  await app.getByRole('button', { name: 'Demo laden' }).click();
  const [dl] = await Promise.all([page.context().waitForEvent('page').then(p => p.waitForEvent('download')), app.getByRole('button', { name: 'Excel-export' }).click()]);
  expect(dl.suggestedFilename()).toMatch(/\.xlsx$/);
});

test('homepage en handleiding laden en linken naar de tool', async ({ page }) => {
  const fouten = await bewaak(page);
  for (const pagina of ['/', '/handleiding.html']) {
    await page.goto(pagina);
    await expect(page.locator('h1')).toBeVisible();
    for (const href of await page.$$eval('a[href$=".html"]', a => a.map(x => x.getAttribute('href')))) {
      expect((await page.request.get('/' + href.replace(/^\//, ''))).ok()).toBeTruthy();
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  for (const pagina of ['/', '/handleiding.html']) {
    await page.goto(pagina);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
  expect(fouten).toEqual([]);
});
