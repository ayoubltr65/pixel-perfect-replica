import { describe, expect, it } from 'vitest';
import { DELIVERY, dhlTrackingUrl } from '@/lib/delivery';

describe('Delivery rules', () => {
  it('uses DHL for every parcel', () => { expect(DELIVERY.carrier).toBe('DHL'); });
  it('sets normal delivery to two working days', () => { expect(DELIVERY.workingDays).toBe(2); });
  it('excludes Saturday and Sunday from working days', () => { expect([...DELIVERY.nonWorkingDays]).toEqual([0, 6]); });
  it('sets weekend delivery guidance to three to four calendar days', () => { expect([...DELIVERY.weekendCalendarDays]).toEqual([3, 4]); });
  it('hands the entered shipment number to the official DHL tracking page', () => {
    const url = new URL(dhlTrackingUrl('  JVGL1234567890  ') || 'https://invalid.example');
    expect(url.origin).toBe('https://www.dhl.com');
    expect(url.pathname).toBe('/nl-nl/home/traceren.html');
    expect(url.searchParams.get('tracking-id')).toBe('JVGL1234567890');
  });
  it('rejects empty, malformed and multiple shipment numbers', () => {
    for (const value of ['', '1234', '12345 67890', '<script>', 'x'.repeat(101)]) expect(dhlTrackingUrl(value)).toBeNull();
  });
});