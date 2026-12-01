import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className="container-shell section-pad text-center">
      <p className="text-sm font-semibold tracking-[0.25em] text-muted mb-4">404</p>
      <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">{t('general.notFound')}</h1>
      <p className="text-muted mb-8">{t('general.notFoundDesc')}</p>
      <Link to="/" className="inline-flex px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-black transition-colors">{t('general.goHome')}</Link>
    </div>
  );
}
