import { describe, expect, it } from 'vitest';
import { rainInstructions } from './rain-instructions';
import { rainRules, resolveRainGuidance, type RainInput } from './rain-guidance';
const base: RainInput = {tradition:'sephardi',mistake:'omitted-winter',position:'shema-name',askedInShema:false};
const guide = (patch: Partial<RainInput> = {}) => {
  const input = {...base,...patch};
  return rainInstructions(resolveRainGuidance(input),input);
};
describe('instructions a new prayer user can follow',()=>{
  it.each(['sephardi','ashkenazi'] as const)('explains the exact short addition and the subsequent ending (%s)',tradition=>{
    const steps=guide({tradition});
    expect(steps.filter(s=>s.say).map(s=>s.say)).toEqual(['למדני חוקיך','ותן טל ומטר לברכה','ברוך אתה ה׳ שומע תפילה']);
    expect(steps[1].text).toContain('רק');
    expect(steps[1].note).toContain('לא אומרים את כל');
    expect(steps[2].text).toContain('כי אתה שומע');
    expect(steps[2].note).toContain('רצה');
  });
  it('does not tell someone who finished Shema to repeat its ending',()=>{
    const steps=guide({position:'after-shema'});
    expect(steps.filter(s=>s.say).map(s=>s.say)).toEqual(['ותן טל ומטר לברכה']);
    expect(steps[1].text).toContain('אין לומר אותה שוב');
    expect(steps[1].text).toContain('רצה');
  });
  it('a return to Barech Alenu repeats the entire blessing and subsequent blessings',()=>{
    const steps=guide({position:'after-retzeh',askedInShema:false});
    expect(steps[0].text).toContain('כל הברכה');
    expect(steps[1].text).toContain('כל הברכות שאחריה');
    expect(steps[1].text).toContain('גם ברכות שכבר אמרת');
  });
  it('summer instructions respect the different opening text of each tradition',()=>{
    expect(guide({mistake:'asked-summer',position:'years-before-name'})[0].text).toContain('ברכנו');
    const ash=guide({tradition:'ashkenazi',mistake:'asked-summer',position:'years-before-name'});
    expect(ash[0].text).toContain('ברך עלינו');
    expect(ash[0].note).toContain('ותן ברכה');
  });
  it('every actionable rule has a usable expansion; unresolved disputes get no invented steps',()=>{
    for(const result of rainRules){
      const input:RainInput={tradition:result.traditions[0],mistake:result.mistakes[0],position:result.positions[0]};
      const steps=rainInstructions(result,input);
      if(['clarify','continue'].includes(result.kind))expect(steps,result.id).toEqual([]);
      else expect(steps.length,result.id).toBeGreaterThan(0);
      expect(result.sourceIds.length,result.id).toBeGreaterThan(0);
    }
  });
});
