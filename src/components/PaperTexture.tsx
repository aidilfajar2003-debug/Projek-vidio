import React from 'react';
import { AbsoluteFill } from 'remotion';

export type PaperPattern = 'arch' | 'dots' | 'grid' | 'lined' | 'hazard' | 'none';

interface PaperTextureProps {
  backgroundColor: string;
  glowColor?: string;
  pattern?: PaperPattern;
  patternColor?: string;
  grainOpacity?: number;
  children?: React.ReactNode;
}

export const PaperTexture: React.FC<PaperTextureProps> = ({
  backgroundColor,
  glowColor,
  pattern = 'none',
  patternColor = 'rgba(255,255,255,0.08)',
  grainOpacity = 0.08,
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: 'hidden',
      }}
    >
      {/* Subtle radial glow for editorial depth */}
      {glowColor ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, ${glowColor} 0%, transparent 68%)`,
          }}
        />
      ) : null}

      {/* Background geometric pattern */}
      {pattern === 'arch' && (
        <AbsoluteFill style={{ opacity: 0.28 }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <defs>
              <pattern
                id="arch-pattern"
                width="180"
                height="280"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M20 280 V100 A70 70 0 0 1 160 100 V280"
                  fill="none"
                  stroke={patternColor}
                  strokeWidth="3"
                />
              </pattern>
            </defs>
            <rect width="1080" height="1920" fill="url(#arch-pattern)" />
          </svg>
        </AbsoluteFill>
      )}

      {pattern === 'dots' && (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(${patternColor} 2px, transparent 2px)`,
            backgroundSize: '34px 34px',
          }}
        />
      )}

      {pattern === 'grid' && (
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(to right, ${patternColor} 1.5px, transparent 1.5px), linear-gradient(to bottom, ${patternColor} 1.5px, transparent 1.5px)`,
            backgroundSize: '72px 72px',
          }}
        />
      )}

      {pattern === 'lined' && (
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(to bottom, ${patternColor} 1.5px, transparent 1.5px)`,
            backgroundSize: '100% 64px',
          }}
        />
      )}

      {pattern === 'hazard' && (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(${patternColor} 1.5px, transparent 1.5px)`,
            backgroundSize: '28px 28px',
          }}
        />
      )}

      {children}

      {/* Textured paper grain overlay */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          opacity: grainOpacity,
          mixBlendMode: 'overlay',
        }}
      >
        <svg width="100%" height="100%">
          <filter id="paper-noise-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#paper-noise-filter)"
          />
        </svg>
      </AbsoluteFill>

      {/* Soft edge vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.22) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
