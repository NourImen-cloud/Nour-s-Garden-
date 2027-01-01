import React from 'react';
import { DelicateButterfly } from './BotanicalBloom';

interface GardenAtmosphereProps {
  isNight: boolean;
}

const PETALS = [
  { left: '8%', delay: '0s', duration: '19s', size: 10, color: '#F0B2B6' },
  { left: '22%', delay: '4s', duration: '23s', size: 8, color: '#F8DFE1' },
  { left: '38%', delay: '9s', duration: '21s', size: 11, color: '#E8AEB0' },
  { left: '54%', delay: '2s', duration: '25s', size: 9, color: '#E9CAA0' },
  { left: '72%', delay: '7s', duration: '20s', size: 10, color: '#F0B2B6' },
  { left: '88%', delay: '12s', duration: '22s', size: 8, color: '#F8DFE1' },
];

export const GardenAtmosphere: React.FC<GardenAtmosphereProps> = ({ isNight }) => {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {/* Subtle drifting flower petals */}
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="animate-petal absolute -top-6 block rounded-full"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 0.62}px`,
            backgroundColor: petal.color,
            opacity: isNight ? 0.35 : 0.55,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}

      {/* Occasional fluttering butterfly */}
      <div className="animate-butterfly absolute top-0 left-0">
        <DelicateButterfly
          color={isNight ? '#D9B978' : '#D9A5A0'}
          className="h-6 w-6 opacity-80"
        />
      </div>
    </div>
  );
};
