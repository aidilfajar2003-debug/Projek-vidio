import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PaperTexture } from '../components/PaperTexture';
import { HeaderSeal } from '../components/HeaderSeal';
import { AnimatedCard, TiltedBadge } from '../components/AnimatedCard';
import { PALETTE } from '../constants';
import { FONTS } from '../fonts';

export const Chapter1Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const sketchEnter = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const noteEnter = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Gentle breathing motion for minimalist illustration
  const floatY = Math.sin((frame / fps) * 2.2) * 8;

  return (
    <PaperTexture
      backgroundColor={PALETTE.ch1Bg}
      glowColor="rgba(255, 224, 236, 0.28)"
      pattern="dots"
      patternColor="rgba(115, 42, 70, 0.16)"
      grainOpacity={0.09}
    >
      <HeaderSeal
        label="BABAK 01®"
        sealText="HUBUNGAN • INTIM • RUSAK • "
        darkText={false}
        accentColor="#8c1d30"
      />

      {/* Giant Condensed Title */}
      <div
        style={{
          position: 'absolute',
          top: 268,
          left: 72,
          right: 72,
          transform: `translateY(${interpolate(titleEnter, [0, 1], [35, 0])}px)`,
          opacity: titleEnter,
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 118,
            lineHeight: 0.96,
            color: PALETTE.ch1Dark,
            textTransform: 'uppercase',
            textShadow: '5px 5px 0 rgba(255,255,255,0.45)',
          }}
        >
          HUBUNGAN INTIM
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 118,
            lineHeight: 0.98,
            color: PALETTE.ch1Crimson,
            textTransform: 'uppercase',
            textShadow: '5px 5px 0 rgba(255,255,255,0.48)',
          }}
        >
          PERLAHAN RUSAK?
        </div>
      </div>

      {/* Main Content Area */}
      <div
        style={{
          position: 'absolute',
          top: 590,
          left: 72,
          right: 72,
          zIndex: 20,
        }}
      >
        {/* Top row: Cream Card + Minimalist Line-Art Heart/Distance */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 28,
          }}
        >
          <AnimatedCard
            delayFrames={18}
            variant="cream"
            style={{ width: 610, padding: '32px 36px' }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 34,
                fontWeight: 600,
                color: '#2d2926',
                marginBottom: 14,
              }}
            >
              seharusnya hangat
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 34,
                fontWeight: 700,
                color: PALETTE.ch1Crimson,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <span>→</span>
              <span>malah terasa hambar?</span>
            </div>
          </AnimatedCard>

          {/* Minimalist Editorial Line-Art Illustration */}
          <div
            style={{
              width: 260,
              display: 'flex',
              justifyContent: 'center',
              opacity: sketchEnter,
              transform: `translateY(${floatY}px) scale(${sketchEnter})`,
            }}
          >
            <svg width="240" height="240" viewBox="0 0 240 240">
              {/* Broken heart minimal sketch */}
              <path
                d="M120 200 C120 200 36 146 36 86 C36 56 60 36 86 36 C104 36 116 48 120 62"
                fill="rgba(243,237,225,0.45)"
                stroke="#8c1d30"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M120 200 C120 200 204 146 204 86 C204 56 180 36 154 36 C136 36 124 48 120 62"
                fill="rgba(243,237,225,0.45)"
                stroke="#8c1d30"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Crack lightning line */}
              <polyline
                points="120,62 104,96 134,122 108,158 120,198"
                fill="none"
                stroke="#23232e"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Small floating spark lines */}
              <line x1="188" y1="22" x2="202" y2="8" stroke="#8c1d30" strokeWidth="5" strokeLinecap="round" />
              <line x1="208" y1="44" x2="226" y2="38" stroke="#8c1d30" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Tilted Bold Frame Badge: PADAHAL... */}
        <div style={{ marginTop: 72, marginBottom: 72, paddingLeft: 18 }}>
          <TiltedBadge
            text="PADAHAL..."
            delayFrames={75}
            rotationDeg={-3.5}
            color="#1c1921"
            borderColor="#1c1921"
            bgColor="rgba(255,255,255,0.16)"
            fontSize={72}
          />
        </div>

        {/* Dark Charcoal Pill Card */}
        <AnimatedCard
          delayFrames={115}
          variant="charcoal"
          style={{ width: 690, padding: '34px 40px' }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 30,
              fontWeight: 500,
              color: '#e5ddd0',
              marginBottom: 12,
            }}
          >
            realitas pasangan kalah oleh
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 66,
              letterSpacing: '0.02em',
              color: PALETTE.introGold,
              textTransform: 'uppercase',
              lineHeight: 1.04,
            }}
          >
            FANTASI &amp; STIMULUS PALSU
          </div>
        </AnimatedCard>

        {/* Handwritten Annotation */}
        <div
          style={{
            marginTop: 46,
            display: 'flex',
            justifyContent: 'flex-end',
            paddingRight: 28,
            opacity: noteEnter,
            transform: `translateY(${interpolate(noteEnter, [0, 1], [18, 0])}px) rotate(-2deg)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.handwriting,
              fontSize: 64,
              fontWeight: 700,
              color: '#231820',
            }}
          >
            → kedekatan jadi menjauh.
          </div>
        </div>
      </div>

      {/* Bottom Pill Tag */}
      <div
        style={{
          position: 'absolute',
          bottom: 295,
          left: 72,
          opacity: noteEnter,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 24,
            fontWeight: 700,
            color: '#231820',
            backgroundColor: PALETTE.ch1Cream,
            padding: '10px 24px',
            borderRadius: 12,
            boxShadow: '0 4px 0 rgba(35,24,32,0.18)',
          }}
        >
          INTIMASI &bull; STANDAR REALITAS
        </div>
      </div>
    </PaperTexture>
  );
};
