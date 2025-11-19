export interface RoseParticle {
  id: number;
  x: number; // Percentage 0-100
  delay: number; // Seconds
  duration: number; // Seconds
  scale: number;
  rotation: number;
}

export interface RoseProps {
  className?: string;
  fill?: string;
  stroke?: string;
}