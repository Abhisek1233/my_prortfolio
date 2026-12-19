import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DarkModeContext = createContext();

export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  if (!context) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  return context;
};

const getSystemPrefersDark = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-color-scheme: dark)').matches;

const getInitialScheme = () => {
  try {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') return stored;
    const legacy = localStorage.getItem('darkMode');
    if (legacy === 'true') return 'dark';
    if (legacy === 'false') return 'light';
  } catch (e) {
    // Ignore storage access errors
  }
  return 'system';
};

export const DarkModeProvider = ({ children }) => {
  const [schemePreference, setSchemePreference] = useState(getInitialScheme);
  const [systemDark, setSystemDark] = useState(getSystemPrefersDark);

  const isDarkMode =
    schemePreference === 'dark' ||
    (schemePreference === 'system' && systemDark);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event) => {
      setSystemDark(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.content = schemePreference === 'system' ? 'light dark' : schemePreference;
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.content = isDarkMode ? '#05111c' : '#f6fbff';
    }
  }, [isDarkMode, schemePreference]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === 'color-scheme') {
        setSchemePreference(
          event.newValue === 'light' || event.newValue === 'dark'
            ? event.newValue
            : 'system'
        );
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleDarkMode = useCallback(() => {
    const target = isDarkMode ? 'light' : 'dark';
    const currentSystem = getSystemPrefersDark() ? 'dark' : 'light';
    const nextPreference = target === currentSystem ? 'system' : target;

    setSchemePreference(nextPreference);
    try {
      if (nextPreference === 'system') {
        localStorage.removeItem('color-scheme');
      } else {
        localStorage.setItem('color-scheme', nextPreference);
      }
      localStorage.removeItem('darkMode');
    } catch (e) {
      // Ignore storage access errors
    }
  }, [isDarkMode]);

  return (
    <DarkModeContext.Provider
      value={{ isDarkMode, schemePreference, toggleDarkMode }}
    >
      {children}
    </DarkModeContext.Provider>
  );
};
