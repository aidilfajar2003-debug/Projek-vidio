import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { CHAPTER_TIMES } from './constants';
import { IntroScene } from './scenes/IntroScene';
import { Chapter1Scene } from './scenes/Chapter1Scene';
import { Chapter2Scene } from './scenes/Chapter2Scene';
import { Chapter3Scene } from './scenes/Chapter3Scene';
import { OutroScene } from './scenes/OutroScene';
import { Subtitles } from './components/Subtitles';

export type MainVideoProps = {
  audioFile?: string;
};

export const MainVideo: React.FC<MainVideoProps> = ({
  audioFile = 'Narasi.mp3',
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const introFrom = Math.round(CHAPTER_TIMES.intro.start * fps);
  const introDur = Math.round((CHAPTER_TIMES.intro.end - CHAPTER_TIMES.intro.start) * fps);

  const ch1From = Math.round(CHAPTER_TIMES.chapter1.start * fps);
  const ch1Dur = Math.round((CHAPTER_TIMES.chapter1.end - CHAPTER_TIMES.chapter1.start) * fps);

  const ch2From = Math.round(CHAPTER_TIMES.chapter2.start * fps);
  const ch2Dur = Math.round((CHAPTER_TIMES.chapter2.end - CHAPTER_TIMES.chapter2.start) * fps);

  const ch3From = Math.round(CHAPTER_TIMES.chapter3.start * fps);
  const ch3Dur = Math.round((CHAPTER_TIMES.chapter3.end - CHAPTER_TIMES.chapter3.start) * fps);

  const outroFrom = Math.round(CHAPTER_TIMES.outro.start * fps);
  const outroDur = Math.max(1, durationInFrames - outroFrom);

  return (
    <AbsoluteFill style={{ backgroundColor: '#161414' }}>
      <Audio src={staticFile(audioFile)} />

      <Sequence from={introFrom} durationInFrames={introDur} name="Intro">
        <IntroScene />
      </Sequence>

      <Sequence from={ch1From} durationInFrames={ch1Dur} name="Babak 1 - Hubungan Intim Rusak">
        <Chapter1Scene />
      </Sequence>

      <Sequence from={ch2From} durationInFrames={ch2Dur} name="Babak 2 - Empati Mati & Abusive">
        <Chapter2Scene />
      </Sequence>

      <Sequence from={ch3From} durationInFrames={ch3Dur} name="Babak 3 - Sulit Diajak Bicara">
        <Chapter3Scene />
      </Sequence>

      <Sequence from={outroFrom} durationInFrames={outroDur} name="Penutup - Untuk Para Istri">
        <OutroScene />
      </Sequence>

      <Subtitles />
    </AbsoluteFill>
  );
};
