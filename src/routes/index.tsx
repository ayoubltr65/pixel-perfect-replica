import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { productsOptions } from '@/lib/shopify';
import { pageHead } from '@/lib/page-head';
import { ProductGrid } from '@/components/product-grid';
import { TrustBand, CatalogError, CatalogNotFound } from '@/components/store-shell';
import hero from '@/assets/iphone-hero.asset.json';
import lineup from '@/assets/iphone-lineup.asset.json';
export const Route = createFileRoute('/')({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsOptions),
  head: () => pageHead('Discover Your Next iPhone', 'Explore a considered collection of brand-new, unopened and original Apple iPhones.'),
  component: Index, errorComponent: CatalogError, notFoundComponent: CatalogNotFound,
});
function Index() {
  const { data: products } = useSuspenseQuery(productsOptions);
  return <><section className="hero-stage"><img className="hero-photo" src={hero.url} alt="Original Apple iPhone 16 Pro and iPhone 16 Pro Max in desert titanium" fetchPriority="high" /><div className="hero-copy"><span className="eyebrow">EXCEPTIONAL BY DESIGN. ORIGINAL BY NATURE.</span><h1>Discover Your<br />Next iPhone.</h1><p>A considered collection of the extraordinary.<br />Brand-new. Unopened. Unmistakably Apple.</p><div className="hero-cta"><Button variant="hero" size="lg" asChild><Link to="/shop">Shop Now <ArrowUpRight /></Link></Button><Button variant="stageLink" asChild><Link to="/about">The original difference <ArrowRight /></Link></Button></div></div><span className="hero-index">01 / THE COLLECTION</span><span className="hero-note">iPhone 16 Pro & iPhone 16 Pro Max</span></section><TrustBand /><section className="collection"><div className="section-heading"><div><span className="eyebrow">FIND YOUR EVERYDAY EXTRAORDINARY</span><h2>The iPhone collection.</h2><p>Only original. Only brand-new. Only iPhone.</p></div><Button variant="link" asChild><Link to="/shop">Explore the collection <ArrowUpRight /></Link></Button></div><ProductGrid products={products.slice(0, 3)} /></section><section className="editorial"><span className="eyebrow">THE ORIGINAL DIFFERENCE</span><h2>Nothing less than original.</h2><p>Beautifully designed. Carefully considered. Genuine Apple.</p><img src={lineup.url} alt="Apple iPhone 16 Pro in black, natural, white and desert titanium" loading="lazy" /></section><section className="help-section"><div><h2>Your next iPhone, with confidence.</h2><p>A little clarity makes all the difference.</p></div><Button variant="outline" asChild><Link to="/faq">Your questions, answered <ArrowUpRight /></Link></Button></section></>;
}
