import { useId, useState } from 'react';
import type { SeasonData } from '../seasons';

interface SeasonArtworkProps {
  season: SeasonData;
  className?: string;
}

/**
 * Renders the custom seasonal painting if present in `public/seasons/<id>.jpg`,
 * otherwise displays a vibrant, bright Neo-Chinese watercolor & architectural SVG composition.
 * Uses `useId()` so multiple mosaic tiles never collide on SVG gradient IDs.
 */
export function SeasonArtwork({ season, className = '' }: SeasonArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const uid = useId().replace(/:/g, '');

  if (season.artworkUrl && !imgFailed) {
    return (
      <img
        src={season.artworkUrl}
        alt={`${season.kanji} · ${season.poemTitle}`}
        loading="eager"
        decoding="sync"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ background: season.palette.paper }}
    >
      {season.id === 'spring' && <SpringIllustration uid={uid} />}
      {season.id === 'summer' && <SummerIllustration uid={uid} />}
      {season.id === 'autumn' && <AutumnIllustration uid={uid} />}
      {season.id === 'winter' && <WinterIllustration uid={uid} />}
    </div>
  );
}

function SpringIllustration({ uid }: { uid: string }) {
  const skyId = `sp-sky-${uid}`;
  const sunId = `sp-sun-${uid}`;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5FAEE" />
          <stop offset="50%" stopColor="#E1F0DA" />
          <stop offset="100%" stopColor="#C4DFC3" />
        </linearGradient>
        <radialGradient id={sunId} cx="74%" cy="26%" r="36%">
          <stop offset="0%" stopColor="#FFEFA8" stopOpacity="0.98" />
          <stop offset="55%" stopColor="#F3DC96" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E1F0DA" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${skyId})`} />
      <rect width="1600" height="900" fill={`url(#${sunId})`} />
      {/* Sunlit spring sun */}
      <circle cx="1180" cy="230" r="88" fill="#F5D782" opacity="0.88" />
      {/* Layered misty celadon hills */}
      <path
        d="M0,560 C240,450 520,545 820,440 C1120,340 1380,435 1600,380 L1600,900 L0,900 Z"
        fill="#AED1B2"
        opacity="0.8"
      />
      <path
        d="M0,665 C320,560 620,640 960,535 C1240,455 1440,515 1600,480 L1600,900 L0,900 Z"
        fill="#7EB087"
        opacity="0.72"
      />
      <path
        d="M0,765 C390,695 790,755 1180,665 C1380,620 1510,655 1600,635 L1600,900 L0,900 Z"
        fill="#4F7A5A"
        opacity="0.68"
      />
      {/* Graceful weeping willow ribbons */}
      <g stroke="#3F6B4B" fill="none" strokeLinecap="round" opacity="0.58">
        <path d="M1240,0 C1215,190 1190,340 1220,500" strokeWidth="3" />
        <path d="M1320,0 C1295,170 1275,310 1300,450" strokeWidth="2.4" />
        <path d="M1400,0 C1375,215 1360,365 1385,530" strokeWidth="2.8" />
        <path d="M1480,0 C1460,160 1435,280 1460,410" strokeWidth="2.2" />
      </g>
      {/* Warm rising tea steam */}
      <g stroke="#FFFFFF" fill="none" strokeLinecap="round" opacity="0.85">
        <path d="M1110,740 C1085,675 1140,620 1110,550 C1090,505 1120,465 1105,435" strokeWidth="4" />
        <path d="M1150,755 C1170,695 1130,640 1155,585" strokeWidth="2.6" opacity="0.78" />
      </g>
    </svg>
  );
}

