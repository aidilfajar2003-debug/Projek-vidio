import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PaperTexture } from '../components/PaperTexture';
import { HeaderSeal } from '../components/HeaderSeal';
import { PALETTE } from '../constants';
import { FONTS } from '../fonts';

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const doorOpen = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 20, stiffness: 60 },
  });
  const lightOpacity = interpolate(doorOpen, [0, 1], [0.25, 1]);
  const titleY = interpolate(titleEnter, [0, 1], [40, 0]);
  const doorAngle = interpolate(doorOpen, [0, 1], [4, 24]);
  const silEnter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  return (
    <PaperTexture
      backgroundColor={PALETTE.introBg}
      glowColor={PALETTE.introGlow}
      pattern="arch"
      patternColor="rgba(255, 224, 185, 0.22)"
      grainOpacity={0.11}
    >
      <HeaderSeal
        label="EDISI REFLEKSI®"
        sealText="SADAR • KELUARGA • JAGA • "
        darkText={false}
        accentColor="#d93838"
      />

      {/* Big Condensed Display Title */}
      <div
        style={{
          position: 'absolute',
          top: 280,
          left: 72,
          right: 72,
          transform: `translateY(${titleY}px)`,
          opacity: titleEnter,
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 128,
            lineHeight: 0.96,
            letterSpacing: '0.01em',
            color: PALETTE.introCream,
            textTransform: 'uppercase',
            textShadow: '6px 6px 0 rgba(120, 62, 34, 0.9)',
          }}
        >
          TERJEBAK DI
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 128,
            lineHeight: 0.98,
            letterSpacing: '0.01em',
            color: PALETTE.introGold,
            textTransform: 'uppercase',
            textShadow: '6px 6px 0 rgba(18, 10, 8, 0.92)',
          }}
        >
          BALIK PINTU?
        </div>
      </div>

      {/* Central Cracked Door & Diagonal Light Spill */}
      <div
        style={{
          position: 'absolute',
          top: 640,
          left: 0,
          right: 0,
          height: 980,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          zIndex: 10,
        }}
      >
        {/* Diagonal warm light beam spilling to floor */}
        <svg
          width="1080"
          height="980"
          viewBox="0 0 1080 980"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            opacity: lightOpacity,
          }}
        >
          <defs>
            <linearGradient id="door-light-beam" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#fbe3a4" stopOpacity="0.62" />
              <stop offset="65%" stopColor="#c79b52" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#241612" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="410,600 660,600 1050,980 90,980" fill="url(#door-light-beam)" />
        </svg>

        {/* Door Frame */}
        <div
          style={{
            width: 310,
            height: 600,
            backgroundColor: '#1a0f0c',
            border: '14px solid #352019',
            borderBottom: 'none',
            position: 'relative',
            perspective: 900,
            boxShadow: '0 0 90px rgba(250, 224, 152, 0.35)',
          }}
        >
          {/* Radiant opening inside frame */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, #fff5d6 0%, #f5d88f 75%, #e6be6a 100%)',
            }}
          />

          {/* Swinging wooden door leaf */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: '84%',
              backgroundColor: '#6d3e2d',
              borderRight: '5px solid #fbe8b8',
              transformOrigin: 'left center',
              transform: `rotateY(-${doorAngle}deg)`,
              boxShadow: 'inset -18px 0 36px rgba(0,0,0,0.45)',
            }}
          >
            {/* Brass doorknob */}
            <div
              style={{
                position: 'absolute',
                right: 26,
                top: '51%',
                width: 22,
                height: 22,
                borderRadius: '50%',
                backgroundColor: '#e8c266',
                boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
              }}
            />
          </div>
        </div>

        {/* Minimalist human silhouette standing left of doorway */}
        <div
          style={{
            position: 'absolute',
            left: 225,
            top: 410,
            opacity: silEnter,
            transform: `translateX(${interpolate(silEnter, [0, 1], [-28, 0])}px)`,
          }}
        >
          <svg width="120" height="230" viewBox="0 0 120 230">
            {/* Head */}
            <circle cx="60" cy="36" r="22" fill="#2c2420" stroke="#e8c996" strokeWidth="2.5" />
            {/* Hair / cap */}
            <path d="M38 34 A22 22 0 0 1 82 34 Z" fill="#1e2436" />
            {/* Torso */}
            <rect x="34" y="64" width="52" height="78" rx="14" fill="#6b5641" stroke="#1b1210" strokeWidth="3" />
            {/* Legs */}
            <rect x="38" y="138" width="20" height="72" rx="6" fill="#243044" stroke="#1b1210" strokeWidth="3" />
            <rect x="62" y="138" width="20" height="72" rx="6" fill="#243044" stroke="#1b1210" strokeWidth="3" />
            {/* Shoes */}
            <ellipse cx="46" cy="212" rx="14" ry="7" fill="#1a1412" />
            <ellipse cx="74" cy="212" rx="14" ry="7" fill="#1a1412" />
          </svg>
        </div>
      </div>

      {/* Bottom subtle chapter tag */}
      <div
        style={{
          position: 'absolute',
          bottom: 295,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: silEnter,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: '0.16em',
            color: PALETTE.introGold,
            border: '2px solid rgba(242,199,92,0.5)',
            padding: '10px 26px',
            borderRadius: 999,
            backgroundColor: 'rgba(20,12,10,0.5)',
          }}
        >
          00:00 • INTRO
        </div>
      </div>
    </PaperTexture>
  );
};
