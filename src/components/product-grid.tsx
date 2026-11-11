import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/shopify';
import { formatMoney, isPurchasable } from '@/lib/catalog-rules';
export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) return <div className="empty-collection"><ShoppingBag size={30} strokeWidth={1} /><h3>No products found</h3><p>Our collection is being prepared.<br />Verified prices and availability will appear here.</p></div>;
  return <div className="product-grid">{products.map(product => { const variants = product.variants.edges.map(e => e.node); const prices = variants.filter(isPurchasable).map(v => Number(v.price.amount)); return <Link className="product-card" to="/product/$handle" params={{ handle: product.handle }} key={product.id}><div className="product-image">{product.images.edges[0] && <img src={product.images.edges[0].node.url} alt={product.images.edges[0].node.altText || product.title} loading="lazy" />}</div><span className="eyebrow">BRAND-NEW · ORIGINAL APPLE</span><div className="product-name"><h3>{product.title}</h3><ArrowUpRight size={20} /></div><p>{prices.length ? `From ${formatMoney(Math.min(...prices))}` : 'Currently unavailable'}</p></Link>; })}</div>;
}