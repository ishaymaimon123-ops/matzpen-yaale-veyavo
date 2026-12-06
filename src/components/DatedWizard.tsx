'use client';

import { useEffect, useState } from 'react';
import { getJerusalemDay, type DayInfo } from '@/lib/calendar';
import { Wizard } from './Wizard';
import { OfflineStatus } from './OfflineStatus';

export function DatedWizard({ initialDay, standalone = false }: { initialDay: DayInfo; standalone?: boolean }) {
  const [day, setDay] = useState(initialDay);
  useEffect(() => {
    function refresh() {
      const current = getJerusalemDay();
      setDay(previous => previous.hebrewDate === current.hebrewDate && previous.afterSunset === current.afterSunset ? previous : current);
    }
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [initialDay]);

  return <>
    <div className="dayline"><span className="day-dot" aria-hidden="true"/>{day.weekday} · {day.hebrewDate}{day.description && ` · ${day.description}`}</div>
    <section className="hero">
      <div className="hero-mark" aria-hidden="true">✦</div>
      <p className="eyebrow">עזרה ברגע שצריך</p>
      <h1>שכחת בתפילה?<br/><em>גלה מיד מה לעשות.</em></h1>
      <p className="hero-summary">יעלה ויבוא, ברך עלינו ועל הניסים. כמה בחירות קצרות והכוונה עם מקור.</p>
      {standalone ? <p className="offline-status">עותק עצמאי לשימוש בלי אינטרנט</p> : <OfflineStatus /> }
    </section>
    <Wizard day={day}/>
  </>;
}
