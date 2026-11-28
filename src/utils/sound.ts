// Tiny synthesized sound effects, no audio files needed.
let ctx: AudioContext | null = null;

export const isMuted = () =>
  typeof window !== "undefined" && localStorage.getItem("muted") === "true";

export const setMuted = (muted: boolean) =>
  localStorage.setItem("muted", String(muted));

const tone = (
  freq: number,
  start: number,
  length: number,
  type: OscillatorType = "square",
  volume = 0.05
) => {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ctx.currentTime + start;
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length);
};

const play = (fn: () => void, vibrate?: number | number[]) => {
  if (isMuted() || typeof window === "undefined") return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    fn();
  } catch {
    // audio not available, stay silent
  }
  if (vibrate) navigator.vibrate?.(vibrate);
};

export const sfx = {
  flip: () => play(() => [0, 0.1, 0.2].forEach((s) => tone(520, s, 0.06))),
  win: () =>
    play(
      () =>
        [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.18, "square", 0.06)),
      [60, 40, 60, 40, 120]
    ),
  almost: () =>
    play(() => {
      tone(440, 0, 0.12, "triangle", 0.08);
      tone(415, 0.12, 0.25, "triangle", 0.08);
    }, 30),
  lose: () => play(() => tone(180, 0, 0.22, "triangle", 0.08), 20),
  unlock: () =>
    play(() => [784, 988, 1319].forEach((f, i) => tone(f, i * 0.07, 0.15)), [40, 30, 40]),
};
