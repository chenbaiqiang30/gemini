import React, { useEffect, useState } from 'react';
import { FloatingRose } from './components/FloatingRose';
import { MessageCard } from './components/MessageCard';
import { RoseParticle } from './types';
import { ANIMATION_CONFIG } from './constants';

const App: React.FC = () => {
  const [particles, setParticles] = useState<RoseParticle[]>([]);

  useEffect(() => {
    const newParticles: RoseParticle[] = Array.from({ length: ANIMATION_CONFIG.ROSE_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * ANIMATION_CONFIG.MAX_DELAY,
      duration: ANIMATION_CONFIG.MIN_DURATION + Math.random() * (ANIMATION_CONFIG.MAX_DURATION - ANIMATION_CONFIG.MIN_DURATION),
      scale: ANIMATION_CONFIG.MIN_SCALE + Math.random() * (ANIMATION_CONFIG.MAX_SCALE - ANIMATION_CONFIG.MIN_SCALE),
      rotation: Math.random() * 360,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-pink-100 via-red-50 to-pink-200 flex items-center justify-center">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent pointer-events-none" />

      {/* Floating Roses Layer */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <FloatingRose key={particle.id} particle={particle} />
        ))}
      </div>

      {/* Main Content */}
      <MessageCard />

      {/* Footer/Control hint */}
      <div className="absolute bottom-4 text-red-300/50 text-sm font-sans pointer-events-none">
        Made with ❤️ for you
      </div>
    </div>
  );
};

export default App;