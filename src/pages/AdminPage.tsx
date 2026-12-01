import { useMemo, useState } from 'react';
import { BarChart3, Box, Package, Percent, Settings, ShoppingBag, Users, LayoutDashboard, LogOut, Plus, Pencil, Trash2, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../lib/utils';
import type { Product } from '../types';

type Tab = 'overview' | 'products' | 'orders' | 'customers' | 'discounts' | 'inventory' | 'analytics' | 'settings';

const emptyProduct = (): Omit<Product, 'id'> => ({
  slug: '', title: '', genre: { en: '', ar: '' }, genreKey: 'action', description: { en: '', ar: '' },
  platform: 'Steam / PC', platformKey: 'steam', price: 0, originalPrice: undefined, discountPercent: undefined,
  productType: { en: 'Steam Key (Demo listing)', ar: 'مفتاح ستيم (عرض تجريبي)' },
  activationRegion: { en: 'Region restrictions may apply. Confirm your region before ordering.', ar: 'قد تُطبق قيود إقليمية. تأكد من منطقتك قبل الطلب.' },
  systemRequirements: { minimum: { en: '', ar: '' }, recommended: { en: '', ar: '' } },
  purchaseInstructions: { en: 'After placing your order via WhatsApp, our team will confirm availability, region compatibility, and delivery steps before completing the order.', ar: 'بعد تقديم طلبك عبر واتساب، سيؤكد فريقنا التوفر وتوافق المنطقة وخطوات التسليم قبل إتمام الطلب.' },
  cover: '', artwork: '', featured: false, bestSeller: false, isNew: false, popularity: 50, createdAt: new Date().toISOString().slice(0, 10), stock: 10, demo: true,
});

export default function AdminPage() {
  const { t } = useLanguage();
  const { isAdmin, loginAdmin, logoutAdmin, products, orders, discounts, addProduct, updateProduct, deleteProduct, updateOrderStatus, addDiscount, updateDiscount, deleteDiscount } = useStore();
  const { showToast } = useToast();
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [tab, setTab] = useState<Tab>('overview');
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Omit<Product, 'id'>>(emptyProduct());

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'overview', label: t('admin.overview'), icon: LayoutDashboard },
    { id: 'products', label: t('admin.products'), icon: Package },
    { id: 'orders', label: t('admin.orders'), icon: ShoppingBag },
    { id: 'customers', label: t('admin.customers'), icon: Users },
    { id: 'discounts', label: t('admin.discounts'), icon: Percent },
    { id: 'inventory', label: t('admin.inventory'), icon: Box },
    { id: 'analytics', label: t('admin.analytics'), icon: BarChart3 },
    { id: 'settings', label: t('admin.settings'), icon: Settings },
  ];

  const stats = useMemo(() => {
    const revenue = orders.reduce((s, o) => s + o.total, 0);
    const lowStock = products.filter((p) => p.stock <= 10).length;
    return { products: products.length, orders: orders.length, revenue, lowStock };
  }, [products, orders]);

  const customers = useMemo(() => {
    const map = new Map<string, { name: string; whatsapp: string; email: string; orders: number; total: number }>();
    orders.forEach((o) => {
      const key = o.customer.whatsapp || o.customer.email || o.customer.name;
      const prev = map.get(key) || { name: o.customer.name, whatsapp: o.customer.whatsapp, email: o.customer.email, orders: 0, total: 0 };
      prev.orders += 1; prev.total += o.total; map.set(key, prev);
    });
    return Array.from(map.values());
  }, [orders]);

  const filteredOrders = orders.filter((o) => {
    const s = q.toLowerCase();
    return !s || o.id.toLowerCase().includes(s) || o.customer.name.toLowerCase().includes(s) || o.customer.whatsapp.includes(s);
  });

  if (!isAdmin) {
    return (
      <div className="section-pad">
        <div className="container-shell max-w-md">
          <div className="bg-white border border-border rounded-2xl p-8">
            <h1 className="text-3xl font-black mb-2">{t('admin.login')}</h1>
            <p className="text-sm text-muted mb-6">{t('admin.demoNote')}</p>
            <form onSubmit={(e) => { e.preventDefault(); if (!loginAdmin(pw)) setErr(t('admin.wrongPassword')); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">{t('admin.password')}</label>
                <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-primary" />
                {err && <p className="text-red-600 text-xs mt-1">{err}</p>}
              </div>
              <button className="w-full px-6 py-3 bg-primary text-white font-semibold rounded-lg">{t('admin.loginBtn')}</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const openCreate = () => { setForm(emptyProduct()); setEditing(null); setCreating(true); };
  const openEdit = (p: Product) => { setForm({ ...p }); setEditing(p); setCreating(true); };
  const saveProduct = () => {
    if (!form.title.trim() || !form.slug.trim()) { showToast('Title and slug are required', 'error'); return; }
    const data = { ...form, price: Number(form.price) || 0, originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined, discountPercent: form.discountPercent ? Number(form.discountPercent) : undefined, stock: Number(form.stock) || 0, popularity: Number(form.popularity) || 0 };
    if (editing) { updateProduct(editing.id, data); showToast('Product updated', 'success'); }
    else { addProduct(data); showToast('Product added', 'success'); }
    setCreating(false); setEditing(null);
  };

  const onImage = (field: 'cover' | 'artwork', file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, [field]: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const inputCls = 'w-full bg-bg border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary';

  return (
    <div className="section-pad">
      <div className="container-shell">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-black tracking-tight">{t('admin.title')}</h1>
            <p className="text-muted mt-1">{t('admin.subtitle')}</p>
          </div>
          <button onClick={logoutAdmin} className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:border-primary"><LogOut size={16} /> {t('admin.logout')}</button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 no-scrollbar">
          {tabs.map((tb) => (
            <button key={tb.id} onClick={() => setTab(tb.id)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap border transition-colors ${tab === tb.id ? 'bg-primary text-white border-primary' : 'bg-white border-border text-muted hover:text-primary'}`}>
              <tb.icon size={16} /> {tb.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[{ label: t('admin.totalProducts'), value: stats.products }, { label: t('admin.totalOrders'), value: stats.orders }, { label: t('admin.revenue'), value: formatPrice(stats.revenue) }, { label: t('admin.lowStock'), value: stats.lowStock }].map((s) => (
              <div key={s.label} className="bg-white border border-border rounded-2xl p-6"><div className="text-sm text-muted mb-2">{s.label}</div><div className="text-3xl font-black">{s.value}</div></div>
            ))}
            <div className="sm:col-span-2 lg:col-span-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 text-sm">{t('admin.demoNote')}</div>
          </div>
        )}

        {tab === 'products' && (
          <div className="bg-white border border-border rounded-2xl p-6">
            <div className="flex justify-between gap-3 mb-5 flex-wrap">
              <h2 className="text-xl font-bold">{t('admin.products')}</h2>
              <button onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold"><Plus size={16} /> {t('admin.addProduct')}</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-start text-muted border-b border-border"><th className="py-3 pe-4 font-medium">Title</th><th className="py-3 pe-4 font-medium">Price</th><th className="py-3 pe-4 font-medium">Stock</th><th className="py-3 pe-4 font-medium">{t('admin.actions')}</th></tr></thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0">
                      <td className="py-3 pe-4 font-medium">{p.title}</td>
                      <td className="py-3 pe-4">{formatPrice(p.price)}</td>
                      <td className="py-3 pe-4">{p.stock}</td>
                      <td className="py-3 pe-4"><div className="flex gap-2"><button onClick={() => openEdit(p)} className="p-2 border border-border rounded-lg hover:border-primary"><Pencil size={14} /></button><button onClick={() => { deleteProduct(p.id); showToast('Deleted', 'success'); }} className="p-2 border border-border rounded-lg hover:border-red-400 hover:text-red-600"><Trash2 size={14} /></button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="bg-white border border-border rounded-2xl p-6">
            <div className="flex justify-between gap-3 mb-5 flex-wrap">
              <h2 className="text-xl font-bold">{t('admin.orders')}</h2>
              <div className="relative"><Search size={16} className="absolute start-3 top-1/2 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('admin.search')} className={`${inputCls} ps-9 w-64`} /></div>
            </div>
            {filteredOrders.length === 0 ? <p className="text-muted text-sm">{t('admin.noOrders')}</p> : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-muted border-b border-border"><th className="py-3 pe-4 font-medium text-start">ID</th><th className="py-3 pe-4 font-medium text-start">{t('admin.customer')}</th><th className="py-3 pe-4 font-medium text-start">{t('admin.total')}</th><th className="py-3 pe-4 font-medium text-start">{t('admin.status')}</th></tr></thead>
                  <tbody>
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="border-b border-border last:border-0">
                        <td className="py-3 pe-4 font-mono text-xs">{o.id}</td>
                        <td className="py-3 pe-4"><div>{o.customer.name}</div><div className="text-muted text-xs">{o.customer.whatsapp}</div></td>
                        <td className="py-3 pe-4 font-semibold">{formatPrice(o.total)}</td>
                        <td className="py-3 pe-4">
                          <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as any)} className="bg-bg border border-border rounded-lg px-2 py-1.5 text-sm">
                            <option value="pending">pending</option><option value="processing">processing</option><option value="completed">completed</option><option value="cancelled">cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'customers' && (
          <div className="bg-white border border-border rounded-2xl p-6 overflow-x-auto">
            <h2 className="text-xl font-bold mb-5">{t('admin.customers')}</h2>
            {customers.length === 0 ? <p className="text-muted text-sm">No customers yet.</p> : (
              <table className="w-full text-sm"><thead><tr className="text-muted border-b border-border"><th className="py-3 pe-4 text-start font-medium">Name</th><th className="py-3 pe-4 text-start font-medium">WhatsApp</th><th className="py-3 pe-4 text-start font-medium">Orders</th><th className="py-3 pe-4 text-start font-medium">Total</th></tr></thead>
                <tbody>{customers.map((c, i) => <tr key={i} className="border-b border-border last:border-0"><td className="py-3 pe-4">{c.name}</td><td className="py-3 pe-4">{c.whatsapp}</td><td className="py-3 pe-4">{c.orders}</td><td className="py-3 pe-4 font-semibold">{formatPrice(c.total)}</td></tr>)}</tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'discounts' && (
          <div className="bg-white border border-border rounded-2xl p-6">
            <div className="flex justify-between gap-3 mb-5 flex-wrap">
              <h2 className="text-xl font-bold">{t('admin.discounts')}</h2>
              <button onClick={() => addDiscount({ code: `NEW${Math.floor(Math.random()*100)}`, percent: 10, active: true })} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold"><Plus size={16} /> Add Discount</button>
            </div>
            <div className="space-y-3">
              {discounts.map((d) => (
                <div key={d.id} className="flex flex-wrap items-center gap-3 border border-border rounded-lg p-4">
                  <input value={d.code} onChange={(e) => updateDiscount(d.id, { code: e.target.value.toUpperCase() })} className={`${inputCls} w-32`} />
                  <input type="number" value={d.percent} onChange={(e) => updateDiscount(d.id, { percent: Number(e.target.value) })} className={`${inputCls} w-24`} />
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={d.active} onChange={(e) => updateDiscount(d.id, { active: e.target.checked })} /> Active</label>
                  <button onClick={() => deleteDiscount(d.id)} className="ms-auto p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'inventory' && (
          <div className="bg-white border border-border rounded-2xl p-6 overflow-x-auto">
            <h2 className="text-xl font-bold mb-5">{t('admin.inventory')}</h2>
            <table className="w-full text-sm"><thead><tr className="text-muted border-b border-border"><th className="py-3 pe-4 text-start font-medium">Product</th><th className="py-3 pe-4 text-start font-medium">Stock</th><th className="py-3 pe-4 text-start font-medium">Status</th></tr></thead>
              <tbody>{products.map((p) => <tr key={p.id} className="border-b border-border last:border-0"><td className="py-3 pe-4 font-medium">{p.title}</td><td className="py-3 pe-4"><input type="number" value={p.stock} onChange={(e) => updateProduct(p.id, { stock: Number(e.target.value) })} className={`${inputCls} w-24`} /></td><td className="py-3 pe-4"><span className={`text-xs font-semibold px-2 py-1 rounded-full ${p.stock <= 5 ? 'bg-red-100 text-red-700' : p.stock <= 10 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>{p.stock <= 5 ? 'Low' : p.stock <= 10 ? 'Medium' : 'In stock'}</span></td></tr>)}</tbody>
            </table>
          </div>
        )}

        {tab === 'analytics' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="bg-white border border-border rounded-2xl p-6"><div className="text-sm text-muted mb-2">Demo Revenue</div><div className="text-3xl font-black">{formatPrice(stats.revenue)}</div></div>
            <div className="bg-white border border-border rounded-2xl p-6"><div className="text-sm text-muted mb-2">Orders</div><div className="text-3xl font-black">{stats.orders}</div></div>
            <div className="bg-white border border-border rounded-2xl p-6 sm:col-span-2">
              <h3 className="font-bold mb-4">Top Products (by popularity)</h3>
              <div className="space-y-3">{[...products].sort((a,b)=>b.popularity-a.popularity).slice(0,5).map((p) => (
                <div key={p.id}><div className="flex justify-between text-sm mb-1"><span>{p.title}</span><span className="text-muted">{p.popularity}</span></div><div className="h-2 bg-bg rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${p.popularity}%` }} /></div></div>
              ))}</div>
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="bg-white border border-border rounded-2xl p-6 space-y-4 text-sm">
            <h2 className="text-xl font-bold">{t('admin.settings')}</h2>
            <p className="text-muted">{t('admin.demoNote')}</p>
            <div className="bg-bg border border-border rounded-lg p-4"><div className="font-semibold mb-1">WhatsApp Number</div><div className="text-muted">Configured in <code className="bg-white px-1.5 py-0.5 rounded border border-border">src/lib/config.ts</code> as <code className="bg-white px-1.5 py-0.5 rounded border border-border">CONFIG.whatsappNumber</code>.</div></div>
            <div className="bg-bg border border-border rounded-lg p-4"><div className="font-semibold mb-1">Supabase</div><div className="text-muted">Add <code className="bg-white px-1.5 py-0.5 rounded border border-border">VITE_SUPABASE_URL</code> and <code className="bg-white px-1.5 py-0.5 rounded border border-border">VITE_SUPABASE_ANON_KEY</code> to enable backend integration. This demo uses localStorage.</div></div>
          </div>
        )}
      </div>

      {creating && (
        <div className="fixed inset-0 z-[70] bg-black/40 p-4 overflow-y-auto">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-border p-6 sm:p-8 my-8">
            <h3 className="text-xl font-bold mb-5">{editing ? 'Edit Product' : 'Add Product'}</h3>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <label className="block"><span className="block mb-1 font-medium">Title</span><input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
              <label className="block"><span className="block mb-1 font-medium">Slug</span><input className={inputCls} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></label>
              <label className="block"><span className="block mb-1 font-medium">Price</span><input type="number" step="0.01" className={inputCls} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} /></label>
              <label className="block"><span className="block mb-1 font-medium">Original Price</span><input type="number" step="0.01" className={inputCls} value={form.originalPrice ?? ''} onChange={(e) => setForm({ ...form, originalPrice: e.target.value ? Number(e.target.value) : undefined })} /></label>
              <label className="block"><span className="block mb-1 font-medium">Discount %</span><input type="number" className={inputCls} value={form.discountPercent ?? ''} onChange={(e) => setForm({ ...form, discountPercent: e.target.value ? Number(e.target.value) : undefined })} /></label>
              <label className="block"><span className="block mb-1 font-medium">Stock</span><input type="number" className={inputCls} value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} /></label>
              <label className="block"><span className="block mb-1 font-medium">Genre Key</span><select className={inputCls} value={form.genreKey} onChange={(e) => setForm({ ...form, genreKey: e.target.value })}><option value="action">action</option><option value="rpg">rpg</option><option value="multiplayer">multiplayer</option><option value="fps">fps</option><option value="racing">racing</option><option value="strategy">strategy</option></select></label>
              <label className="block"><span className="block mb-1 font-medium">Platform</span><input className={inputCls} value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} /></label>
              <label className="block sm:col-span-2"><span className="block mb-1 font-medium">Cover Image URL</span><input className={inputCls} value={form.cover} onChange={(e) => setForm({ ...form, cover: e.target.value })} /></label>
              <label className="block sm:col-span-2"><span className="block mb-1 font-medium">Upload Cover Image</span><input type="file" accept="image/*" onChange={(e) => onImage('cover', e.target.files?.[0])} className="block w-full text-sm" /></label>
              <label className="block sm:col-span-2"><span className="block mb-1 font-medium">Description (EN)</span><textarea className={`${inputCls} min-h-24`} value={form.description.en} onChange={(e) => setForm({ ...form, description: { ...form.description, en: e.target.value } })} /></label>
              <label className="block sm:col-span-2"><span className="block mb-1 font-medium">Description (AR)</span><textarea className={`${inputCls} min-h-24`} dir="rtl" value={form.description.ar} onChange={(e) => setForm({ ...form, description: { ...form.description, ar: e.target.value } })} /></label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={!!form.bestSeller} onChange={(e) => setForm({ ...form, bestSeller: e.target.checked })} /> Best Seller</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={!!form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => { setCreating(false); setEditing(null); }} className="px-4 py-2 border border-border rounded-lg font-semibold">{t('admin.cancel')}</button>
              <button onClick={saveProduct} className="px-4 py-2 bg-primary text-white rounded-lg font-semibold">{t('admin.save')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
