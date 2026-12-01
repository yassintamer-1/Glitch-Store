import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../lib/utils';

export default function CartPage() {
  const { items, removeItem, updateQty } = useCart();
  const { products } = useStore();
  const { t } = useLanguage();

  const rows = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? { ...item, product } : null;
  }).filter(Boolean) as { productId: string; quantity: number; product: NonNullable<ReturnType<typeof products.find>> }[];

  const subtotal = rows.reduce((s, r) => s + r.product.price * r.quantity, 0);

  return (
    <div className="section-pad">
      <div className="container-shell">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-10">{t('cart.title')}</h1>

        {rows.length === 0 ? (
          <div className="bg-white border border-border rounded-2xl p-12 text-center">
            <div className="w-16 h-16 bg-bg rounded-full grid place-items-center mx-auto mb-4 text-muted"><ShoppingBag size={28} /></div>
            <h2 className="text-2xl font-bold mb-2">{t('cart.empty')}</h2>
            <p className="text-muted mb-6">{t('cart.emptyDesc')}</p>
            <Link to="/browse" className="inline-flex px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-black transition-colors">{t('cart.continue')}</Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {rows.map(({ product, quantity }) => (
                <div key={product.id} className="bg-white border border-border rounded-2xl p-4 sm:p-5 flex gap-4">
                  <Link to={`/game/${product.slug}`} className="w-28 sm:w-36 shrink-0 rounded-lg overflow-hidden bg-bg-alt">
                    <img src={product.cover} alt={product.title} className="w-full h-full object-cover aspect-video" loading="lazy" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <div>
                        <Link to={`/game/${product.slug}`} className="font-bold text-lg hover:underline">{product.title}</Link>
                        <p className="text-sm text-muted">{product.platform}</p>
                      </div>
                      <button onClick={() => removeItem(product.id)} className="text-muted hover:text-red-600 p-1" aria-label={t('cart.remove')}><Trash2 size={18} /></button>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-border rounded-lg">
                        <button onClick={() => updateQty(product.id, quantity - 1)} className="p-2 hover:bg-bg" aria-label="Decrease quantity"><Minus size={16} /></button>
                        <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                        <button onClick={() => updateQty(product.id, quantity + 1)} className="p-2 hover:bg-bg" aria-label="Increase quantity"><Plus size={16} /></button>
                      </div>
                      <div className="text-end">
                        <div className="font-black text-lg">{formatPrice(product.price * quantity)}</div>
                        {quantity > 1 && <div className="text-xs text-muted">{formatPrice(product.price)} each</div>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-border rounded-2xl p-6 h-fit">
              <h2 className="font-bold text-lg mb-5">{t('cart.summary')}</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted">{t('cart.subtotal')}</span><span className="font-medium">{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between pt-3 border-t border-border text-base font-bold"><span>{t('cart.total')}</span><span>{formatPrice(subtotal)}</span></div>
              </div>
              <p className="text-xs text-muted mt-4">{t('general.demoData')}</p>
              <Link to="/checkout" className="mt-6 block text-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-black transition-colors">{t('cart.checkout')}</Link>
              <Link to="/browse" className="mt-3 block text-center px-6 py-3 border border-border font-semibold rounded-lg hover:border-primary transition-colors">{t('cart.continue')}</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
