import { useLanguage } from '../../context/LanguageContext';

export function AnnouncementBar() {
  const { t } = useLanguage();
  return (
    <div className="bg-primary text-white text-xs sm:text-sm tracking-wide">
      <div className="container-shell py-2 text-center">
        {t('announcement')}
      </div>
    </div>
  );
}
