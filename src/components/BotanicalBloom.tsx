import React from 'react';
import type { FlowerKind } from '../data/gardenData';

interface BotanicalBloomProps {
  kind: FlowerKind;
  petalColor: string;
  centerColor: string;
  className?: string;
}

export const BotanicalBloom: React.FC<BotanicalBloomProps> = ({
  kind,
  petalColor,
  centerColor,
  className = 'h-16 w-16',
}) => {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {/* Subtle botanical stem & leaves */}
      <path
        d="M50 56 Q48 76 50 96"
        stroke="#6B7E5E"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M50 76 Q34 72 28 62 Q40 62 50 72"
        fill="#A9B58A"
        opacity="0.82"
      />
      <path
        d="M50 82 Q66 78 72 68 Q60 68 50 78"
        fill="#A9B58A"
        opacity="0.72"
      />

      {/* Flower heads */}
      {kind === 'peony' && (
        <g transform="translate(50, 42)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-16"
              rx="13"
              ry="17"
              fill={petalColor}
              opacity="0.72"
              transform={`rotate(${a})`}
            />
          ))}
          {[22, 82, 142, 202, 262, 322].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-9"
              rx="10"
              ry="12"
              fill={petalColor}
              opacity="0.92"
              transform={`rotate(${a})`}
            />
          ))}
          <circle cx="0" cy="0" r="6" fill={centerColor} />
        </g>
      )}

      {kind === 'delphinium' && (
        <g transform="translate(50, 36)">
          <path d="M0 24 L0 -26" stroke="#6B7E5E" strokeWidth="1.8" />
          {[
            { x: 0, y: -20, s: 0.72 },
            { x: -11, y: -6, s: 0.85 },
            { x: 11, y: -4, s: 0.85 },
            { x: -9, y: 12, s: 0.92 },
            { x: 9, y: 14, s: 0.9 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse
                  key={a}
                  cx="0"
                  cy="-6"
                  rx="4.8"
                  ry="7.5"
                  fill={petalColor}
                  opacity="0.88"
                  transform={`rotate(${a})`}
                />
              ))}
              <circle cx="0" cy="0" r="2.8" fill={centerColor} />
            </g>
          ))}
        </g>
      )}

      {kind === 'rose' && (
        <g transform="translate(50, 42)">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-14"
              rx="14"
              ry="13"
              fill={petalColor}
              opacity="0.78"
              transform={`rotate(${a})`}
            />
          ))}
          <circle cx="0" cy="0" r="13" fill={petalColor} opacity="0.92" />
          <path
            d="M-6 2 C-6 -5 5 -6 6 1 C7 7 -2 9 -5 4 C-3 -1 2 -2 2 2"
            fill="none"
            stroke="#EFE0D9"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="0" cy="0" r="2.6" fill={centerColor} />
        </g>
      )}

      {kind === 'ranunculus' && (
        <g transform="translate(50, 42)">
          {[22, 18, 14, 10, 6].map((r, i) => (
            <circle
              key={r}
              cx="0"
              cy="0"
              r={r}
              fill={i === 4 ? centerColor : petalColor}
              opacity={0.45 + i * 0.13}
              stroke="#EFE0D9"
              strokeWidth="0.6"
            />
          ))}
        </g>
      )}

      {kind === 'iris' && (
        <g transform="translate(50, 40)">
          {[-28, 0, 28].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-16"
              rx="8"
              ry="16"
              fill={petalColor}
              opacity="0.82"
              transform={`rotate(${a})`}
            />
          ))}
          {[140, 220, 180].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-12"
              rx="9"
              ry="14"
              fill={petalColor}
              opacity="0.95"
              transform={`rotate(${a})`}
            />
          ))}
          <ellipse cx="0" cy="3" rx="4" ry="8" fill={centerColor} />
        </g>
      )}

      {kind === 'camellia' && (
        <g transform="translate(50, 42)">
          {[0, 51, 102, 153, 204, 255, 306].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-14"
              rx="10"
              ry="14"
              fill={petalColor}
              opacity="0.82"
              transform={`rotate(${a})`}
            />
          ))}
          {[26, 98, 170, 242, 314].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-8"
              rx="8"
              ry="10"
              fill={petalColor}
              stroke="#EFE0D9"
              strokeWidth="0.5"
              transform={`rotate(${a})`}
            />
          ))}
          <circle cx="0" cy="0" r="5" fill={centerColor} />
        </g>
      )}

      {kind === 'lavender' && (
        <g transform="translate(50, 40)">
          <line x1="0" y1="22" x2="0" y2="-28" stroke="#6B7E5E" strokeWidth="1.6" />
          {[-24, -17, -10, -3, 4, 11].map((y, i) => (
            <g key={y}>
              <ellipse cx={-5} cy={y} rx="4.2" ry="3.2" fill={petalColor} opacity={0.95 - i * 0.05} />
              <ellipse cx={5} cy={y - 1} rx="4.2" ry="3.2" fill={petalColor} opacity={0.85 - i * 0.05} />
            </g>
          ))}
          <ellipse cx="0" cy="-29" rx="3.5" ry="5" fill={petalColor} />
        </g>
      )}

      {(kind === 'daisy' || kind === 'jasmine') && (
        <g transform="translate(50, 42)">
          {(kind === 'daisy'
            ? [0, 36, 72, 108, 144, 180, 216, 252, 288, 324]
            : [0, 72, 144, 216, 288]
          ).map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-14"
              rx={kind === 'daisy' ? '5.2' : '8'}
              ry={kind === 'daisy' ? '13' : '14'}
              fill={petalColor}
              stroke="#806A52"
              strokeWidth="0.35"
              opacity="0.95"
              transform={`rotate(${a})`}
            />
          ))}
          <circle cx="0" cy="0" r={kind === 'daisy' ? '7.5' : '5.5'} fill={centerColor} />
        </g>
      )}

      {kind === 'bellflower' && (
        <g transform="translate(50, 40)">
          <path
            d="M36 -18 Q50 -26 64 -18"
            fill="none"
            stroke="#6B7E5E"
            strokeWidth="1.5"
            transform="translate(-50, 0)"
          />
          <path
            d="M-16 14 C-16 -6 -9 -18 0 -18 C9 -18 16 -6 16 14 Q8 8 0 15 Q-8 8 -16 14 Z"
            fill={petalColor}
            opacity="0.92"
          />
          <circle cx="0" cy="14" r="3" fill={centerColor} />
        </g>
      )}

      {kind === 'poppy' && (
        <g transform="translate(50, 42)">
          {[0, 90, 180, 270].map((a) => (
            <circle
              key={a}
              cx="0"
              cy="-11"
              r="14"
              fill={petalColor}
              opacity="0.88"
              transform={`rotate(${a})`}
            />
          ))}
          <circle cx="0" cy="0" r="6.5" fill={centerColor} />
        </g>
      )}

      {kind === 'violet' && (
        <g transform="translate(50, 42)">
          {[-28, 28, 128, 180, 232].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-12"
              rx="10.5"
              ry="12"
              fill={petalColor}
              opacity="0.88"
              transform={`rotate(${a})`}
            />
          ))}
          <circle cx="0" cy="0" r="4.5" fill={centerColor} />
        </g>
      )}
    </svg>
  );
};

export const DelicateButterfly: React.FC<{
  color?: string;
  className?: string;
}> = ({ color = '#EFE0D9', className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <g className="animate-wing">
      <path
        d="M32 32 C22 14 4 14 8 30 C11 40 24 38 32 34 Z"
        fill={color}
        opacity="0.88"
      />
      <path
        d="M32 34 C24 38 14 48 22 52 C29 54 32 42 32 34 Z"
        fill={color}
        opacity="0.72"
      />
      <path
        d="M32 32 C42 14 60 14 56 30 C53 40 40 38 32 34 Z"
        fill={color}
        opacity="0.88"
      />
      <path
        d="M32 34 C40 38 50 48 42 52 C35 54 32 42 32 34 Z"
        fill={color}
        opacity="0.72"
      />
    </g>
    <line x1="32" y1="24" x2="32" y2="44" stroke="#806A52" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M32 24 Q28 18 25 16" fill="none" stroke="#806A52" strokeWidth="0.9" />
    <path d="M32 24 Q36 18 39 16" fill="none" stroke="#806A52" strokeWidth="0.9" />
  </svg>
);
