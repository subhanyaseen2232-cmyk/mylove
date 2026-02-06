
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RoseSVG from './components/RoseSVG';
import { generateRoseDayMessage } from './services/geminiService';
import { MessageResponse } from './types';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [name, setName] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  const [isBloomed, setIsBloomed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MessageResponse | null>(null);

  const fireConfetti = () => {
    confetti({
      particleCount: 180,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#f43f5e', '#fb7185', '#e11d48']
    });
  };

  useEffect(() => {
    if (isBloomed) fireConfetti();
  }, [isBloomed]);

  const handleStart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setIsStarted(true);
    const data = await generateRoseDayMessage(name);
    setResult(data);
    setLoading(false);
    // Delay to allow the card to enter before the rose starts growing
    setTimeout(() => setIsBloomed(true), 600);
  };

  const loveCharms = [
    { 
      id: 'passion',
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10 fill-rose-500">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
      label: 'Passion'
    },
    { 
      id: 'infinity',
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10 fill-pink-500">
          <path d="M18.6 6.62c-1.44 0-2.8.56-3.77 1.58L12 11.16l-2.83-2.96c-.97-1.02-2.33-1.58-3.77-1.58-2.91 0-5.4 2.39-5.4 5.38 0 2.99 2.49 5.38 5.4 5.38 1.44 0 2.8-.56 3.77-1.58L12 12.84l2.83 2.96c.97 1.02 2.33 1.58 3.77 1.58 2.91 0 5.4-2.39 5.4-5.38 0-2.99-2.49-5.38-5.4-5.38zm-13.2 8.56c-1.74 0-3.2-1.42-3.2-3.18 0-1.76 1.46-3.18 3.2-3.18 1 0 1.9.43 2.52 1.15L10.37 12l-2.45 2.56c-.62.72-1.52 1.15-2.52 1.15zm13.2 0c-1 0-1.9-.43-2.52-1.15L13.63 12l2.45-2.56c.62-.72 1.52-1.15 2.52-1.15 1.74 0 3.2 1.42 3.2 3.18 0 1.76-1.46 3.18-3.2 3.18z" />
        </svg>
      ),
      label: 'Forever'
    },
    { 
      id: 'magic',
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10 fill-amber-400">
          <path d="M11.5 7L9 11l-4.5 1.5L8 15l-1 5 4.5-2.5 4.5 2.5-1-5 3.5-2.5L14 11l-2.5-4zM22 6l-3 1-1-3-1 3-3-1 2 2-2 2 3-1 1 3 1-3 3 1-2-2 2-2z" />
        </svg>
      ),
      label: 'Magic'
    },
    { 
      id: 'soul',
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10 fill-rose-400">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
      label: 'Soul'
    }
  ];

  return (
    <div className="min-h-screen relative bg-[#fffdfd] flex flex-col items-center justify-start p-6 overflow-x-hidden pb-40">
      <AnimatePresence mode="wait">
        {!isStarted ? (
          <motion.div
            key="setup"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-40 z-10 bg-white p-10 rounded-[3rem] shadow-[0_45px_90px_rgba(244,63,94,0.12)] w-full max-w-sm text-center border border-rose-50/50"
          >
            <h1 className="text-6xl font-romantic text-rose-500 mb-2">Rose Day</h1>
            <p className="text-gray-400 text-xs uppercase tracking-[0.5em] mb-12 font-black opacity-60">A Special Dedication</p>
            
            <form onSubmit={handleStart} className="space-y-8">
              <input
                type="text"
                placeholder="Her Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border-2 border-rose-50 focus:border-rose-200 outline-none transition-all text-center text-xl font-medium placeholder:text-rose-100 shadow-sm"
                required
              />
              <button
                type="submit"
                className="w-full bg-rose-500 text-white font-black py-5 rounded-2xl shadow-2xl hover:bg-rose-600 transition-all uppercase tracking-[0.25em] text-[11px]"
              >
                Bloom My Heart
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-10 w-full max-w-2xl text-center space-y-12 py-10"
          >
            <div className="relative mb-14 h-[400px] flex items-end justify-center overflow-visible">
              <RoseSVG isBloomed={isBloomed} />
            </div>

            <AnimatePresence>
              {isBloomed && !loading && result && (
                <motion.div
                  initial={{ opacity: 0, y: 70 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, type: 'spring', damping: 20 }}
                  className="bg-white/85 backdrop-blur-3xl p-10 md:p-16 rounded-[4.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.08)] border border-white/50"
                >
                  <h2 className="text-5xl md:text-7xl font-cursive text-rose-600 mb-12 drop-shadow-sm">{result.header}</h2>
                  
                  <div className="text-left space-y-8 mb-20 px-4">
                    <div className="flex items-center gap-5">
                      <span className="w-14 h-[3px] bg-rose-100 rounded-full"></span>
                      <span className="text-rose-400 font-black uppercase tracking-[0.45em] text-[11px] opacity-80">Heartfelt Dedication</span>
                    </div>
                    {result.mainMessage.split('\n').filter(p => p.trim()).map((para, i) => (
                      <p key={i} className="text-gray-700 text-xl italic leading-relaxed font-medium">
                        {para}
                      </p>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
                    {loveCharms.map((charm, i) => (
                      <motion.div 
                        key={charm.id}
                        initial={{ scale: 0, y: 30 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ delay: 2.3 + i * 0.15 }}
                        className="flex flex-col items-center bg-white/50 p-7 rounded-[2.8rem] shadow-lg border border-white hover:bg-white/80 transition-all cursor-default"
                      >
                        <div className="mb-4 drop-shadow-md transform hover:scale-110 transition-transform">{charm.icon}</div>
                        <span className="text-[11px] uppercase tracking-widest font-black text-rose-400">{charm.label}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-br from-rose-500 to-rose-700 p-12 rounded-[3.5rem] text-white mb-20 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-16 -mt-16 blur-[60px] group-hover:scale-150 transition-transform duration-1000"></div>
                    <span className="text-[11px] uppercase tracking-[0.6em] block mb-5 opacity-70 font-black">My Forever Promise</span>
                    <p className="text-3xl font-romantic leading-snug drop-shadow-xl">{result.promise}</p>
                  </div>

                  <div className="pt-16 border-t border-rose-50 flex flex-col items-center">
                    <p className="text-4xl md:text-6xl font-romantic text-rose-900 mb-14 leading-relaxed px-8 italic text-center drop-shadow-sm">
                      {result.shayari}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => { setIsStarted(false); setIsBloomed(false); setName(''); }}
                    className="mt-12 text-rose-200 hover:text-rose-500 text-[11px] font-black uppercase tracking-[0.6em] transition-all hover:scale-110 active:scale-90"
                  >
                    ← Create Another Moment
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {loading && (
              <motion.div className="flex flex-col items-center pt-40">
                <div className="relative flex items-center justify-center">
                  <div className="w-24 h-24 border-[5px] border-rose-50 border-t-rose-500 rounded-full animate-spin mb-10 shadow-inner"></div>
                  <span className="absolute text-3xl animate-bounce">🌹</span>
                </div>
                <p className="text-rose-500 text-sm uppercase tracking-[0.7em] font-black animate-pulse">Growing Your Dream...</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
