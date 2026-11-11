import { queryOptions } from '@tanstack/react-query';
import { isAllowedModel } from './catalog-rules';

export type Money = { amount: string; currencyCode: string };
export type Variant = { id: string; title: string; availableForSale: boolean; price: Money; selectedOptions: { name: string; value: string }[] };
export type Product = { id: string; title: string; handle: string; description: string; tags: string[]; images: { edges: { node: { url: string; altText: string | null } }[] }; variants: { edges: { node: Variant }[] }; options: { name: string; values: string[] }[] };
export type Cart = { id: string; checkoutUrl: string; totalQuantity: number; cost: { subtotalAmount: Money; totalAmount: Money; totalTaxAmount: Money | null }; lines: { edges: { node: { id: string; quantity: number; merchandise: Variant & { product: { title: string; handle: string; featuredImage: { url: string } | null } } } }[] } };
export async function storefrontApiRequest<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const response = await fetch('https://pixel-perfect-replica-ckdv5-7y5na0mg.myshopify.com/api/2026-10/graphql.json', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': '8d8c16806be4e85b9ce4c1d53f85e1f2' }, body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) throw new Error('The store is temporarily unavailable. Please try again.');
  const result = await response.json() as { data: T; errors?: { message: string }[] };
  if (result.errors?.length) throw new Error(result.errors.map(e => e.message).join(', '));
  return result.data;
}
export const productsOptions = queryOptions({ queryKey: ['shopify-products'], staleTime: 30_000, queryFn: async () => {
  const data = await storefrontApiRequest<{ products: { edges: { node: Product }[] } }>(`query { products(first: 100) { edges { node { id title handle description tags images(first: 6) { edges { node { url altText } } } options { name values } variants(first: 100) { edges { node { id title availableForSale price { amount currencyCode } selectedOptions { name value } } } } } } } }`);
  return data.products.edges.map(e => e.node).filter(p => isAllowedModel(p.title));
}});
const CART_FIELDS = `id checkoutUrl totalQuantity cost { subtotalAmount { amount currencyCode } totalAmount { amount currencyCode } totalTaxAmount { amount currencyCode } } lines(first: 100) { edges { node { id quantity merchandise { ... on ProductVariant { id title availableForSale price { amount currencyCode } selectedOptions { name value } product { title handle featuredImage { url } } } } } } }`;
export async function readCart(id: string) {
  return (await storefrontApiRequest<{ cart: Cart | null }>(`query($id: ID!) { cart(id: $id) { ${CART_FIELDS} } }`, { id })).cart;
}
export async function mutateCart(operation: 'cartCreate' | 'cartLinesAdd' | 'cartLinesUpdate' | 'cartLinesRemove', variables: Record<string, unknown>) {
  const declarations = operation === 'cartCreate' ? '$input: CartInput!' : operation === 'cartLinesRemove' ? '$cartId: ID!, $lineIds: [ID!]!' : `$cartId: ID!, $lines: [${operation === 'cartLinesUpdate' ? 'CartLineUpdateInput' : 'CartLineInput'}!]!`;
  const args = operation === 'cartCreate' ? 'input: $input' : operation === 'cartLinesRemove' ? 'cartId: $cartId, lineIds: $lineIds' : 'cartId: $cartId, lines: $lines';
  const data = await storefrontApiRequest<Record<string, { cart: Cart | null; userErrors: { message: string }[] }>>(`mutation(${declarations}) { ${operation}(${args}) { cart { ${CART_FIELDS} } userErrors { message } } }`, variables);
  const result = data[operation];
  if (!result) throw new Error('Unable to update your cart. Please try again.');
  if (result.userErrors.length) throw new Error(result.userErrors.map(e => e.message).join(', '));
  if (!result.cart) throw new Error('Cart not found');
  return result.cart;
}
export function checkoutUrl(cart: Cart) { const url = new URL(cart.checkoutUrl); url.searchParams.set('channel', 'online_store'); return url.toString(); }