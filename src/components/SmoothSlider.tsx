import React, { useCallback, useRef } from 'react';

interface SmoothSliderProps {
  value: number; // 0 to 1
  onChange: (next: number) => void;
  ariaLabel: string;
  accentColor?: string;
  isRotated?: boolean;
}

/**
 * Multi-touch-friendly smooth volume slider.
 * Tracks individual pointerId so two fingers can drag both sliders smoothly
 * at the exact same time, and maps axes properly in CSS-rotated Wide Screen mode.
 */
export const SmoothSlider: React.FC<SmoothSliderProps> = ({
  value,
  onChange,
  ariaLabel,
  accentColor = '#22c55e',
  isRotated = false,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  const clamped = Math.max(0, Math.min(1, value));
  const percent = Math.round(clamped * 100);

  const updateFromClientPos = useCallback(
    (clientX: number, clientY: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      let ratio = 0;
      if (isRotated) {
        // Under 90° clockwise CSS rotation, visual left→right runs physically top→bottom (+Y)
        const span = Math.max(1, rect.height);
        ratio = (clientY - rect.top) / span;
      } else {
        const span = Math.max(1, rect.width);
        ratio = (clientX - rect.left) / span;
      }
      onChange(Math.max(0, Math.min(1, ratio)));
    },
    [isRotated, onChange]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    activePointerIdRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unsupported
    }
    updateFromClientPos(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    e.stopPropagation();
    updateFromClientPos(e.clientX, e.clientY);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onChange(Math.min(1, clamped + 0.05));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onChange(Math.max(0, clamped - 0.05));
    }
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onKeyDown={handleKeyDown}
      className="relative flex-1 h-6 flex items-center cursor-pointer select-none touch-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4ade80] rounded-full"
    >
      <div className="w-full h-1.5 rounded-full bg-[#13291b] overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${percent}%`, backgroundColor: accentColor }}
        />
      </div>
      <div
        className="w-4 h-4 rounded-full border-2 border-[#05140b] shadow-md absolute -translate-x-1/2 pointer-events-none"
        style={{ left: `${percent}%`, backgroundColor: accentColor }}
      />
    </div>
  );
};
