import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PaperTexture } from '../components/PaperTexture';
import { HeaderSeal } from '../components/HeaderSeal';
import { AnimatedCard, TiltedBadge } from '../components/AnimatedCard';
import { PALETTE } from '../constants';
import { FONTS } from '../fonts';

const HazardRibbon: React.FC<{ top: number; direction?: number }> = ({
  top,
  direction = 1,
}) => {
  const frame = useCurrentFrame();
  const shift = ((frame * 2.5 * direction) % 88) - 88;

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: -120,
        right: -120,
        height: 46,
        overflow: 'hidden',
        zIndex: 15,
      }}
    >
      <div
        style={{
          width: '140%',
          height: '100%',
          transform: `translateX(${shift}px)`,
          backgroundImage:
            'repeating-linear-gradient(-55deg, #171513 0px, #171513 34px, #f0c81d 34px, #f0c81d 68px)',
        }}
      />
    </div>
  );
};

export const Chapter3Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const noteEnter = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  return (
    <PaperTexture
      backgroundColor={PALETTE.ch3Yellow}
      glowColor="rgba(255, 240, 140, 0.32)"
      pattern="hazard"
      patternColor="rgba(23, 21, 19, 0.08)"
      grainOpacity={0.09}
    >
      <HeaderSeal
        label="BABAK 03®"
        sealText="HATI-HATI • GELISAH • SAKAU • "
        darkText={true}
        accentColor="#c62828"
      />

      {/* Top Diagonal Hazard Ribbon */}
      <HazardRibbon top={232} direction={1} />

      {/* Big Black Condensed Title with White Shadow */}
      <div
        style={{
          position: 'absolute',
          top: 318,
          left: 72,
          right: 72,
          transform: `translateY(${interpolate(titleEnter, [0, 1], [32, 0])}px)`,
          opacity: titleEnter,
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 120,
            lineHeight: 0.96,
            color: PALETTE.ch3Ink,
            textTransform: 'uppercase',
            textShadow: '7px 7px 0 #ffffff',
          }}
        >
          TAPI HATI-HATI.
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 96,
            lineHeight: 1.0,
            color: PALETTE.ch3Red,
            textTransform: 'uppercase',
            textShadow: '5px 5px 0 #ffffff',
            marginTop: 8,
          }}
        >
          SULIT DIAJAK BICARA
        </div>
      </div>

      {/* Main White/Cream Editorial Card */}
      <div
        style={{
          position: 'absolute',
          top: 635,
          left: 72,
          right: 72,
          zIndex: 20,
        }}
      >
        <AnimatedCard
          delayFrames={24}
          variant="white"
          style={{ width: 760, padding: '42px 46px' }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 64,
              color: PALETTE.ch3Ink,
              lineHeight: 1.02,
              marginBottom: 14,
            }}
          >
            REAKSI SAAT DITEGUR
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 34,
              fontWeight: 500,
              color: '#342f2a',
              marginBottom: 28,
            }}
          >
            bukan tenang &rarr; tapi meledak &amp; defensif
          </div>

          <div
            style={{
              borderTop: '4px dashed #171513',
              margin: '20px 0 28px',
              opacity: 0.35,
            }}
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: FONTS.mono,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.ch3Red,
            }}
          >
            <span>&bull; Mudah marah</span>
            <span>&bull; Menarik diri</span>
            <span>&bull; Gelisah</span>
          </div>
        </AnimatedCard>

        {/* Rotated Stamp Badge: HATI-HATI / GELISAH & SAKAU */}
        <div
          style={{
            marginTop: 58,
            display: 'flex',
            justifyContent: 'flex-end',
            paddingRight: 18,
          }}
        >
          <TiltedBadge
            text="HATI-HATI / GELISAH & SAKAU"
            delayFrames={95}
            rotationDeg={-4.5}
            color={PALETTE.ch3Red}
            borderColor={PALETTE.ch3Red}
            bgColor="rgba(255, 252, 240, 0.92)"
            fontSize={52}
            style={{
              padding: '16px 38px',
              boxShadow: '8px 8px 0 #171513',
            }}
          />
        </div>

        {/* Handwritten Equation Note */}
        <div
          style={{
            marginTop: 62,
            opacity: noteEnter,
            transform: `translateY(${interpolate(noteEnter, [0, 1], [18, 0])}px) rotate(-1.5deg)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.handwriting,
              fontSize: 64,
              fontWeight: 700,
              color: PALETTE.ch3Ink,
            }}
          >
            diam bukan tenang &ne; hati yang gelisah
          </div>
        </div>
      </div>

      {/* Bottom Diagonal Hazard Ribbon */}
      <HazardRibbon top={1450} direction={-1} />
    </PaperTexture>
  );
};
