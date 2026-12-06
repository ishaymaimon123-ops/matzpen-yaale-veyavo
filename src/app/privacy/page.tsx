/* eslint-disable @next/next/no-html-link-for-pages -- Offline navigation uses cached HTML documents. */
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd';
import type { Metadata } from 'next';
export const metadata:Metadata={title:'מדיניות פרטיות',description:'מידע קצר על השימוש בפרטים שנשלחים בטופס יצירת הקשר.',alternates:{canonical:'/privacy'}};
export default function Page(){return <article className="content-page"><BreadcrumbJsonLd path="/privacy" title="פרטיות"/><div className="breadcrumbs"><a href="/">בית</a> / פרטיות</div><h1>מדיניות פרטיות</h1><p>הפרטים שתמסור בטופס יצירת הקשר משמשים רק לטיפול בפנייה ולחזרה אליך. ההודעה נשלחת לשירות דואר חיצוני מאובטח לצורך מסירה. איננו מציגים את כתובת הנמען באתר.</p><p>הכלי ההלכתי פועל ללא הרשמה וללא שמירת בחירות המשתמש בשרת. למידע נוסף אפשר לפנות באמצעות <a href="/contact">טופס יצירת הקשר</a>.</p></article>}
