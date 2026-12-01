import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ui/ProductCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { categories } from '../data/categories';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

export default function BrowsePage() {
  const { t, localize } = useLanguage();
  const { products } = useStore();
  const [params, setParams] = useSearchParams();

  const [q, setQ] = useState(params.get('q') || '');
  const [genre, setGenre] = useState(params.get('genre') || 'all');
  const [platform, setPlatform] = useState(params.get('platform') || 'all');
  const [discounted, setDiscounted] = useState(params.get('discounted') === '1');
  const [sort, setSort] = useState(params.get('sort') || 'popularity');
  const [minPrice, setMinPrice] = useState(params.get('min') || '');
  const [maxPrice, setMaxPrice] = useState(params.get('max') || '');
  const [mobileFilters, setMobileFilters] = useState(false);

  useEffect(() => {
    setQ(params.get('q') || '');
    setGenre(params.get('genre') || 'all');
    setSort(params.get('sort') || 'popularity');
  }, [params]);

  const platforms = useMemo(() => Array.from(new Set(products.map((p) => p.platform))), [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    const query = q.trim().toLowerCase();
    if (query) list = list.filter((p) => p.title.toLowerCase().includes(query));
    if (genre !== 'all') list = list.filter((p) => p.genreKey === genre);
    if (platform !== 'all') list = list.filter((p) => p.platform === platform);
    if (discounted) list = list.filter((p) => p.discountPercent);
    const min = minPrice ? Number(minPrice) : null;
    const max = maxPrice ? Number(maxPrice) : null;
    if (min !== null && !Number.isNaN(min)) list = list.filter((p) => p.price >= min);
    if (max !== null && !Number.isNaN(max)) list = list.filter((p) => p.price <= max);

    if (sort === 'newest') list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    else if (sort === 'priceLow') list.sort((a, b) => a.price - b.price);
    else if (sort === 'priceHigh') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.popularity - a.popularity);
    return list;
  }, [products, q, genre, platform, discounted, sort, minPrice, maxPrice]);

  const clearFilters = () => {
    setQ(''); setGenre('all'); setPlatform('all'); setDiscounted(false);
    setSort('popularity'); setMinPrice(''); setMaxPrice('');
    setParams({});
  };

  const inputCls = 'w-full bg-bg border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary transition-colors';
  const labelCls = 'block text-xs font-semibold tracking-wider uppercase text-muted mb-2';

  const Filters = (
    <div className="space-y-5">
      <div>
        <label className={labelCls}>{t('nav.search').replace('...', '')}</label>
        <input className={inputCls} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('browse.search')} />
      </div>
      <div>
        <label className={labelCls}>{t('browse.genre')}</label>
        <select className={inputCls} value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="all">{t('browse.all')}</option>
          {categories.map((c) => <option key={c.key} value={c.key}>{localize(c.name)}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls}>{t('browse.platform')}</label>
        <select className={inputCls} value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="all">{t('browse.all')}</option>
          {platforms.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls}>{t('browse.price')}</label>
        <div className="grid grid-cols-2 gap-2">
          <input className={inputCls} type="number" min="0" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
          <input className={inputCls} type="number" min="0" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm cursor-pointer">
        <input type="checkbox" checked={discounted} onChange={(e) => setDiscounted(e.target.checked)} className="accent-primary w-4 h-4" />
        {t('browse.discounted')}
      </label>
      <div>
        <label className={labelCls}>{t('browse.sort')}</label>
        <select className={inputCls} value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="popularity">{t('browse.sort.popularity')}</option>
          <option value="newest">{t('browse.sort.newest')}</option>
          <option value="priceLow">{t('browse.sort.priceLow')}</option>
          <option value="priceHigh">{t('browse.sort.priceHigh')}</option>
        </select>
      </div>
      <button onClick={clearFilters} className="w-full px-4 py-2.5 border border-border rounded-lg text-sm font-semibold hover:border-primary transition-colors">{t('browse.clear')}</button>
    </div>
  );

  return (
    <div className="section-pad">
      <div className="container-shell">
        <SectionHeading title={t('browse.title')} subtitle={t('browse.subtitle')} />
        <div className="lg:hidden mb-4">
          <button onClick={() => setMobileFilters(true)} className="inline-flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg text-sm font-semibold bg-white">
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="hidden lg:block bg-white border border-border rounded-2xl p-6 h-fit sticky top-28">
            {Filters}
          </aside>

          <div>
            <p className="text-sm text-muted mb-6">{filtered.length} {t('browse.results')}</p>
            {filtered.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="bg-white border border-border rounded-2xl p-12 text-center">
                <p className="text-xl font-bold mb-2">{t('browse.empty')}</p>
                <p className="text-muted mb-6">{t('browse.emptyDesc')}</p>
                <button onClick={clearFilters} className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg">{t('browse.clear')}</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {mobileFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute inset-y-0 end-0 w-full max-w-sm bg-white p-6 overflow-y-auto animate-slide-in-right">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <button onClick={() => setMobileFilters(false)} className="p-2"><X size={20} /></button>
            </div>
            {Filters}
          </div>
        </div>
      )}
    </div>
  );
}
