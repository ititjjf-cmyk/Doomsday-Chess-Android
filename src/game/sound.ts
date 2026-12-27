import { CosmicEntityId } from './chessTypes';

let audioCtx: AudioContext | null = null;
let sfxOutputNode: AudioNode | null = null;
let sfxMasterGain: GainNode | null = null;
let currentSfxVolume = 0.8;

export function setSfxVolume(volume: number): void {
  currentSfxVolume = Math.max(0, Math.min(1, volume));
  if (sfxMasterGain && audioCtx) {
    sfxMasterGain.gain.setTargetAtTime(currentSfxVolume * 3.0, audioCtx.currentTime, 0.02);
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();

    const masterGain = audioCtx.createGain();
    masterGain.gain.value = currentSfxVolume * 3.0;

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.knee.value = 18;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.12;

    masterGain.connect(compressor);
    compressor.connect(audioCtx.destination);
    sfxMasterGain = masterGain;
    sfxOutputNode = masterGain;
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  delay = 0,
  endFrequency?: number
): void {
  const ctx = getAudioContext();
  if (!ctx || !sfxOutputNode) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(sfxOutputNode);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playMoveSound(muted: boolean): void {
  if (muted) return;
  playTone(190, 0.085, 'triangle', 0.12, 0, 92);
  playTone(540, 0.04, 'sine', 0.035, 0, 280);
}

export function playCastleSound(muted: boolean): void {
  if (muted) return;
  playTone(175, 0.08, 'triangle', 0.11, 0, 90);
  playTone(215, 0.09, 'triangle', 0.12, 0.09, 105);
}

export function playCaptureSound(muted: boolean): void {
  if (muted) return;
  playTone(145, 0.13, 'sawtooth', 0.075, 0, 58);
  playTone(320, 0.09, 'triangle', 0.1, 0.01, 140);
}

export function playCheckSound(muted: boolean): void {
  if (muted) return;
  playTone(220, 0.22, 'triangle', 0.09, 0, 210);
  playTone(311, 0.26, 'sine', 0.065, 0.04, 290);
}

export function playPromotionSound(muted: boolean): void {
  if (muted) return;
  playTone(330, 0.12, 'triangle', 0.09, 0);
  playTone(440, 0.12, 'triangle', 0.09, 0.07);
  playTone(659, 0.22, 'sine', 0.09, 0.14);
}

export function playAbilitySound(
  muted: boolean,
  isWhite: boolean,
  vfxKind?: 'beam' | 'lightning' | 'shockwave' | 'portal' | 'swap' | 'shield' | 'dash' | 'void'
): void {
  if (muted) return;
  switch (vfxKind) {
    case 'lightning':
      playTone(880, 0.08, 'sawtooth', 0.055, 0, 210);
      playTone(1320, 0.14, 'triangle', 0.075, 0.04, 160);
      playTone(140, 0.28, 'sawtooth', 0.06, 0.07, 52);
      return;
    case 'beam':
      playTone(isWhite ? 660 : 520, 0.22, 'sawtooth', 0.05, 0, isWhite ? 990 : 280);
      playTone(isWhite ? 987 : 311, 0.28, 'sine', 0.075, 0.05, isWhite ? 440 : 185);
      return;
    case 'shockwave':
      playTone(160, 0.26, 'sawtooth', 0.08, 0, 48);
      playTone(320, 0.22, 'triangle', 0.09, 0.03, 96);
      playTone(isWhite ? 523.25 : 220, 0.34, 'sine', 0.07, 0.09, isWhite ? 261.6 : 110);
      return;
    case 'portal':
    case 'swap':
      playTone(260, 0.18, 'sine', 0.07, 0, 620);
      playTone(390, 0.22, 'triangle', 0.07, 0.06, 180);
      playTone(587.3, 0.28, 'sine', 0.08, 0.14, 880);
      return;
    case 'shield':
      playTone(392, 0.14, 'triangle', 0.085, 0, 523.25);
      playTone(587.3, 0.24, 'sine', 0.085, 0.06, 784);
      playTone(1046.5, 0.26, 'sine', 0.04, 0.11, 784);
      return;
    case 'dash':
      playTone(240, 0.16, 'triangle', 0.075, 0, 740);
      playTone(480, 0.18, 'sine', 0.065, 0.05, 190);
      return;
    case 'void':
      playTone(146.8, 0.32, 'sawtooth', 0.065, 0, 55);
      playTone(220, 0.36, 'triangle', 0.08, 0.05, 82.4);
      playTone(311.1, 0.28, 'sine', 0.05, 0.12, 110);
      return;
    default:
      if (isWhite) {
        playTone(280, 0.18, 'triangle', 0.095, 0, 560);
        playTone(523.25, 0.24, 'sine', 0.08, 0.06, 784);
      } else {
        playTone(185, 0.22, 'sawtooth', 0.06, 0, 120);
        playTone(247, 0.26, 'triangle', 0.085, 0.06, 330);
      }
  }
}

export function playGameOverSound(muted: boolean, whiteWon: boolean | null): void {
  if (muted) return;
  if (whiteWon === true) {
    playTone(261.6, 0.25, 'triangle', 0.09, 0);
    playTone(329.6, 0.25, 'triangle', 0.09, 0.11);
    playTone(392.0, 0.28, 'triangle', 0.09, 0.22);
    playTone(523.3, 0.45, 'sine', 0.11, 0.34);
  } else if (whiteWon === false) {
    playTone(146.8, 0.45, 'sawtooth', 0.065, 0, 110);
    playTone(110.0, 0.55, 'triangle', 0.11, 0.12, 82.4);
  } else {
    playTone(261.6, 0.22, 'sine', 0.07, 0);
    playTone(293.7, 0.28, 'sine', 0.07, 0.14);
  }
}

export function playCosmicSound(
  muted: boolean,
  entityId: CosmicEntityId
): void {
  if (muted) return;
  switch (entityId) {
    case 'galactus':
      // Massive descending seismic slam + lingering deep purple portal hum
      playTone(180, 0.35, 'sawtooth', 0.07, 0, 42);
      playTone(72, 0.55, 'triangle', 0.12, 0.32, 34);
      playTone(110, 0.42, 'sine', 0.07, 0.36, 55);
      playTone(240, 0.45, 'sine', 0.055, 2.45, 92);
      return;
    case 'shalla-bal':
      // Gleaming silver-board sonic whoosh + high crystalline snatch chime
      playTone(280, 0.5, 'sine', 0.06, 0, 920);
      playTone(740, 0.24, 'triangle', 0.07, 0.78, 1240);
      playTone(620, 0.55, 'sine', 0.05, 1.0, 210);
      return;
    case 'loki-god-of-stories':
      // Shimmering Yggdrasil temporal chords + sharp branch severance slash
      playTone(220, 0.48, 'sine', 0.06, 0, 329.6);
      playTone(440, 0.45, 'triangle', 0.05, 0.12, 554.4);
      playTone(1046.5, 0.2, 'sawtooth', 0.045, 0.88, 293.7);
      playTone(659.2, 0.35, 'sine', 0.06, 0.92, 196);
      return;
    case 'god-emperor-doom':
      // Radiant white Beyonder ascension chord + searing spinning beam obliteration
      playTone(146.8, 0.55, 'sawtooth', 0.06, 0, 587.3);
      playTone(293.7, 0.55, 'sine', 0.075, 0.08, 880);
      playTone(987.8, 0.48, 'sawtooth', 0.055, 0.25, 220);
      playTone(73.4, 0.65, 'sine', 0.09, 0.3, 36.7);
      return;
    case 'god-doom-reality-rip':
      // White Beyonder energy ascension + reality yank sweep + devastating skeletal rip & falling bones
      playTone(146.8, 0.55, 'sawtooth', 0.06, 0, 587.3);
      playTone(293.7, 0.55, 'sine', 0.075, 0.08, 880);
      playTone(620, 0.6, 'triangle', 0.07, 0.65, 220);
      playTone(110, 0.55, 'sawtooth', 0.085, 1.35, 36);
      playTone(980, 0.4, 'sine', 0.075, 1.38, 196);
      return;
    case 'thanos-snap':
      // Six-stone harmonic swell + sharp Gauntlet Snap transient + descending wind/ash sweep
      playTone(110, 0.85, 'sine', 0.065, 0, 220);
      playTone(220, 0.8, 'triangle', 0.05, 0.18, 440);
      playTone(1568, 0.08, 'square', 0.09, 1.25, 420);
      playTone(3200, 0.06, 'sawtooth', 0.07, 1.26, 880);
      playTone(280, 0.9, 'sine', 0.06, 1.55, 72);
      return;
    case 'infinity-ultron-cosmic':
      // Six-Stone cosmic charge + blinding Supernova detonation + shockwave boom
      playTone(196, 0.7, 'sawtooth', 0.06, 0, 784);
      playTone(392, 0.65, 'triangle', 0.065, 0.15, 1174);
      playTone(98, 0.75, 'sawtooth', 0.095, 0.92, 34);
      playTone(1046.5, 0.5, 'sine', 0.075, 0.94, 240);
      playTone(587.3, 0.48, 'triangle', 0.055, 1.12, 146.8);
      return;
  }
}

