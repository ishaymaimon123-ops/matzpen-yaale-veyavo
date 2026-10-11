import { type Occasion, type Source, type Tradition, weekdayOccasions } from './guidance';

export type BirkatPosition = 'before-signature' | 'said-name' | 'after-boneh' | 'hatov-prefix' | 'after-hatov' | 'finished';
export type ShabbatContext = 'weekday' | 'retzeh-said' | 'both-main' | 'both-third';
export type Meal = 'first-pesach' | 'first-sukkot' | 'night' | 'day' | 'extra';
export type Person = 'man' | 'woman';
export type BirkatInput = { tradition: Tradition; occasion: Occasion; position: BirkatPosition; shabbat: ShabbatContext; meal?: Meal; person?: Person; special?: boolean };
export type BirkatRule = { id: string; action: string; explanation: string; sourceIds: readonly string[]; applies: string; kind: 'insert' | 'complete' | 'continue' | 'repeat' | 'clarify' };
export type BirkatResult = BirkatRule & { formula?: string; formulaNote?: string; policyId?: string };
const wiki = (name: string) => `https://he.wikisource.org/wiki/${name}`;
const yy = 'https://birkat-hamazon.co.il/קיצור-ילקוט-יוסף/';
const sa = wiki('שולחן_ערוך_אורח_חיים_קפח');
const mb = wiki('משנה_ברורה_על_אורח_חיים_קפח');
export const birkatSources: Record<string, Source> = {
  sa188: { id:'sa188', label:'שולחן ערוך, או״ח קפ״ח, ה׳–ח׳', url:sa },
  sa188time: { id:'sa188time', label:'שולחן ערוך, או״ח קפ״ח, י׳; משנה ברורה ס״ק ל״ב–ל״ד', url:sa },
  mb188name: { id:'mb188name', label:'משנה ברורה, קפ״ח, ס״ק כ״ב', url:mb },
  mb188prefix: { id:'mb188prefix', label:'משנה ברורה, קפ״ח, ס״ק כ״ג–כ״ד', url:mb },
  mb188rc: { id:'mb188rc', label:'משנה ברורה, קפ״ח, ס״ק כ״ה–ל׳', url:mb },
  mb188meal: { id:'mb188meal', label:'משנה ברורה, קפ״ח, ס״ק כ״ו, ל״א', url:mb },
  mb188high: { id:'mb188high', label:'משנה ברורה, קפ״ח, ס״ק י״ט–כ׳', url:mb },
  bh188: { id:'bh188', label:'ביאור הלכה, קפ״ח, ו׳ ״עד שהתחיל״; ז׳ ״בין בלילה״ ו״אומר ברוך שנתן״; ח׳ ״סעודה שלישית״', url:wiki('ביאור_הלכה_על_אורח_חיים_קפח') },
  yy188: { id:'yy188', label:'ילקוט יוסף, קפ״ח, ד׳, ו׳, ט׳–י״ב; ח״ג עמ׳ ש״מ, שמ״ז–שמ״ח, שנ״ה–שנ״ו', url:yy },
  seph188rc: { id:'seph188rc', label:'מאמר מרדכי, שבת, פרק כ״ב, ט״ז, י״ט, כ״ה והערה י״ז (ברכי יוסף קפ״ח ט׳)', url:'https://harav.org/books/mahamar_mordechay_shabat_1_22/' },
  yy597: { id:'yy597', label:'ילקוט יוסף, תקצ״ז, ב׳; מועדים עמ׳ נ״ט', url:'https://www.yalkut.info/category/הלכות-ראש-השנה/' },
  rhBook: { id:'rhBook', label:'מקראי קודש, ראש השנה, פרק ד׳, כ״א–ל׳ והערות (הבדלים בנוסח ובחזרת נשים)', url:'https://mikraeikodesh.org.il/book.php?c=rosh_hashana_4' },
  sa618: { id:'sa618', label:'שולחן ערוך, או״ח תרי״ח, י׳ — חולה שאכל ביום הכיפורים', url:wiki('שולחן_ערוך_אורח_חיים_תריח') },
  rea: { id:'rea', label:'שו״ת רבי עקיבא איגר, מהדורא קמא א׳ (קטע מקור ודיון בחיוב נשים)', url:'https://etzion.org.il/he/halakha/studies-halakha/women-and-mitzvot/women-birkat-ha-mazon' },
  yySukkot: { id:'yySukkot', label:'הרב יצחק יוסף, השיעור השבועי סוכות תשפ״ו, סעיפים כ״א–כ״ד; מפנה לחזון עובדיה סוכות ק״ח וליביע אומר ח״ט מ״ז', url:'https://yalkutyosef.co.il/wp-content/uploads/2025/09/השיעור-השבועי-סוכות-תשפו-513-4.pdf' },
};
const define = (r: BirkatRule) => r;
export const birkatRules: BirkatRule[] = [
  define({id:'BM-IN',kind:'insert',applies:'כל המועדים והמנהגים, לפני שם ה׳ בחתימת בונה ירושלים',action:'אמור עכשיו יעלה ויבוא והמשך את ברכת ״רחם״.',explanation:'ההזכרה שייכת לברכה השלישית; כל עוד לא אמרת את שם ה׳ בחתימתה, אפשר להשלימה במקומה.',sourceIds:['sa188','mb188name']}),
  define({id:'BM-IN-BOTH',kind:'insert',applies:'שבת ומועד, שתי התוספות נשכחו, לפני שם ה׳',action:'אמור ״רצה והחליצנו״, אחריו יעלה ויבוא, והמשך את הברכה.',explanation:'בשבת מזכירים את השבת ואחריה את המועד בברכה השלישית.',sourceIds:['sa188','yy188']}),
  define({id:'BM-NAME',kind:'insert',applies:'אשכנזי; או ספרדי ביום טוב / כשנשכח גם רצה',action:'אמור ״למדני חוקיך״, אמור את ההזכרה שנשכחה, והמשך מ״ובנה ירושלים״.',explanation:'כשנאמר רק שם ה׳ ועדיין לא התחילה המילה ״בונה״, משלימים פסוק וחוזרים לתוספת. אם נשכחו שתיהן, אמור קודם רצה ואחריו יעלה ויבוא.',sourceIds:['mb188name','yy188']}),
  define({id:'BM-NAME-SEPH-RC',kind:'complete',applies:'ספרדי, ראש חודש או חול המועד, רק יעלה ויבוא נשכח, אחרי שם ה׳',action:'סיים ״בונה ירושלים״, ואז אמור את ההשלמה שלהלן.',explanation:'במסלול הספרדי השלמה זו נאמרת בלי שם ומלכות; אין צורך להפסיק את החתימה ב״למדני חוקיך״.',sourceIds:['seph188rc','yy188','sa188']}),
  define({id:'BM-COMPLETE-RC-SEPH',kind:'complete',applies:'ספרדי, ראש חודש, אחרי בונה ירושלים ולפני הטוב והמטיב',action:'אמור את ההשלמה שלהלן, והמשך ל״הטוב והמטיב״.',explanation:'בראש חודש משלימים כאן בלי שם ומלכות ובלי חתימה. הדין זהה ביום ובלילה.',sourceIds:['yy188','sa188']}),
  define({id:'BM-COMPLETE-RC-ASH',kind:'complete',applies:'אשכנזי, ראש חודש, בין הברכות',action:'אמור את ברכת ההשלמה שלהלן, והמשך ל״הטוב והמטיב״.',explanation:'לפי המשנה ברורה הפתיחה בשם ומלכות, ללא חתימה. גם בליל ראש חודש משלימים כאן.',sourceIds:['mb188rc','bh188','sa188']}),
  define({id:'BM-COMPLETE-CHOL-SEPH',kind:'complete',applies:'ספרדי, חול המועד והושענא רבה, בין הברכות',action:'אמור את ההשלמה שלהלן, והמשך ל״הטוב והמטיב״.',explanation:'חול המועד דינו כראש חודש: השלמה בלי שם ומלכות ובלי חתימה במסלול הספרדי.',sourceIds:['sa188','yy188','seph188rc']}),
  define({id:'BM-COMPLETE-CHOL-ASH',kind:'complete',applies:'אשכנזי, חול המועד והושענא רבה, בין הברכות',action:'אמור את ברכת ההשלמה שלהלן, והמשך ל״הטוב והמטיב״.',explanation:'במשנה ברורה נקבע נוסח השלמה לחול המועד בשם ומלכות, ללא חתימה.',sourceIds:['mb188rc','sa188']}),
  define({id:'BM-COMPLETE-YT',kind:'complete',applies:'פסח יום טוב, שבועות, סוכות יום טוב ושמיני עצרת, בין הברכות',action:'אמור את ברכת ההשלמה שלהלן, והמשך ל״הטוב והמטיב״.',explanation:'לפני שהתחילה הברכה הרביעית משלימים את הזכרת החג בברכה מיוחדת.',sourceIds:['sa188','yy188','mb188meal']}),
  define({id:'BM-COMPLETE-SHABBAT-RC',kind:'complete',applies:'שבת ראש חודש, שתי התוספות נשכחו, בין הברכות',action:'אמור את ברכת ההשלמה המשולבת שלהלן, והמשך ל״הטוב והמטיב״.',explanation:'הברכה כוללת את שבת ואת ראש חודש. החתימה משתנה לפי המנהג שבחרת.',sourceIds:['sa188','mb188rc','seph188rc']}),
  define({id:'BM-COMPLETE-SHABBAT-YT',kind:'complete',applies:'שבת יום טוב, שתי התוספות נשכחו, בין הברכות',action:'אמור את ברכת ההשלמה המשולבת שלהלן, והמשך ל״הטוב והמטיב״.',explanation:'כשנשכחו גם רצה וגם יעלה ויבוא, משלימים יחד את השבת ואת החג.',sourceIds:['sa188','mb188high']}),
  define({id:'BM-PREFIX-SEPH-YT',kind:'complete',applies:'ספרדי, יום טוב / שבת יום טוב / שבת ראש חודש, רק פתיחת הטוב והמטיב נאמרה',action:'המשך את הפתיחה שכבר אמרת בברכת ההשלמה שלהלן.',explanation:'כל עוד לא אמרת ״לעד״, אפשר להשתמש בפתיחה שכבר נאמרה. אחרי ההשלמה אמור את הטוב והמטיב מתחילתה.',sourceIds:['yy188','sa188']}),
  define({id:'BM-PREFIX-ASH-DISPUTE',kind:'clarify',applies:'אשכנזי, כבר התחיל את פתיחת הטוב והמטיב אך לא אמר האל',action:'בנקודה הזאת יש מחלוקת. מומלץ לשאול רב.',explanation:'משנה ברורה ס״ק כ״ג מאפשר להשלים את הפתיחה בברכת ההשלמה; ביאור הלכה ד״ה ״עד שהתחיל״ מקשה על היתר זה.',sourceIds:['mb188prefix','bh188']}),
  define({id:'BM-CONTINUE',kind:'continue',applies:'אחרי התחלת הטוב והמטיב או לאחר סיום, כאשר מדיניות הסעודה אינה מחייבת חזרה',action:'אל תחזור. המשך את ברכת המזון כרגיל.',explanation:'במקרה שבחרת שכחת יעלה ויבוא אינה מחייבת לחזור על ברכת המזון. אם כבר סיימת, אין לברך שוב.',sourceIds:['sa188']}),
  define({id:'BM-REPEAT',kind:'repeat',applies:'אחרי התחלת הטוב והמטיב או לאחר סיום, כאשר מדיניות הסעודה מחייבת חזרה',action:'חזור לראש ברכת המזון — לברכת ״הזן״.',explanation:'בסעודה שבחרת ההזכרה מעכבת לאחר שהתחילה הברכה הרביעית. אמור שוב את כל ברכת המזון, כולל התוספות של היום.',sourceIds:['sa188','mb188prefix']}),
  define({id:'BM-RH-DISPUTE',kind:'clarify',applies:'אשכנזי, סעודת חובה בראש השנה, אחרי הטוב והמטיב',action:'במקרה הזה יש מחלוקת ממשית. מומלץ לשאול רב.',explanation:'במשנה ברורה מובאת מחלוקת: המגן אברהם אינו מחייב חזרה בראש השנה, ואליה רבה מחייב. יש לברר לפי הפסיקה הנהוגה אצלך.',sourceIds:['mb188high','rhBook']}),
  define({id:'BM-WOMAN-DISPUTE',kind:'clarify',applies:'אשכנזי, אישה, סעודת יום טוב שאינה ליל הסדר, אחרי הטוב והמטיב',action:'בדין הזה יש מחלוקת לגבי חיוב נשים. מומלץ לשאול רב.',explanation:'רבי עקיבא איגר פוטר מחזרה ביום טוב מלבד ליל הסדר; קיימות דעות חולקות. המערכת אינה מכריעה ביניהן עבורך.',sourceIds:['rea','mb188meal']}),
  define({id:'BM-YK-ASH-CONTINUE',kind:'continue',applies:'אשכנזי, יום כיפור באכילה שהותרה לחולה, לאחר בונה ירושלים, רק יעלה ויבוא נשכח',action:'המשך את ברכת המזון כרגיל. אין לחזור ואין להוסיף ברכת השלמה.',explanation:'משנה ברורה מכריע שאין לומר ברכת השלמה מיוחדת ביום כיפור; שכחת ההזכרה אינה מחייבת חזרה.',sourceIds:['mb188high','sa618']}),
  define({id:'BM-HIGH-COMPLETION-CLARIFY',kind:'clarify',applies:'ראש השנה במסלול הספרדי; או יום כיפור הספרדי לאחר החתימה / שבת יום כיפור',action:'נוסח ההשלמה במקרה הזה מצריך בירור. מומלץ לשאול רב.',explanation:'בראש השנה קיימים הבדלים בפסיקה הספרדית לגבי שם ומלכות. ביום כיפור יש מחלוקת אם נתקנה השלמה, ושכחת רצה בשבת מצריכה בירור נפרד.',sourceIds:['yy597','rhBook','mb188high','sa618']}),
  define({id:'BM-COMPLETE-RH-ASH',kind:'complete',applies:'אשכנזי, ראש השנה, אחרי בונה ירושלים ולפני הטוב והמטיב, רק יעלה ויבוא נשכח',action:'אמור את ברכת ההשלמה שלהלן, והמשך ל״הטוב והמטיב״.',explanation:'בהשלמת ראש השנה אין אומרים ״לששון ולשמחה״. המשנה ברורה מביא הכרעת אחרונים לחתום בהזכרת יום הזיכרון.',sourceIds:['mb188high']}),
  define({id:'BM-COMBINED-CHOL-CLARIFY',kind:'clarify',applies:'שבת חול המועד, שתי התוספות נשכחו, אחרי החתימה ולפני הטוב והמטיב',action:'צריך לברר את נוסח ההשלמה המשולבת. מומלץ לשאול רב.',explanation:'המקורות מבחינים בין השלמת שבת, ראש חודש, יום טוב וחול המועד. לא אומת כאן נוסח משולב מדויק לשבת חול המועד, ולכן אין להעתיק אליו נוסח יום טוב.',sourceIds:['sa188','mb188rc']}),
  define({id:'BM-THIRD-CLOSING-DISPUTE',kind:'clarify',applies:'אשכנזי, שבת סעודה שלישית, שתי התוספות נשכחו, בין הברכות',action:'בנוסח חתימת ההשלמה בסעודה שלישית יש מחלוקת. מומלץ לשאול רב.',explanation:'ביאור הלכה דן אם לחתום ״מקדש השבת״ בסעודה שלישית. לאחר שהתחיל הטוב והמטיב אין חוזרים בגלל רצה בסעודה זו.',sourceIds:['bh188','mb188meal','sa188']}),
  define({id:'BM-RH-WOMAN-COMPLETION',kind:'clarify',applies:'אשכנזי, אישה או פרט חסר, ראש השנה בין הברכות',action:'נוסח ההשלמה לאישה בראש השנה מצריך בירור. מומלץ לשאול רב.',explanation:'במקראי קודש נבדלים נוסחי ההשלמה של איש ואישה בראש השנה. אין להעתיק את ברכת ההשלמה בשם ומלכות ללא בירור.',sourceIds:['rhBook','rea','mb188high']}),
  define({id:'BM-SPECIAL',kind:'clarify',applies:'ספק, שינוי מועד במהלך סעודה, קטין, פטור מסוכה, חזרה שנייה או פרט חריג',action:'במקרה הזה יש פרטים נוספים שמשפיעים על הדין. מומלץ לשאול רב.',explanation:'זמן תחילת הסעודה וסיומה, חובת הסעודה או ספק במה שכבר נאמר עשויים לשנות את הדין. צריך לברר את המקרה המדויק.',sourceIds:['sa188time','bh188','yy188','yySukkot']}),
];
const get = (id: string): BirkatRule => { const r=birkatRules.find(r=>r.id===id); if(!r) throw new Error(`Missing audited Birkat rule: ${id}`); return r; };
const bothForgot = (i: BirkatInput) => i.shabbat==='both-main'||i.shabbat==='both-third';
const regularYT = (i: BirkatInput) => ['pesach-yom-tov','shavuot','sukkot-yom-tov','shemini-atzeret'].includes(i.occasion);
const chol = (i: BirkatInput) => ['pesach-chol','sukkot-chol','hoshana-rabba'].includes(i.occasion);

// Policies describe whether repetition is required AFTER starting the fourth blessing.
// Priority is explicit: forgotten Shabbat in the first two meals comes before the holiday policy.
type Policy = { id: string; applies: string; sourceIds: string[]; outcome: 'repeat'|'continue'|'rh-dispute'|'woman-dispute'|'special'; matches: (i: BirkatInput)=>boolean };
export const birkatPolicies: Policy[] = [
  {id:'BMP-YK-SHABBAT',applies:'יום כיפור בשבת, גם רצה נשכח',sourceIds:['sa618','mb188high'],outcome:'special',matches:i=>i.occasion==='yom-kippur'&&bothForgot(i)},
  {id:'BMP-SHABBAT-MAIN',applies:'שבת, שתי התוספות נשכחו, סעודה ראשונה/שנייה',sourceIds:['sa188','yy188','rea'],outcome:'repeat',matches:i=>i.shabbat==='both-main'},
  {id:'BMP-SHABBAT-THIRD',applies:'שבת, סעודה שלישית/נוספת ושתי התוספות נשכחו; אינה סעודת חובה אחרת',sourceIds:['sa188','yy188','mb188meal'],outcome:'continue',matches:i=>i.shabbat==='both-third'&&(weekdayOccasions.includes(i.occasion)||i.meal==='extra')},
  {id:'BMP-RC-CHOL',applies:'ראש חודש וחול המועד, רק יעלה ויבוא נשכח, ביום ובלילה',sourceIds:['sa188','yy188','mb188rc'],outcome:'continue',matches:i=>weekdayOccasions.includes(i.occasion)},
  {id:'BMP-YK',applies:'יום כיפור, רק יעלה ויבוא נשכח, אכילה שהותרה לחולה',sourceIds:['mb188high','sa618'],outcome:'continue',matches:i=>i.occasion==='yom-kippur'},
  {id:'BMP-YT-EXTRA',applies:'סעודה נוספת ביום טוב/ראש השנה, אחרי סעודות החובה',sourceIds:['mb188meal','yy188'],outcome:'continue',matches:i=>i.meal==='extra'},
  {id:'BMP-PESACH-FIRST',applies:'ליל הסדר, איש ואישה, סעודת המצווה הרגילה',sourceIds:['yy188','mb188meal','rea'],outcome:'repeat',matches:i=>i.occasion==='pesach-yom-tov'&&i.meal==='first-pesach'},
  {id:'BMP-SEPH-SUKKOT-FIRST-MAN',applies:'ספרדי, איש, סעודת החובה בלילה הראשון של סוכות, ללא פטור מסוכה',sourceIds:['yy188','yySukkot'],outcome:'repeat',matches:i=>i.tradition==='sephardi'&&i.occasion==='sukkot-yom-tov'&&i.meal==='first-sukkot'&&i.person==='man'},
  {id:'BMP-SEPH-YT',applies:'ספרדי, שאר סעודות יום טוב; אישה גם בליל סוכות',sourceIds:['yy188'],outcome:'continue',matches:i=>i.tradition==='sephardi'&&regularYT(i)},
  {id:'BMP-SEPH-RH',applies:'ספרדי, ראש השנה, רק יעלה ויבוא נשכח',sourceIds:['yy597'],outcome:'continue',matches:i=>i.tradition==='sephardi'&&i.occasion==='rosh-hashana'},
  {id:'BMP-ASH-WOMAN-YT',applies:'אשכנזי, אישה, יום טוב למעט ליל הסדר; מחלוקת',sourceIds:['rea','mb188meal'],outcome:'woman-dispute',matches:i=>i.tradition==='ashkenazi'&&i.person==='woman'&&regularYT(i)},
  {id:'BMP-ASH-YT',applies:'אשכנזי, איש, סעודת חובה אחת בלילה ואחת ביום, ביום טוב',sourceIds:['sa188','mb188meal'],outcome:'repeat',matches:i=>i.tradition==='ashkenazi'&&i.person==='man'&&regularYT(i)},
  {id:'BMP-ASH-RH',applies:'אשכנזי, ראש השנה, סעודת חובה; מחלוקת',sourceIds:['mb188high','rhBook'],outcome:'rh-dispute',matches:i=>i.tradition==='ashkenazi'&&i.occasion==='rosh-hashana'},
];
const prefix = 'ברוך אתה ה׳ אלוהינו מלך העולם ';
const festivalName: Partial<Record<Occasion,string>> = {'pesach-yom-tov':'חג המצות',shavuot:'חג השבועות','sukkot-yom-tov':'חג הסוכות','shemini-atzeret':'שמיני חג העצרת'};
function completion(i: BirkatInput): {id:string;formula?:string} {
  if (i.occasion==='yom-kippur') return {id:i.tradition==='ashkenazi'&&!bothForgot(i)?'BM-YK-ASH-CONTINUE':'BM-HIGH-COMPLETION-CLARIFY'};
  if (i.occasion==='rosh-hashana') return i.tradition==='ashkenazi'&&!bothForgot(i)?{id:'BM-COMPLETE-RH-ASH',formula:prefix+'שנתן ימים טובים לעמו ישראל את יום הזיכרון הזה. ברוך אתה ה׳ מקדש ישראל ויום הזיכרון.'}:{id:'BM-HIGH-COMPLETION-CLARIFY'};
  if (bothForgot(i)) {
    if (i.shabbat==='both-third'&&i.tradition==='ashkenazi') return {id:'BM-THIRD-CLOSING-DISPUTE'};
    if (chol(i)) return {id:'BM-COMBINED-CHOL-CLARIFY'};
    const opening=prefix+'שנתן שבתות למנוחה לעמו ישראל באהבה לאות ולברית ';
    if(i.occasion==='rosh-chodesh') return {id:'BM-COMPLETE-SHABBAT-RC',formula:opening+'וראשי חדשים לזיכרון. ברוך אתה ה׳ '+(i.tradition==='ashkenazi'?'מקדש השבת וישראל וראשי חדשים.':'מקדש השבת.')};
    return {id:'BM-COMPLETE-SHABBAT-YT',formula:opening+`וימים טובים לששון ולשמחה את יום ${festivalName[i.occasion]} הזה. ברוך אתה ה׳ מקדש השבת וישראל והזמנים.`};
  }
  if (i.occasion==='rosh-chodesh') return {id:i.tradition==='sephardi'?'BM-COMPLETE-RC-SEPH':'BM-COMPLETE-RC-ASH',formula:(i.tradition==='sephardi'?'ברוך ':prefix)+'שנתן ראשי חדשים לעמו ישראל לזיכרון.'};
  if(chol(i)) return {id:i.tradition==='sephardi'?'BM-COMPLETE-CHOL-SEPH':'BM-COMPLETE-CHOL-ASH',formula:(i.tradition==='sephardi'?'ברוך ':prefix)+'שנתן מועדים לעמו ישראל לששון ולשמחה.'};
  return {id:'BM-COMPLETE-YT',formula:prefix+`אשר נתן ימים טובים לעמו ישראל לששון ולשמחה את יום ${festivalName[i.occasion]} הזה. ברוך אתה ה׳ מקדש ישראל והזמנים.`};
}
export function birkatNeedsMeal(i: Pick<BirkatInput,'occasion'|'position'|'shabbat'>): boolean {
  return ['after-hatov','finished'].includes(i.position)&&!weekdayOccasions.includes(i.occasion)&&i.occasion!=='yom-kippur'&&i.shabbat!=='both-main'&&i.shabbat!=='both-third';
}
export function birkatNeedsPerson(i: BirkatInput): boolean {
  if(i.tradition==='ashkenazi'&&i.occasion==='rosh-hashana'&&i.position==='after-boneh'&&!bothForgot(i)) return true;
  return birkatNeedsMeal(i)&&i.meal!=='extra'&&regularYT(i)&&!(i.occasion==='pesach-yom-tov'&&i.meal==='first-pesach');
}
function lateResult(i: BirkatInput): BirkatResult {
  if((birkatNeedsMeal(i)&&!i.meal)||(birkatNeedsPerson(i)&&!i.person)) return get('BM-SPECIAL');
  const p=birkatPolicies.find(p=>p.matches(i));
  if(!p) return get('BM-SPECIAL');
  const ids={repeat:'BM-REPEAT',continue:'BM-CONTINUE','rh-dispute':'BM-RH-DISPUTE','woman-dispute':'BM-WOMAN-DISPUTE',special:'BM-HIGH-COMPLETION-CLARIFY'} as const;
  const r=get(ids[p.outcome]);
  return {...r,sourceIds:[...new Set([...r.sourceIds,...p.sourceIds])],policyId:p.id};
}
export function resolveBirkatHamazonGuidance(i: BirkatInput): BirkatResult {
  if(i.special) return get('BM-SPECIAL');
  if(i.shabbat==='both-third'&&i.meal&&i.meal!=='extra') return get('BM-SPECIAL');
  if(i.tradition==='ashkenazi'&&i.occasion==='rosh-hashana'&&i.position==='after-boneh'&&!bothForgot(i)&&i.person!=='man') return get('BM-RH-WOMAN-COMPLETION');
  // Inconsistent qualifiers never produce an invented ruling.
  if((i.meal==='first-pesach'&&i.occasion!=='pesach-yom-tov')||(i.meal==='first-sukkot'&&i.occasion!=='sukkot-yom-tov')) return get('BM-SPECIAL');
  if(i.position==='before-signature') return get(bothForgot(i)?'BM-IN-BOTH':'BM-IN');
  if(['after-hatov','finished'].includes(i.position)) return lateResult(i);
  if(i.position==='said-name') {
    if(i.occasion==='yom-kippur') return get('BM-HIGH-COMPLETION-CLARIFY');
    if(i.tradition==='sephardi'&&i.occasion==='rosh-hashana'&&!bothForgot(i)) return get('BM-HIGH-COMPLETION-CLARIFY');
    if(i.tradition==='sephardi'&&weekdayOccasions.includes(i.occasion)&&!bothForgot(i)) return {...get('BM-NAME-SEPH-RC'),formula:completion(i).formula};
    return get('BM-NAME');
  }
  if(i.position==='hatov-prefix') {
    if(i.occasion==='yom-kippur') return completionResult(i);
    if(i.tradition==='ashkenazi') return get('BM-PREFIX-ASH-DISPUTE');
    if(weekdayOccasions.includes(i.occasion)&&!bothForgot(i)) return {...get('BM-CONTINUE'),sourceIds:['sa188','yy188'],explanation:'כבר התחלת את הברכה הרביעית. לפי המסלול הספרדי אין משלימים כאן בשם ומלכות בראש חודש ובחול המועד, ואין חוזרים.'};
    const c=completion(i);
    if(!c.formula) return get(c.id);
    return {...get('BM-PREFIX-SEPH-YT'),sourceIds:[...new Set([...get(c.id).sourceIds,'yy188'])],formula:c.formula,formulaNote:'הפתיחה נאמרת ברצף: המשך רק מהמילה שאליה הגעת. אל תחזור על ״ברוך אתה ה׳ אלוהינו מלך העולם״ אם כבר אמרת אותה.'};
  }
  return completionResult(i);
}
function completionResult(i: BirkatInput): BirkatResult {const c=completion(i); return {...get(c.id),formula:c.formula};}
