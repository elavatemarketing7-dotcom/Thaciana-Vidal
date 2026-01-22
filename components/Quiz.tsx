
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QUIZ_QUESTIONS, EXPERT_DATA } from '../constants';
import { ChevronRight, ArrowLeft, X } from 'lucide-react';

interface QuizProps {
  onFinish: (data: any) => void;
  onSkip: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onFinish, onSkip }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleOptionClick = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onFinish(newAnswers);
    }
  };

  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-sm bg-[#151515] rounded-[2.5rem] border border-gray-800 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
      >
        {/* Compact Floating Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#d4af37] overflow-hidden p-0.5 shadow-lg">
              <img src={EXPERT_DATA.images.hero} className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-tighter text-gray-500 font-bold leading-none mb-1">Avaliação</p>
              <p className="font-serif text-[#d4af37] text-sm leading-none">Dra. {EXPERT_DATA.name}</p>
            </div>
          </div>
          <button 
            onClick={onSkip} 
            className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-500"
            title="Fechar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Progress Bar Container */}
        <div className="px-8 pt-4">
          <div className="w-full h-1 bg-gray-800 rounded-full">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full gold-gradient rounded-full"
            />
          </div>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[#d4af37] text-[10px] font-bold uppercase tracking-widest block opacity-70">
                  Etapa {currentStep + 1} de {QUIZ_QUESTIONS.length}
                </span>
                <h2 className="text-xl font-serif leading-tight">{QUIZ_QUESTIONS[currentStep].question}</h2>
              </div>

              <div className="grid gap-2">
                {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(option)}
                    className="w-full text-left p-4 rounded-xl border border-white/5 bg-white/5 hover:border-[#d4af37]/50 hover:bg-[#d4af37]/5 transition-all group flex justify-between items-center"
                  >
                    <span className="text-sm text-gray-300 group-hover:text-white leading-tight pr-4">{option}</span>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-[#d4af37] flex-shrink-0" />
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between">
          {currentStep > 0 ? (
            <button 
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3 h-3" /> Voltar
            </button>
          ) : <div />}
          
          <button 
            onClick={onSkip}
            className="text-[10px] text-gray-600 uppercase tracking-widest font-bold hover:text-white transition-colors"
          >
            Pular Quiz
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Quiz;
