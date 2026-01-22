
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Quiz from './components/Quiz';
import QuizResult from './components/QuizResult';
import MainSite from './components/MainSite';
import { EXPERT_DATA } from './constants';

type AppState = 'intro' | 'quiz' | 'analyzing' | 'result' | 'site';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('intro');
  const [quizData, setQuizData] = useState<any>(null);

  const startQuiz = () => setState('quiz');
  const goToSite = () => setState('site');
  
  const handleQuizFinish = (data: any) => {
    setQuizData(data);
    setState('analyzing');
    // Simulated loading/analyzing bar
    setTimeout(() => {
      setState('result');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white">
      <AnimatePresence mode="wait">
        {state === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-screen p-4 text-center space-y-6"
          >
            {/* Ultra Compact Header Area */}
            <div className="relative w-36 h-36 md:w-44 md:h-44">
              <div className="absolute inset-0 rounded-full border border-[#d4af37]/40 animate-ping opacity-20"></div>
              <div className="absolute inset-0 rounded-full border-2 border-[#d4af37] animate-pulse"></div>
              <img 
                src={EXPERT_DATA.images.hero} 
                alt={EXPERT_DATA.name}
                className="w-full h-full object-cover rounded-full border-4 border-[#1a1a1a] shadow-2xl"
              />
            </div>

            <div className="space-y-2 max-w-xs">
              <span className="text-[#d4af37] text-[10px] font-bold uppercase tracking-[0.3em] block mb-2">Seja bem-vinda</span>
              <h1 className="text-3xl md:text-4xl font-serif leading-tight">Dra. {EXPERT_DATA.name}</h1>
              <p className="text-sm text-gray-400 font-light px-4">
                Harmonização Facial focado em <span className="text-white italic">Naturalidade</span> e Sofisticação.
              </p>
            </div>

            {/* Tightened Action Group */}
            <div className="flex flex-col w-full max-w-xs gap-3 pt-2">
              <button 
                onClick={startQuiz}
                className="gold-gradient text-black font-bold py-4 rounded-xl shadow-[0_10px_30px_-10px_rgba(212,175,55,0.4)] active:scale-95 transition-all text-sm uppercase tracking-wider"
              >
                INICIAR AVALIAÇÃO EXCLUSIVA
              </button>
              
              <button 
                onClick={goToSite}
                className="bg-white/5 border border-white/10 py-3.5 rounded-xl text-gray-300 text-xs uppercase tracking-widest font-medium hover:bg-white/10 transition-colors"
              >
                Ir para o site direto
              </button>
              
              <div className="pt-2">
                <a 
                  href={EXPERT_DATA.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-[#d4af37] uppercase tracking-[0.2em] font-bold hover:underline opacity-70"
                >
                  Falar no WhatsApp agora
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {state === 'quiz' && (
          <Quiz key="quiz" onFinish={handleQuizFinish} onSkip={goToSite} />
        )}

        {state === 'analyzing' && (
          <motion.div 
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-screen p-8 text-center"
          >
             <div className="w-full max-w-xs space-y-6">
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <img src={EXPERT_DATA.images.hero} className="w-full h-full object-cover rounded-full border-2 border-[#d4af37]" />
                </div>
                <h2 className="text-xl font-serif italic">Analisando seu perfil...</h2>
                <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2.8 }}
                    className="h-full gold-gradient"
                  />
                </div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Quase pronto</p>
             </div>
          </motion.div>
        )}

        {state === 'result' && (
          <QuizResult key="result" quizData={quizData} onContinue={goToSite} />
        )}

        {state === 'site' && (
          <MainSite key="site" />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
