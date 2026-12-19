/* Lightweight 3D-style SVG illustrations. Swap for PNG/WebP renders anytime. */
export const icons: Record<string, JSX.Element> = {
  "social-media-marketing": (
    <svg viewBox="0 0 160 120" aria-hidden="true">
      <defs>
        <linearGradient id="gp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9bcff" /><stop offset="1" stopColor="#8d77f0" /></linearGradient>
      </defs>
      <path d="M20 14h72a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H52l-20 16V70h-12A14 14 0 0 1 6 56V28a14 14 0 0 1 14-14z" fill="url(#gp)" opacity=".95" />
      <path d="M76 52h62a14 14 0 0 1 14 14v22a14 14 0 0 1-14 14h-8v14l-16-14H76a14 14 0 0 1-14-14V66a14 14 0 0 1 14-14z" fill="url(#gp)" opacity=".8" />
      <g fill="#fff"><circle cx="34" cy="42" r="6" /><circle cx="56" cy="42" r="6" /><circle cx="78" cy="42" r="6" /><circle cx="88" cy="78" r="5" /><circle cx="106" cy="78" r="5" /><circle cx="124" cy="78" r="5" /></g>
    </svg>
  ),
  "paid-advertising": (
    <svg viewBox="0 0 160 130" aria-hidden="true">
      <circle cx="68" cy="72" r="54" fill="#f26a21" />
      <circle cx="68" cy="72" r="42" fill="#fff" />
      <circle cx="68" cy="72" r="30" fill="#f26a21" />
      <circle cx="68" cy="72" r="18" fill="#fff" />
      <circle cx="68" cy="72" r="8" fill="#f26a21" />
      <path d="M68 72 L132 18" stroke="#8a5a3c" strokeWidth="6" strokeLinecap="round" />
      <path d="M124 6l22 4-4 22-10-6-8 8-6-6 8-8z" fill="#e5532a" />
    </svg>
  ),
  "seo-local-seo": (
    <svg viewBox="0 0 160 130" aria-hidden="true">
      <defs>
        <radialGradient id="gl" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#e6f3ff" /><stop offset="1" stopColor="#6aaef0" /></radialGradient>
      </defs>
      <circle cx="68" cy="52" r="44" fill="url(#gl)" stroke="#2f7fd6" strokeWidth="9" />
      <ellipse cx="52" cy="36" rx="16" ry="8" fill="#fff" opacity=".7" transform="rotate(-30 52 36)" />
      <path d="M100 86 L138 122" stroke="#1f5fae" strokeWidth="16" strokeLinecap="round" />
    </svg>
  ),
  "website-development": (
    <svg viewBox="0 0 170 130" aria-hidden="true">
      <rect x="6" y="14" width="140" height="92" rx="14" fill="#6fd8b8" />
      <rect x="6" y="14" width="140" height="22" rx="11" fill="#4cc7a3" />
      <g fill="#fff"><circle cx="22" cy="25" r="4" /><circle cx="36" cy="25" r="4" /><circle cx="50" cy="25" r="4" /></g>
      <rect x="18" y="46" width="62" height="46" rx="8" fill="#bff0e0" />
      <path d="M24 86l18-20 12 12 10-10 12 18z" fill="#6fd8b8" />
      <rect x="92" y="48" width="44" height="8" rx="4" fill="#fff" />
      <rect x="92" y="64" width="34" height="8" rx="4" fill="#fff" />
      <path d="M118 84l0 36 10-9 8 16 8-4-8-16 14-1z" fill="#fff" stroke="#8aa" strokeWidth="2" />
    </svg>
  ),
  "content-creatives": (
    <svg viewBox="0 0 120 150" aria-hidden="true">
      <defs>
        <linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe28a" /><stop offset="1" stopColor="#c9921a" /></linearGradient>
      </defs>
      <path d="M60 4 L98 52 L78 108 H42 L22 52 Z" fill="url(#gg)" />
      <path d="M60 4 L60 70" stroke="#8a5d10" strokeWidth="3" />
      <circle cx="60" cy="74" r="8" fill="#5a3b08" />
      <rect x="40" y="108" width="40" height="30" rx="6" fill="url(#gg)" />
    </svg>
  ),
  "influencer-marketing": (
    <svg viewBox="0 0 160 130" aria-hidden="true">
      <defs>
        <linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9fc8" /><stop offset="1" stopColor="#e9488f" /></linearGradient>
      </defs>
      <path d="M30 56 L104 16 V108 L30 72 Z" fill="url(#gm)" />
      <ellipse cx="108" cy="62" rx="14" ry="48" fill="#f7b5d2" />
      <rect x="22" y="52" width="24" height="26" rx="8" fill="#d63d85" />
      <path d="M40 78 l10 36 h16 l-8 -32z" fill="#e9488f" />
      <g stroke="#ee5a9d" strokeWidth="6" strokeLinecap="round"><path d="M132 28l16-10" /><path d="M136 62h20" /><path d="M132 96l16 10" /></g>
    </svg>
  ),
};
