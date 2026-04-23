import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { GraduationCap, Globe, Eye, Shield, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Layout() {
  const { language, setLanguage, theme, setTheme, t } = useAppContext();
  const location = useLocation();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const toggleLanguage = () => {
    const langs: ('uz' | 'ru' | 'en')[] = ['uz', 'ru', 'en'];
    const nextIndex = (langs.indexOf(language) + 1) % langs.length;
    setLanguage(langs[nextIndex]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background transition-colors duration-300">
      {/* TopAppBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl flex justify-between items-center safe-px safe-nav-top shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] dark:shadow-[0_8px_32px_0_rgba(76,214,255,0.15)] border-b border-outline-variant/20 transition-colors duration-300">
        <Link to="/" className="flex items-center gap-2">
          <Sun className="text-primary w-6 h-6" />
          <span className="text-xl font-bold tracking-tighter text-primary font-headline">SolarPulse</span>
        </Link>
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-1 text-on-surface/70 hover:bg-primary/10 transition-colors px-2 py-1 rounded-lg duration-200 active:scale-95"
          >
            <Globe className="w-4 h-4" />
            <span className="font-headline text-xs font-bold tracking-wider uppercase">{language}</span>
          </button>
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-primary border border-primary/20 overflow-hidden transition-colors duration-200 hover:bg-primary/10 active:scale-95"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="grow">
        <Outlet />
      </div>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center safe-px safe-nav-bottom bg-surface/90 backdrop-blur-2xl rounded-t-[24px] shadow-[0_-4px_24px_rgba(0,0,0,0.15)] dark:shadow-[0_-4px_24px_rgba(0,0,0,0.4)] transition-colors duration-300 border-t border-outline-variant/20">
        <Link 
          to="/" 
          className={`flex flex-col items-center justify-center rounded-xl px-6 py-2 transition-all active:scale-90 duration-300 ${
            location.pathname !== '/admin' 
              ? 'text-primary bg-primary/10' 
              : 'text-on-surface/50 hover:text-primary'
          }`}
        >
          <Eye className="w-6 h-6 mb-1" />
          <span className="font-body text-[10px] font-medium uppercase tracking-widest">{t('userView')}</span>
        </Link>
        <Link 
          to="/admin" 
          className={`flex flex-col items-center justify-center rounded-xl px-6 py-2 transition-all active:scale-90 duration-300 ${
            location.pathname === '/admin' 
              ? 'text-primary bg-primary/10' 
              : 'text-on-surface/50 hover:text-primary'
          }`}
        >
          <Shield className="w-6 h-6 mb-1" />
          <span className="font-body text-[10px] font-medium uppercase tracking-widest">{t('adminPanel')}</span>
        </Link>
      </nav>
    </div>
  );
}
