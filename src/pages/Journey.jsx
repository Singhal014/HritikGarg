import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const imageMap = {
  beginning: '/images/WhatsApp Image 2026-07-11 at 11.02.29 PM (1).jpeg',
  school: '/images/WhatsApp Image 2026-07-11 at 11.04.13 PM.jpeg',
  leadership: '/images/WhatsApp Image 2026-07-11 at 11.02.30 PM.jpeg',
  college: '/images/WhatsApp Image 2026-07-11 at 11.02.30 PM (1).jpeg',
  imt: '/images/WhatsApp Image 2026-07-11 at 11.08.10 PM.jpeg',
  internships: '/images/WhatsApp Image 2026-07-11 at 11.04.13 PM.jpeg',
  international: '/images/WhatsApp Image 2026-07-11 at 11.02.29 PM.jpeg',
  neoma: '/images/WhatsApp Image 2026-07-11 at 11.11.08 PM.jpeg',
  marketing: '/images/WhatsApp Image 2026-07-11 at 11.10.31 PM.jpeg',
  professional: '/images/WhatsApp Image 2026-07-11 at 11.07.33 PM.jpeg'
};

export default function Journey() {
  const { t } = useTranslation();
  const timeline = t('journey.timeline', { returnObjects: true });

  return (
    <section data-page-hero className="relative overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.16),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_18%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.12))]" />
      <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22640%22 height=%22640%22%3E%3Ccircle cx=%2260%22 cy=%2260%22 r=%221%22 fill=%22rgba(255,255,255,0.16)%22/%3E%3Ccircle cx=%22240%22 cy=%2270%22 r=%221%22 fill=%22rgba(255,255,255,0.12)%22/%3E%3Ccircle cx=%22420%22 cy=%22420%22 r=%221%22 fill=%22rgba(255,255,255,0.12)%22/%3E%3Ccircle cx=%22580%22 cy=%22480%22 r=%221%22 fill=%22rgba(255,255,255,0.14)%22/%3E%3C/svg%3E')] opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6 py-28 md:px-10">
        <div className="mb-16 max-w-3xl space-y-6">
          <p className="font-sans text-sm uppercase tracking-[0.4em] text-[var(--muted)]">{t('journey.pretitle')}</p>
          <h2 className="text-[clamp(3.4rem,5vw,5.8rem)] font-serif leading-tight tracking-[-0.03em] text-[var(--text)] max-w-3xl">{t('journey.title')}</h2>
          <p className="max-w-2xl text-lg leading-9 text-[var(--muted)]">{t('journey.subtitle')}</p>
        </div>

        <div className="space-y-20">
          {timeline.map((item, index) => {
            const reverse = index % 2 === 1;
            return (
              <motion.article
                key={`${item.year}-${index}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: index * 0.06 }}
                className={`grid gap-8 rounded-[32px] border border-[var(--border)] bg-[var(--surface)]/90 p-8 shadow-[0_40px_80px_rgba(0,0,0,0.08)] backdrop-blur-xl lg:items-center ${reverse ? 'lg:grid-cols-[0.45fr_0.55fr]' : 'lg:grid-cols-[0.55fr_0.45fr]'}`}
              >
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-[var(--accent)]">
                    Chapter {index + 1}
                  </div>
                  <p className="text-xs uppercase tracking-[0.38em] text-[var(--muted)]">{item.year}</p>
                  <h3 className="text-[clamp(2.8rem,4vw,3.6rem)] font-serif leading-tight text-[var(--text)]">{item.title}</h3>
                  <div className="space-y-4 text-base leading-8 text-[var(--muted)] md:text-lg">
                    <p>{item.copy}</p>
                    <p>{item.detail}</p>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--bg)]/30 shadow-[0_25px_75px_rgba(0,0,0,0.1)]">
                  <img
                    src={imageMap[item.image]}
                    alt={item.title}
                    className="h-[800px] w-full object-cover object-center transition duration-700 ease-out hover:scale-105"
                    style={{ filter: 'brightness(1.02) contrast(1.05)' }}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
