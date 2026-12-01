import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { initialProducts } from '../data/products';
import { STORAGE_KEYS } from '../lib/config';
import { uid } from '../lib/utils';
import type { Discount, Order, Product } from '../types';

interface StoreContextValue {
  products: Product[];
  orders: Order[];
  discounts: Discount[];
  isAdmin: boolean;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  addProduct: (p: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  placeOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  addDiscount: (d: Omit<Discount, 'id'>) => void;
  updateDiscount: (id: string, patch: Partial<Discount>) => void;
  deleteDiscount: (id: string) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function load<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); if (raw) return JSON.parse(raw) as T; } catch { /* ignore */ }
  return fallback;
}

const DEMO_ADMIN_PASSWORD = 'admin123'; // demo-only; replace with real auth when backend is configured

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => load(STORAGE_KEYS.products, initialProducts));
  const [orders, setOrders] = useState<Order[]>(() => load(STORAGE_KEYS.orders, []));
  const [discounts, setDiscounts] = useState<Discount[]>(() => load('glitch_discounts', [
    { id: 'd1', code: 'GLITCH10', percent: 10, active: true },
  ]));
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem(STORAGE_KEYS.admin) === '1');

  useEffect(() => { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('glitch_discounts', JSON.stringify(discounts)); }, [discounts]);

  const value = useMemo<StoreContextValue>(() => ({
    products, orders, discounts, isAdmin,
    loginAdmin: (password) => {
      if (password === DEMO_ADMIN_PASSWORD) { setIsAdmin(true); sessionStorage.setItem(STORAGE_KEYS.admin, '1'); return true; }
      return false;
    },
    logoutAdmin: () => { setIsAdmin(false); sessionStorage.removeItem(STORAGE_KEYS.admin); },
    addProduct: (p) => setProducts((prev) => [{ ...p, id: uid('p') }, ...prev]),
    updateProduct: (id, patch) => setProducts((prev) => prev.map((p) => p.id === id ? { ...p, ...patch } : p)),
    deleteProduct: (id) => setProducts((prev) => prev.filter((p) => p.id !== id)),
    placeOrder: (order) => {
      const newOrder: Order = { ...order, id: uid('ord'), createdAt: new Date().toISOString(), status: 'pending' };
      setOrders((prev) => [newOrder, ...prev]);
      return newOrder;
    },
    updateOrderStatus: (id, status) => setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o)),
    addDiscount: (d) => setDiscounts((prev) => [{ ...d, id: uid('d') }, ...prev]),
    updateDiscount: (id, patch) => setDiscounts((prev) => prev.map((d) => d.id === id ? { ...d, ...patch } : d)),
    deleteDiscount: (id) => setDiscounts((prev) => prev.filter((d) => d.id !== id)),
    resetDemoData: () => { setProducts(initialProducts); setOrders([]); },
  }), [products, orders, discounts, isAdmin]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
