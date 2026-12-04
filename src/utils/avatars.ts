function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export const PRESET_AVATARS: string[] = [
  // 1. Soft sky blue smiling cat
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="16" fill="#DCEEFB"/>
      <path d="M30 56 L36 30 L54 44 Z" fill="#FFFFFF"/>
      <path d="M90 56 L84 30 L66 44 Z" fill="#FFFFFF"/>
      <path d="M35 50 L39 36 L49 45 Z" fill="#FBB6CE"/>
      <path d="M85 50 L81 36 L71 45 Z" fill="#FBB6CE"/>
      <circle cx="60" cy="68" r="32" fill="#FFFFFF"/>
      <circle cx="48" cy="64" r="4" fill="#334155"/>
      <circle cx="72" cy="64" r="4" fill="#334155"/>
      <ellipse cx="42" cy="72" rx="5" ry="3" fill="#FBB6CE" opacity="0.7"/>
      <ellipse cx="78" cy="72" rx="5" ry="3" fill="#FBB6CE" opacity="0.7"/>
      <path d="M56 72 Q60 76 64 72" stroke="#334155" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="69" r="2.2" fill="#F472B6"/>
    </svg>
  `),
  // 2. Warm peach bear
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="16" fill="#FDE8D7"/>
      <circle cx="34" cy="40" r="14" fill="#B77952"/>
      <circle cx="86" cy="40" r="14" fill="#B77952"/>
      <circle cx="34" cy="40" r="7" fill="#E6B89C"/>
      <circle cx="86" cy="40" r="7" fill="#E6B89C"/>
      <circle cx="60" cy="66" r="33" fill="#C4865E"/>
      <ellipse cx="60" cy="74" rx="14" ry="11" fill="#F3D6C0"/>
      <circle cx="48" cy="60" r="3.8" fill="#2D2018"/>
      <circle cx="72" cy="60" r="3.8" fill="#2D2018"/>
      <ellipse cx="60" cy="70" rx="5" ry="3.5" fill="#3B2416"/>
      <path d="M55 77 Q60 81 65 77" stroke="#3B2416" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    </svg>
  `),
  // 3. Mint green minimalist portrait
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="16" fill="#D1FAE5"/>
      <circle cx="60" cy="48" r="22" fill="#FDE2C8"/>
      <path d="M38 46 Q42 22 60 22 Q78 22 82 46 Q74 36 60 36 Q46 36 38 46 Z" fill="#1E293B"/>
      <path d="M24 114 C28 84 44 76 60 76 C76 76 92 84 96 114 Z" fill="#059669"/>
      <circle cx="52" cy="49" r="2.8" fill="#1E293B"/>
      <circle cx="68" cy="49" r="2.8" fill="#1E293B"/>
      <path d="M54 58 Q60 63 66 58" stroke="#9A3412" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    </svg>
  `),
  // 4. Sunset landscape
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3B82F6"/>
          <stop offset="55%" stop-color="#93C5FD"/>
          <stop offset="100%" stop-color="#FDE68A"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="16" fill="url(#sky)"/>
      <circle cx="82" cy="42" r="14" fill="#FEF3C7"/>
      <path d="M0 95 L38 56 L72 95 Z" fill="#1E3A8A" opacity="0.85"/>
      <path d="M44 102 L82 62 L120 102 Z" fill="#1D4ED8" opacity="0.9"/>
      <rect y="92" width="120" height="28" fill="#172554"/>
    </svg>
  `),
  // 5. Lavender rabbit
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="16" fill="#EDE9FE"/>
      <ellipse cx="46" cy="36" rx="9" ry="24" fill="#FFFFFF"/>
      <ellipse cx="74" cy="36" rx="9" ry="24" fill="#FFFFFF"/>
      <ellipse cx="46" cy="37" rx="4.5" ry="15" fill="#F9A8D4"/>
      <ellipse cx="74" cy="37" rx="4.5" ry="15" fill="#F9A8D4"/>
      <circle cx="60" cy="72" r="29" fill="#FFFFFF"/>
      <circle cx="49" cy="69" r="3.6" fill="#334155"/>
      <circle cx="71" cy="69" r="3.6" fill="#334155"/>
      <ellipse cx="43" cy="76" rx="5" ry="2.8" fill="#F9A8D4" opacity="0.7"/>
      <ellipse cx="77" cy="76" rx="5" ry="2.8" fill="#F9A8D4" opacity="0.7"/>
      <path d="M56 76 Q60 80 64 76" stroke="#334155" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    </svg>
  `),
  // 6. Warm yellow coffee & leaf
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="16" fill="#FEF3C7"/>
      <circle cx="60" cy="48" r="21" fill="#FDE2C8"/>
      <path d="M36 52 Q36 22 60 22 Q84 22 84 52 Q76 38 60 38 Q44 38 36 52 Z" fill="#78350F"/>
      <path d="M24 114 C28 84 44 76 60 76 C76 76 92 84 96 114 Z" fill="#F59E0B"/>
      <circle cx="52" cy="49" r="2.8" fill="#1E293B"/>
      <circle cx="68" cy="49" r="2.8" fill="#1E293B"/>
      <path d="M55 58 Q60 62 65 58" stroke="#9A3412" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    </svg>
  `),
];

export const SAMPLE_CHAT_IMAGE: string = svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#34D399"/>
      </linearGradient>
    </defs>
    <rect width="320" height="220" rx="12" fill="url(#g)"/>
    <circle cx="255" cy="58" r="24" fill="#FEF08A"/>
    <path d="M0 175 L88 105 L168 175 Z" fill="#0F766E" opacity="0.8"/>
    <path d="M105 190 L212 96 L320 190 Z" fill="#065F46" opacity="0.9"/>
    <rect y="170" width="320" height="50" fill="#064E3B"/>
    <text x="20" y="38" fill="#FFFFFF" font-size="16" font-family="sans-serif" font-weight="600">周末郊游随手拍</text>
  </svg>
`);
