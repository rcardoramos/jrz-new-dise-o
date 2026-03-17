export default function DivisionIcon({ icon, className = 'w-12 h-12', isLight = false }) {
  const stroke = isLight ? 'white' : '#175c81';
  const icons = {
    transport: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 32h32v4H8z" />
        <path d="M24 32V16l-8-8H8v24" />
        <path d="M24 16h8l8 16" />
        <path d="M16 24h16" />
        <path d="M36 12l4-4 4 4-4 4" />
      </svg>
    ),
    handshake: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 26l6-6 6 6 6-6" />
        <path d="M14 26v8l6-4 6 4v-8" />
        <path d="M26 20l6 6v8l-6-4" />
      </svg>
    ),
    recovery: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="24" r="12" />
        <path d="M24 16v8l4 4" />
        <path d="M20 28l4-4 4 4" />
      </svg>
    ),
    risk: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8L8 40h32L24 8z" />
        <path d="M24 20v12" />
        <path d="M24 36v2" />
      </svg>
    ),
    unload: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="12" y="20" width="24" height="20" rx="2" />
        <path d="M18 20V12h12v8" />
        <path d="M24 32v8" />
      </svg>
    ),
    entry: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="8" width="24" height="32" rx="2" />
        <path d="M20 24h8" />
        <path d="M24 20v8" />
        <path d="M32 16v4" />
      </svg>
    ),
    gauge: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="18" width="28" height="18" rx="2" />
        <path d="M14 24h4M20 24h4M26 24h4M32 24h4" />
      </svg>
    ),
    exit: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="12" width="24" height="24" rx="2" />
        <path d="M16 24h12" />
        <path d="M24 20l4 4-4 4" />
      </svg>
    ),
    inspection: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="12" y="16" width="24" height="20" rx="2" />
        <path d="M18 24h12" />
        <path d="M18 30h8" />
        <circle cx="32" cy="32" r="8" />
        <path d="M36 36l4 4" />
      </svg>
    ),
    supply: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="16" width="12" height="16" rx="1" />
        <rect x="28" y="16" width="12" height="16" rx="1" />
        <path d="M20 24h8" />
        <path d="M24 20v8" />
      </svg>
    ),
    operations: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="12" y="8" width="24" height="32" rx="2" />
        <path d="M16 20h16" />
        <path d="M16 28h12" />
        <path d="M16 36h8" />
      </svg>
    ),
    prevention: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 4L8 12v12c0 12 8 18 16 20 8-2 16-8 16-20V12L24 4z" />
        <path d="M24 16v8" />
        <path d="M24 28v2" />
      </svg>
    ),
    binoculars: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="24" r="6" />
        <circle cx="30" cy="24" r="6" />
        <path d="M24 18v-6l-4-4" />
        <path d="M24 18v-6l4-4" />
      </svg>
    ),
    engineering: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 18L8 28l4 4 10-10" />
        <path d="M30 14l4-4 6 6-4 4" />
        <path d="M22 26l10-10 4 4-10 10" />
      </svg>
    ),
    medical: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8v32" />
        <path d="M14 18h20" />
        <path d="M24 12v12" />
        <path d="M18 24h12" />
      </svg>
    ),
    logistics: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="20" width="32" height="16" rx="2" />
        <path d="M12 20V12h24v8" />
        <circle cx="16" cy="36" r="2" />
        <circle cx="32" cy="36" r="2" />
      </svg>
    ),
    tech: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="12" y="8" width="24" height="24" rx="2" />
        <path d="M18 16h12" />
        <path d="M18 22h8" />
        <path d="M18 28h12" />
      </svg>
    ),
    legal: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 4v40" />
        <path d="M14 14l10-10 10 10" />
        <path d="M14 34l10 10 10-10" />
        <path d="M18 24h12" />
      </svg>
    ),
    criminalist: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="14" r="6" />
        <path d="M10 40c0-8 6-14 14-14s14 6 14 14" />
      </svg>
    ),
    forensic: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="12" y="8" width="24" height="32" rx="2" />
        <path d="M18 20h12" />
        <path d="M18 28h8" />
        <path d="M28 36h-8" />
      </svg>
    ),
    remediation: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8v8" />
        <path d="M16 24v12" />
        <path d="M32 24v12" />
        <path d="M12 36h24" />
        <path d="M20 16l4 4 4-4" />
      </svg>
    ),
  };
  return icons[icon] || null;
}
