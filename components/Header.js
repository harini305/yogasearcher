'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useCart } from './CartProvider';
import { formatPrice, products } from '@/lib/data';

const links = [['Shop', '/shop'], ['Retreats', '/retreats'], ['Our story', '/about'], ['Support', '/support']];

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [hidden, setHidden] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => { setMenu(false); setSearch(false); }, [pathname]);
  useEffect(() => { if (search) inputRef.current?.focus(); }, [search]);
  useEffect(() => {
    const footer = document.querySelector('footer');
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.intersectionRatio >= .45), { threshold: [0, .45] });
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu || search ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu, search]);

  const results = query.trim() ? products.filter(p => `${p.name} ${p.type} ${p.material}`.toLowerCase().includes(query.toLowerCase())) : products.slice(0, 4);
  return <>
    <header className={`site-header ${pathname === '/' ? 'over-hero' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <Link href="/" prefetch={false} className="brand" aria-label="Yoga Searcher home"><img src="/images/logo.png" alt="Yoga Searcher" /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([name, href]) => <Link key={href} href={href} prefetch={false} className={pathname.startsWith(href) ? 'active' : ''}>{name}</Link>)}</nav>
      <div className="header-actions">
        <button className="icon-button search-button" onClick={() => setSearch(true)} aria-label="Search products"><SearchIcon /></button>
        <CartButton />
        <Link href="/contact" prefetch={false} className="button button--small header-contact">Contact</Link>
        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Toggle menu"><span /><span /></button>
      </div>
    </header>
    <div className={`mobile-menu ${menu ? 'open' : ''}`} aria-hidden={!menu}>
      <nav>{links.map(([name, href]) => <Link key={href} href={href} prefetch={false} onClick={() => setMenu(false)}>{name}</Link>)}<Link href="/contact" prefetch={false} onClick={() => setMenu(false)}>Contact</Link></nav>
      <p>Natural materials. Made in Europe.</p>
    </div>
    {search && <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
      <button className="overlay-close" onClick={() => setSearch(false)} aria-label="Close search">Close</button>
      <div className="search-box"><label htmlFor="site-search">What are you looking for?</label><div className="search-input"><SearchIcon /><input ref={inputRef} id="site-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search leggings, bamboo…" /></div>
      <div className="search-results">{results.length ? results.map(p => <Link key={p.slug} href={`/shop/${p.slug}`} prefetch={false}><img src={`/images/${p.image}.webp`} alt="" /><span>{p.name}<small>{p.type}</small></span><strong>{formatPrice(p.price)}</strong></Link>) : <p>No pieces found. Try “bamboo” or “leggings”.</p>}</div></div>
    </div>}
  </>;
}

function CartButton() {
  const { count, setOpen } = useCart();
  return <button className="icon-button cart-button" onClick={() => setOpen(true)} aria-label={`Open bag with ${count} items`}><BagIcon /><span>{count}</span></button>;
}
export function SearchIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>; }
export function BagIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>; }
