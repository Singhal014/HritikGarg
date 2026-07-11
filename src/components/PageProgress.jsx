import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageProgress() {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('[data-page-hero]');
    if (!hero) return;

    const updateProgress = () => {
      const rect = hero.getBoundingClientRect();
      const heroBottom = rect.bottom + window.scrollY;
      const scrolled = window.scrollY;
      const show = scrolled >= heroBottom - 120;
      setVisible(show);

      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const value = documentHeight > 0 ? Math.min(100, Math.max(0, (scrolled / documentHeight) * 100)) : 0;
      setProgress(value);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    return () => window.removeEventListener('scroll', updateProgress);
  }, [location.pathname]);

  return (
    <div
      className={`fixed inset-x-0 z-40 pointer-events-none transition-all duration-500 ${visible ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'}`}
      style={{ top: '4rem' }}
    >
      <div className="mx-auto hidden w-full max-w-7xl px-6 md:block">
        <div className="h-1 overflow-hidden rounded-full bg-[rgba(255,255,255,0.08)] shadow-[0_0_15px_rgba(0,0,0,0.04)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
