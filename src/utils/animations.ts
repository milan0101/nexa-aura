import type { MotionProps } from 'framer-motion';
import { motion as motionTokens } from '../design-system/tokens/motion';

const viewport = { once: true, margin: '-56px' };
const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp = (delay = 0): MotionProps => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport,
  transition: { duration: Number.parseFloat(motionTokens.slower) / 1000, delay, ease },
});

export const fadeIn = (delay = 0): MotionProps => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: Number.parseFloat(motionTokens.slow) / 1000, delay, ease: 'easeOut' },
});

export const slideLeft = (delay = 0): MotionProps => ({
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
  viewport,
  transition: { duration: Number.parseFloat(motionTokens.slower) / 1000, delay, ease },
});

export const slideRight = (delay = 0): MotionProps => ({
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport,
  transition: { duration: Number.parseFloat(motionTokens.slower) / 1000, delay, ease },
});
