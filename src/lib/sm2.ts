export interface SM2Input {
  quality: number;
  prevInterval: number;
  prevEF: number;
  repetitions: number;
}

export function calculateSM2({ quality, prevInterval, prevEF, repetitions }: SM2Input) {
  let interval: number;
  let ef: number;
  let nextRepetitions: number;

  if (quality < 3) {
    interval = 1;
    ef = prevEF;
    nextRepetitions = 0;
  } else {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(prevInterval * prevEF);
    }

    ef = prevEF + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (ef < 1.3) ef = 1.3;
    nextRepetitions = repetitions + 1;
  }

  return { interval, easinessFactor: ef, repetitions: nextRepetitions };
}
