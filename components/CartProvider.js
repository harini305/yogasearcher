'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem('ys-cart') || '[]')); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem('ys-cart', JSON.stringify(items)); }, [items, ready]);

  const value = useMemo(() => ({
    items, open, setOpen,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    add(product, size = 'M') {
      setItems(current => {
        const found = current.find(item => item.slug === product.slug && item.size === size);
        if (found) return current.map(item => item === found ? { ...item, quantity: item.quantity + 1 } : item);
        return [...current, { ...product, size, quantity: 1 }];
      });
      setOpen(true);
    },
    update(slug, size, quantity) {
      setItems(current => quantity < 1 ? current.filter(item => !(item.slug === slug && item.size === size)) : current.map(item => item.slug === slug && item.size === size ? { ...item, quantity } : item));
    }
  }), [items, open, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
