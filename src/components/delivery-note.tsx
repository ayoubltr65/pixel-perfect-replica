import { Link } from '@tanstack/react-router';
import { Truck } from 'lucide-react';
import { DELIVERY } from '@/lib/delivery';

export function DeliveryNote() {
  return <div className="delivery-note"><Truck size={20} aria-hidden="true" /><div><strong>Vandaag besteld, binnen {DELIVERY.workingDays} werkdagen in huis.</strong><p>Verzending met {DELIVERY.carrier}. Zaterdag en zondag tellen niet mee; rond het weekend duurt levering circa {DELIVERY.weekendCalendarDays.join('–')} dagen.</p><Link to="/tracking" className="underline underline-offset-4">Volg je pakket</Link></div></div>;
}