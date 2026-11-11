import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { productsOptions } from '@/lib/shopify';
import { pageHead } from '@/lib/page-head';
import { ProductGrid } from '@/components/product-grid';
import { CatalogError, CatalogNotFound } from '@/components/store-shell';
import { Button } from '@/components/ui/button';
export const Route = createFileRoute('/shop')({
  validateSearch: (search: Record<string, unknown>): { series?: string | undefined } => ({ series: typeof search['series'] === 'string' ? search['series'] : undefined }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsOptions),
  head: () => pageHead('Shop iPhone', 'Browse original Apple iPhones with verified prices and availability.'),
  component: Shop, errorComponent: CatalogError, notFoundComponent: CatalogNotFound,
});
function Shop() {
  const { data } = useSuspenseQuery(productsOptions); const { series } = Route.useSearch(); const navigate = Route.useNavigate();
  const products = series ? data.filter(p => p.title.startsWith(`iPhone ${series}`)) : data;
  return <section className="collection"><div className="section-heading"><div><span className="eyebrow">ONLY IPHONE. SIMPLY EXCEPTIONAL.</span><h2>The iPhone collection.</h2><p>Brand-new, unopened and genuine Apple.</p></div><span className="text-sm text-muted-foreground">{products.length} products</span></div><div className="collection-tabs">{[{ name: 'All iPhones', value: undefined }, { name: 'iPhone 16 series', value: '16' }, { name: 'iPhone 17 Pro series', value: '17' }, { name: 'iPhone 18 Pro series', value: '18' }].map(filter => <Button key={filter.name} variant={series === filter.value ? 'filterActive' : 'filter'} onClick={() => navigate({ search: { series: filter.value } })}>{filter.name}</Button>)}</div><ProductGrid products={products} /></section>;
}
