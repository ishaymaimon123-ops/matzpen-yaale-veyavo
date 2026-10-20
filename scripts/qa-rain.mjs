import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.QA_URL||'http://127.0.0.1:3000';
const browser=await chromium.launch({headless:true});
let passed=0;const reports=[];
await mkdir('outputs/qa',{recursive:true});
try{
for(const viewport of [{width:390,height:844},{width:1440,height:1000}]){
 const context=await browser.newContext({viewport,locale:'he-IL',timezoneId:'Asia/Jerusalem'});
 const page=await context.newPage();const errors=[],missing=[];
 const local=new URL(origin).hostname==='127.0.0.1';
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'&&!local)errors.push(m.text());});
 page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(origin)&&!(local&&new URL(r.url()).pathname==='/_vercel/insights/script.js'))missing.push({url:r.url(),status:r.status()});});
 const button=(name)=>page.getByRole('button',{name,exact:typeof name==='string'});
 const enter=async(tradition,mistake='winter')=>{
  await page.goto(origin,{waitUntil:'networkidle'});
  await button(tradition==='sephardi'?/^ספרדי/:/^אשכנזי/).click();
  await page.getByRole('heading',{name:'במה צריך עזרה?',exact:true}).waitFor();
  assert.equal(await page.locator('.choice-grid button').count(),2);
  await button(/^ברך עלינו שכחתי/).click();
  const names={winter:/^שכחתי להגיד ברך עלינו/,summer:/^אמרתי ברך עלינו בטעות בקיץ/,doubt:/^לא בטוח שאמרתי ברך עלינו/};
  assert(!(await page.locator('.wizard').innerText()).includes('בקשת גשמים'));
  if(mistake==='winter')await page.locator('.wizard').screenshot({path:`outputs/qa/rain-case-${tradition}-${viewport.width}.png`});
  await button(names[mistake]).click();
  if(mistake!=='doubt')assert.equal(await page.locator('.option.detailed small').count(),5,'every location has a prayer excerpt');
 };
 const position=async(value)=>{
  if(value.startsWith('years')||value==='after-years'){
   await button(/^בתוך ברך עלינו/).click();
   await button(value==='years-before-name'?/^עוד לא אמרתי ״ברוך אתה ה׳״/:value==='years-name'?/^אמרתי ״ברוך אתה ה׳״/:/^סיימתי ״מברך השנים״/).click();
  }else if(['shema-before-name','shema-name','after-shema'].includes(value)){
   await button(/^ב״שמע קולנו״ או מיד אחריה/).click();
   await button(value==='shema-before-name'?/^עוד לא אמרתי ״ברוך אתה ה׳״/:value==='shema-name'?/^אמרתי ״ברוך אתה ה׳״/:/^סיימתי ״שומע תפילה״/).click();
  }else if(['after-retzeh','netzor'].includes(value)){
   await button(/^ב״רצה״ או בהמשך התפילה/).click();
   await button(value==='netzor'?/^אני ב״אלוהי נצור״/:/^התחלתי ״רצה״/).click();
  }else await button(value==='finished'?/^סיימתי את העמידה/:/^אחרי שהתחלתי ״תקע בשופר״/).click();
 };
 const finish=async({fulfilled=false,firstEvening=false,interrupted=false}={})=>{
  for(let n=0;n<4;n++){
   const title=await page.locator('#rain-title').innerText();
   if(title==='מה לעשות עכשיו')return;
   if(title==='האם תיקנת את זה ב״שמע קולנו״?')await button(fulfilled?'כן, אמרתי שם ״ותן טל ומטר לברכה״':'לא, לא אמרתי את המשפט הזה ב״שמע קולנו״').click();
   else if(title==='האם אתה עדיין באמצע ״אלוהי נצור״?')await button(interrupted?'כבר עניתי לקדיש או לקדושה / יש פרט נוסף':/^עדיין באמצע אלוהי נצור/).click();
   else if(title==='האם זו ערבית הראשונה של ז׳ בחשוון?')await button(firstEvening?'כן — ערבית הראשונה של ליל ז׳ בחשוון':'לא — זו תפילה אחרת בתקופת החורף').click();
   else throw new Error(`Unexpected question: ${title}`);
  }
  throw new Error('Flow failed to reach result');
 };
 const check=async(pattern)=>{
  await page.getByRole('heading',{name:'מה לעשות עכשיו',exact:true}).waitFor();
  const action=await page.locator('.result-action').textContent();assert.match(action,pattern);assert(!action.includes('undefined'));
  assert(await page.locator('.result-detail a').count()>0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow');
  for(const rect of await page.locator('.result-buttons button').evaluateAll(bs=>bs.map(b=>({width:b.getBoundingClientRect().width,height:b.getBoundingClientRect().height})))){assert(rect.width>=44&&rect.height>=44);}
  assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
  passed++;
 };
 const positions=['years-before-name','years-name','after-years','before-shema','shema-before-name','shema-name','after-shema','after-retzeh','netzor','finished'];
 for(const tradition of ['sephardi','ashkenazi']){
  for(const p of positions){
   await enter(tradition);await position(p);await finish();
   const pattern=p==='years-name'?(tradition==='sephardi'?/למדני/:/פוסקים/):p==='finished'?/לראש תפילת/:['after-retzeh','netzor'].includes(p)?/לתחילת/:p==='before-shema'||(p==='after-years'&&tradition==='ashkenazi')?/המשך/:p==='shema-name'?/למדני/:/ותן טל ומטר/;
   await check(pattern);
   if(p==='shema-name'){const steps=await page.locator('.rain-instructions').innerText();assert(steps.includes('כאן לא אומרים את כל ברכת'));assert(steps.includes('כי אתה שומע'));assert(steps.includes('ברוך אתה ה׳ שומע תפילה'));assert.equal(await page.locator('.rain-instructions .say-words').nth(1).innerText(),'ותן טל ומטר לברכה');}
   if(p==='shema-name')await page.locator('.wizard').screenshot({path:`outputs/qa/rain-${tradition}-${viewport.width}.png`});
  }
  for(const p of ['years-before-name','years-name','before-shema','netzor','finished']){await enter(tradition,'summer');await position(p);await finish();await check(p==='years-name'?/למדני/:p==='finished'?/לראש תפילת/:/לתחילת/);}
  await enter(tradition);await position('finished');await finish({fulfilled:true});await check(/אין לחזור/);
  await enter(tradition,'doubt');await button(/^עברו שלושים יום והתרגלתי/).click();await check(/אין לחזור מחמת הספק/);
  await enter(tradition,'doubt');await button(/^טרם עברו שלושים יום/).click();await position('after-retzeh');await finish();await check(/לתחילת/);
  await enter(tradition);await position('netzor');await finish({interrupted:true});await check(/מומלץ לשאול רב/);
 }
 await enter('sephardi');await position('finished');await finish({firstEvening:true});await check(/בתנאי של נדבה/);
 assert(await page.locator('.completion-formula').textContent());
 // Back must discard later answers: change the same case to already fulfilled.
 await button(/חזרה לשלב הקודם/).click();await button('לא — זו תפילה אחרת בתקופת החורף').click();await check(/לראש תפילת/);
 await button(/חזרה לשלב הקודם/).click();await button(/חזרה לשלב הקודם/).click();await button('כן, אמרתי שם ״ותן טל ומטר לברכה״').click();await check(/אין לחזור/);
 await button('בדיקה חדשה').click();await page.getByRole('heading',{name:'לפי איזה מנהג אתה נוהג?',exact:true}).waitFor();
 // Topic back path and keyboard-only entry.
 await button(/^אשכנזי/).press('Enter');await button(/^ברך עלינו שכחתי/).press('Enter');await button('→ חזרה לשלב הקודם').click();
 await page.getByRole('heading',{name:'במה צריך עזרה?',exact:true}).waitFor();
 await page.locator('.wizard').screenshot({path:`outputs/qa/topic-${viewport.width}.png`});
 await button(/^יעלה ויבוא בתפילת/).press('Enter');await page.getByRole('heading',{name:'באיזה מועד מדובר?',exact:true}).waitFor();
 assert.deepEqual(errors,[],'no browser errors');assert.deepEqual(missing,[],'no broken application requests');
 reports.push({viewport,errors,missing});await context.close();
}
for(const path of ['/barech-aleinu','/sources','/sitemap.xml','/robots.txt']){const r=await fetch(origin+path);assert.equal(r.status,200);const body=await r.text();assert(!/noindex/.test(body));if(path==='/sitemap.xml')assert(body.includes('/barech-aleinu'));if(path==='/barech-aleinu'){assert(body.includes('rel="canonical"'));assert(body.includes('שומע תפילה'));}}
console.log(JSON.stringify({origin,passed,reports},null,2));
}finally{await browser.close();}
