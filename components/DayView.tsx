import React, { useState, useEffect } from 'react';
import { DayContent, JournalEntry, AppMode } from '../types';
import { getPersonalizedReflection } from '../services/geminiService';
import { ChevronLeftIcon, SparklesIcon, Quote, PenLine, BookOpen, CheckSquare } from 'lucide-react';

interface DayViewProps {
  content: DayContent;
  userMode: AppMode;
  savedJournal?: JournalEntry;
  onSaveJournal: (entry: JournalEntry) => void;
  onBack: () => void;
}

const DayView: React.FC<DayViewProps> = ({ content, userMode, savedJournal, onSaveJournal, onBack }) => {
  const [actionText, setActionText] = useState(savedJournal?.action || '');
  const [feelingText, setFeelingText] = useState(savedJournal?.feeling || '');
  const [aiResponse, setAiResponse] = useState(savedJournal?.aiResponse || '');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [isComplete, setIsComplete] = useState(!!savedJournal);

  useEffect(() => {
    // Logic preserved from parent
  }, [actionText, feelingText]);

  const handleCompleteDay = () => {
    const entry: JournalEntry = {
      action: actionText,
      feeling: feelingText,
      aiResponse: aiResponse,
      completedAt: savedJournal?.completedAt || new Date().toISOString()
    };
    onSaveJournal(entry);
    setIsComplete(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAi = async () => {
    if (!feelingText || !actionText) return;
    setIsLoadingAi(true);
    
    const journalContext = `O que fiz: ${actionText}. O que senti: ${feelingText}`;
    
    const response = await getPersonalizedReflection(
      content.dayNumber,
      content.title,
      journalContext,
      userMode
    );
    
    setAiResponse(response);
    setIsLoadingAi(false);
    
    const entry: JournalEntry = {
      action: actionText,
      feeling: feelingText,
      aiResponse: response,
      completedAt: savedJournal?.completedAt || new Date().toISOString()
    };
    onSaveJournal(entry);
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Navigation */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 border-b border-slate-100 px-4 py-3 flex items-center justify-between shadow-sm">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors">
          <ChevronLeftIcon size={24} />
        </button>
        <h2 className="font-serif font-bold text-lg text-brand-900">Dia {content.dayNumber}</h2>
        <div className="w-10"></div> {/* Spacer for center alignment */}
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Hero / Header Content */}
        <header className="px-6 pt-8 pb-6 text-center bg-gradient-to-b from-slate-50 to-white">
          <span className="inline-block px-4 py-1.5 bg-brand-100 text-brand-800 text-xs font-extrabold uppercase tracking-widest rounded-full mb-4 shadow-sm">
            Devocional Diário
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-brand-900 leading-tight mb-2">
            {content.title}
          </h1>
          <div className="h-1 w-24 bg-accent-400 mx-auto rounded-full mt-4"></div>
        </header>

        <div className="px-5 md:px-10 space-y-10">
          
          {/* Verse Card - More visually appealing */}
          <div className="relative mt-4 group">
            <div className="absolute -left-2 top-0 text-brand-100 group-hover:text-brand-200 transition-colors">
              <Quote size={60} strokeWidth={0} fill="currentColor" />
            </div>
            <div className="relative bg-slate-50 border-r-4 border-brand-500 rounded-l-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <p className="font-serif italic text-xl text-slate-800 mb-4 leading-relaxed relative z-10">
                "{content.verse}"
              </p>
              <p className="text-sm font-bold text-brand-600 uppercase tracking-wide flex items-center gap-2">
                <BookOpen size={14} />
                {content.verseReference}
              </p>
            </div>
          </div>

          {/* Devotional Text */}
          <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed">
            {content.devotional.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="mb-6 text-justify first-letter:text-3xl first-letter:font-serif first-letter:text-brand-800 first-letter:mr-1 first-letter:float-left">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Challenge Section - THE REQUESTED "BOX" */}
          <div className="relative mt-12">
            {/* Decorative offset background */}
            <div className="absolute inset-0 bg-accent-200 transform translate-x-2 translate-y-2 rounded-2xl"></div>
            
            <div className="relative bg-accent-50 rounded-2xl border-2 border-accent-200 p-6 md:p-8 shadow-lg">
              <div className="absolute -top-5 left-6 bg-accent-500 text-white px-4 py-2 rounded-lg shadow-md flex items-center gap-2 font-bold text-sm uppercase tracking-wider">
                <CheckSquare size={18} />
                Desafio Prático
              </div>
              
              <div className="mt-4">
                <p className="text-lg font-medium text-slate-800 leading-relaxed">
                  {content.challenge}
                </p>
              </div>
            </div>
          </div>

          <hr className="border-slate-100 my-8" />

          {/* Journal Section */}
          <div className="space-y-8 pb-10">
            <div className="flex items-center gap-3 text-brand-900 mb-2">
              <div className="bg-brand-100 p-2 rounded-lg">
                <PenLine size={24} className="text-brand-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold">Seu Diário</h3>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-brand-200 transition-all overflow-hidden">
                <div className="bg-slate-50 px-4 py-2 border-b border-slate-100">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">O que fiz hoje</label>
                </div>
                <textarea
                  value={actionText}
                  onChange={(e) => setActionText(e.target.value)}
                  className="w-full p-4 outline-none min-h-[100px] text-slate-700 text-lg placeholder:text-slate-300 bg-transparent resize-none"
                  placeholder="Descreva sua ação prática..."
                  readOnly={isComplete && !!savedJournal} 
                />
              </div>
              
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-brand-200 transition-all overflow-hidden">
                <div className="bg-slate-50 px-4 py-2 border-b border-slate-100">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">O que senti / aprendi</label>
                </div>
                <textarea
                  value={feelingText}
                  onChange={(e) => setFeelingText(e.target.value)}
                  className="w-full p-4 outline-none min-h-[140px] text-slate-700 text-lg placeholder:text-slate-300 bg-transparent resize-none"
                  placeholder="Abra seu coração aqui..."
                  readOnly={isComplete && !!savedJournal}
                />
              </div>
            </div>

            {/* AI Section */}
            {!aiResponse && (
              <div className="mt-6 p-1">
                 <button
                  onClick={handleAskAi}
                  disabled={!actionText || !feelingText || isLoadingAi}
                  className="w-full group relative overflow-hidden rounded-xl bg-brand-800 px-8 py-4 text-white shadow-lg transition-all hover:bg-brand-900 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  <div className="relative flex items-center justify-center gap-3">
                    {isLoadingAi ? (
                      <span className="animate-pulse font-medium">Aguarde, estou lendo...</span>
                    ) : (
                      <>
                        <SparklesIcon className="text-accent-400" size={20} />
                        <span className="font-bold text-lg">Receber reflexão guiada</span>
                      </>
                    )}
                  </div>
                </button>
                <p className="text-xs text-slate-400 text-center mt-3">
                  A inteligência artificial oferece suporte devocional e não substitui ajuda humana.
                </p>
              </div>
            )}

            {aiResponse && (
              <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-6 md:p-8 mt-6 shadow-lg animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-purple-200 rounded-full blur-2xl opacity-50"></div>
                
                <h4 className="font-serif font-bold text-purple-900 mb-4 flex items-center gap-2 relative z-10 text-xl">
                  <div className="bg-purple-100 p-1.5 rounded-md">
                     <SparklesIcon size={20} className="text-purple-600" />
                  </div>
                  Reflexão para você
                </h4>
                <div className="prose prose-purple text-slate-700 whitespace-pre-wrap leading-relaxed relative z-10">
                  {aiResponse}
                </div>
              </div>
            )}
          </div>

          {/* Complete Button */}
          <div className="fixed bottom-6 left-0 right-0 px-6 flex justify-center z-30 pointer-events-none">
            <button
              onClick={handleCompleteDay}
              disabled={!actionText || !feelingText}
              className={`pointer-events-auto w-full max-w-md py-4 rounded-full shadow-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-95 border-2 ${
                isComplete 
                  ? 'bg-green-600 border-green-500 text-white cursor-default' 
                  : 'bg-brand-900 border-brand-700 text-white hover:bg-brand-800 disabled:bg-slate-300 disabled:border-slate-300 disabled:text-slate-500'
              }`}
            >
              {isComplete ? (
                <>
                  <CheckSquare size={20} /> Dia Concluído
                </>
              ) : "Concluir Leitura do Dia"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DayView;