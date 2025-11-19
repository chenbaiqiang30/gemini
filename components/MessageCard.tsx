import React from 'react';
import { motion } from 'framer-motion';

export const MessageCard: React.FC = () => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="z-20 relative bg-white/30 backdrop-blur-md p-12 rounded-[3rem] shadow-2xl border border-white/50 text-center max-w-2xl mx-4"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <h2 className="text-3xl md:text-5xl font-serif text-red-800 mb-4 tracking-widest">
          I LOVE YOU
        </h2>
      </motion.div>
      
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
      >
        <h1 className="text-6xl md:text-9xl text-red-600 font-['Great_Vibes'] drop-shadow-md my-6">
          Tina
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="text-red-900/80 font-serif italic text-lg mt-8"
      >
        Forever & Always
      </motion.p>

      {/* Pulse Heart Icon */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute -top-8 -right-8 md:-top-10 md:-right-10"
      >
        <svg className="w-16 h-16 md:w-24 md:h-24 text-red-500 fill-current drop-shadow-xl" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </motion.div>
    </motion.div>
  );
};