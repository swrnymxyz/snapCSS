export interface SamplePreset {
  id: string;
  title: string;
  category: string;
  description: string;
  imageDataUrl: string;
  tailwindCode: string;
  vanillaCode: string;
}

function svgToDataUrl(svg: string): string {
  const compact = svg.replace(/\s+/g, " ").trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(compact)}`;
}

const PRICING_CARD_SVG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="640" height="480">
  <rect width="640" height="480" fill="#f7f5ee"/>
  <rect x="148" y="34" width="344" height="412" rx="20" fill="#ffffff" stroke="#e4e0d6" stroke-width="1.5"/>
  <rect x="176" y="64" width="96" height="24" rx="12" fill="#f2effc"/>
  <text x="224" y="80" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#7656ee" letter-spacing="0.4">STUDIO PLAN</text>
  <text x="176" y="122" font-family="Plus Jakarta Sans, Inter, -apple-system, sans-serif" font-size="22" font-weight="600" letter-spacing="-0.5" fill="#1a1a1a">Studio Pro</text>
  <text x="176" y="144" font-family="Inter, -apple-system, sans-serif" font-size="12.5" fill="#6b6860">For independent designers and small teams.</text>
  <text x="176" y="196" font-family="Inter, -apple-system, sans-serif" font-size="40" font-weight="600" fill="#1a1a1a" letter-spacing="-1.2">$24</text>
  <text x="252" y="196" font-family="Inter, -apple-system, sans-serif" font-size="13" fill="#6b6860">/ month</text>
  <line x1="176" y1="218" x2="464" y2="218" stroke="#ece9e0" stroke-width="1"/>
  <g font-family="Inter, -apple-system, sans-serif" font-size="13" fill="#2c2b28">
    <circle cx="185" cy="246" r="8" fill="#f2effc"/>
    <path d="M181.5 246l2.3 2.3 4.7-4.8" fill="none" stroke="#7656ee" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="204" y="250">Unlimited specimen exports</text>
    <circle cx="185" cy="278" r="8" fill="#f2effc"/>
    <path d="M181.5 278l2.3 2.3 4.7-4.8" fill="none" stroke="#7656ee" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="204" y="282">Custom OpenType variable axes</text>
    <circle cx="185" cy="310" r="8" fill="#f2effc"/>
    <path d="M181.5 310l2.3 2.3 4.7-4.8" fill="none" stroke="#7656ee" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="204" y="314">Clean CSS &amp; Tailwind token sync</text>
    <circle cx="185" cy="342" r="8" fill="#f2effc"/>
    <path d="M181.5 342l2.3 2.3 4.7-4.8" fill="none" stroke="#7656ee" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="204" y="346">Priority email &amp; Figma support</text>
  </g>
  <rect x="176" y="376" width="288" height="44" rx="11" fill="#7656ee"/>
  <text x="320" y="403" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-size="13.5" font-weight="500" fill="#ffffff">Start 14-day free trial</text>
</svg>
`);

const MINIMAL_NAVBAR_SVG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="640" height="480">
  <rect width="640" height="480" fill="#f7f5ee"/>
  <rect x="28" y="176" width="584" height="72" rx="16" fill="#ffffff" stroke="#e4e0d6" stroke-width="1.5"/>
  <rect x="48" y="198" width="28" height="28" rx="8" fill="#1a1a1a"/>
  <circle cx="62" cy="212" r="5" fill="#f7f5ee"/>
  <text x="88" y="217" font-family="Plus Jakarta Sans, Inter, -apple-system, sans-serif" font-size="16" font-weight="600" letter-spacing="-0.4" fill="#1a1a1a">Atelier</text>
  <g font-family="Inter, -apple-system, sans-serif" font-size="12.5" fill="#6b6860">
    <text x="210" y="216" fill="#1a1a1a" font-weight="500">Foundry</text>
    <text x="280" y="216">Specimens</text>
    <text x="366" y="216">Pricing</text>
    <text x="428" y="216">Journal</text>
  </g>
  <text x="502" y="216" font-family="Inter, -apple-system, sans-serif" font-size="12.5" font-weight="500" fill="#6b6860">Sign in</text>
  <rect x="548" y="196" width="48" height="32" rx="9" fill="#1a1a1a"/>
  <text x="572" y="216" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#ffffff">Try</text>
  <rect x="28" y="264" width="584" height="44" rx="12" fill="#fbfaf6" stroke="#ece9e0" stroke-width="1"/>
  <circle cx="48" cy="286" r="4" fill="#7656ee"/>
  <text x="62" y="290" font-family="Inter, -apple-system, sans-serif" font-size="11.5" fill="#6b6860">New release: Editorial Mono v2.4 with tabular numerals is now available.</text>
