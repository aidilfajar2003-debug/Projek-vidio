import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SUBTITLE_CUES } from '../constants';
import { FONTS } from '../fonts';

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeCue = SUBTITLE_CUES.find(
    (cue) => currentSec >= cue.startSec && currentSec <= cue.endSec,
  );

  if (!activeCue) {
    return null;
  }

  const cueDuration = Math.max(0.1, activeCue.endSec - activeCue.startSec);
  const progress = Math.max(
    0,
    Math.min(1, (currentSec - activeCue.startSec) / cueDuration),
  );
  const activeWordIndex = Math.min(
    activeCue.words.length - 1,
    Math.floor(progress * activeCue.words.length),
  );

  const localFrame = Math.max(0, Math.round((currentSec - activeCue.startSec) * fps));
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 180 },
  });
  const translateY = interpolate(enter, [0, 1], [16, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const theme = activeCue.theme ?? 'dark';
  const baseTextColor =
    theme === 'light'
      ? '#1d1b18'
      : theme === 'yellow'
        ? '#1a1612'
        : '#f7f3e8';
  const dimmedOpacity = theme === 'yellow' ? 0.55 : 0.48;
  const highlightBg = theme === 'yellow' ? '#ffffff' : '#f2b93b';
  const highlightText = '#151312';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 132,
        left: 72,
        right: 72,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 50,
        pointerEvents: 'none',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px 12px',
          maxWidth: 920,
          textAlign: 'center',
          padding: '16px 24px',
          borderRadius: 18,
          backgroundColor:
            theme === 'dark'
              ? 'rgba(12, 12, 18, 0.45)'
              : theme === 'light'
                ? 'rgba(255, 252, 246, 0.42)'
                : 'rgba(240, 200, 29, 0.35)',
          backdropFilter: 'blur(4px)',
        }}
      >
        {activeCue.words.map((word, index) => {
          const isCurrent = index === activeWordIndex;
          const isPast = index < activeWordIndex;
          return (
            <span
              key={`${word}-${index}`}
              style={{
                fontFamily: FONTS.mono,
                fontSize: 36,
                fontWeight: isCurrent ? 700 : 600,
                lineHeight: 1.35,
                padding: isCurrent ? '2px 12px' : '2px 4px',
                borderRadius: 8,
                backgroundColor: isCurrent ? highlightBg : 'transparent',
                color: isCurrent ? highlightText : baseTextColor,
                opacity: isCurrent ? 1 : isPast ? 0.92 : dimmedOpacity,
                boxShadow: isCurrent ? '0 4px 0 rgba(0,0,0,0.18)' : 'none',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
