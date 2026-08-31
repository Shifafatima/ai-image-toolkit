import type { ReactNode } from 'react';

/**
 * Illustrated before/after scenes for the use-case cards. Each scene is split
 * into a `bg` layer (what the tool erases) and a `subject` layer (what it
 * keeps), drawn on a shared 320x240 viewBox so <ShowcaseCard> can wipe one away
 * and leave the other standing on the transparency checkerboard.
 *
 * Swap any of these for a real photo pair by dropping files into
 * public/showcase — see the README there.
 */
export interface Scene {
  bg: ReactNode;
  subject: ReactNode;
}

export type SceneId = 'people' | 'product' | 'car' | 'graphics' | 'pet' | 'bulk';

export const SCENES: Record<SceneId, Scene> = {
  /* ── Portrait against a studio wall ─────────────────────────────────── */
  people: {
    bg: (
      <>
        <defs>
          <linearGradient id="sc-people-wall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="60%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill="url(#sc-people-wall)" />
        <rect x="22" y="24" width="66" height="104" rx="6" fill="#ffffff" opacity="0.22" />
        <circle cx="266" cy="58" r="34" fill="#ffffff" opacity="0.16" />
        <rect y="198" width="320" height="42" fill="#0f172a" opacity="0.12" />
      </>
    ),
    subject: (
      <>
        <defs>
          <linearGradient id="sc-people-shirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path
          d="M92 240 C92 196 122 178 160 178 C198 178 228 196 228 240 Z"
          fill="url(#sc-people-shirt)"
        />
        <path d="M148 150 h24 v28 a12 12 0 0 1 -24 0 Z" fill="#d9a077" />
        <ellipse cx="160" cy="116" rx="31" ry="37" fill="#e8b48f" />
        <path
          d="M129 114 C126 79 146 70 160 70 C174 70 194 79 191 114 C187 94 176 87 160 87 C144 87 133 94 129 114 Z"
          fill="#3b2a24"
        />
        <circle cx="149" cy="117" r="3" fill="#2f2a28" />
        <circle cx="171" cy="117" r="3" fill="#2f2a28" />
        <path
          d="M151 132 q9 7 18 0"
          stroke="#b9765a"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
      </>
    ),
  },

  /* ── Product still life on a table ──────────────────────────────────── */
  product: {
    bg: (
      <>
        <defs>
          <linearGradient id="sc-prod-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fbcfe8" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill="url(#sc-prod-wall)" />
        <circle cx="58" cy="48" r="26" fill="#ffffff" opacity="0.5" />
        <rect y="182" width="320" height="58" fill="#e7d5c3" />
        <ellipse cx="160" cy="186" rx="118" ry="11" fill="#0f172a" opacity="0.08" />
      </>
    ),
    subject: (
      <>
        <defs>
          <linearGradient id="sc-prod-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="55%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
        </defs>
        {/* carton */}
        <rect x="94" y="124" width="58" height="62" rx="3" fill="#fb7185" />
        <rect x="94" y="124" width="58" height="13" rx="3" fill="#f43f5e" />
        <rect x="104" y="150" width="38" height="5" rx="2.5" fill="#ffffff" opacity="0.8" />
        <rect x="104" y="162" width="24" height="5" rx="2.5" fill="#ffffff" opacity="0.55" />
        {/* bottle */}
        <rect x="172" y="106" width="48" height="80" rx="12" fill="url(#sc-prod-glass)" />
        <rect x="186" y="86" width="20" height="22" rx="4" fill="#334155" />
        <rect x="180" y="130" width="32" height="34" rx="3" fill="#ffffff" opacity="0.85" />
        <rect x="186" y="140" width="20" height="4" rx="2" fill="#0ea5e9" />
        <rect x="186" y="149" width="14" height="3" rx="1.5" fill="#94a3b8" />
        <rect
          x="178"
          y="112"
          width="7"
          height="40"
          rx="3.5"
          fill="#ffffff"
          opacity="0.45"
        />
      </>
    ),
  },

  /* ── Car on a street ────────────────────────────────────────────────── */
  car: {
    bg: (
      <>
        <defs>
          <linearGradient id="sc-car-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill="url(#sc-car-sky)" />
        <rect x="16" y="72" width="42" height="92" fill="#94a3b8" opacity="0.55" />
        <rect x="66" y="48" width="34" height="116" fill="#94a3b8" opacity="0.42" />
        <rect x="246" y="62" width="50" height="102" fill="#94a3b8" opacity="0.5" />
        <rect y="164" width="320" height="76" fill="#475569" />
        <line
          x1="0"
          y1="212"
          x2="320"
          y2="212"
          stroke="#e2e8f0"
          strokeWidth="5"
          strokeDasharray="24 20"
          opacity="0.75"
        />
      </>
    ),
    subject: (
      <>
        <defs>
          <linearGradient id="sc-car-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>
        <path
          d="M40 190 L46 162 C50 150 60 144 74 144 L106 144 L130 118 C137 111 146 108 156 108 L198 108 C211 108 222 114 228 125 L241 146 L262 152 C274 156 282 164 282 176 L282 190 Z"
          fill="url(#sc-car-body)"
        />
        <path d="M136 142 L156 120 L176 120 L176 142 Z" fill="#bae6fd" opacity="0.95" />
        <path d="M184 120 L198 120 C208 120 216 125 221 134 L226 142 L184 142 Z" fill="#bae6fd" opacity="0.95" />
        <rect x="38" y="176" width="14" height="9" rx="4" fill="#fef08a" />
        <rect x="270" y="176" width="14" height="9" rx="4" fill="#fecaca" />
        <circle cx="92" cy="190" r="23" fill="#1e293b" />
        <circle cx="92" cy="190" r="9" fill="#cbd5e1" />
        <circle cx="236" cy="190" r="23" fill="#1e293b" />
        <circle cx="236" cy="190" r="9" fill="#cbd5e1" />
      </>
    ),
  },

  /* ── Scanned logo on a sheet of paper ───────────────────────────────── */
  graphics: {
    bg: (
      <>
        <rect width="320" height="240" fill="#cbd5e1" />
        <rect x="26" y="16" width="268" height="208" rx="8" fill="#ffffff" />
        <rect x="26" y="16" width="268" height="208" rx="8" fill="#94a3b8" opacity="0.08" />
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1="46"
            y1={188 + i * 0}
            x2="274"
            y2={188}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}
        <rect x="46" y="182" width="120" height="7" rx="3.5" fill="#e2e8f0" />
        <rect x="46" y="198" width="80" height="7" rx="3.5" fill="#eef2f6" />
      </>
    ),
    subject: (
      <>
        <defs>
          <linearGradient id="sc-logo-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect x="112" y="52" width="96" height="96" rx="28" fill="url(#sc-logo-mark)" />
        <path
          d="M166 74 L140 112 L157 112 L152 138 L180 98 L162 98 Z"
          fill="#ffffff"
        />
        <rect x="96" y="164" width="128" height="12" rx="6" fill="#1e293b" />
        <rect x="124" y="184" width="72" height="8" rx="4" fill="#64748b" />
      </>
    ),
  },

  /* ── Cat in a garden ────────────────────────────────────────────────── */
  pet: {
    bg: (
      <>
        <defs>
          <linearGradient id="sc-pet-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#d9f99d" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill="url(#sc-pet-sky)" />
        <circle cx="270" cy="42" r="24" fill="#fde68a" />
        <ellipse cx="52" cy="196" rx="86" ry="38" fill="#4ade80" opacity="0.55" />
        <ellipse cx="290" cy="200" rx="70" ry="30" fill="#22c55e" opacity="0.4" />
        <rect y="196" width="320" height="44" fill="#86efac" />
      </>
    ),
    subject: (
      <>
        {/* tail */}
        <path
          d="M206 226 C244 224 248 188 226 180"
          stroke="#94a3b8"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        {/* body */}
        <path d="M118 232 C118 182 136 160 160 160 C184 160 202 182 202 232 Z" fill="#94a3b8" />
        {/* ears */}
        <path d="M134 118 L130 88 L154 106 Z" fill="#94a3b8" />
        <path d="M186 118 L190 88 L166 106 Z" fill="#94a3b8" />
        <path d="M137 113 L135 96 L149 106 Z" fill="#fbcfe8" />
        <path d="M183 113 L185 96 L171 106 Z" fill="#fbcfe8" />
        {/* head */}
        <circle cx="160" cy="132" r="32" fill="#a8b4c4" />
        {/* stripes */}
        <path d="M150 104 q10 8 20 0" stroke="#64748b" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M140 176 q20 10 40 0" stroke="#7d8ba0" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M140 198 q20 10 40 0" stroke="#7d8ba0" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* face */}
        <ellipse cx="149" cy="130" rx="4" ry="5.5" fill="#365314" />
        <ellipse cx="171" cy="130" rx="4" ry="5.5" fill="#365314" />
        <path d="M156 142 h8 l-4 5 Z" fill="#f472b6" />
        <path d="M126 136 h-16 M126 144 h-16 M194 136 h16 M194 144 h16" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },

  /* ── A batch of three subjects at once ──────────────────────────────── */
  bulk: {
    bg: (
      <>
        <defs>
          <linearGradient id="sc-bulk-wall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="50%" stopColor="#f0abfc" />
            <stop offset="100%" stopColor="#fdba74" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill="url(#sc-bulk-wall)" />
        <circle cx="46" cy="52" r="22" fill="#ffffff" opacity="0.3" />
        <circle cx="276" cy="72" r="30" fill="#ffffff" opacity="0.2" />
        <rect y="200" width="320" height="40" fill="#0f172a" opacity="0.1" />
      </>
    ),
    subject: (
      <>
        {[
          { x: 62, fill: '#6366f1', skin: '#e8b48f', hair: '#3b2a24' },
          { x: 160, fill: '#f43f5e', skin: '#c98a63', hair: '#1f2937' },
          { x: 258, fill: '#10b981', skin: '#f0c9a8', hair: '#7c2d12' },
        ].map((p) => (
          <g key={p.x}>
            <path
              d={`M${p.x - 38} 240 C${p.x - 38} 208 ${p.x - 20} 196 ${p.x} 196 C${p.x + 20} 196 ${p.x + 38} 208 ${p.x + 38} 240 Z`}
              fill={p.fill}
            />
            <ellipse cx={p.x} cy={166} rx="24" ry="28" fill={p.skin} />
            <path
              d={`M${p.x - 24} 164 C${p.x - 26} 137 ${p.x - 11} 130 ${p.x} 130 C${p.x + 11} 130 ${p.x + 26} 137 ${p.x + 24} 164 C${p.x + 21} 148 ${p.x + 12} 143 ${p.x} 143 C${p.x - 12} 143 ${p.x - 21} 148 ${p.x - 24} 164 Z`}
              fill={p.hair}
            />
            <circle cx={p.x - 8} cy={167} r="2.4" fill="#2f2a28" />
            <circle cx={p.x + 8} cy={167} r="2.4" fill="#2f2a28" />
          </g>
        ))}
      </>
    ),
  },
};
