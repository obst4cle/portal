import { useEffect, useRef } from 'react';
import type { SeasonId } from '../seasons';

interface SeasonAmbientBgProps {
  seasonId: SeasonId;
}

/**
 * Offscreen painterly cloud sprite: elongated, multi-layered translucent watercolor puffs
 * with warm sunlit cream core and feathery edges.
 */
function createCloudSprite(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  const puffs = [
    { x: 0.24, y: 0.56, rx: 0.22, ry: 0.22, a: 0.52 },
    { x: 0.4, y: 0.44, rx: 0.28, ry: 0.28, a: 0.72 },
    { x: 0.57, y: 0.48, rx: 0.26, ry: 0.24, a: 0.65 },
    { x: 0.74, y: 0.58, rx: 0.2, ry: 0.18, a: 0.45 },
    { x: 0.48, y: 0.62, rx: 0.34, ry: 0.18, a: 0.58 },
  ];

  for (const p of puffs) {
    const cx = w * p.x;
    const cy = h * p.y;
    const rx = w * p.rx;
    const ry = h * p.ry;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, -rx * 0.18, rx * 0.08, 0, 0, rx);
    g.addColorStop(0, `rgba(255, 254, 249, ${p.a})`);
    g.addColorStop(0.55, `rgba(250, 248, 240, ${p.a * 0.55})`);
    g.addColorStop(1, 'rgba(250, 248, 240, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return c;
}

/**
 * Offscreen delicate watercolor maple leaf sprite (restrained, refined size & muted crimson/amber)
 */
function createMapleLeafSprite(
  baseColor: string,
  midColor: string,
  tipColor: string,
  veinColor: string
): HTMLCanvasElement {
  const s = 56;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  ctx.translate(s / 2, s / 2 + 3);

  const grad = ctx.createRadialGradient(0, 3, 2, 0, -2, 22);
  grad.addColorStop(0, baseColor);
  grad.addColorStop(0.55, midColor);
  grad.addColorStop(1, tipColor);

  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.quadraticCurveTo(5, 9, 12, 11);
  ctx.quadraticCurveTo(8, 6, 8, 3);
  ctx.quadraticCurveTo(14, 3, 20, -2);
  ctx.quadraticCurveTo(13, -3, 9, -5);
  ctx.quadraticCurveTo(10, -12, 0, -22);
  ctx.quadraticCurveTo(-10, -12, -9, -5);
  ctx.quadraticCurveTo(-13, -3, -20, -2);
  ctx.quadraticCurveTo(-14, 3, -8, 3);
  ctx.quadraticCurveTo(-8, 6, -12, 11);
  ctx.quadraticCurveTo(-5, 9, 0, 10);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = veinColor;
  ctx.lineWidth = 0.75;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 17);
  ctx.lineTo(0, -16);
  ctx.moveTo(0, 5);
  ctx.lineTo(14, -1);
  ctx.moveTo(0, 5);
  ctx.lineTo(-14, -1);
  ctx.stroke();

  return c;
}

/**
 * Offscreen organic watercolor snow-fleck sprite (irregular soft pearl shape,
 * with a whisper-thin cool rim so it reads naturally on bright rice paper without looking like clipart)
 */
