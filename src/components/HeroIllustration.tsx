export default function HeroIllustration() {
  return (
    <svg viewBox="0 0 480 360" fill="none" className="w-full max-w-md" aria-hidden="true">
      <rect x="40" y="40" width="400" height="280" rx="16" className="fill-white stroke-slate-200" strokeWidth="2" />
      <rect x="64" y="64" width="180" height="14" rx="4" className="fill-brand-navy/15" />
      <rect x="64" y="90" width="120" height="10" rx="3" className="fill-slate-100" />

      <rect x="64" y="120" width="352" height="1" className="fill-slate-100" />

      <g>
        <rect x="64" y="140" width="100" height="70" rx="8" className="fill-brand-navy/5 stroke-brand-navy/30" strokeWidth="1.5" />
        <path d="M80 190 L100 165 L116 178 L148 150" className="stroke-brand-red" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="148" cy="150" r="3.5" className="fill-brand-red" />
      </g>

      <g>
        <rect x="178" y="140" width="100" height="70" rx="8" className="fill-brand-navy/5 stroke-brand-navy/30" strokeWidth="1.5" />
        <circle cx="228" cy="175" r="22" className="fill-none stroke-brand-navy" strokeWidth="6" strokeDasharray="40 100" strokeLinecap="round" />
        <circle cx="228" cy="175" r="22" className="fill-none stroke-brand-navy/20" strokeWidth="6" />
      </g>

      <g>
        <rect x="292" y="140" width="124" height="70" rx="8" className="fill-brand-navy/5 stroke-brand-navy/30" strokeWidth="1.5" />
        <rect x="306" y="190" width="14" height="14" className="fill-brand-navy/40" />
        <rect x="326" y="175" width="14" height="29" className="fill-brand-navy/60" />
        <rect x="346" y="160" width="14" height="44" className="fill-brand-red" />
        <rect x="366" y="180" width="14" height="24" className="fill-brand-navy/40" />
      </g>

      <g>
        <rect x="64" y="222" width="352" height="68" rx="8" className="fill-brand-navy/5 stroke-brand-navy/30" strokeWidth="1.5" />
        <circle cx="92" cy="248" r="10" className="fill-brand-navy/20" />
        <rect x="112" y="242" width="140" height="8" rx="3" className="fill-slate-200" />
        <rect x="112" y="256" width="90" height="6" rx="3" className="fill-slate-100" />
        <rect x="330" y="240" width="62" height="20" rx="10" className="fill-brand-red/15 stroke-brand-red" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
