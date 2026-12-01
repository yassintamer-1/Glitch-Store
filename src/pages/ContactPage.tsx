import { useState } from 'react';
import { Mail, MessageCircle, Clock } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CONFIG } from '../lib/config';
import { useLanguage } from '../context/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = t('contact.nameRequired');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('contact.emailRequired');
    if (!form.subject.trim()) e.subject = t('contact.subjectRequired');
    if (!form.message.trim()) e.message = t('contact.messageRequired');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSent(true);
  };

  const inputCls = 'w-full bg-bg border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-primary transition-colors';

  return (
    <div className="section-pad">
      <div className="container-shell">
        <SectionHeading title={t('contact.title')} subtitle={t('contact.subtitle')} />
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="bg-white border border-border rounded-2xl p-6 sm:p-8">
            {sent ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 bg-primary text-white rounded-full grid place-items-center mx-auto mb-4 text-2xl">✓</div>
                <p className="text-lg font-semibold mb-2">{t('contact.success')}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5" noValidate>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('contact.name')}</label>
                  <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('contact.email')}</label>
                  <input className={inputCls} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('contact.subject')}</label>
                  <input className={inputCls} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  {errors.subject && <p className="text-red-600 text-xs mt-1">{errors.subject}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('contact.message')}</label>
                  <textarea className={`${inputCls} min-h-32 resize-y`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  {errors.message && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
                </div>
                <button type="submit" className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-black transition-colors">{t('contact.send')}</button>
              </form>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-border rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-5">{t('contact.info')}</h3>
              <div className="space-y-4 text-sm">
                <a href={CONFIG.social.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-muted hover:text-primary transition-colors">
                  <span className="w-10 h-10 rounded-full bg-bg grid place-items-center text-primary"><MessageCircle size={18} /></span>
                  <div><div className="font-medium text-primary">{t('contact.whatsapp')}</div><div>WhatsApp</div></div>
                </a>
                <a href={`mailto:${CONFIG.supportEmail}`} className="flex items-center gap-3 text-muted hover:text-primary transition-colors">
                  <span className="w-10 h-10 rounded-full bg-bg grid place-items-center text-primary"><Mail size={18} /></span>
                  <div><div className="font-medium text-primary">{t('contact.emailLabel')}</div><div>{CONFIG.supportEmail}</div></div>
                </a>
                <div className="flex items-center gap-3 text-muted">
                  <span className="w-10 h-10 rounded-full bg-bg grid place-items-center text-primary"><Clock size={18} /></span>
                  <div><div className="font-medium text-primary">{t('contact.hours')}</div><div>{t('contact.hoursValue')}</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
