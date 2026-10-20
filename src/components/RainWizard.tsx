'use client';
import { useEffect, useRef, useState } from 'react';
import type { DayInfo } from '@/lib/calendar';
import type { Tradition } from '@/lib/guidance';
import { needsFirstEvening, rainAfterShema, rainSources, resolveRainGuidance, type RainInput, type RainMistake, type RainPosition } from '@/lib/rain-guidance';

type Step='case'|'habit'|'place'|'detail'|'fulfilled'|'netzor'|'first-evening'|'result';
type Group='years'|'shema'|'later';
type State={step:Step;input:RainInput;group?:Group};
const titles:Record<Step,string>={case:'מה קרה בברכת השנים?',habit:'כמה זמן הורגלת לנוסח החורף?',place:'איפה נזכרת?',detail:'באיזו נקודה בדיוק?',fulfilled:'האם כבר השלמת בשומע תפילה?',netzor:'האם אתה עדיין באמצע התחנונים?','first-evening':'האם זו ערבית הראשונה של ז׳ בחשוון?',result:'מה לעשות עכשיו'};
const detailOptions:Record<Group,{value:RainPosition;title:string;hint:string}[]>={
 years:[{value:'years-before-name',title:'עוד לא אמרתי את שם ה׳ בחתימה',hint:'אני בתוך הברכה; גם אם אמרתי רק ״ברוך אתה״'},{value:'years-name',title:'אמרתי ״ברוך אתה ה׳״',hint:'עדיין לא אמרתי ״מברך השנים״'},{value:'after-years',title:'סיימתי ״מברך השנים״',hint:'עוד לא התחלתי אפילו את המילה ״תקע״'}],
 shema:[{value:'shema-before-name',title:'עדיין לא אמרתי את שם ה׳ בחתימה',hint:'בתוך ״שמע קולנו״, לפני ״ברוך אתה ה׳״'},{value:'shema-name',title:'אמרתי ״ברוך אתה ה׳״ בחתימה',hint:'עוד לא אמרתי ״שומע תפילה״'},{value:'after-shema',title:'סיימתי ״שומע תפילה״',hint:'עוד לא התחלתי אפילו את המילה ״רצה״'}],
 later:[{value:'after-retzeh',title:'התחלתי ״רצה״ או שאני בהמשך העמידה',hint:'כולל מודים ושים שלום, לפני סיום התפילה'},{value:'netzor',title:'אני ב״אלוהי נצור״',hint:'לפני ״יהיו לרצון״ האחרון וסיום התחנונים'}],
};
function nextStep(input:RainInput):Step {
 if(input.mistake==='special'||input.habit==='special'||input.netzorInterrupted===true)return 'result';
 if(input.mistake==='doubt-winter'&&!input.habit)return 'habit';
 if(input.mistake==='doubt-winter'&&input.habit==='established')return 'result';
 if(!input.position)return 'place';
 if(input.mistake!=='asked-summer'&&rainAfterShema.includes(input.position)&&input.askedInShema===undefined)return 'fulfilled';
 if(input.askedInShema===true)return 'result';
 if(input.position==='netzor'&&input.netzorInterrupted===undefined)return 'netzor';
 if(needsFirstEvening(input)&&input.firstEvening===undefined)return 'first-evening';
 return 'result';
}
export function RainWizard({tradition,day,onBack,onRestart}:{tradition:Tradition;day:DayInfo;onBack:()=>void;onRestart:()=>void}){
 const [state,setState]=useState<State>({step:'case',input:{tradition}});
 const [history,setHistory]=useState<State[]>([]);
 const title=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{title.current?.focus();},[state.step]);
 const go=(next:State)=>{setHistory(h=>[...h,state]);setState(next);};
 const advance=(patch:Partial<RainInput>)=>{const input={...state.input,...patch};go({step:nextStep(input),input});};
 const selectCase=(mistake:RainMistake)=>{const input={tradition,mistake};go({step:nextStep(input),input});};
 const group=(value:Group)=>go({...state,step:'detail',group:value});
 const back=()=>{const prev=history.at(-1);if(!prev){onBack();return;}setState(prev);setHistory(h=>h.slice(0,-1));};
 const special=()=>advance({mistake:'special'});
 const result=state.step==='result'?resolveRainGuidance(state.input):null;
 const seasonText={winter:'בתפילות החול כעת בארץ ישראל מבקשים ״ותן טל ומטר״.',summer:'בלוח ארץ ישראל כעת אין מבקשים גשם בברכת השנים.', 'early-autumn':'אנחנו בין שמיני עצרת לז׳ בחשוון. דין בקשת גשם מוקדמת שונה מטעות בקיץ.'}[day.rainPeriod];
 return <section className="wizard" aria-labelledby="rain-title"><div className="wizard-top"><span className="eyebrow">ברך עלינו · בקשת גשמים</span><span className="step-count">{result?'התשובה שלך':'שאלה קצרה'}</span></div><h2 id="rain-title" tabIndex={-1} ref={title}>{titles[state.step]}</h2>
 {state.step==='case'&&<><p className="step-intro">{seasonText} אפשר לבדוק גם מקרה ממועד אחר.</p><p className="scope-note">לתפילת עמידה של יום חול בארץ ישראל: ערבית, שחרית או מנחה. ״משיב הרוח״ בברכה השנייה הוא מקרה אחר.</p><div className="option-list"><button className="option detailed" onClick={()=>selectCase('omitted-winter')}><span><strong>שכחתי לבקש גשם בחורף</strong><small>{tradition==='sephardi'?'אמרתי ברכנו במקום ברך עלינו, ולא ביקשתי ״ותן טל ומטר״':'אמרתי ״ותן ברכה״ במקום ״ותן טל ומטר״'}</small></span><span aria-hidden="true">←</span></button><button className="option detailed" onClick={()=>selectCase('doubt-winter')}><span><strong>אני לא בטוח אם ביקשתי גשם בחורף</strong><small>ספק מה אמרתי — לא שכחה ודאית</small></span><span aria-hidden="true">←</span></button><button className="option detailed" onClick={()=>selectCase('asked-summer')}><span><strong>ביקשתי גשם בטעות בקיץ</strong><small>אמרתי ״ותן טל ומטר״ בברכת השנים, מפסח ועד שמיני עצרת</small></span><span aria-hidden="true">←</span></button><button className="text-button" onClick={special}>משיב הרוח / חו״ל / לפני ז׳ בחשוון / מקרה אחר</button></div></>}
 {state.step==='habit'&&<><p className="step-intro">זמן ההרגל משנה את הדין רק כשאינך זוכר מה אמרת.</p><div className="option-list"><button className="option detailed" onClick={()=>advance({habit:'first-thirty'})}><span><strong>טרם עברו שלושים יום מהמעבר לנוסח החורף</strong><small>לא תרגלתי חזרות מיוחדות לשינוי ההרגל</small></span><span aria-hidden="true">←</span></button><button className="option detailed" onClick={()=>advance({habit:'established'})}><span><strong>עברו שלושים יום והתרגלתי לנוסח החורף</strong><small>התפללתי בקביעות בנוסח הנכון במשך התקופה</small></span><span aria-hidden="true">←</span></button><button className="text-button" onClick={()=>advance({habit:'special'})}>תרגלתי את הנוסח פעמים רבות / לא התפללתי בקביעות / לא בטוח</button></div></>}
 {state.step==='place'&&<><p className="step-intro">בחר את החלק בתפילה שבו נזכרת.</p><div className="option-list"><button className="option" onClick={()=>group('years')}>בברכת השנים או מיד אחריה <span aria-hidden="true">←</span></button><button className="option detailed" onClick={()=>advance({position:'before-shema'})}><span><strong>אחרי שהתחלתי ״תקע בשופר״</strong><small>ועד שהגעתי ל״שמע קולנו״</small></span><span aria-hidden="true">←</span></button><button className="option" onClick={()=>group('shema')}>ב״שמע קולנו״ או מיד אחריה <span aria-hidden="true">←</span></button><button className="option" onClick={()=>group('later')}>ב״רצה״, בהמשך העמידה או באלוהי נצור <span aria-hidden="true">←</span></button><button className="option detailed" onClick={()=>advance({position:'finished'})}><span><strong>סיימתי את העמידה</strong><small>אמרתי ״יהיו לרצון״ האחרון וסיימתי את התחנונים — גם אם עוד לא פסעתי</small></span><span aria-hidden="true">←</span></button><button className="text-button" onClick={special}>אמרתי שם ה׳ בחתימה של ברכה אחרת / מקרה מיוחד</button></div></>}
 {state.step==='detail'&&state.group&&<><p className="step-intro">{state.group==='years'?'ברכת השנים נחתמת ב״מברך השנים״.':state.group==='shema'?'החתימה היא ״ברוך אתה ה׳ שומע תפילה״.':'אם כבר הזכרת שם ה׳ בחתימה של ברכה אחרת, בחר ״מקרה מיוחד״.'}</p><div className="option-list">{detailOptions[state.group].map(item=><button className="option detailed" key={item.value} onClick={()=>advance({position:item.value})}><span><strong>{item.title}</strong><small>{item.hint}</small></span><span aria-hidden="true">←</span></button>)}<button className="text-button" onClick={special}>אמרתי רק חלק מהחתימה / מקרה מיוחד</button></div></>}
 {state.step==='fulfilled'&&<><p className="step-intro">גם אם שכחת בברכת השנים, ייתכן שכבר תיקנת בשומע תפילה.</p><div className="option-list"><button className="option" onClick={()=>advance({askedInShema:false})}>לא, גם בשומע תפילה לא ביקשתי גשם <span aria-hidden="true">←</span></button><button className="option" onClick={()=>advance({askedInShema:true})}>כן, אמרתי שם ״ותן טל ומטר״ <span aria-hidden="true">←</span></button><button className="text-button" onClick={special}>אני לא בטוח אם השלמתי שם</button></div></>}
 {state.step==='netzor'&&<><p className="step-intro">ענייה לקדיש או לקדושה עשויה לשנות את הגדרת סיום התפילה.</p><div className="option-list"><button className="option detailed" onClick={()=>advance({netzorInterrupted:false})}><span><strong>עדיין באמצע אלוהי נצור</strong><small>לא סיימתי את התחנונים ולא עניתי לקדיש או לקדושה</small></span><span aria-hidden="true">←</span></button><button className="option" onClick={()=>advance({netzorInterrupted:true})}>כבר עניתי לקדיש או לקדושה / יש פרט נוסף <span aria-hidden="true">←</span></button></div></>}
 {state.step==='first-evening'&&<><p className="step-intro">זו רק תפילת ערבית שבה מתחילים לבקש גשם בארץ ישראל. בערב זה יש הוראה מיוחדת לאחר סיום התפילה לפי ילקוט יוסף.</p><div className="option-list"><button className="option" onClick={()=>advance({firstEvening:false})}>לא — זו תפילה אחרת בתקופת החורף <span aria-hidden="true">←</span></button><button className="option" onClick={()=>advance({firstEvening:true})}>כן — ערבית הראשונה של ליל ז׳ בחשוון <span aria-hidden="true">←</span></button></div></>}
 {result&&<div className="result"><span className="result-kicker">{tradition==='sephardi'?'מנהג ספרדי':'מנהג אשכנזי'} · {state.input.mistake==='special'?'בירור מקרה מיוחד':state.input.mistake==='asked-summer'?'בקשת גשם בקיץ':'בקשת גשמים בחורף'}</span><p className="result-action">{result.action}</p>{result.id==='RAIN-FIRST-EVENING-SEPH'&&<div className="completion-card"><h3>התנאי לפני התפילה</h3><p className="completion-formula">אם אני חייב לחזור ולהתפלל, הריני מתפלל לשם חובה; ואם לאו, תהיה תפילתי זו לנדבה.</p></div>}<div className="result-detail"><h3>למה?</h3><p>{result.explanation}</p><h3>מקור</h3><ul>{result.sourceIds.map(id=><li key={id}><a href={rainSources[id].url} target="_blank" rel="noopener noreferrer">{rainSources[id].label} ↗</a></li>)}</ul></div><div className="result-buttons"><button className="primary" onClick={onRestart}>בדיקה חדשה</button><button className="secondary" onClick={back}>חזרה לשלב הקודם</button></div></div>}
 {!result&&<button className="back" onClick={back}>→ חזרה לשלב הקודם</button>}
 </section>;
}
