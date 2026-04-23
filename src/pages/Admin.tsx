import React from 'react';
import { Plus, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Admin() {
  const { t } = useAppContext();

  return (
    <main className="safe-pt safe-px max-w-7xl mx-auto space-y-10 safe-pb">
      {/* Hero Welcome */}
      <section>
        <h2 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface">
          {t('consoleOverview')}
        </h2>
        <p className="font-label text-on-surface-variant text-sm mt-1">
          {t('consoleDesc')}
        </p>
      </section>

      {/* Quick Stats Grid: Bento Style */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="glass-card p-5 rounded-xl border border-outline-variant/15 flex flex-col justify-between h-32">
          <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
            {t('allRequests')}
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold text-primary">1,284</span>
            <span className="text-[10px] text-primary/60 font-medium">+12%</span>
          </div>
        </div>
        <div className="glass-card p-5 rounded-xl border border-outline-variant/15 flex flex-col justify-between h-32">
          <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
            {t('resolved')}
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold text-tertiary">942</span>
            <span className="text-[10px] text-tertiary/60 font-medium">82%</span>
          </div>
        </div>
        <div className="glass-card p-5 rounded-xl border border-outline-variant/15 flex flex-col justify-between h-32">
          <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
            {t('pending')}
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold text-error">42</span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></span>
              <span className="text-[10px] text-error/60 font-medium">{t('urgentTickets')}</span>
            </div>
          </div>
        </div>
        <div className="glass-card p-5 rounded-xl border border-outline-variant/15 flex flex-col justify-between h-32">
          <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
            {t('totalCustomers')}
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold text-on-surface">5,802</span>
            <span className="text-[10px] text-on-surface-variant/60 font-medium">{t('activeToday')}</span>
          </div>
        </div>
        <div className="glass-card p-5 rounded-xl border border-outline-variant/15 flex flex-col justify-between h-32">
          <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
            {t('avgRating')}
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold text-primary-fixed">4.8/5</span>
            <span className="text-[10px] text-primary-fixed/60 font-medium">{t('ratingDesc')}</span>
          </div>
        </div>
        <div className="glass-card p-5 rounded-xl border border-outline-variant/15 flex flex-col justify-between h-32">
          <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
            {t('successRate')}
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold text-secondary">98%</span>
            <span className="text-[10px] text-secondary/60 font-medium">{t('successDesc')}</span>
          </div>
        </div>
      </section>

      {/* Analytics & Staff: Asymmetric Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Performance Analytics (Visual Chart Simulation) */}
        <section className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="font-headline text-lg font-bold">{t('complaintCategories')}</h3>
              <p className="font-label text-xs text-on-surface-variant">Volume distribution by topic</p>
            </div>
            <button className="text-primary text-xs font-semibold hover:underline">
              {t('viewReport')}
            </button>
          </div>
          <div className="glass-card p-8 rounded-xl border border-outline-variant/15 min-h-[320px] flex items-center justify-center">
            <div className="relative w-64 h-64">
              {/* Simulated Pie Chart with CSS Gradients */}
              <div 
                className="w-full h-full rounded-full border-[16px] border-surface-container-highest flex items-center justify-center relative" 
                style={{ background: 'conic-gradient(#4cd6ff 0% 45%, #e9c083 45% 70%, #ffb4ab 70% 85%, #334a6d 85% 100%)' }}
              >
                <div className="absolute inset-0 rounded-full border-[16px] border-surface/40 backdrop-blur-sm"></div>
                <div className="z-10 bg-surface w-32 h-32 rounded-full flex flex-col items-center justify-center shadow-inner">
                  <span className="text-xs text-on-surface-variant font-medium">{t('volume')}</span>
                  <span className="font-headline text-2xl font-bold">{t('high')}</span>
                </div>
              </div>
            </div>
            <div className="ml-10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-sm bg-primary"></div>
                <span className="text-xs font-medium">{t('catStudyPerc')}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-sm bg-tertiary"></div>
                <span className="text-xs font-medium">{t('catFoodPerc')}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-sm bg-error"></div>
                <span className="text-xs font-medium">{t('catTechPerc')}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-sm bg-secondary-container"></div>
                <span className="text-xs font-medium">{t('catOtherPerc')}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Staff Performance Section */}
        <section className="lg:col-span-5 space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="font-headline text-lg font-bold">{t('staffActivity')}</h3>
              <p className="font-label text-xs text-on-surface-variant">Average response times</p>
            </div>
          </div>
          <div className="space-y-3">
            {/* Staff Item */}
            <div className="glass-card p-4 rounded-xl border border-outline-variant/5 flex items-center justify-between hover:bg-surface-container-highest/60 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Alex Rivera" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-surface rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-headline text-sm font-semibold">Alex Rivera</h4>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">{t('seniorMod')}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-headline text-sm font-bold text-primary">4.2m</span>
                <p className="text-[10px] text-on-surface-variant">{t('avgResponse')}</p>
              </div>
            </div>

            {/* Staff Item */}
            <div className="glass-card p-4 rounded-xl border border-outline-variant/5 flex items-center justify-between hover:bg-surface-container-highest/60 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Sarah Chen" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-surface rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-headline text-sm font-semibold">Sarah Chen</h4>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">{t('supportLead')}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-headline text-sm font-bold text-primary">2.8m</span>
                <p className="text-[10px] text-on-surface-variant">{t('avgResponse')}</p>
              </div>
            </div>

            {/* Staff Item */}
            <div className="glass-card p-4 rounded-xl border border-outline-variant/5 flex items-center justify-between hover:bg-surface-container-highest/60 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center">
                    <User className="w-6 h-6 text-on-surface-variant" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-tertiary border-2 border-surface rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-headline text-sm font-semibold">Jordan Smith</h4>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">{t('juniorAgent')}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-headline text-sm font-bold text-primary">12.5m</span>
                <p className="text-[10px] text-on-surface-variant">{t('avgResponse')}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Recent Logs - Responsive Card List instead of Table */}
      <section className="space-y-6">
        <div>
          <h3 className="font-headline text-lg font-bold">{t('systemPulse')}</h3>
          <p className="font-label text-xs text-on-surface-variant">Latest administrative actions</p>
        </div>
        <div className="space-y-3">
          {/* Log 1 */}
          <div className="glass-card p-4 rounded-xl border border-outline-variant/15 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-headline text-sm font-bold text-on-surface">{t('userBlocked')}</h4>
                <p className="text-xs text-on-surface-variant">Alex Rivera</p>
              </div>
              <span className="bg-error-container/20 text-error px-2 py-0.5 rounded text-[10px] font-bold">{t('urgent')}</span>
            </div>
            <div className="text-right text-[10px] text-on-surface-variant">2 {t('minsAgo')}</div>
          </div>
          {/* Log 2 */}
          <div className="glass-card p-4 rounded-xl border border-outline-variant/15 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-headline text-sm font-bold text-on-surface">{t('broadcastSent')}</h4>
                <p className="text-xs text-on-surface-variant">System Auth</p>
              </div>
              <span className="bg-primary-container/20 text-primary px-2 py-0.5 rounded text-[10px] font-bold">{t('success')}</span>
            </div>
            <div className="text-right text-[10px] text-on-surface-variant">14 {t('minsAgo')}</div>
          </div>
          {/* Log 3 */}
          <div className="glass-card p-4 rounded-xl border border-outline-variant/15 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-headline text-sm font-bold text-on-surface">{t('tierUpdated')}</h4>
                <p className="text-xs text-on-surface-variant">Sarah Chen</p>
              </div>
              <span className="bg-tertiary-container/20 text-tertiary px-2 py-0.5 rounded text-[10px] font-bold">{t('pendingStatus')}</span>
            </div>
            <div className="text-right text-[10px] text-on-surface-variant">1 {t('hoursAgo')}</div>
          </div>
        </div>
      </section>

      {/* FAB for Quick Admin Action */}
      <button className="fixed bottom-28 right-6 w-14 h-14 bg-gradient-to-br from-primary to-on-primary-container rounded-full flex items-center justify-center shadow-[0_0_24px_rgba(76,214,255,0.4)] active:scale-90 duration-300 z-40">
        <Plus className="w-8 h-8 text-on-primary font-bold" />
      </button>
    </main>
  );
}
