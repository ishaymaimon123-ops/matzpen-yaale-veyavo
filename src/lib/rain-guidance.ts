import type { Source, Tradition } from './guidance';

export type RainMistake = 'omitted-winter' | 'asked-summer' | 'doubt-winter' | 'special';
export type RainPosition = 'years-before-name' | 'years-name' | 'after-years' | 'before-shema' | 'shema-before-name' | 'shema-name' | 'after-shema' | 'after-retzeh' | 'netzor' | 'last-yihyu' | 'finished';
export type RainHabit = 'first-thirty' | 'established' | 'special';
export type RainInput = { tradition: Tradition; mistake?: RainMistake; position?: RainPosition; habit?: RainHabit; askedInShema?: boolean; netzorInterrupted?: boolean; firstEvening?: boolean };
export type RainRule = { id: string; traditions: readonly Tradition[]; mistakes: readonly RainMistake[]; positions: readonly RainPosition[]; action: string; explanation: string; sourceIds: readonly string[]; kind: 'insert' | 'wait' | 'return-years' | 'restart' | 'continue' | 'clarify'; firstEvening?: boolean; internalNote?: string };
export type RainResult = RainRule;
const wiki = (name:string) => `https://he.wikisource.org/wiki/${name}`;
const yy = 'https://moreshet-maran.com/maagar-halachot/סימן-קיז-דיני-שאלת-טל-ומטר/';
export const rainSources: Record<string,Source> = {
  rainSA117: {id:'rainSA117',label:'שולחן ערוך, או״ח קי״ז, א׳, ג׳–ה׳',url:wiki('שולחן_ערוך_אורח_חיים_קיז')},
  rainMB117: {id:'rainMB117',label:'משנה ברורה, קי״ז, ס״ק ו׳, י״ד–י״ט',url:wiki('משנה_ברורה_על_אורח_חיים_קיז')},
  rainMB114: {id:'rainMB114',label:'משנה ברורה, קי״ד, ס״ק ל״ב, ל״ו–ל״ז',url:wiki('משנה_ברורה_על_אורח_חיים_קיד')},
  rainBH114: {id:'rainBH114',label:'ביאור הלכה, קי״ד, ו׳, ד״ה ״בלא חתימה״',url:wiki('ביאור_הלכה_על_אורח_חיים_קיד')},
  rainYY117: {id:'rainYY117',label:'ילקוט יוסף, תפילה כרך ב׳, קי״ז, ו׳–י״א, י״ח (עמ׳ פ״ה–צ׳, צ״ט)',url:yy},
  rainYYSeason: {id:'rainYYSeason',label:'ילקוט יוסף, קי״ז, א׳, ג׳, ט״ו–י״ח — זמן השאלה ונסיעות',url:yy},
  rainMordechai: {id:'rainMordechai',label:'מאמר מרדכי, ימות החול, פרק ט״ז, ברכת השנים, הערות ס״ה–ע״ד',url:'https://harav.org/books/yemot_hachol_16/'},
  rainOvadia: {id:'rainOvadia',label:'הלכה יומית, שאלות י״ד בחשוון תשע״ז: דעת מרן לאחר שם ה׳ בברכת השנים; עיקר הדין בשו״ע קי״ז',url:'https://halachayomit.co.il/he/Questions.aspx?CategoryID=-1&PageIndex=149'},
  rainAshName: {id:'rainAshName',label:'בית הוראה בראשות הרב עזריאל אויערבאך, שלוחה 110, ״שאילת טל ומטר״; מול מ״ב קי״ד ל״ב',url:'https://sheilot.com/il/hotline/view/16816/'},
};
const both: readonly Tradition[]=['sephardi','ashkenazi'];
const winter: readonly RainMistake[]=['omitted-winter','doubt-winter'];
export const rainPositions: readonly RainPosition[]=['years-before-name','years-name','after-years','before-shema','shema-before-name','shema-name','after-shema','after-retzeh','netzor','last-yihyu','finished'];
const ended:readonly RainPosition[]=['last-yihyu','finished'];
const define=(rule:RainRule)=>rule;
export const rainRules:readonly RainRule[]=[
  define({id:'RAIN-WINTER-YEARS-SEPH',traditions:['sephardi'],mistakes:winter,positions:['years-before-name'],kind:'insert',action:'אמור כעת ״ותן טל ומטר לברכה״, והמשך עד סוף ״ברך עלינו״.',explanation:'כשעוד לא אמרת את שם ה׳ בסוף הברכה, אפשר לתקן בתוך הברכה. המשך ממקום בקשת הגשמים עד סיום הברכה בנוסח החורף שבסידור.',sourceIds:['rainSA117','rainYY117']}),
  define({id:'RAIN-WINTER-YEARS-ASH',traditions:['ashkenazi'],mistakes:winter,positions:['years-before-name'],kind:'insert',action:'חזור למילים ״ותן טל ומטר לברכה״, ואמור משם עד סוף ״ברך עלינו״ כסדר.',explanation:'המשנה ברורה מורה להשלים את הבקשה בתוך הברכה ולסיים כסדרה, כך שהחתימה תבוא במקומה.',sourceIds:['rainSA117','rainMB117']}),
  define({id:'RAIN-WINTER-NAME-SEPH',traditions:['sephardi'],mistakes:winter,positions:['years-name'],kind:'return-years',action:'אמור ״למדני חוקיך״, וחזור לתחילת ״ברך עלינו״ בנוסח החורף.',explanation:'כך פורסמה דעת מרן הרב עובדיה יוסף לגבי מי שאמר את שם ה׳ אך טרם אמר ״מברך השנים״. גם במאמר מרדכי מובאת הוראה זו.',sourceIds:['rainSA117','rainMordechai','rainOvadia'],internalNote:'ילקוט יוסף ו׳ אינו מפרט את שלב שם ה׳. הלכה יומית כוללת שאלה מפורשת על ההבדל בניסוח ומייחסת את למדני לדעת מרן, בשם הריטב״א; מאמר מרדכי הוא מקור ספרדי ראשי נוסף מפורש.'}),
  define({id:'RAIN-WINTER-NAME-ASH-DISPUTE',traditions:['ashkenazi'],mistakes:winter,positions:['years-name'],kind:'clarify',action:'בנקודה הזאת יש הבדל בין הוראות הפוסקים. מומלץ לברר לפי מנהגך.',explanation:'יש המורים לומר ״למדני חוקיך״ ולתקן בתוך הברכה, ויש המורים לסיים ״מברך השנים״ ולהשלים בשומע תפילה. אין כאן הכרעה אחידה לכל מנהגי אשכנז.',sourceIds:['rainMB114','rainMB117','rainAshName','rainMordechai'],internalNote:'אין להציג היקש אוטומטי ממ״ב קי״ד ל״ב כפסיקה מוסכמת בנקודת שם ה׳ בברכת השנים; ההוראה המפורשת בבית ההוראה היא המשך לשומע תפילה. מייצגים את המחלוקת במקום לפשר.'}),
  define({id:'RAIN-WINTER-BETWEEN-SEPH',traditions:['sephardi'],mistakes:winter,positions:['after-years'],kind:'insert',action:'אמור כאן ״ותן טל ומטר לברכה״, והמשך ל״תקע בשופר״.',explanation:'לפי ילקוט יוסף, כל עוד לא התחלת אפילו את המילה ״תקע״, אפשר להשלים בין הברכות.',sourceIds:['rainSA117','rainYY117']}),
  define({id:'RAIN-WINTER-BETWEEN-ASH',traditions:['ashkenazi'],mistakes:winter,positions:['after-years'],kind:'wait',action:'המשך בתפילה. ב״שמע קולנו״ אמור ״ותן טל ומטר לברכה״.',explanation:'המשנה ברורה מעדיף להשלים בשומע תפילה גם אם עדיין לא התחלת תקע בשופר, כדי לצאת מכלל המחלוקת על השלמה בין הברכות.',sourceIds:['rainMB117','rainBH114']}),
  define({id:'RAIN-WINTER-WAIT-SHEMA',traditions:both,mistakes:winter,positions:['before-shema'],kind:'wait',action:'המשך עד ״שמע קולנו״, ושם אמור ״ותן טל ומטר לברכה״ לפני ״כי אתה שומע״.',explanation:'לא חוזרים ל״ברך עלינו״ כשעדיין אפשר להשלים בשומע תפילה. בתענית ציבור מבקשים את הגשמים לפני עננו.',sourceIds:['rainSA117','rainMB117','rainYY117']}),
  define({id:'RAIN-WINTER-IN-SHEMA',traditions:both,mistakes:winter,positions:['shema-before-name'],kind:'insert',action:'אמור כאן רק ״ותן טל ומטר לברכה״, ואז סיים את ״שמע קולנו״.',explanation:'אפשר לתקן את השכחה בתוך ״שמע קולנו״, לפני שסיימת את הברכה.',sourceIds:['rainSA117','rainMB117','rainYY117']}),
  define({id:'RAIN-WINTER-SHEMA-NAME',traditions:both,mistakes:winter,positions:['shema-name'],kind:'insert',action:'אמור ״למדני חוקיך״, ואז רק ״ותן טל ומטר לברכה״.',explanation:'עדיין לא אמרת ״שומע תפילה״ אחרי שם ה׳, ולכן אפשר לתקן כאן. סדר האמירה מפורט למעלה.',sourceIds:['rainMB117','rainYY117']}),
  define({id:'RAIN-WINTER-AFTER-SHEMA',traditions:both,mistakes:winter,positions:['after-shema'],kind:'insert',action:'אמור מיד ״ותן טל ומטר לברכה״, ואחר כך התחל ״רצה״.',explanation:'אם ברכת שומע תפילה הסתיימה אך עוד לא אמרת אפילו את המילה רצה, משלימים כאן בלי לחזור ל״ברך עלינו״.',sourceIds:['rainSA117','rainYY117']}),
  define({id:'RAIN-WINTER-RETURN-SEPH',traditions:['sephardi'],mistakes:winter,positions:['after-retzeh','netzor'],kind:'return-years',action:'חזור לתחילת ״ברך עלינו״ ואמור את כל הברכה.',explanation:'כבר התחלת ״רצה״ ולא תיקנת ב״שמע קולנו״. לכן חוזרים ל״ברך עלינו״ וממשיכים משם לפי הסדר.',sourceIds:['rainSA117','rainYY117']}),
  define({id:'RAIN-WINTER-RETURN-ASH',traditions:['ashkenazi'],mistakes:winter,positions:['after-retzeh','netzor'],kind:'return-years',action:'חזור לתחילת ״ברך עלינו״ ואמור את כל הברכה.',explanation:'כבר התחלת ״רצה״ ולא תיקנת ב״שמע קולנו״. לכן חוזרים ל״ברך עלינו״ וממשיכים משם לפי הסדר.',sourceIds:['rainSA117','rainMB117']}),
  define({id:'RAIN-WINTER-RESTART-ASH',traditions:['ashkenazi'],mistakes:winter,positions:ended,kind:'restart',action:'חזור לראש תפילת העמידה. הפעם אמור ברך עלינו בנוסח החורף.',explanation:'לאחר סיום כל הבקשות ו״יהיו לרצון״ האחרון, העמידה נחשבת שהסתיימה גם לפני הפסיעות. גם בערבית חוזרים.',sourceIds:['rainSA117','rainMB117']}),
  define({id:'RAIN-WINTER-RESTART-SEPH',traditions:['sephardi'],mistakes:winter,positions:ended,firstEvening:false,kind:'restart',action:'חזור לראש תפילת העמידה. הפעם אמור ברך עלינו בנוסח החורף.',explanation:'לאחר סיום כל הבקשות ו״יהיו לרצון״ האחרון, העמידה נחשבת שהסתיימה גם לפני הפסיעות. גם בערבית רגילה חוזרים.',sourceIds:['rainSA117','rainYY117']}),
  define({id:'RAIN-FIRST-EVENING-SEPH',traditions:['sephardi'],mistakes:winter,positions:ended,firstEvening:true,kind:'restart',action:'חזור על העמידה בתנאי של נדבה.',explanation:'בערבית הראשונה של ליל ז׳ בחשוון, ילקוט יוסף מורה לאחר סיום התפילה לחזור בתנאי, מחמת המחלוקת במקרה זה.',sourceIds:['rainYY117'],internalNote:'ילקוט יוסף קי״ז ט׳. לפני סיום התפילה התיקון רגיל לפי ו׳; החריג אינו פטור אוטומטי מערבית.'}),
  define({id:'RAIN-SUMMER-YEARS-SEPH',traditions:['sephardi'],mistakes:['asked-summer'],positions:['years-before-name'],kind:'return-years',action:'חזור לתחילת ״ברכנו״ בנוסח הקיץ, והמשך את התפילה כסדר.',explanation:'בבקשת גשם בקיץ מתקנים את הברכה מתחילתה; לא די להחליף רק את המילים לאחר שכבר נאמרה הבקשה.',sourceIds:['rainSA117','rainYY117']}),
  define({id:'RAIN-SUMMER-YEARS-ASH',traditions:['ashkenazi'],mistakes:['asked-summer'],positions:['years-before-name'],kind:'return-years',action:'חזור לתחילת ״ברך עלינו״, הפעם עם ״ותן ברכה״.',explanation:'אם אמרת ״ותן טל ומטר״ בקיץ, חוזרים לתחילת הברכה גם אם עוד לא סיימת אותה.',sourceIds:['rainSA117','rainMB117']}),
  define({id:'RAIN-SUMMER-NAME',traditions:both,mistakes:['asked-summer'],positions:['years-name'],kind:'return-years',action:'אמור ״למדני חוקיך״, וחזור לתחילת הברכה בנוסח הקיץ.',explanation:'אמרת את שם ה׳, אבל עוד לא אמרת ״מברך השנים״. משלימים את הפסוק ואז אומרים מחדש את כל הברכה בנוסח הקיץ.',sourceIds:['rainSA117','rainMB114','rainYY117']}),
  define({id:'RAIN-SUMMER-RETURN-SEPH',traditions:['sephardi'],mistakes:['asked-summer'],positions:['after-years','before-shema','shema-before-name','after-shema','after-retzeh','netzor'],kind:'return-years',action:'חזור לתחילת ״ברכנו״ בנוסח הקיץ, והמשך משם את כל הברכות כסדר.',explanation:'שומע תפילה מועילה להשלים בקשה שנשכחה בחורף, אך אינה מתקנת בקשת מטר שנאמרה ב״ברך עלינו״ בקיץ.',sourceIds:['rainSA117','rainYY117']}),
  define({id:'RAIN-SUMMER-RETURN-ASH',traditions:['ashkenazi'],mistakes:['asked-summer'],positions:['after-years','before-shema','shema-before-name','after-shema','after-retzeh','netzor'],kind:'return-years',action:'חזור לתחילת ״ברך עלינו״, הפעם עם ״ותן ברכה״.',explanation:'אם אמרת ״ותן טל ומטר״ בקיץ, חוזרים לברכה זו; אי אפשר לתקן את הטעות ב״שמע קולנו״.',sourceIds:['rainSA117','rainMB117']}),
  define({id:'RAIN-SUMMER-RESTART',traditions:both,mistakes:['asked-summer'],positions:ended,kind:'restart',action:'חזור לראש תפילת העמידה. הפעם אמור את נוסח הקיץ.',explanation:'אם אמרת ״ותן טל ומטר״ בקיץ ולא תיקנת עד סוף העמידה, חוזרים לתחילת התפילה.',sourceIds:['rainSA117','rainMB117','rainYY117']}),
  define({id:'RAIN-FULFILLED',traditions:both,mistakes:winter,positions:['after-shema','after-retzeh','netzor',...ended],kind:'continue',action:'המשך בתפילה כרגיל. אין לחזור בגלל ששכחת ברך עלינו.',explanation:'כבר אמרת ״ותן טל ומטר לברכה״ ב״שמע קולנו״, ובכך תיקנת את השכחה.',sourceIds:['rainSA117','rainMB117','rainYY117']}),
  define({id:'RAIN-DOUBT-ESTABLISHED',traditions:both,mistakes:['doubt-winter'],positions:rainPositions,kind:'continue',action:'אין לחזור מחמת הספק. המשך בתפילה כרגיל.',explanation:'לאחר שלושים יום שבהם הורגלת לנוסח החורף, תולים שאמרת אותו כראוי. מדובר בספק בלבד, ובמי שהתפלל בקביעות והתרגל לנוסח.',sourceIds:['rainMB114','rainYY117']}),
  define({id:'RAIN-DETAIL',traditions:both,mistakes:['omitted-winter','doubt-winter','asked-summer','special'],positions:rainPositions,kind:'clarify',action:'חסר פרט שמשנה את ההוראה. חזור לשאלה הקודמת והשלם את הבחירה.',explanation:'כדי לתת תשובה מדויקת, צריך לדעת איפה אתה בתפילה והאם כבר תיקנת את השכחה.',sourceIds:['rainSA117','rainYY117']}),
  define({id:'RAIN-SPECIAL',traditions:both,mistakes:['omitted-winter','doubt-winter','asked-summer','special'],positions:rainPositions,kind:'clarify',action:'במקרה הזה יש פרטים נוספים שמשפיעים על הדין. מומלץ לשאול רב.',explanation:'נסיעה לחו״ל, חזרת הש״ץ, ענייה לקדיש באמצע הבקשות שבסוף העמידה, ספק בהרגל הנוסח או שאלה לפני ז׳ בחשוון עשויים לשנות את הדין. גם טעות ב״משיב הרוח״ היא מקרה אחר.',sourceIds:['rainSA117','rainMB117','rainYY117','rainYYSeason']}),
];
const get=(id:string):RainRule=>{const r=rainRules.find(r=>r.id===id);if(!r)throw new Error(`Missing audited rain rule ${id}`);return r;};
export const rainAfterShema:readonly RainPosition[]=['after-shema','after-retzeh','netzor',...ended];
export function needsFirstEvening(i:RainInput):boolean{return i.tradition==='sephardi'&&i.mistake!=='asked-summer'&&!!i.position&&ended.includes(i.position)&&i.askedInShema===false;}
export function resolveRainGuidance(input:RainInput):RainResult {
  if(!input.mistake) return get('RAIN-DETAIL');
  if(input.mistake==='special'||input.habit==='special'||input.netzorInterrupted===true) return get('RAIN-SPECIAL');
  if(input.mistake==='doubt-winter'){
    if(!input.habit)return get('RAIN-DETAIL');
    if(input.habit==='established')return get('RAIN-DOUBT-ESTABLISHED');
  }
  if(!input.position)return get('RAIN-DETAIL');
  const winterInput=input.mistake!=='asked-summer';
  if(winterInput&&rainAfterShema.includes(input.position)){
    if(input.askedInShema===undefined)return get('RAIN-DETAIL');
    if(input.askedInShema)return get('RAIN-FULFILLED');
  }
  if(input.position==='netzor'&&input.netzorInterrupted===undefined)return get('RAIN-DETAIL');
  if(needsFirstEvening(input)&&input.firstEvening===undefined)return get('RAIN-DETAIL');
  // A divine name already spoken in a different blessing needs a separate, exact correction.
  if(input.mistake==='asked-summer'&&input.position==='shema-name')return get('RAIN-SPECIAL');
  const matches=rainRules.filter(r=>!['RAIN-FULFILLED','RAIN-DOUBT-ESTABLISHED','RAIN-DETAIL','RAIN-SPECIAL'].includes(r.id)&&r.traditions.includes(input.tradition)&&r.mistakes.includes(input.mistake!)&&r.positions.includes(input.position!)&&(r.firstEvening===undefined||r.firstEvening===input.firstEvening));
  if(matches.length!==1)throw new Error(`Expected one verified rain rule, got ${matches.length}`);
  const result=matches[0];
  return input.mistake==='doubt-winter'?{...result,sourceIds:[...new Set([...result.sourceIds,'rainMB114','rainYY117'])],explanation:`בתוך שלושים הימים הראשונים, ללא תרגול ששינה את ההרגל, מתייחסים לספק כאילו בקשת הגשם נשכחה. ${result.explanation}`} : result;
}
