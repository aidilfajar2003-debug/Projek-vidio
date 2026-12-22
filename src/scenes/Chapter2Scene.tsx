import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PaperTexture } from '../components/PaperTexture';
import { HeaderSeal } from '../components/HeaderSeal';
import { AnimatedCard } from '../components/AnimatedCard';
import { PALETTE } from '../constants';
import { FONTS } from '../fonts';

// Part A: Navy grid brain explanation (PFC, Otak Tengah, Dopamin) — first 25s (750 frames)
const BrainSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 125 },
  });

  // Animated ECG/dopamine pulse drawing across width
  const pulseOffset = -(frame * 6) % 240;

  return (
    <PaperTexture
      backgroundColor={PALETTE.ch2Navy}
      glowColor="rgba(68, 92, 165, 0.25)"
      pattern="grid"
      patternColor="rgba(255, 255, 255, 0.08)"
      grainOpacity={0.09}
    >
      <HeaderSeal
        label="BABAK 02®"
        sealText="OTAK • DOPAMIN • EMPATI • "
        darkText={false}
        accentColor="#ff5f6d"
      />

      {/* Title */}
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
            fontSize: 112,
            lineHeight: 0.96,
            color: '#faf3e4',
            textTransform: 'uppercase',
            textShadow: '6px 6px 0 rgba(224, 122, 148, 0.55)',
          }}
        >
          EMPATI MATI &amp;
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 112,
            lineHeight: 0.98,
            color: PALETTE.ch2Coral,
            textTransform: 'uppercase',
            textShadow: '6px 6px 0 rgba(12, 16, 30, 0.9)',
          }}
        >
          POLA ABUSIVE
        </div>
        <div
          style={{
            fontFamily: FONTS.handwriting,
            fontSize: 54,
            fontWeight: 700,
            color: PALETTE.introGold,
            marginTop: 12,
          }}
        >
          apa yang terjadi di dalam otak?
        </div>
      </div>

      {/* Brain Regions Cards */}
      <div
        style={{
          position: 'absolute',
          top: 620,
          left: 72,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          zIndex: 20,
        }}
      >
        <AnimatedCard
          delayFrames={24}
          variant="cream"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            padding: '28px 34px',
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: '50%',
              backgroundColor: PALETTE.ch2Red,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              color: '#fff',
              fontFamily: FONTS.display,
              fontSize: 32,
            }}
          >
            PFC
          </div>
          <div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 40,
                color: '#171513',
                letterSpacing: '0.02em',
              }}
            >
              PREFRONTAL CORTEX MELEMAH
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 24,
                color: '#4a4540',
                marginTop: 6,
              }}
            >
              pusat logika, kontrol diri &amp; empati
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard
          delayFrames={90}
          variant="navy"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            padding: '28px 34px',
            borderColor: 'rgba(242,199,92,0.45)',
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: '50%',
              backgroundColor: PALETTE.introGold,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              color: '#171513',
              fontFamily: FONTS.display,
              fontSize: 28,
            }}
          >
            MID
          </div>
          <div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 40,
                color: PALETTE.introGold,
                letterSpacing: '0.02em',
              }}
            >
              OTAK TENGAH DIBANJIRI
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 24,
                color: '#d8deee',
                marginTop: 6,
              }}
            >
              didorong impuls &amp; kejaran sensasi cepat
            </div>
          </div>
        </AnimatedCard>
      </div>

      {/* Glowing Dopamine Waveform ECG */}
      <div
        style={{
          position: 'absolute',
          top: 1030,
          left: 0,
          right: 0,
          height: 180,
          overflow: 'hidden',
          zIndex: 15,
        }}
      >
        <svg width="1080" height="180" viewBox="0 0 1080 180">
          <defs>
            <filter id="ecg-glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g transform={`translate(${pulseOffset}, 0)`}>
            <polyline
              points="-240,100 -180,100 -160,34 -138,142 -116,100 -40,100 -20,82 0,100 80,100 100,26 122,148 144,100 220,100 240,78 260,100 340,100 360,24 382,148 404,100 480,100 500,80 520,100 600,100 620,28 642,146 664,100 740,100 760,78 780,100 860,100 880,26 902,146 924,100 1000,100 1020,80 1040,100 1120,100 1140,26 1162,148 1184,100 1320,100"
              fill="none"
              stroke={PALETTE.ch2Coral}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#ecg-glow)"
            />
          </g>
        </svg>
      </div>

      {/* Crimson Alert Pill */}
      <div
        style={{
          position: 'absolute',
          top: 1230,
          left: 72,
          right: 72,
          zIndex: 20,
        }}
      >
        <AnimatedCard delayFrames={165} variant="crimson" style={{ padding: '30px 36px' }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: '0.02em',
              textAlign: 'center',
            }}
          >
            RESEPTOR DOPAMIN MENUMPUL &rarr; MINTA DOSIS LEBIH
          </div>
        </AnimatedCard>
      </div>

      {/* Bottom Tag */}
      <div
        style={{
          position: 'absolute',
          bottom: 295,
          left: 72,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 23,
            fontWeight: 700,
            color: '#171513',
            backgroundColor: PALETTE.ch2Paper,
            padding: '10px 24px',
            borderRadius: 10,
          }}
        >
          NEUROBIOLOGI &bull; DESENSITISASI
        </div>
      </div>
    </PaperTexture>
  );
};

