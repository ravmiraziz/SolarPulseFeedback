import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations } from '../i18n/translations';

type Theme = 'light' | 'dark';
type Language = 'uz' | 'ru' | 'en';

interface User {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  user: User | null;
  t: (key: keyof typeof translations.uz) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });
  const [language, setLanguage] = useState<Language>('uz');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check Telegram WebApp
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      
      // Get user
      if (tg.initDataUnsafe?.user) {
        setUser(tg.initDataUnsafe.user as User);
      }
      
      // Get theme
      if (tg.colorScheme && !localStorage.getItem('theme')) {
        setTheme(tg.colorScheme as Theme);
      }
    } else {
      // Mock user for local dev
      setUser({
        id: 12345,
        first_name: "Test",
        last_name: "User",
        username: "testuser"
      });
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const t = (key: keyof typeof translations.uz) => {
    return translations[language][key] || translations.uz[key] || key;
  };

  return (
    <AppContext.Provider value={{ theme, setTheme, language, setLanguage, user, t }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        ready: () => void;
        expand: () => void;
        disableVerticalSwipes: () => void;
        close: () => void;
        BackButton: {
          show: () => void;
          hide: () => void;
          onClick: (cb: any) => void;
          offClick: (cb: any) => void;
        };
        initDataUnsafe?: {
          user?: any;
        };
        colorScheme?: string;
      };
    };
  }
}
