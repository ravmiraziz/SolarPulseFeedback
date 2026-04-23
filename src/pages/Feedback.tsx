import React, { useState } from 'react';
import { Camera, Send, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Feedback() {
  const { t } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: 'study', label: t('catStudy') },
    { id: 'food', label: t('catFood') },
    { id: 'tech', label: t('catTech') },
    { id: 'other', label: t('catOther') }
  ];

  return (
    <main className="pt-24 px-6 max-w-2xl mx-auto pb-32">
      {/* Hero Section / Context */}
      <section className="mb-12">
        <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-3">
          {t('feedbackTitle')}
        </h2>
        <p className="text-on-surface-variant text-lg leading-relaxed">
          {t('feedbackSubtitle')}
        </p>
      </section>

      {/* Feedback Form */}
      <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
        {/* Category Selection */}
        <div className="space-y-4">
          <label className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {t('category')}
          </label>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-primary/10 text-primary ring-1 ring-primary/30'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Message Area */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <label className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {t('messageContent')}
            </label>
            <span className="text-[10px] font-label text-on-surface-variant/60 uppercase tracking-widest">
              {t('minWords')}
            </span>
          </div>
          <div className="relative group">
            <textarea
              className="w-full glass-card rounded-2xl border-0 ring-1 ring-outline-variant/15 focus:ring-primary/60 transition-all duration-500 p-6 text-on-surface placeholder:text-on-surface-variant/40 resize-none bg-transparent"
              placeholder={t('placeholder')}
              rows={8}
            ></textarea>
            <div className="absolute inset-0 rounded-2xl pointer-events-none group-focus-within:bg-primary/5 transition-colors duration-500"></div>
          </div>
        </div>

        {/* Attachment Section */}
        <div className="space-y-4">
          <label className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {t('attachFile')}
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              className="flex items-center justify-center gap-3 glass-card py-6 rounded-2xl ring-1 ring-outline-variant/15 hover:ring-primary/40 transition-all group"
            >
              <Camera className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium text-on-surface-variant">{t('uploadImage')}</span>
            </button>
            <div className="hidden md:flex flex-col justify-center px-4">
              <p className="text-[11px] text-on-surface-variant/70 leading-tight">
                {t('maxSize')}
              </p>
            </div>
          </div>
        </div>

        {/* Submit Action */}
        <div className="pt-6">
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#4cd6ff] to-[#00abd1] py-4 rounded-2xl font-headline font-bold text-on-primary-fixed tracking-wide shadow-[0_12px_24px_rgba(76,214,255,0.25)] hover:shadow-[0_16px_32px_rgba(76,214,255,0.4)] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
          >
            {t('send')}
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Aesthetic Card Decoration */}
      <div className="mt-20 glass-card rounded-[32px] p-8 ring-1 ring-outline-variant/10 overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="h-16 w-16 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h4 className="font-headline font-bold text-on-surface text-lg">{t('privacy')}</h4>
            <p className="text-on-surface-variant text-sm mt-1 leading-relaxed">
              {t('privacyDesc')}
            </p>
          </div>
        </div>
        {/* Decorative Background Element */}
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-[-1]"></div>
      <div className="fixed bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-secondary-container/20 blur-[100px] rounded-full pointer-events-none z-[-1]"></div>
    </main>
  );
}
