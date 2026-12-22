import React from 'react';
import { AbsoluteFill } from 'remotion';

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#f8fafc',
        fontFamily: 'sans-serif',
        fontSize: 72,
        fontWeight: 700,
      }}
    >
      Projek Vidio
    </AbsoluteFill>
  );
};
