import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, Headphones, ShieldCheck, ShoppingBag, Info, Layers, Gamepad2, Swords, Map, Users, Crosshair, Gauge, Crown } from 'lucide-react';
import { ProductCard } from '../components/ui/ProductCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { categories } from '../data/categories';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

const catIcons: Record<string, React.ElementType> = {
  swords: Swords, map: Map, users: Users, crosshair: Crosshair, gauge: Gauge, chess: Crown,
};

export default function HomePage() {
  const { t, localize } = useLanguage();
  const { products } = useStore();
  const [email, setEmail] = useState('');
  const [newsMsg, setNewsMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const deals = products.filter((p) => p.discountPercent).slice(0, 3);

  const submitNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsMsg({ type: 'err', text: t('newsletter.error') });
      return;
    }
    setNewsMsg({ type: 'ok', text: t('newsletter.success') });
    setEmail('');
  };

  const trust = [
    { icon: Monitor, title: t('trust.pc'), desc: t('trust.pcDesc') },
    { icon: Headphones, title: t('trust.support'), desc: t('trust.supportDesc') },
    { icon: ShieldCheck, title: t('trust.process'), desc: t('trust.processDesc') },
  ];

  const why = [
    { icon: ShoppingBag, title: t('why.ordering'), desc: t('why.orderingDesc') },
    { icon: Headphones, title: t('why.support'), desc: t('why.supportDesc') },
    { icon: Info, title: t('why.info'), desc: t('why.infoDesc') },
    { icon: Layers, title: t('why.selection'), desc: t('why.selectionDesc') },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
        <div className="absolute -top-24 -end-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 start-1/3 w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-3xl" />
        <div className="container-shell relative py-20 sm:py-28 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <p className="text-xs font-semibold tracking-[0.3em] text-white/50 uppercase mb-6">GLITCH STORE</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[0.92] whitespace-pre-line">
                {t('hero.headline')}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-white/70 max-w-xl leading-relaxed">{t('hero.desc')}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/browse" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary font-bold rounded-lg hover:bg-white/90 transition-colors">
                  {t('hero.explore')} <ArrowRight size={18} className="rtl:rotate-180" />
                </Link>
                <Link to="/offers" className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                  {t('hero.offers')}
                </Link>
              </div>
              <p className="mt-6 text-xs text-white/40">{t('hero.note')}</p>
            </div>
            <div className="relative hidden lg:block animate-fade-in">
              <div className="relative aspect-[4/5] max-w-md ms-auto rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                <img
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
                  alt="Gaming setup with atmospheric lighting"
                  className="w-full h-full object-cover opacity-80"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <p className="text-xs tracking-[0.2em] text-white/60 uppercase mb-1">Featured</p>
                  <p className="text-2xl font-black">Premium PC Gaming</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white border-b border-border">
        <div className="container-shell py-8 grid gap-6 sm:grid-cols-3">
          {trust.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 rounded-full bg-bg grid place-items-center text-primary"><item.icon size={20} /></div>
              <div>
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-sm text-muted mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading title={t('section.categories')} subtitle={t('section.categoriesSub')} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const Icon = catIcons[cat.icon] || Gamepad2;
              return (
                <Link key={cat.id} to={`/browse?genre=${cat.key}`} className="group bg-white border border-border rounded-2xl p-6 flex items-start gap-4 hover:border-primary/30 hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] transition-all">
                  <div className="w-12 h-12 rounded-xl bg-bg grid place-items-center text-primary group-hover:bg-primary group-hover:text-white transition-colors"><Icon size={22} /></div>
                  <div>
                    <h3 className="font-bold text-lg">{localize(cat.name)}</h3>
                    <p className="text-sm text-muted mt-1">{localize(cat.description)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="section-pad bg-bg-alt">
        <div className="container-shell">
          <div className="flex items-end justify-between gap-4 mb-12 flex-wrap">
            <div className="[&>div]:mb-0"><SectionHeading title={t('section.bestsellers')} subtitle={t('section.bestsellersSub')} align="left" /></div>
            <Link to="/browse?sort=popularity" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4">
              {t('general.viewAll')} <ArrowRight size={16} className="rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Special offers */}
      <section className="section-pad bg-primary text-white">
        <div className="container-shell">
          <SectionHeading title={t('section.offers')} subtitle={t('section.offersSub')} light />
          <div className="grid gap-6 md:grid-cols-3">
            {deals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading title={t('section.why')} subtitle={t('section.whySub')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((item) => (
              <div key={item.title} className="bg-white border border-border rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-primary text-white grid place-items-center mb-4"><item.icon size={22} /></div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-pad bg-bg-alt">
        <div className="container-shell max-w-3xl text-center">
          <SectionHeading title={t('section.newsletter')} subtitle={t('section.newsletterSub')} />
          <form onSubmit={submitNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setNewsMsg(null); }}
              placeholder={t('newsletter.placeholder')}
              className="flex-1 bg-white border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
              aria-label={t('newsletter.placeholder')}
            />
            <button type="submit" className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-black transition-colors">{t('newsletter.button')}</button>
          </form>
          {newsMsg && <p className={`mt-3 text-sm ${newsMsg.type === 'ok' ? 'text-primary font-medium' : 'text-red-600'}`}>{newsMsg.text}</p>}
        </div>
      </section>
    </div>
  );
}