</svg>
`);

const PROFILE_BADGE_SVG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="640" height="480">
  <rect width="640" height="480" fill="#f7f5ee"/>
  <rect x="112" y="88" width="416" height="304" rx="22" fill="#ffffff" stroke="#e4e0d6" stroke-width="1.5"/>
  <rect x="140" y="116" width="58" height="58" rx="16" fill="#ede9df"/>
  <circle cx="169" cy="139" r="11" fill="#7656ee" opacity="0.88"/>
  <path d="M151 164c3.5-9.5 11.5-14 18-14s14.5 4.5 18 14" fill="#1a1a1a" opacity="0.85"/>
  <text x="214" y="140" font-family="Plus Jakarta Sans, Inter, -apple-system, sans-serif" font-size="19" font-weight="600" letter-spacing="-0.4" fill="#1a1a1a">Swarnim Adhikari</text>
  <rect x="394" y="124" width="68" height="20" rx="10" fill="#f2effc"/>
  <text x="428" y="138" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-size="10.5" font-weight="600" fill="#7656ee">VERIFIED</text>
  <text x="214" y="162" font-family="Inter, -apple-system, sans-serif" font-size="12.5" fill="#6b6860">Design Engineer · swrnym.xyz</text>
  <text x="140" y="206" font-family="Inter, -apple-system, sans-serif" font-size="13" fill="#44423c">Crafting editorial typography tools, calm web</text>
  <text x="140" y="226" font-family="Inter, -apple-system, sans-serif" font-size="13" fill="#44423c">utilities, and tactile interfaces for the web.</text>
  <rect x="140" y="250" width="360" height="58" rx="12" fill="#fbfaf6" stroke="#ece9e0" stroke-width="1"/>
  <text x="178" y="275" font-family="Inter, -apple-system, sans-serif" font-size="16" font-weight="600" fill="#1a1a1a">48</text>
  <text x="178" y="294" font-family="Inter, -apple-system, sans-serif" font-size="11" fill="#6b6860">Projects</text>
  <line x1="260" y1="262" x2="260" y2="296" stroke="#e8e4da" stroke-width="1"/>
  <text x="294" y="275" font-family="Inter, -apple-system, sans-serif" font-size="16" font-weight="600" fill="#1a1a1a">12.4k</text>
  <text x="294" y="294" font-family="Inter, -apple-system, sans-serif" font-size="11" fill="#6b6860">Followers</text>
  <line x1="384" y1="262" x2="384" y2="296" stroke="#e8e4da" stroke-width="1"/>
  <text x="416" y="275" font-family="Inter, -apple-system, sans-serif" font-size="16" font-weight="600" fill="#1a1a1a">99%</text>
  <text x="416" y="294" font-family="Inter, -apple-system, sans-serif" font-size="11" fill="#6b6860">Response</text>
  <rect x="140" y="328" width="226" height="40" rx="10" fill="#1a1a1a"/>
  <text x="253" y="353" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-size="13" font-weight="500" fill="#ffffff">Follow Designer</text>
  <rect x="376" y="328" width="124" height="40" rx="10" fill="#ffffff" stroke="#dcd8ce" stroke-width="1.2"/>
  <text x="438" y="353" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-size="13" font-weight="500" fill="#1a1a1a">Message</text>
</svg>
`);

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: "pricing-card",
    title: "Pricing Card",
    category: "Commerce",
    description: "Editorial subscription tier with checklist and primary CTA",
    imageDataUrl: PRICING_CARD_SVG,
    tailwindCode: `<article class="mx-auto w-full max-w-sm rounded-2xl border border-black/10 bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_12px_32px_rgba(0,0,0,0.04)]">
  <header class="space-y-2.5">
    <span class="inline-flex items-center rounded-full bg-[#7656ee]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#7656ee] uppercase">
      Studio Plan
    </span>
    <h2 class="font-display text-2xl font-semibold tracking-tight text-[#1a1a1a]">
      Studio Pro
    </h2>
    <p class="text-sm leading-relaxed text-[#6b6860]">
      For independent designers and small teams.
    </p>
  </header>

  <div class="mt-6 flex items-baseline gap-1.5 border-b border-black/8 pb-6">
    <span class="text-4xl font-semibold tracking-tight text-[#1a1a1a]">$24</span>
    <span class="text-sm text-[#6b6860]">/ month</span>
  </div>

  <ul class="mt-6 space-y-3.5 text-sm text-[#2c2b28]">
    <li class="flex items-center gap-3">
      <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7656ee]/10 text-[#7656ee]">
        <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span>Unlimited specimen exports</span>
    </li>
    <li class="flex items-center gap-3">
      <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7656ee]/10 text-[#7656ee]">
        <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span>Custom OpenType variable axes</span>
    </li>
    <li class="flex items-center gap-3">
      <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7656ee]/10 text-[#7656ee]">
        <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span>Clean CSS &amp; Tailwind token sync</span>
    </li>
    <li class="flex items-center gap-3">
      <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7656ee]/10 text-[#7656ee]">
        <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span>Priority email &amp; Figma support</span>
    </li>
  </ul>

  <button
    type="button"
    class="mt-7 w-full rounded-xl bg-[#7656ee] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#6242df] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
  >
    Start 14-day free trial
  </button>
</article>`,
    vanillaCode: `<style>
  .snap-pricing {
    --surface: #ffffff;
    --ink: #1a1a1a;
    --muted: #6b6860;
    --accent: #7656ee;
    --accent-hover: #6242df;
    --hairline: rgba(0, 0, 0, 0.08);
    max-width: 380px;
    width: 100%;
    margin: 0 auto;
    padding: 28px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--hairline);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03), 0 12px 32px rgba(0, 0, 0, 0.04);
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
    color: var(--ink);
  }

  .snap-pricing,
  .snap-pricing * {
    box-sizing: border-box;
  }

  .snap-pricing__badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 999px;
    background: rgba(118, 86, 238, 0.1);
    color: var(--accent);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .snap-pricing__title {
    margin: 12px 0 6px;
    font-family: "Plus Jakarta Sans", Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 23px;
    font-weight: 600;
    letter-spacing: -0.025em;
  }

  .snap-pricing__desc {
    margin: 0;
    font-size: 14px;
    line-height: 1.5;
    color: var(--muted);
  }

  .snap-pricing__price-row {
    display: flex;
    align-items: baseline;
    gap: 6px;
    margin-top: 22px;
    padding-bottom: 22px;
    border-bottom: 1px solid var(--hairline);
  }

  .snap-pricing__amount {
    font-size: 40px;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  .snap-pricing__period {
    font-size: 14px;
    color: var(--muted);
  }

  .snap-pricing__list {
    list-style: none;
    margin: 22px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .snap-pricing__item {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    color: #2c2b28;
  }

  .snap-pricing__check {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    border-radius: 999px;
    background: rgba(118, 86, 238, 0.1);
    color: var(--accent);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .snap-pricing__cta {
    margin-top: 28px;
    width: 100%;
    padding: 13px 16px;
    border: none;
    border-radius: 12px;
    background: var(--accent);
    color: #ffffff;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.16s ease, transform 0.16s ease;
  }

  .snap-pricing__cta:hover {
    background: var(--accent-hover);
  }

  .snap-pricing__cta:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
</style>

<article class="snap-pricing">
  <header>
    <span class="snap-pricing__badge">Studio Plan</span>
    <h2 class="snap-pricing__title">Studio Pro</h2>
    <p class="snap-pricing__desc">For independent designers and small teams.</p>
  </header>

  <div class="snap-pricing__price-row">
    <span class="snap-pricing__amount">$24</span>
    <span class="snap-pricing__period">/ month</span>
  </div>

  <ul class="snap-pricing__list">
    <li class="snap-pricing__item">
      <span class="snap-pricing__check" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span>Unlimited specimen exports</span>
    </li>
    <li class="snap-pricing__item">
      <span class="snap-pricing__check" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span>Custom OpenType variable axes</span>
    </li>
    <li class="snap-pricing__item">
      <span class="snap-pricing__check" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span>Clean CSS &amp; Tailwind token sync</span>
    </li>
    <li class="snap-pricing__item">
      <span class="snap-pricing__check" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span>Priority email &amp; Figma support</span>
    </li>
  </ul>

  <button type="button" class="snap-pricing__cta">Start 14-day free trial</button>
</article>`,
  },
  {
    id: "minimal-navbar",
    title: "Minimal Navbar",
    category: "Navigation",
    description: "Swiss-style top bar with brand mark, links, and release strip",
    imageDataUrl: MINIMAL_NAVBAR_SVG,
    tailwindCode: `<section class="mx-auto w-full max-w-3xl space-y-3">
  <header class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
    <a href="#" class="flex items-center gap-2.5 text-[#1a1a1a]">
      <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a1a1a]">
        <svg class="h-3.5 w-3.5 text-[#f7f5ee]" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" fill="currentColor" />
        </svg>
      </span>
      <span class="font-display text-base font-semibold tracking-tight">Atelier</span>
    </a>

    <nav aria-label="Primary" class="flex flex-wrap items-center gap-6 text-sm">
      <a href="#" class="font-medium text-[#1a1a1a] transition-colors">Foundry</a>
      <a href="#" class="text-[#6b6860] transition-colors hover:text-[#1a1a1a]">Specimens</a>
      <a href="#" class="text-[#6b6860] transition-colors hover:text-[#1a1a1a]">Pricing</a>
      <a href="#" class="text-[#6b6860] transition-colors hover:text-[#1a1a1a]">Journal</a>
    </nav>

    <div class="flex items-center gap-3">
      <a
        href="#"
        class="text-sm font-medium text-[#6b6860] transition-colors hover:text-[#1a1a1a]"
      >
        Sign in
      </a>
      <button
        type="button"
        class="rounded-lg bg-[#1a1a1a] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#333330] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
      >
        Try Studio
      </button>
    </div>
  </header>

  <div class="flex items-center gap-2.5 rounded-xl border border-black/8 bg-[#fbfaf6] px-4 py-2.5 text-xs text-[#6b6860]">
    <span class="h-2 w-2 shrink-0 rounded-full bg-[#7656ee]" aria-hidden="true"></span>
    <p>
      <strong class="font-medium text-[#1a1a1a]">New release:</strong>
      Editorial Mono v2.4 with tabular numerals is now available.
    </p>
  </div>
</section>`,
    vanillaCode: `<style>
  .snap-nav-shell {
    --surface: #ffffff;
    --surface-soft: #fbfaf6;
    --ink: #1a1a1a;
    --muted: #6b6860;
    --accent: #7656ee;
    --hairline: rgba(0, 0, 0, 0.08);
    max-width: 740px;
    width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
  }

  .snap-nav-shell,
  .snap-nav-shell * {
    box-sizing: border-box;
  }

  .snap-nav-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 14px 20px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--hairline);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
  }

  .snap-nav-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--ink);
    text-decoration: none;
  }

  .snap-nav-mark {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: var(--ink);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .snap-nav-wordmark {
    font-family: "Plus Jakarta Sans", Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: -0.025em;
  }

  .snap-nav-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 24px;
  }

  .snap-nav-link {
    font-size: 14px;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.15s ease;
  }

  .snap-nav-link:hover,
  .snap-nav-link--active {
    color: var(--ink);
    font-weight: 500;
  }

  .snap-nav-actions {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .snap-nav-cta {
    padding: 8px 14px;
    border: none;
    border-radius: 9px;
    background: var(--ink);
    color: #ffffff;
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .snap-nav-cta:hover {
    background: #333330;
  }

  .snap-nav-strip {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    border-radius: 12px;
    background: var(--surface-soft);
    border: 1px solid var(--hairline);
    font-size: 12.5px;
    color: var(--muted);
  }

  .snap-nav-strip p {
    margin: 0;
  }

  .snap-nav-strip strong {
    color: var(--ink);
    font-weight: 500;
  }

  .snap-nav-dot {
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 999px;
    background: var(--accent);
  }
</style>

<section class="snap-nav-shell">
  <header class="snap-nav-bar">
    <a href="#" class="snap-nav-brand">
      <span class="snap-nav-mark" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="7" r="4.5" fill="#f7f5ee" />
        </svg>
      </span>
      <span class="snap-nav-wordmark">Atelier</span>
    </a>

    <nav class="snap-nav-links" aria-label="Primary">
      <a href="#" class="snap-nav-link snap-nav-link--active">Foundry</a>
      <a href="#" class="snap-nav-link">Specimens</a>
      <a href="#" class="snap-nav-link">Pricing</a>
      <a href="#" class="snap-nav-link">Journal</a>
    </nav>

    <div class="snap-nav-actions">
      <a href="#" class="snap-nav-link">Sign in</a>
      <button type="button" class="snap-nav-cta">Try Studio</button>
    </div>
  </header>

  <div class="snap-nav-strip">
    <span class="snap-nav-dot" aria-hidden="true"></span>
    <p>
      <strong>New release:</strong> Editorial Mono v2.4 with tabular numerals is now available.
    </p>
  </div>
</section>`,
  },
  {
    id: "profile-badge",
    title: "Profile Badge",
    category: "Identity",
    description: "Tactile designer card with geometric avatar, stats, and actions",
    imageDataUrl: PROFILE_BADGE_SVG,
    tailwindCode: `<article class="mx-auto w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_10px_28px_rgba(0,0,0,0.04)]">
  <header class="flex items-center gap-4">
    <figure class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ede9df]">
      <svg class="h-10 w-10" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="14" r="7" fill="#7656ee" fill-opacity="0.9" />
        <path d="M8 34c2.4-6.8 7.6-10 12-10s9.6 3.2 12 10" fill="#1a1a1a" fill-opacity="0.88" />
      </svg>
    </figure>

    <div class="min-w-0 flex-1">
      <div class="flex flex-wrap items-center gap-2">
        <h2 class="font-display text-xl font-semibold tracking-tight text-[#1a1a1a]">
          Swarnim Adhikari
        </h2>
        <span class="rounded-full bg-[#7656ee]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#7656ee] uppercase">
          Verified
        </span>
      </div>
      <p class="mt-0.5 text-sm text-[#6b6860]">Design Engineer · swrnym.xyz</p>
    </div>
  </header>

  <p class="mt-5 text-sm leading-relaxed text-[#44423c]">
    Crafting editorial typography tools, calm web utilities, and tactile interfaces for the web.
  </p>

  <dl class="mt-5 grid grid-cols-3 divide-x divide-black/8 rounded-xl border border-black/8 bg-[#fbfaf6] py-3 text-center">
    <div class="px-2">
      <dt class="text-[11px] text-[#6b6860]">Projects</dt>
      <dd class="mt-0.5 text-base font-semibold text-[#1a1a1a]">48</dd>
    </div>
    <div class="px-2">
      <dt class="text-[11px] text-[#6b6860]">Followers</dt>
      <dd class="mt-0.5 text-base font-semibold text-[#1a1a1a]">12.4k</dd>
    </div>
    <div class="px-2">
      <dt class="text-[11px] text-[#6b6860]">Response</dt>
      <dd class="mt-0.5 text-base font-semibold text-[#1a1a1a]">99%</dd>
    </div>
  </dl>

  <div class="mt-5 flex items-center gap-2.5">
    <button
      type="button"
      class="flex-1 rounded-xl bg-[#1a1a1a] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#32312e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
    >
      Follow Designer
    </button>
    <button
      type="button"
      class="rounded-xl border border-black/12 bg-white px-4 py-2.5 text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-[#f7f5ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
    >
      Message
    </button>
  </div>
</article>`,
    vanillaCode: `<style>
  .snap-profile {
    --surface: #ffffff;
    --surface-soft: #fbfaf6;
    --ink: #1a1a1a;
    --muted: #6b6860;
    --accent: #7656ee;
    --hairline: rgba(0, 0, 0, 0.08);
    max-width: 420px;
    width: 100%;
    margin: 0 auto;
    padding: 24px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--hairline);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03), 0 10px 28px rgba(0, 0, 0, 0.04);
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
    color: var(--ink);
  }

  .snap-profile,
  .snap-profile * {
    box-sizing: border-box;
  }

  .snap-profile__header {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .snap-profile__avatar {
    width: 56px;
    height: 56px;
    margin: 0;
    flex-shrink: 0;
    border-radius: 16px;
    background: #ede9df;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .snap-profile__name-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .snap-profile__name {
    margin: 0;
    font-family: "Plus Jakarta Sans", Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.025em;
  }

  .snap-profile__badge {
    padding: 3px 9px;
    border-radius: 999px;
    background: rgba(118, 86, 238, 0.1);
    color: var(--accent);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .snap-profile__role {
    margin: 3px 0 0;
    font-size: 13.5px;
    color: var(--muted);
  }

  .snap-profile__bio {
    margin: 18px 0 0;
    font-size: 14px;
    line-height: 1.55;
    color: #44423c;
  }

  .snap-profile__stats {
    margin: 18px 0 0;
    padding: 12px 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-radius: 12px;
    background: var(--surface-soft);
    border: 1px solid var(--hairline);
    text-align: center;
  }

  .snap-profile__stat {
    padding: 0 8px;
  }

  .snap-profile__stat + .snap-profile__stat {
    border-left: 1px solid var(--hairline);
  }

  .snap-profile__stat dt {
    font-size: 11px;
    color: var(--muted);
  }

  .snap-profile__stat dd {
    margin: 3px 0 0;
    font-size: 16px;
    font-weight: 600;
    color: var(--ink);
  }

  .snap-profile__actions {
    margin-top: 20px;
    display: flex;
    gap: 10px;
  }

  .snap-profile__btn {
    padding: 10px 16px;
    border-radius: 11px;
    font-size: 13.5px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .snap-profile__btn--primary {
    flex: 1;
    border: none;
    background: var(--ink);
    color: #ffffff;
  }

  .snap-profile__btn--primary:hover {
    background: #32312e;
  }

  .snap-profile__btn--secondary {
    border: 1px solid rgba(0, 0, 0, 0.12);
    background: #ffffff;
    color: var(--ink);
  }

  .snap-profile__btn--secondary:hover {
    background: #f7f5ee;
  }
</style>

<article class="snap-profile">
  <header class="snap-profile__header">
    <figure class="snap-profile__avatar" aria-hidden="true">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="14" r="7" fill="#7656ee" fill-opacity="0.9" />
        <path d="M8 34c2.4-6.8 7.6-10 12-10s9.6 3.2 12 10" fill="#1a1a1a" fill-opacity="0.88" />
      </svg>
    </figure>

    <div>
      <div class="snap-profile__name-row">
        <h2 class="snap-profile__name">Swarnim Adhikari</h2>
        <span class="snap-profile__badge">Verified</span>
      </div>
      <p class="snap-profile__role">Design Engineer · swrnym.xyz</p>
    </div>
  </header>

  <p class="snap-profile__bio">
    Crafting editorial typography tools, calm web utilities, and tactile interfaces for the web.
  </p>

  <dl class="snap-profile__stats">
    <div class="snap-profile__stat">
      <dt>Projects</dt>
      <dd>48</dd>
    </div>
    <div class="snap-profile__stat">
      <dt>Followers</dt>
      <dd>12.4k</dd>
    </div>
    <div class="snap-profile__stat">
      <dt>Response</dt>
      <dd>99%</dd>
    </div>
  </dl>

  <div class="snap-profile__actions">
    <button type="button" class="snap-profile__btn snap-profile__btn--primary">
      Follow Designer
    </button>
    <button type="button" class="snap-profile__btn snap-profile__btn--secondary">
      Message
    </button>
  </div>
</article>`,
  },
];