function SummerIllustration({ uid }: { uid: string }) {
  const skyId = `su-sky-${uid}`;
  const glowId = `su-glow-${uid}`;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF7F2" />
          <stop offset="52%" stopColor="#F9E3DC" />
          <stop offset="100%" stopColor="#D2EBE3" />
        </linearGradient>
        <radialGradient id={glowId} cx="32%" cy="30%" r="44%">
          <stop offset="0%" stopColor="#FFE6CE" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFF7F2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${skyId})`} />
      <rect width="1600" height="900" fill={`url(#${glowId})`} />

      {/* Swaying crystal bead curtain lines */}
      <g stroke="#4E9E93" fill="none" opacity="0.46">
        {Array.from({ length: 14 }, (_, i) => {
          const x = 140 + i * 52;
          const sway = 26 + (i % 4) * 12;
          return (
            <path
              key={i}
              d={`M ${x},0 Q ${x + sway},240 ${x - sway * 0.45},540`}
              strokeWidth="2"
              strokeDasharray="4 10"
            />
          );
        })}
      </g>

      {/* Lush emerald canopy */}
      <ellipse cx="280" cy="130" rx="460" ry="230" fill="#82BC9A" opacity="0.48" />
      <ellipse cx="480" cy="210" rx="310" ry="155" fill="#5D9E79" opacity="0.34" />

      {/* Blooming cascading rose clusters */}
      <g opacity="0.88">
        <circle cx="290" cy="275" r="46" fill="#F2B8C5" />
        <circle cx="290" cy="275" r="24" fill="#C65B6E" opacity="0.82" />
        <circle cx="415" cy="215" r="54" fill="#F7CCD6" />
        <circle cx="415" cy="215" r="28" fill="#B84359" opacity="0.72" />
        <circle cx="520" cy="315" r="44" fill="#F2B8C5" />
        <circle cx="520" cy="315" r="22" fill="#C65B6E" opacity="0.78" />
        <circle cx="355" cy="395" r="36" fill="#F7CCD6" />
        <circle cx="355" cy="395" r="18" fill="#B84359" opacity="0.72" />
        <circle cx="195" cy="215" r="38" fill="#F2B8C5" />
        <circle cx="195" cy="215" r="19" fill="#C65B6E" opacity="0.76" />
      </g>

      {/* Summer pond & ripples */}
      <path
        d="M0,665 C380,635 820,695 1600,645 L1600,900 L0,900 Z"
        fill="#A4D1C6"
        opacity="0.74"
      />
      <g stroke="#FFFFFF" fill="none" opacity="0.78">
        <ellipse cx="470" cy="765" rx="220" ry="30" strokeWidth="2.2" />
        <ellipse cx="470" cy="765" rx="135" ry="18" strokeWidth="1.6" />
        <ellipse cx="1180" cy="805" rx="160" ry="22" strokeWidth="1.6" opacity="0.75" />
      </g>
    </svg>
  );
}

function AutumnIllustration({ uid }: { uid: string }) {
  const skyId = `au-sky-${uid}`;
  const sunId = `au-sun-${uid}`;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF4E3" />
          <stop offset="52%" stopColor="#FADEC0" />
          <stop offset="100%" stopColor="#F0BC92" />
        </linearGradient>
        <radialGradient id={sunId} cx="68%" cy="30%" r="38%">
          <stop offset="0%" stopColor="#FFD282" stopOpacity="0.96" />
          <stop offset="58%" stopColor="#EE9B66" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FADEC0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${skyId})`} />
      <rect width="1600" height="900" fill={`url(#${sunId})`} />

      {/* Warm golden-hour sun */}
      <circle cx="1095" cy="270" r="98" fill="#F09E59" opacity="0.86" />

      {/* Layered glowing autumn mountains */}
      <path
        d="M0,575 C280,445 560,550 880,430 C1180,320 1410,415 1600,365 L1600,900 L0,900 Z"
        fill="#E09D72"
        opacity="0.76"
      />
      <path
        d="M0,675 C320,575 670,645 1030,520 C1280,440 1470,490 1600,460 L1600,900 L0,900 Z"
        fill="#CE623B"
        opacity="0.68"
      />
      <path
        d="M0,775 C380,705 780,750 1200,635 C1385,585 1510,615 1600,595 L1600,900 L0,900 Z"
        fill="#A8321D"
        opacity="0.66"
      />

      {/* Winding sunlit stone path */}
      <path
        d="M920,900 C990,815 1120,785 1170,720 C1215,665 1135,630 1215,565"
        fill="none"
        stroke="#FFF4E3"
        strokeWidth="14"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Luminous vermilion maple canopy */}
      <g opacity="0.82">
        <circle cx="1310" cy="185" r="130" fill="#D44C2A" />
        <circle cx="1450" cy="285" r="110" fill="#B5331C" />
        <circle cx="1205" cy="265" r="88" fill="#E87D43" />
        <circle cx="1365" cy="365" r="76" fill="#D95732" />
      </g>
    </svg>
  );
}

