export default function ValueIcon({ icon, className = 'w-12 h-12', isLight = false }) {
  const stroke = isLight ? 'white' : '#175c81';
  const icons = {
    person: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="14" r="6" />
        <path d="M10 40c0-8 6-14 14-14s14 6 14 14" />
        <path d="M18 24l2-4h8l2 4" />
      </svg>
    ),
    handshake: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 26l6-6 6 6 6-6" />
        <path d="M14 26v8l6-4 6 4v-8" />
        <path d="M26 20l6 6v8l-6-4" />
      </svg>
    ),
    integrity: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="12" y="8" width="24" height="32" rx="2" />
        <path d="M18 20h12" />
        <path d="M18 26h8" />
        <path d="M24 36v-4" />
      </svg>
    ),
    solidarity: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="12" r="4" />
        <circle cx="14" cy="32" r="4" />
        <circle cx="34" cy="32" r="4" />
        <path d="M20 18l4 8 4-8" />
        <path d="M14 30l10-4 10 4" />
      </svg>
    ),
    loyalty: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 4L8 12v12c0 12 8 18 16 20 8-2 16-8 16-20V12L24 4z" />
        <path d="M24 22l-4 4 4 4 4-4-4-4z" />
      </svg>
    ),
    collaboration: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="5" />
        <circle cx="32" cy="16" r="5" />
        <circle cx="24" cy="32" r="5" />
        <path d="M19 21l5 5 5-5" />
        <path d="M19 19l5-5 5 5" />
      </svg>
    ),
    gratitude: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8l3 9 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z" />
      </svg>
    ),
    innovation: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8v6l-8 8 8 8 8-8-8-8z" />
        <circle cx="24" cy="24" r="4" />
        <path d="M24 4v4M24 40v4M8 24H4M44 24h-4" />
      </svg>
    ),
    excellence: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 4l4 12 12 2-9 8 3 12-10-6-10 6 3-12-9-8 12-2z" />
      </svg>
    ),
    passion: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 12c-4 4-8 10-8 16 0 6 4 10 8 10s8-4 8-10c0-6-4-12-8-16z" />
        <path d="M18 28h12M20 24h8" />
      </svg>
    ),
  };
  return icons[icon] || null;
}