function createSnowFleckSprite(seed: number): HTMLCanvasElement {
  const s = 24;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  const cx = s / 2;
  const cy = s / 2;

  // Soft cool-ivory outer halo for gentle contrast on bright paper
  const rim = ctx.createRadialGradient(cx, cy, 1, cx, cy, 9.5);
  rim.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  rim.addColorStop(0.42, 'rgba(246, 250, 254, 0.82)');
  rim.addColorStop(0.72, 'rgba(170, 194, 214, 0.26)');
  rim.addColorStop(1, 'rgba(170, 194, 214, 0)');
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(cx, cy, 9.5, 0, Math.PI * 2);
  ctx.fill();

  // Slightly irregular organic snow-flake core (never a mechanical perfect dot)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(seed * 1.3);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 4.2, 3.1 + (seed % 2) * 0.7, 0.3, 0, Math.PI * 2);
  ctx.ellipse(1.4, -0.9, 2.5, 2.1, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  return c;
}

/**
 * Delicate watercolor plum blossom petal sprite (porcelain white blending to pale blush pink)
 */
function createPlumPetalSprite(): HTMLCanvasElement {
  const s = 28;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  ctx.translate(s / 2, s / 2);

  const g = ctx.createRadialGradient(0, 3, 1, 0, -1, 10);
  g.addColorStop(0, 'rgba(242, 194, 206, 0.92)');
  g.addColorStop(0.5, 'rgba(253, 241, 244, 0.94)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0.85)');

  // Soft rounded-cup plum petal silhouette
  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.bezierCurveTo(6.5, 5.5, 7.5, -3.5, 2.2, -7.5);
  ctx.quadraticCurveTo(0, -8.5, -2.2, -7.5);
  ctx.bezierCurveTo(-7.5, -3.5, -6.5, 5.5, 0, 7);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();

  ctx.strokeStyle = 'rgba(220, 165, 178, 0.35)';
  ctx.lineWidth = 0.6;
  ctx.stroke();

  return c;
}

/**
 * Gossamer out-of-focus foreground snow bokeh (very soft, airy, zero hard edge)
 */
function createSnowBokehSprite(): HTMLCanvasElement {
  const s = 36;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 1, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  g.addColorStop(0.38, 'rgba(242, 248, 253, 0.36)');
  g.addColorStop(0.75, 'rgba(190, 212, 230, 0.1)');
  g.addColorStop(1, 'rgba(190, 212, 230, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2);
  ctx.fill();
  return c;
}

export function SeasonAmbientBg({ seasonId }: SeasonAmbientBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // =========================================================================
    // SPRING: Leisurely horizontal breeze, watercolor mist clouds & wisps
    // =========================================================================
    if (seasonId === 'spring') {
      const cloudSprites = [
        createCloudSprite(380, 150),
        createCloudSprite(300, 125),
      ];

      const clouds = Array.from({ length: 7 }, (_, i) => ({
        x: (width / 5.5) * i - 180,
        y: height * (0.06 + (i % 4) * 0.16) + Math.random() * 26,
        scale: 0.78 + (i % 3) * 0.36,
        speed: 0.24 + (i % 4) * 0.13,
        alpha: 0.58 + (i % 3) * 0.16,
        sprite: cloudSprites[i % cloudSprites.length],
        phase: Math.random() * Math.PI * 2,
      }));

      const windStreams = Array.from({ length: 6 }, (_, i) => ({
        x: Math.random() * width,
        y: height * (0.18 + i * 0.13),
        len: 160 + Math.random() * 160,
        speed: 1.65 + Math.random() * 1.35,
        amp: 6 + Math.random() * 8,
        alpha: 0.13 + Math.random() * 0.12,
      }));

      const wisps = Array.from({ length: 16 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 1.45 + Math.random() * 1.65,
        vy: -0.14 + Math.random() * 0.3,
        size: 3.5 + Math.random() * 4.2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.035,
        phase: Math.random() * Math.PI * 2,
        color:
          Math.random() > 0.45
            ? 'rgba(116, 168, 126, 0.52)'
            : 'rgba(240, 206, 156, 0.62)',
      }));

      const render = (t: number) => {
        ctx.clearRect(0, 0, width, height);

        for (const c of clouds) {
          c.x += c.speed;
          const drawW = c.sprite.width * c.scale;
          const drawH = c.sprite.height * c.scale;
          if (c.x > width + 60) c.x = -drawW - 40;
          ctx.save();
          ctx.globalAlpha = c.alpha;
          ctx.drawImage(
            c.sprite,
            c.x,
            c.y + Math.sin(t * 0.0005 + c.phase) * 5,
            drawW,
            drawH
          );
          ctx.restore();
        }

        for (const w of windStreams) {
          w.x += w.speed;
          if (w.x - w.len > width) {
            w.x = -w.len - Math.random() * 120;
            w.y = height * (0.14 + Math.random() * 0.72);
          }
          const grad = ctx.createLinearGradient(w.x - w.len, w.y, w.x, w.y);
          grad.addColorStop(0, 'rgba(79, 122, 90, 0)');
          grad.addColorStop(0.5, `rgba(79, 122, 90, ${w.alpha})`);
          grad.addColorStop(1, 'rgba(79, 122, 90, 0)');

          ctx.beginPath();
          ctx.moveTo(w.x - w.len, w.y);
          ctx.bezierCurveTo(
            w.x - w.len * 0.66,
            w.y - w.amp,
            w.x - w.len * 0.33,
            w.y + w.amp,
            w.x,
            w.y
          );
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.35;
          ctx.stroke();
        }

        for (const p of wisps) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(t * 0.002 + p.phase) * 0.35;
          p.rot += p.vRot;
          if (p.x > width + 30) {
            p.x = -20;
            p.y = Math.random() * height;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.4, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        rafId = requestAnimationFrame(render);
      };
      rafId = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }

    // =========================================================================
    // SUMMER: Tranquil bottom pond + falling summer raindrops + water ripples
    // =========================================================================
    if (seasonId === 'summer') {
      const getPondTop = () => height * 0.73;

      interface Raindrop {
        x: number;
        y: number;
        targetY: number;
        speed: number;
        len: number;
        alpha: number;
      }
      interface WaterRipple {
        x: number;
        y: number;
        r: number;
        maxR: number;
        alpha: number;
      }

      const makeDrop = (randomStartY = false): Raindrop => {
        const pondTop = getPondTop();
        const targetY = pondTop + 18 + Math.random() * (height - pondTop - 32);
        return {
          x: Math.random() * (width + 120) - 40,
          y: randomStartY ? Math.random() * targetY : -20 - Math.random() * 140,
          targetY,
          speed: 7.5 + Math.random() * 4.5,
          len: 14 + Math.random() * 14,
          alpha: 0.24 + Math.random() * 0.24,
        };
      };

      const drops: Raindrop[] = Array.from({ length: 34 }, () => makeDrop(true));
      const ripples: WaterRipple[] = [];

      const render = () => {
        ctx.clearRect(0, 0, width, height);
        const pondTop = getPondTop();

        // Subtle translucent water sheen so raindrops & ripples harmonize with the painted summer pond
        const pondGrad = ctx.createLinearGradient(0, pondTop - 10, 0, height);
        pondGrad.addColorStop(0, 'rgba(182, 220, 211, 0.05)');
        pondGrad.addColorStop(0.5, 'rgba(154, 204, 193, 0.14)');
        pondGrad.addColorStop(1, 'rgba(126, 184, 173, 0.22)');

        ctx.beginPath();
        ctx.moveTo(0, pondTop + 8);
        ctx.bezierCurveTo(
          width * 0.28,
          pondTop - 16,
          width * 0.68,
          pondTop + 20,
          width,
          pondTop - 6
        );
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fillStyle = pondGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, pondTop + 8);
        ctx.bezierCurveTo(
          width * 0.28,
          pondTop - 16,
          width * 0.68,
          pondTop + 20,
          width,
          pondTop - 6
        );
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        for (let i = 0; i < drops.length; i++) {
          const d = drops[i];
          d.y += d.speed;
          d.x -= d.speed * 0.08;

          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + d.len * 0.08, d.y - d.len);
          ctx.strokeStyle = `rgba(98, 156, 148, ${d.alpha})`;
          ctx.lineWidth = 1.15;
          ctx.lineCap = 'round';
          ctx.stroke();

          if (d.y >= d.targetY) {
            ripples.push({
              x: d.x,
              y: d.targetY,
              r: 2,
              maxR: 26 + Math.random() * 34,
              alpha: 0.58,
            });
            drops[i] = makeDrop(false);
          }
        }

        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += 0.68;
          rp.alpha = Math.max(0, (1 - rp.r / rp.maxR) * 0.58);
          if (rp.r >= rp.maxR) {
            ripples.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          if (rp.r > 8) {
            ctx.beginPath();
            ctx.ellipse(rp.x, rp.y, rp.r * 0.56, rp.r * 0.16, 0, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha * 0.6})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        rafId = requestAnimationFrame(render);
      };
      rafId = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }

    // =========================================================================
    // AUTUMN: Recognizable bottom-left maple-grove hill & stone path + calm, sparse drifting leaves
    // =========================================================================
    if (seasonId === 'autumn') {
      const leafSprites = [
        createMapleLeafSprite('#F2BA74', '#D45A34', '#A82E1C', 'rgba(92, 24, 14, 0.28)'),
        createMapleLeafSprite('#F4CB82', '#DC743C', '#BA4026', 'rgba(104, 34, 18, 0.24)'),
        createMapleLeafSprite('#E9A05C', '#C4452B', '#8E2518', 'rgba(78, 20, 14, 0.3)'),
      ];

      // Restrained, unhurried 11 small leaves gliding gently on evening breeze
      const leaves = Array.from({ length: 11 }, (_, i) => {
        const depth = 0.4 + (i % 4) * 0.16;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          scale: 0.22 + depth * 0.2, // Small, refined, never flashy
          alpha: 0.36 + depth * 0.36,
          vy: 0.28 + Math.random() * 0.32,
          vx: 0.35 + Math.random() * 0.42, // Gentle evening breeze drift
          swayAmp: 0.32 + Math.random() * 0.45,
          swayFreq: 0.0008 + Math.random() * 0.0007,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.009, // Slow leisurely rotation
          flipPhase: Math.random() * Math.PI * 2,
          flipSpeed: 0.009 + Math.random() * 0.01,
          sprite: leafSprites[i % leafSprites.length],
        };
      });

      const eveningBreeze = Array.from({ length: 4 }, (_, i) => ({
        x: Math.random() * width,
        y: height * (0.22 + i * 0.17),
        len: 150 + Math.random() * 140,
        speed: 1.05 + Math.random() * 0.75,
        amp: 5 + Math.random() * 6,
        alpha: 0.09 + Math.random() * 0.08,
      }));

      const render = (t: number) => {
        ctx.clearRect(0, 0, width, height);

        // Subtle warm evening wind strokes
        for (const w of eveningBreeze) {
          w.x += w.speed;
          if (w.x - w.len > width) {
            w.x = -w.len - Math.random() * 140;
            w.y = height * (0.15 + Math.random() * 0.65);
          }
          const grad = ctx.createLinearGradient(w.x - w.len, w.y, w.x, w.y);
          grad.addColorStop(0, 'rgba(196, 69, 43, 0)');
          grad.addColorStop(0.5, `rgba(196, 69, 43, ${w.alpha})`);
          grad.addColorStop(1, 'rgba(196, 69, 43, 0)');
          ctx.beginPath();
          ctx.moveTo(w.x - w.len, w.y);
          ctx.bezierCurveTo(
            w.x - w.len * 0.66,
            w.y - w.amp,
            w.x - w.len * 0.33,
            w.y + w.amp,
            w.x,
            w.y
          );
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Calm, unhurried maple leaves drifting
        for (const l of leaves) {
          l.y += l.vy;
          l.x += l.vx + Math.sin(t * l.swayFreq + l.phase) * l.swayAmp;
          l.rot += l.vRot;
          l.flipPhase += l.flipSpeed;

          if (l.y > height + 28) {
            l.y = -28;
            l.x = Math.random() * width * 0.85;
          }
          if (l.x > width + 28) l.x = -28;

          ctx.save();
          ctx.globalAlpha = l.alpha;
          ctx.translate(l.x, l.y);
          ctx.rotate(l.rot);
          ctx.scale(l.scale, l.scale * Math.max(0.45, Math.abs(Math.cos(l.flipPhase))));
          ctx.drawImage(l.sprite, -l.sprite.width / 2, -l.sprite.height / 2);
          ctx.restore();
        }

        rafId = requestAnimationFrame(render);
      };
      rafId = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }

    // =========================================================================
    // WINTER: Cinematic 3-layer organic snow flurries, falling plum petals landing
    // on the shallow stream with subtle ripples, and drifting twilight mist
    // =========================================================================
    const fleckSprites = [
      createSnowFleckSprite(1),
      createSnowFleckSprite(2),
      createSnowFleckSprite(3),
    ];
    const bokehSprite = createSnowBokehSprite();
    const petalSprite = createPlumPetalSprite();

    // 3 natural depth layers: distant fine snow dust, mid gentle flecks, rare soft foreground bokeh
    const flakes = Array.from({ length: 64 }, (_, i) => {
      const layer = i < 36 ? 0 : i < 57 ? 1 : 2;
      return {
        layer,
        x: Math.random() * width,
        y: Math.random() * height,
        size:
          layer === 0
            ? 5 + Math.random() * 4.5
            : layer === 1
              ? 10 + Math.random() * 6
              : 20 + Math.random() * 14,
        alpha:
          layer === 0
            ? 0.45 + Math.random() * 0.35
            : layer === 1
              ? 0.65 + Math.random() * 0.3
              : 0.32 + Math.random() * 0.2,
        vy:
          layer === 0
            ? 0.22 + Math.random() * 0.24
            : layer === 1
              ? 0.42 + Math.random() * 0.34
              : 0.65 + Math.random() * 0.35,
        windFactor: layer === 0 ? 0.45 : layer === 1 ? 0.85 : 1.15,
        flutterAmp: 0.14 + Math.random() * 0.28,
        flutterFreq: 0.00055 + Math.random() * 0.0007,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.012,
        sprite: layer === 2 ? bokehSprite : fleckSprites[i % fleckSprites.length],
      };
    });

    // Sparse plum petals detaching from the right-side plum branches & landing on the stream below
    interface PlumPetal {
      x: number;
      y: number;
      targetY: number;
      vy: number;
      vx: number;
      size: number;
      rot: number;
      vRot: number;
      flipPhase: number;
      flipSpeed: number;
      phase: number;
      state: 'falling' | 'floating';
      floatLife: number;
      maxFloatLife: number;
      alpha: number;
    }
    interface PetalRipple {
      x: number;
      y: number;
      r: number;
      maxR: number;
      alpha: number;
    }

    const spawnPetal = (randomMidAir = false): PlumPetal => {
      const startX = width * (0.54 + Math.random() * 0.4);
      const startY = height * (0.16 + Math.random() * 0.38);
      const targetY = height * (0.74 + Math.random() * 0.2);
      return {
        x: startX,
        y: randomMidAir ? startY + Math.random() * (targetY - startY) : startY,
        targetY,
        vy: 0.38 + Math.random() * 0.34,
        vx: -0.22 - Math.random() * 0.28,
        size: 11 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.016,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.018 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        state: 'falling',
        floatLife: 0,
        maxFloatLife: 240 + Math.random() * 160,
        alpha: 0.72 + Math.random() * 0.22,
      };
    };

    const petals: PlumPetal[] = Array.from({ length: 9 }, () => spawnPetal(true));
    const petalRipples: PetalRipple[] = [];

    // Subtle drifting evening fragrance mist wisps (暗香浮动)
    const mists = Array.from({ length: 4 }, (_, i) => ({
      x: (width / 3.5) * i,
      y: height * (0.68 + (i % 3) * 0.07),
      w: 260 + i * 45,
      speed: 0.22 + (i % 3) * 0.1,
      alpha: 0.22 + (i % 2) * 0.1,
    }));

    const renderWinter = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle drifting fragrance mist wisps above the water
      for (const m of mists) {
        m.x += m.speed;
        if (m.x - m.w > width) m.x = -m.w;
        const mg = ctx.createRadialGradient(m.x, m.y, 6, m.x, m.y, m.w * 0.5);
        mg.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
        mg.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.ellipse(m.x, m.y, m.w * 0.5, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate water ripples spawned where plum petals kiss the shallow stream
      for (let i = petalRipples.length - 1; i >= 0; i--) {
        const rp = petalRipples[i];
        rp.r += 0.34;
        rp.alpha = Math.max(0, (1 - rp.r / rp.maxR) * 0.42);
        if (rp.r >= rp.maxR) {
          petalRipples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.26, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Coherent gentle winter twilight breeze shared across all snow layers
      const globalBreeze = -0.22 + Math.sin(t * 0.00032) * 0.36;

      // Falling & floating plum blossom petals from the right-side branches
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        if (p.state === 'falling') {
          p.y += p.vy;
          p.x += p.vx + globalBreeze * 0.55 + Math.sin(t * 0.0011 + p.phase) * 0.36;
          p.rot += p.vRot;
          p.flipPhase += p.flipSpeed;

          if (p.y >= p.targetY) {
            p.y = p.targetY;
            p.state = 'floating';
            petalRipples.push({
              x: p.x,
              y: p.y,
              r: 2,
              maxR: 16 + Math.random() * 12,
              alpha: 0.42,
            });
          }

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, Math.max(0.38, Math.abs(Math.cos(p.flipPhase))));
          ctx.drawImage(petalSprite, -p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        } else {
          // Gently drifting on the shallow water surface before fading away
          p.floatLife += 1;
          p.x -= 0.16;
          p.y += Math.sin(t * 0.0014 + p.phase) * 0.06;
          p.rot += 0.003;
          const fade = Math.max(0, 1 - p.floatLife / p.maxFloatLife);

          if (p.floatLife >= p.maxFloatLife) {
            petals[i] = spawnPetal(false);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p.alpha * fade * 0.85;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          // Slightly foreshortened in perspective as it rests flat on the water
          ctx.scale(1, 0.52);
          ctx.drawImage(petalSprite, -p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      }

      for (const f of flakes) {
        f.y += f.vy;
        f.x +=
          globalBreeze * f.windFactor +
          Math.sin(t * f.flutterFreq + f.phase) * f.flutterAmp;
        f.rot += f.vRot;

        if (f.y > height + 30) {
          f.y = -30;
          f.x = Math.random() * width;
        }
        if (f.x > width + 30) f.x = -30;
        if (f.x < -30) f.x = width + 30;

        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.translate(f.x, f.y);
        if (f.layer !== 2) ctx.rotate(f.rot);
        ctx.drawImage(f.sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      rafId = requestAnimationFrame(renderWinter);
    };
    rafId = requestAnimationFrame(renderWinter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [seasonId]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
