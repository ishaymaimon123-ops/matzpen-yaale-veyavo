import { describe, expect, it } from 'vitest';
import { miracleSources, resolveMiracleGuidance } from './al-hanissim';

describe('על הניסים', () => {
  for (const festival of ['chanukah', 'purim'] as const) {
    for (const tradition of ['sephardi', 'ashkenazi'] as const) {
      for (const setting of ['amidah', 'meal'] as const) {
        it(`${festival} · ${tradition} · ${setting}: corrects only before the divine name and always cites sources`, () => {
          for (const position of ['before', 'inside', 'name', 'later', 'finished'] as const) {
            const result = resolveMiracleGuidance(festival, setting, position, tradition);
            expect(result.sourceIds.length).toBeGreaterThan(0);
            expect(result.sourceIds.every(id => miracleSources[id].url.startsWith('https:'))).toBe(true);
            if (position === 'inside') expect(result.action).toContain('חזור למקום');
            if (position === 'name' || position === 'later' || position === 'finished') expect(result.action).toContain('אין לחזור');
            if (position === 'name') expect(result.steps[0]).toContain(setting === 'meal' ? 'על הארץ ועל המזון' : 'הטוב שמך');
            if (position === 'later') expect(result.recitation?.join(' ')).toContain(festival === 'chanukah' ? 'בימי מתתיה' : 'בימי מרדכי ואסתר');
            if (position === 'finished') {
              expect(result.steps).toEqual([]);
              expect(result.explanation).toContain('יצאת ידי חובה');
            }
            if (position !== 'finished') expect(result.recitation?.at(-1)).toContain(festival === 'chanukah' ? 'וקבעו שמונת ימי חנוכה' : 'ותלו אותו ואת בניו על העץ');
          }
        });
      }
    }
  }
});
