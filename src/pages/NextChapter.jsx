import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Mail, Linkedin, Instagram } from 'lucide-react';

export default function NextChapter() {
  const { t } = useTranslation();

  return (
    <section data-page-hero className="next-chapter-hero relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <div className="absolute inset-0 pointer-events-none" />
      <div className="absolute inset-0 bg-nextchapter-overlay" />
      <div className="absolute inset-0 next-chapter-decor" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 md:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mx-auto w-full max-w-4xl rounded-[3rem] border border-[var(--border)] bg-[var(--surface)]/95 p-10 shadow-glow backdrop-blur-3xl"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[var(--nextchapter-card)] p-12 shadow-xl">
            <div className="absolute inset-0 bg-[var(--nextchapter-card-fade)] opacity-55" />
            <div className="absolute inset-0 bg-[var(--nextchapter-card-shadow)] mix-blend-mode:multiply" />

            <div className="relative grid gap-10 text-left">
              <p className="text-sm uppercase tracking-[0.45em] text-[var(--muted)]">The final chapter</p>
              <h1 className="max-w-4xl text-[clamp(3rem,6vw,5rem)] font-serif leading-tight text-[var(--text)]">
                The story does not end here. It becomes the memory you carry onward.
              </h1>
              <p className="max-w-2xl text-lg leading-9 text-[var(--muted)] md:text-xl">
                A cinematic conclusion that invites the viewer to linger, feel the journey and step softly into what comes next.
              </p>
              <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 text-left text-[var(--muted)] backdrop-blur-xl shadow-card">
                <p className="text-sm uppercase tracking-[0.35em] text-[var(--accent)]/80">Conclusion</p>
                <p className="mt-4 text-base leading-8 text-[var(--text)]/88">
                  Every destination gathered meaning, every challenge shaped clarity. The journey is not a portfolio; it is an emotion carried into the next horizon.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {[
                  { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/hritik-garg-b06214192?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
                  { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/hritik_agarwal__?utm_source=qr' },
                  { label: 'Email', icon: Mail, href: 'mailto:Hritikgarg@imthyderabad.edu.in' }
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="inline-flex items-center justify-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-4 text-sm font-medium text-[var(--text)] transition duration-300 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]"
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
