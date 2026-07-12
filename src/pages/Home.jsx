import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, MapPin } from 'lucide-react';
import InteractiveGlobe from '../components/InteractiveGlobe.jsx';

const heroImages = {
  world: '/images/WhatsApp Image 2026-07-11 at 11.07.33 PM.jpeg'
};

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section data-page-hero className="relative overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.16),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(12,75,115,0.14),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_30%,rgba(0,0,0,0.06)_92%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.14),transparent_40%)] opacity-50" />
      <div className="absolute inset-0 opacity-25">
        <img src={heroImages.world} alt="World map journey" className="h-full w-full object-cover" />
      </div>

      <div className="relative z-10 mx-auto min-h-screen max-w-7xl px-6 py-24 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-10"
        >
          <div className="relative overflow-hidden rounded-[3rem] bg-[rgba(255,255,255,0.02)] p-8 md:p-10">
            <div className="pointer-events-none absolute -right-24 -top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.18),transparent_55%)] blur-3xl" />
            <div className="space-y-10">
              <p className="font-sans text-xs uppercase tracking-[0.44em] text-[var(--muted)] md:text-sm">{t('hero.pretitle')}</p>
              <div className="space-y-4 max-w-3xl">
                <p className="text-[clamp(2.8rem,5vw,4.6rem)] font-semibold leading-tight text-[var(--text)]">{t('hero.title')}</p>
                <h1 className="text-[clamp(4.8rem,8vw,6.8rem)] font-serif leading-[0.94] tracking-[-0.03em] text-[var(--text)]">{t('hero.name')}</h1>
              </div>
              <p className="max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">{t('hero.copy')}</p>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <button
                  onClick={() => navigate('/journey')}
                  className="group inline-flex items-center gap-3 rounded-full border border-[var(--accent)] bg-[rgba(212,175,55,0.15)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)] transition duration-300 hover:bg-[rgba(212,175,55,0.18)]"
                >
                  <span>{t('hero.cta')}</span>
                  <ArrowDown size={16} />
                </button>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.32em] text-[var(--muted)]">
                  <MapPin size={14} />
                  <span>India → France → Europe → Future</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-28 md:mt-32 lg:mt-60">
          <InteractiveGlobe />
        </div>
      </div>
    </section>
  );
}
