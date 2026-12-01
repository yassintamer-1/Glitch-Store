import { Shield, Sparkles, HeartHandshake } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();
  const values = [
    { icon: Shield, title: t('about.value1'), desc: t('about.value1Desc') },
    { icon: Sparkles, title: t('about.value2'), desc: t('about.value2Desc') },
    { icon: HeartHandshake, title: t('about.value3'), desc: t('about.value3Desc') },
  ];

  return (
    <div>
      <section className="bg-primary text-white section-pad">
        <div className="container-shell max-w-4xl text-center">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/50 mb-4">GLITCH STORE</p>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">{t('about.title')}</h1>
          <p className="text-lg text-white/70 leading-relaxed">{t('about.subtitle')}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-2">
          <div className="bg-white border border-border rounded-2xl p-8 sm:p-10">
            <h2 className="text-2xl font-black mb-4">{t('about.story')}</h2>
            <p className="text-muted leading-relaxed">{t('about.storyText')}</p>
          </div>
          <div className="bg-white border border-border rounded-2xl p-8 sm:p-10">
            <h2 className="text-2xl font-black mb-4">{t('about.mission')}</h2>
            <p className="text-muted leading-relaxed">{t('about.missionText')}</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-bg-alt">
        <div className="container-shell">
          <SectionHeading title={t('about.values')} />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="bg-white border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-primary text-white grid place-items-center"><v.icon size={24} /></div>
                <h3 className="font-bold text-xl mb-2">{v.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
