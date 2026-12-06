import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ offline: true, viewport: { width, height: 844 } });
    const page = await context.newPage();
    const externalRequests = [];
    const errors = [];
    page.on('request', request => { if (/^https?:/.test(request.url())) externalRequests.push(request.url()); });
    page.on('pageerror', error => errors.push(error.message));
    await page.clock.setFixedTime(new Date('2026-12-06T13:00:00Z'));
    await page.goto(new URL('../public/matzpen-offline.html', import.meta.url).href);
    await page.getByText(/חנוכה – יום ב׳/).waitFor();
    const button = name => page.getByRole('button', { name });
    await button(/^ספרדי/).click();
    await button(/^על הניסים בחנוכה/).click();
    await button(/^חנוכה/).click();
    await button(/^תפילת העמידה/).click();
    await button(/^סיימתי את הברכה הזאת/).click();
    await page.getByText(/^מודים אנחנו לך על הניסים/).waitFor();
    await page.getByText(/ונודה לשמך הגדול סלה/).waitFor();
    await button('חזרה לשלב הקודם').click();
    await button(/^סיימתי את העמידה/).click();
    await page.getByText(/יצאת ידי חובה גם בלעדיה/).waitFor();
    assert.equal(await page.locator('.completion-card').count(), 0);
    assert.deepEqual(externalRequests, []);
    assert.deepEqual(errors, []);
    await context.close();
    console.log(`First launch from file, offline, passed at ${width}px`);
  }
} finally {
  await browser.close();
}