// Part B: Cream lined paper with 2-column comparison table, pencil writing, check/cross icons & multiplier counter
const ComparisonTableSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  // Animated typing progress for table rows
  const row1Progress = interpolate(frame, [20, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const row2Progress = interpolate(frame, [130, 240], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const row3Progress = interpolate(frame, [250, 360], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animated multiplier counter (1x -> 10x -> 100x)
  const multiplierVal = Math.round(
    interpolate(frame, [320, 480], [1, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  // Pencil position tracking active writing line
  const pencilX =
    frame < 120
      ? interpolate(row1Progress, [0, 1], [150, 450])
      : frame < 240
        ? interpolate(row2Progress, [0, 1], [590, 910])
        : interpolate(row3Progress, [0, 1], [590, 910]);
  const pencilY = frame < 120 ? 730 : frame < 240 ? 855 : 980;
  const pencilBob = Math.sin(frame * 0.7) * 5;
  const showPencil = frame < 390;

  return (
    <PaperTexture
      backgroundColor={PALETTE.ch2Paper}
      pattern="lined"
      patternColor="rgba(60, 50, 40, 0.08)"
      grainOpacity={0.07}
    >
      <HeaderSeal
        label="BABAK 02®"
        sealText="PERBANDINGAN • POLA • NYATA • "
        darkText={true}
        accentColor="#b52831"
      />

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 268,
          left: 72,
          right: 72,
          transform: `translateY(${interpolate(titleEnter, [0, 1], [30, 0])}px)`,
          opacity: titleEnter,
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 108,
            lineHeight: 0.98,
            color: '#181414',
            textTransform: 'uppercase',
            textShadow: '6px 6px 0 rgba(224, 122, 148, 0.45)',
          }}
        >
          PERBANDINGAN POLA
        </div>
      </div>

      {/* 2-Column Thick-Bordered Ledger Table */}
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 72,
          right: 72,
          height: 700,
          border: '5px solid #181414',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          boxShadow: '12px 12px 0 rgba(24, 20, 20, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 15,
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            borderBottom: '5px solid #181414',
            height: 112,
          }}
        >
          <div
            style={{
              flex: 1,
              borderRight: '5px solid #181414',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              fontFamily: FONTS.display,
              fontSize: 48,
              color: PALETTE.ch2Green,
              letterSpacing: '0.02em',
            }}
          >
            <span>&#10003;</span>
            <span>POLA SEHAT</span>
          </div>
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              fontFamily: FONTS.display,
              fontSize: 48,
              color: PALETTE.ch2Red,
              letterSpacing: '0.02em',
            }}
          >
            <span>&#10005;</span>
            <span>RUSAK / ABUSIVE</span>
          </div>
        </div>

        {/* Table Body */}
        <div style={{ display: 'flex', flex: 1 }}>
          {/* Left Column */}
          <div
            style={{
              flex: 1,
              borderRight: '5px solid #181414',
              padding: '38px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 44,
            }}
          >
            <div style={{ opacity: row1Progress > 0.05 ? 1 : 0 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, color: PALETTE.ch2Green }}>
                &#10003; Hadir &amp; mendengar
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#453f3a', marginTop: 8 }}>
                peka saat pasangan lelah
              </div>
            </div>

            <div style={{ opacity: row2Progress > 0.05 ? 1 : 0 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, color: PALETTE.ch2Green }}>
                &#10003; Sabar berdialog
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#453f3a', marginTop: 8 }}>
                menjaga nada bicara
              </div>
            </div>

            <div style={{ opacity: row3Progress > 0.05 ? 1 : 0 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, color: PALETTE.ch2Green }}>
                &#10003; Hormat &amp; aman
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#453f3a', marginTop: 8 }}>
                empati tetap hidup
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div
            style={{
              flex: 1,
              padding: '38px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 44,
            }}
          >
            <div style={{ opacity: row1Progress > 0.5 ? 1 : 0 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, color: PALETTE.ch2Red }}>
                &#10005; Dingin &amp; cuek
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#453f3a', marginTop: 8 }}>
                perasaan diabaikan
              </div>
            </div>

            <div style={{ opacity: row2Progress > 0.15 ? 1 : 0 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, color: PALETTE.ch2Red }}>
                &#10005; Mudah meledak
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#453f3a', marginTop: 8 }}>
                defensif &amp; menyalahkan
              </div>
            </div>

            <div style={{ opacity: row3Progress > 0.15 ? 1 : 0 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, color: PALETTE.ch2Red }}>
                &#10005; Kasar / abusive
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#453f3a', marginTop: 8 }}>
                luka emosional dalam
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Writing Pencil SVG */}
      {showPencil && (
        <div
          style={{
            position: 'absolute',
            left: pencilX,
            top: pencilY + pencilBob,
            transform: 'rotate(-28deg)',
            zIndex: 30,
            pointerEvents: 'none',
          }}
        >
          <svg width="90" height="160" viewBox="0 0 90 160">
            {/* Pencil body */}
            <rect x="30" y="10" width="26" height="106" rx="4" fill="#1e1c1a" />
            {/* Gold ferrule */}
            <rect x="30" y="10" width="26" height="16" fill="#d9a536" />
            {/* Wood tip */}
            <polygon points="30,116 56,116 43,146" fill="#e5c391" />
            {/* Graphite tip */}
            <polygon points="39,136 47,136 43,148" fill="#111111" />
          </svg>
        </div>
      )}

      {/* Animated Multiplier Counter Card */}
      <div
        style={{
          position: 'absolute',
          top: 1225,
          left: 72,
          right: 72,
          zIndex: 25,
        }}
      >
        <AnimatedCard
          delayFrames={300}
          variant="charcoal"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '26px 40px',
          }}
        >
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 24, color: '#d7cfc2' }}>
              RISIKO KONFLIK MENINGKAT
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: PALETTE.introGold, marginTop: 4 }}>
              jika dibiarkan tanpa pemulihan
            </div>
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 92,
              color: PALETTE.ch2Coral,
              lineHeight: 1,
            }}
          >
            {multiplierVal}x
          </div>
        </AnimatedCard>
      </div>
    </PaperTexture>
  );
};

export const Chapter2Scene: React.FC = () => {
  const frame = useCurrentFrame();
  // First 25s (750 frames): Navy Brain Explanation
  // Next 25s (750 frames): Cream Lined Paper Comparison Table
  if (frame < 750) {
    return <BrainSection />;
  }
  return <ComparisonTableSection />;
};
