import type { TtsRate } from '../types';

let cachedZhVoice: SpeechSynthesisVoice | null = null;
let currentRate: TtsRate = 1.0;

export function setDefaultTtsRate(rate: TtsRate): void {
  currentRate = rate;
}

export function getDefaultTtsRate(): TtsRate {
  return currentRate;
}

function resolveZhVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return cachedZhVoice;

  const preferred =
    voices.find((v) => v.lang.toLowerCase() === 'zh-cn' && /xiaoxiao|yaoyao|huihui|google|tingting|meijia/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase() === 'zh-cn') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh')) ||
    null;

  cachedZhVoice = preferred;
  return preferred;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    resolveZhVoice();
  };
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakChinese(text: string, rateOverride?: TtsRate, onEnd?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }
  const clean = text.trim();
  if (!clean) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = 'zh-CN';
  utterance.rate = rateOverride ?? currentRate;
  utterance.pitch = 1.0;

  const voice = resolveZhVoice();
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
}

export function speakSequence(texts: string[], rateOverride?: TtsRate, onStep?: (index: number) => void, onComplete?: () => void): () => void {
  let cancelled = false;
  let index = 0;

  const playNext = () => {
    if (cancelled || index >= texts.length) {
      onStep?.(-1);
      onComplete?.();
      return;
    }
    const i = index;
    onStep?.(i);
    index += 1;
    speakChinese(texts[i], rateOverride, () => {
      if (!cancelled) {
        setTimeout(playNext, 350);
      }
    });
  };

  playNext();

  return () => {
    cancelled = true;
    stopSpeaking();
    onStep?.(-1);
  };
}
