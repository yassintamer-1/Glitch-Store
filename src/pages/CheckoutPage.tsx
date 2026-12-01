import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { CONFIG } from '../lib/config';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../lib/utils';

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const { products, placeOrder } = useStore();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', notes: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const rows = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? { ...item, product } : null;
  }).filter(Boolean) as { productId: string; quantity: number; product: any }[];

  const total = rows.reduce((s, r) => s + r.product.price * r.quantity, 0);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = t('checkout.nameRequired');
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('checkout.emailInvalid');
    const phone = form.whatsapp.replace(/[^\d+]/g, '');
    if (phone.replace(/\D/g, '').length < 8) e.whatsapp = t('checkout.whatsappRequired');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!rows.length) return;
    if (!validate()) return;

    const orderItems = rows.map((r) => ({ productId: r.product.id, title: r.product.title, quantity: r.quantity, price: r.product.price }));
    const order = placeOrder({
      customer: { name: form.name.trim(), email: form.email.trim(), whatsapp: form.whatsapp.trim(), notes: form.notes.trim() },
      items: orderItems,
      total,
      notes: form.notes.trim(),
    });

    const lines = [
      `*GLITCH STORE - New Order*`,
      `Order Ref: ${order.id}`,
      '',
      '*Customer*',
      `Name: ${form.name.trim()}`,
      `WhatsApp: ${form.whatsapp.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      '',
      '*Items*',
      ...orderItems.map((i) => `- ${i.title} x${i.quantity} — ${formatPrice(i.price * i.quantity)}`),
      '',
      `*Total: ${formatPrice(total)}*`,
      form.notes.trim() ? `\nNotes: ${form.notes.trim()}` : null,
      '',
      'Please confirm availability, region compatibility, and delivery steps.',
    ].filter(Boolean).join('\n');

    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    clearCart();
    navigate('/order-confirmation', { state: { orderId: order.id } });
  };

  const inputCls = 'w-full bg-bg border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-primary transition-colors';

  if (rows.length === 0) {
    return (
      <div className="container-shell section-pad text-center">
        <h1 className="text-3xl font-black mb-4">{t('checkout.title')}</h1>
        <p className="text-muted mb-6">{t('checkout.empty')}</p>
        <Link to="/browse" className="inline-flex px-6 py-3 bg-primary text-white font-semibold rounded-lg">{t('nav.browse')}</Link>
      </div>
    );
  }

  return (
    <div className="section-pad">
      <div className="container-shell">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">{t('checkout.title')}</h1>
        <p className="text-muted mb-10">{t('checkout.subtitle')}</p>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <form onSubmit={submit} className="bg-white border border-border rounded-2xl p-6 sm:p-8 space-y-5" noValidate>
            <h2 className="text-xl font-bold">{t('checkout.customerInfo')}</h2>
            <div>
              <label className="block text-sm font-medium mb-2">{t('checkout.name')} *</label>
              <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
              {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t('checkout.email')}</label>
              <input className={inputCls} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
              {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t('checkout.whatsapp')} *</label>
              <input className={inputCls} value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} placeholder="+20 100 000 0000" autoComplete="tel" />
              {errors.whatsapp && <p className="text-red-600 text-xs mt-1">{errors.whatsapp}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t('checkout.notes')}</label>
              <textarea className={`${inputCls} min-h-28 resize-y`} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder={t('checkout.notesPlaceholder')} />
            </div>

            <div className="bg-bg border border-border rounded-xl p-4 text-sm text-muted">
              {t('checkout.demoNotice')}
            </div>

            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white font-semibold rounded-lg hover:bg-black transition-colors">
              <MessageCircle size={18} /> {t('checkout.placeOrder')}
            </button>
          </form>

          <div className="bg-white border border-border rounded-2xl p-6 h-fit">
            <h2 className="font-bold text-lg mb-5">{t('checkout.orderSummary')}</h2>
            <div className="space-y-4">
              {rows.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between gap-3 text-sm">
                  <div><div className="font-medium">{product.title}</div><div className="text-muted">Qty: {quantity}</div></div>
                  <div className="font-semibold whitespace-nowrap">{formatPrice(product.price * quantity)}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-border flex justify-between font-bold text-lg">
              <span>{t('cart.total')}</span><span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
