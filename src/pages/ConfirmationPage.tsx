import { Link, useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ConfirmationPage() {
  const { t } = useLanguage();
  const location = useLocation();
  const orderId = (location.state as { orderId?: string } | null)?.orderId;

  return (
    <div className="section-pad">
      <div className="container-shell max-w-2xl text-center">
        <div className="bg-white border border-border rounded-2xl p-8 sm:p-12">
          <div className="w-16 h-16 bg-primary text-white rounded-full grid place-items-center mx-auto mb-6">
            <CheckCircle size={30} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">{t('confirm.title')}</h1>
          <p className="text-muted mb-2">{t('confirm.subtitle')}</p>
          <p className="text-sm text-muted leading-relaxed mb-6">{orderId ? t('confirm.message') : t('confirm.noOrder')}</p>
          {orderId && (
            <div className="inline-block bg-bg border border-border rounded-lg px-4 py-3 mb-8">
              <div className="text-xs text-muted uppercase tracking-wider mb-1">{t('confirm.id')}</div>
              <div className="font-mono font-bold text-sm">{orderId}</div>
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/" className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-black transition-colors">{t('confirm.back')}</Link>
            <Link to="/browse" className="px-6 py-3 border border-border font-semibold rounded-lg hover:border-primary transition-colors">{t('confirm.browse')}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
