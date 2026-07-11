import { useEffect, useMemo, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Home from './pages/Home.jsx';
import Journey from './pages/Journey.jsx';
import Beyond from './pages/Beyond.jsx';
import NextChapter from './pages/NextChapter.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import PageProgress from './components/PageProgress.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

function App() {
  const { i18n } = useTranslation();
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const pageKey = useMemo(() => location.pathname + i18n.language, [location.pathname, i18n.language]);

  const handleLanguageToggle = () => {
    const next = i18n.language === 'en' ? 'fr' : 'en';
    i18n.changeLanguage(next);
  };

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)] transition-colors duration-500" data-theme={theme}>
      <ScrollToTop />
      <Navbar onLanguageToggle={handleLanguageToggle} theme={theme} toggleTheme={toggleTheme} />
      <PageProgress />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={pageKey}>
          <Route path="/" element={<Home />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/beyond" element={<Beyond />} />
          <Route path="/next" element={<NextChapter />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default App;
