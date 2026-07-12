import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const locations = {
  mediterranean: '/images/WhatsApp Image 2026-07-11 at 11.02.29 PM (1).jpeg',
  paris: '/images/WhatsApp Image 2026-07-12 at 2.26.54 AM.jpeg',
  neoma: '/images/WhatsApp Image 2026-07-11 at 11.11.08 PM.jpeg',
  snow: '/images/WhatsApp Image 2026-07-11 at 11.02.31 PM (1).jpeg',
  aurora: '/images/WhatsApp Image 2026-07-11 at 11.02.31 PM.jpeg'
};

export default function Beyond() {
  const { t } = useTranslation();
  const baseSections = t('beyond.sections', { returnObjects: true });

  const sections = [
    {
      location: 'Mediterranean Sea',
      title: 'A gentle beginning of the voyage',
      copy: 'The sea was the first place where the journey felt endless, a slow opening into the world beyond home.',
      image: 'mediterranean'
    },
    baseSections[0],
    baseSections[1],
    baseSections[2],
    baseSections[3]
  ];

  return (
    <section data-page-hero className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,85,164,0.12),_transparent_18%),radial-gradient(circle_at_bottom_left,_rgba(212,175,55,0.08),_transparent_20%)] pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 py-28 md:px-10">
        <div className="mb-16 max-w-3xl space-y-4">
          <p className="font-sans text-sm uppercase tracking-[0.4em] text-[var(--muted)]">The world became my classroom.</p>
          <h2 className="text-5xl font-serif leading-tight text-[var(--text)] md:text-6xl">A journey made of seas, cities, mountains and auroras.</h2>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">Cinematic transitions reveal lessons learned in every destination, with passport stamps, flight paths and maps woven through the story.</p>
        </div>

        <div className="space-y-16">
          {sections.map((section, index) => {
            const isAurora = section.location === 'Northern Lights';
            return (
              <motion.div
                key={`${section.location}-${index}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: index * 0.1 }}
                className={isAurora ? 'relative overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[rgba(2,5,12,0.95)] p-0 shadow-glow' : 'rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/80 p-8 shadow-card backdrop-blur-xl'}
              >
                {isAurora ? (
                  <div className="relative h-[820px] w-full overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,255,130,0.15),transparent_25%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,_rgba(255,255,255,0.12),transparent_20%),radial-gradient(circle_at_75%_80%,_rgba(0,255,190,0.06),transparent_20%)]" />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,13,0.4),transparent_35%,rgba(0,0,0,0.8))]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,255,150,0.12),transparent_20%),linear-gradient(180deg,rgba(0,0,0,0.35),transparent_20%)] blur-xl" />
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'320\' height=\'320\'%3E%3Ccircle cx=\'20\' cy=\'16\' r=\'1.2\' fill=\'rgba(255,255,255,0.18)\'/%3E%3Ccircle cx=\'80\' cy=\'120\' r=\'1.1\' fill=\'rgba(255,255,255,0.14)\'/%3E%3Ccircle cx=\'210\' cy=\'50\' r=\'1.3\' fill=\'rgba(255,255,255,0.12)\'/%3E%3Ccircle cx=\'290\' cy=\'220\' r=\'1.4\' fill=\'rgba(255,255,255,0.16)\'/%3E%3C/svg%3E')] opacity-60" />
                    <div className="absolute inset-0 flex items-center justify-center px-6">
                      <div className="relative mx-auto max-w-4xl text-center">
                        <div className="mb-6 inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-xs uppercase tracking-[0.36em] text-[var(--muted)]">
                          Northern Lights
                        </div>
                        <h3 className="text-5xl font-semibold leading-tight text-white md:text-6xl">Limitless Nights</h3>
                        <p className="mx-auto mt-8 max-w-2xl text-lg leading-9 text-white/75 md:text-xl">
                          Some moments remind you how small you are... and how limitless life can become. The sky became a theater, and the soul remembered it was made for wonder.
                        </p>
                        <div className="mt-16 space-y-4 rounded-[2rem] border border-white/10 bg-black/60 px-8 py-8 text-left backdrop-blur-xl">
                          <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent)]/80">Emotional climax</p>
                          <p className="text-2xl font-semibold leading-tight text-[var(--text)]">"The journey is not measured in miles, but in the quiet moments when the horizon feels infinite."</p>
                          <p className="text-[var(--muted)]">A slow zoom, soft starlight, and the aurora overhead make this the place where the story truly lands.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                    <div>
                      <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
                        {section.location}
                      </div>
                      <h3 className="text-4xl font-semibold leading-tight text-[var(--text)] md:text-5xl">{section.title}</h3>
                      <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">{section.copy}</p>
                    </div>
                    <div className={section.image === 'paris' ? 'relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[#09090B] shadow-lg transition duration-500 hover:-translate-y-1 hover:shadow-glow' : 'relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-lg transition duration-500 hover:-translate-y-1 hover:shadow-glow'}>
                      {section.image === 'paris' ? (
                        <div className="relative h-[420px] w-full overflow-hidden bg-[#09090B]">
                          <div className="absolute inset-0 opacity-30">
                            <img src={locations[section.image]} alt="" className="h-full w-full object-cover blur-3xl" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/70 to-transparent" />
                          </div>
                          <div className="relative flex h-full items-center justify-center px-6 py-6">
                            <img src={locations[section.image]} alt={section.title} className="max-h-full w-full object-contain object-center" />
                          </div>
                        </div>
                      ) : (
                        <img src={locations[section.image]} alt={section.title} className="h-[420px] w-full object-cover object-center" />
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
