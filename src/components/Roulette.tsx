import React, { useState, useRef, useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Situation } from '../types';
import confetti from 'canvas-confetti';

interface RouletteProps {
  situations: Situation[];
  onSpinEnd: (situation: Situation) => void;
  isSpinning: boolean;
  setIsSpinning: (spinning: boolean) => void;
}

const COLORS = {
  Passageiro: '#99BC29', // Green
  Tripulante: '#0E2A3E', // Dark Blue
  Piloto: '#00AEEF',     // Light Blue
};

export const Roulette: React.FC<RouletteProps> = ({ situations, onSpinEnd, isSpinning, setIsSpinning }) => {
  const [rotation, setRotation] = useState(0);
  const controls = useAnimation();
  const wheelRef = useRef<HTMLDivElement>(null);

  const spin = async () => {
    if (isSpinning || situations.length === 0) return;

    setIsSpinning(true);
    
    // Calculate a random rotation
    // At least 5 full spins (1800 deg) + random angle
    const extraSpins = 5 + Math.floor(Math.random() * 5);
    const randomAngle = Math.floor(Math.random() * 360);
    const totalRotation = rotation + (extraSpins * 360) + randomAngle;
    
    setRotation(totalRotation);

    await controls.start({
      rotate: totalRotation,
      transition: { duration: 4, ease: [0.15, 0, 0.15, 1] }
    });

    // Calculate which segment it landed on
    const finalAngle = totalRotation % 360;
    const pointerAngle = (360 - finalAngle) % 360;
    const segmentSize = 360 / situations.length;
    const selectedIndex = Math.floor(pointerAngle / segmentSize);
    
    const selectedSituation = situations[selectedIndex];
    
    onSpinEnd(selectedSituation);
    setIsSpinning(false);
    
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: [COLORS.Passageiro, COLORS.Tripulante, COLORS.Piloto]
    });
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-8">
      {/* Pointer - Enhanced with a shadow and better shape */}
      <div className="absolute top-2 z-20 flex flex-col items-center">
        <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[40px] border-t-vhsys-green drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]" />
        <div className="w-2 h-2 bg-vhsys-green rounded-full -mt-1 shadow-sm" />
      </div>
      
      {/* Wheel Container */}
      <div className="relative w-[320px] h-[320px] md:w-[500px] md:h-[500px] rounded-full border-8 border-vhsys-dark-blue shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden bg-white">
        <motion.div
          ref={wheelRef}
          animate={controls}
          className="w-full h-full relative"
          initial={{ rotate: 0 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            {situations.length > 0 && situations.map((situation, index) => {
              const segmentAngle = 360 / situations.length;
              const startAngle = index * segmentAngle;
              const endAngle = (index + 1) * segmentAngle;
              
              // SVG Path for a pie slice
              const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
              const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
              const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
              const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);
              
              const largeArcFlag = segmentAngle > 180 ? 1 : 0;
              const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
              
              const segmentColor = COLORS[situation.level];
              
              return (
                <path
                  key={situation.id}
                  d={pathData}
                  fill={segmentColor}
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="0.2"
                />
              );
            })}
          </svg>

          {/* Text Labels */}
          {situations.length > 0 && situations.map((situation, index) => {
            const segmentAngle = 360 / situations.length;
            const rotateAngle = index * segmentAngle + segmentAngle / 2;
            
            return (
              <div
                key={`text-${situation.id}`}
                className="absolute top-0 left-1/2 w-1/2 h-full origin-left flex items-center justify-end pr-4 pointer-events-none"
                style={{
                  transform: `rotate(${rotateAngle}deg)`,
                }}
              >
                <div 
                  className="text-white font-bold leading-tight text-center"
                  style={{ 
                    transform: `rotate(0deg)`,
                    fontSize: situations.length > 40 ? '6px' : situations.length > 20 ? '8px' : '10px',
                    maxWidth: situations.length > 40 ? '60px' : '100px'
                  }}
                >
                  {situations.length <= 40 && (
                    <span className="block opacity-70 text-[5px] md:text-[6px] uppercase mb-0.5">{situation.level}</span>
                  )}
                  <span className="line-clamp-2">{situation.text}</span>
                </div>
              </div>
            );
          })}

          {situations.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400 font-bold text-center p-8">
              Nenhuma situação disponível para este filtro
            </div>
          )}
        </motion.div>
        
        {/* Center Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 bg-white rounded-full border-4 border-vhsys-dark-blue z-10 flex items-center justify-center shadow-lg">
          <div className="w-3 h-3 md:w-5 md:h-5 bg-vhsys-green rounded-full" />
        </div>
      </div>

      {/* Spin Button */}
      <button
        onClick={spin}
        disabled={isSpinning || situations.length === 0}
        className={`mt-12 px-12 py-4 rounded-full text-xl font-bold uppercase tracking-widest transition-all transform hover:scale-105 active:scale-95 shadow-xl
          ${isSpinning || situations.length === 0 
            ? 'bg-gray-400 cursor-not-allowed text-gray-200' 
            : 'bg-vhsys-green text-white hover:bg-opacity-90'}`}
      >
        {isSpinning ? 'Girando...' : 'Girar Roleta'}
      </button>
      
      {situations.length === 0 && (
        <p className="mt-4 text-vhsys-dark-blue font-medium italic">Todas as situações foram usadas!</p>
      )}
    </div>
  );
};
