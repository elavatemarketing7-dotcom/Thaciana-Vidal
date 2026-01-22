
import React from 'react';
import { motion } from 'framer-motion';
import { EXPERT_DATA } from '../constants';
import { CheckCircle, MessageCircle, ArrowRight, XCircle } from 'lucide-react';

interface QuizResultProps {
  quizData: any;
  onContinue: () => void;
}

const QuizResult: React.FC<QuizResultProps> = ({ quizData, onContinue }) => {
  const resultMessage = `Olá Dra. Thaciana! Acabei de fazer o quiz no site e meu perfil é COMPATÍVEL. Minhas respostas foram: ${quizData.join(', ')}. Gostaria de agendar uma consulta!`;
  const whatsappUrl = `https://api.whatsapp.com/send?phone=5537998565911&text=${encodeURIComponent(resultMessage)}`;

  return (
    <div className="min-h-screen bg-[#0c0c0c] flex flex-col items-center justify-center p-4 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm flex flex-col items-center gap-4"
      >
        {/* Top Highlight */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-500 border border-green-500/20 text-[10px] font-bold uppercase tracking-widest mb-1">
            <CheckCircle className="w-3 h-3" /> Perfil Compatível
          </div>
          <h1 className="text-2xl md:text-3xl font-serif italic gold-text leading-tight">
            Você é a Paciente ideal.
          </h1>
        </div>

        {/* Hero Card - Compact */}
        <div className="relative w-full">
           <div className="absolute -inset-0.5 bg-gradient-to-r from-[#d4af37] to-[#f9e29c] rounded-2xl blur opacity-20"></div>
           <div className="relative bg-[#1a1a1a] rounded-2xl overflow-hidden border border-gray-800">
             <div className="flex items-center p-3 gap-4">
                <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border border-[#d4af37]/30">
                  <img 
                    src={EXPERT_DATA.images.hero} 
                    className="w-full h-full object-cover object-top"
                    alt="Dra. Thaciana"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-300 leading-snug">
                    "Com base nas suas respostas, o Método da <span className="text-[#d4af37] font-semibold">Dra. {EXPERT_DATA.name}</span> consegue entregar exatamente a naturalidade e segurança que você procura."
                  </p>
                </div>
             </div>
           </div>
        </div>

        {/* Action Buttons - Compact Stack */}
        <div className="flex flex-col gap-2.5 w-full">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient text-black font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-transform text-xs uppercase tracking-wider"
          >
            <MessageCircle className="w-4 h-4" />
            1- Enviar minha avaliação a DRA
          </a>

          <a 
            href={EXPERT_DATA.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1a1a1a] border border-gray-800 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all text-xs uppercase tracking-wider"
          >
            <MessageCircle className="w-4 h-4 text-[#d4af37]" />
            2- CHAMAR NO WHATSAPP SEM COMPROMISSO
          </a>

          <button 
            onClick={onContinue}
            className="bg-white/5 border border-white/10 text-gray-400 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all text-xs uppercase tracking-wider"
          >
            <XCircle className="w-4 h-4" />
            3- NÃO ENVIAR E CONTINUAR NO SITE
          </button>
        </div>

        <p className="text-[9px] text-gray-600 uppercase tracking-widest font-bold">
          Acesso Exclusivo • Dra. Thaciana Vidal
        </p>
      </motion.div>
    </div>
  );
};

export default QuizResult;
