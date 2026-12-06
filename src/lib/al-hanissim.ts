import { miracleText } from './al-hanissim-text';
import type { Tradition } from './guidance';

export type MiracleFestival = 'chanukah' | 'purim';
export type MiracleSetting = 'amidah' | 'meal';
export type MiraclePosition = 'before' | 'inside' | 'name' | 'later' | 'finished';
export const miracleFestivals = { chanukah: 'חנוכה', purim: 'פורים' } as const;

const wiki = (page: string) => `https://he.wikisource.org/wiki/${page}`;
export const miracleSources = {
  chanukah: { label: 'שולחן ערוך ורמ״א, אורח חיים תרפ״ב א׳', url: wiki('שולחן_ערוך_אורח_חיים_תרפב_א') },
  purim: { label: 'שולחן ערוך ורמ״א, אורח חיים תרצ״ג ב׳', url: wiki('שולחן_ערוך_אורח_חיים_תרצג') },
  chanukahSeph: { label: 'ילקוט יוסף, תרפ״ב ה׳, ז׳, י״א', url: 'https://moreshet-maran.com/maagar-halachot/סימן-תרפב-על-הנסים-בחנוכה/' },
  meal: { label: 'רמ״א, אורח חיים קפ״ז ד׳', url: wiki('שולחן_ערוך_אורח_חיים_קפז_ד') },
  purimMealAsh: { label: 'משנה ברורה, תרצ״ה ס״ק ט״ו', url: wiki('משנה_ברורה_על_אורח_חיים_תרצה') },
  purimMealSeph: { label: 'ילקוט יוסף, תרצ״ה ו׳ (חזון עובדיה פורים, עמ׳ קפ״ב)', url: 'https://moreshet-maran.com/maagar-halachot/סימן-תרצה-דיני-סעודת-פורים/' },
  siddurAsh: { label: 'סידור נוסח אשכנז, עמידה, על הניסים', url: wiki('סידור/נוסח_אשכנז/עמידה') },
  siddurSeph: { label: 'סידור עדות המזרח, על הניסים', url: wiki('ברכת_המזון/עדות_מזרח') },
  netzorAsh: { label: 'ט״ז, תרפ״ב ס״ק ג׳ וה׳', url: wiki('שולחן_ערוך_אורח_חיים_תרפב_א') },
  netzorSeph: { label: 'מאמר מרדכי, ימות החול פרק י״ז, ״על הנסים״', url: 'https://harav.org/books/yemot_hachol_17/' },
};
export type MiracleSourceId = keyof typeof miracleSources;

type MiracleResult = {
  id: string;
  action: string;
  steps: string[];
  sourceIds: MiracleSourceId[];
  explanation: string;
  recitation?: string[];
  after?: string;
};

export function resolveMiracleGuidance(festival: MiracleFestival, setting: MiracleSetting, position: MiraclePosition, tradition: Tradition): MiracleResult {
  const meal = setting === 'meal';
  const sourceIds: MiracleSourceId[] = ['chanukah'];
  if (festival === 'chanukah' && tradition === 'sephardi') sourceIds.push('chanukahSeph');
  if (festival === 'purim') {
    sourceIds.push(meal ? 'meal' : 'purim');
    if (meal) sourceIds.push(tradition === 'sephardi' ? 'purimMealSeph' : 'purimMealAsh');
  }
  const landmark = meal ? 'ועל הכל' : 'ועל כולם';
  const ending = meal ? 'על הארץ ועל המזון' : 'הטוב שמך ולך נאה להודות';
  const { opening, story } = miracleText(festival, tradition);
  const textSource = tradition === 'sephardi' ? 'siddurSeph' : 'siddurAsh';
  const insert = [opening, story];
  if (position === 'before' || position === 'inside') {
    return {
      id: position === 'before' ? 'AN-BEFORE' : 'AN-INSIDE',
      action: position === 'before' ? 'אמור ״על הניסים״ במקום הרגיל.' : 'חזור למקום של ״על הניסים״.',
      steps: position === 'before' ? [`אמור את הנוסח שלהלן לפני ״${landmark}״.`] : ['אמור כעת את הנוסח שלהלן.'],
      recitation: insert,
      after: `לאחר מכן המשך מ״${landmark}״ לפי הסדר בסידור.`,
      explanation: 'עדיין לא אמרת את שם ה׳ בסוף הברכה, ולכן אפשר לומר את התוספת במקומה.',
      sourceIds: [...sourceIds, textSource],
    };
  }

  const action = meal ? 'אין לחזור על ברכת המזון.' : 'אין לחזור על העמידה.';
  const explanation = '״על הניסים״ היא תוספת הודאה. אם שכחת אותה, יצאת ידי חובה גם בלעדיה.';
  if (position === 'finished') return { id: 'AN-FINISHED', action, explanation, steps: [], sourceIds };

  const steps = position === 'name' ? [`סיים את הברכה במילים ״${ending}״.`] : [];
  let recitation: string[];
  let after: string;
  if (meal || tradition === 'ashkenazi') {
    sourceIds.push(meal ? 'meal' : 'netzorAsh');
    steps.push(meal ? 'כשתגיע לקטע של ״הרחמן״, אפשר לומר את הנוסח הבא.' : 'בסוף ״אלוהי נצור״, לפני ״יהיו לרצון״ האחרון, אפשר לומר את הנוסח הבא.');
    if (meal && festival === 'chanukah') steps.push('בראש חודש טבת, אמור את הבקשה אחרי ״הרחמן הוא יחדש״.');
    recitation = ['הרחמן הוא יעשה לנו ניסים ונפלאות כשם שעשה לאבותינו בימים ההם בזמן הזה.', story];
    after = 'אחר כך המשך בברכת המזון כסדרה.';
  } else {
    sourceIds.push('netzorSeph');
    steps.push('המשך כרגיל. בסוף ״אלוהי נצור״, לפני ״יהיו לרצון״ האחרון, טוב לומר את הנוסח הבא.');
    recitation = [`מודים אנחנו לך ${opening}`, story];
    after = '';
  }
  if (!meal) after = 'אחר כך אמור: ״יהיו לרצון אמרי פי והגיון לבי לפניך, ה׳ צורי וגואלי״, וסיים את העמידה כרגיל.';
  return { id: 'AN-LATER', action, explanation, steps, recitation, after, sourceIds: [...new Set<MiracleSourceId>([...sourceIds, textSource])] };
}
