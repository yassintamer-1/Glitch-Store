import { SectionHeading } from '../components/ui/SectionHeading';
import { ProductCard } from '../components/ui/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

export default function OffersPage() {
  const { t } = useLanguage();
  const { products } = useStore();
  const deals = products.filter((p) => p.discountPercent);

  return (
    <div>
      <section className="bg-primary text-white section-pad">
        <div className="container-shell">
          <SectionHeading title={t('section.offers')} subtitle={t('section.offersSub')} light />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {deals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          {deals.length === 0 && <p className="text-center text-white/60">No offers available right now.</p>}
        </div>
      </section>
    </div>
  );
}
