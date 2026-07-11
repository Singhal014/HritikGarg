import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const chapters = [
  { path: '/', number: '01', title: 'The Beginning' },
  { path: '/journey', number: '02', title: 'The Journey' },
  { path: '/beyond', number: '03', title: 'Beyond Borders' },
  { path: '/next', number: '04', title: 'The Next Chapter' }
];

export default function StoryNavigator() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activePath, setActivePath] = useState(location.pathname);

  useEffect(() => {
    setActivePath(location.pathname);
  }, [location.pathname]);

  return (
    <>
      <div className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 md:block">
        <div className="relative flex flex-col items-start gap-8 rounded-full px-4 py-6">
          <div className="absolute left-3 top-6 bottom-6 w-px bg-[var(--border)]" />
          {chapters.map((chapter) => {
            const isActive = chapter.path === activePath;
            const isCompleted = chapters.findIndex((item) => item.path === chapter.path) < chapters.findIndex((item) => item.path === activePath);
            return (
              <button
                key={chapter.path}
                type="button"
                onClick={() => {
                  if (location.pathname !== chapter.path) {
                    navigate(chapter.path);
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="relative z-10 flex items-center gap-3 text-left transition"
              >
                <span
                  className={`h-3.5 w-3.5 rounded-full border transition ${isActive ? 'border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_18px_rgba(212,175,55,0.22)]' : isCompleted ? 'border-[var(--accent)] bg-[var(--accent)]/90' : 'border-[var(--border)] bg-[var(--surface)]'}`}
                />
                <div>
                  <div className={`text-[0.65rem] uppercase tracking-[0.28em] ${isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}`}>{chapter.number}</div>
                  <div className={`text-sm font-semibold ${isActive ? 'text-[var(--text)]' : 'text-[var(--muted)]'}`}>{chapter.title}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 block bg-[var(--surface-soft)] px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 text-[0.62rem] uppercase tracking-[0.35em] text-[var(--muted)]">
          {chapters.map((chapter) => {
            const isActive = chapter.path === activePath;
            return (
              <button
                key={chapter.path}
                type="button"
                onClick={() => {
                  if (location.pathname !== chapter.path) {
                    navigate(chapter.path);
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`transition ${isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--text)]'}`}
              >
                <span className="block text-[0.65rem]">{chapter.number}</span>
                <span className="block text-[0.75rem] font-semibold leading-tight">{chapter.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
