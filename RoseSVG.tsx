
import React from 'react';
import { motion } from 'framer-motion';

const RoseSVG: React.FC<{ isBloomed: boolean }> = ({ isBloomed }) => {
  return (
    <div className="relative w-72 h-96 mx-auto flex items-end justify-center overflow-visible">
      {/* 
        ViewBox 0 0 100 220. 
        Axis X=50 is the center. 
        Bottom is 220, Top is 0.
      */}
      <motion.svg 
        viewBox="0 0 100 220" 
        className="w-full h-full overflow-visible drop-shadow-[0_20px_40px_rgba(225,29,72,0.3)]"
        initial={false}
      >
        <defs>
          <radialGradient id="rosePetalGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="100%" stopColor="#c9184a" />
          </radialGradient>
        </defs>

        {/* 
          1. The Branch (Stem): Absolute Vertical Line at X=50.
          Grows from bottom (220) to the flower base (110).
        */}
        <motion.path
          d="M50,220 L50,110"
          stroke="#16a34a"
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: isBloomed ? 1 : 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        
        {/* Branch Leaves: Precisely anchored to the X=50 axis */}
        <motion.path
          d="M50,175 Q30,165 25,180 Q35,190 50,175"
          fill="#15803d"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: isBloomed ? 1.5 : 0, opacity: isBloomed ? 1 : 0 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 150 }}
        />
        <motion.path
          d="M50,145 Q70,135 75,150 Q65,160 50,145"
          fill="#16a34a"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: isBloomed ? 1.5 : 0, opacity: isBloomed ? 1 : 0 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 150 }}
        />

        {/* 
          2. Sepals: The green base sitting exactly at the branch tip (50, 110).
        */}
        <motion.g
          initial={{ scale: 0 }}
          animate={{ scale: isBloomed ? 1 : 0 }}
          transition={{ delay: 1.0 }}
        >
          <path d="M38,110 Q44,122 50,110 Q56,122 62,110 L50,104 Z" fill="#14532d" />
          <path d="M32,107 Q40,118 50,107 Q60,118 68,107 L50,100 Z" fill="#15803d" opacity="0.8" />
        </motion.g>

        {/* 
          3. The Rose Head: Centered at X=50, Y=85.
          This sits perfectly atop the branch and sepals.
        */}
        <motion.g 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: isBloomed ? 1 : 0, opacity: isBloomed ? 1 : 0 }}
          transition={{ 
            delay: 0.6,
            type: "spring", 
            stiffness: 90, 
            damping: 12 
          }}
        >
          {/* Outer Petals centered around (50, 85) */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <motion.circle
              key={`petal-${i}`}
              cx={50 + 26 * Math.cos((angle * Math.PI) / 180)}
              cy={85 + 26 * Math.sin((angle * Math.PI) / 180)}
              r="34"
              fill="url(#rosePetalGrad)"
              initial={{ scale: 0 }}
              animate={{ scale: isBloomed ? 1 : 0 }}
              transition={{ delay: 1.1 + (i * 0.05) }}
            />
          ))}
          
          {/* Internal layers for volume */}
          <motion.circle
            cx="50"
            cy="85"
            r="30"
            fill="#ff758f"
            animate={{ scale: isBloomed ? [0, 1.1, 1] : 0 }}
            transition={{ delay: 1.5 }}
          />
          <motion.circle
            cx="50"
            cy="85"
            r="18"
            fill="#c9184a"
            animate={{ scale: isBloomed ? [0, 1.2, 1] : 0 }}
            transition={{ delay: 1.7 }}
          />
          
          {/* Rose Core Detail */}
          <motion.path
            d="M40,79 Q50,61 60,79"
            stroke="#590d22"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isBloomed ? 1 : 0 }}
            transition={{ delay: 2.0 }}
          />
        </motion.g>
      </motion.svg>
    </div>
  );
};

export default RoseSVG;
