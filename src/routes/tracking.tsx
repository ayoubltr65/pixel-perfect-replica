import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { PackageSearch, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { dhlTrackingUrl } from '@/lib/delivery';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/tracking')({
  head: () => pageHead('Volg je DHL-pakket', 'Traceer je FlowHub-pakket met je DHL-zendingsnummer via de officiële DHL Track & Trace.'),
  component: TrackingPage,
});

function TrackingPage() {
  const [number, setNumber] = useState('');
  const [error, setError] = useState('');
  return <section className="page-content"><span className="eyebrow">FLOWHUB · DHL TRACK & TRACE</span><h1>Volg je pakket.</h1><p>Al onze pakketten worden verzonden met DHL.</p><form className="tracking-form" onSubmit={event => {
    event.preventDefault();
    const url = dhlTrackingUrl(number);
    if (!url) { setError('Vul een geldig DHL-zendingsnummer in: minimaal 5 letters of cijfers, zonder spaties.'); return; }
    setError('');
    window.open(url, '_blank', 'noopener,noreferrer');
  }}><label htmlFor="tracking-number" className="text-sm font-medium">DHL-zendingsnummer</label><div className="tracking-controls"><Input id="tracking-number" name="tracking-id" value={number} onChange={event => { setNumber(event.target.value); setError(''); }} placeholder="Je zendingsnummer" autoComplete="off" spellCheck={false} maxLength={100} aria-invalid={!!error} aria-describedby={error ? 'tracking-error' : 'tracking-help'} /><Button type="submit"><PackageSearch size={18} /> Traceer pakket <ArrowUpRight size={16} /></Button></div>{error && <div id="tracking-error" role="alert" className="text-destructive text-sm">{error}</div>}<p id="tracking-help" className="tracking-help">Je zendingsnummer is niet je bestelnummer. De actuele bezorgstatus opent bij DHL in een nieuw tabblad.</p></form><h2>Nog geen bezorgstatus?</h2><p>DHL toont de eerste updates doorgaans binnen 24–48 uur na ontvangst van het zendingsnummer. Heb je geen zendingsnummer of werkt het niet? <Link to="/contact" className="underline">Neem contact op</Link>.</p><Button variant="outline" asChild><Link to="/shipping">Bekijk de levertijd</Link></Button></section>;
}