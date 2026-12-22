import { loadFont as loadAnton } from '@remotion/google-fonts/Anton';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';
import { loadFont as loadCaveat } from '@remotion/google-fonts/Caveat';

export const antonFont = loadAnton('normal', {
  weights: ['400'],
  subsets: ['latin'],
});

export const monoFont = loadJetBrainsMono('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const caveatFont = loadCaveat('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

export const FONTS = {
  display: antonFont.fontFamily,
  mono: monoFont.fontFamily,
  handwriting: caveatFont.fontFamily,
};
