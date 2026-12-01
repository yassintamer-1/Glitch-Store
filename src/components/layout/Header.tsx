import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingCart, X, Globe } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../lib/utils';

export function Header() {
  const { count } = useCart();
  const { t, lang, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/browse', label: t('nav.browse'), end: true },
    { to: '/browse?sort=popularity', label: t('nav.bestsellers'), end: false },
    { to: '/offers', label: t('nav.offers'), end: true },
    { to: '/about', label: t('nav.about'), end: true },
    { to: '/contact', label: t('nav.contact'), end: true },
  ];

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    navigate(query ? `/browse?q=${encodeURIComponent(query)}` : '/browse');
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn('text-sm font-medium tracking-wide transition-colors hover:text-primary', isActive ? 'text-primary' : 'text-muted');

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
      <div className="container-shell h-18 flex items-center justify-between gap-4 py-4">
        <Link to="/" className="shrink-0 flex items-center gap-2" aria-label="GLITCH STORE home">
          <div className="w-9 h-9 bg-primary text-white grid place-items-center font-black text-sm tracking-tighter">G</div>
          <div className="leading-none">
            <div className="font-black text-lg tracking-[0.08em] text-primary">GLITCH</div>
            <div className="text-[10px] tracking-[0.35em] text-muted font-semibold">STORE</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {navItems.map((item) => {
            const isQueryLink = item.to.includes('?');
            if (isQueryLink) {
              return <Link key={item.to} to={item.to} className="text-sm font-medium tracking-wide text-muted transition-colors hover:text-primary">{item.label}</Link>;
            }
            return <NavLink key={item.to} to={item.to} className={linkClass} end={item.end}>{item.label}</NavLink>;
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={() => setSearchOpen((s) => !s)} className="p-2 text-muted hover:text-primary transition-colors" aria-label={t('nav.search')}>
            <Search size={20} />
          </button>
          <button onClick={toggleLang} className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-border rounded-full hover:border-primary transition-colors" aria-label="Switch language">
            <Globe size={14} />
            {lang === 'en' ? 'AR' : 'EN'}
          </button>
          <Link to="/cart" className="relative p-2 text-muted hover:text-primary transition-colors" aria-label={t('nav.cart')}>
            <ShoppingCart size={20} />
            {count > 0 && <span className="absolute -top-0.5 -end-0.5 min-w-5 h-5 px-1 rounded-full bg-primary text-white text-[10px] font-bold grid place-items-center">{count}</span>}
          </Link>
          <button onClick={() => setMobileOpen((o) => !o)} className="lg:hidden p-2 text-muted hover:text-primary" aria-label={t('nav.menu')} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-border bg-white animate-fade-in">
          <form onSubmit={onSearch} className="container-shell py-3 flex gap-2">
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('nav.search')}
              className="flex-1 bg-bg border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
            />
            <button type="submit" className="px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-black transition-colors">{t('nav.search').replace('...', '')}</button>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white animate-fade-in">
          <nav className="container-shell py-4 flex flex-col" aria-label="Mobile">
            {navItems.map((item) => {
              const isQueryLink = item.to.includes('?');
              if (isQueryLink) {
                return <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className="py-3 border-b border-border text-sm font-medium text-muted">{item.label}</Link>;
              }
              return <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)} end={item.end} className={({ isActive }) => cn('py-3 border-b border-border text-sm font-medium', isActive ? 'text-primary' : 'text-muted')}>{item.label}</NavLink>;
            })}
            <button onClick={() => { toggleLang(); setMobileOpen(false); }} className="mt-3 inline-flex items-center gap-2 py-3 text-sm font-semibold text-primary">
              <Globe size={16} /> {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
