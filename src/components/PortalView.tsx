import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, BookOpen, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG, type PortalLink } from '../config';
import { SEASONS, type SeasonId } from '../seasons';
import { SeasonAmbientBg } from './SeasonAmbientBg';
import { SeasonArtwork } from './SeasonArtwork';

interface PortalViewProps {
  visible: boolean;
}

const SHICHEN = ['子时', '丑时', '寅时', '卯时', '辰时', '巳时', '午时', '未时', '申时', '酉时', '戌时', '亥时'];

function getTimeInfo() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const shichenIdx = Math.floor(((now.getHours() + 1) % 24) / 2);
  const month = now.getMonth() + 1;
  const day = now.getDate();
  return {
    clock: `${hh}:${mm}`,
    shichen: SHICHEN[shichenIdx],
    dateText: `${month}月${day}日 · ${SHICHEN[shichenIdx]}`,
  };
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function PortalView({ visible }: PortalViewProps) {
  const [seasonId, setSeasonId] = useState<SeasonId>('spring');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [timeInfo, setTimeInfo] = useState(getTimeInfo);

  const season = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0];

  // Preload all 4 seasonal images once so switching seasons is instantaneous with zero stutter
  useEffect(() => {
    for (const s of SEASONS) {
      if (s.artworkUrl) {
        const img = new Image();
        img.src = s.artworkUrl;
      }
    }
  }, []);

  // Live clock update every 30s
  useEffect(() => {
    const id = window.setInterval(() => setTimeInfo(getTimeInfo()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const handleSelectSeason = (nextId: SeasonId) => {
    if (nextId === seasonId) return;
    setSeasonId(nextId);
  };

  const handleCopy = async (e: MouseEvent, link: PortalLink) => {
    if (!link.copyText) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(link.copyText);
      setCopiedId(link.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      window.location.href = link.href;
    }
  };

  return (
    <div
      className={`paper-texture relative flex h-[100dvh] w-full flex-col justify-between overflow-y-auto transition-colors duration-700 lg:flex-row lg:items-center lg:justify-center lg:overflow-hidden ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      style={{
        background: season.palette.paper,
        color: season.palette.ink,
      }}
    >
      {/* Real watercolor seasonal painting softly veiled into bright rice paper */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="h-full w-full opacity-30 transition-opacity duration-700">
          <SeasonArtwork key={season.id} season={season} />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background: `radial-gradient(circle at 38% 48%, ${season.palette.paper}E6 0%, ${season.palette.paper}99 52%, ${season.palette.paper}40 100%)`,
          }}
        />
      </div>

      {/* Living seasonal atmospheric motion layered over the watercolor backdrop */}
      <SeasonAmbientBg seasonId={seasonId} />

      {/* =====================================================
          MOBILE TOP BAR (< lg): Clean non-overlapping header replacing fixed top corners
         ===================================================== */}
      <header className="relative z-30 flex w-full items-center justify-between px-5 pt-5 pb-2 select-none lg:hidden">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full border"
            style={{
              borderColor: season.palette.border,
              background: 'rgba(255, 255, 255, 0.78)',
            }}
          >
            <span
              className="text-xs font-medium"
              style={{ fontFamily: 'var(--font-serif)', color: season.palette.accent }}
            >
              {season.kanji}
            </span>
          </div>
          <span
            className="text-xs tracking-[0.14em]"
            style={{ fontFamily: 'var(--font-serif)', color: season.palette.inkMuted }}
          >
            {season.author} ·《{season.poemTitle}》
          </span>
        </div>

        <span
          className="text-xs tracking-[0.16em]"
          style={{ fontFamily: 'var(--font-display)', color: season.palette.inkMuted }}
        >
          {timeInfo.clock} · {timeInfo.shichen}
        </span>
      </header>

      {/* =====================================================
          DESKTOP CORNER 1 (TOP-LEFT): Rotating Seasonal Seal & Poem Title
         ===================================================== */}
      <div className="group fixed top-8 left-10 z-30 hidden items-center gap-3 select-none lg:flex">
        <div
          className="relative flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 group-hover:rotate-90"
          style={{
            borderColor: season.palette.border,
            background: 'rgba(255, 255, 255, 0.78)',
          }}
        >
          <span
            className="text-sm font-medium transition-transform duration-500 group-hover:-rotate-90"
            style={{ fontFamily: 'var(--font-serif)', color: season.palette.accent }}
          >
            {season.kanji}
          </span>
        </div>
        <div className="flex flex-col">
          <span
            className="text-[11px] tracking-[0.28em] uppercase"
            style={{ fontFamily: 'var(--font-display)', color: season.palette.inkMuted }}
          >
            {season.en}
          </span>
          <span
            className="max-w-0 overflow-hidden text-xs whitespace-nowrap opacity-0 transition-all duration-400 group-hover:max-w-[210px] group-hover:opacity-100"
            style={{ fontFamily: 'var(--font-serif)', color: season.palette.ink }}
          >
            {season.author} ·《{season.poemTitle}》
          </span>
        </div>
      </div>

      {/* =====================================================
          DESKTOP CORNER 2 (TOP-RIGHT): Minimal Sundial / Live Time Hover
         ===================================================== */}
      <div className="group fixed top-8 right-10 z-30 hidden items-center gap-3 select-none lg:flex">
        <div className="flex flex-col items-end">
          <span
            className="text-xs tracking-[0.18em]"
            style={{ fontFamily: 'var(--font-display)', color: season.palette.ink }}
          >
            {timeInfo.clock}
          </span>
          <span
            className="max-w-0 overflow-hidden text-[11px] whitespace-nowrap opacity-0 transition-all duration-400 group-hover:max-w-[140px] group-hover:opacity-100"
            style={{ fontFamily: 'var(--font-serif)', color: season.palette.accent }}
          >
            {timeInfo.dateText}
          </span>
        </div>
        <div
          className="relative flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-700 group-hover:rotate-180"
          style={{
            borderColor: season.palette.border,
            background: 'rgba(255, 255, 255, 0.78)',
          }}
        >
          <svg viewBox="0 0 28 28" className="h-5 w-5" aria-hidden="true">
            <circle
              cx="14"
              cy="14"
              r="10"
              fill="none"
              stroke={season.palette.border}
              strokeWidth="1"
              strokeDasharray="2 3"
            />
            <line
              x1="14"
              y1="14"
              x2="14"
              y2="6"
              stroke={season.palette.accent}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle cx="14" cy="14" r="1.8" fill={season.palette.accent} />
          </svg>
        </div>
      </div>

      {/* =====================================================
          DESKTOP CORNER 3 (BOTTOM-LEFT): Paper Curl + Four Seasons Switcher
         ===================================================== */}
      <div className="group fixed bottom-8 left-10 z-30 hidden items-center gap-2.5 lg:flex">
        <div
          className="paper-curl relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-tr-xl border"
          style={{
            background: 'rgba(255, 255, 255, 0.88)',
            borderColor: season.palette.border,
            boxShadow: '2px -2px 12px rgba(35, 32, 28, 0.05)',
          }}
        >
          <span
            className="text-xs"
            style={{ fontFamily: 'var(--font-serif)', color: season.palette.accent }}
          >
            季
          </span>
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 h-3 w-3 rounded-bl-md"
            style={{ background: season.palette.accentSoft }}
          />
        </div>

        <div
          className="flex max-w-0 items-center gap-1 overflow-hidden rounded-full border p-1 opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:max-w-[230px] group-hover:opacity-100"
          style={{
            background: 'rgba(255, 255, 255, 0.86)',
            borderColor: season.palette.border,
          }}
        >
          {SEASONS.map((s) => {
            const active = s.id === seasonId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectSeason(s.id)}
                className="cursor-pointer rounded-full px-3 py-1 text-xs transition-all duration-300"
                style={{
                  fontFamily: 'var(--font-serif)',
                  background: active ? s.palette.accent : 'transparent',
                  color: active ? '#FFFFFF' : season.palette.inkMuted,
                }}
              >
                {s.kanji}
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================
          DESKTOP CORNER 4 (BOTTOM-RIGHT): Rotating Square Seal -> Blog
         ===================================================== */}
      <a
        href={SITE_CONFIG.links[0].href}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed right-10 bottom-8 z-30 hidden items-center gap-3 lg:flex"
      >
        <span
          className="max-w-0 overflow-hidden text-xs tracking-[0.22em] whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[96px] group-hover:opacity-100"
          style={{ fontFamily: 'var(--font-serif)', color: season.palette.accent }}
        >
          赴博客 →
        </span>
        <div className="relative flex h-10 w-10 items-center justify-center">
          <div
            className="absolute inset-0 rounded-xs border transition-transform duration-500 group-hover:rotate-45"
            style={{
              borderColor: season.palette.accent,
              background: 'rgba(255, 255, 255, 0.82)',
            }}
          />
          <span
            className="relative text-sm font-medium"
            style={{ fontFamily: 'var(--font-serif)', color: season.palette.accent }}
          >
            行
          </span>
        </div>
      </a>

      {/* =====================================================
          CENTER EDITORIAL GALLERY & NAVIGATION
         ===================================================== */}
      <main className="relative z-20 mx-auto my-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 px-6 py-4 sm:px-12 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-0">
        {/* Left column: Refined Identity + 3 Paper-Folio Navigation Cards */}
        <div className="lg:col-span-7">
          <div data-portal-reveal className="mb-6 lg:mb-8">
            <div className="flex items-center gap-3">
              <span
                className="h-px w-8 transition-colors duration-500"
                style={{ background: season.palette.accent }}
              />
              <span
                className="text-[11px] tracking-[0.32em] uppercase"
                style={{ fontFamily: 'var(--font-display)', color: season.palette.accent }}
              >
                PERSONAL SPACE
              </span>
            </div>

            <h1
              className="mt-2.5 text-4xl font-normal tracking-[0.1em] sm:text-5xl lg:mt-3 lg:text-6xl"
              style={{ fontFamily: 'var(--font-display)', color: season.palette.ink }}
            >
              {SITE_CONFIG.brand}
            </h1>

            <p
              className="mt-2 text-base italic tracking-[0.05em] sm:text-lg lg:mt-3"
              style={{ fontFamily: 'var(--font-display)', color: season.palette.accent }}
            >
              {SITE_CONFIG.tagline}
            </p>

            <p
              className="mt-1.5 text-xs tracking-[0.22em] lg:mt-2"
              style={{ fontFamily: 'var(--font-serif)', color: season.palette.inkMuted }}
            >
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* 3 Tactile Navigation Folios (compact horizontal rows on mobile, vertical folio cards on sm+/desktop) */}
          <nav aria-label="主要入口" className="stage-3d grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {SITE_CONFIG.links.map((link) => {
              const Icon =
                link.id === 'blog'
                  ? BookOpen
                  : link.id === 'github'
                    ? GitHubIcon
                    : Mail;
              const isCopied = copiedId === link.id;

              return (
                <a
                  key={link.id}
                  data-portal-reveal
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  onClick={link.copyText ? (e) => handleCopy(e, link) : undefined}
                  className="editorial-card group relative flex flex-row items-center justify-between gap-3 overflow-hidden rounded-sm border px-4 py-3.5 sm:flex-col sm:items-stretch sm:justify-between sm:p-5"
                  style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    borderColor: season.palette.border,
                    boxShadow: '0 8px 24px rgba(35, 32, 28, 0.045)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {/* Four fine corner registration ticks revealing on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 h-2 w-2 border-t border-l opacity-0 transition-all duration-300 group-hover:opacity-100"
                    style={{ borderColor: season.palette.accent }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-2 h-2 w-2 border-t border-r opacity-0 transition-all duration-300 group-hover:opacity-100"
                    style={{ borderColor: season.palette.accent }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-b border-l opacity-0 transition-all duration-300 group-hover:opacity-100"
                    style={{ borderColor: season.palette.accent }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-2 h-2 w-2 border-r border-b opacity-0 transition-all duration-300 group-hover:opacity-100"
                    style={{ borderColor: season.palette.accent }}
                  />

                  {/* Bottom ink hairline that sweeps across on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: season.palette.accent }}
                  />

                  {/* Left on mobile / Top row on desktop */}
                  <div className="flex shrink-0 items-center justify-between">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-500 group-hover:rotate-12"
                      style={{
                        borderColor: season.palette.border,
                        background: season.palette.paperSoft,
                        color: season.palette.accent,
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="hidden sm:block">
                      {link.copyText ? (
                        <button
                          type="button"
                          onClick={(e) => handleCopy(e, link)}
                          aria-label="复制邮箱"
                          className="flex cursor-pointer items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] transition-colors"
                          style={{
                            borderColor: season.palette.border,
                            color: isCopied ? season.palette.accent : season.palette.inkMuted,
                          }}
                        >
                          {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          <span>{isCopied ? '已复制' : '复制'}</span>
                        </button>
                      ) : (
                        <ArrowUpRight
                          className="h-4 w-4 opacity-50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45 group-hover:opacity-100"
                          style={{ color: season.palette.accent }}
                        />
                      )}
                    </div>
                  </div>

                  {/* Center text */}
                  <div className="min-w-0 flex-1 sm:mt-7">
                    <h2
                      className="text-sm font-medium tracking-wider sm:text-base"
                      style={{ fontFamily: 'var(--font-serif)', color: season.palette.ink }}
                    >
                      {link.title}
                    </h2>
                    <p
                      className="mt-0.5 break-all text-[11.5px] leading-snug sm:mt-1"
                      style={{ color: season.palette.accent }}
                    >
                      {link.subtitle}
                    </p>
                    {link.note && (
                      <p
                        className="mt-2 hidden text-[11px] leading-relaxed sm:block"
                        style={{ color: season.palette.inkMuted }}
                      >
                        {link.note}
                      </p>
                    )}
                  </div>

                  {/* Right action cue on mobile only */}
                  <div className="shrink-0 sm:hidden">
                    {link.copyText ? (
                      <span
                        className="flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px]"
                        style={{
                          borderColor: season.palette.border,
                          color: isCopied ? season.palette.accent : season.palette.inkMuted,
                        }}
                      >
                        {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{isCopied ? '已复制' : '复制'}</span>
                      </span>
                    ) : (
                      <ArrowUpRight
                        className="h-4 w-4 opacity-60"
                        style={{ color: season.palette.accent }}
                      />
                    )}
                  </div>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right column: Clean Instant-Crossfade Seasonal Art Folio */}
        <div className="hidden lg:col-span-5 lg:block">
          <div
            className="group relative overflow-hidden rounded-sm border p-3.5 transition-shadow duration-500 hover:shadow-xl"
            style={{
              background: 'rgba(255, 255, 255, 0.88)',
              borderColor: season.palette.border,
              boxShadow: '0 14px 36px rgba(35, 32, 28, 0.06)',
            }}
          >
            {/* All 4 plates stacked with GPU opacity crossfade -> zero decode lag or stutter */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#E7DFD2]">
              {SEASONS.map((s) => (
                <div
                  key={s.id}
                  className="absolute inset-0 transition-opacity duration-500 ease-out"
                  style={{ opacity: s.id === seasonId ? 1 : 0 }}
                >
                  <SeasonArtwork season={s} />
                </div>
              ))}

              {/* Floating vertical poem bookmark (lifts subtly on hover) */}
              <div
                className="vertical-rl pointer-events-none absolute top-4 right-4 z-10 rounded-xs border px-2.5 py-3 text-xs tracking-[0.26em] backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1"
                style={{
                  fontFamily: 'var(--font-serif)',
                  background: 'rgba(255, 255, 255, 0.84)',
                  borderColor: season.palette.border,
                  color: season.palette.ink,
                }}
              >
                {season.lines[season.lines.length - 1]}
              </div>
            </div>

            {/* Plate caption + inline 4-season switch buttons */}
            <div className="mt-4 flex items-center justify-between px-1 pb-0.5">
              <div>
                <p
                  className="text-xs tracking-[0.2em]"
                  style={{ fontFamily: 'var(--font-serif)', color: season.palette.ink }}
                >
                  {season.lines[0]}
                </p>
                <p
                  className="mt-1 text-[11px] tracking-[0.18em]"
                  style={{ fontFamily: 'var(--font-serif)', color: season.palette.inkMuted }}
                >
                  {season.author} ·《{season.poemTitle}》
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {SEASONS.map((s) => {
                  const active = s.id === seasonId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleSelectSeason(s.id)}
                      className="h-7 w-7 cursor-pointer rounded-full text-xs transition-all duration-300 hover:scale-110"
                      style={{
                        fontFamily: 'var(--font-serif)',
                        background: active ? s.palette.accent : 'transparent',
                        color: active ? '#FFFFFF' : season.palette.inkMuted,
                        border: `1px solid ${active ? s.palette.accent : season.palette.border}`,
                      }}
                    >
                      {s.kanji}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* =====================================================
          MOBILE BOTTOM BAR (< lg): Direct Tap Season Switcher + Blog Seal
         ===================================================== */}
      <footer className="relative z-30 flex w-full items-center justify-between px-5 pt-2 pb-6 lg:hidden">
        <div
          className="flex items-center gap-1 rounded-full border p-1 backdrop-blur-sm"
          style={{
            background: 'rgba(255, 255, 255, 0.82)',
            borderColor: season.palette.border,
          }}
        >
          {SEASONS.map((s) => {
            const active = s.id === seasonId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectSeason(s.id)}
                className="cursor-pointer rounded-full px-3 py-1 text-xs transition-all duration-300"
                style={{
                  fontFamily: 'var(--font-serif)',
                  background: active ? s.palette.accent : 'transparent',
                  color: active ? '#FFFFFF' : season.palette.inkMuted,
                }}
              >
                {s.kanji}
              </button>
            );
          })}
        </div>

        <a
          href={SITE_CONFIG.links[0].href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs backdrop-blur-sm"
          style={{
            fontFamily: 'var(--font-serif)',
            background: 'rgba(255, 255, 255, 0.82)',
            borderColor: season.palette.border,
            color: season.palette.accent,
          }}
        >
          <span>赴博客</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </footer>
    </div>
  );
}
