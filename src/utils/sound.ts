let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainValue = 0.12,
  delaySec = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const startTime = ctx.currentTime + delaySec;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);

    gainNode.gain.setValueAtTime(0.001, startTime);
    gainNode.gain.exponentialRampToValueAtTime(gainValue, startTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + durationSec);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + durationSec + 0.02);
  } catch {
    // Ignore audio errors when browser blocks autoplay
  }
}

export function playClickSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(540, 0.08, 'triangle', 0.08);
}

export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0.13, 0); // C5
  playTone(659.25, 0.14, 'triangle', 0.13, 0.09); // E5
  playTone(783.99, 0.24, 'triangle', 0.14, 0.18); // G5
}

export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(280, 0.18, 'sawtooth', 0.07, 0);
  playTone(215, 0.26, 'sawtooth', 0.07, 0.14);
}

export function playFanfareSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.15, 'triangle', 0.12, 0);
  playTone(659.25, 0.15, 'triangle', 0.12, 0.12);
  playTone(783.99, 0.15, 'triangle', 0.12, 0.24);
  playTone(1046.5, 0.36, 'triangle', 0.15, 0.36);
}

export function speakIndonesianText(text: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'id-ID';
  utterance.rate = 0.94;
  utterance.pitch = 1.05;
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopIndonesianSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
