import { describe, expect, it } from 'vitest';
import { ALLOWED_MODELS, isAllowedModel, isPurchasable, includesCharger, isConfigured } from '@/lib/catalog-rules';
describe('Store rules', () => {
  it('only advertises the USB-C charger when explicitly included in the catalog', () => {
    expect(includesCharger(['usb-c-charger-included'])).toBe(true);
    expect(includesCharger([])).toBe(false);
  });
  it('keeps products pending owner price and stock confirmation unconfigured', () => {
    expect(isConfigured(['configuration-pending'])).toBe(false);
    expect(isConfigured([])).toBe(true);
  });
  it('permits exactly the seven requested models', () => {
    expect([...ALLOWED_MODELS]).toEqual(['iPhone 16', 'iPhone 16 Pro', 'iPhone 16 Pro Max', 'iPhone 17 Pro', 'iPhone 17 Pro Max', 'iPhone 18 Pro', 'iPhone 18 Pro Max']);
    expect(isAllowedModel('iPhone 17')).toBe(false);
    expect(isAllowedModel('iPhone 16 Plus')).toBe(false);
    expect(isAllowedModel('iPhone 18 Pro')).toBe(true);
  });
  it('does not allow unknown or zero prices to be purchased', () => {
    expect(isPurchasable({ availableForSale: true, price: { amount: '0', currencyCode: 'EUR' } })).toBe(false);
    expect(isPurchasable({ availableForSale: true, price: { amount: 'NaN', currencyCode: 'EUR' } })).toBe(false);
  });
  it('requires real availability for purchases', () => {
    expect(isPurchasable({ availableForSale: false, price: { amount: '900', currencyCode: 'EUR' } })).toBe(false);
  });
  it('only allows EUR purchases', () => {
    expect(isPurchasable({ availableForSale: true, price: { amount: '900', currencyCode: 'USD' } })).toBe(false);
    expect(isPurchasable({ availableForSale: true, price: { amount: '900', currencyCode: 'EUR' } })).toBe(true);
  });
});