export function rollDie(): number {
  return Math.floor(Math.random() * 6) + 1;
}

/** Three sides show 1 and three sides are blank. 1 means a point chance. */
export function rollPointDie(): 0 | 1 {
  return rollDie() <= 3 ? 1 : 0;
}

export function isPointRoll(face: number) {
  return face === 1;
}

/** Category die sides 1-5 offer two categories. Side 6 is white and means any category. */
export function categoryChoices(face: number): number[] {
  if (face === 6) return [0, 1, 2, 3, 4];
  const first = face - 1;
  const second = face % 5;
  return [first, second];
}

export const CATEGORY_COLORS = ["#f5c518", "#e21b3c", "#1368ce", "#1c1c1c", "#26890c"] as const;

export function playDiceSound() {
  const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return;

  const context = new AudioContextClass();
  const now = context.currentTime;

  for (let i = 0; i < 4; i += 1) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = 180 + i * 70;
    gain.gain.setValueAtTime(0.0001, now + i * 0.07);
    gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.07 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.06);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now + i * 0.07);
    oscillator.stop(now + i * 0.07 + 0.07);
  }

  window.setTimeout(() => {
    void context.close();
  }, 500);
}
