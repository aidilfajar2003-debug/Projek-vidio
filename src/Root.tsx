import React from 'react';
import { CalculateMetadataFunction, Composition, staticFile } from 'remotion';
import { MainVideo, MainVideoProps } from './MainVideo';
import {
  FALLBACK_AUDIO_DURATION_SEC,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './constants';

const readAudioDurationInSeconds = (src: string): Promise<number> => {
  if (typeof document === 'undefined') {
    return Promise.resolve(FALLBACK_AUDIO_DURATION_SEC);
  }

  return new Promise((resolve) => {
    const audio = document.createElement('audio');
    audio.preload = 'metadata';

    const finish = (duration: number) => {
      audio.onloadedmetadata = null;
      audio.onerror = null;
      resolve(
        Number.isFinite(duration) && duration > 0
          ? duration
          : FALLBACK_AUDIO_DURATION_SEC,
      );
    };

    audio.onloadedmetadata = () => finish(audio.duration);
    audio.onerror = () => finish(FALLBACK_AUDIO_DURATION_SEC);
    audio.src = src;
  });
};

const calculateMetadata: CalculateMetadataFunction<MainVideoProps> = async ({
  props,
}) => {
  const audioFile = props.audioFile ?? 'Narasi.mp3';
  const durationInSeconds = await readAudioDurationInSeconds(
    staticFile(audioFile),
  );

  return {
    durationInFrames: Math.ceil(durationInSeconds * VIDEO_FPS),
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={MainVideo}
        durationInFrames={Math.ceil(FALLBACK_AUDIO_DURATION_SEC * VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          audioFile: 'Narasi.mp3',
        }}
        calculateMetadata={calculateMetadata}
      />
    </>
  );
};
