"use client";

type SoundKind = "tick" | "pop" | "open" | "success" | "theme";

const SOUND_KEY = "resume-sound-enabled";
const SOUND_EVENT = "resume-sound-change";

const SECTION_SPEECH: Record<string, string> = {
  hero: "Home section",
  about: "About section",
  skills: "Skills section",
  experience: "Experience section",
  projects: "Projects section",
  education: "Education section",
  contact: "Contact section",
};

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(SOUND_KEY);
    // Default ON for tactile & voice feedback unless explicitly muted
    return raw === null ? true : raw === "true";
  } catch {
    return false;
  }
}

export function stopSpeech(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis errors
  }
}

export function setSoundEnabled(next: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOUND_KEY, String(next));
    if (!next) {
      stopSpeech();
    }
    window.dispatchEvent(new Event(SOUND_EVENT));
  } catch {
    // Ignore storage errors
  }
}

export function subscribeSound(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(SOUND_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SOUND_EVENT, callback);
  };
}

function pickPreferredVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  return (
    voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        /natural|google|samantha|aria|jenny|rishi|heera|ravi/i.test(v.name)
    ) ??
    voices.find((v) => v.lang.startsWith("en-IN")) ??
    voices.find((v) => v.lang.startsWith("en")) ??
    null
  );
}

export function speakText(text: string): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (!isSoundEnabled()) return;

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickPreferredVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang || "en-US";
    utterance.rate = 1.04;
    utterance.pitch = 1.05;
    utterance.volume = 0.72;

    synth.speak(utterance);
  } catch {
    // Ignore speech synthesis blocks before user gesture
  }
}

export function speakSection(sectionId: string): void {
  const phrase = SECTION_SPEECH[sectionId];
  if (phrase) {
    speakText(phrase);
  }
}

export function playUiSound(kind: SoundKind = "tick"): void {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (!isSoundEnabled()) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playTone = (
    freqStart: number,
    freqEnd: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = "sine",
    startOffset = 0
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now + startOffset);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, freqEnd),
      now + startOffset + duration
    );

    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(
      gainPeak,
      now + startOffset + Math.min(0.012, duration * 0.3)
    );
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + startOffset + duration
    );

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.01);
  };

  switch (kind) {
    case "tick":
      playTone(680, 420, 0.04, 0.04, "triangle");
      break;
    case "pop":
      playTone(440, 660, 0.06, 0.045, "sine");
      break;
    case "open":
      playTone(320, 560, 0.08, 0.048, "sine");
      break;
    case "theme":
      playTone(360, 540, 0.07, 0.045, "sine", 0);
      playTone(540, 720, 0.09, 0.04, "sine", 0.045);
      break;
    case "success":
      playTone(523.25, 659.25, 0.08, 0.045, "sine", 0);
      playTone(659.25, 783.99, 0.12, 0.045, "sine", 0.07);
      break;
  }
}
