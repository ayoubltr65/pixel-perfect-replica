import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/contact')({ head: () => pageHead('Contact', 'Let’s talk iPhone.'), component: Page });
function Page() { return <section className="page-content"><span className="eyebrow">CONTACT</span><h1>Let’s talk iPhone.</h1><p className="policy-notice">Contact details are not yet configured.</p><h2>Customer enquiries</h2><p>Customer support email, phone number and service hours have not yet been provided.</p><h2>Business information</h2><p>Company name, registered address, company registration number and VAT number are awaiting confirmation.</p></section>; }
