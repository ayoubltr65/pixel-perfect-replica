import { createFileRoute, notFound } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { ArrowUpRight, ShoppingBag, Minus, Plus } from 'lucide-react';
import { productsOptions, mutateCart, checkoutUrl } from '@/lib/shopify';
import { pageHead } from '@/lib/page-head';
import { isPurchasable, formatMoney, includesCharger, isConfigured } from '@/lib/catalog-rules';
import { useCart } from '@/stores/cart';
import { Button } from '@/components/ui/button';
import { DeliveryNote } from '@/components/delivery-note';
import { CatalogError, CatalogNotFound } from '@/components/store-shell';
export const Route = createFileRoute('/product/$handle')({
  loader: async ({ context, params }) => { const products = await context.queryClient.ensureQueryData(productsOptions); const product = products.find(p => p.handle === params.handle); if (!product) throw notFound(); return { title: product.title }; },
  head: ({ loaderData }) => pageHead(loaderData?.title || 'iPhone unavailable', `Discover ${loaderData?.title || 'our iPhone collection'}. Brand-new and original Apple.`),
  component: ProductPage, errorComponent: CatalogError, notFoundComponent: CatalogNotFound,
});
function ProductPage() {
  const { data } = useSuspenseQuery(productsOptions); const { handle } = Route.useParams(); const product = data.find(p => p.handle === handle);
  const [selection, setSelection] = useState<Record<string,string>>({}); const [quantity, setQuantity] = useState(1); const [directBusy, setDirectBusy] = useState(false); const [notice, setNotice] = useState('');
  const { add, busy, error } = useCart();
  if (!product) return <CatalogNotFound />;
  const options = product.options.filter(o => o.name !== 'Title');
  const variant = product.variants.edges.map(e => e.node).find(v => options.every(o => selection[o.name] && v.selectedOptions.some(s => s.name === o.name && s.value === selection[o.name])));
  const configured = isConfigured(product.tags);
  const ready = configured && variant && isPurchasable(variant);
  const buyNow = async () => { if (!variant || !ready) return; setDirectBusy(true); setNotice(''); try { const cart = await mutateCart('cartCreate', { input: { lines: [{ merchandiseId: variant.id, quantity }] } }); window.open(checkoutUrl(cart), '_blank', 'noopener,noreferrer'); } catch(e) { setNotice(e instanceof Error ? e.message : 'Unable to start checkout.'); } finally { setDirectBusy(false); } };
  return <section className="product-detail"><div className="detail-image">{product.images.edges[0] && <img src={product.images.edges[0].node.url} alt={product.title} />}</div><div className="detail-copy"><span className="eyebrow">BRAND-NEW · UNOPENED · ORIGINAL APPLE</span><h1>{product.title}</h1>{includesCharger(product.tags) && <div className="charger-note">USB-C-lader inbegrepen</div>}<p>{product.description}</p>{!configured && <p>Officiële Apple-kleuren ter referentie. Beschikbare opslagcapaciteiten, verkoopprijs en voorraad zijn nog niet bevestigd.</p>}{options.map(option => <label key={option.name}>{option.name}<select value={selection[option.name] || ''} onChange={e => setSelection(s => ({ ...s, [option.name]: e.target.value }))}><option value="">Select {option.name.toLowerCase()}</option>{option.values.map(value => <option key={value}>{value}</option>)}</select></label>)}<p className="detail-price">{!configured ? 'Prijs nog te bevestigen' : variant && Number(variant.price.amount) > 0 && variant.price.currencyCode === 'EUR' ? formatMoney(variant.price.amount) : 'Select your configuration'}</p><p>{!configured ? 'Nog niet te bestellen' : variant ? ready ? 'Available to order' : 'Currently unavailable' : 'Choose your preferred options to see availability.'}</p><div className="quantity"><Button variant="outline" size="icon" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity(q => q - 1)}><Minus /></Button><span>{quantity}</span><Button variant="outline" size="icon" aria-label="Increase quantity" onClick={() => setQuantity(q => q + 1)}><Plus /></Button></div><div className="purchase-actions mt-6"><Button disabled={!ready || busy || directBusy} onClick={async () => { if (variant && await add(variant, quantity)) setNotice('Added to your shopping bag.'); }}>Add to Cart <ShoppingBag /></Button><Button variant="outline" disabled={!ready || busy || directBusy} onClick={buyNow}>Buy Now <ArrowUpRight /></Button></div>{(notice || error) && <p role="status">{notice || error}</p>}<DeliveryNote /><p>Shipping and applicable taxes are confirmed at checkout.</p><details><summary>Condition & product information</summary><p>Brand-new, unopened, original Apple product. Specifications, available configurations and pricing are supplied by the store owner.</p></details></div></section>;
}
