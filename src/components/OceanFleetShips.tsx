import React from 'react';

interface OceanFleetShipsProps {
  /** Subtle lightning sheen on wet ship hulls when storm is active */
  stormEnabled?: boolean;
}

/**
 * Shared floating motion specs so each warship hull and its deck squares bob gently together.
 */
export const OCEAN_SHIP_MOTION = [
  { dur: '13s', delay: '0s' }, // 0: Center Supercarrier
  { dur: '9.4s', delay: '-2.2s' }, // 1: Port Forward Battleship
  { dur: '10.8s', delay: '-5.4s' }, // 2: Port Aft Battleship
  { dur: '10.1s', delay: '-3.6s' }, // 3: Starboard Forward Battleship
  { dur: '11.6s', delay: '-7.1s' }, // 4: Starboard Aft Battleship
] as const;

export function getOceanShipGroup(visRow: number, visCol: number): number {
  if (visCol >= 2 && visCol <= 5) return 0;
  if (visCol <= 1) return visRow <= 3 ? 1 : 2;
  return visRow <= 3 ? 3 : 4;
}

/**
 * Clean top-down folded-wing naval fighter jet silhouette parked near the bow/stern edges.
 */
const ParkedJet: React.FC<{ x: number; y: number; rot: number; scale?: number }> = ({
  x,
  y,
  rot,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    <path
      d="M0,-14 L3,-6 L10,1 L9,4 L3,3 L2,11 L5,14 L1,14 L0,11 L-1,14 L-5,14 L-2,11 L-3,3 L-9,4 L-10,1 L-3,-6 Z"
      fill="rgba(3,7,9,0.52)"
      transform="translate(2 2.2)"
    />
    <path
      d="M0,-14 L3,-6 L10,1 L9,4 L3,3 L2,11 L5,14 L1,14 L0,11 L-1,14 L-5,14 L-2,11 L-3,3 L-9,4 L-10,1 L-3,-6 Z"
      fill="#94a8b0"
      stroke="#1e292e"
      strokeWidth="0.7"
    />
    <ellipse cx="0" cy="-4.5" rx="1.2" ry="3.2" fill="#0f172a" />
  </g>
);

/**
 * Bold, unmistakably readable top-down triple-barrel main naval artillery turret.
 */
const MainGunTurret: React.FC<{
  cx: number;
  cy: number;
  angleDeg?: number;
  scale?: number;
}> = ({ cx, cy, angleDeg = 0, scale = 1 }) => (
  <g transform={`translate(${cx} ${cy}) rotate(${angleDeg}) scale(${scale})`}>
    <circle cx="0" cy="0" r="20" fill="rgba(4,8,10,0.65)" />
    <circle cx="0" cy="0" r="17.5" fill="#3a4c52" stroke="#b0c4ca" strokeWidth="1.2" />
    {/* Three long armored cannon barrels */}
    <rect x="-9" y="-48" width="3.8" height="34" rx="1" fill="rgba(3,7,9,0.55)" transform="translate(2 2)" />
    <rect x="-1.9" y="-50" width="3.8" height="36" rx="1" fill="rgba(3,7,9,0.55)" transform="translate(2 2)" />
    <rect x="5.2" y="-48" width="3.8" height="34" rx="1" fill="rgba(3,7,9,0.55)" transform="translate(2 2)" />
    <rect x="-9" y="-48" width="3.8" height="34" rx="1" fill="url(#oceanGunSteel)" stroke="#131b1f" strokeWidth="0.6" />
    <rect x="-1.9" y="-50" width="3.8" height="36" rx="1" fill="url(#oceanGunSteel)" stroke="#131b1f" strokeWidth="0.6" />
    <rect x="5.2" y="-48" width="3.8" height="34" rx="1" fill="url(#oceanGunSteel)" stroke="#131b1f" strokeWidth="0.6" />
    {/* Armored turret house */}
    <polygon
      points="-11,-15 11,-15 17,-4 15,14 9,18 -9,18 -15,14 -17,-4"
      fill="rgba(4,8,10,0.55)"
      transform="translate(2.5 2.5)"
    />
    <polygon
      points="-11,-15 11,-15 17,-4 15,14 9,18 -9,18 -15,14 -17,-4"
      fill="url(#oceanTurretGrad)"
      stroke="#1e282d"
      strokeWidth="1.2"
    />
    <polygon
      points="-7,-11 7,-11 11,-3 10,11 -10,11 -11,-3"
      fill="none"
      stroke="rgba(232,244,248,0.48)"
      strokeWidth="1"
    />
  </g>
);

/**
 * Wider, sharper, high-contrast Iowa-class Battleship rendered as a single lightweight SVG group.
 */
const BattleshipHull: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  groupIdx: number;
  hullNum: string;
}> = ({ x, y, width, height, hullNum }) => {
  const cx = x + width / 2;
  const hw = width / 2;
  const bowTipY = y - 50;
  const sternY = y + height + 30;

  const hullPath = `
    M ${cx} ${bowTipY}
    C ${cx + hw * 0.36} ${y - 28}, ${cx + hw * 0.8} ${y + 18}, ${cx + hw * 0.95} ${y + 90}
    L ${cx + hw} ${y + 182}
    L ${cx + hw * 0.96} ${y + height - 66}
    C ${cx + hw * 0.88} ${y + height - 8}, ${cx + hw * 0.68} ${sternY - 4}, ${cx + hw * 0.44} ${sternY}
    L ${cx - hw * 0.44} ${sternY}
    C ${cx - hw * 0.68} ${sternY - 4}, ${cx - hw * 0.88} ${y + height - 8}, ${cx - hw * 0.96} ${y + height - 66}
    L ${cx - hw} ${y + 182}
    L ${cx - hw * 0.95} ${y + 90}
    C ${cx - hw * 0.8} ${y + 18}, ${cx - hw * 0.36} ${y - 28}, ${cx} ${bowTipY}
    Z
  `;

  const innerDeckPath = `
    M ${cx} ${bowTipY + 15}
    C ${cx + hw * 0.3} ${y - 14}, ${cx + hw * 0.7} ${y + 28}, ${cx + hw * 0.84} ${y + 94}
    L ${cx + hw * 0.88} ${y + 184}
    L ${cx + hw * 0.84} ${y + height - 70}
    C ${cx + hw * 0.76} ${y + height - 16}, ${cx + hw * 0.58} ${sternY - 12}, ${cx + hw * 0.36} ${sternY - 9}
    L ${cx - hw * 0.36} ${sternY - 9}
    C ${cx - hw * 0.58} ${sternY - 12}, ${cx - hw * 0.76} ${y + height - 16}, ${cx - hw * 0.84} ${y + height - 70}
    L ${cx - hw * 0.88} ${y + 184}
    L ${cx - hw * 0.84} ${y + 94}
    C ${cx - hw * 0.7} ${y + 28}, ${cx - hw * 0.3} ${y - 14}, ${cx} ${bowTipY + 15}
    Z
  `;

  return (
    <g>
      {/* Crisp white foaming bow spray & trailing stern wake (high contrast against dark sea) */}
      <path
        d={`M ${cx - 32} ${y + 16} Q ${cx} ${bowTipY - 16} ${cx + 32} ${y + 16}`}
        fill="none"
        stroke="rgba(240, 249, 250, 0.72)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <ellipse
        cx={cx}
        cy={sternY + 26}
        rx={hw * 0.44}
        ry="34"
        fill="url(#oceanSternWake)"
      />

      {/* Strong dark hull drop shadow onto stormy sea */}
      <path d={hullPath} fill="rgba(2, 6, 8, 0.82)" transform="translate(8 10)" />

      {/* Brighter high-contrast armored outer hull */}
      <path d={hullPath} fill="url(#oceanHullSide)" stroke="#121b1f" strokeWidth="2.8" />
      {/* Sharp rim highlight along outer steel hull so ships unmistakably pop */}
      <path d={hullPath} fill="none" stroke="rgba(218, 234, 240, 0.48)" strokeWidth="1.5" />

      {/* Raised inner armored steel deck */}
      <path d={innerDeckPath} fill="url(#oceanDeckSteel)" stroke="#8fa6ae" strokeWidth="1.5" />

      {/* Bow breakwater V-shield */}
      <path
        d={`M ${cx - 32} ${y + 28} L ${cx} ${y + 6} L ${cx + 32} ${y + 28}`}
        fill="none"
        stroke="#c0d2d8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <text
        x={cx}
        y={y + 52}
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill="rgba(240,248,250,0.75)"
        fontFamily="monospace"
        letterSpacing="1"
      >
        {hullNum}
      </text>

      {/* Bold Armored Superstructure & Stepped Bridge Tower */}
      <g>
        <rect
          x={cx - hw * 0.44}
          y={y + height * 0.34}
          width={hw * 0.88}
          height={height * 0.31}
          rx="6"
          fill="rgba(4,8,10,0.58)"
          transform="translate(3 4)"
        />
        <rect
          x={cx - hw * 0.44}
          y={y + height * 0.34}
          width={hw * 0.88}
          height={height * 0.31}
          rx="6"
          fill="#4b6068"
          stroke="#b8ccd2"
          strokeWidth="1.3"
        />
        {/* Winged bridge */}
        <rect
          x={cx - hw * 0.58}
          y={y + height * 0.39}
          width={hw * 1.16}
          height="21"
          rx="3"
          fill="#697f87"
          stroke="#192226"
          strokeWidth="1.2"
        />
        {/* Dark pilot-house glass strip */}
        <rect
          x={cx - hw * 0.38}
          y={y + height * 0.396}
          width={hw * 0.76}
          height="5"
          rx="1"
          fill="#0b1720"
        />
        {/* Smokestack funnel */}
        <ellipse
          cx={cx}
          cy={y + height * 0.515}
          rx="12"
          ry="16"
          fill="#5c727a"
          stroke="#192226"
          strokeWidth="1.3"
        />
        <ellipse cx={cx} cy={y + height * 0.515} rx="7" ry="10.5" fill="#10181c" />
        {/* White radome spheres */}
        <circle cx={cx - 19} cy={y + height * 0.47} r="5" fill="#eef4f6" stroke="#475569" strokeWidth="0.8" />
        <circle cx={cx + 19} cy={y + height * 0.47} r="5" fill="#eef4f6" stroke="#475569" strokeWidth="0.8" />
        {/* Radar bar */}
        <g style={{ transformOrigin: `${cx}px ${y + height * 0.43}px` }}>
          <rect x={cx - 16} y={y + height * 0.43 - 1.6} width="32" height="3.2" rx="1" fill="#f1f5f9" />
          <circle cx={cx} cy={y + height * 0.43} r="3.4" fill="#1f2d33" stroke="#e2e8f0" strokeWidth="0.9" />
        </g>
        {/* Navigation beacons */}
        <circle cx={cx - hw * 0.55} cy={y + height * 0.415} r="2.6" fill="#ef4444" />
        <circle cx={cx + hw * 0.55} cy={y + height * 0.415} r="2.6" fill="#22c55e" />
      </g>

      {/* Forward Superfiring Triple-Barrel Main Artillery Turrets */}
      <MainGunTurret cx={cx} cy={y + 82} angleDeg={0} scale={0.9} />
      <MainGunTurret cx={cx} cy={y + 128} angleDeg={0} scale={0.96} />

      {/* Aft Triple-Barrel Main Artillery Turret */}
      <MainGunTurret cx={cx} cy={y + height - 102} angleDeg={180} scale={0.92} />

      {/* Crisp Stern Helipad Ring + H */}
      <g>
        <circle
          cx={cx}
          cy={y + height - 8}
          r="27"
          fill="#26343a"
          stroke="#facc15"
          strokeWidth="2.6"
        />
        <text
          x={cx}
          y={y + height + 1}
          textAnchor="middle"
          fontSize="24"
          fontWeight="900"
          fill="rgba(255,255,255,0.9)"
          fontFamily="sans-serif"
        >
          H
        </text>
      </g>
    </g>
  );
};