function WinterIllustration({ uid }: { uid: string }) {
  const skyId = `wi-sky-${uid}`;
  const haloId = `wi-halo-${uid}`;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4F8FC" />
          <stop offset="56%" stopColor="#E1EBF4" />
          <stop offset="100%" stopColor="#C8D9E8" />
        </linearGradient>
        <radialGradient id={haloId} cx="72%" cy="26%" r="32%">
          <stop offset="0%" stopColor="#FFF5CE" stopOpacity="0.98" />
          <stop offset="62%" stopColor="#DCE8F2" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#E1EBF4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${skyId})`} />
      <rect width="1600" height="900" fill={`url(#${haloId})`} />

      {/* Bright luminous dusk moon */}
      <circle cx="1155" cy="230" r="76" fill="#F7E3AC" opacity="0.95" />

      {/* Quiet snow-lit hills */}
      <path
        d="M0,625 C320,550 680,620 1040,535 C1320,475 1480,525 1600,500 L1600,900 L0,900 Z"
        fill="#BACDDD"
        opacity="0.72"
      />

      {/* Crystal-clear shallow stream */}
      <path
        d="M0,720 C420,695 880,750 1600,700 L1600,900 L0,900 Z"
        fill="#9CB7CE"
        opacity="0.72"
      />
      <g stroke="#FFFFFF" fill="none" opacity="0.84">
        <path d="M960,775 Q1140,762 1320,778" strokeWidth="2.6" />
        <path d="M1020,815 Q1175,805 1350,820" strokeWidth="1.8" opacity="0.85" />
        <path d="M440,795 Q600,785 745,798" strokeWidth="1.8" opacity="0.72" />
      </g>

      {/* Graceful diagonal ink-brush plum branches */}
      <g stroke="#243240" fill="none" strokeLinecap="round" opacity="0.82">
        <path d="M1600,305 C1425,355 1255,405 1060,492 C975,530 900,550 830,538" strokeWidth="7.5" />
        <path d="M1320,388 C1252,336 1185,310 1118,326" strokeWidth="4" />
        <path d="M1165,450 C1118,412 1062,398 1005,412" strokeWidth="3.2" />
        <path d="M1045,502 C985,545 935,582 878,598" strokeWidth="2.8" />
      </g>

      {/* Porcelain-white & blush plum blossoms */}
      <g>
        <circle cx="1118" cy="326" r="18" fill="#FFFFFF" />
        <circle cx="1118" cy="326" r="7" fill="#DE93A2" />
        <circle cx="1215" cy="348" r="14" fill="#FCE9ED" />
        <circle cx="1062" cy="408" r="19" fill="#FFFFFF" />
        <circle cx="1062" cy="408" r="7.5" fill="#DE93A2" />
        <circle cx="960" cy="522" r="16" fill="#FFFFFF" />
        <circle cx="960" cy="522" r="6" fill="#DE93A2" />
        <circle cx="880" cy="540" r="13" fill="#FCE9ED" />
        <circle cx="1285" cy="402" r="15" fill="#FFFFFF" />
        <circle cx="1285" cy="402" r="6" fill="#DE93A2" />
      </g>
    </svg>
  );
}
