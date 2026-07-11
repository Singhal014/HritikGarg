import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar({ onLanguageToggle, theme, toggleTheme }) {
  const { t } = useTranslation();
  const location = useLocation();

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/journey', label: t('nav.journey') },
    { to: '/beyond', label: t('nav.beyond') },
    { to: '/next', label: t('nav.next') }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] backdrop-blur-2xl bg-[var(--surface-soft)] shadow-glow">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 text-sm md:px-10">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-semibold tracking-[0.24em] text-[var(--text)] uppercase">
            Hritik
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors duration-300 ${location.pathname === link.to ? 'text-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--text)]'}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            onClick={onLanguageToggle}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs uppercase tracking-[0.24em] text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            aria-label="Toggle language"
          >
            <Globe size={14} />
            {t('nav.language')}
          </button>
        </div>
      </div>
    </header>
  );
}
