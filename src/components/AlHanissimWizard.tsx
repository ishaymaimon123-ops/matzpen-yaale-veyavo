'use client';

import { useEffect, useRef, useState } from 'react';
import {
  miracleFestivals, miracleSources, resolveMiracleGuidance,
  type MiracleFestival, type MiraclePosition, type MiracleSetting,
} from '@/lib/al-hanissim';
import type { DayInfo } from '@/lib/calendar';
import type { Tradition } from '@/lib/guidance';

export function AlHanissimWizard({ tradition, day, onBack, onRestart }: {
  tradition: Tradition;
  day: DayInfo;
  onBack: () => void;
  onRestart: () => void;
}) {
  const [festival, setFestival] = useState<MiracleFestival>();
  const [setting, setSetting] = useState<MiracleSetting>();
  const [position, setPosition] = useState<MiraclePosition>();
  const heading = useRef<HTMLHeadingElement>(null);
  const step = position ? 'מה לעשות עכשיו' : setting ? 'איפה אתה נמצא עכשיו?' : festival ? 'איפה שכחת על הניסים?' : 'באיזה מועד מדובר?';
  useEffect(() => { heading.current?.focus(); }, [step]);

  const meal = setting === 'meal';
  const landmark = meal ? 'ועל הכל' : 'ועל כולם';
  const end = meal ? 'על הארץ ועל המזון' : 'הטוב שמך ולך נאה להודות';
  const options: [MiraclePosition, string, string][] = [
    ['before', `עוד לא הגעתי ל״${landmark}״`, meal ? 'הקטע שלפני ״ועל הכל״ מתחיל ב״נודה לך ה׳ אלוהינו״.' : 'הקטע שלפני ״ועל כולם״ מתחיל ב״מודים אנחנו לך״.'],
    ['inside', `עברתי את ״${landmark}״ ואני עדיין בברכה`, `עוד לא אמרתי את שם ה׳ ב״ברוך אתה ה׳ ${end}״. גם אם אמרתי רק ״ברוך אתה״.`],
    ['name', 'אמרתי ״ברוך אתה ה׳״ בסוף הברכה', `עוד לא אמרתי ״${end}״.`],
    ['later', 'סיימתי את הברכה הזאת, ואני עדיין בהמשך', meal ? 'אחרי ״על הארץ ועל המזון״, למשל ב״רחם נא״ או ב״הרחמן״.' : 'אחרי ״הטוב שמך ולך נאה להודות״, למשל ב״שים שלום״ או ב״אלוהי נצור״.'],
    ['finished', meal ? 'סיימתי את כל ברכת המזון' : 'סיימתי את העמידה', meal ? 'כבר עברתי גם את הקטע של ״הרחמן״ וסיימתי לברך.' : 'כבר סיימתי את הבקשות ואת ״יהיו לרצון״ האחרון.'],
  ];
  const result = festival && setting && position ? resolveMiracleGuidance(festival, setting, position, tradition) : undefined;

  function back() {
    if (position) setPosition(undefined);
    else if (setting) setSetting(undefined);
    else if (festival) setFestival(undefined);
    else onBack();
  }

  return <section className="wizard" aria-labelledby="miracle-title">
    <div className="wizard-top"><span className="eyebrow">על הניסים{festival && ` · ${miracleFestivals[festival]}`}</span></div>
    <h2 id="miracle-title" tabIndex={-1} ref={heading}>{step}</h2>
    {!festival && <div className="option-list">
      <button className="option" onClick={() => setFestival('chanukah')}>חנוכה{day.chanukahDay && ` · היום יום ${day.chanukahDay} בחנוכה`} <span aria-hidden="true">←</span></button>
      <button className="option" onClick={() => setFestival('purim')}>פורים <span aria-hidden="true">←</span></button>
    </div>}
    {festival && !setting && <div className="option-list">
      {festival === 'purim' && <p className="step-intro">בחר לפי יום הפורים שבו אומרים על הניסים במקום שלך.</p>}
      <button className="option detailed" onClick={() => setSetting('amidah')}><span><strong>תפילת העמידה</strong><small>בברכה שמתחילה ב״מודים אנחנו לך״</small></span><span aria-hidden="true">←</span></button>
      <button className="option detailed" onClick={() => setSetting('meal')}><span><strong>ברכת המזון</strong><small>בברכה שמתחילה ב״נודה לך ה׳ אלוהינו״</small></span><span aria-hidden="true">←</span></button>
    </div>}
    {setting && !position && <div className="option-list">
      {options.map(([value, title, hint]) => <button className="option detailed" key={value} onClick={() => setPosition(value)}>
        <span><strong>{title}</strong><small>{hint}</small></span><span aria-hidden="true">←</span>
      </button>)}
    </div>}
    {result && <div className="result">
      <p className="result-action">{result.action}</p>
      {result.steps.length > 0 && <ol className="rain-instructions">{result.steps.map(line => <li key={line}><p>{line}</p></li>)}</ol>}
      {result.recitation && <div className="completion-card">
        <h3>הנוסח המלא לאמירה</h3>
        {result.recitation.map(text => <p className="completion-formula" key={text}>{text}</p>)}
        <p>{result.after}</p>
      </div>}
      <div className="result-detail"><h3>למה?</h3><p>{result.explanation}</p><h3>מקור</h3><ul>{result.sourceIds.map(id => <li key={id}><a href={miracleSources[id].url} target="_blank" rel="noreferrer">{miracleSources[id].label} ↗</a></li>)}</ul></div>
      <div className="result-buttons"><button className="primary" onClick={onRestart}>בדיקה חדשה</button><button className="secondary" onClick={back}>חזרה לשלב הקודם</button></div>
    </div>}
    {!result && <button className="back" onClick={back}>→ חזרה לשלב הקודם</button>}
  </section>;
}
