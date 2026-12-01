import { Link } from 'react-router-dom';
import { CONFIG } from '../../lib/config';
import { useLanguage } from '../../context/LanguageContext';

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>;
}
function InstagramIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 4a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5zm0 1.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5zm5-2.13a1.13 1.13 0 1 1-2.26 0 1.13 1.13 0 0 1 2.26 0z"/></svg>;
}
function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.4 0 .02 5.37 0 11.99c0 2.11.55 4.17 1.6 5.99L0 24l6.17-1.62a11.97 11.97 0 0 0 5.83 1.49h.01c6.61 0 11.99-5.38 12.01-11.99a11.9 11.9 0 0 0-3.5-8.4zM12.01 21.85h-.01a9.95 9.95 0 0 1-5.07-1.39l-.36-.22-3.66.96.98-3.57-.24-.37a9.94 9.94 0 0 1-1.53-5.28C2.12 6.49 6.53 2.07 12.02 2.07a9.9 9.9 0 0 1 7.03 2.92 9.9 9.9 0 0 1 2.91 7.03c-.01 5.5-4.49 9.83-9.95 9.83zm5.46-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg>;
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-primary text-white">
      <div className="container-shell section-pad">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-white text-primary grid place-items-center font-black text-sm">G</div>
              <div className="leading-none">
                <div className="font-black text-lg tracking-[0.08em]">GLITCH</div>
                <div className="text-[10px] tracking-[0.35em] text-white/60 font-semibold">STORE</div>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed max-w-xs">{t('footer.desc')}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">{t('footer.quick')}</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/" className="hover:text-white transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/browse" className="hover:text-white transition-colors">{t('nav.browse')}</Link></li>
              <li><Link to="/offers" className="hover:text-white transition-colors">{t('nav.offers')}</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">{t('footer.support')}</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/contact" className="hover:text-white transition-colors">{t('nav.contact')}</Link></li>
              <li><a href={CONFIG.social.whatsapp} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">WhatsApp</a></li>
              <li><a href={`mailto:${CONFIG.supportEmail}`} className="hover:text-white transition-colors">{CONFIG.supportEmail}</a></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">{t('footer.follow')}</h4>
            <div className="flex gap-3">
              <a href={CONFIG.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="w-10 h-10 border border-white/20 rounded-full grid place-items-center text-white/80 hover:bg-white hover:text-primary transition-all"><FacebookIcon /></a>
              <a href={CONFIG.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 border border-white/20 rounded-full grid place-items-center text-white/80 hover:bg-white hover:text-primary transition-all"><InstagramIcon /></a>
              <a href={CONFIG.social.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-10 h-10 border border-white/20 rounded-full grid place-items-center text-white/80 hover:bg-white hover:text-primary transition-all"><WhatsAppIcon /></a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-xs text-white/45">
          <p>{t('footer.rights')}</p>
          <p className="md:text-end max-w-xl">{t('footer.disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
