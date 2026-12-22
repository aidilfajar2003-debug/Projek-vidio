import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

export type CardVariant = 'cream' | 'navy' | 'charcoal' | 'crimson' | 'white';

interface AnimatedCardProps {
  children: React.ReactNode;
  delayFrames?: number;
  variant?: CardVariant;
  style?: React.CSSProperties;
  rotationDeg?: number;
}

const CARD_STYLES: Record<CardVariant, { bg: string; color: string; shadow: string; border?: string }> = {
  cream: {
    bg: '#f3ede1',
    color: '#1f1d1a',
    shadow: '0 10px 26px rgba(0,0,0,0.14)',
    border: '2px solid rgba(25,22,20,0.08)',
  },
  navy: {
    bg: '#1c2645',
    color: '#faf4e8',
    shadow: '0 12px 30px rgba(0,0,0,0.3)',
    border: '2px solid rgba(255,255,255,0.12)',
  },
  charcoal: {
    bg: '#2c2c34',
    color: '#f5efe4',
    shadow: '0 12px 26px rgba(0,0,0,0.22)',
  },
  crimson: {
    bg: '#b92c34',
    color: '#ffffff',
    shadow: '0 10px 24px rgba(185,44,52,0.32)',
  },
  white: {
    bg: '#fbf8f3',
    color: '#171513',
    shadow: '0 14px 32px rgba(0,0,0,0.16)',
    border: '3px solid #171513',
  },
};

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  delayFrames = 0,
  variant = 'cream',
  style,
  rotationDeg = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.9 },
  });

  const translateY = interpolate(progress, [0, 1], [48, 0]);
  const scale = interpolate(progress, [0, 1], [0.92, 1]);
  const opacity = interpolate(progress, [0, 0.4, 1], [0, 1, 1]);
  const theme = CARD_STYLES[variant];

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.color,
        borderRadius: 24,
        boxShadow: theme.shadow,
        border: theme.border,
        padding: '28px 34px',
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotationDeg}deg)`,
        opacity,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

interface TiltedBadgeProps {
  text: string;
  delayFrames?: number;
  rotationDeg?: number;
  color?: string;
  borderColor?: string;
  bgColor?: string;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const TiltedBadge: React.FC<TiltedBadgeProps> = ({
  text,
  delayFrames = 0,
  rotationDeg = -3,
  color = '#1a1820',
  borderColor = '#1a1820',
  bgColor = 'transparent',
  fontSize = 62,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 11, stiffness: 190 },
  });

  const scale = interpolate(progress, [0, 1], [1.35, 1]);
  const opacity = interpolate(progress, [0, 0.35, 1], [0, 1, 1]);

  return (
    <div
      style={{
        display: 'inline-block',
        border: `7px solid ${borderColor}`,
        backgroundColor: bgColor,
        padding: '10px 44px',
        transform: `scale(${scale}) rotate(${rotationDeg}deg)`,
        opacity,
        fontFamily: FONTS.display,
        fontSize,
        color,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        lineHeight: 1.05,
        boxShadow: '0 8px 0 rgba(0,0,0,0.12)',
        ...style,
      }}
    >
      {text}
    </div>
  );
};
