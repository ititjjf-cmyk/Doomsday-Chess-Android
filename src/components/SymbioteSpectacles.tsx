import React from 'react';

interface Pt {
  x: number;
  y: number;
}

/**
 * Knull (God of the Void):
 * Pitch-black abyssal void vignette & crimson impact flash.
 * Living crimson-black tendrils, Necrosword crescent slashes, shockwave rings,
 * and anamorphic flare are rendered exclusively by AbilityCanvasVfx.
 */
export const KnullSpectacle: React.FC<{
  actorPt: Pt;
  targetPt: Pt;
  isCloseRange?: boolean;
}> = () => (
  <>
    <div
      className="absolute inset-0 vfx-dark-cinema"
      style={{
        background:
          'radial-gradient(circle at 50% 50%, rgba(127,29,29,0.42) 0%, rgba(6,2,6,0.94) 76%)',
      }}
    />
    <div
      className="absolute inset-0 pointer-events-none chaos-impact-flash"
      style={{ background: '#dc2626' }}
    />
  </>
);

/**
 * Venom (Lethal Protector):
 * Dark symbiote backdrop + iconic snapping white fangs ONLY at close range.
 * Glossy tendrils, whip slashes, shockwaves, and flare are rendered exclusively by AbilityCanvasVfx.
 */
export const VenomSpectacle: React.FC<{
  actorPt: Pt;
  targetPt: Pt | null;
  isCloseRange?: boolean;
}> = ({ actorPt, targetPt, isCloseRange = true }) => {
  const tPt = targetPt ?? actorPt;
  return (
    <>
      <div
        className="absolute inset-0 vfx-dark-cinema"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(15,23,42,0.5) 0%, rgba(2,2,5,0.92) 78%)',
        }}
      />
      {isCloseRange && (
        <div
          className="absolute pointer-events-none"
          style={{
            left: `${tPt.x}%`,
            top: `${tPt.y}%`,
            width: '28%',
            aspectRatio: '1 / 1',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <g className="chaos-jaw-top">
              {[16, 33, 50, 67, 84].map((x, i) => (
                <polygon
                  key={`vt-${i}`}
                  points={`${x - 6},18 ${x + 6},18 ${x},${i === 2 ? 49 : 43}`}
                  fill="#f8fafc"
                  stroke="#020617"
                  strokeWidth="2"
                />
              ))}
            </g>
            <g className="chaos-jaw-bottom">
              {[22, 40, 60, 78].map((x, i) => (
                <polygon
                  key={`vb-${i}`}
                  points={`${x - 6},82 ${x + 6},82 ${x},${i === 1 || i === 2 ? 52 : 58}`}
                  fill="#f8fafc"
                  stroke="#020617"
                  strokeWidth="2"
                />
              ))}
            </g>
          </svg>
        </div>
      )}
    </>
  );
};

