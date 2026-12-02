'use client';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { formatPrice } from '@/lib/data';

export default function CartDrawer() {
  const { items, open, setOpen, total, update } = useCart();
  if (!open) return null;
  return <div className="drawer-layer" role="dialog" aria-modal="true" aria-label="Shopping bag">
    <button className="drawer-backdrop" onClick={() => setOpen(false)} aria-label="Close bag" />
    <aside className="cart-drawer">
      <div className="drawer-head"><h2>Your bag</h2><button onClick={() => setOpen(false)}>Close</button></div>
      {items.length === 0 ? <div className="empty-cart"><p>Your bag is ready for something soft.</p><Link href="/shop" prefetch={false} className="button" onClick={() => setOpen(false)}>Explore the collection</Link></div> : <>
        <div className="cart-items">{items.map(item => <div className="cart-item" key={`${item.slug}-${item.size}`}><img src={`/images/${item.image}.webp`} alt="" /><div><Link href={`/shop/${item.slug}`} prefetch={false} onClick={() => setOpen(false)}>{item.name}</Link><p>Size {item.size} · {item.color}</p><div className="quantity"><button onClick={() => update(item.slug, item.size, item.quantity - 1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => update(item.slug, item.size, item.quantity + 1)} aria-label="Increase quantity">+</button></div></div><strong>{formatPrice(item.price * item.quantity)}</strong></div>)}</div>
        <div className="cart-total"><div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><p>Taxes included. Delivery calculated at checkout.</p><Link href="/cart" prefetch={false} className="button button--full" onClick={() => setOpen(false)}>Review bag</Link></div>
      </>}
    </aside>
  </div>;
}
