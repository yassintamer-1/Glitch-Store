import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../lib/utils';
import type { Product } from '../../types';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { t, localize } = useLanguage();
  const { showToast } = useToast();

  const onAdd = () => {
    addItem(product.id);
    showToast(t('product.added'), 'success');
  };

  return (
    <div className="group bg-white border border-border rounded-2xl overflow-hidden hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)] transition-all duration-300 flex flex-col">
      <Link to={`/game/${product.slug}`} className="relative aspect-[16/9] overflow-hidden bg-bg-alt block">
        <img src={product.cover} alt={product.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        {product.discountPercent ? (
          <span className="absolute top-3 start-3 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full">
            -{product.discountPercent}% {t('product.discount')}
          </span>
        ) : product.isNew ? (
          <span className="absolute top-3 start-3 bg-white text-primary text-xs font-bold px-2.5 py-1 rounded-full border border-border">NEW</span>
        ) : null}
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-muted mb-2">
          <span>{localize(product.genre)}</span>
          <span className="w-1 h-1 rounded-full bg-muted/40" />
          <span>{product.platform}</span>
        </div>
        <Link to={`/game/${product.slug}`} className="font-bold text-lg leading-snug text-primary hover:underline decoration-1 underline-offset-4">
          {product.title}
        </Link>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-black text-primary">{formatPrice(product.price)}</span>
          {product.originalPrice && <span className="text-sm text-muted line-through">{formatPrice(product.originalPrice)}</span>}
        </div>
        <p className="text-[11px] text-muted mt-1">{t('product.demo')}</p>
        <div className="mt-auto pt-5 flex gap-2">
          <Link to={`/game/${product.slug}`} className="flex-1 text-center px-3 py-2.5 border border-border rounded-lg text-sm font-semibold hover:border-primary hover:bg-primary hover:text-white transition-all">
            {t('product.viewDetails')}
          </Link>
          <button onClick={onAdd} className="px-3 py-2.5 bg-primary text-white rounded-lg hover:bg-black transition-colors" aria-label={t('product.addToCart')} title={t('product.addToCart')}>
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
