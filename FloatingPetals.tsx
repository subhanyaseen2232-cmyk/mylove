
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Petal } from '../types';

const FloatingPetals: React.FC = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generatePetals = () => {
      const newPetals: Petal[] = Array.from({ length: 20 }).map((_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: -10,
        rotation: Math.random() * 360,
        duration: 10 + Math.random() * 20,
        delay: Math.random() * 10,
      }));
      setPetals(newPetals);
    };

    generatePetals();
    const interval = setInterval(generatePetals, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {petals.map((petal) => (
          // Use standard motion.div props; ensuring TypeScript correctly identifies the component
          <motion.div
            key={petal.id}
            initial={{ y: -50, x: `${petal.x}vw`, rotate: 0, opacity: 0 }}
            animate={{
              y: '110vh',
              x: `${petal.x + (Math.random() * 20 - 10)}vw`,
              rotate: petal.rotation + 360,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#f43f5e" fillOpacity="0.4" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FloatingPetals;
