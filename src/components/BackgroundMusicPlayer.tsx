import React, { useEffect, useRef } from 'react';
import { getMusicTrackById, MusicPlayMode } from '../game/musicLibrary';

interface BackgroundMusicPlayerProps {
  trackId: string;
  playMode: MusicPlayMode;
  volume: number;
  shouldPlay: boolean;
  restartToken?: number;
  onAdvanceTrack: () => void;
  onOnceEnded?: () => void;
}

/**
 * Headless HTML5 audio controller for background game music.
 * Handles repeat / play-once / auto-next modes and unlocks autoplay
 * cleanly on the first user gesture if a browser blocks initial play.
 */
export const BackgroundMusicPlayer: React.FC<BackgroundMusicPlayerProps> = ({
  trackId,
  playMode,
  volume,
  shouldPlay,
  restartToken = 0,
  onAdvanceTrack,
  onOnceEnded,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentSrcRef = useRef<string>('');
  const endedOnceRef = useRef<boolean>(false);
  const track = getMusicTrackById(trackId);

  const attemptPlay = () => {
    const el = audioRef.current;
    if (!el) return;
    el.play().catch(() => {
      // Autoplay blocked — will retry on next user pointer/key gesture
    });
  };

  // Sync volume
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = Math.max(0, Math.min(1, volume));
  }, [volume]);

  // Reset "finished once" flag when track, mode, or restartToken changes
  useEffect(() => {
    endedOnceRef.current = false;
  }, [track.src, playMode, restartToken]);

  // Load track source when changed & handle play/pause
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const srcChanged = currentSrcRef.current !== track.src;
    if (srcChanged) {
      currentSrcRef.current = track.src;
      el.src = track.src;
      el.currentTime = 0;
      el.load();
    }

    el.loop = playMode === 'repeat';

    if (shouldPlay && !endedOnceRef.current) {
      attemptPlay();
    } else {
      el.pause();
    }
  }, [track.src, shouldPlay, playMode, restartToken]);

  // Resume automatically on first user gesture if autoplay was blocked
  useEffect(() => {
    if (!shouldPlay) return;
    const onGesture = () => {
      const el = audioRef.current;
      if (!el || endedOnceRef.current) return;
      if (el.paused) {
        attemptPlay();
      }
    };
    window.addEventListener('pointerdown', onGesture, { passive: true });
    window.addEventListener('keydown', onGesture, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('keydown', onGesture);
    };
  }, [shouldPlay, track.src]);

  // Handle track ending according to selected playback mode
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const handleEnded = () => {
      if (playMode === 'repeat') {
        el.currentTime = 0;
        attemptPlay();
      } else if (playMode === 'auto') {
        onAdvanceTrack();
      } else {
        endedOnceRef.current = true;
        onOnceEnded?.();
      }
    };

    el.addEventListener('ended', handleEnded);
    return () => {
      el.removeEventListener('ended', handleEnded);
    };
  }, [playMode, onAdvanceTrack, onOnceEnded]);

  return <audio ref={audioRef} preload="metadata" className="hidden" aria-hidden="true" />;
};
