import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { SEASONS, type SeasonData } from '../seasons';
import { SeasonArtwork } from './SeasonArtwork';

interface FourSeasonsIntroProps {
  onComplete: () => void;
}

/**
 * Showstopping 4-Season Multi-Piece 3D Choreography (Season Emblem Only, No Poems):
 *   0. 春 (Spring) — Cardistry Poker Fan at Center -> 360° 3D Deal to Grid -> Hold -> Vortex Recall to Center Deck
 *   1. 夏 (Summer) — 24 Plates: Dual-Corner (Bottom-Left + Top-Right) Poker Fan & Diagonal Interlock -> Return to Corners
 *   2. 秋 (Autumn) — 8 Concentric Kaleidoscope Discs: Counter-Rotating Aperture Lock -> Hold -> Opposing Vortex Twist Close
 *   3. 冬 (Winter) — 12 Radial Silk-Fan Wedges: 360° Iris Unfold -> Hold -> 12-Petal Radial Aperture Bloom into Portal
 */
function preloadAndDecode(url?: string): Promise<void> {
  if (!url) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = window.setTimeout(done, 4500);
    img.onload = () => {
      if (img.decode) {
        img.decode().catch(() => {}).finally(() => {
          window.clearTimeout(timer);
          done();
        });
      } else {
        window.clearTimeout(timer);
        done();
      }
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      done();
    };
    img.src = url;
  });
}

