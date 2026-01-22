
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { EXPERT_DATA } from '../constants';
import Marquee from './Marquee';
import { Play, Check, MapPin, Instagram, MessageCircle, Star, Sparkles, ChevronDown } from 'lucide-react';

const MainSite: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 60; // Offset for sticky marquee
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative">
      <Marquee onScroll={scrollToSection} />

      {/* 1. HERO SECTION */}
      <section id="heroi" className="relative min-h-[90vh] flex flex-col">
        <div className="absolute inset-0 z-0">
          <img 
            src={EXPERT_DATA.images.hero} 
            className="w-full h-full object-cover object-top brightness-75 md:brightness-100" 
            alt="Dra. Thaciana Vidal"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0c0c]/80 via-transparent to-transparent md:hidden"></div>
        </div>

        <div className="relative z-10 mt-auto p-6 md:p-12 md:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-1 rounded-full border border-[#d4af37] text-[#d4af37] text-xs font-bold tracking-widest uppercase mb-4">
              Harmonização Facial Premium
            </div>
            <h1 className="text-5xl md:text-7xl font-serif leading-none italic">
              "Eu sou <span className="gold-text">Thaciana Vidal</span>, sua aliada na busca pela beleza autêntica."
            </h1>
            <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed">
              Transformando rostos através de um método exclusivo focado em <span className="text-white font-medium underline decoration-[#d4af37]">naturalidade</span>, segurança e sofisticação.
            </p>
            
            <div className="flex flex-col gap-4 pt-4">
              <a 
                href={EXPERT_DATA.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-gradient text-black font-bold py-5 px-8 rounded-2xl text-center shadow-2xl hover:scale-105 transition-transform flex items-center justify-center gap-2 group"
              >
                AGENDAR CONSULTA NO WHATSAPP
                <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. VIDEO SECTION - Autoplay Muted (No Sound) */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group rounded-3xl overflow-hidden border border-gray-800 shadow-2xl bg-black max-w-[400px] mx-auto md:mx-0">
            <video 
              ref={videoRef}
              src={EXPERT_DATA.images.video} 
              className="w-full h-full object-cover aspect-[9/16]"
              poster={EXPERT_DATA.images.hero}
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif leading-tight">
               Descubra como a beleza pode ser realçada com <span className="italic gold-text">técnica, sensibilidade e propósito.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Resultados naturais e transformadores. Aperte o play e sinta a diferença de ser cuidada por quem entende que sua beleza é única, e merece atenção especial.
            </p>
            <div className="flex items-center gap-4 text-sm text-[#d4af37] font-bold">
               <Sparkles className="w-5 h-5" /> EXCLUSIVIDADE & NATURALIDADE
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUEM SOU EU */}
      <section id="sobre" className="py-20 bg-[#111] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 md:order-1">
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
             <img src={EXPERT_DATA.images.expert2} className="relative rounded-3xl w-full aspect-[3/4] object-cover border border-gray-800 z-10" alt="Dra. Thaciana Atendimento" />
             <div className="absolute -bottom-6 -right-6 bg-black p-6 rounded-2xl border border-gray-800 z-20 hidden md:block">
                <p className="text-[#d4af37] font-serif text-3xl">100%</p>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Atendimento<br/>Personalizado</p>
             </div>
          </div>
          <div className="space-y-8 order-1 md:order-2">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif italic leading-none">Minha Missão</h2>
              <p className="text-xl text-[#d4af37] italic font-serif">"Beleza não é sobre mudar, é sobre se encontrar."</p>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed">
              Diferente de grandes clínicas frias, eu prezo pelo contato humano. Aqui, você não é apenas mais um procedimento na agenda. Cada detalhe do seu rosto é estudado minuciosamente para que possamos atingir o equilíbrio perfeito.
            </p>
            <ul className="grid gap-4">
              {[
                "Avaliação facial 3D e milimétrica",
                "Foco absoluto em rejuvenescimento natural",
                "Uso dos melhores injetáveis do mundo",
                "Acompanhamento próximo em cada fase"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <div className="w-5 h-5 rounded-full gold-gradient flex items-center justify-center text-black flex-shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. RESULTADOS REAIS - Automatic Sliding Gallery */}
      <section id="resultados" className="py-20 overflow-hidden">
        <div className="text-center mb-16 space-y-4 px-6">
           <h2 className="text-4xl md:text-5xl font-serif italic">Resultados que Falam</h2>
           <p className="text-gray-500 uppercase tracking-widest text-xs">Transformações reais para pessoas reais</p>
        </div>

        <div className="flex w-full overflow-hidden">
          <div className="flex animate-marquee hover:[animation-play-state:paused]">
            {[...EXPERT_DATA.results, ...EXPERT_DATA.results].map((img, i) => (
              <div 
                key={i}
                onClick={() => setActiveImage(img)}
                className="flex-shrink-0 w-64 md:w-80 aspect-square relative rounded-2xl overflow-hidden cursor-pointer group border border-gray-800 mx-2"
              >
                <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={`Resultado ${i+1}`} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Sparkles className="text-white w-6 h-6" />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <p className="text-center text-gray-600 text-[10px] mt-8 uppercase tracking-widest italic px-6">
          Os resultados podem variar de acordo com o organismo de cada paciente.
        </p>
      </section>

      {/* 5. POR QUE CONFIAR */}
      <section className="py-20 bg-black/50 border-y border-gray-800">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "Atendimento VIP", desc: "Você será atendida diretamente pela Dra. Thaciana, sem intermediários.", icon: <Star /> },
             { title: "Materiais Premium", desc: "Utilizamos apenas as marcas líderes mundiais com selo de segurança.", icon: <Check /> },
             { title: "Ambiente Exclusivo", desc: "Um espaço pensado no seu conforto, longe do barulho de clínicas comuns.", icon: <Sparkles /> }
           ].map((card, i) => (
             <div key={i} className="bg-[#1a1a1a] p-10 rounded-3xl border border-gray-800 hover:border-[#d4af37]/30 transition-colors group">
                <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] mb-6 group-hover:scale-110 transition-transform">
                  {React.cloneElement(card.icon as React.ReactElement, { size: 24 })}
                </div>
                <h3 className="text-2xl font-serif mb-4">{card.title}</h3>
                <p className="text-gray-400 leading-relaxed">{card.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* 6. CTA INTERMEDIÁRIO */}
      <section className="py-24 text-center px-6">
         <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-serif italic">Pronta para a sua melhor versão?</h2>
            <p className="text-gray-400">Nossa agenda é limitada para garantir o padrão de excelência de cada atendimento.</p>
            <a 
              href={EXPERT_DATA.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex gold-gradient text-black font-bold py-5 px-10 rounded-2xl gap-3 shadow-xl hover:scale-105 transition-all"
            >
              QUERO MINHA AVALIAÇÃO <MessageCircle />
            </a>
         </div>
      </section>

      {/* 7. COMO FUNCIONA */}
      <section className="py-20 px-6 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif italic text-center mb-16">Jornada da Transformação</h2>
          <div className="grid md:grid-cols-3 gap-12">
             {[
               { step: "01", title: "Primeiro Contato", desc: "Clique no botão e fale com minha equipe. Entenderemos suas necessidades iniciais." },
               { step: "02", title: "O Agendamento", desc: "Escolheremos o melhor horário para sua consulta avaliativa presencial." },
               { step: "03", title: "A Avaliação", desc: "No consultório, faremos o planejamento detalhado e execução do seu protocolo." }
             ].map((step, i) => (
               <div key={i} className="relative group">
                  <div className="text-6xl font-serif text-[#d4af37]/20 absolute -top-10 -left-4 group-hover:text-[#d4af37]/40 transition-colors">{step.step}</div>
                  <div className="relative z-10 pt-4">
                    <h3 className="text-2xl font-serif mb-4">{step.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 8. MAIS PROVAS - Centralized & Framed Gallery */}
      <section className="py-20 overflow-hidden bg-gradient-to-b from-transparent to-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6 mb-12 text-center">
           <div className="space-y-2 inline-block">
             <span className="text-[#d4af37] text-xs font-bold tracking-[0.2em] uppercase block">Feedback das Clientes</span>
             <h2 className="text-4xl md:text-5xl font-serif italic mb-4">O que elas dizem</h2>
             <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
           </div>
        </div>
        
        <div className="flex w-full overflow-hidden">
          <div className="flex animate-marquee hover:[animation-play-state:paused]" style={{ animationDuration: '45s' }}>
            {[...EXPERT_DATA.testimonials, ...EXPERT_DATA.testimonials].map((img, i) => (
              <div 
                key={i} 
                onClick={() => setActiveImage(img)}
                className="flex-shrink-0 w-[65vw] md:w-[320px] aspect-square rounded-2xl overflow-hidden border border-gray-800 mx-3 shadow-2xl relative group cursor-pointer bg-black flex items-center justify-center p-2 md:p-3"
              >
                 <div className="w-full h-full rounded-xl overflow-hidden relative">
                    <img src={img} className="w-full h-full object-contain md:object-cover transition-transform duration-700 group-hover:scale-110" alt={`Depoimento ${i+1}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-30"></div>
                 </div>
                 
                 <div className="absolute bottom-4 left-0 right-0 text-center z-10">
                    <div className="flex justify-center gap-1 text-[#d4af37]">
                      {[...Array(5)].map((_, starIdx) => <Star key={starIdx} size={10} fill="#d4af37" />)}
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-center mt-12 md:hidden">
          <div className="bg-[#111] px-6 py-2.5 rounded-full border border-gray-800 flex items-center gap-4 shadow-lg">
            <ChevronDown className="w-4 h-4 rotate-90 text-[#d4af37] animate-pulse" />
            <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-bold">Arraste para ver mais</p>
            <ChevronDown className="w-4 h-4 -rotate-90 text-[#d4af37] animate-pulse" />
          </div>
        </div>
      </section>

      {/* 9. MAPA E CONTATO */}
      <section id="contato" className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
           <div className="space-y-8">
              <h2 className="text-4xl font-serif italic">Onde estamos</h2>
              <div className="space-y-4">
                 <div className="flex items-start gap-4 text-gray-400">
                    <MapPin className="text-[#d4af37] flex-shrink-0 mt-1" />
                    <p>{EXPERT_DATA.location}</p>
                 </div>
                 <div className="flex items-center gap-4 text-gray-400">
                    <Instagram className="text-[#d4af37]" />
                    <a href={EXPERT_DATA.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">@dra.thacianavidal</a>
                 </div>
              </div>
              <div className="h-64 rounded-3xl overflow-hidden border border-gray-800 grayscale hover:grayscale-0 transition-all duration-500">
                 <iframe 
                   title="Localização Dra. Thaciana Vidal"
                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119280.95726201657!2d-45.6174163013214!3d-20.01246756627581!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b46c647b7498c1%3A0x8e8b6b2160d19f86!2sLagoa%20da%20Prata%2C%20MG%2C%2035590-000!5e0!3m2!1spt-BR!2sbr!4v1715432000000!5m2!1spt-BR!2sbr" 
                   width="100%" 
                   height="100%" 
                   style={{ border: 0 }} 
                   loading="lazy"
                 ></iframe>
              </div>
           </div>
           <div className="bg-[#111] p-10 rounded-3xl border border-gray-800 space-y-6 shadow-2xl">
              <h3 className="text-2xl font-serif italic text-[#d4af37]">Agende sua Primeira Consulta</h3>
              <p className="text-gray-400 font-light">
                O primeiro passo para o rosto dos seus sonhos começa com uma conversa honesta. Clique no botão abaixo para falar com minha equipe via WhatsApp.
              </p>
              <a 
                href={EXPERT_DATA.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block gold-gradient text-black font-bold py-5 rounded-2xl text-center shadow-xl hover:scale-105 transition-transform"
              >
                CLIQUE AQUI PARA SABER MAIS
              </a>
           </div>
        </div>
      </section>

      {/* 10. RODAPÉ */}
      <footer className="py-12 border-t border-gray-800 text-center">
         <div className="space-y-4">
            <h2 className="text-3xl font-serif italic gold-text">Thaciana Vidal</h2>
            <p className="font-signature text-4xl text-[#d4af37]/60">Dra. Thaciana Vidal</p>
            <div className="text-[10px] text-gray-600 uppercase tracking-[0.3em] font-bold">
               {EXPERT_DATA.profession} • {EXPERT_DATA.location}
            </div>
            <p className="text-[10px] text-gray-700 mt-8">
               © {new Date().getFullYear()} Todos os direitos reservados.
            </p>
         </div>
      </footer>

      {/* Lightbox for Gallery */}
      {activeImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 cursor-pointer"
          onClick={() => setActiveImage(null)}
        >
          <img src={activeImage} className="max-w-full max-h-full rounded-2xl shadow-2xl" alt="Visualização Ampliada" />
          <button className="absolute top-8 right-8 text-white bg-black/50 p-2 rounded-full">Fechar [x]</button>
        </div>
      )}
    </div>
  );
};

export default MainSite;
