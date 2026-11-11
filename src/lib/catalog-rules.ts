export const ALLOWED_MODELS = ['iPhone 16', 'iPhone 16 Pro', 'iPhone 16 Pro Max', 'iPhone 17 Pro', 'iPhone 17 Pro Max', 'iPhone 18 Pro', 'iPhone 18 Pro Max'] as const;
export function isAllowedModel(title: string) { return ALLOWED_MODELS.some(model => model === title); }
export function includesCharger(tags: string[]) { return tags.includes('usb-c-charger-included'); }
export function isConfigured(tags: string[]) { return !tags.includes('configuration-pending'); }
export function isPurchasable(variant: { availableForSale: boolean; price: { amount: string; currencyCode: string } }) {
  return variant.availableForSale && variant.price.currencyCode === 'EUR' && Number(variant.price.amount) > 0;
}
export function formatMoney(amount: string | number, currency = 'EUR') {
  return new Intl.NumberFormat('en-IE', { style: 'currency', currency }).format(Number(amount));
}