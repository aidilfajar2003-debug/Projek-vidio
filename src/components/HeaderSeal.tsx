import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

interface HeaderSealProps {
  label?: string;
  sealText?: string;
  darkText?: boolean;
  accentColor?: string;
}

export const HeaderSeal: React.FC<HeaderSealProps> = ({
  label = 'CATATAN KELUARGA®',
  sealText = 'CATATAN • KELUARGA • SADAR • ',
  darkText = false,
  accentColor = '#d93838',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle continuous rotation for the editorial stamp seal
  const rotation = (frame / fps) * 14;
  const textColor = darkText ? '#1a1816' : '#f7f1e3';
  const ringColor = darkText ? 'rgba(26,24,22,0.75)' : 'rgba(242,199,92,0.8)';
  const sealBg = darkText ? 'rgba(255,255,255,0.25)' : 'rgba(15,12,12,0.35)';

  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: 72,
        right: 72,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      {/* Top-left editorial watermark */}
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: '0.08em',
          color: textColor,
          opacity: 0.9,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>

      {/* Top-right rotating circular stamp seal */}
      <div
        style={{
          width: 118,
          height: 118,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `rotate(${rotation}deg)`,
          }}
        >
          <svg width="118" height="118" viewBox="0 0 118 118">
            <defs>
              <path
                id="seal-circle-path"
                d="M 59, 59 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
              />
            </defs>
            <circle
              cx="59"
              cy="59"
              r="54"
              fill={sealBg}
              stroke={ringColor}
              strokeWidth="2.5"
            />
            <circle
              cx="59"
              cy="59"
              r="30"
              fill="none"
              stroke={ringColor}
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <text
              fill={darkText ? '#1a1816' : '#f2c75c'}
              fontFamily={FONTS.mono}
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="1.6"
            >
              <textPath href="#seal-circle-path" startOffset="0%">
                {sealText}
              </textPath>
            </text>
          </svg>
        </div>

        {/* Center jagged pulse icon */}
        <svg
          width="42"
          height="26"
          viewBox="0 0 42 26"
          style={{ position: 'relative', zIndex: 2 }}
        >
          <polyline
            points="2,18 12,11 19,17 29,6 40,12"
            fill="none"
            stroke={accentColor}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
