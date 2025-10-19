import puppeteer from 'puppeteer';

test('we can setup browser', async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.setExtraHTTPHeaders({ 'x-user-id': '68ea74a27343db95ad48c63c' });
  await page.goto('http://localhost:5000/api/v1/users');
  await page.screenshot({ path: `${__dirname}.png`, fullPage: true });
});
