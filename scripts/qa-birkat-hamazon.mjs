import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.QA_URL||'http://127.0.0.1:3000';
const browser=await chromium.launch({headless:true});
const reports=[];
let count=0;
await mkdir('outputs/qa',{recursive:true});
try {
for(const viewport of [{width:390,height:844},{width:1440,height:1000}]) {
 const context=await browser.newContext({viewport,locale:'he-IL',timezoneId:'Asia/Jerusalem'});
 const page=await context.newPage();const errors=[];const missing=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()===404&&r.url().startsWith(origin)){const platformOnly=new URL(origin).hostname==='127.0.0.1'&&new URL(r.url()).pathname==='/_vercel/insights/script.js';if(!platformOnly)missing.push(r.url());}});
 const button=(name)=>page.getByRole('button',{name:name.replace(/ ←$/,''),exact:true});
 const enter=async(tradition,occasion)=>{
   await page.goto(origin,{waitUntil:'networkidle'});
   await page.getByRole('button',{name:tradition==='sephardi'?/^ספרדי/:/^אשכנזי/}).click();
   await page.getByRole('button',{name:/^יעלה ויבוא בתפילת/}).click();
   const other=button('בחר מועד אחר');if(await other.count())await other.click();
   await button(`${occasion} ←`).click();
   await button('ברכת המזון ←').click();
 };
 const result=async(kind)=>{
  await page.getByRole('heading',{name:'מה לעשות עכשיו',exact:true}).waitFor();
  const action=await page.locator('.result-action').textContent();
  assert(action&&!action.includes('undefined'));
  assert.match(action,kind);
  assert(await page.locator('.result-detail a').count()>0,'source required');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow');
  const small=await page.locator('.result-buttons button').evaluateAll(btns=>btns.some(b=>b.getBoundingClientRect().height<44));assert(!small);
  count++;
 };
 const noShabbat=()=>button('לא, הסעודה לא הייתה בשבת ←').click();
 for(const tradition of ['sephardi','ashkenazi']){
  await enter(tradition,'ראש חודש');await page.getByRole('button',{name:/^סיימתי את ברכת המזון/}).click();await noShabbat();await result(/אל תחזור/);
  await button('חזרה לשלב הקודם').click();await page.getByRole('button',{name:/^שבת — שכחתי גם/}).click();await result(/חזור לראש/);
  await button('חזרה לשלב הקודם').click();await page.getByRole('button',{name:/^שבת, סעודה שלישית/}).click();await result(/אל תחזור/);
  await button('בדיקה חדשה').click();await page.getByRole('heading',{name:'לפי איזה מנהג אתה נוהג?'}).waitFor();
  await enter(tradition,'ראש חודש');await page.getByRole('button',{name:/^סיימתי ״בונה ירושלים״/}).click();await noShabbat();await result(/השלמה/);
  const formula=await page.locator('.completion-formula').textContent();assert.equal(formula.includes('אלוהינו'),tradition==='ashkenazi');
  await page.screenshot({path:`outputs/qa/birkat-${tradition}-${viewport.width}.png`,fullPage:true});
  for(const occasion of ['פסח – חול המועד','סוכות – חול המועד','הושענא רבה']){await enter(tradition,occasion);await page.getByRole('button',{name:/^אני כבר ב״הטוב/}).click();await noShabbat();await result(/אל תחזור/);}
  await enter(tradition,'שבועות');await page.getByRole('button',{name:/^אני כבר ב״הטוב/}).click();await noShabbat();await page.getByRole('button',{name:/^סעודת החובה ביום/}).click();await button('איש ←').click();await result(tradition==='ashkenazi'?/חזור לראש/:/אל תחזור/);
  await enter(tradition,'פסח – יום טוב');await page.getByRole('button',{name:/^סיימתי את ברכת המזון/}).click();await noShabbat();await page.getByRole('button',{name:/^סעודת ליל הסדר/}).click();await result(/חזור לראש/);
  await enter(tradition,'סוכות – יום טוב');await page.getByRole('button',{name:/^אני כבר ב״הטוב/}).click();await noShabbat();await page.getByRole('button',{name:/^סעודת הלילה הראשון/}).click();await button('אישה ←').click();await result(tradition==='sephardi'?/אל תחזור/:/מחלוקת/);
  await enter(tradition,'ראש השנה');await page.getByRole('button',{name:/^סיימתי את ברכת המזון/}).click();await noShabbat();await page.getByRole('button',{name:/^סעודת החובה ביום/}).click();await result(tradition==='sephardi'?/אל תחזור/:/מחלוקת/);
  await enter(tradition,'יום כיפור');await page.getByRole('button',{name:/^סיימתי את ברכת המזון/}).click();await noShabbat();await result(/אל תחזור/);
 }
 // Regression: the Rosh Chodesh night Amidah exception stays separate from Birkat Hamazon.
 await page.goto(origin);await page.getByRole('button',{name:/^אשכנזי/}).click();await page.getByRole('button',{name:/^יעלה ויבוא בתפילת/}).click();if(await button('בחר מועד אחר').count())await button('בחר מועד אחר').click();await button('ראש חודש ←').click();await button('ערבית ←').click();await page.getByRole('button',{name:/^התחלתי ״מודים״/}).click();await result(/אל תחזור/);
 await page.goto(`${origin}/birkat-hamazon`);assert(await page.getByRole('heading',{level:1}).count()===1);
 assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
 assert.equal(await page.locator('html').getAttribute('lang'),'he');
 await page.screenshot({path:`outputs/qa/article-${viewport.width}.png`,fullPage:true});
 assert.deepEqual(errors,[],'no browser errors');assert.deepEqual(missing,[],'no missing assets');
 reports.push({viewport,scenarios:count,errors,missing});await context.close();
}
for(const path of ['/robots.txt','/sitemap.xml','/birkat-hamazon']){
 const response=await fetch(origin+path);assert.equal(response.status,200);
 const body=await response.text();if(path==='/sitemap.xml')assert(body.includes('/birkat-hamazon'));if(path==='/birkat-hamazon'){assert(body.includes('rel="canonical"'));assert(body.includes('ברכת המזון'));assert(!body.includes('noindex'));}
}
console.log(JSON.stringify({origin,passed:count,reports},null,2));
}finally{await browser.close();}
