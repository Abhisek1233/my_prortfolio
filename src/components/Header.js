import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDarkMode } from '../contexts/DarkModeContext';
import pdf from '../resume.pdf';
import { EDITORIAL_EASE } from '../utils/animations';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [fallbackProgress, setFallbackProgress] = useState(0);
  const [supportsScrollTimeline, setSupportsScrollTimeline] = useState(true);
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    const supported =
      typeof window !== 'undefined' &&
      window.CSS?.supports?.('animation-timeline', 'scroll()');
    setSupportsScrollTimeline(Boolean(supported));

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      if (!supported) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        setFallbackProgress(scrollable > 0 ? Math.min(1, y / scrollable) : 0);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = pdf;
    link.download = 'Abhisek_Behera_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 right-0 h-[3px] z-50 scroll-progress-bar ${
          supportsScrollTimeline ? 'scroll-progress-bar-native' : ''
        }`}
        style={
          supportsScrollTimeline
            ? undefined
            : { transform: `scaleX(${fallbackProgress})` }
        }
      />

      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'liquid-glass shadow-glass-light dark:shadow-glass-dark'
              : 'bg-white/45 dark:bg-ocean-900/45 backdrop-blur-md border border-sky-200/40 dark:border-sky-400/15'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl pr-2"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white font-display font-bold text-sm flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
              AB
            </span>
            <span className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-sky-50 tracking-tight">
              Abhisek<span className="text-sky-600 dark:text-emerald-400">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-xl transition-colors duration-200 ${
                    isActive
                      ? 'text-sky-700 dark:text-sky-200'
                      : 'text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-xl bg-sky-100/85 dark:bg-sky-400/15 border border-sky-300/50 dark:border-sky-400/25 -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 dark:text-sky-100 hover:bg-sky-100/70 dark:hover:bg-sky-400/15 border border-transparent hover:border-sky-200/70 dark:hover:border-sky-400/25 transition-colors duration-200"
              aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              onClick={downloadResume}
              className="liquid-btn-primary px-4 py-2 text-sm"
              aria-label="Download Resume PDF"
            >
              <Download size={16} />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 dark:text-sky-100 hover:bg-sky-100/70 dark:hover:bg-sky-400/15 transition-colors"
              aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 dark:text-sky-100 hover:bg-sky-100/70 dark:hover:bg-sky-400/15 transition-colors"
            >
              {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="md:hidden liquid-glass rounded-2xl mt-2 p-3 shadow-glass-light dark:shadow-glass-dark"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-sky-100/80 dark:bg-sky-400/15 text-sky-800 dark:text-sky-200'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-sky-400/10'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={downloadResume}
                  className="liquid-btn-primary mt-2 px-4 py-2.5 text-sm w-full"
                >
                  <Download size={16} />
                  <span>Download Resume</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
