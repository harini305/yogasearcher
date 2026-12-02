'use client';
import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

function ShopContent() {
  const params = useSearchParams();
  const initial = params.get('category') || 'All';
  const [category, setCategory] = useState(initial);
  const [material, setMaterial] = useState('All');
  const [sort, setSort] = useState('featured');
  const filtered = useMemo(() => {
    const result = products.filter(p => (category === 'All' || p.type === category) && (material === 'All' || p.material === material));
    if (sort === 'low') return [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') return [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [category, material, sort]);
  return <div className="inner-page shop-page">
    <section className="page-intro"><div className="container"><h1>Yoga wear,<br/><span>naturally.</span></h1><p>Soft natural materials, thoughtful cuts and European making.</p></div></section>
    <section className="shop-section section"><div className="container"><div className="shop-toolbar"><div className="filter-chips" aria-label="Filter by category">{['All', 'Leggings', 'Bras', 'T-shirts', 'Pants'].map(item => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><div className="select-filters"><label>Material<select value={material} onChange={e => setMaterial(e.target.value)}><option>All</option><option>Bamboo</option><option>Lyocell</option><option>Organic cotton</option><option>Seamless jacquard</option></select></label><label>Sort<select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div></div><p className="result-count">{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}</p><div className="product-grid">{filtered.map(product => <ProductCard key={product.slug} product={product} />)}</div>{filtered.length === 0 && <div className="no-results"><h2>No pieces match those filters.</h2><button className="button" onClick={() => { setCategory('All'); setMaterial('All'); }}>Clear filters</button></div>}</div></section>
    <section className="shop-promise fit-footer"><div className="shop-promise__content"><h2>Made for your practice.<br/>Considered for the planet.</h2><p>Natural materials, thoughtful cuts and European making. Start with the piece that fits your practice.</p><nav className="shop-promise__links" aria-label="Shop by category"><Link href="/shop?category=Leggings" prefetch={false}>Leggings <span>Soft support for every flow</span><b>↗</b></Link><Link href="/shop?category=Bras" prefetch={false}>Bras <span>Comfort that moves with you</span><b>↗</b></Link><Link href="/shop?category=Pants" prefetch={false}>Pants <span>Fluid shapes, easy movement</span><b>↗</b></Link><Link href="/shop?category=T-shirts" prefetch={false}>T-shirts <span>Natural layers for every day</span><b>↗</b></Link></nav><Link href="/about" prefetch={false} className="text-link">How we make our clothes</Link></div><div className="shop-promise__media"><img src="/images/look.webp" alt="Yoga Searcher natural fabric activewear" loading="lazy" /><img src="/images/bras.webp" alt="Yoga Searcher bra collection" loading="lazy" /></div></section>
  </div>;
}

export default function ShopPage() {
  return <Suspense fallback={<div className="inner-page page-intro"><div className="container"><h1>Yoga wear, naturally.</h1></div></div>}><ShopContent /></Suspense>;
}