/**
 * High-contrast, clean, lightweight top-down naval task force (Godzilla vs. Kong Round 1):
 * - Wider center Aircraft Carrier with clean uncluttered flight deck (cols 2..5)
 * - Four wider escorting Battleships flanking left & right (cols 0..1 and 6..7)
 * Zero heavy JPEG SVG patterns so rendering stays silky smooth at 60fps.
 */
export const OceanFleetShips: React.FC<OceanFleetShipsProps> = ({ stormEnabled = true }) => {

  // Wider bold Aircraft Carrier silhouette (sponsons widen outward to x=188..612, board stays 0..800)
  const carrierHullPath = `
    M 318 -72
    L 482 -72
    L 554 -12
    L 606 46
    L 612 180
    L 618 228
    L 618 450
    L 610 490
    L 608 664
    L 594 836
    L 558 858
    L 242 858
    L 206 836
    L 192 678
    L 182 552
    L 182 368
    L 190 192
    L 210 92
    L 254 -10
    Z
  `;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-visible z-0 ocean-ship-float"
      style={{ willChange: 'transform', animationDuration: '12s' }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 800 800"
        className="w-full h-full overflow-visible block"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="oceanCarrierDeck" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3c4d54" />
            <stop offset="18%" stopColor="#566970" />
            <stop offset="50%" stopColor="#667b83" />
            <stop offset="82%" stopColor="#52646c" />
            <stop offset="100%" stopColor="#36464c" />
          </linearGradient>

          <linearGradient id="oceanDeckSteel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#728890" />
            <stop offset="50%" stopColor="#576b73" />
            <stop offset="100%" stopColor="#3e4f56" />
          </linearGradient>

          <linearGradient id="oceanHullSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#90a6ae" />
            <stop offset="16%" stopColor="#52666e" />
            <stop offset="82%" stopColor="#2c3a40" />
            <stop offset="100%" stopColor="#162024" />
          </linearGradient>

          <linearGradient id="oceanTurretGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8fa6ae" />
            <stop offset="50%" stopColor="#62777f" />
            <stop offset="100%" stopColor="#39494f" />
          </linearGradient>

          <linearGradient id="oceanGunSteel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4f636a" />
            <stop offset="45%" stopColor="#c4d6dc" />
            <stop offset="100%" stopColor="#2f3e44" />
          </linearGradient>

          <radialGradient id="oceanSternWake" cx="50%" cy="20%" r="75%">
            <stop offset="0%" stopColor="rgba(236, 246, 248, 0.68)" />
            <stop offset="52%" stopColor="rgba(188, 214, 218, 0.28)" />
            <stop offset="100%" stopColor="rgba(148, 178, 182, 0)" />
          </radialGradient>
        </defs>

        {/* ====== 4 Wider Flanking Escort Battleships (extend slightly outside board, board stays 0..800) ====== */}
        <BattleshipHull x={-22} y={8} width={190} height={374} groupIdx={1} hullNum="BB-61" />
        <BattleshipHull x={-22} y={422} width={190} height={372} groupIdx={2} hullNum="BB-62" />
        <BattleshipHull x={632} y={8} width={190} height={374} groupIdx={3} hullNum="BB-63" />
        <BattleshipHull x={632} y={422} width={190} height={372} groupIdx={4} hullNum="BB-64" />

        {/* ====== Massive Center Aircraft Carrier (Clean Uncluttered Deck!) ====== */}
        <g>
          {/* Crisp white bow foam wave & dual stern propeller wake */}
          <path
            d="M 294 -62 Q 400 -100 506 -62"
            fill="none"
            stroke="rgba(244, 250, 252, 0.78)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <ellipse cx="348" cy="884" rx="48" ry="42" fill="url(#oceanSternWake)" />
          <ellipse cx="452" cy="884" rx="48" ry="42" fill="url(#oceanSternWake)" />

          {/* Strong hull drop shadow */}
          <path d={carrierHullPath} fill="rgba(2, 6, 8, 0.84)" transform="translate(10 14)" />

          {/* Bold metallic carrier flight deck hull */}
          <path d={carrierHullPath} fill="url(#oceanCarrierDeck)" stroke="#111a1e" strokeWidth="3.6" />

          {/* High-contrast steel bevel rim along entire carrier perimeter */}
          <path d={carrierHullPath} fill="none" stroke="rgba(224, 238, 242, 0.52)" strokeWidth="2" />

          {/* Clean single yellow deck edge stripes (no extra diagonal/dashed clutter!) */}
          <line x1="208" y1="108" x2="208" y2="824" stroke="rgba(250, 204, 21, 0.72)" strokeWidth="3.2" />
          <line x1="592" y1="108" x2="592" y2="824" stroke="rgba(250, 204, 21, 0.72)" strokeWidth="3.2" />

          {/* One clean bold white dashed runway centerline down the center of the carrier */}
          <line
            x1="400"
            y1="-56"
            x2="400"
            y2="840"
            stroke="rgba(248, 250, 252, 0.78)"
            strokeWidth="4.2"
            strokeDasharray="28 24"
          />

          {/* Two clean subtle forward steam catapult rails */}
          <line x1="342" y1="-64" x2="342" y2="128" stroke="rgba(22, 32, 38, 0.55)" strokeWidth="4.5" />
          <line x1="458" y1="-64" x2="458" y2="128" stroke="rgba(22, 32, 38, 0.55)" strokeWidth="4.5" />

          {/* Bold Weathered Bow Hull Number "68" */}
          <text
            x="400"
            y="-22"
            textAnchor="middle"
            fontSize="46"
            fontWeight="900"
            fill="rgba(248,250,252,0.82)"
            stroke="rgba(12,20,24,0.72)"
            strokeWidth="1.6"
            fontFamily="sans-serif"
            letterSpacing="3"
          >
            68
          </text>

          {/* Two neat folded-wing jets tucked cleanly on the bow corners */}
          <ParkedJet x={274} y={2} rot={26} scale={0.96} />
          <ParkedJet x={526} y={2} rot={-26} scale={0.96} />

          {/* Iconic Starboard Island Superstructure Tower (flush on right carrier edge) */}
          <g>
            <rect x="564" y="232" width="48" height="196" rx="7" fill="rgba(2,7,9,0.7)" transform="translate(-8 6)" />
            <rect
              x="566"
              y="230"
              width="48"
              height="196"
              rx="5"
              fill="#536870"
              stroke="#c2d4da"
              strokeWidth="1.5"
            />
            <rect
              x="570"
              y="252"
              width="40"
              height="108"
              rx="4"
              fill="#6f868e"
              stroke="#1d272c"
              strokeWidth="1.3"
            />
            {/* Bridge glass & warm cabin glow */}
            <rect x="571" y="256" width="5" height="36" rx="1" fill="#0d1b24" />
            <rect x="572" y="262" width="3" height="6" rx="0.5" fill="rgba(251,191,36,0.68)" />
            <rect x="572" y="274" width="3" height="7" rx="0.5" fill="rgba(251,191,36,0.52)" />
            {/* Funnel */}
            <rect x="579" y="366" width="23" height="36" rx="5" fill="#3a4b52" stroke="#182024" strokeWidth="1.2" />
            <rect x="583" y="372" width="15" height="24" rx="3" fill="#0d1417" />
            {/* White radomes */}
            <circle cx="590" cy="240" r="6" fill="#f1f6f8" stroke="#475569" strokeWidth="0.9" />
            <circle cx="590" cy="414" r="6" fill="#f1f6f8" stroke="#475569" strokeWidth="0.9" />
            {/* Radar dish bar */}
            <g>
              <rect x="568" y="317" width="44" height="6" rx="1.5" fill="#f1f5f9" stroke="#2c3a40" strokeWidth="0.9" />
              <circle cx="590" cy="320" r="4.5" fill="#1e292e" stroke="#e2e8f0" strokeWidth="0.9" />
            </g>
            {/* Glowing mast beacons */}
            <circle cx="609" cy="236" r="3" fill="#22c55e" />
            <circle cx="590" cy="350" r="2.8" fill="#f59e0b" />
            <circle cx="188" cy="380" r="3" fill="#ef4444" />
          </g>

          {/* Static cool rim highlight when storm is active */}
          {stormEnabled && (
            <path d={carrierHullPath} fill="rgba(216, 238, 255, 0.05)" />
          )}
        </g>
      </svg>
    </div>
  );
};
