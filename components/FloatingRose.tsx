import React from 'react';
import { motion } from 'framer-motion';
import { RoseIcon } from './RoseIcon';
import { RoseParticle } from '../types';

interface FloatingRoseProps {
  particle: RoseParticle;
}

export const FloatingRose: React.FC<FloatingRoseProps> = ({ particle }) => {
  return (
    <motion.div
      initial={{
        y: -100,
        x: `${particle.x}vw`,
        rotate: particle.rotation,
        opacity: 0,
        scale: particle.scale,
      }}
      animate={{
        y: '110vh',
        x: [`${particle.x}vw`, `${particle.x + (Math.random() * 10 - 5)}vw`], // Sway effect
        rotate: particle.rotation + 360,
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: particle.duration,
        delay: particle.delay,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute top-0 left-0 pointer-events-none z-10"
    >
      <RoseIcon className="w-12 h-12 text-red-500 drop-shadow-lg" fill="#e11d48" />
    </motion.div>
  );
};