import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Globe, Monitor, Package } from 'lucide-react';
import { ProductCard } from '../components/ui/ProductCard';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../lib/utils';

export default function GameDetailsPage() {
  const { slug } = useParams();
  const { products } = useStore();
  const { addItem } = useCart();
  const { t, localize } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const product = products.find((p) => p.slug === slug);
  const related = useMemo(() => products.filter((p) => p.id !== product?.id && p.genreKey === product?.genreKey).slice(0, 4), [products, product]);

  if (!product) {
    return (
      <div className="container-shell section-pad text-center">
        <h1 className="text-3xl font-black mb-4">{t('general.notFound')}</h1>
        <Link to="/browse" className="text-primary font-semibold underline">{t('nav.browse')}</Link>
      </div>
    );
  }

  const onAdd = () => { addItem(product.id); showToast(t('product.added'), 'success'); };
  const onBuy = () => { addItem(product.id); navigate('/checkout'); };

  return (
    <div>
      <section className="bg-primary text-white">
        <div className="container-shell py-10 sm:py-16">
          <Link to="/browse" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-8">
            <ArrowLeft size={16} className="rtl:rotate-180" /> {t('nav.browse')}
          </Link>
          <div className="grid gap-10 lg:grid-cols-2 items-start">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <img src={product.cover} alt={product.title} className="w-full aspect-video object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-3">{localize(product.genre)}</p>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">{product.title}</h1>
              <p className="text-white/70 leading-relaxed mb-6">{localize(product.description)}</p>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-black">{formatPrice(product.price)}</span>
                {product.originalPrice && <span className="text-lg text-white/40 line-through">{formatPrice(product.originalPrice)}</span>}
                {product.discountPercent && <span className="text-sm font-bold bg-white text-primary px-2.5 py-1 rounded-full">-{product.discountPercent}%</span>}
              </div>
              <p className="text-xs text-white/40 mb-6">{t('product.demo')}</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={onAdd} className="px-6 py-3 bg-white text-primary font-bold rounded-lg hover:bg-white/90 transition-colors">{t('product.addToCart')}</button>
                <button onClick={onBuy} className="px-6 py-3 border border-white/30 text-white font-bold rounded-lg hover:bg-white/10 transition-colors">{t('product.buyNow')}</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <div className="bg-white border border-border rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-4">{t('product.requirements')}</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-2">{t('product.minimum')}</h3>
                  <p className="text-sm leading-relaxed text-primary/80">{localize(product.systemRequirements.minimum)}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-2">{t('product.recommended')}</h3>
                  <p className="text-sm leading-relaxed text-primary/80">{localize(product.systemRequirements.recommended)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-border rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-4">{t('product.instructions')}</h2>
              <p className="text-sm text-muted leading-relaxed">{localize(product.purchaseInstructions)}</p>
            </div>
          </div>

          <div className="bg-white border border-border rounded-2xl p-6 h-fit">
            <h3 className="font-bold text-lg mb-5">Details</h3>
            <dl className="space-y-4 text-sm">
              <div className="flex gap-3"><Monitor size={18} className="text-muted shrink-0 mt-0.5" /><div><dt className="text-muted">{t('product.platform')}</dt><dd className="font-medium">{product.platform}</dd></div></div>
              <div className="flex gap-3"><Package size={18} className="text-muted shrink-0 mt-0.5" /><div><dt className="text-muted">{t('product.type')}</dt><dd className="font-medium">{localize(product.productType)}</dd></div></div>
              <div className="flex gap-3"><Globe size={18} className="text-muted shrink-0 mt-0.5" /><div><dt className="text-muted">{t('product.region')}</dt><dd className="font-medium">{localize(product.activationRegion)}</dd></div></div>
              <div className="flex gap-3"><ShieldCheck size={18} className="text-muted shrink-0 mt-0.5" /><div><dt className="text-muted">Note</dt><dd className="font-medium">{t('general.demoData')}</dd></div></div>
            </dl>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-bg-alt">
          <div className="container-shell">
            <h2 className="text-3xl font-black tracking-tight mb-8">{t('product.related')}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
