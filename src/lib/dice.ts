export function rollDie(): number {
  return Math.floor(Math.random() * 6) + 1;
}

export function isPointRoll(face: number) {
  return face >= 4;
}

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
