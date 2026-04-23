import React from 'react';
import { Calendar, ArrowRight, FileClock, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Requests() {
  const { t } = useAppContext();

  // Mock data for demonstration
  const requests = [
    {
      id: 1,
      title: "Matematika kursi uchun ariza",
      date: "12-Iyun, 2024",
      status: "new",
      statusLabel: t('statusNew'),
      tutorImg: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 2,
      title: "To'lov masalasida texnik yordam",
      date: "10-Iyun, 2024",
      status: "pending",
      statusLabel: t('statusInProgress'),
      message: "Operator javobini kuting..."
    },
    {
      id: 3,
      title: "Ingliz tili darajasini aniqlash",
      date: "05-Iyun, 2024",
      status: "closed",
      statusLabel: t('statusClosed'),
      message: "Natija: B2 Upper Intermediate"
    }
  ];

  return (
    <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto">
      {/* Editorial Header Section */}
      <section className="mb-10">
        <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-2">
          {t('myRequests')}
        </h2>
        <p className="font-label text-sm text-on-surface-variant tracking-wide uppercase">
          {t('requestsHistory')}
        </p>
      </section>

      {/* List of Requests */}
      <div className="space-y-4">
        {requests.length > 0 ? (
          requests.map((req) => (
            <div 
              key={req.id} 
              className={`glass-card ghost-border rounded-xl p-5 flex flex-col gap-4 group hover:bg-surface-container-highest/50 transition-all duration-300 ${req.status === 'closed' ? 'opacity-80' : ''}`}
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-headline font-bold text-lg text-on-surface">{req.title}</h3>
                  <p className="text-xs text-on-surface-variant flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {req.date}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                  req.status === 'new' ? 'bg-primary-container text-on-primary-container' :
                  req.status === 'pending' ? 'bg-tertiary-container text-on-tertiary-container' :
                  'bg-surface-container-highest text-on-surface-variant'
                }`}>
                  {req.statusLabel}
                </span>
              </div>
              <div className="flex items-center justify-between mt-2">
                {req.tutorImg ? (
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full border-2 border-surface-container overflow-hidden">
                      <img className="w-full h-full object-cover" src={req.tutorImg} alt="Tutor" />
                    </div>
                  </div>
                ) : (
                  <div className={`text-sm ${req.status === 'pending' ? 'text-on-surface-variant italic' : 'text-on-surface-variant'}`}>
                    {req.message}
                  </div>
                )}
                <button className="text-primary text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  {t('details')} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 mb-6 rounded-full bg-surface-container-low flex items-center justify-center">
              <FileClock className="w-12 h-12 text-on-surface-variant/30" />
            </div>
            <h3 className="text-xl font-headline font-bold text-on-surface mb-2">{t('emptyRequests')}</h3>
            <p className="text-on-surface-variant max-w-[240px] text-sm leading-relaxed">
              {t('emptyRequestsDesc')}
            </p>
            <Link 
              to="/feedback"
              className="mt-8 bg-gradient-to-r from-primary to-on-primary-container text-on-primary font-bold px-8 py-3 rounded-xl shadow-[0_0_24px_rgba(76,214,255,0.15)] active:scale-95 transition-all inline-block"
            >
              {t('newRequest')}
            </Link>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-28 right-6 z-40">
        <Link 
          to="/feedback"
          className="w-14 h-14 bg-gradient-to-br from-primary to-on-primary-container rounded-2xl flex items-center justify-center shadow-[0_8px_24px_rgba(76,214,255,0.3)] active:scale-90 transition-transform duration-200"
        >
          <Plus className="w-8 h-8 text-on-primary" />
        </Link>
      </div>
    </main>
  );
}
