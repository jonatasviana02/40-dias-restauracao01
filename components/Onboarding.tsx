import React, { useState } from 'react';
import { AppMode } from '../types';

interface OnboardingProps {
  onComplete: (name: string, mode: AppMode) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [mode, setMode] = useState<AppMode | null>(null);

  const handleStart = () => {
    if (name && mode) {
      onComplete(name, mode);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-brand-50 to-white px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-serif font-bold text-brand-900">Jornada de Restauração</h1>
          <p className="mt-2 text-slate-600">Um caminho de 40 dias de fé e recomeço.</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Como gostaria de ser chamado(a)?</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-4">Como você está fazendo esta jornada?</label>
            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={() => setMode(AppMode.SOLO)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  mode === AppMode.SOLO
                    ? 'border-brand-500 bg-brand-50 text-brand-900'
                    : 'border-slate-200 hover:border-brand-200 text-slate-600'
                }`}
              >
                <span className="font-bold block">Sozinho(a)</span>
                <span className="text-sm opacity-80">Estou lutando pelo meu casamento, mesmo sem a participação do meu cônjuge no momento.</span>
              </button>

              <button
                onClick={() => setMode(AppMode.COUPLE)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  mode === AppMode.COUPLE
                    ? 'border-brand-500 bg-brand-50 text-brand-900'
                    : 'border-slate-200 hover:border-brand-200 text-slate-600'
                }`}
              >
                <span className="font-bold block">Em Casal</span>
                <span className="text-sm opacity-80">Eu e meu cônjuge decidimos fazer essa jornada juntos.</span>
              </button>
            </div>
          </div>

          <button
            disabled={!name || !mode}
            onClick={handleStart}
            className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg shadow transition-colors"
          >
            Começar a Jornada
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;