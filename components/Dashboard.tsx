import React from 'react';
import { UserData } from '../types';
import { DAYS_CONTENT, TOTAL_DAYS } from '../constants';
import { LockIcon, CheckCircleIcon, PlayCircleIcon, Calendar } from 'lucide-react';

interface DashboardProps {
  user: UserData;
  onSelectDay: (day: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onSelectDay }) => {
  const progressPercentage = Math.round((user.completedDays.length / TOTAL_DAYS) * 100);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Top Section */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-900 text-white px-6 pt-12 pb-28 rounded-b-[3rem] shadow-2xl relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-64 h-64 bg-brand-700/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-accent-500/10 rounded-full blur-2xl"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">Olá, {user.name}</h1>
            <span className="bg-brand-800/50 p-2 rounded-lg border border-brand-700/50">
              <Calendar className="text-brand-200 w-6 h-6" />
            </span>
          </div>
          <p className="text-brand-100 text-sm mb-8 font-medium opacity-90">
            {user.mode === 'COUPLE' ? 'Jornada em Casal' : 'Jornada Individual'}
          </p>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 flex items-center gap-5 border border-white/20 shadow-lg">
            <div className="flex-1">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2 text-brand-50">
                <span>Progresso da Restauração</span>
                <span>{progressPercentage}%</span>
              </div>
              <div className="w-full bg-brand-950/40 rounded-full h-4 shadow-inner border border-white/5">
                <div 
                  className="bg-gradient-to-r from-accent-400 to-accent-500 h-4 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <p className="text-xs text-brand-200 mt-3 font-medium">
                {user.completedDays.length} de {TOTAL_DAYS} dias concluídos
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Days List */}
      <div className="px-4 -mt-20 relative z-20">
        <div className="max-w-3xl mx-auto space-y-4">
          {DAYS_CONTENT.map((day) => {
            const isCompleted = user.completedDays.includes(day.dayNumber);
            const isLocked = !isCompleted && day.dayNumber > (Math.max(0, ...user.completedDays) + 1);
            const isCurrent = !isCompleted && !isLocked;

            return (
              <button
                key={day.dayNumber}
                onClick={() => !isLocked && onSelectDay(day.dayNumber)}
                disabled={isLocked}
                className={`w-full relative overflow-hidden rounded-xl p-6 flex items-center gap-5 transition-all duration-300 group ${
                  isLocked 
                    ? 'bg-slate-100 border border-slate-200 opacity-70 cursor-not-allowed grayscale' 
                    : 'bg-white border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1'
                } ${isCurrent ? 'ring-2 ring-accent-400 ring-offset-2 shadow-lg' : ''}`}
              >
                {/* Current Day Highlight Line */}
                {isCurrent && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-accent-500"></div>}

                {/* Status Icon */}
                <div className={`shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm transition-colors ${
                  isCompleted ? 'bg-green-100 text-green-600' :
                  isLocked ? 'bg-slate-200 text-slate-400' :
                  'bg-brand-50 text-brand-600 group-hover:bg-brand-100'
                }`}>
                  {isCompleted ? <CheckCircleIcon size={24} strokeWidth={2.5} /> :
                   isLocked ? <LockIcon size={24} /> :
                   <PlayCircleIcon size={24} fill="currentColor" className="text-accent-500/20 stroke-accent-600" />}
                </div>

                {/* Content */}
                <div className="text-left flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-extrabold uppercase tracking-widest ${
                      isCurrent ? 'text-accent-600' : isLocked ? 'text-slate-400' : 'text-brand-500'
                    }`}>
                      Dia {day.dayNumber}
                    </span>
                    {isCurrent && <span className="bg-accent-100 text-accent-800 text-[10px] font-bold px-2 py-0.5 rounded-full">HOJE</span>}
                  </div>
                  <h3 className={`font-serif font-bold text-lg md:text-xl leading-tight ${isLocked ? 'text-slate-500' : 'text-slate-800'}`}>
                    {day.title}
                  </h3>
                </div>

                {/* Chevron/Arrow (Visual Cue) */}
                {!isLocked && (
                    <div className="text-slate-300 group-hover:text-brand-500 transition-colors group-hover:translate-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      <footer className="text-center text-slate-400 text-sm py-12 px-6 font-medium">
        <p>Lembre-se: Deus não desiste de você.</p>
      </footer>
    </div>
  );
};

export default Dashboard;