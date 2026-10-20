import type { RainInput, RainResult } from './rain-guidance';

export type RainInstruction = { text: string; say?: string; note?: string };
const shortRequest: RainInstruction = {
  text: 'אמור רק את המשפט הקצר הזה:',
  say: 'ותן טל ומטר לברכה',
  note: 'כאן לא אומרים את כל ברכת ״ברך עלינו״.',
};
const shemaEnding: RainInstruction = {
  text: 'חזור בסידור למילים ״כי אתה שומע״. אמור משם את כל סיום ״שמע קולנו״, כולל:',
  say: 'ברוך אתה ה׳ שומע תפילה',
  note: 'לא חוזרים לתחילת ״שמע קולנו״. אחר כך ממשיכים ל״רצה״ וליתר התפילה כסדר.',
};

/** Plain-language expansion of the resolved rule; all steps share that rule's sources. */
export function rainInstructions(result: RainResult, input: RainInput): readonly RainInstruction[] {
  switch (result.id) {
    case 'RAIN-WINTER-SHEMA-NAME':
      return [{ text: 'אחרי שם ה׳ שכבר אמרת, הוסף רק את שתי המילים:', say: 'למדני חוקיך' }, shortRequest, shemaEnding];
    case 'RAIN-WINTER-IN-SHEMA':
      return [shortRequest, shemaEnding];
    case 'RAIN-WINTER-AFTER-SHEMA':
      return [shortRequest, { text: 'עכשיו התחל ״רצה ה׳ אלוהינו...״ והמשך את התפילה משם. את ״שמע קולנו״ כבר סיימת; אין לומר אותה שוב.' }];
    case 'RAIN-WINTER-BETWEEN-SEPH':
      return [shortRequest, { text: 'המשך מיד ל״תקע בשופר גדול לחירותנו...״ וליתר התפילה כסדר.' }];
    case 'RAIN-WINTER-BETWEEN-ASH':
    case 'RAIN-WINTER-WAIT-SHEMA':
      return [{ text: 'המשך מהמקום שבו אתה נמצא עד ״שמע קולנו ה׳ אלוהינו...״.' }, { ...shortRequest, text: 'בתוך ״שמע קולנו״, לפני המילים ״כי אתה שומע״, הוסף רק:', note: 'לא את כל ״ברך עלינו״. אם זו תענית ואתה אומר ״עננו״, הוסף את המשפט לפני ״עננו״.' }, { text: 'המשך את ״שמע קולנו״ לפי הסידור עד ״ברוך אתה ה׳ שומע תפילה״, ואז ״רצה״ ויתר התפילה.' }];
    case 'RAIN-WINTER-YEARS-SEPH':
    case 'RAIN-WINTER-YEARS-ASH':
      return [{ text: 'אמור את המילים:', say: 'ותן טל ומטר לברכה' }, { text: 'משם אמור את כל ההמשך של נוסח החורף ב״ברך עלינו״, כפי שמופיע בסידור, עד ״ברוך אתה ה׳ מברך השנים״. לאחר מכן המשך ל״תקע בשופר״.' }];
  }
  if (result.kind === 'return-years') {
    const summer = input.mistake === 'asked-summer';
    const beginning = summer && input.tradition === 'sephardi' ? 'ברכנו ה׳ אלוהינו' : 'ברך עלינו ה׳ אלוהינו';
    return [
      ...(['RAIN-WINTER-NAME-SEPH', 'RAIN-SUMMER-NAME'].includes(result.id) ? [{ text: 'אחרי שם ה׳ שכבר אמרת, הוסף רק:', say: 'למדני חוקיך' }] : []),
      { text: `חזור לתחילת הברכה: ״${beginning}...״. אמור את כל הברכה לפי הסידור, עד ״ברוך אתה ה׳ מברך השנים״.`, note: summer ? (input.tradition === 'sephardi' ? 'הפעם אמור ״ברכנו״, נוסח הקיץ.' : 'הפעם אמור ״ותן ברכה״, נוסח הקיץ.') : 'הפעם אמור את נוסח החורף, שכולל ״ותן טל ומטר לברכה״.' },
      { text: 'אחר כך אמור ״תקע בשופר״ ואת כל הברכות שאחריה, לפי סדרן בסידור, עד סוף העמידה. גם ברכות שכבר אמרת נאמרות שוב.' },
    ];
  }
  if (result.kind === 'restart') {
    return [{ text: 'התחל שוב מתחילת העמידה — ״ברוך אתה ה׳ אלוהינו ואלוהי אבותינו...״ — והתפלל את כל העמידה לפי הסדר.', note: result.id === 'RAIN-FIRST-EVENING-SEPH' ? 'לפני שמתחילים, אמור את התנאי המופיע כאן.' : undefined }, { text: input.mistake === 'asked-summer' ? (input.tradition === 'sephardi' ? 'כשתגיע ל״ברכנו״, אמור את נוסח הקיץ.' : 'כשתגיע ל״ברך עלינו״, אמור ״ותן ברכה״, נוסח הקיץ.') : 'כשתגיע ל״ברך עלינו״, אמור את נוסח החורף שכולל ״ותן טל ומטר לברכה״.' }];
  }
  return [];
}
