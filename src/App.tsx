import { useState, useEffect } from 'react';
import { Roulette } from './components/Roulette';
import { SITUATIONS, Situation } from './types';
import { RefreshCw, Trophy, User, Users, Info, Lightbulb, BookOpen, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [availableSituations, setAvailableSituations] = useState<Situation[]>(SITUATIONS);
  const [usedSituations, setUsedSituations] = useState<Situation[]>([]);
  const [lastResult, setLastResult] = useState<Situation | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [filter, setFilter] = useState<'All' | 'Passageiro' | 'Tripulante' | 'Piloto'>('All');
  const [lessonFilter, setLessonFilter] = useState<string>('Todas');

  const filteredSituations = availableSituations.filter(s => {
    const levelMatch = filter === 'All' ? true : s.level === filter;
    const lessonMatch = (filter !== 'All' && lessonFilter !== 'Todas') ? s.aula === lessonFilter : true;
    return levelMatch && lessonMatch;
  });

  const handleSpinEnd = (situation: Situation) => {
    setLastResult(situation);
    setUsedSituations(prev => [situation, ...prev]);
    setAvailableSituations(prev => prev.filter(s => s.id !== situation.id));
  };

  const reset = () => {
    if (confirm('Deseja resetar todas as situações?')) {
      setAvailableSituations(SITUATIONS);
      setUsedSituations([]);
      setLastResult(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-vhsys-dark-blue text-white p-6 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
            <div className="bg-white p-1.5 rounded-md shadow-sm flex items-center justify-center">
              <img 
                src="https://vhsys.com.br/wp-content/themes/vhsys-theme/assets/img/logo-vhsys.svg" 
                alt="vhsys Logo" 
                className="h-7 w-auto"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://vhsys.com.br/wp-content/uploads/2023/03/logo-vhsys.png';
                }}
              />
            </div>
            Certificação vhsys
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-white/10 rounded-lg p-1">
            <button 
              onClick={() => setFilter('All')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${filter === 'All' ? 'bg-vhsys-green text-white' : 'hover:bg-white/5'}`}
            >
              Todos
            </button>
            <button 
              onClick={() => {
                setFilter('Passageiro');
                setLessonFilter('Todas');
              }}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${filter === 'Passageiro' ? 'bg-vhsys-green text-white' : 'hover:bg-white/5'}`}
            >
              <User size={14} /> Passageiro
            </button>
            <button 
              onClick={() => {
                setFilter('Tripulante');
                setLessonFilter('Todas');
              }}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${filter === 'Tripulante' ? 'bg-vhsys-green text-white' : 'hover:bg-white/5'}`}
            >
              <Users size={14} /> Tripulante
            </button>
            <button 
              onClick={() => setFilter('Piloto')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${filter === 'Piloto' ? 'bg-vhsys-green text-white' : 'hover:bg-white/5'}`}
            >
              <Trophy size={14} /> Piloto
            </button>
          </div>
          
          <button 
            onClick={reset}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            title="Resetar Roleta"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </header>

      {/* Lesson Filter for Passageiro, Tripulante & Piloto */}
      <AnimatePresence>
        {filter !== 'All' && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-vhsys-gray border-b border-black/5 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-8 py-3 flex items-center gap-4">
              <span className="text-xs font-black text-vhsys-dark-blue/40 uppercase tracking-widest">Filtrar por Aula:</span>
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {(() => {
                  if (filter === 'Passageiro') return [
                    'Todas', 
                    'Aula 01 - O vhsys', 
                    'Aula 02 - Primeiros passos', 
                    'Aula 03 - Conheça o sistema e o termo de uso', 
                    'Aula 04 - Sua vez'
                  ];
                  if (filter === 'Tripulante') return [
                    'Todas', 
                    'Aula 01 - Concluindo a parametrização', 
                    'Aula 02 - Módulo de Vendas - Básico', 
                    'Aula 03 - Módulo de Compras (Básico)', 
                    'Aula 04 - Módulo de Serviços (Básico)', 
                    'Aula 05 - Módulo Financeiro (Básico)'
                  ];
                  if (filter === 'Piloto') return [
                    'Todas', 
                    'Aula 01 - Módulo de Transportes (Básico)', 
                    'Aula 02 - Complementos para o cadastro de produtos', 
                    'Aula 03 - Emissão de boletos no vhsys', 
                    'Aula 04 - Recorrências no sistema', 
                    'Aula 05 - Soluções paliativas e erros'
                  ];
                  return ['Todas'];
                })().map((aula) => (
                  <button
                    key={aula}
                    onClick={() => setLessonFilter(aula as any)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                      lessonFilter === aula 
                        ? 'bg-vhsys-dark-blue text-white shadow-md' 
                        : 'bg-white text-vhsys-dark-blue/60 hover:bg-vhsys-dark-blue/5'
                    }`}
                  >
                    {aula}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col lg:flex-row p-4 md:p-8 gap-8 max-w-7xl mx-auto w-full">
        {/* Left Side: Roulette */}
        <div className="flex-1 flex flex-col items-center justify-center bg-white rounded-3xl shadow-xl p-8 border border-black/5">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-vhsys-dark-blue uppercase tracking-tighter">Roleta de Usabilidade</h2>
            <p className="text-vhsys-dark-blue/60 font-medium">Gire para sortear uma situação de certificação</p>
          </div>
          
          <Roulette 
            situations={filteredSituations} 
            onSpinEnd={handleSpinEnd}
            isSpinning={isSpinning}
            setIsSpinning={setIsSpinning}
          />
        </div>

        {/* Right Side: History & Info */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          {/* Stats Card */}
          <div className="bg-vhsys-dark-blue text-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Info size={20} className="text-vhsys-light-blue" />
              Progresso
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1 opacity-70 uppercase font-bold">
                  <span>Situações Usadas</span>
                  <span>{usedSituations.length} / {SITUATIONS.length}</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-vhsys-green h-full transition-all duration-500" 
                    style={{ width: `${(usedSituations.length / SITUATIONS.length) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-white/5 p-2 rounded-xl border border-white/10 text-center">
                  <span className="block text-[8px] opacity-60 uppercase font-bold">Passageiro</span>
                  <span className="text-lg font-black">{usedSituations.filter(s => s.level === 'Passageiro').length}</span>
                </div>
                <div className="bg-white/5 p-2 rounded-xl border border-white/10 text-center">
                  <span className="block text-[8px] opacity-60 uppercase font-bold">Tripulante</span>
                  <span className="text-lg font-black">{usedSituations.filter(s => s.level === 'Tripulante').length}</span>
                </div>
                <div className="bg-white/5 p-2 rounded-xl border border-white/10 text-center">
                  <span className="block text-[8px] opacity-60 uppercase font-bold">Piloto</span>
                  <span className="text-lg font-black">{usedSituations.filter(s => s.level === 'Piloto').length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* History Card */}
          <div className="flex-1 bg-white rounded-3xl p-6 shadow-lg border border-black/5 flex flex-col min-h-[300px]">
            <h3 className="text-lg font-bold text-vhsys-dark-blue mb-4">Histórico</h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              {usedSituations.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-30 text-center p-4">
                  <RefreshCw size={40} className="mb-2" />
                  <p className="text-sm font-medium">Nenhuma situação sorteada ainda.</p>
                </div>
              ) : (
                usedSituations.map((s, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={`${s.id}-${i}`}
                    className="p-3 bg-vhsys-gray rounded-xl border-l-4 border-vhsys-green"
                  >
                    <p className="text-sm font-bold text-vhsys-dark-blue leading-tight">{s.text}</p>
                    <span className="text-[10px] text-vhsys-dark-blue/50 font-bold uppercase">{s.level}</span>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-vhsys-dark-blue/40 text-xs font-medium">
        &copy; 2026 vhsys - Certificação de Usabilidade. Todos os direitos reservados.
      </footer>

      {/* Result Modal Overlay */}
      <AnimatePresence>
        {lastResult && !isSpinning && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-vhsys-dark-blue/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative p-6 md:p-8 bg-white border-2 border-vhsys-light-blue rounded-[2.5rem] text-center max-w-2xl w-full shadow-2xl overflow-y-auto max-h-[90vh] custom-scrollbar"
            >
              {/* Close Button */}
              <button 
                onClick={() => setLastResult(null)}
                className="absolute top-4 right-4 p-2 hover:bg-vhsys-gray rounded-full transition-colors text-vhsys-dark-blue/40 hover:text-vhsys-dark-blue"
              >
                <RefreshCw size={20} className="rotate-45" />
              </button>

              <div className="flex items-center justify-center gap-2 mb-3">
                <Trophy className="text-vhsys-green" size={32} />
                <span className="text-vhsys-green font-black uppercase text-base tracking-widest">Sorteado!</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-vhsys-dark-blue mb-4">{lastResult.text}</h3>
              
              <div className="inline-block px-6 py-1.5 bg-vhsys-dark-blue text-white text-sm font-bold rounded-full uppercase tracking-tighter mb-8">
                Nível {lastResult.level}
              </div>

              <div className="space-y-4">
                {/* Concept Section */}
                <div className="bg-vhsys-light-blue/5 p-6 rounded-3xl border border-vhsys-light-blue/30 text-left shadow-inner">
                  <div className="flex items-start gap-4">
                    <div className="bg-vhsys-green/10 p-3 rounded-xl mt-1 shrink-0">
                      <Lightbulb className="text-vhsys-green" size={24} />
                    </div>
                    <div>
                      <h4 className="text-vhsys-green font-black uppercase text-[11px] tracking-widest mb-1.5">O que é isso?</h4>
                      <p className="text-vhsys-dark-blue text-base leading-relaxed font-medium">
                        {lastResult.tip}
                      </p>
                      <a 
                        href={lastResult.helpUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block mt-4 text-vhsys-light-blue text-sm font-bold hover:underline"
                      >
                        Ver na Central de Ajuda &rarr;
                      </a>
                    </div>
                  </div>
                </div>

                {/* Lesson Section */}
                <div className="bg-vhsys-dark-blue/5 p-6 rounded-3xl border border-vhsys-dark-blue/10 text-left shadow-inner">
                  <div className="flex items-start gap-4">
                    <div className="bg-vhsys-dark-blue/10 p-3 rounded-xl mt-1 shrink-0">
                      <BookOpen className="text-vhsys-dark-blue" size={24} />
                    </div>
                    <div>
                      <h4 className="text-vhsys-dark-blue font-black uppercase text-[11px] tracking-widest mb-1.5">Lição Prática no vhsys</h4>
                      <p className="text-vhsys-dark-blue text-base leading-relaxed font-bold italic">
                        {lastResult.lesson}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Flow Section */}
                {lastResult.flow && (
                  <div className="bg-vhsys-green/5 p-6 rounded-3xl border border-vhsys-green/20 text-left shadow-inner">
                    <h4 className="text-vhsys-green font-black uppercase text-[11px] tracking-widest mb-4 flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      {lastResult.flow.title}
                    </h4>
                    <div className="space-y-4 relative">
                      {/* Vertical line */}
                      <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-vhsys-green/20" />
                      
                      {lastResult.flow.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-4 relative z-10">
                          <div className="bg-vhsys-green text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 shadow-sm">
                            {idx + 1}
                          </div>
                          <div>
                            <h5 className="text-vhsys-dark-blue font-bold text-sm leading-none mb-1">{step.title}</h5>
                            <p className="text-vhsys-dark-blue/70 text-xs font-medium leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reference Section */}
                {lastResult.aula && (
                  <div className="bg-gray-100 p-4 rounded-2xl border border-gray-200 text-left flex items-center gap-3">
                    <div className="bg-white p-2 rounded-lg shadow-sm">
                      <span className="text-vhsys-dark-blue font-black text-xs">{lastResult.aula}</span>
                    </div>
                    <p className="text-gray-600 text-xs font-bold uppercase tracking-wider">
                      Você encontra este conteúdo nesta aula do treinamento.
                    </p>
                  </div>
                )}
              </div>

              <button 
                onClick={() => setLastResult(null)}
                className="mt-8 w-full py-4 bg-vhsys-green text-white font-black uppercase tracking-widest rounded-2xl hover:bg-opacity-90 transition-all shadow-lg shadow-vhsys-green/20"
              >
                Entendido
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 43, 73, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 43, 73, 0.2);
        }
      `}</style>
    </div>
  );
}
