export interface VfxPt {
  x: number;
  y: number;
}

function hexAlpha(hex: string, alpha: number): string {
  const cleaned = hex.replace('#', '');
  if (cleaned.length !== 6 && cleaned.length !== 3) {
    return `rgba(255,255,255,${alpha})`;
  }
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = parseInt(full, 16);
  return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
}

/**
 * Evaluate a cubic Bezier point and tangent angle at parameter t in [0, 1].
 */
function cubicPtAndAngle(
  p0: VfxPt,
  p1: VfxPt,
  p2: VfxPt,
  p3: VfxPt,
  t: number
): { x: number; y: number; angle: number } {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const x = mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x;
  const y = mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y;
  const dx =
    3 * mt2 * (p1.x - p0.x) +
    6 * mt * t * (p2.x - p1.x) +
    3 * t2 * (p3.x - p2.x);
  const dy =
    3 * mt2 * (p1.y - p0.y) +
    6 * mt * t * (p2.y - p1.y) +
    3 * t2 * (p3.y - p2.y);
  return { x, y, angle: Math.atan2(dy, dx) };
}

/**
 * Draw a serrated, curved fiery Blade of Chaos (or frost Leviathan Axe blade) at tip.
 */
function drawBladeOfChaos(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number,
  alpha: number,
  variant: 'fire' | 'frost' | 'gold'
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;

  const glowColor = variant === 'frost' ? '#38bdf8' : variant === 'gold' ? '#facc15' : '#f97316';
  const rimColor = variant === 'frost' ? '#e0f2fe' : variant === 'gold' ? '#fef08a' : '#fde047';
  const metalDark = variant === 'frost' ? '#334155' : '#291d1a';
  const metalMid = variant === 'frost' ? '#94a3b8' : '#78350f';

  // Soft outer aura halo
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = hexAlpha(glowColor, 0.42);
  ctx.beginPath();
  ctx.ellipse(scale * 0.65, 0, scale * 1.15, scale * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Handle / pommel collar connected to chain ring
  ctx.fillStyle = '#44403c';
  ctx.strokeStyle = '#d6d3d1';
  ctx.lineWidth = Math.max(1, scale * 0.06);
  ctx.fillRect(-scale * 0.25, -scale * 0.14, scale * 0.42, scale * 0.28);
  ctx.strokeRect(-scale * 0.25, -scale * 0.14, scale * 0.42, scale * 0.28);

  if (variant === 'frost') {
    // Leviathan Axe curved bearded steel blade with glowing frost rune edge
    ctx.beginPath();
    ctx.moveTo(scale * 0.15, -scale * 0.18);
    ctx.quadraticCurveTo(scale * 0.72, -scale * 0.78, scale * 1.12, -scale * 0.32);
    ctx.quadraticCurveTo(scale * 1.28, scale * 0.04, scale * 0.88, scale * 0.72);
    ctx.quadraticCurveTo(scale * 0.48, scale * 0.42, scale * 0.15, scale * 0.18);
    ctx.closePath();
    ctx.fillStyle = '#475569';
    ctx.fill();
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = Math.max(1.5, scale * 0.09);
    ctx.stroke();

    // Glowing ice rune streaks along blade
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1, scale * 0.045);
    ctx.beginPath();
    ctx.moveTo(scale * 0.42, -scale * 0.16);
    ctx.lineTo(scale * 0.84, 0);
    ctx.lineTo(scale * 0.62, scale * 0.26);
    ctx.stroke();
  } else {
    // Iconic curved, jagged Greek Blade of Chaos silhouette
    ctx.beginPath();
    ctx.moveTo(scale * 0.12, -scale * 0.22);
    // Jagged upper fiery spine
    ctx.lineTo(scale * 0.38, -scale * 0.46);
    ctx.lineTo(scale * 0.54, -scale * 0.32);
    ctx.lineTo(scale * 0.82, -scale * 0.54);
    ctx.lineTo(scale * 0.94, -scale * 0.28);
    // Sweeping curved sharp tip
    ctx.quadraticCurveTo(scale * 1.48, -scale * 0.16, scale * 1.42, scale * 0.28);
    // Lower razor belly curving back to hilt
    ctx.quadraticCurveTo(scale * 0.84, scale * 0.58, scale * 0.2, scale * 0.24);
    ctx.closePath();

    const bGrad = ctx.createLinearGradient(0, -scale * 0.45, scale * 1.35, scale * 0.45);
    bGrad.addColorStop(0, metalDark);
    bGrad.addColorStop(0.45, metalMid);
    bGrad.addColorStop(0.8, glowColor);
    bGrad.addColorStop(1, rimColor);
    ctx.fillStyle = bGrad;
    ctx.fill();

    // White-hot molten cutting edge
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = Math.max(1.4, scale * 0.085);
    ctx.stroke();

    // Molten glowing vein inside blade
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(0.8, scale * 0.038);
    ctx.beginPath();
    ctx.moveTo(scale * 0.28, 0.02 * scale);
    ctx.quadraticCurveTo(scale * 0.78, scale * 0.12, scale * 1.24, scale * 0.18);
    ctx.stroke();

    // Crossguard horns
    ctx.fillStyle = '#57534e';
    ctx.beginPath();
    ctx.moveTo(scale * 0.05, -scale * 0.34);
    ctx.lineTo(scale * 0.22, -scale * 0.18);
    ctx.lineTo(scale * 0.22, scale * 0.18);
    ctx.lineTo(scale * 0.05, scale * 0.34);
    ctx.lineTo(-scale * 0.04, 0);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draw real alternating interlocking steel chain links along a dynamic whipping curve.
 */
export function drawInterlockingChain(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  curveBend: number,
  progress: number,
  time: number,
  alpha: number,
  linkSize: number,
  style: 'fire' | 'necro' | 'gold' | 'frost',
  tipWeapon: 'chaos-blade' | 'leviathan' | 'cross-dagger' | 'none' = 'none',
  spinTip = false
): VfxPt {
  if (alpha <= 0.01 || progress <= 0.01) return from;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;

  // Dynamic whipping oscillation along the chain length
  const whipWave = Math.sin(time * 9.5) * curveBend * 0.28;
  const c1: VfxPt = {
    x: from.x + dx * 0.3 + nx * (curveBend + whipWave),
    y: from.y + dy * 0.3 + ny * (curveBend + whipWave),
  };
  const c2: VfxPt = {
    x: from.x + dx * 0.7 - nx * (curveBend * 0.55 - whipWave * 0.8),
    y: from.y + dy * 0.7 - ny * (curveBend * 0.55 - whipWave * 0.8),
  };

  const maxT = Math.min(1, progress);
  const linkSpacing = Math.max(6, linkSize * 1.18);
  const approxCount = Math.max(4, Math.floor((dist * maxT) / linkSpacing));

  const glowHex =
    style === 'fire'
      ? '#f97316'
      : style === 'necro'
      ? '#22c55e'
      : style === 'frost'
      ? '#38bdf8'
      : '#facc15';
  const rimHex =
    style === 'fire'
      ? '#fde047'
      : style === 'necro'
      ? '#bbf7d0'
      : style === 'frost'
      ? '#e0f2fe'
      : '#fef9c3';
  const darkMetal = style === 'gold' ? '#78350f' : '#1c1917';
  const midMetal = style === 'gold' ? '#eab308' : style === 'necro' ? '#3f3f46' : '#57534e';

  // Soft glowing ribbon directly beneath the chain
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = alpha * 0.34;
  ctx.strokeStyle = glowHex;
  ctx.lineWidth = linkSize * 2.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  for (let i = 1; i <= approxCount; i++) {
    const t = (i / approxCount) * maxT;
    const p = cubicPtAndAngle(from, c1, c2, to, t);
    ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  ctx.restore();

  // Real alternating horizontal (open oval) & vertical (edge-on) interlocking links
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = alpha;
  let lastPt = { x: from.x, y: from.y, angle: Math.atan2(dy, dx) };

  for (let i = 0; i <= approxCount; i++) {
    const t = (i / approxCount) * maxT;
    const p = cubicPtAndAngle(from, c1, c2, to, t);
    lastPt = p;
    const isFlat = i % 2 === 0;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);

    if (isFlat) {
      // Flat oval link with hollow interior + heated rim highlight
      ctx.beginPath();
      ctx.ellipse(0, 0, linkSize * 0.72, linkSize * 0.44, 0, 0, Math.PI * 2);
      ctx.strokeStyle = darkMetal;
      ctx.lineWidth = Math.max(2.6, linkSize * 0.38);
      ctx.stroke();

      ctx.strokeStyle = midMetal;
      ctx.lineWidth = Math.max(1.8, linkSize * 0.24);
      ctx.stroke();

      // Heated / glowing specular edge on link
      ctx.beginPath();
      ctx.ellipse(0, -linkSize * 0.06, linkSize * 0.68, linkSize * 0.36, 0, Math.PI * 0.12, Math.PI * 0.88);
      ctx.strokeStyle = style === 'fire' && i > approxCount * 0.35 ? rimHex : glowHex;
      ctx.lineWidth = Math.max(0.9, linkSize * 0.12);
      ctx.stroke();
    } else {
      // Perpendicular edge-on link bar interlocking both neighbors
      ctx.beginPath();
      ctx.roundRect(-linkSize * 0.68, -linkSize * 0.16, linkSize * 1.36, linkSize * 0.32, linkSize * 0.15);
      ctx.fillStyle = midMetal;
      ctx.fill();
      ctx.strokeStyle = darkMetal;
      ctx.lineWidth = Math.max(1, linkSize * 0.1);
      ctx.stroke();

      ctx.fillStyle = rimHex;
      ctx.fillRect(-linkSize * 0.52, -linkSize * 0.09, linkSize * 1.04, Math.max(1, linkSize * 0.09));
    }

    // Trailing dancing flame licks on fiery Blades of Chaos chains
    if (style === 'fire' && i % 2 === 1 && i > 1) {
      const flick = Math.sin(time * 24 + i * 2.1) * linkSize * 0.55;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = hexAlpha(i % 3 === 0 ? '#fef08a' : '#f97316', alpha * 0.68);
      ctx.beginPath();
      ctx.moveTo(-linkSize * 0.4, 0);
      ctx.quadraticCurveTo(0, -linkSize * 1.15 - Math.abs(flick), linkSize * 0.55, 0);
      ctx.quadraticCurveTo(0, linkSize * 0.6, -linkSize * 0.4, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();

  // Draw tip weapon
  const tipAngle = lastPt.angle + (spinTip ? time * 14 : 0);
  if (tipWeapon === 'chaos-blade') {
    drawBladeOfChaos(ctx, lastPt.x, lastPt.y, tipAngle, linkSize * 2.9, alpha, 'fire');
  } else if (tipWeapon === 'leviathan') {
    drawBladeOfChaos(ctx, lastPt.x, lastPt.y, tipAngle, linkSize * 3.1, alpha, 'frost');
  } else if (tipWeapon === 'cross-dagger') {
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.translate(lastPt.x, lastPt.y);
    ctx.rotate(lastPt.angle);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-linkSize * 0.5, 0);
    ctx.lineTo(linkSize * 0.5, -linkSize * 0.9);
    ctx.lineTo(linkSize * 2.4, 0);
    ctx.lineTo(linkSize * 0.5, linkSize * 0.9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  return { x: lastPt.x, y: lastPt.y };
}

/**
 * Draw authentic, organic billowing elemental breath cone (NO flat laser beams!).
 * Used for ARK Dragon, Fire Wyvern, Ice Wyvern, Poison Wyvern, Phoenix, Human Torch, Genos.
 */
export function drawElementalBreathCone(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  element: 'fire' | 'ice' | 'poison',
  progress: number,
  time: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01 || progress <= 0.01) return;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const angle = Math.atan2(dy, dx);
  const reach = Math.min(1, progress) * dist * 1.12;

  ctx.save();

  const puffCount = element === 'fire' ? 46 : 38;
  for (let i = 0; i < puffCount; i++) {
    // Continuously scroll puffs forward from mouth -> past target for roaring breath motion!
    const cycle = (i / puffCount + time * (element === 'fire' ? 1.55 : 1.1)) % 1;
    if (cycle > Math.min(1, progress * 1.18)) continue;

    const along = cycle * reach;
    const coneHalfWidth = boardScale * (0.018 + Math.pow(cycle, 1.18) * (element === 'fire' ? 0.145 : 0.135));
    const sway =
      Math.sin(cycle * 10 - time * 14 + i * 1.7) * coneHalfWidth * 0.52 +
      Math.cos(i * 3.1 + time * 9) * coneHalfWidth * 0.25;

    const px = from.x + (dx / dist) * along + nx * sway;
    const py = from.y + (dy / dist) * along + ny * sway;
    const radius =
      boardScale *
      (0.022 + Math.pow(cycle, 0.72) * (element === 'fire' ? 0.095 : 0.088)) *
      (0.75 + Math.sin(time * 18 + i * 2.3) * 0.22);

    const fade = Math.min(1, cycle * 5) * (1 - Math.pow(cycle, 2.2) * 0.72) * alpha;
    if (fade <= 0.02) continue;

    if (element === 'fire') {
      ctx.globalCompositeOperation = cycle > 0.78 ? 'source-over' : 'lighter';
      const grad = ctx.createRadialGradient(px, py, radius * 0.08, px, py, radius);
      if (cycle < 0.24) {
        // White-hot throat core
        grad.addColorStop(0, `rgba(255,255,245,${fade * 0.96})`);
        grad.addColorStop(0.42, `rgba(254,240,138,${fade * 0.88})`);
        grad.addColorStop(0.78, `rgba(249,115,22,${fade * 0.45})`);
        grad.addColorStop(1, 'rgba(185,28,28,0)');
      } else if (cycle < 0.62) {
        // Roaring golden-orange inferno body
        grad.addColorStop(0, `rgba(254,240,138,${fade * 0.86})`);
        grad.addColorStop(0.42, `rgba(249,115,22,${fade * 0.8})`);
        grad.addColorStop(0.78, `rgba(220,38,38,${fade * 0.42})`);
        grad.addColorStop(1, 'rgba(127,29,29,0)');
      } else {
        // Curling deep crimson & warm ember billowing edge
        grad.addColorStop(0, `rgba(251,146,60,${fade * 0.66})`);
        grad.addColorStop(0.5, `rgba(185,28,28,${fade * 0.56})`);
        grad.addColorStop(1, 'rgba(69,10,10,0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(px, py, radius * 1.25, radius * 0.92, angle + Math.sin(time * 12 + i) * 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (element === 'ice') {
      ctx.globalCompositeOperation = 'lighter';
      const grad = ctx.createRadialGradient(px, py, radius * 0.08, px, py, radius);
      grad.addColorStop(0, `rgba(240,249,255,${fade * 0.78})`);
      grad.addColorStop(0.5, `rgba(125,211,252,${fade * 0.52})`);
      grad.addColorStop(1, 'rgba(2,132,199,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();

      // Spinning crisp diamond ice shards riding inside the blizzard!
      if (i % 4 === 0) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(time * 6 + i);
        ctx.globalAlpha = fade * 0.95;
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.46);
        ctx.lineTo(radius * 0.18, 0);
        ctx.lineTo(0, radius * 0.46);
        ctx.lineTo(-radius * 0.18, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else {
      // Toxic corrosive acid fog + bubbling globules (Poison Wyvern!)
      ctx.globalCompositeOperation = 'source-over';
      const grad = ctx.createRadialGradient(px, py, radius * 0.1, px, py, radius);
      grad.addColorStop(0, `rgba(190,242,100,${fade * 0.74})`);
      grad.addColorStop(0.52, `rgba(34,197,94,${fade * 0.55})`);
      grad.addColorStop(1, 'rgba(20,83,45,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();

      if (i % 5 === 0) {
        ctx.globalAlpha = fade * 0.88;
        ctx.strokeStyle = '#d9f99d';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, py, radius * 0.28, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  // Sweeping ground fire/frost/acid bloom pooling at the target!
  if (progress > 0.45) {
    const poolAlpha = Math.min(1, (progress - 0.45) / 0.35) * alpha;
    ctx.globalCompositeOperation = element === 'poison' ? 'source-over' : 'lighter';
    const poolR = boardScale * (0.14 + Math.sin(time * 16) * 0.015);
    const pGrad = ctx.createRadialGradient(to.x, to.y, 0, to.x, to.y, poolR);
    if (element === 'fire') {
      pGrad.addColorStop(0, `rgba(255,255,220,${poolAlpha * 0.82})`);
      pGrad.addColorStop(0.42, `rgba(249,115,22,${poolAlpha * 0.58})`);
      pGrad.addColorStop(1, 'rgba(185,28,28,0)');
    } else if (element === 'ice') {
      pGrad.addColorStop(0, `rgba(240,249,255,${poolAlpha * 0.78})`);
      pGrad.addColorStop(0.45, `rgba(56,189,248,${poolAlpha * 0.48})`);
      pGrad.addColorStop(1, 'rgba(3,105,161,0)');
    } else {
      pGrad.addColorStop(0, `rgba(190,242,100,${poolAlpha * 0.65})`);
      pGrad.addColorStop(0.5, `rgba(22,163,74,${poolAlpha * 0.42})`);
      pGrad.addColorStop(1, 'rgba(20,83,45,0)');
    }
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(to.x, to.y, poolR, 0, Math.PI * 2);
    ctx.fill();

    // Crisp snowflake arms blooming on Ice Wyvern target
    if (element === 'ice') {
      ctx.save();
      ctx.translate(to.x, to.y);
      ctx.rotate(time * 0.8);
      ctx.globalAlpha = poolAlpha * 0.88;
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2.4;
      for (let arm = 0; arm < 6; arm++) {
        ctx.save();
        ctx.rotate((arm * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -poolR * 0.82);
        ctx.moveTo(-poolR * 0.16, -poolR * 0.48);
        ctx.lineTo(0, -poolR * 0.62);
        ctx.lineTo(poolR * 0.16, -poolR * 0.48);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
  }

  ctx.restore();
}

/**
 * Twin razor-thin blazing crimson eye lasers (Homelander!).
 */
export function drawTwinEyeLasers(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  progress: number,
  time: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const eyeGap = boardScale * 0.022;
  const flicker = 0.85 + Math.sin(time * 62) * 0.15;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    const sx = from.x + s * eyeGap;
    const sy = from.y - boardScale * 0.018;
    const ex = sx + (to.x + s * eyeGap * 0.35 - sx) * Math.min(1, progress);
    const ey = sy + (to.y - sy) * Math.min(1, progress);

    // Glowing eye flare
    ctx.globalAlpha = alpha * 0.9;
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(sx, sy, boardScale * 0.024 * flicker, 0, Math.PI * 2);
    ctx.fill();

    // Outer crimson heat halo
    ctx.globalAlpha = alpha * 0.52;
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = boardScale * 0.032 * flicker;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Blazing core
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = boardScale * 0.009;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Giant curved spectral Grim Reaper Scythe sweeping across the target!
 */
export function drawReaperScythe(
  ctx: CanvasRenderingContext2D,
  target: VfxPt,
  progress: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const sweep = -Math.PI * 0.85 + Math.min(1, progress * 1.15) * Math.PI * 1.45;
  const poleLen = boardScale * 0.28;

  ctx.save();
  ctx.translate(target.x, target.y);

  // Sweeping ghostly slash ribbon behind blade
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = alpha * 0.55;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = boardScale * 0.055;
  ctx.beginPath();
  ctx.arc(0, 0, poleLen * 0.86, Math.max(-Math.PI * 0.85, sweep - 1.1), sweep);
  ctx.stroke();
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = boardScale * 0.015;
  ctx.stroke();
  ctx.restore();

  // Physical obsidian shaft + curved steel scythe blade
  ctx.rotate(sweep);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = Math.max(4, boardScale * 0.016);
  ctx.beginPath();
  ctx.moveTo(-poleLen * 0.2, 0);
  ctx.lineTo(poleLen * 0.92, 0);
  ctx.stroke();

  // Curved silver reaper crescent blade
  ctx.beginPath();
  ctx.moveTo(poleLen * 0.86, 0);
  ctx.quadraticCurveTo(poleLen * 0.82, -poleLen * 0.62, poleLen * 0.14, -poleLen * 0.72);
  ctx.quadraticCurveTo(poleLen * 0.58, -poleLen * 0.42, poleLen * 0.72, 0.04 * poleLen);
  ctx.closePath();
  const sGrad = ctx.createLinearGradient(poleLen * 0.15, -poleLen * 0.72, poleLen * 0.88, 0);
  sGrad.addColorStop(0, '#f8fafc');
  sGrad.addColorStop(0.55, '#94a3b8');
  sGrad.addColorStop(1, '#334155');
  ctx.fillStyle = sGrad;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.restore();
}

/**
 * Snapping curved rows of sharp serrated predator jaws (Rexy, Spino, Indominus, Mosasaurus, etc.)!
 */
export function drawChompingJaws(
  ctx: CanvasRenderingContext2D,
  target: VfxPt,
  progress: number,
  alpha: number,
  boardScale: number,
  primary: string,
  secondary: string
): void {
  if (alpha <= 0.01) return;
  // Open wide quickly, snap shut hard, briefly hold clenched teeth!
  const snapT = progress < 0.3 ? progress / 0.3 : 1;
  const openGap = boardScale * (progress < 0.3 ? 0.11 * (1 - snapT * 0.1) : 0.022);
  const w = boardScale * 0.16;

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.translate(target.x, target.y);
  ctx.globalAlpha = alpha;

  // Crimson/amber bite impact flash when clamped shut
  if (progress >= 0.3) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = hexAlpha(primary, alpha * 0.45);
    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.9, boardScale * 0.07, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Upper jaw arch & sharp fangs
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(0, dir * openGap);
    ctx.fillStyle = '#1c1917';
    ctx.strokeStyle = primary;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, dir * boardScale * 0.035, w * 0.78, boardScale * 0.042, 0, dir === -1 ? Math.PI : 0, dir === -1 ? 0 : Math.PI);
    ctx.stroke();

    const teeth = 7;
    for (let i = 0; i < teeth; i++) {
      const f = (i / (teeth - 1)) * 2 - 1;
      const tx = f * w * 0.68;
      const toothLen = boardScale * (i === 1 || i === teeth - 2 ? 0.068 : 0.052) * (1 - Math.abs(f) * 0.18);
      ctx.fillStyle = '#fefce8';
      ctx.strokeStyle = secondary;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tx - boardScale * 0.015, 0);
      ctx.lineTo(tx, -dir * toothLen);
      ctx.lineTo(tx + boardScale * 0.015, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Three sinuous green Hydra serpent heads lunging from actor toward target with fangs!
 */
export function drawHydraHeads(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  progress: number,
  time: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = alpha;

  [-1, 0, 1].forEach((idx, i) => {
    const spread = idx * boardScale * 0.12;
    const headProg = Math.min(1, Math.max(0, progress * 1.15 - i * 0.08));
    const hx = from.x + dx * headProg + nx * spread * (1 - headProg * 0.7);
    const hy = from.y + dy * headProg + ny * spread * (1 - headProg * 0.7);
    const c1 = {
      x: from.x + dx * 0.35 + nx * (spread * 1.4 + Math.sin(time * 9 + i) * 18),
      y: from.y + dy * 0.35 + ny * (spread * 1.4 + Math.cos(time * 9 + i) * 18),
    };
    const c2 = {
      x: from.x + dx * 0.7 - nx * (spread * 0.8 + Math.sin(time * 10 + i * 2) * 14),
      y: from.y + dy * 0.7 - ny * (spread * 0.8 + Math.cos(time * 10 + i * 2) * 14),
    };

    // Scaled emerald neck
    ctx.strokeStyle = '#052e16';
    ctx.lineWidth = boardScale * 0.048;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, hx, hy);
    ctx.stroke();

    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = boardScale * 0.032;
    ctx.stroke();

    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = boardScale * 0.01;
    ctx.stroke();

    // Viper head silhouette with glowing amber eye & fangs
    const ang = Math.atan2(hy - c2.y, hx - c2.x);
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(ang);
    ctx.fillStyle = '#166534';
    ctx.strokeStyle = '#86efac';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-8, -10);
    ctx.lineTo(18, -4);
    ctx.lineTo(24, 0);
    ctx.lineTo(18, 4);
    ctx.lineTo(-8, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(6, -3.5, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.restore();
}

/**
 * Rotating golden DNA double-helix with base-pair rungs (The Qu — All Tomorrows!).
 */
export function drawDnaHelixBeam(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  progress: number,
  time: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const ex = from.x + (to.x - from.x) * Math.min(1, progress);
  const ey = from.y + (to.y - from.y) * Math.min(1, progress);
  const dx = ex - from.x;
  const dy = ey - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const amp = boardScale * 0.048;
  const steps = 26;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = alpha;

  // Base-pair connecting rungs
  for (let i = 1; i < steps; i += 2) {
    const f = i / steps;
    const wave = Math.sin(f * 14 - time * 9) * amp;
    const bx = from.x + dx * f;
    const by = from.y + dy * f;
    ctx.strokeStyle = 'rgba(254,240,138,0.68)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(bx + nx * wave, by + ny * wave);
    ctx.lineTo(bx - nx * wave, by - ny * wave);
    ctx.stroke();
  }

  for (let h = 0; h < 2; h++) {
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const wave = Math.sin(f * 14 - time * 9 + h * Math.PI) * amp;
      const px = from.x + dx * f + nx * wave;
      const py = from.y + dy * f + ny * wave;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = h === 0 ? '#f59e0b' : '#fef08a';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Actual fletched arrow flying straight from Hawkeye / Kate Bishop into the target!
 */
export function drawFletchedArrow(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  progress: number,
  alpha: number,
  color: string,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const f = Math.min(1, progress * 1.45);
  const ax = from.x + (to.x - from.x) * f;
  const ay = from.y + (to.y - from.y) * f;
  const ang = Math.atan2(to.y - from.y, to.x - from.x);
  const arrowLen = boardScale * 0.16;

  // Crisp slipstream wake behind arrow
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = alpha * 0.52;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(ax, ay);
  ctx.stroke();
  ctx.restore();

  // Physical arrow shaft, fletching feathers & broadhead arrowhead
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.translate(ax, ay);
  ctx.rotate(ang);
  ctx.globalAlpha = alpha;

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-arrowLen, 0);
  ctx.lineTo(0, 0);
  ctx.stroke();

  // Colored fletching feathers at tail
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-arrowLen, 0);
  ctx.lineTo(-arrowLen - 8, -7);
  ctx.lineTo(-arrowLen + 14, -1);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-arrowLen, 0);
  ctx.lineTo(-arrowLen - 8, 7);
  ctx.lineTo(-arrowLen + 14, 1);
  ctx.closePath();
  ctx.fill();

  // Sharp glowing broadhead tip
  ctx.fillStyle = '#fef08a';
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.lineTo(-8, -6);
  ctx.lineTo(-4, 0);
  ctx.lineTo(-8, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Spinning painted circular Vibranium / Soviet shield thrown in a boomerang curve!
 */
export function drawShieldThrow(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  progress: number,
  time: number,
  alpha: number,
  boardScale: number,
  isSoviet = false
): void {
  if (alpha <= 0.01) return;
  const dist = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  const nx = -(to.y - from.y) / dist;
  const ny = (to.x - from.x) / dist;
  const p = progress < 0.55 ? progress / 0.55 : Math.max(0, 1 - (progress - 0.55) / 0.45);
  const arcOff = Math.sin(progress * Math.PI) * boardScale * 0.14;
  const sx = from.x + (to.x - from.x) * p + nx * arcOff;
  const sy = from.y + (to.y - from.y) * p + ny * arcOff;
  const r = boardScale * 0.056;

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.translate(sx, sy);
  ctx.rotate(time * 22);
  ctx.globalAlpha = alpha;

  // Outer painted rings
  const ringColors = isSoviet ? ['#dc2626', '#f8fafc', '#dc2626', '#991b1b'] : ['#dc2626', '#f8fafc', '#dc2626', '#1d4ed8'];
  const radii = [1, 0.78, 0.56, 0.36];
  radii.forEach((rf, i) => {
    ctx.fillStyle = ringColors[i];
    ctx.beginPath();
    ctx.arc(0, 0, r * rf, 0, Math.PI * 2);
    ctx.fill();
  });

  // Center 5-point star
  ctx.fillStyle = isSoviet ? '#facc15' : '#f8fafc';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r * 0.28 : r * 0.12;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Fan of spinning magenta-charged Ace playing cards flying into target (Gambit!).
 */
export function drawThrownCards(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  progress: number,
  time: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const nx = -(to.y - from.y) / (Math.hypot(to.x - from.x, to.y - from.y) || 1);
  const ny = (to.x - from.x) / (Math.hypot(to.x - from.x, to.y - from.y) || 1);

  for (let i = 0; i < 5; i++) {
    const p = Math.min(1, Math.max(0, progress * 1.4 - i * 0.1));
    if (p <= 0 || p >= 1) continue;
    const curve = (i - 2) * boardScale * 0.06 * Math.sin(p * Math.PI);
    const cx = from.x + (to.x - from.x) * p + nx * curve;
    const cy = from.y + (to.y - from.y) * p + ny * curve;
    const cw = boardScale * 0.036;
    const ch = boardScale * 0.052;

    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.translate(cx, cy);
    ctx.rotate(time * 24 + i * 1.1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#fdf2f8';
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 2.6;
    ctx.fillRect(-cw * 0.5, -ch * 0.5, cw, ch);
    ctx.strokeRect(-cw * 0.5, -ch * 0.5, cw, ch);
    // Magenta diamond pip
    ctx.fillStyle = '#db2777';
    ctx.beginPath();
    ctx.moveTo(0, -ch * 0.24);
    ctx.lineTo(cw * 0.22, 0);
    ctx.lineTo(0, ch * 0.24);
    ctx.lineTo(-cw * 0.22, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Diagonal falling purple Element meteors with blazing magenta trails (King Titan!).
 */
export function drawElementMeteors(
  ctx: CanvasRenderingContext2D,
  target: VfxPt,
  progress: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const offsets = [-0.22, -0.1, 0, 0.11, 0.22];
  offsets.forEach((ox, i) => {
    const mp = Math.min(1, Math.max(0, progress * 1.6 - i * 0.12));
    if (mp <= 0) return;
    const tx = target.x + ox * boardScale;
    const ty = target.y + (i % 2 === 0 ? -0.02 : 0.03) * boardScale;
    const sx = tx - boardScale * 0.34;
    const sy = 0;
    const px = sx + (tx - sx) * mp;
    const py = sy + (ty - sy) * mp;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha * (1 - Math.max(0, mp - 0.85) * 3.5);
    const tGrad = ctx.createLinearGradient(sx, sy, px, py);
    tGrad.addColorStop(0, 'rgba(168,85,247,0)');
    tGrad.addColorStop(0.7, 'rgba(192,132,252,0.85)');
    tGrad.addColorStop(1, 'rgba(255,255,255,1)');
    ctx.strokeStyle = tGrad;
    ctx.lineWidth = boardScale * (i === 2 ? 0.032 : 0.022);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx + (tx - sx) * Math.max(0, mp - 0.45), sy + (ty - sy) * Math.max(0, mp - 0.45));
    ctx.lineTo(px, py);
    ctx.stroke();

    ctx.fillStyle = '#f5d0fe';
    ctx.beginPath();
    ctx.arc(px, py, boardScale * (i === 2 ? 0.028 : 0.02), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

/**
 * Spinning serrated golden Destructo Disc (Kienzan — Krillin!).
 */
export function drawDestructoDisc(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  progress: number,
  time: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const p = Math.min(1, progress * 1.25);
  const dx = from.x + (to.x - from.x) * p;
  const dy = from.y + (to.y - from.y) * p;
  const r = boardScale * 0.088;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.translate(dx, dy);
  ctx.scale(1, 0.46); // Perspective angled spinning ki saw disc
  ctx.rotate(time * 28);
  ctx.globalAlpha = alpha;

  ctx.fillStyle = 'rgba(250,204,21,0.52)';
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  const teeth = 20;
  for (let i = 0; i < teeth; i++) {
    const a = (i * Math.PI * 2) / teeth;
    const tr = i % 2 === 0 ? r * 1.12 : r * 0.88;
    if (i === 0) ctx.moveTo(Math.cos(a) * tr, Math.sin(a) * tr);
    else ctx.lineTo(Math.cos(a) * tr, Math.sin(a) * tr);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Authentic glowing Lightsaber swing (plus double-bladed spinning staff for Darth Maul!).
 */
export function drawLightsaberSwing(
  ctx: CanvasRenderingContext2D,
  target: VfxPt,
  progress: number,
  time: number,
  alpha: number,
  boardScale: number,
  color: string,
  doubleBladed = false
): void {
  if (alpha <= 0.01) return;
  const bladeLen = boardScale * 0.24;
  const baseAngle = doubleBladed ? time * 14 : -Math.PI * 0.65 + progress * Math.PI * 1.2;

  ctx.save();
  ctx.translate(target.x, target.y);
  ctx.rotate(baseAngle);
  ctx.globalAlpha = alpha;

  // Metallic hilt in center
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#334155';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.fillRect(-16, -5, 32, 10);
  ctx.strokeRect(-16, -5, 32, 10);

  // Glowing plasma blade(s)
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  const drawBlade = (dir: number) => {
    ctx.strokeStyle = hexAlpha(color, alpha * 0.45);
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(dir * 16, 0);
    ctx.lineTo(dir * (16 + bladeLen), 0);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = 10;
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4.2;
    ctx.stroke();
  };
  drawBlade(1);
  if (doubleBladed) drawBlade(-1);
  ctx.restore();
}

/**
 * Spinning electric blue Spin Dash + scattering golden rings (Sonic!).
 */
export function drawSonicRings(
  ctx: CanvasRenderingContext2D,
  from: VfxPt,
  to: VfxPt,
  progress: number,
  time: number,
  alpha: number,
  boardScale: number
): void {
  if (alpha <= 0.01) return;
  const p = Math.min(1, progress * 1.45);
  const bx = from.x + (to.x - from.x) * p;
  const by = from.y + (to.y - from.y) * p;

  // Blue supersonic trail + spinning ball
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = 'rgba(37,99,235,0.65)';
  ctx.lineWidth = boardScale * 0.08;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(bx, by);
  ctx.stroke();

  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = boardScale * 0.032;
  ctx.stroke();

  ctx.fillStyle = '#3b82f6';
  ctx.beginPath();
  ctx.arc(bx, by, boardScale * 0.048, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Bursting spinning golden Sonic rings around impact!
  if (progress > 0.25) {
    const ringT = (progress - 0.25) / 0.75;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      const dist = boardScale * (0.04 + ringT * 0.24);
      const rx = to.x + Math.cos(a) * dist;
      const ry = to.y + Math.sin(a) * dist - Math.sin(ringT * Math.PI) * boardScale * 0.08;
      const spinScale = Math.abs(Math.cos(time * 12 + i));
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.translate(rx, ry);
      ctx.scale(Math.max(0.22, spinScale), 1);
      ctx.globalAlpha = alpha * (1 - ringT * 0.45);
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, boardScale * 0.024, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    }
  }
}
