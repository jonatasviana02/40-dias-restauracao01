import React from 'react';

interface DisclaimerModalProps {
  onAccept: () => void;
}

const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ onAccept }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 md:p-8 border-t-4 border-brand-600">
        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">Importante: Leia com Atenção</h2>
        
        <div className="space-y-4 text-slate-600 text-sm md:text-base overflow-y-auto max-h-[60vh]">
          <p className="font-medium text-slate-800">
            Este aplicativo é um guia devocional e NÃO substitui acompanhamento pastoral, psicológico, médico ou jurídico.
          </p>
          
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r">
            <p className="text-red-800 font-bold">Atenção:</p>
            <p className="text-red-700 mt-1">
              Em casos de violência física ou emocional, abuso, dependência química grave ou qualquer situação de risco, busque IMEDIATAMENTE ajuda profissional, pastoral e/ou as autoridades competentes.
            </p>
          </div>

          <p>
            Este app não garante que seu casamento será restaurado em 40 dias. Ele é um convite para caminhar com Deus, tratar o seu coração e, se for possível e seguro, buscar restauração.
          </p>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={onAccept}
            className="w-full md:w-auto bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md"
          >
            Li, entendi e aceito continuar
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerModal;