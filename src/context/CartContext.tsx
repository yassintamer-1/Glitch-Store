import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { STORAGE_KEYS } from '../lib/config';
import type { CartItem } from '../types';

interface CartContextValue {
  items: CartItem[];
  addItem: (productId: string, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  count: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.filter((i) => i && typeof i.productId === 'string' && typeof i.quantity === 'number');
  } catch { /* ignore */ }
  return [];
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    addItem: (productId, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) return prev.map((i) => i.productId === productId ? { ...i, quantity: i.quantity + qty } : i);
        return [...prev, { productId, quantity: qty }];
      });
    },
    removeItem: (productId) => setItems((prev) => prev.filter((i) => i.productId !== productId)),
    updateQty: (productId, qty) => {
      setItems((prev) => {
        if (qty <= 0) return prev.filter((i) => i.productId !== productId);
        return prev.map((i) => i.productId === productId ? { ...i, quantity: qty } : i);
      });
    },
    clearCart: () => setItems([]),
    count: items.reduce((s, i) => s + i.quantity, 0),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
