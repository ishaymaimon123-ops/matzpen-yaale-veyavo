'use client';
import { useEffect, useRef, useState } from 'react';
import { occasionLabels, type Occasion, type Tradition } from '@/lib/guidance';
import { birkatNeedsMeal, birkatNeedsPerson, birkatSources, resolveBirkatHamazonGuidance, type BirkatInput, type BirkatPosition, type Meal, type Person, type ShabbatContext } from '@/lib/birkat-hamazon';

type Step = 'position' | 'context' | 'meal' | 'person' | 'result';
type State = { step: Step; input: BirkatInput };
export function BirkatHamazonWizard({tradition,occasion,onBack,onRestart}:{tradition:Tradition;occasion:Occasion;onBack:()=>void;onRestart:()=>void}) {
  const initial: State={step:'position',input:{tradition,occasion,position:'before-signature',shabbat:'weekday'}};
  const [state,setState]=useState<State>(initial);
  const [history,setHistory]=useState<State[]>([]);
  const title=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{ title.current?.focus(); },[state.step]);
  const go=(step:Step,patch:Partial<BirkatInput>={})=>{setHistory(h=>[...h,state]);setState({step,input:{...state.input,...patch}})};
  const back=()=>{const previous=history.at(-1);if(!previous){onBack();return;}setState(previous);setHistory(h=>h.slice(0,-1));};
  const context=(shabbat:ShabbatContext)=>{const input={...state.input,shabbat,meal:shabbat==='both-third'?'extra' as const:undefined};go(birkatNeedsMeal(input)?'meal':birkatNeedsPerson(input)?'person':'result',{shabbat,meal:input.meal});};
  const meal=(value:Meal)=>{const input={...state.input,meal:value};go(birkatNeedsPerson(input)?'person':'result',{meal:value});};
  const result=state.step==='result'?resolveBirkatHamazonGuidance(state.input):null;
  const positions:{value:BirkatPosition;title:string;hint:string}[]=[
    {value:'before-signature',title:'עדיין בתוך ״רחם״',hint:'עוד לא אמרתי את שם ה׳ בחתימת ״בונה ירושלים״; גם אם אמרתי רק ״ברוך אתה״'},
    {value:'said-name',title:'אמרתי ״ברוך אתה ה׳״ בסוף ״רחם״',hint:'עדיין לא התחלתי את המילה ״בונה״'},
    {value:'after-boneh',title:'סיימתי ״בונה ירושלים״',hint:'טרם התחלתי ״ברוך אתה״ של ״הטוב והמטיב״'},
    {value:'hatov-prefix',title:'התחלתי רק את הפתיחה של ״הטוב והמטיב״',hint:tradition==='sephardi'?'אמרתי עד ״מלך העולם״, אך עוד לא אמרתי ״לעד״':'אמרתי עד ״מלך העולם״, אך עוד לא אמרתי ״האל״'},
    {value:'after-hatov',title:'אני כבר ב״הטוב והמטיב״ או ב״הרחמן״',hint:tradition==='sephardi'?'כבר אמרתי ״לעד״ או המשכתי מעבר לכך':'כבר אמרתי ״האל״ או המשכתי מעבר לכך'},
    {value:'finished',title:'סיימתי את ברכת המזון',hint:'נזכרתי לאחר הסיום'},
  ];
  const meals:{value:Meal;title:string;hint:string}[]=[
    ...(occasion==='pesach-yom-tov'?[{value:'first-pesach' as const,title:'סעודת ליל הסדר',hint:'הלילה הראשון של פסח, סעודת המצווה הרגילה'}]:[]),
    ...(occasion==='sukkot-yom-tov'?[{value:'first-sukkot' as const,title:'סעודת הלילה הראשון של סוכות',hint:'סעודת החובה הרגילה; במקרה של פטור מסוכה בחר ״מקרה מיוחד״'}]:[]),
    ...(!['pesach-yom-tov','sukkot-yom-tov'].includes(occasion)?[{value:'night' as const,title:'סעודת החובה בלילה',hint:'הסעודה העיקרית של ליל החג'}]:[]),
    {value:'day',title:occasion==='pesach-yom-tov'?'סעודת חג אחרת (כולל שביעי של פסח)':'סעודת החובה ביום',hint:'סעודת החג העיקרית ביום; בפסח גם שביעי של פסח, בלילה או ביום'},
    {value:'extra',title:'סעודה נוספת',hint:'כבר קיימתי את סעודות החובה; כוללת סעודה שלישית שאינה מחליפה סעודת חובה'},
  ];
  const special=()=>go('result',{special:true});
  return <section className="wizard" aria-labelledby="birkat-title">
    <div className="wizard-top"><span className="eyebrow">ברכת המזון · {occasionLabels[occasion]}</span><span className="step-count">{state.step==='result'?'התשובה שלך':'עוד בחירה קצרה'}</span></div>
    <h2 id="birkat-title" ref={title} tabIndex={-1}>{({position:'איפה אתה נמצא בברכת המזון?',context:'האם הסעודה הייתה גם בשבת?',meal:'באיזו סעודה מדובר?',person:'למי מיועדת ההכוונה?',result:'מה לעשות עכשיו'} as const)[state.step]}</h2>
    {state.step==='position'&&<><p className="step-intro">המסלול מיועד לשכחה ודאית בברכת המזון לאחר אכילת פת.</p><div className="option-list">{positions.map(item=><button className="option detailed" key={item.value} onClick={()=>go('context',{position:item.value})}><span><strong>{item.title}</strong><small>{item.hint}</small></span><span aria-hidden="true">←</span></button>)}<button className="text-button" onClick={special}>אמרתי רק חלק מהחתימה / יש לי ספק או מקרה מיוחד</button></div></>}
    {state.step==='context'&&<><p className="step-intro">מקרי שבת ויום טוב ניתנים לבדיקה מראש ביום חול. {occasion==='yom-kippur'?'ביום כיפור המסלול מתייחס לאכילה שהותרה לחולה.':''}</p><div className="option-list"><button className="option" onClick={()=>context('weekday')}>לא, הסעודה לא הייתה בשבת <span aria-hidden="true">←</span></button><button className="option" onClick={()=>context('retzeh-said')}>כן, אמרתי ״רצה״ ושכחתי רק יעלה ויבוא <span aria-hidden="true">←</span></button><button className="option detailed" onClick={()=>context('both-main')}><span><strong>שבת — שכחתי גם ״רצה״ וגם יעלה ויבוא</strong><small>סעודה ראשונה בליל שבת או סעודה שנייה ביום</small></span><span aria-hidden="true">←</span></button><button className="option detailed" onClick={()=>context('both-third')}><span><strong>שבת, סעודה שלישית — שכחתי את שתיהן</strong><small>או סעודה נוספת, לאחר שכבר קיימתי את שתי הסעודות הראשונות</small></span><span aria-hidden="true">←</span></button><button className="text-button" onClick={special}>הסעודה נמשכה למועד אחר / כבר חזרתי פעם / מקרה מיוחד</button></div></>}
    {state.step==='meal'&&<><p className="step-intro">סוג הסעודה משנה אם צריך לחזור לאחר שהתחילה הברכה הרביעית.</p><div className="option-list">{meals.map(item=><button className="option detailed" key={item.value} onClick={()=>meal(item.value)}><span><strong>{item.title}</strong><small>{item.hint}</small></span><span aria-hidden="true">←</span></button>)}<button className="text-button" onClick={special}>לא בטוח / סעודה במקום סעודה שהחסרתי / מקרה מיוחד</button></div></>}
    {state.step==='person'&&<><p className="step-intro">בחלק מסעודות יום טוב חיוב החזרה שונה לאיש ולאישה.</p><div className="option-list">{([['man','איש'],['woman','אישה']] as [Person,string][]).map(([value,label])=><button className="option" key={value} onClick={()=>go('result',{person:value})}>{label} <span aria-hidden="true">←</span></button>)}<button className="text-button" onClick={special}>ילד / ילדה או מקרה אחר</button></div></>}
    {result&&<div className="result"><p className="result-action">{result.action}</p>{result.formula&&<div className="completion-card"><h3>נוסח ההשלמה</h3>{result.formulaNote&&<p className="formula-note">{result.formulaNote}</p>}<p className="completion-formula">{result.formula}</p>{result.id.includes('SEPH')&&['rosh-chodesh','pesach-chol','sukkot-chol','hoshana-rabba'].includes(occasion)&&!['both-main','both-third'].includes(state.input.shabbat)&&<p className="formula-note">בלי שם ומלכות ובלי חתימה נוספת.</p>}</div>}<div className="result-detail"><h3>למה?</h3><p>{result.explanation}</p><h3>מקור</h3><ul>{result.sourceIds.map(id=><li key={id}><a href={birkatSources[id].url} target="_blank" rel="noopener noreferrer">{birkatSources[id].label} ↗</a></li>)}</ul></div><div className="result-buttons"><button className="primary" onClick={onRestart}>בדיקה חדשה</button><button className="secondary" onClick={back}>חזרה לשלב הקודם</button></div></div>}
    {state.step!=='result'&&<button className="back" onClick={back}>→ חזרה לשלב הקודם</button>}
  </section>;
}