export function FourSeasonsIntro({ onComplete }: FourSeasonsIntroProps) {
  const [seasonIdx, setSeasonIdx] = useState(0);
  const [stageReady, setStageReady] = useState(false);
  const completedRef = useRef(false);
  const preloadPromisesRef = useRef<Promise<void>[]>([]);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    // Eagerly preload & decode all 4 WebP paintings in parallel, and gate Spring on its own decode completion
    const promises = SEASONS.map((s) => preloadAndDecode(s.artworkUrl));
    preloadPromisesRef.current = promises;

    let cancelled = false;
    promises[0].then(() => {
      if (!cancelled) setStageReady(true);
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleStageDone = () => {
    const nextIdx = seasonIdx + 1;
    if (nextIdx < SEASONS.length) {
      const nextPromise = preloadPromisesRef.current[nextIdx];
      if (nextPromise) {
        nextPromise.then(() => setSeasonIdx(nextIdx));
      } else {
        setSeasonIdx(nextIdx);
      }
    } else {
      finish();
    }
  };

  const activeSeason = SEASONS[seasonIdx];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none">
      {stageReady ? (
        <SeasonSpectacleStage
          key={activeSeason.id}
          season={activeSeason}
          seasonIdx={seasonIdx}
          onDone={handleStageDone}
        />
      ) : (
        /* Instant warm rice-paper backdrop while spring.webp finishes decoding (<150ms on typical networks) */
        <div className="flex h-full w-full items-center justify-center bg-[#EAE3D6]">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 animate-pulse rounded-full"
            style={{ background: activeSeason.palette.accent, opacity: 0.55 }}
          />
        </div>
      )}

      {/* Refined Neo-Chinese Ink-Line Skip (No Chunky Pill) */}
      <div className="fixed right-8 bottom-7 z-40 sm:right-12 sm:bottom-9">
        <button
          type="button"
          onClick={finish}
          aria-label="跳过开场"
          className="group relative flex cursor-pointer items-center gap-2.5 py-1 text-xs tracking-[0.34em] transition-opacity duration-300 opacity-70 hover:opacity-100"
          style={{
            fontFamily: 'var(--font-serif)',
            color: activeSeason.palette.ink,
            textShadow: `0 1px 12px ${activeSeason.palette.paper}`,
          }}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rotate-45 border transition-transform duration-500 group-hover:rotate-[135deg]"
            style={{ borderColor: activeSeason.palette.accent }}
          />
          <span>跳过</span>
          <span
            aria-hidden="true"
            className="h-px w-6 origin-left transition-all duration-400 group-hover:w-10"
            style={{ background: activeSeason.palette.accent, opacity: 0.75 }}
          />
        </button>
      </div>
    </div>
  );
}

function getSeasonSpec(seasonIdx: number, isMobile: boolean) {
  if (seasonIdx === 0 || seasonIdx === 1) {
    // Portrait phones use 3×5 well-proportioned cards; desktop uses 6×4
    return isMobile ? { cols: 3, rows: 5 } : { cols: 6, rows: 4 };
  }
  if (seasonIdx === 2) return { cols: 6, rows: 1 };
  return { cols: 12, rows: 1 };
}

// Outer-to-inner concentric disc diameters in vmax (pure border-radius: 50% -> 100% GPU composited, zero clip-path lag)
const AUTUMN_DISC_DIAMETERS = [148, 120, 94, 70, 48, 28];

const WINTER_WEDGES = Array.from({ length: 12 }, (_, i) => {
  const step = (Math.PI * 2) / 12;
  const pad = 0.016; // Tiny angular overlap to eliminate hairline seams
  const a1 = i * step - Math.PI / 2 - pad;
  const a2 = (i + 1) * step - Math.PI / 2 + pad;
  const mid = (a1 + a2) / 2;
  const r = 155; // Extra reach so tall portrait mobile screens have zero corner gaps
  const x1 = (50 + Math.cos(a1) * r).toFixed(2);
  const y1 = (50 + Math.sin(a1) * r).toFixed(2);
  const xm = (50 + Math.cos(mid) * (r * 1.15)).toFixed(2);
  const ym = (50 + Math.sin(mid) * (r * 1.15)).toFixed(2);
  const x2 = (50 + Math.cos(a2) * r).toFixed(2);
  const y2 = (50 + Math.sin(a2) * r).toFixed(2);
  return {
    idx: i,
    midAngle: mid,
    clipPath: `polygon(50% 50%, ${x1}% ${y1}%, ${xm}% ${ym}%, ${x2}% ${y2}%)`,
  };
});

function SeasonSpectacleStage({
  season,
  seasonIdx,
  onDone,
}: {
  season: SeasonData;
  seasonIdx: number;
  onDone: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);
  const fullLayerRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const spec = useMemo(() => getSeasonSpec(seasonIdx, isMobile), [seasonIdx, isMobile]);
  const tiles = useMemo(() => {
    const list: { index: number; col: number; row: number; dx: number; dy: number }[] = [];
    for (let r = 0; r < spec.rows; r++) {
      for (let c = 0; c < spec.cols; c++) {
        // Exact percentage offset to stack this tile at the dead-center of the viewport
        const dx = (spec.cols / 2 - (c + 0.5)) * 100;
        const dy = (spec.rows / 2 - (r + 0.5)) * 100;
        list.push({ index: r * spec.cols + c, col: c, row: r, dx, dy });
      }
    }
    return list;
  }, [spec.cols, spec.rows]);

  useLayoutEffect(() => {
    const tileEls = tilesRef.current.filter(Boolean) as HTMLDivElement[];
    if (!stageRef.current || tileEls.length === 0) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: onDone });
      gsap.set(fullLayerRef.current, { autoAlpha: 0 });
      gsap.set(emblemRef.current, { autoAlpha: 0, scale: 0.72, rotation: -18 });

      // =====================================================================
      // 0. SPRING — CARDISTRY POKER FAN AT CENTER -> 3D DEAL -> VORTEX RECALL
      // =====================================================================
      if (seasonIdx === 0) {
        const count = tiles.length;
        // Start stacked neatly as a deck in the exact center of the screen
        gsap.set(tileEls, {
          transformPerspective: 1100,
          xPercent: (i: number) => tiles[i].dx,
          yPercent: (i: number) => tiles[i].dy,
          scale: 0.62,
          rotateZ: -90,
          rotateY: 180,
          opacity: 0,
          borderRadius: '10px',
          boxShadow: '0 18px 38px rgba(31, 51, 40, 0.28)',
        });

        // Beat 1: Deck snaps into view & fans out 360° like a poker cardistry rosette
        tl.to(
          tileEls,
          {
            opacity: 1,
            scale: 0.8,
            rotateY: 0,
            rotateZ: (i: number) => (i - (count - 1) / 2) * 15,
            duration: 0.62,
            stagger: { each: 0.014, from: 'center' },
            ease: 'back.out(1.4)',
          },
          0
        )
          // Beat 2: Cards whirl & deal outward to their exact grid slots with 3D flips!
          .to(
            tileEls,
            {
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              rotateZ: 0,
              rotateY: 360,
              borderRadius: '0px',
              boxShadow: '0 0px 0px rgba(31, 51, 40, 0)',
              duration: 0.95,
              stagger: { each: 0.032, from: 'random' },
              ease: 'back.out(1.12)',
            },
            0.58
          )
          .set(fullLayerRef.current, { autoAlpha: 1 }, 2.28)
          // Emblem bloom
          .to(
            emblemRef.current,
            { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'power3.out' },
            1.45
          )
          // Hold to admire Spring painting
          .to(
            emblemRef.current,
            { autoAlpha: 0, scale: 1.18, rotation: 16, duration: 0.4, ease: 'power2.in' },
            3.1
          )
          .set(fullLayerRef.current, { autoAlpha: 0 }, 3.15)
          // Beat 3: Cardistry spiral recall back into a spinning center deck
          .to(
            tileEls,
            {
              xPercent: (i: number) => tiles[i].dx,
              yPercent: (i: number) => tiles[i].dy,
              scale: 0.22,
              rotateZ: (i: number) => (i - (count - 1) / 2) * 24 + 180,
              rotateY: 180,
              borderRadius: '12px',
              opacity: 0,
              boxShadow: '0 20px 42px rgba(31, 51, 40, 0.25)',
              duration: 0.82,
              stagger: { grid: [spec.rows, spec.cols], from: 'edges', amount: 0.35 },
              ease: 'power3.in',
            },
            3.18
          );
      }

      // =====================================================================
      // 1. SUMMER — DUAL-CORNER SPIRAL SWEEP (BOTTOM-LEFT + TOP-RIGHT)
      // =====================================================================
      else if (seasonIdx === 1) {
        // Split tiles along diagonal into Bottom-Left deck vs Top-Right deck
        const diagThreshold = Math.floor((spec.cols + spec.rows - 2) / 2);
        const isBottomLeft = (i: number) =>
          tiles[i].col + (spec.rows - 1 - tiles[i].row) <= diagThreshold;
        const cornerOffset = (i: number) => {
          const bl = isBottomLeft(i);
          const targetCol = bl ? 0.35 : spec.cols - 1.35;
          const targetRow = bl ? spec.rows - 1.35 : 0.35;
          return {
            x: (targetCol - tiles[i].col) * 100,
            y: (targetRow - tiles[i].row) * 100,
          };
        };

        gsap.set(tileEls, {
          transformPerspective: 1100,
          xPercent: (i: number) => cornerOffset(i).x,
          yPercent: (i: number) => cornerOffset(i).y,
          scale: 0.48,
          rotateZ: (i: number) => (isBottomLeft(i) ? -140 : 140),
          rotateY: (i: number) => (isBottomLeft(i) ? -180 : 180),
          opacity: 0,
          borderRadius: '10px',
          boxShadow: '0 20px 42px rgba(46, 35, 38, 0.26)',
        });

        // Beat 1: Both corner stacks fan out simultaneously
        tl.to(
          tileEls,
          {
            opacity: 1,
            scale: 0.72,
            rotateZ: (i: number) =>
              isBottomLeft(i) ? -45 + (i % 6) * 14 : 45 - (i % 6) * 14,
            rotateY: 0,
            duration: 0.52,
            stagger: { each: 0.014, from: 'center' },
            ease: 'back.out(1.3)',
          },
          0
        )
          // Beat 2: Both corner fans whirl & interlock across the diagonal to fill the screen
          .to(
            tileEls,
            {
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              rotateZ: 0,
              rotateY: (i: number) => (isBottomLeft(i) ? 360 : -360),
              borderRadius: '0px',
              boxShadow: '0 0px 0px rgba(46, 35, 38, 0)',
              duration: 0.96,
              stagger: { each: 0.028, from: 'edges' },
              ease: 'back.out(1.12)',
            },
            0.48
          )
          .set(fullLayerRef.current, { autoAlpha: 1 }, 2.15)
          .to(
            emblemRef.current,
            { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.68, ease: 'power3.out' },
            1.35
          )
          // Hold
          .to(
            emblemRef.current,
            { autoAlpha: 0, scale: 0.8, rotation: -18, duration: 0.38, ease: 'power2.in' },
            3.05
          )
          .set(fullLayerRef.current, { autoAlpha: 0 }, 3.1)
          // Beat 3: Spiral split right back into Bottom-Left & Top-Right corners
          .to(
            tileEls,
            {
              xPercent: (i: number) => cornerOffset(i).x,
              yPercent: (i: number) => cornerOffset(i).y,
              scale: 0.2,
              rotateZ: (i: number) => (isBottomLeft(i) ? 210 : -210),
              rotateY: (i: number) => (isBottomLeft(i) ? -180 : 180),
              borderRadius: '12px',
              opacity: 0,
              boxShadow: '0 20px 40px rgba(46, 35, 38, 0.24)',
              duration: 0.84,
              stagger: { grid: [spec.rows, spec.cols], from: 'center', amount: 0.35 },
              ease: 'power3.in',
            },
            3.14
          );
      }

      // =====================================================================
      // 2. AUTUMN — 6 GPU CONCENTRIC KALEIDOSCOPE DISCS: COUNTER-ROTATING LOCK -> VORTEX TWIST CLOSE
      // =====================================================================
      else if (seasonIdx === 2) {
        gsap.set(tileEls, {
          force3D: true,
          xPercent: -50,
          yPercent: -50,
          scale: 0.16,
          rotation: (i: number) => (i % 2 === 0 ? -210 - i * 24 : 210 + i * 24),
          opacity: 0,
        });

        // Beat 1: 6 concentric circular discs bloom outward & counter-rotate into exact 0° alignment
        tl.to(
          tileEls,
          {
            force3D: true,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 1.2,
            stagger: { each: 0.095, from: 'end' },
            ease: 'expo.out',
          },
          0
        )
          .set(fullLayerRef.current, { autoAlpha: 1 }, 1.85)
          .to(
            emblemRef.current,
            { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.68, ease: 'power3.out' },
            1.1
          )
          // Hold
          .to(
            emblemRef.current,
            { autoAlpha: 0, scale: 1.22, rotation: 24, duration: 0.38, ease: 'power2.in' },
            2.95
          )
          .set(fullLayerRef.current, { autoAlpha: 0 }, 3.0)
          // Beat 2: Counter-rotating kaleidoscope iris twists shut from outer ring inward
          .to(
            tileEls,
            {
              force3D: true,
              scale: 0.08,
              rotation: (i: number) => (i % 2 === 0 ? 240 + i * 22 : -240 - i * 22),
              opacity: 0,
              duration: 0.88,
              stagger: { each: 0.07, from: 'start' },
              ease: 'power3.in',
            },
            3.04
          );
      }

      // =====================================================================
      // 3. WINTER — 12 RADIAL FAN WEDGES: 360° SILK-FAN UNFOLD -> RADIAL LOTUS BLOOM INTO PORTAL
      // =====================================================================
      else {
        gsap.set(tileEls, {
          transformPerspective: 1200,
          transformOrigin: '50% 50%',
          rotation: (i: number) => -165 - i * 12,
          scale: 0.22,
          xPercent: 0,
          yPercent: 0,
          opacity: 0,
        });

        // Beat 1: 12 radial silk-fan wedges sweep open 360° around the center and lock seamlessly
        tl.to(
          tileEls,
          {
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1.15,
            stagger: { each: 0.055, from: 'start' },
            ease: 'expo.out',
          },
          0
        )
          .set(fullLayerRef.current, { autoAlpha: 1 }, 1.85)
          // Drop opaque matte backing once Winter is 100% sealed so Portal reveals cleanly on exit
          .set(backdropRef.current, { autoAlpha: 0 }, 1.88)
          .to(
            emblemRef.current,
            { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.68, ease: 'power3.out' },
            1.15
          )
          // Hold
          .to(
            emblemRef.current,
            { autoAlpha: 0, scale: 0.78, rotation: -16, duration: 0.38, ease: 'power2.in' },
            3.0
          )
          .set(fullLayerRef.current, { autoAlpha: 0 }, 3.05)
          // Beat 2: 12 petals bloom outward radially while rotating like a camera aperture into the Portal!
          .to(
            tileEls,
            {
              xPercent: (i: number) => Math.cos(WINTER_WEDGES[i].midAngle) * 62,
              yPercent: (i: number) => Math.sin(WINTER_WEDGES[i].midAngle) * 62,
              rotation: 42,
              scale: 0.68,
              opacity: 0,
              duration: 0.92,
              stagger: { each: 0.036, from: 'start' },
              ease: 'power3.inOut',
            },
            3.08
          );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [onDone, seasonIdx, spec.cols, spec.rows, tiles]);

  const tileW = 100 / spec.cols;
  const tileH = 100 / spec.rows;

  return (
    <div ref={stageRef} className="relative h-full w-full overflow-hidden">
      {/* Opaque warm linen stage backing (hidden right before Winter's final shutter peel) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#EAE3D6]"
      />

      {/* Multi-piece 3D Spectacle Tiles (Concentric Discs for Autumn, Radial Wedges for Winter) */}
      <div className="absolute inset-0">
        {seasonIdx === 2
          ? AUTUMN_DISC_DIAMETERS.map((diameter, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  tilesRef.current[idx] = el;
                }}
                className="absolute top-1/2 left-1/2 overflow-hidden rounded-full will-change-transform"
                style={{
                  width: `${diameter}vmax`,
                  height: `${diameter}vmax`,
                  border: '1px solid rgba(255, 246, 232, 0.48)',
                  opacity: 0,
                }}
              >
                <div className="pointer-events-none absolute top-1/2 left-1/2 h-[100dvh] w-[100vw] -translate-x-1/2 -translate-y-1/2">
                  <SeasonArtwork season={season} />
                </div>
              </div>
            ))
          : seasonIdx === 3
            ? WINTER_WEDGES.map((w) => (
                <div
                  key={w.idx}
                  ref={(el) => {
                    tilesRef.current[w.idx] = el;
                  }}
                  className="absolute inset-0 overflow-hidden will-change-transform"
                  style={{
                    clipPath: w.clipPath,
                    opacity: 0,
                  }}
                >
                  <SeasonArtwork season={season} />
                </div>
              ))
            : tiles.map((t) => (
              <div
                key={t.index}
                ref={(el) => {
                  tilesRef.current[t.index] = el;
                }}
                className="absolute overflow-hidden will-change-transform"
                style={{
                  left: `${t.col * tileW}%`,
                  top: `${t.row * tileH}%`,
                  width: `calc(${tileW}% + 1px)`,
                  height: `calc(${tileH}% + 1px)`,
                  border: '0.5px solid rgba(255, 255, 255, 0.45)',
                  opacity: 0,
                }}
              >
                <div
                  className="pointer-events-none absolute h-[100dvh] w-[100vw]"
                  style={{
                    left: `${-t.col * tileW}vw`,
                    top: `${-t.row * tileH}dvh`,
                  }}
                >
                  <SeasonArtwork season={season} />
                </div>
              </div>
            ))}
      </div>

      {/* Seamless unified painting during calm hold */}
      <div
        ref={fullLayerRef}
        className="pointer-events-none absolute inset-0"
        style={{ opacity: 0, visibility: 'hidden' }}
      >
        <SeasonArtwork season={season} />
      </div>

      {/* Floating Calligraphic Season Character (No White Box — Open Airy Halo) */}
      <div className="pointer-events-none relative z-20 flex h-full w-full items-center justify-center">
        <div
          ref={emblemRef}
          className="relative flex flex-col items-center justify-center px-12 py-12 will-change-transform"
          style={{ opacity: 0, visibility: 'hidden' }}
        >
          {/* Soft, edge-free radial mist so the ink glyph breathes cleanly over the painting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-28%] rounded-full"
            style={{
              background: `radial-gradient(circle, ${season.palette.paper}B8 0%, ${season.palette.paper}55 42%, transparent 72%)`,
            }}
          />

          {/* Whisper-thin open hairline ring (transparent interior) */}
          <svg
            viewBox="0 0 220 220"
            aria-hidden="true"
            className="spin-gentle pointer-events-none absolute h-40 w-40 sm:h-56 sm:w-56"
          >
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke={season.palette.accent}
              strokeOpacity="0.34"
              strokeWidth="0.9"
              strokeDasharray="3 8"
            />
            <circle
              cx="110"
              cy="110"
              r="88"
              fill="none"
              stroke={season.palette.ink}
              strokeOpacity="0.14"
              strokeWidth="0.7"
            />
          </svg>

          <span
            className="relative text-7xl leading-none font-light sm:text-9xl"
            style={{
              fontFamily: 'var(--font-serif)',
              color: season.palette.ink,
              textShadow: `0 2px 24px ${season.palette.paper}, 0 0 42px rgba(255, 255, 255, 0.8)`,
            }}
          >
            {season.kanji}
          </span>
          <span
            className="relative mt-4 text-[11px] tracking-[0.44em]"
            style={{
              fontFamily: 'var(--font-display)',
              color: season.palette.accent,
              textShadow: `0 1px 14px ${season.palette.paper}`,
            }}
          >
            {season.en}
          </span>
        </div>
      </div>
    </div>
  );
}
