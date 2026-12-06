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
  netzorAsh: { label: 'ט״ז, תרפ״ב ס״ק ג׳ וה׳', url: wiki('שולחן_ערוך_אורח_חיים_תרפב_א') },
  netzorSeph: { label: 'מאמר מרדכי, ימות החול פרק י״ז, ״על הנסים״', url: 'https://harav.org/books/yemot_hachol_17/' },
};
export type MiracleSourceId = keyof typeof miracleSources;

export function resolveMiracleGuidance(festival: MiracleFestival, setting: MiracleSetting, position: MiraclePosition, tradition: Tradition) {
  const meal = setting === 'meal';
  const sourceIds: MiracleSourceId[] = ['chanukah'];
  if (festival === 'chanukah' && tradition === 'sephardi') sourceIds.push('chanukahSeph');
  if (festival === 'purim') {
    sourceIds.push(meal ? 'meal' : 'purim');
    if (meal) sourceIds.push(tradition === 'sephardi' ? 'purimMealSeph' : 'purimMealAsh');
  }
  const landmark = meal ? 'ועל הכל' : 'ועל כולם';
  const ending = meal ? 'על הארץ ועל המזון' : 'הטוב שמך ולך נאה להודות';
  const story = festival === 'chanukah' ? 'בימי מתתיהו' : 'בימי מרדכי ואסתר';
  const insert = `אמור את כל קטע ״על הניסים״ של ${miracleFestivals[festival]} בסידור, כולל הקטע שמתחיל ב״${story}״. אחר כך המשך מ״${landmark}״.`;
  if (position === 'before') return { id: 'AN-BEFORE', action: 'אמור ״על הניסים״ במקום הרגיל.', steps: [`כשתגיע למילים ״${landmark}״, אמור לפניהן את התוספת.`, insert], sourceIds };
  if (position === 'inside') return { id: 'AN-INSIDE', action: 'חזור למקום של ״על הניסים״.', steps: [insert, 'המשך משם לפי הסידור, גם אם כבר אמרת חלק מהמילים שאחריו.'], sourceIds };

  const action = meal ? 'אין לחזור על ברכת המזון.' : 'אין לחזור על העמידה.';
  if (position === 'finished') return { id: 'AN-FINISHED', action, steps: [], sourceIds };

  const steps = position === 'name'
    ? [`סיים את הברכה במילים ״${ending}״ והמשך לפי הסידור.`]
    : [];
  const request = 'הרחמן הוא יעשה לנו נסים ונפלאות כשם שעשה לאבותינו בימים ההם בזמן הזה';
  if (meal || tradition === 'ashkenazi') {
    sourceIds.push(meal ? 'meal' : 'netzorAsh');
    const location = meal ? 'בחלק של ״הרחמן״, בסוף ברכת המזון' : 'בסוף ״אלוהי נצור״, לפני ״יהיו לרצון״ האחרון';
    steps.push(`אפשר להשלים ${location}. אמור ״${request}״, ואחר כך את הקטע שמתחיל ב״${story}״, עד סוף הקטע של החג בסידור.`);
  } else {
    sourceIds.push('netzorSeph');
    steps.push(`בסוף ״אלוהי נצור״, לפני ״יהיו לרצון״ האחרון, טוב לומר ״מודים אנחנו לך על הניסים״ ולהמשיך את קטע ״על הניסים״ של החג, כולל ״${story}״.`);
  }
  return { id: 'AN-LATER', action, steps, sourceIds: [...new Set(sourceIds)] };
}
