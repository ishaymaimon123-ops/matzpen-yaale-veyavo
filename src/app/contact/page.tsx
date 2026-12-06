/* eslint-disable @next/next/no-html-link-for-pages -- Offline navigation uses cached HTML documents. */
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd';
import type { Metadata } from 'next';  import { ContactForm } from './ContactForm';
export const metadata:Metadata={title:'צור קשר',description:'שלחו שאלה, תיקון או משוב לצוות מצפן יעלה ויבוא.',alternates:{canonical:'/contact'}};
export default function Page(){return <section className="content-page"><BreadcrumbJsonLd path="/contact" title="צור קשר"/><div className="breadcrumbs"><a href="/">בית</a> / צור קשר</div><span className="eyebrow">נשמח לשמוע</span><h1>צור קשר</h1><p>מצאת טעות או יש לך הצעה לשיפור? אפשר לשלוח לנו הודעה כאן.</p><ContactForm/></section>}
