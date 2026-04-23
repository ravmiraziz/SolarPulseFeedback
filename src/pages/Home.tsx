import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Lightbulb, AlertTriangle, AlertOctagon, History, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Home() {
  const { t, user } = useAppContext();

  return (
    <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto w-full space-y-8">
      {/* Welcome Hero Section */}
      <section className="relative overflow-hidden rounded-[32px] p-8 glass-card border border-primary/10">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-[80px] rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/10 blur-[80px] rounded-full"></div>
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase font-headline">
              {t('welcome')} {user?.first_name}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-headline leading-tight tracking-tight text-on-surface">
            {t('title').split('xush kelibsiz!')[0]}
            <span className="text-primary">xush kelibsiz!</span>
          </h1>
          <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-md">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Main Actions: Bento-style layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Suggestion Button */}
        <Link 
          to="/feedback?type=suggestion"
          className="group relative flex flex-col items-start justify-between p-6 h-48 rounded-[24px] bg-primary-container border border-primary/20 overflow-hidden transition-all duration-300 active:scale-[0.98] hover:shadow-[0_0_40px_rgba(76,214,255,0.15)]"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
            <Sun className="w-8 h-8" />
          </div>
          <div className="text-left">
            <h3 className="text-xl font-bold font-headline text-primary-fixed">{t('suggestion')}</h3>
            <p className="text-xs text-primary/60 font-medium">{t('suggestionDesc')}</p>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Sun className="w-24 h-24" />
          </div>
        </Link>

        {/* Complaint Button */}
        <Link 
          to="/feedback?type=complaint"
          className="group relative flex flex-col items-start justify-between p-6 h-48 rounded-[24px] bg-error-container/40 border border-error/20 overflow-hidden transition-all duration-300 active:scale-[0.98] hover:shadow-[0_0_40px_rgba(255,180,171,0.1)]"
        >
          <div className="w-12 h-12 rounded-2xl bg-error/20 flex items-center justify-center text-error group-hover:scale-110 transition-transform duration-300">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div className="text-left">
            <h3 className="text-xl font-bold font-headline text-error">{t('complaint')}</h3>
            <p className="text-xs text-error/60 font-medium">{t('complaintDesc')}</p>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <AlertOctagon className="w-24 h-24" />
          </div>
        </Link>
      </div>

      {/* Secondary Info Card */}
      <Link 
        to="/requests"
        className="block glass-card rounded-[24px] p-6 border border-outline-variant/10 group hover:bg-surface-container-highest/50 transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-secondary">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-headline font-bold text-sm text-on-surface">{t('myRequests')}</h4>
              <p className="text-xs text-on-surface-variant">{t('lastUpdate')}</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
    </main>
  );
}
