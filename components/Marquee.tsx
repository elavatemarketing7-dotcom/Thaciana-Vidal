
import React from 'react';

interface MarqueeProps {
  onScroll: (id: string) => void;
}

const Marquee: React.FC<MarqueeProps> = ({ onScroll }) => {
  const items = [
    { label: "SOBRE MIM", id: "sobre" },
    { label: "PROVA VISUAL", id: "resultados" },
    { label: "HARMONIZAÇÃO DE ❤️", id: "heroi" },
    { label: "ONDE NOS ENCONTRAR", id: "contato" },
    { label: "CONTATO", id: "contato" },
  ];

  // Repeat items for seamless animation
  const extendedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-[#1a1a1a] border-y border-gray-800 py-3 overflow-hidden flex whitespace-nowrap sticky top-0 z-40 backdrop-blur-md">
      <div className="flex animate-marquee">
        {extendedItems.map((item, i) => (
          <button 
            key={i} 
            onClick={() => onScroll(item.id)}
            className="text-[10px] font-bold tracking-[0.2em] text-[#d4af37] mx-8 uppercase flex items-center hover:text-white transition-colors cursor-pointer"
          >
            {item.label}
            <span className="ml-8 w-1 h-1 bg-gray-600 rounded-full"></span>
          </button>
        ))}
      </div>
      <div className="flex animate-marquee">
        {extendedItems.map((item, i) => (
          <button 
            key={`dup-${i}`} 
            onClick={() => onScroll(item.id)}
            className="text-[10px] font-bold tracking-[0.2em] text-[#d4af37] mx-8 uppercase flex items-center hover:text-white transition-colors cursor-pointer"
          >
            {item.label}
            <span className="ml-8 w-1 h-1 bg-gray-600 rounded-full"></span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
