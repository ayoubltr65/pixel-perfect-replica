import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/about')({ head: () => pageHead('About us', 'Only iPhone. Nothing less than original.'), component: Page });
function Page() { return <section className="page-content"><span className="eyebrow">ABOUT US</span><h1>Only iPhone. Nothing less than original.</h1><h2>Our focus</h2><p>Our collection is dedicated exclusively to brand-new, unopened and genuine Apple iPhones. No refurbished devices. No second-hand products. No imitations.</p><h2>Our business</h2><p>Company name, registration information and business address will be provided before the store opens for orders.</p></section>; }
