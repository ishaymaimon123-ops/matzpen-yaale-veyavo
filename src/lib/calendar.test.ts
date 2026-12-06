import {describe,expect,it} from 'vitest';import {getJerusalemDay} from './calendar';
describe('Jerusalem calendar',()=>{it('switches Hebrew date at sunset, not midnight',()=>{const before=getJerusalemDay(new Date('2026-09-27T14:00:00Z'));const after=getJerusalemDay(new Date('2026-09-27T17:00:00Z'));expect(before.hebrewDate).toContain('ט״ז תשרי');expect(after.hebrewDate).toContain('י״ז תשרי');expect(before.afterSunset).toBe(false);expect(after.afterSunset).toBe(true)});it('identifies Rosh Chodesh, Chol Hamoed, Hoshana Rabba and Yom Tov',()=>{expect(getJerusalemDay(new Date('2026-10-11T10:00:00Z')).occasion).toBe('rosh-chodesh');expect(getJerusalemDay(new Date('2026-09-27T10:00:00Z')).occasion).toBe('sukkot-chol');expect(getJerusalemDay(new Date('2026-10-02T10:00:00Z')).occasion).toBe('hoshana-rabba');expect(getJerusalemDay(new Date('2026-10-03T10:00:00Z')).occasion).toBe('shemini-atzeret')})});

describe('Israel rain calendar',()=>{
 it('starts on 7 Cheshvan, at Jerusalem sunset, and not at midnight',()=>{
  const before=getJerusalemDay(new Date('2026-10-17T12:00:00Z'));
  const transition=new Date(before.sunset);
  const justBefore=getJerusalemDay(new Date(transition.getTime()-1000));
  const justAfter=getJerusalemDay(new Date(transition.getTime()+1000));
  expect(justBefore.hebrewDate).toContain('ו׳ חשון');expect(justBefore.rainPeriod).toBe('early-autumn');
  expect(justAfter.hebrewDate).toContain('ז׳ חשון');expect(justAfter.rainPeriod).toBe('winter');
 });
 it('includes Erev Pesach Mincha and stops with the first festival night',()=>{
  const day=getJerusalemDay(new Date('2027-04-21T12:00:00Z'));
  const transition=new Date(day.sunset);
  expect(getJerusalemDay(new Date(transition.getTime()-1000)).rainPeriod).toBe('winter');
  expect(getJerusalemDay(new Date(transition.getTime()+1000)).rainPeriod).toBe('summer');
 });
 it('identifies the current Israel winter period and summer separately',()=>{
  expect(getJerusalemDay(new Date('2026-10-20T12:00:00Z')).rainPeriod).toBe('winter');
  expect(getJerusalemDay(new Date('2026-07-01T12:00:00Z')).rainPeriod).toBe('summer');
 });
});

it('shows Chanukah day two by daylight, day three after sunset, and preserves Rosh Chodesh', () => {
  const afternoon = getJerusalemDay(new Date('2026-12-06T13:00:00Z'));
  expect(afternoon.chanukahDay).toBe(2);
  expect(afternoon.description).toBe('חנוכה – יום ב׳');
  expect(getJerusalemDay(new Date('2026-12-06T16:00:00Z')).chanukahDay).toBe(3);
  const overlap = getJerusalemDay(new Date('2026-12-10T10:00:00Z'));
  expect(overlap.occasion).toBe('rosh-chodesh');
  expect(overlap.description).toContain('ראש חודש');
  expect(overlap.chanukahDay).toBe(6);
});
