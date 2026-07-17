type IconProps = { className?: string };

export function MetadataIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="8" width="36" height="8" rx="2" className="fill-brand-navy/10" />
      <rect x="6" y="20" width="24" height="8" rx="2" className="fill-brand-navy/20" />
      <rect x="6" y="32" width="30" height="8" rx="2" className="fill-brand-navy/30" />
      <circle cx="38" cy="24" r="3" className="fill-brand-red" />
    </svg>
  );
}

export function GovernanceIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 6 L40 13 V22 C40 32 33 39 24 42 C15 39 8 32 8 22 V13 Z"
        className="fill-brand-navy/10 stroke-brand-navy"
        strokeWidth="2"
      />
      <path
        d="M17 23 L22 28 L31 18"
        className="stroke-brand-red"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AmlIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="12" className="fill-brand-navy/10 stroke-brand-navy" strokeWidth="2" />
      <path d="M29 29 L40 40" className="stroke-brand-red" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 20 L18 24 L26 14" className="stroke-brand-navy" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RegulatoryIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="9" y="6" width="30" height="36" rx="2" className="fill-brand-navy/10 stroke-brand-navy" strokeWidth="2" />
      <line x1="15" y1="15" x2="33" y2="15" className="stroke-brand-navy" strokeWidth="2" />
      <line x1="15" y1="22" x2="33" y2="22" className="stroke-brand-navy" strokeWidth="2" />
      <line x1="15" y1="29" x2="26" y2="29" className="stroke-brand-navy" strokeWidth="2" />
      <circle cx="33" cy="34" r="6" className="fill-brand-red/15 stroke-brand-red" strokeWidth="2" />
      <path d="M30.5 34 L32.5 36 L36 31.5" className="stroke-brand-red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ForensicsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="11" className="fill-brand-navy/10 stroke-brand-navy" strokeWidth="2" />
      <line x1="28" y1="28" x2="40" y2="40" className="stroke-brand-navy" strokeWidth="3" strokeLinecap="round" />
      <path d="M15 20 a5 5 0 0 1 10 0" className="stroke-brand-red" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function OilGasIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M14 40 L14 18 L24 10 L24 40" className="stroke-brand-navy" strokeWidth="2" strokeLinejoin="round" />
      <line x1="8" y1="40" x2="40" y2="40" className="stroke-brand-navy" strokeWidth="2" />
      <rect x="28" y="24" width="8" height="16" className="fill-brand-red/15 stroke-brand-red" strokeWidth="2" />
    </svg>
  );
}

export function BankIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M8 18 L24 8 L40 18 Z" className="fill-brand-navy/10 stroke-brand-navy" strokeWidth="2" strokeLinejoin="round" />
      <line x1="8" y1="18" x2="40" y2="18" className="stroke-brand-navy" strokeWidth="2" />
      <line x1="13" y1="18" x2="13" y2="36" className="stroke-brand-navy" strokeWidth="2" />
      <line x1="21" y1="18" x2="21" y2="36" className="stroke-brand-navy" strokeWidth="2" />
      <line x1="27" y1="18" x2="27" y2="36" className="stroke-brand-navy" strokeWidth="2" />
      <line x1="35" y1="18" x2="35" y2="36" className="stroke-brand-navy" strokeWidth="2" />
      <line x1="8" y1="40" x2="40" y2="40" className="stroke-brand-red" strokeWidth="3" />
    </svg>
  );
}

export function FintechIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="14" y="6" width="20" height="36" rx="3" className="fill-brand-navy/10 stroke-brand-navy" strokeWidth="2" />
      <line x1="14" y1="32" x2="34" y2="32" className="stroke-brand-navy" strokeWidth="2" />
      <circle cx="24" cy="37" r="1.5" className="fill-brand-navy" />
      <path d="M21 14 L24 11 L27 14 M24 11 L24 23" className="stroke-brand-red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GovContractorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 6 L38 13 V19 C38 30 32 37 24 41 C16 37 10 30 10 19 V13 Z"
        className="fill-brand-navy/10 stroke-brand-navy"
        strokeWidth="2"
      />
      <path d="M18 24 L24 30 L32 18" className="stroke-brand-red" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GlobalEnterpriseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="17" className="fill-brand-navy/10 stroke-brand-navy" strokeWidth="2" />
      <ellipse cx="24" cy="24" rx="7" ry="17" className="stroke-brand-navy" strokeWidth="1.5" fill="none" />
      <line x1="7" y1="24" x2="41" y2="24" className="stroke-brand-navy" strokeWidth="1.5" />
      <line x1="10" y1="15" x2="38" y2="15" className="stroke-brand-navy" strokeWidth="1.2" />
      <line x1="10" y1="33" x2="38" y2="33" className="stroke-brand-navy" strokeWidth="1.2" />
      <circle cx="34" cy="14" r="4" className="fill-brand-red" />
    </svg>
  );
}
