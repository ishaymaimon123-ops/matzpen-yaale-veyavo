import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.QA_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch();
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 850 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.clock.setFixedTime(new Date('2026-12-06T09:00:00Z'));
    await page.goto(origin);
    await page.getByText('מצפן מוכן לשימוש גם בלי אינטרנט.', { exact: true }).waitFor();
    const originalDate = await page.locator('.dayline').innerText();
    await context.setOffline(true);
    await page.clock.setFixedTime(new Date('2026-12-07T10:00:00Z'));
    await page.reload();
    await page.getByText(/מצפן מוכן לשימוש|אין חיבור לאינטרנט/).waitFor();
    await page.waitForFunction(previous => document.querySelector('.dayline')?.textContent !== previous, originalDate);
    const button = name => page.getByRole('button', { name });
    for (const festival of ['חנוכה', 'פורים']) {
      for (const setting of [/^תפילת העמידה/, /^ברכת המזון/]) {
        await button(festival === 'חנוכה' ? /^ספרדי/ : /^אשכנזי/).click();
        await button(/^על הניסים בחנוכה/).click();
        await button(new RegExp('^' + festival)).click();
        await button(setting).click();
        await button(/^אמרתי ״ברוך אתה ה׳״/).click();
        await page.getByText(/אין לחזור על (העמידה|ברכת המזון)/).waitFor();
        assert.match(await page.locator('.completion-card').innerText(), festival === 'חנוכה' ? /בימי מתתיה/ : /בימי מרדכי ואסתר/);
        assert.ok(await page.locator('.result-detail a').count());
        await button('חזרה לשלב הקודם').click();
        await button(/^עברתי את/).click();
        await page.getByText('חזור למקום של ״על הניסים״.').waitFor();
        await button('בדיקה חדשה').click();
      }
    }
    await button(/^ספרדי/).click();
    await button(/^ברך עלינו/).click();
    await button(/^שכחתי להגיד/).click();
    await button(/^ב״שמע קולנו״/).click();
    await button(/^אמרתי ״ברוך אתה ה׳״/).click();
    await page.getByText('ותן טל ומטר לברכה', { exact: true }).waitFor();
    await button('בדיקה חדשה').click();
    await button(/^ספרדי/).click();
    await button(/^יעלה ויבוא/).click();
    if (await button('בחר מועד אחר').isVisible()) await button('בחר מועד אחר').click();
    await button('ראש חודש').click();
    await button('ערבית').click();
    await button(/^התחלתי ״מודים״/).click();
    await page.getByRole('heading', { name: 'מה לעשות עכשיו' }).waitFor();
    await page.getByRole('link', { name: 'מקורות', exact: true }).click();
    await page.getByRole('heading', { name: 'מקורות והבהרות', exact: true }).waitFor();
    await page.getByRole('heading', { name: 'על הניסים בחנוכה ובפורים' }).waitFor();
    await page.getByRole('link', { name: 'צור קשר', exact: true }).first().click();
    await page.getByLabel('שם מלא').fill('בדיקה מקומית');
    await page.getByLabel('כתובת אימייל').fill('test@example.com');
    await page.getByLabel('הודעה').fill('בדיקת הטופס במצב לא מקוון');
    await button('שליחת הודעה').click();
    await page.getByText(/לשליחת ההודעה יש להתחבר|בדקו את החיבור/).waitFor();
    assert.equal(await page.getByLabel('הודעה').inputValue(), 'בדיקת הטופס במצב לא מקוון');
    assert.deepEqual(errors, []);
    console.log(`Offline checks passed at ${width}px`);
    await context.close();
  }
} finally {
  await browser.close();
}
