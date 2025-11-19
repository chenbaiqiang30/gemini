import React from 'react';
import { RoseProps } from '../types';

export const RoseIcon: React.FC<RoseProps> = ({ className = "", fill = "currentColor", stroke = "none" }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill={fill}
      stroke={stroke}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Petals */}
      <path d="M50 25 C40 10 20 20 25 35 C20 35 10 40 15 55 C20 70 40 70 50 60 C60 70 80 70 85 55 C90 40 80 35 75 35 C80 20 60 10 50 25 Z" fillOpacity="0.9" />
      {/* Inner folds detail */}
      <path d="M50 30 C45 25 35 25 35 35 C35 45 45 50 50 45 C55 50 65 45 65 35 C65 25 55 25 50 30" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none"/>
      <path d="M50 30 Q 50 45 50 55" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none"/>
      {/* Stem/Leaf hint */}
      <path d="M50 60 Q 50 80 40 90" stroke="#166534" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M50 70 Q 65 65 70 75" fill="#22c55e" />
      <path d="M50 70 Q 35 65 30 75" fill="#22c55e" />
    </svg>
  );
};