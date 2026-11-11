export const DELIVERY = {
  carrier: 'DHL',
  workingDays: 2,
  weekendCalendarDays: [3, 4] as const,
  nonWorkingDays: [0, 6] as const,
};

export function dhlTrackingUrl(number: string): string | null {
  const normalized = number.trim();
  if (!/^[a-zA-Z0-9-]{5,100}$/.test(normalized)) return null;
  const url = new URL('https://www.dhl.com/nl-nl/home/traceren.html');
  url.searchParams.set('tracking-id', normalized);
  return url.toString();
}