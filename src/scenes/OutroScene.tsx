import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PaperTexture } from '../components/PaperTexture';
import { HeaderSeal } from '../components/HeaderSeal';
import { AnimatedCard } from '../components/AnimatedCard';
import { PALETTE } from '../constants';
import { FONTS } from '../fonts';

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Dramatic animated counter toward 1000 scenes
  const countProgress = interpolate(frame, [45, 320], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Ease out cubic so it slows dramatically near 1000
  const easedCount = 1 - Math.pow(1 - countProgress, 3);
  const sceneCount = Math.round(easedCount * 1000);

  const closingEnter = spring({
    frame: Math.max(0, frame - 340),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <PaperTexture
      backgroundColor={PALETTE.outroBg}
      glowColor="rgba(180, 130, 62, 0.16)"
      pattern="lined"
      patternColor="rgba(255, 245, 225, 0.06)"
      grainOpacity={0.11}
    >
      <HeaderSeal
        label="PENUTUP®"
        sealText="UNTUK • PARA • ISTRI • KUAT • "
        darkText={false}
        accentColor="#f2b93b"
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
            fontSize: 116,
            lineHeight: 0.96,
            color: PALETTE.outroPaper,
            textTransform: 'uppercase',
            textShadow: '6px 6px 0 rgba(0,0,0,0.65)',
          }}
        >
          UNTUK
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 128,
            lineHeight: 0.96,
            color: PALETTE.outroGold,
            textTransform: 'uppercase',
            textShadow: '6px 6px 0 rgba(0,0,0,0.75)',
          }}
        >
          PARA ISTRI
        </div>
      </div>

      {/* High-Contrast Notebook Paper Counter Card */}
      <div
        style={{
          position: 'absolute',
          top: 585,
          left: 72,
          right: 72,
          zIndex: 20,
        }}
      >
        <AnimatedCard
          delayFrames={24}
          variant="cream"
          rotationDeg={-1}
          style={{
            padding: '44px 42px',
            border: '4px solid #f2b93b',
            backgroundImage:
              'linear-gradient(to bottom, rgba(24,20,18,0.06) 1.5px, transparent 1.5px)',
            backgroundSize: '100% 52px',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 28,
              fontWeight: 700,
              color: '#463f38',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            1 MANUSIA TIDAK BISA MELAWAN
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 20,
              margin: '12px 0 18px',
            }}
          >
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 184,
                lineHeight: 0.9,
                color: PALETTE.outroAccent,
                textShadow: '6px 6px 0 rgba(23,21,19,0.14)',
              }}
            >
              {sceneCount.toLocaleString('id-ID')}
            </span>
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 64,
                color: '#181513',
                textTransform: 'uppercase',
              }}
            >
              ADEGAN PALSU
            </span>
          </div>

          <div
            style={{
              fontFamily: FONTS.handwriting,
              fontSize: 54,
              fontWeight: 700,
              color: '#29221d',
              marginTop: 6,
            }}
          >
            ini bukan salahmu &mdash; bukan karena kamu kurang.
          </div>
        </AnimatedCard>

        {/* Firm Closing Statement Card */}
        <div
          style={{
            marginTop: 58,
            opacity: closingEnter,
            transform: `translateY(${interpolate(closingEnter, [0, 1], [32, 0])}px)`,
          }}
        >
          <div
            style={{
              borderLeft: `10px solid ${PALETTE.outroGold}`,
              paddingLeft: 32,
              paddingTop: 6,
              paddingBottom: 6,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 68,
                lineHeight: 1.04,
                color: PALETTE.outroPaper,
                textTransform: 'uppercase',
              }}
            >
              KAMU BERHAK DICINTAI
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 68,
                lineHeight: 1.04,
                color: PALETTE.outroGold,
                textTransform: 'uppercase',
                marginTop: 6,
              }}
            >
              DENGAN UTUH &amp; SADAR.
            </div>
          </div>

          <div
            style={{
              marginTop: 40,
              display: 'inline-block',
              fontFamily: FONTS.mono,
              fontSize: 26,
              fontWeight: 700,
              color: '#171513',
              backgroundColor: PALETTE.outroGold,
              padding: '12px 28px',
              borderRadius: 10,
              boxShadow: '6px 6px 0 rgba(255,255,255,0.18)',
            }}
          >
            KEJUJURAN &bull; BATASAN &bull; PEMULIHAN
          </div>
        </div>
      </div>
    </PaperTexture>
  );
};
